import { Injectable, BadRequestException, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { TonkhoManagerService, TonkhoOperation } from '../common/tonkho-manager.service';
import { RedisService } from '../redis/redis.service';

const DEFAULT_KHO_ID = '4cc01811-61f5-4bdc-83de-a493764e9258';

export interface CancelOrderDto {
  orderId: string;
  lydohuy: string; // Lý do hủy (bắt buộc)
  userId?: string; // User thực hiện hủy
}

@Injectable()
export class CancelOrderService {
  private readonly logger = new Logger(CancelOrderService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly tonkhoManager: TonkhoManagerService,
    private readonly redisService: RedisService,
  ) {}

  /**
   * Invalidate cache cho đơn hàng (sử dụng RedisService với SCAN non-blocking)
   */
  private async invalidateDonhangCache(orderId: string): Promise<void> {
    try {
      const patterns = [
        `*donhang*${orderId}*`,
        `*donhang*`,
        `*tonkho*`,
        `*phieukho*`,
      ];

      await Promise.all(patterns.map((pattern) => this.redisService.deletePattern(pattern)));
    } catch (error) {
      this.logger.error(`[CACHE] Error invalidating donhang cache: ${error?.message || error}`);
    }
  }

  /**
   * Invalidate cache cho đơn đặt hàng (sử dụng RedisService với SCAN non-blocking)
   */
  private async invalidateDathangCache(orderId: string): Promise<void> {
    try {
      const patterns = [
        `*dathang*${orderId}*`,
        `*dathang*`,
        `*tonkho*`,
        `*phieukho*`,
      ];

      await Promise.all(patterns.map((pattern) => this.redisService.deletePattern(pattern)));
    } catch (error) {
      this.logger.error(`[CACHE] Error invalidating dathang cache: ${error?.message || error}`);
    }
  }

  /**
   * Kiểm tra xem phiếu kho có thuộc kỳ đã chốt kho hay không (nhất quán với PhieukhoService)
   */
  private async shouldSkipInventory(
    phieuKho: { ngay: Date | null; createdAt: Date; khoId: string | null },
    fallbackKhoId: string | null | undefined,
    tx: any,
    chotkhoCache: Map<string, Date | null>,
  ): Promise<boolean> {
    const effectiveKhoId = phieuKho.khoId || fallbackKhoId || DEFAULT_KHO_ID;

    let latestChotDate: Date | null;
    if (chotkhoCache.has(effectiveKhoId)) {
      latestChotDate = chotkhoCache.get(effectiveKhoId)!;
    } else {
      const latestChot = await tx.chotkho.findFirst({
        where: { khoId: effectiveKhoId, isActive: true },
        orderBy: { ngaychot: 'desc' },
        select: { ngaychot: true },
      });
      latestChotDate = latestChot ? new Date(latestChot.ngaychot) : null;
      chotkhoCache.set(effectiveKhoId, latestChotDate);
    }

    if (!latestChotDate) {
      return false;
    }

    const effectiveDate = new Date(phieuKho.ngay || phieuKho.createdAt);
    return effectiveDate <= latestChotDate;
  }

  /**
   * Hoàn trả tồn kho theo từng phiếu kho thực tế và xóa sạch PhieuKhoSanpham -> PhieuKho
   * theo đúng danh sách phieuKhoIds trong transaction.
   */
  private async revertAndDeletePhieuKhos(
    phieuKhos: any[],
    fallbackKhoId: string | null | undefined,
    orderLabel: string,
    tx: any,
  ): Promise<{ restoredItems: any[]; inventoryRestored: boolean }> {
    const restoredItems: any[] = [];
    if (!phieuKhos || phieuKhos.length === 0) {
      return { restoredItems, inventoryRestored: false };
    }

    const tonkhoOps: TonkhoOperation[] = [];
    const chotkhoCache = new Map<string, Date | null>();

    for (const pk of phieuKhos) {
      const skipInventory = await this.shouldSkipInventory(pk, fallbackKhoId, tx, chotkhoCache);
      if (skipInventory) {
        this.logger.log(
          `[CancelOrder] Bỏ qua hoàn tồn cho phiếu ${pk.maphieu} (${orderLabel}) vì nằm trước kỳ chốt kho gần nhất`,
        );
        continue;
      }

      if (pk.type !== 'xuat' && pk.type !== 'nhap') {
        continue;
      }

      const operation: 'increment' | 'decrement' = pk.type === 'xuat' ? 'increment' : 'decrement';
      const effectiveKhoId = pk.khoId || fallbackKhoId || DEFAULT_KHO_ID;

      for (const item of pk.sanpham || []) {
        const soluong = Number(item.soluong || 0);
        if (soluong <= 0) continue;

        tonkhoOps.push({
          sanphamId: item.sanphamId,
          khoId: effectiveKhoId,
          operation,
          slton: soluong,
          reason: `${operation === 'increment' ? 'Hoàn kho' : 'Trừ kho'} do hủy ${orderLabel} (phiếu ${pk.maphieu})`,
        });

        restoredItems.push({
          maphieu: pk.maphieu,
          type: pk.type,
          operation,
          khoId: effectiveKhoId,
          masp: item.sanpham?.masp,
          tensanpham: item.sanpham?.title,
          soluong,
        });
      }
    }

    if (tonkhoOps.length > 0) {
      await this.tonkhoManager.updateTonkhoAtomic(tonkhoOps, tx);
      this.logger.log(
        `[CancelOrder] Đã cập nhật tồn kho (${tonkhoOps.length} dòng) cho ${orderLabel}`,
      );
    }

    const phieuKhoIds = phieuKhos.map((pk) => pk.id);

    // Xóa bản ghi con PhieuKhoSanpham trước để tránh lỗi khóa ngoại PhieuKhoSanpham_phieuKhoId_fkey
    await tx.phieuKhoSanpham.deleteMany({
      where: { phieuKhoId: { in: phieuKhoIds } },
    });

    await tx.phieuKho.deleteMany({
      where: { id: { in: phieuKhoIds } },
    });

    this.logger.log(`[CancelOrder] Đã xóa ${phieuKhoIds.length} phiếu kho của ${orderLabel}`);

    return {
      restoredItems,
      inventoryRestored: tonkhoOps.length > 0,
    };
  }

  /**
   * Hủy đơn hàng (Donhang)
   * - Validate lý do hủy
   * - Kiểm tra status hiện tại
   * - Hoàn trả tồn kho theo phiếu kho thực tế (nếu chưa chốt kho) và xóa phiếu kho an toàn
   * - Cập nhật status = 'huy'
   */
  async cancelDonhang(dto: CancelOrderDto): Promise<any> {
    const { orderId, lydohuy, userId } = dto;

    // Validate lý do hủy
    if (!lydohuy || lydohuy.trim().length === 0) {
      throw new BadRequestException('Lý do hủy đơn hàng là bắt buộc');
    }

    if (lydohuy.trim().length < 10) {
      throw new BadRequestException('Lý do hủy phải có ít nhất 10 ký tự');
    }

    // Lấy thông tin đơn hàng kèm chi tiết phiếu kho
    const donhang = await this.prisma.donhang.findUnique({
      where: { id: orderId },
      include: {
        sanpham: {
          include: {
            sanpham: true,
          },
        },
        PhieuKho: {
          include: {
            sanpham: {
              include: {
                sanpham: true,
              },
            },
          },
        },
      },
    });

    if (!donhang) {
      throw new NotFoundException('Không tìm thấy đơn hàng');
    }

    // Kiểm tra status hiện tại
    if (donhang.status === 'huy') {
      throw new BadRequestException('Đơn hàng đã được hủy trước đó');
    }

    const oldStatus = donhang.status;

    // Transaction để đảm bảo tính toàn vẹn dữ liệu
    const result = await this.prisma.$transaction(
      async (tx) => {
        const { restoredItems, inventoryRestored } = await this.revertAndDeletePhieuKhos(
          donhang.PhieuKho,
          donhang.khoId,
          `đơn hàng ${donhang.madonhang}`,
          tx,
        );

        // Cập nhật đơn hàng: status = 'huy', thêm lý do hủy
        const updatedDonhang = await tx.donhang.update({
          where: { id: orderId },
          data: {
            status: 'huy',
            isActive: false,
            lydohuy: lydohuy.trim(),
            updatedAt: new Date(),
          },
          include: {
            sanpham: {
              include: {
                sanpham: true,
              },
            },
            khachhang: true,
          },
        });

        // Ghi log audit
        if (userId) {
          await tx.auditLog.create({
            data: {
              userId,
              action: 'UPDATE',
              entityName: 'Donhang',
              entityId: orderId,
              oldValues: { status: oldStatus },
              newValues: { status: 'huy', lydohuy: lydohuy.trim() },
              metadata: {
                actionType: 'CANCEL',
                inventoryRestored,
                restoredItems,
              },
            },
          });
        }

        return {
          success: true,
          message: inventoryRestored
            ? 'Đơn hàng đã được hủy và tồn kho đã được hoàn trả'
            : 'Đơn hàng đã được hủy',
          data: updatedDonhang,
          restoredInventory: inventoryRestored,
          oldStatus,
        };
      },
      { timeout: 15000 },
    );

    // Invalidate cache sau khi hủy đơn hàng thành công
    await this.invalidateDonhangCache(orderId);
    this.logger.log(`[CancelOrder] Cache invalidated for donhang: ${orderId}`);

    return result;
  }

  /**
   * Hủy đơn đặt hàng (Dathang)
   * - Validate lý do hủy
   * - Kiểm tra status hiện tại
   * - Điều chỉnh tồn kho theo phiếu kho thực tế (nếu chưa chốt kho) và xóa phiếu kho an toàn
   * - Cập nhật status = 'huy'
   */
  async cancelDathang(dto: CancelOrderDto): Promise<any> {
    const { orderId, lydohuy, userId } = dto;

    // Validate lý do hủy
    if (!lydohuy || lydohuy.trim().length === 0) {
      throw new BadRequestException('Lý do hủy đơn đặt hàng là bắt buộc');
    }

    if (lydohuy.trim().length < 10) {
      throw new BadRequestException('Lý do hủy phải có ít nhất 10 ký tự');
    }

    // Lấy thông tin đơn đặt hàng kèm chi tiết phiếu kho
    const dathang = await this.prisma.dathang.findUnique({
      where: { id: orderId },
      include: {
        sanpham: {
          include: {
            sanpham: true,
          },
        },
        PhieuKho: {
          include: {
            sanpham: {
              include: {
                sanpham: true,
              },
            },
          },
        },
      },
    });

    if (!dathang) {
      throw new NotFoundException('Không tìm thấy đơn đặt hàng');
    }

    // Kiểm tra status hiện tại
    if (dathang.status === 'huy') {
      throw new BadRequestException('Đơn đặt hàng đã được hủy trước đó');
    }

    const oldStatus = dathang.status;

    // Transaction để đảm bảo tính toàn vẹn dữ liệu
    const result = await this.prisma.$transaction(
      async (tx) => {
        const { restoredItems, inventoryRestored } = await this.revertAndDeletePhieuKhos(
          dathang.PhieuKho,
          dathang.khoId,
          `đơn đặt hàng ${dathang.madncc}`,
          tx,
        );

        // Cập nhật đơn đặt hàng: status = 'huy', thêm lý do hủy
        const updatedDathang = await tx.dathang.update({
          where: { id: orderId },
          data: {
            status: 'huy',
            isActive: false,
            lydohuy: lydohuy.trim(),
            updatedAt: new Date(),
          },
          include: {
            sanpham: {
              include: {
                sanpham: true,
              },
            },
            nhacungcap: true,
          },
        });

        // Ghi log audit
        if (userId) {
          await tx.auditLog.create({
            data: {
              userId,
              action: 'UPDATE',
              entityName: 'Dathang',
              entityId: orderId,
              oldValues: { status: oldStatus },
              newValues: { status: 'huy', lydohuy: lydohuy.trim() },
              metadata: {
                actionType: 'CANCEL',
                inventoryRestored,
                restoredItems,
              },
            },
          });
        }

        return {
          success: true,
          message: inventoryRestored
            ? 'Đơn đặt hàng đã được hủy và tồn kho đã được điều chỉnh'
            : 'Đơn đặt hàng đã được hủy',
          data: updatedDathang,
          restoredInventory: inventoryRestored,
          oldStatus,
        };
      },
      { timeout: 15000 },
    );

    // Invalidate cache sau khi hủy đơn đặt hàng thành công
    await this.invalidateDathangCache(orderId);
    this.logger.log(`[CancelOrder] Cache invalidated for dathang: ${orderId}`);

    return result;
  }

  /**
   * Lấy thông tin đơn hàng đã hủy
   */
  async getCanceledOrders(
    type: 'donhang' | 'dathang',
    options?: {
      skip?: number;
      take?: number;
      startDate?: Date;
      endDate?: Date;
    },
  ) {
    const where: any = {
      status: 'huy',
    };

    if (options?.startDate || options?.endDate) {
      where.updatedAt = {};
      if (options.startDate) {
        where.updatedAt.gte = options.startDate;
      }
      if (options.endDate) {
        where.updatedAt.lte = options.endDate;
      }
    }

    if (type === 'donhang') {
      return await this.prisma.donhang.findMany({
        where,
        include: {
          khachhang: true,
          sanpham: {
            include: {
              sanpham: true,
            },
          },
        },
        orderBy: {
          updatedAt: 'desc',
        },
        skip: options?.skip || 0,
        take: options?.take || 50,
      });
    } else {
      return await this.prisma.dathang.findMany({
        where,
        include: {
          nhacungcap: true,
          sanpham: {
            include: {
              sanpham: true,
            },
          },
        },
        orderBy: {
          updatedAt: 'desc',
        },
        skip: options?.skip || 0,
        take: options?.take || 50,
      });
    }
  }
}
