"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var CancelOrderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CancelOrderService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const tonkho_manager_service_1 = require("../common/tonkho-manager.service");
const redis_service_1 = require("../redis/redis.service");
const DEFAULT_KHO_ID = '4cc01811-61f5-4bdc-83de-a493764e9258';
let CancelOrderService = CancelOrderService_1 = class CancelOrderService {
    constructor(prisma, tonkhoManager, redisService) {
        this.prisma = prisma;
        this.tonkhoManager = tonkhoManager;
        this.redisService = redisService;
        this.logger = new common_1.Logger(CancelOrderService_1.name);
    }
    async invalidateDonhangCache(orderId) {
        try {
            const patterns = [
                `*donhang*${orderId}*`,
                `*donhang*`,
                `*tonkho*`,
                `*phieukho*`,
            ];
            await Promise.all(patterns.map((pattern) => this.redisService.deletePattern(pattern)));
        }
        catch (error) {
            this.logger.error(`[CACHE] Error invalidating donhang cache: ${error?.message || error}`);
        }
    }
    async invalidateDathangCache(orderId) {
        try {
            const patterns = [
                `*dathang*${orderId}*`,
                `*dathang*`,
                `*tonkho*`,
                `*phieukho*`,
            ];
            await Promise.all(patterns.map((pattern) => this.redisService.deletePattern(pattern)));
        }
        catch (error) {
            this.logger.error(`[CACHE] Error invalidating dathang cache: ${error?.message || error}`);
        }
    }
    async shouldSkipInventory(phieuKho, fallbackKhoId, tx, chotkhoCache) {
        const effectiveKhoId = phieuKho.khoId || fallbackKhoId || DEFAULT_KHO_ID;
        let latestChotDate;
        if (chotkhoCache.has(effectiveKhoId)) {
            latestChotDate = chotkhoCache.get(effectiveKhoId);
        }
        else {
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
    async revertAndDeletePhieuKhos(phieuKhos, fallbackKhoId, orderLabel, tx) {
        const restoredItems = [];
        if (!phieuKhos || phieuKhos.length === 0) {
            return { restoredItems, inventoryRestored: false };
        }
        const tonkhoOps = [];
        const chotkhoCache = new Map();
        for (const pk of phieuKhos) {
            const skipInventory = await this.shouldSkipInventory(pk, fallbackKhoId, tx, chotkhoCache);
            if (skipInventory) {
                this.logger.log(`[CancelOrder] Bỏ qua hoàn tồn cho phiếu ${pk.maphieu} (${orderLabel}) vì nằm trước kỳ chốt kho gần nhất`);
                continue;
            }
            if (pk.type !== 'xuat' && pk.type !== 'nhap') {
                continue;
            }
            const operation = pk.type === 'xuat' ? 'increment' : 'decrement';
            const effectiveKhoId = pk.khoId || fallbackKhoId || DEFAULT_KHO_ID;
            for (const item of pk.sanpham || []) {
                const soluong = Number(item.soluong || 0);
                if (soluong <= 0)
                    continue;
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
            this.logger.log(`[CancelOrder] Đã cập nhật tồn kho (${tonkhoOps.length} dòng) cho ${orderLabel}`);
        }
        const phieuKhoIds = phieuKhos.map((pk) => pk.id);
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
    async cancelDonhang(dto) {
        const { orderId, lydohuy, userId } = dto;
        if (!lydohuy || lydohuy.trim().length === 0) {
            throw new common_1.BadRequestException('Lý do hủy đơn hàng là bắt buộc');
        }
        if (lydohuy.trim().length < 10) {
            throw new common_1.BadRequestException('Lý do hủy phải có ít nhất 10 ký tự');
        }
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
            throw new common_1.NotFoundException('Không tìm thấy đơn hàng');
        }
        if (donhang.status === 'huy') {
            throw new common_1.BadRequestException('Đơn hàng đã được hủy trước đó');
        }
        const oldStatus = donhang.status;
        const result = await this.prisma.$transaction(async (tx) => {
            const { restoredItems, inventoryRestored } = await this.revertAndDeletePhieuKhos(donhang.PhieuKho, donhang.khoId, `đơn hàng ${donhang.madonhang}`, tx);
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
        }, { timeout: 15000 });
        await this.invalidateDonhangCache(orderId);
        this.logger.log(`[CancelOrder] Cache invalidated for donhang: ${orderId}`);
        return result;
    }
    async cancelDathang(dto) {
        const { orderId, lydohuy, userId } = dto;
        if (!lydohuy || lydohuy.trim().length === 0) {
            throw new common_1.BadRequestException('Lý do hủy đơn đặt hàng là bắt buộc');
        }
        if (lydohuy.trim().length < 10) {
            throw new common_1.BadRequestException('Lý do hủy phải có ít nhất 10 ký tự');
        }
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
            throw new common_1.NotFoundException('Không tìm thấy đơn đặt hàng');
        }
        if (dathang.status === 'huy') {
            throw new common_1.BadRequestException('Đơn đặt hàng đã được hủy trước đó');
        }
        const oldStatus = dathang.status;
        const result = await this.prisma.$transaction(async (tx) => {
            const { restoredItems, inventoryRestored } = await this.revertAndDeletePhieuKhos(dathang.PhieuKho, dathang.khoId, `đơn đặt hàng ${dathang.madncc}`, tx);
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
        }, { timeout: 15000 });
        await this.invalidateDathangCache(orderId);
        this.logger.log(`[CancelOrder] Cache invalidated for dathang: ${orderId}`);
        return result;
    }
    async getCanceledOrders(type, options) {
        const where = {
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
        }
        else {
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
};
exports.CancelOrderService = CancelOrderService;
exports.CancelOrderService = CancelOrderService = CancelOrderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        tonkho_manager_service_1.TonkhoManagerService,
        redis_service_1.RedisService])
], CancelOrderService);
//# sourceMappingURL=cancel-order.service.js.map