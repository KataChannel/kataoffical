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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DonhangController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const donhang_service_1 = require("./donhang.service");
const client_1 = require("@prisma/client");
const audit_decorator_1 = require("../auditlog/audit.decorator");
const donhang_cron_service_1 = require("./donhang-cron.service");
const cache_interceptor_1 = require("../common/cache.interceptor");
const smart_cache_decorator_1 = require("../common/smart-cache.decorator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let DonhangController = class DonhangController {
    constructor(donhangService, donhangCronService) {
        this.donhangService = donhangService;
        this.donhangCronService = donhangCronService;
    }
    create(createDonhangDto) {
        return this.donhangService.create(createDonhangDto);
    }
    ImportDonhangOld(data) {
        return this.donhangService.ImportDonhangOld(data);
    }
    ImportDonhangOldConfirmed(data) {
        return this.donhangService.ImportDonhangOldConfirmed(data.pendingOrders, data.userChoice);
    }
    ImportDonhang(data) {
        return this.donhangService.ImportDonhang(data);
    }
    async search(params) {
        return this.donhangService.search(params);
    }
    async congnokhachhang(params) {
        return this.donhangService.congnokhachhang(params);
    }
    async downloadcongnokhachhang(params, res) {
        try {
            const result = await this.donhangService.downloadcongnokhachhang(params);
            res.setHeader('Content-Type', result.contentType);
            res.setHeader('Content-Disposition', `attachment; filename="${result.filename}"`);
            res.setHeader('Content-Length', result.buffer.length);
            return res.end(result.buffer);
        }
        catch (error) {
            console.error('Error downloading congno:', error);
            return res.status(500).json({
                success: false,
                message: 'Lỗi khi tải file công nợ',
                error: error.message
            });
        }
    }
    async phieuchuyen(params) {
        return this.donhangService.phieuchuyen(params);
    }
    async dongbogiaPreview(params) {
        return this.donhangService.dongbogiaPreview(params);
    }
    async dongbogia(params) {
        return this.donhangService.dongbogia(params);
    }
    async getchogiao(params) {
        return this.donhangService.getchogiao(params);
    }
    async phieugiao(params) {
        const result = await this.donhangService.phieugiao(params);
        return result;
    }
    async searchfield(searchParams) {
        return this.donhangService.searchfield(searchParams);
    }
    findByProductId(id) {
        console.log(id);
        return this.donhangService.findByProductId(id);
    }
    findOne(id) {
        return this.donhangService.findOne(id);
    }
    async updatePhieugiao(id, updateDonhangDto) {
        const result = await this.donhangService.updatePhieugiao(id, updateDonhangDto);
        return result;
    }
    updateBulk(body) {
        return this.donhangService.updateBulk(body.ids, body.status || 'danhan');
    }
    update(id, updateDonhangDto) {
        return this.donhangService.update(id, updateDonhangDto);
    }
    async removeBulk(ids) {
        return await this.donhangService.removeBulk(ids);
    }
    remove(id) {
        return this.donhangService.remove(id);
    }
    reorder(body) {
        return this.donhangService.reorderDonHangs(body.donhangIds);
    }
    async dagiao(id, data) {
        const result = await this.donhangService.dagiao(id, data);
        console.log('result', result);
        return result;
    }
    async danhan(id, data) {
        const result = await this.donhangService.danhan(id, data);
        console.log('result', result);
        return result;
    }
    async autoCompleteOrdersDaily() {
        try {
            const result = await this.donhangCronService.autoCompleteOrdersDaily();
            return {
                success: true,
                message: 'Auto-complete cron job executed manually',
                result: result
            };
        }
        catch (error) {
            return {
                success: false,
                message: 'Failed to execute auto-complete cron job',
                error: error.message
            };
        }
    }
    async manualAutoComplete(body) {
        try {
            const result = await this.donhangCronService.manualAutoComplete(body.date);
            return result;
        }
        catch (error) {
            return {
                success: false,
                message: 'Failed to execute manual auto-complete',
                error: error.message
            };
        }
    }
    async completePendingDeliveries(sanphamId) {
        try {
            const result = await this.donhangService.completePendingDeliveriesForProduct(sanphamId);
            return result;
        }
        catch (error) {
            return {
                success: false,
                message: 'Failed to complete pending deliveries',
                error: error.message
            };
        }
    }
    async verifyOrderPrices(donhangId) {
        return this.donhangService.verifyOrderPrices(donhangId);
    }
    async getPriceAtDate(banggiaId, sanphamId, date) {
        return this.donhangService.getPriceAtDate(banggiaId, sanphamId, new Date(date));
    }
};
exports.DonhangController = DonhangController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Create Donhang', action: client_1.AuditAction.CREATE, includeResponse: true }),
    (0, smart_cache_decorator_1.SmartCache)({
        invalidate: ['donhang', 'khachhang'],
        get: { ttl: 600, keyPrefix: 'donhang' },
        updateCache: true
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('importold'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Import Donhang Cu', action: client_1.AuditAction.CREATE, includeResponse: true }),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang:*']),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "ImportDonhangOld", null);
__decorate([
    (0, common_1.Post)('importold/confirmed'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Import Donhang Cu Confirmed', action: client_1.AuditAction.CREATE, includeResponse: true }),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang:*']),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "ImportDonhangOldConfirmed", null);
