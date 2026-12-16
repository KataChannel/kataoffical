import { HttpStatus } from '@nestjs/common';
import { NhacungcapService } from './nhacungcap.service';
export declare class NhacungcapController {
    private readonly nhacungcapService;
    constructor(nhacungcapService: NhacungcapService);
    create(data: any): Promise<{
        id: string;
        ghichu: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        isshowvat: boolean;
        name: string | null;
        diachi: string | null;
        sdt: string | null;
        email: string | null;
        tenfile: string | null;
        mancc: string;
        manccold: string | null;
    }>;
    getLastUpdatedNhacungcap(): Promise<{
        updatedAt: number;
    }>;
    import(data: any): Promise<{
        message: string;
    }>;
    findByProductIds(productIds: any): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: ({
            Sanpham: {
                id: string;
                title: string;
                ghichu: string | null;
                order: number | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                vat: import("@prisma/client/runtime/library").Decimal | null;
                subtitle: string | null;
                giaban: import("@prisma/client/runtime/library").Decimal;
                title2: string | null;
                slug: string | null;
                masp: string;
                giagoc: import("@prisma/client/runtime/library").Decimal;
                dvt: string | null;
                hinhanh: string | null;
                loadpoint: import("@prisma/client/runtime/library").Decimal | null;
                soluong: import("@prisma/client/runtime/library").Decimal | null;
                soluongkho: import("@prisma/client/runtime/library").Decimal | null;
                haohut: import("@prisma/client/runtime/library").Decimal;
            }[];
        } & {
            id: string;
            ghichu: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            isshowvat: boolean;
            name: string | null;
            diachi: string | null;
            sdt: string | null;
            email: string | null;
            tenfile: string | null;
            mancc: string;
            manccold: string | null;
        })[];
        error?: undefined;
    } | {
        statusCode: HttpStatus;
        message: string;
        error: any;
        data?: undefined;
    }>;
    findAll(query: any): Promise<{
        data: {
            id: string;
            ghichu: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            isshowvat: boolean;
            name: string | null;
            diachi: string | null;
            sdt: string | null;
            email: string | null;
            tenfile: string | null;
            mancc: string;
            manccold: string | null;
        }[];
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data?: undefined;
        error?: undefined;
    } | {
        statusCode: HttpStatus;
        message: string;
        data: {
            Sanpham: {
                id: string;
                title: string;
                ghichu: string | null;
                order: number | null;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
                vat: import("@prisma/client/runtime/library").Decimal | null;
                subtitle: string | null;
                giaban: import("@prisma/client/runtime/library").Decimal;
                title2: string | null;
                slug: string | null;
                masp: string;
                giagoc: import("@prisma/client/runtime/library").Decimal;
                dvt: string | null;
                hinhanh: string | null;
                loadpoint: import("@prisma/client/runtime/library").Decimal | null;
                soluong: import("@prisma/client/runtime/library").Decimal | null;
                soluongkho: import("@prisma/client/runtime/library").Decimal | null;
                haohut: import("@prisma/client/runtime/library").Decimal;
            }[];
        } & {
            id: string;
            ghichu: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            isshowvat: boolean;
            name: string | null;
            diachi: string | null;
            sdt: string | null;
            email: string | null;
            tenfile: string | null;
            mancc: string;
            manccold: string | null;
        };
        error?: undefined;
    } | {
        statusCode: HttpStatus;
        message: string;
        error: any;
        data?: undefined;
    }>;
    findby(param: any): Promise<({
        Sanpham: {
            id: string;
            title: string;
            ghichu: string | null;
            order: number | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            vat: import("@prisma/client/runtime/library").Decimal | null;
            subtitle: string | null;
            giaban: import("@prisma/client/runtime/library").Decimal;
            title2: string | null;
            slug: string | null;
            masp: string;
            giagoc: import("@prisma/client/runtime/library").Decimal;
            dvt: string | null;
            hinhanh: string | null;
            loadpoint: import("@prisma/client/runtime/library").Decimal | null;
            soluong: import("@prisma/client/runtime/library").Decimal | null;
            soluongkho: import("@prisma/client/runtime/library").Decimal | null;
            haohut: import("@prisma/client/runtime/library").Decimal;
        }[];
    } & {
        id: string;
        ghichu: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        isshowvat: boolean;
        name: string | null;
        diachi: string | null;
        sdt: string | null;
        email: string | null;
        tenfile: string | null;
        mancc: string;
        manccold: string | null;
    }) | {
        data: {
            id: string;
            ghichu: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            isshowvat: boolean;
            name: string | null;
            diachi: string | null;
            sdt: string | null;
            email: string | null;
            tenfile: string | null;
            mancc: string;
            manccold: string | null;
        }[];
        total: number;
        page: any;
        pageCount: number;
    } | null>;
    update(id: string, updateNhacungcapDto: any): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            id: string;
            ghichu: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            isshowvat: boolean;
            name: string | null;
            diachi: string | null;
            sdt: string | null;
            email: string | null;
            tenfile: string | null;
            mancc: string;
            manccold: string | null;
        };
        error?: undefined;
    } | {
        statusCode: HttpStatus;
        message: string;
        error: any;
        data?: undefined;
    }>;
    remove(id: string): Promise<{
        statusCode: HttpStatus;
        message: string;
        data: {
            id: string;
            ghichu: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            isshowvat: boolean;
            name: string | null;
            diachi: string | null;
            sdt: string | null;
            email: string | null;
            tenfile: string | null;
            mancc: string;
            manccold: string | null;
        };
        error?: undefined;
    } | {
        statusCode: HttpStatus;
        message: string;
        error: any;
        data?: undefined;
    }>;
}