__decorate([
    (0, common_1.Post)('import'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Import Donhang', action: client_1.AuditAction.CREATE, includeResponse: true }),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang:*']),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "ImportDonhang", null);
__decorate([
    (0, common_1.Post)('search'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "search", null);
__decorate([
    (0, common_1.Post)('congnokhachhang'),
    (0, cache_interceptor_1.Cache)(60),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "congnokhachhang", null);
__decorate([
    (0, common_1.Post)('downloadcongnokhachhang'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "downloadcongnokhachhang", null);
__decorate([
    (0, common_1.Post)('phieuchuyen'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "phieuchuyen", null);
__decorate([
    (0, common_1.Post)('dongbogia-preview'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "dongbogiaPreview", null);
__decorate([
    (0, common_1.Post)('dongbogia'),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang', 'khachhang']),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "dongbogia", null);
__decorate([
    (0, common_1.Post)('getchogiao'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "getchogiao", null);
__decorate([
    (0, common_1.Post)('phieugiao'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "phieugiao", null);
__decorate([
    (0, common_1.Post)('searchfield'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "searchfield", null);
__decorate([
    (0, common_1.Get)('findbysanpham/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "findByProductId", null);
__decorate([
    (0, common_1.Get)('findid/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)('phieugiao/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Update Phieugiao', action: client_1.AuditAction.UPDATE, includeResponse: true }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "updatePhieugiao", null);
__decorate([
    (0, common_1.Patch)('bulk'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Update bulk Donhang', action: client_1.AuditAction.UPDATE, includeResponse: true }),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang', 'khachhang']),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "updateBulk", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Update Donhang', action: client_1.AuditAction.UPDATE, includeResponse: true }),
    (0, smart_cache_decorator_1.SmartCache)({
        invalidate: ['donhang', 'khachhang'],
        get: { ttl: 600, keyPrefix: 'donhang' },
        updateCache: true
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('bulk'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Delete Donhang', action: client_1.AuditAction.DELETE, includeResponse: true }),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang', 'khachhang']),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "removeBulk", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Delete Donhang', action: client_1.AuditAction.DELETE, includeResponse: true }),
    (0, cache_interceptor_1.CacheInvalidate)(['donhang', 'khachhang']),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('reorder'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DonhangController.prototype, "reorder", null);
__decorate([
    (0, common_1.Post)(':id/dagiao'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Create Donhang', action: client_1.AuditAction.CREATE, includeResponse: true }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "dagiao", null);
__decorate([
    (0, common_1.Post)(':id/danhan'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Create Donhang', action: client_1.AuditAction.CREATE, includeResponse: true }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "danhan", null);
__decorate([
    (0, common_1.Get)('autoCompleteOrdersDaily'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Manual Auto Complete Orders', action: client_1.AuditAction.UPDATE, includeResponse: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "autoCompleteOrdersDaily", null);
__decorate([
    (0, common_1.Post)('manualAutoComplete'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Manual Auto Complete Orders', action: client_1.AuditAction.UPDATE, includeResponse: true }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "manualAutoComplete", null);
__decorate([
    (0, common_1.Post)('complete-pending-deliveries/:sanphamId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, audit_decorator_1.Audit)({ entity: 'Complete Pending Deliveries', action: client_1.AuditAction.UPDATE, includeResponse: true }),
    __param(0, (0, common_1.Param)('sanphamId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "completePendingDeliveries", null);
__decorate([
    (0, common_1.Get)('verify-prices/:donhangId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Verify order prices against current banggia prices' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Price verification result' }),
    __param(0, (0, common_1.Param)('donhangId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "verifyOrderPrices", null);
__decorate([
    (0, common_1.Get)('price-at-date'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Get price at specific date from history' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Historical price data' }),
    __param(0, (0, common_1.Query)('banggiaId')),
    __param(1, (0, common_1.Query)('sanphamId')),
    __param(2, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], DonhangController.prototype, "getPriceAtDate", null);
exports.DonhangController = DonhangController = __decorate([
    (0, common_1.Controller)('donhang'),
    __metadata("design:paramtypes", [donhang_service_1.DonhangService,
        donhang_cron_service_1.DonhangCronService])
], DonhangController);
//# sourceMappingURL=donhang.controller.js.map