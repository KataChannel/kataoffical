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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DonhangService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment-timezone");
const prisma_service_1 = require("../../prisma/prisma.service");
const status_machine_service_1 = require("../common/status-machine.service");
const tonkho_manager_service_1 = require("../common/tonkho-manager.service");
const performance_logger_1 = require("../shared/performance-logger");
const banggia_price_history_service_1 = require("../banggia/banggia-price-history.service");
const price_history_service_1 = require("./price-history.service");
const importdata_service_1 = require("../importdata/importdata.service");
const cancel_order_service_1 = require("./cancel-order.service");
const notification_service_1 = require("../notification/notification.service");
const DEFAUL_KHO_ID = '4cc01811-61f5-4bdc-83de-a493764e9258';
const DEFAUL_BANGGIA_ID = '84a62698-5784-4ac3-b506-5e662d1511cb';
let DonhangService = class DonhangService {
    constructor(prisma, _ImportdataService, statusMachine, tonkhoManager, cancelOrderService, priceHistoryService, donhangPriceHistoryService, notificationService) {
        this.prisma = prisma;
        this._ImportdataService = _ImportdataService;
        this.statusMachine = statusMachine;
        this.tonkhoManager = tonkhoManager;
        this.cancelOrderService = cancelOrderService;
        this.priceHistoryService = priceHistoryService;
        this.donhangPriceHistoryService = donhangPriceHistoryService;
        this.notificationService = notificationService;
    }
    formatDateForFilename() {
        const now = new Date();
        const year = now.getFullYear();
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const day = now.getDate().toString().padStart(2, '0');
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const seconds = now.getSeconds().toString().padStart(2, '0');
        return `${year}${month}${day}_${hours}${minutes}${seconds}`;
    }
    formatDateUnderscored() {
        return this.formatDateForFilename();
    }
    convertDateFilters(filters) {
        const result = {};
        if (filters.fromDate) {
            result.fromDate = new Date(filters.fromDate);
        }
        if (filters.toDate) {
            result.toDate = new Date(filters.toDate);
        }
        return result;
    }
    getStartOfDay(date) {
        const d = new Date(date);
        d.setUTCHours(0, 0, 0, 0);
        return d;
    }
    getEndOfDay(date) {
        const d = new Date(date);
        d.setUTCHours(23, 59, 59, 999);
        return d;
    }
    async updateTonKhoSafe(prisma, sanphamId, updateData) {
        try {
            await prisma.tonKho.upsert({
                where: { sanphamId },
                create: {
                    sanphamId,
                    slton: this.getCreateValue(updateData.slton),
                    slchogiao: this.getCreateValue(updateData.slchogiao),
                    slchonhap: this.getCreateValue(updateData.slchonhap),
                },
                update: updateData,
            });
        }
        catch (error) {
            console.error(`Error updating TonKho for sanphamId ${sanphamId}:`, error);
            throw error;
        }
    }
    getCreateValue(operation) {
        if (!operation)
            return 0;
        if (operation.increment)
            return operation.increment;
        if (operation.decrement)
            return -operation.decrement;
        return 0;
    }
    async generateNextOrderCode() {
        const lastOrder = await this.prisma.donhang.findFirst({
            orderBy: { createdAt: 'desc' },
        });
        let nextCode = 'TG-AA00001';
        if (lastOrder) {
            nextCode = this.incrementOrderCode(lastOrder.madonhang);
        }
        return nextCode;
    }
    incrementOrderCode(orderCode) {
        const prefix = 'TG-';
        const letters = orderCode.slice(3, 5);
        const numbers = parseInt(orderCode.slice(5), 10);
        let newLetters = letters;
        let newNumbers = numbers + 1;
        if (newNumbers > 99999) {
            newNumbers = 1;
            newLetters = this.incrementLetters(letters);
        }
        return `${prefix}${newLetters}${newNumbers.toString().padStart(5, '0')}`;
    }
    incrementLetters(letters) {
        let firstChar = letters.charCodeAt(0);
        let secondChar = letters.charCodeAt(1);
        if (secondChar === 90) {
            if (firstChar === 90)
                return 'ZZ';
            firstChar++;
            secondChar = 65;
        }
        else {
            secondChar++;
        }
        return String.fromCharCode(firstChar) + String.fromCharCode(secondChar);
    }
    async reorderDonHangs(donhangIds) {
        for (let i = 0; i < donhangIds.length; i++) {
            await this.prisma.donhang.update({
                where: { id: donhangIds[i] },
                data: { order: i + 1 },
            });
        }
    }
    async search(params) {
        return await performance_logger_1.PerformanceLogger.logAsync('DonhangService.search', async () => {
            const { Batdau, Ketthuc, Type, pageSize: rawPageSize = 10, pageNumber: rawPageNumber = 1, query, } = params;
            const pageSize = Math.min(Math.max(Number(rawPageSize) || 10, 1), 1000);
            const pageNumber = Math.max(Number(rawPageNumber) || 1, 1);
            const ngaygiao = Batdau || Ketthuc
                ? {
                    ...(Batdau && { gte: new Date(Batdau) }),
                    ...(Ketthuc && { lte: new Date(Ketthuc) }),
                }
                : undefined;
            const where = {
                ...(ngaygiao && { ngaygiao }),
                status: Array.isArray(params.Status)
                    ? { in: params.Status }
                    : params.Status,
            };
            if (Type && Type !== 'all') {
                where.khachhang = { loaikh: Type };
            }
            if (query) {
                where.OR = [
                    { madonhang: { contains: query, mode: 'insensitive' } },
                    { khachhang: { name: { contains: query, mode: 'insensitive' } } },
                ];
            }
            const [total, donhangs] = await Promise.all([
                this.prisma.donhang.count({ where }),
                this.prisma.donhang.findMany({
                    where,
                    include: {
                        sanpham: {
                            include: {
                                sanpham: true,
                            },
                        },
                        khachhang: true,
                    },
                    orderBy: { createdAt: 'desc' },
                    skip: (pageNumber - 1) * pageSize,
                    take: pageSize,
                }),
            ]);
            const result = donhangs.map(({ khachhang, sanpham, ...donhang }) => ({
                ...donhang,
                sanpham: sanpham.map((item) => {
                    const ttnhanVal = parseFloat((item.ttnhan ?? 0).toString());
                    const vatVal = parseFloat((item.vat ?? 0).toString());
                    return {
                        ...item.sanpham,
                        idSP: item.idSP,
                        giaban: item.giaban,
                        sldat: parseFloat((item.sldat ?? 0).toFixed(3)),
                        slgiao: parseFloat((item.slgiao ?? 0).toFixed(3)),
                        slnhan: parseFloat((item.slnhan ?? 0).toFixed(3)),
                        ttdat: parseFloat((item.ttdat ?? 0).toFixed(3)),
                        ttgiao: parseFloat((item.ttgiao ?? 0).toFixed(3)),
                        ttnhan: ttnhanVal,
                        vat: donhang.isshowvat ? vatVal : 0,
                        ttsauvat: donhang.isshowvat ? parseFloat((ttnhanVal * (1 + vatVal)).toFixed(3)) : ttnhanVal,
                        ghichu: item.ghichu,
                    };
                }),
                khachhang: khachhang || null,
                name: khachhang?.name,
            }));
            return {
                data: result,
                total,
                pageNumber,
                pageSize,
                totalPages: Math.ceil(total / pageSize),
            };
        }, params);
    }
    async congnokhachhang(params) {
        return await performance_logger_1.PerformanceLogger.logAsync('DonhangService.congnokhachhang', async () => {
            const { Batdau, Ketthuc, Status, khachhangIds, query } = params;
            console.time('congnokhachhang-query');
            const whereConditions = {};
            if (Batdau && Ketthuc) {
                whereConditions.ngaygiao = {
                    gte: new Date(Batdau),
                    lte: new Date(Ketthuc),
                };
            }
            if (Status && Array.isArray(Status) && Status.length > 0) {
                whereConditions.status = { in: Status };
            }
            if (khachhangIds && Array.isArray(khachhangIds) && khachhangIds.length > 0) {
                whereConditions.khachhangId = { in: khachhangIds };
            }
            if (query) {
                whereConditions.OR = [
                    { madonhang: { contains: query, mode: 'insensitive' } },
                    { khachhang: { name: { contains: query, mode: 'insensitive' } } },
                ];
            }
            const donhangs = await this.prisma.donhang.findMany({
                where: whereConditions,
                select: {
                    id: true,
                    madonhang: true,
                    ngaygiao: true,
                    tongtien: true,
                    tongvat: true,
                    vat: true,
                    isshowvat: true,
                    khachhang: {
                        select: {
                            name: true,
                            makh: true,
                        },
                    },
                    sanpham: {
                        select: {
                            slnhan: true,
                            giaban: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
            });
            const result = donhangs.map((donhang) => {
                let tong = 0;
                let soluong = 0;
                for (const item of donhang.sanpham) {
                    const slnhan = Number(item.slnhan) || 0;
                    if (slnhan === 0)
                        continue;
                    const giaban = Number(item.giaban) || 0;
                    tong += slnhan * giaban;
                    soluong += slnhan;
                }
                const vatRate = donhang.isshowvat ? (Number(donhang.vat) || 0) : 0;
                const tongvat = tong * vatRate;
                const tongtien = tong + tongvat;
                return {
                    id: donhang.id,
                    madonhang: donhang.madonhang,
                    ngaygiao: donhang.ngaygiao,
                    tong: tong.toFixed(3),
                    soluong: soluong.toFixed(3),
                    tongtien: parseFloat(tongtien.toFixed(3)),
                    tongvat: parseFloat(tongvat.toFixed(3)),
                    name: donhang.khachhang?.name,
                    makh: donhang.khachhang?.makh,
                };
            });
            console.timeEnd('congnokhachhang-query');
            return result || [];
        }, params);
    }
    async downloadcongnokhachhang(params) {
        const { Batdau, Ketthuc, query, ids, Status } = params;
        const dateRange = {
            gte: Batdau ? new Date(Batdau) : undefined,
            lte: Ketthuc ? new Date(Ketthuc) : undefined,
        };
        const where = {
            ngaygiao: dateRange,
            status: Array.isArray(Status) ? { in: Status } : Status,
        };
        if (ids?.length > 0) {
            where.id = { in: ids };
        }
        if (query) {
            where.OR = [
                { madonhang: { contains: query, mode: 'insensitive' } },
                { khachhang: { name: { contains: query, mode: 'insensitive' } } },
            ];
        }
        const donhangs = await this.prisma.donhang.findMany({
            where,
            include: {
                sanpham: {
                    include: {
                        sanpham: true,
                    },
                },
                khachhang: {
                    include: {
                        nhomkhachhang: true
                    }
                },
            },
            orderBy: { ngaygiao: 'asc' },
        });
        const groupedData = new Map();
        const allMonths = new Set();
        for (const dh of donhangs) {
            if (!dh.khachhang)
                continue;
            const groupName = dh.khachhang.nhomkhachhang && dh.khachhang.nhomkhachhang.length > 0
                ? dh.khachhang.nhomkhachhang[0].name
                : 'Khác';
            const customerId = dh.khachhang.id;
            const customerName = dh.khachhang.name || 'Khách lẻ';
            if (!groupedData.has(groupName)) {
                groupedData.set(groupName, new Map());
            }
            const groupCustomers = groupedData.get(groupName);
            if (!groupCustomers.has(customerId)) {
                groupCustomers.set(customerId, {
                    groupName: groupName,
                    customerName: customerName,
                    customerId: customerId,
                    tkCongNo: '131',
                    soDuDauKy: 0,
                    phatSinhTang: 0,
                    phatSinhGiam: 0,
                    soDuCuoiKy: 0,
                    monthlyData: new Map()
                });
            }
            const customerData = groupCustomers.get(customerId);
            let orderTotal = 0;
            for (const sp of dh.sanpham) {
                const slnhan = Number(sp.slnhan) || 0;
                if (slnhan > 0) {
                    const giaban = Number(sp.giaban) || 0;
                    const vat = dh.isshowvat ? (Number(sp.sanpham?.vat) || 0) : 0;
                    orderTotal += (slnhan * giaban) * (1 + vat);
                }
            }
            customerData.phatSinhTang += orderTotal;
            customerData.soDuCuoiKy += orderTotal;
            if (dh.ngaygiao) {
                const monthKey = moment(dh.ngaygiao).tz('Asia/Ho_Chi_Minh').format('MM/YYYY');
                allMonths.add(monthKey);
                const currentMonthVal = customerData.monthlyData.get(monthKey) || 0;
                customerData.monthlyData.set(monthKey, currentMonthVal + orderTotal);
            }
        }
        const sortedMonths = Array.from(allMonths).sort((a, b) => {
            return moment(a, 'MM/YYYY').toDate().getTime() - moment(b, 'MM/YYYY').toDate().getTime();
        });
        return this.createSummaryExcelFile(groupedData, sortedMonths, params);
    }
    async createSummaryExcelFile(groupedData, sortedMonths, params) {
        const ExcelJS = require('exceljs');
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Tổng Hợp Công Nợ');
        const columns = [
            { key: 'nhomkhachhang', width: 25 },
            { key: 'tenkhachhang', width: 40 },
            { key: 'tkcongno', width: 12 },
            { key: 'sodudauky', width: 18 },
            { key: 'phatsinhtang', width: 22 },
            { key: 'phatsinhgiam', width: 18 },
            { key: 'soducuoiky', width: 22 },
        ];
        sortedMonths.forEach((month, index) => {
            columns.push({ key: `month_${index}`, width: 18 });
        });
        worksheet.columns = columns;
        const totalColsChar = String.fromCharCode(65 + columns.length - 1);
        worksheet.mergeCells(`A1:${totalColsChar}1`);
        const titleCell = worksheet.getCell('A1');
        titleCell.value = 'TỔNG HỢP CÔNG NỢ PHẢI THU KHÁCH HÀNG';
        titleCell.font = { name: 'Arial', bold: true, size: 16 };
        titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
        worksheet.getRow(1).height = 35;
        worksheet.mergeCells(`A2:F2`);
        worksheet.getCell('A2').value = `Tài khoản: 131`;
        worksheet.getCell('A2').font = { name: 'Arial', italic: true, bold: true, size: 11 };
        worksheet.getCell('A2').alignment = { horizontal: 'center', vertical: 'middle' };
        worksheet.mergeCells(`G2:${totalColsChar}2`);
        const startDate = params.Batdau ? moment(params.Batdau).format('DD/MM/YYYY') : '...';
        const endDate = params.Ketthuc ? moment(params.Ketthuc).format('DD/MM/YYYY') : '...';
        worksheet.getCell('G2').value = `Từ ngày ${startDate} Đến ngày ${endDate}`;
        worksheet.getCell('G2').font = { name: 'Arial', italic: true, bold: true, size: 11 };
        worksheet.getCell('G2').alignment = { horizontal: 'left', vertical: 'middle' };
        worksheet.getRow(2).height = 25;
        const setHeader = (ref, val, color = 'FFFFFF00') => {
            const c = worksheet.getCell(ref);
            c.value = val;
            c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: color } };
            c.font = { name: 'Arial', bold: true, size: 10 };
            c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
            c.border = { top: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' }, bottom: { style: 'thin' } };
        };
        ['A', 'B', 'C', 'D', 'E', 'F', 'G'].forEach(col => worksheet.mergeCells(`${col}3:${col}4`));
        worksheet.getRow(3).height = 40;
        setHeader('A3', 'NHÓM KHÁCH HÀNG');
        setHeader('B3', 'Tên khách hàng');
        setHeader('C3', 'TK công nợ', 'FFD9D9D9');
        setHeader('D3', 'Số dư đầu kỳ', 'FFD9D9D9');
        setHeader('E3', 'Phát sinh tăng\n(DOANH SỐ TỔNG-VAT)');
        setHeader('F3', 'Phát sinh giảm', 'FFD9D9D9');
        setHeader('G3', 'Số dư cuối kỳ', 'FFD9D9D9');
        if (sortedMonths.length > 0) {
            const startMonthColIndex = 7;
            const endMonthColIndex = startMonthColIndex + sortedMonths.length - 1;
            const startColChar = String.fromCharCode(65 + startMonthColIndex);
            const endColChar = String.fromCharCode(65 + endMonthColIndex);
            worksheet.mergeCells(`${startColChar}3:${endColChar}3`);
            const tdHeader = worksheet.getCell(`${startColChar}3`);
            tdHeader.value = 'Trong đó';
            tdHeader.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9D9D9' } };
            tdHeader.font = { name: 'Arial', bold: true, size: 10 };
            tdHeader.alignment = { horizontal: 'center', vertical: 'middle' };
            tdHeader.border = { top: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' }, bottom: { style: 'thin' } };
            sortedMonths.forEach((month, idx) => {
                setHeader(`${String.fromCharCode(65 + startMonthColIndex + idx)}4`, `Tháng ${month}`, 'FFD9D9D9');
            });
        }
        let currentRowIndex = 5;
        const sortedGroups = Array.from(groupedData.keys()).sort();
        for (const groupName of sortedGroups) {
            const customers = groupedData.get(groupName);
            const sortedCustomerIds = Array.from(customers.keys());
            if (sortedCustomerIds.length === 0)
                continue;
            const groupStartRow = currentRowIndex;
            for (const custId of sortedCustomerIds) {
                const custData = customers.get(custId);
                const row = worksheet.getRow(currentRowIndex);
                row.getCell(1).value = groupName;
                row.getCell(2).value = custData.customerName;
                row.getCell(3).value = custData.tkCongNo;
                row.getCell(4).value = custData.soDuDauKy || '';
                row.getCell(5).value = custData.phatSinhTang;
                row.getCell(6).value = custData.phatSinhGiam || '';
                row.getCell(7).value = custData.soDuCuoiKy;
                sortedMonths.forEach((month, idx) => {
                    row.getCell(8 + idx).value = custData.monthlyData.get(month) || '';
                    row.getCell(8 + idx).numFmt = '#,##0.00';
                });
                [4, 5, 6, 7].forEach(c => {
                    row.getCell(c).numFmt = '#,##0.00';
                    row.getCell(c).alignment = { horizontal: 'right' };
                });
                currentRowIndex++;
            }
            if (currentRowIndex - 1 >= groupStartRow) {
                worksheet.mergeCells(`A${groupStartRow}:A${currentRowIndex - 1}`);
                const gCell = worksheet.getCell(`A${groupStartRow}`);
                gCell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };
                gCell.font = { bold: true };
                gCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFF00' } };
            }
        }
        for (let r = 3; r < currentRowIndex; r++) {
            const row = worksheet.getRow(r);
            for (let c = 1; c <= columns.length; c++) {
                row.getCell(c).border = { top: { style: 'thin' }, left: { style: 'thin' }, right: { style: 'thin' }, bottom: { style: 'thin' } };
            }
        }
        const dateStr = this.formatDateForFilename();
        const filename = `TongHopCongNo_${dateStr}.xlsx`;
        const buffer = await workbook.xlsx.writeBuffer();
        return {
            buffer: buffer,
            filename: filename,
            contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        };
    }
    async createCongnoExcelFile(data, params) {
        const ExcelJS = require('exceljs');
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Công Nợ Khách Hàng');
        const columns = [
            { key: 'ngaygiao', header: 'Ngày Giao', width: 15 },
            { key: 'makhachhang', header: 'Mã Khách Hàng', width: 15 },
            { key: 'tenkhachhang', header: 'Tên Khách Hàng', width: 25 },
            { key: 'madonhang', header: 'Mã Đơn Hàng', width: 15 },
            { key: 'mahang', header: 'Mã Hàng', width: 15 },
            { key: 'tenhang', header: 'Tên Hàng', width: 30 },
            { key: 'dvt', header: 'ĐVT', width: 10 },
            { key: 'soluong', header: 'Số Lượng', width: 12 },
            { key: 'dongia', header: 'Đơn Giá', width: 15 },
            { key: 'thanhtientruocvat', header: 'Thành Tiền Trước VAT', width: 20 },
            { key: 'ghichu', header: 'Ghi Chú', width: 20 },
            { key: 'vat', header: 'VAT (%)', width: 10 },
            { key: 'dongiavathoadon', header: 'Đơn Giá VAT', width: 15 },
            { key: 'thanhtiensauvat', header: 'Thành Tiền Sau VAT', width: 20 },
            { key: 'tongtiensauvat', header: 'Tổng Tiền Sau Thuế', width: 20 },
            { key: 'tongtientruocthue', header: 'Tổng Tiền Trước Thuế', width: 20 },
            { key: 'tongcong', header: 'Tổng Cộng Khách Hàng', width: 25 }
        ];
        worksheet.columns = columns;
        const setFallbackLogo = () => {
            const logoCell = worksheet.getCell('A1');
            logoCell.value = 'TRAN GIA';
            logoCell.font = {
                bold: true,
                size: 16,
                color: { argb: 'FFFF0000' }
            };
            logoCell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFFFCC00' }
            };
            logoCell.alignment = { horizontal: 'left', vertical: 'middle' };
            logoCell.border = {
                top: { style: 'thin' },
                left: { style: 'thin' },
                bottom: { style: 'thin' },
                right: { style: 'thin' }
            };
            worksheet.getRow(1).height = 30;
        };
        try {
            const response = await fetch('https://tg.rausachtrangia.com/images/logo.svg');
            if (response.ok) {
                const imageBuffer = await response.arrayBuffer();
                const imageId = workbook.addImage({
                    buffer: imageBuffer,
                    extension: 'png',
                });
                worksheet.mergeCells('A1:P1');
                worksheet.addImage(imageId, {
                    tl: { col: 0, row: 0 },
                    ext: { width: 200, height: 60 }
                });
                worksheet.getRow(1).height = 60 * 0.75;
            }
            else {
                worksheet.mergeCells('A1:P1');
                setFallbackLogo();
            }
        }
        catch (error) {
            console.error('Error loading logo image:', error);
            worksheet.mergeCells('A1:H1');
            worksheet.mergeCells('I1:P1');
            setFallbackLogo();
        }
        const groupedData = this.groupDataByCustomerAndDate(data);
        const firstCustomer = groupedData[0];
        worksheet.getCell('A4').value = `Tên Khách Hàng: ${firstCustomer?.tenkhachhang || ''}`;
        worksheet.getCell('A5').value = `Địa chỉ: ${firstCustomer?.diachi || ''}`;
        worksheet.getCell('A6').value = `Điện thoại: ${firstCustomer?.SDT || ''}`;
        worksheet.getCell('A7').value = `Người Liên Hệ: ${firstCustomer?.nguoilienhe || ''}`;
        worksheet.getCell('I7').value = `Email: ${firstCustomer?.email || ''}`;
        worksheet.mergeCells('A4:P4');
        worksheet.mergeCells('A5:P5');
        worksheet.mergeCells('A6:P6');
        worksheet.mergeCells('A7:H7');
        worksheet.mergeCells('I7:P7');
        const titleCell = worksheet.getCell('A2');
        titleCell.value = 'BÁO CÁO CÔNG NỢ KHÁCH HÀNG';
        titleCell.font = { bold: true, size: 14 };
        titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
        worksheet.mergeCells('A2:P2');
        if (params.Batdau || params.Ketthuc) {
            const dateRange = `Từ ngày: ${params.Batdau ? moment(params.Batdau).format('DD/MM/YYYY') : 'N/A'} - Đến ngày: ${params.Ketthuc ? moment(params.Ketthuc).format('DD/MM/YYYY') : 'N/A'}`;
            const dateCell = worksheet.getCell('A3');
            dateCell.value = dateRange;
            dateCell.alignment = { horizontal: 'center', vertical: 'middle' };
            worksheet.mergeCells('A3:P3');
        }
        worksheet.getRow(1).height = 30;
        worksheet.getRow(2).height = 25;
        worksheet.getRow(3).height = 20;
        columns.forEach((column, index) => {
            const cell = worksheet.getCell(10, index + 1);
            cell.value = column.header;
        });
        const headerRow = worksheet.getRow(10);
        headerRow.font = { bold: true, color: { argb: 'FFFFFF' } };
        headerRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: '366092' }
        };
        headerRow.alignment = { horizontal: 'center', vertical: 'middle' };
        headerRow.height = 25;
        let currentRow = 11;
        const mergeRanges = [];
        for (const customerData of groupedData) {
            const customerStartRow = currentRow;
            for (const dateGroup of customerData.dateGroups) {
                const dateStartRow = currentRow;
                const orderGroups = new Map();
                dateGroup.items.forEach(item => {
                    const orderKey = item.madonhang || 'unknown-order';
                    if (!orderGroups.has(orderKey)) {
                        orderGroups.set(orderKey, []);
                    }
                    orderGroups.get(orderKey).push(item);
                });
                for (const [orderKey, orderItems] of orderGroups) {
                    const orderStartRow = currentRow;
                    for (const item of orderItems) {
                        const row = worksheet.getRow(currentRow);
                        const ngaygiao = item.ngaygiao ? new Date(item.ngaygiao) : null;
                        row.values = {
                            ngaygiao: ngaygiao ? moment(ngaygiao).tz('Asia/Ho_Chi_Minh').format("DD/MM/YYYY") : '',
                            makhachhang: item.makhachhang || '',
                            tenkhachhang: item.tenkhachhang || '',
                            madonhang: item.madonhang || '',
                            mahang: item.mahang || '',
                            tenhang: item.tenhang || '',
                            dvt: item.dvt || '',
                            soluong: Number(item.soluong) || 0,
                            dongia: Number(item.dongia) || 0,
                            thanhtientruocvat: Number(item.thanhtientruocvat) || 0,
                            vat: Number(item.vat) || 0,
                            dongiavathoadon: Number(item.dongiavathoadon) || 0,
                            thanhtiensauvat: Number(item.thanhtiensauvat) || 0,
                            ghichu: item.ghichu || '',
                            tongtiensauvat: Number(item.tongtiensauvat) || 0,
                            tongtientruocthue: Number(item.tongtientruocthue) || 0,
                            tongcong: Number(customerData.tongtiensauvat) || 0
                        };
                        ['soluong', 'dongia', 'thanhtientruocvat', 'dongiavathoadon', 'thanhtiensauvat', 'tongtiensauvat', 'tongtientruocthue', 'tongcong'].forEach(col => {
                            const cell = row.getCell(col);
                            cell.numFmt = '#,##0.00';
                            cell.alignment = { horizontal: 'right' };
                        });
                        ['vat'].forEach(col => {
                            const cell = row.getCell(col);
                            cell.numFmt = '0.00%';
                            cell.alignment = { horizontal: 'right' };
                        });
                        currentRow++;
                    }
                    const orderEndRow = currentRow - 1;
                    if (orderEndRow > orderStartRow) {
                        const makhachhangColIndex = columns.findIndex(c => c.key === 'makhachhang') + 1;
                        const tenkhachhangColIndex = columns.findIndex(c => c.key === 'tenkhachhang') + 1;
                        const madonhangColIndex = columns.findIndex(c => c.key === 'madonhang') + 1;
                        mergeRanges.push({
                            range: `${String.fromCharCode(64 + makhachhangColIndex)}${orderStartRow}:${String.fromCharCode(64 + makhachhangColIndex)}${orderEndRow}`,
                            value: orderItems[0].makhachhang || ''
                        });
                        mergeRanges.push({
                            range: `${String.fromCharCode(64 + tenkhachhangColIndex)}${orderStartRow}:${String.fromCharCode(64 + tenkhachhangColIndex)}${orderEndRow}`,
                            value: orderItems[0].tenkhachhang || ''
                        });
                        mergeRanges.push({
                            range: `${String.fromCharCode(64 + madonhangColIndex)}${orderStartRow}:${String.fromCharCode(64 + madonhangColIndex)}${orderEndRow}`,
                            value: orderItems[0].madonhang || ''
                        });
                    }
                }
                const dateEndRow = currentRow - 1;
                if (dateEndRow > dateStartRow) {
                    const ngaygiaoColIndex = columns.findIndex(c => c.key === 'ngaygiao') + 1;
                    mergeRanges.push({
                        range: `${String.fromCharCode(64 + ngaygiaoColIndex)}${dateStartRow}:${String.fromCharCode(64 + ngaygiaoColIndex)}${dateEndRow}`,
                        value: dateGroup.items[0].ngaygiao ? moment(dateGroup.items[0].ngaygiao).tz('Asia/Ho_Chi_Minh').format("DD/MM/YYYY") : ''
                    });
                    const tongtiensauvatColIndex = columns.findIndex(c => c.key === 'tongtiensauvat') + 1;
                    mergeRanges.push({
                        range: `${String.fromCharCode(64 + tongtiensauvatColIndex)}${dateStartRow}:${String.fromCharCode(64 + tongtiensauvatColIndex)}${dateEndRow}`,
                        value: dateGroup.items[0].tongtiensauvat
                    });
                    const tongtientruocthueColIndex = columns.findIndex(c => c.key === 'tongtientruocthue') + 1;
                    mergeRanges.push({
                        range: `${String.fromCharCode(64 + tongtientruocthueColIndex)}${dateStartRow}:${String.fromCharCode(64 + tongtientruocthueColIndex)}${dateEndRow}`,
                        value: dateGroup.items[0].tongtientruocthue
                    });
                }
            }
            const customerEndRow = currentRow - 1;
            if (customerEndRow > customerStartRow) {
                const tongcongColIndex = columns.findIndex(c => c.key === 'tongcong') + 1;
                mergeRanges.push({
                    range: `${String.fromCharCode(64 + tongcongColIndex)}${customerStartRow}:${String.fromCharCode(64 + tongcongColIndex)}${customerEndRow}`,
                    value: customerData.tongtiensauvat
                });
            }
        }
        const appliedRanges = new Set();
        mergeRanges.forEach(merge => {
            if (!appliedRanges.has(merge.range)) {
                try {
                    worksheet.mergeCells(merge.range);
                    appliedRanges.add(merge.range);
                    const cell = worksheet.getCell(merge.range.split(':')[0]);
                    cell.alignment = { horizontal: 'center', vertical: 'middle' };
                    cell.font = { bold: true };
                }
                catch (error) {
                    console.warn(`Warning: Could not merge range ${merge.range}:`, error.message);
                }
            }
        });
        worksheet.eachRow((row, rowNumber) => {
            row.eachCell((cell) => {
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });
        });
        const dateStr = this.formatDateForFilename();
        const filename = `CongNoKhachHang_${dateStr}.xlsx`;
        const buffer = await workbook.xlsx.writeBuffer();
        return {
            buffer: buffer,
            filename: filename,
            contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        };
    }
    groupDataByCustomerAndDate(data) {
        const customerMap = new Map();
        data.forEach(item => {
            const customerKey = item.makhachhang || 'unknown-customer';
            if (!customerMap.has(customerKey)) {
                customerMap.set(customerKey, {
                    makhachhang: item.makhachhang,
                    tenkhachhang: item.tenkhachhang,
                    diachi: item.diachi,
                    SDT: item.SDT,
                    email: item.email,
                    tongtiensauvat: 0,
                    items: [],
                    dateGroups: []
                });
            }
            const customer = customerMap.get(customerKey);
            customer.items.push(item);
        });
        customerMap.forEach(customer => {
            const dateMap = new Map();
            customer.items.forEach(item => {
                const dateKey = item.ngaygiaoNormalized || 'no-date';
                if (!dateMap.has(dateKey)) {
                    dateMap.set(dateKey, {
                        date: item.ngaygiao,
                        dateKey: dateKey,
                        items: [],
                        tongtiensauvat: 0,
                        combinationKey: `${customer.makhachhang}|${dateKey}`
                    });
                }
                const dateGroup = dateMap.get(dateKey);
                dateGroup.items.push(item);
                if (dateGroup.items.length === 1) {
                    dateGroup.tongtiensauvat = Number(item.tongtiensauvat) || 0;
                }
            });
            customer.dateGroups = Array.from(dateMap.values()).sort((a, b) => {
                if (!a.date && !b.date)
                    return 0;
                if (!a.date)
                    return 1;
                if (!b.date)
                    return -1;
                return new Date(a.date).getTime() - new Date(b.date).getTime();
            });
            customer.tongtiensauvat = customer.dateGroups.reduce((sum, dateGroup) => {
                return sum + dateGroup.tongtiensauvat;
            }, 0);
        });
        return Array.from(customerMap.values()).sort((a, b) => (a.tenkhachhang || '').localeCompare(b.tenkhachhang || ''));
    }
    groupDataByCustomer(data) {
        const customerMap = new Map();
        data.forEach(item => {
            const customerKey = item.makhachhang || 'unknown';
            if (!customerMap.has(customerKey)) {
                customerMap.set(customerKey, {
                    makhachhang: item.makhachhang,
                    tenkhachhang: item.tenkhachhang,
                    tongtiensauvat: 0,
                    items: []
                });
            }
            const customer = customerMap.get(customerKey);
            customer.items.push(item);
            customer.tongtiensauvat += Number(item.thanhtiensauvat) || 0;
        });
        return Array.from(customerMap.values()).sort((a, b) => (a.tenkhachhang || '').localeCompare(b.tenkhachhang || ''));
    }
    async getchogiao(params) {
        const { Batdau, Ketthuc, Type } = params;
        const dateRange = {
            gte: Batdau ? new Date(Batdau) : undefined,
            lte: Ketthuc ? new Date(Ketthuc) : undefined,
        };
        const donhangs = await this.prisma.donhang.findMany({
            where: {
                ngaygiao: dateRange,
            },
            include: {
                sanpham: {
                    include: { sanpham: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        const productMap = new Map();
        for (const dh of donhangs) {
            for (const sp of dh.sanpham) {
                if (!sp?.sanpham)
                    continue;
                const key = sp.idSP;
                if (productMap.has(key)) {
                    productMap.get(key).sldat += Number(sp.sldat) || 0;
                }
                else {
                    productMap.set(key, {
                        title: sp.sanpham.title,
                        masp: sp.sanpham.masp,
                        sldat: Number(sp.sldat) || 0,
                    });
                }
            }
        }
        return Array.from(productMap, ([idSP, value]) => ({
            idSP,
            title: value.title,
            masp: value.masp,
            slchogiaott: parseFloat(value.sldat.toFixed(3)),
        }));
    }
    parseDongbogiaParams(params) {
        if (Array.isArray(params)) {
            return { listdonhang: params, useCustomerBanggia: false };
        }
        return {
            listdonhang: Array.isArray(params?.ids) ? params.ids : [],
            useCustomerBanggia: Boolean(params?.useCustomerBanggia),
        };
    }
    resolveDongbogiaPriceLists(donhang, useCustomerBanggia) {
        const banggiaDon = donhang.banggia || null;
        const banggiaKH = donhang.khachhang?.banggia || null;
        if (useCustomerBanggia) {
            const banggiaUuTien = banggiaKH || banggiaDon;
            const usingKhBanggia = Boolean(banggiaKH);
            const banggiaFallback = banggiaKH && banggiaDon && banggiaDon.id !== banggiaKH.id ? banggiaDon : null;
            const shouldUpdateBanggiaId = Boolean(banggiaKH && donhang.banggiaId !== banggiaKH.id);
            return { banggiaUuTien, usingKhBanggia, banggiaFallback, shouldUpdateBanggiaId };
        }
        const banggiaUuTien = banggiaDon || banggiaKH;
        const usingKhBanggia = !banggiaDon && Boolean(banggiaKH);
        const banggiaFallback = banggiaDon && banggiaKH && banggiaDon.id !== banggiaKH.id ? banggiaKH : null;
        return { banggiaUuTien, usingKhBanggia, banggiaFallback, shouldUpdateBanggiaId: false };
    }
    resolveProductSyncPrice(sanphamId, banggiaUuTien, usingKhBanggia, banggiaFallback, useCustomerBanggia, banggiaDefault) {
        const giaSanpham = banggiaUuTien?.sanpham?.find((bgsp) => bgsp.sanphamId === sanphamId);
        const giaSanphamFallback = banggiaFallback?.sanpham?.find((bgsp) => bgsp.sanphamId === sanphamId);
        const giaSanphamDefault = banggiaDefault?.sanpham?.find((bgsp) => bgsp.sanphamId === sanphamId);
        if (giaSanpham && Number(giaSanpham.giaban) > 0) {
            return {
                giaban: Number(giaSanpham.giaban),
                giaSource: `bảng giá ${banggiaUuTien.mabanggia} (${usingKhBanggia ? 'của khách hàng' : 'trên đơn hàng'})`,
            };
        }
        if (giaSanphamFallback && Number(giaSanphamFallback.giaban) > 0) {
            return {
                giaban: Number(giaSanphamFallback.giaban),
                giaSource: `bảng giá ${banggiaFallback.mabanggia} (fallback từ ${useCustomerBanggia ? 'đơn hàng' : 'khách hàng'})`,
            };
        }
        if (giaSanphamDefault && Number(giaSanphamDefault.giaban) > 0) {
            return {
                giaban: Number(giaSanphamDefault.giaban),
                giaSource: 'bảng giá BG04 mặc định (fallback)',
            };
        }
        return {
            giaban: 0,
            giaSource: 'none',
        };
    }
    async dongbogiaPreview(params) {
        const { listdonhang, useCustomerBanggia } = this.parseDongbogiaParams(params);
        const previews = [];
        const banggiaDefault = await this.prisma.banggia.findUnique({
            where: { id: DEFAUL_BANGGIA_ID },
            include: { sanpham: { include: { sanpham: true } } },
        });
        for (const donhangId of listdonhang) {
            try {
                const donhang = await this.prisma.donhang.findUnique({
                    where: { id: donhangId },
                    include: {
                        banggia: {
                            include: {
                                sanpham: { include: { sanpham: true } },
                            },
                        },
                        khachhang: {
                            include: {
                                banggia: {
                                    include: {
                                        sanpham: { include: { sanpham: true } },
                                    },
                                },
                            },
                        },
                        sanpham: { include: { sanpham: true } },
                    },
                });
                if (!donhang)
                    continue;
                const { banggiaUuTien, usingKhBanggia, banggiaFallback, shouldUpdateBanggiaId, } = this.resolveDongbogiaPriceLists(donhang, useCustomerBanggia);
                if (!banggiaUuTien)
                    continue;
                const products = [];
                let hasPriceChanges = false;
                for (const sp of donhang.sanpham) {
                    const { giaban: newPrice, giaSource } = this.resolveProductSyncPrice(sp.idSP, banggiaUuTien, usingKhBanggia, banggiaFallback, useCustomerBanggia, banggiaDefault);
                    const oldPrice = Number(sp.giaban) || 0;
                    const changed = Math.abs(oldPrice - newPrice) > 0.01;
                    if (changed)
                        hasPriceChanges = true;
                    products.push({
                        title: sp.sanpham?.title || '',
                        masp: sp.sanpham?.masp || '',
                        oldPrice,
                        newPrice,
                        giaSource: giaSource === 'none' ? 'Không tìm thấy' : giaSource,
                        changed,
                        slnhan: Number(sp.slnhan) || 0,
                        sldat: Number(sp.sldat) || 0,
                    });
                }
                previews.push({
                    donhangId: donhang.id,
                    madonhang: donhang.madonhang,
                    khachhang: donhang.khachhang?.name || '',
                    banggiaOnDon: donhang.banggia
                        ? { mabanggia: donhang.banggia.mabanggia, title: donhang.banggia.title }
                        : null,
                    banggiaOnKH: donhang.khachhang?.banggia
                        ? { mabanggia: donhang.khachhang.banggia.mabanggia, title: donhang.khachhang.banggia.title }
                        : null,
                    banggiaUsed: {
                        mabanggia: banggiaUuTien.mabanggia,
                        title: banggiaUuTien.title,
                        source: usingKhBanggia ? 'Khách hàng' : 'Đơn hàng',
                    },
                    hasPriceChanges,
                    willUpdateOrderBanggia: shouldUpdateBanggiaId,
                    hasChanges: hasPriceChanges || shouldUpdateBanggiaId,
                    products,
                });
            }
            catch (err) {
                console.error(`Preview error for ${donhangId}:`, err);
            }
        }
        return { previews, useCustomerBanggia };
    }
    async dongbogia(params) {
        const { listdonhang, useCustomerBanggia } = this.parseDongbogiaParams(params);
        console.log('Đồng bộ giá cho danh sách đơn hàng:', {
            count: listdonhang.length,
            useCustomerBanggia,
        });
        let totalUpdatedCount = 0;
        let totalErrorCount = 0;
        const batchSize = 5;
        for (let i = 0; i < listdonhang.length; i += batchSize) {
            const batch = listdonhang.slice(i, i + batchSize);
            console.log(`Xử lý batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(listdonhang.length / batchSize)} với ${batch.length} đơn hàng`);
            try {
                const batchResult = await this.prisma.$transaction(async (prisma) => {
                    let updatedCount = 0;
                    let errorCount = 0;
                    const banggiaDefault = await prisma.banggia.findUnique({
                        where: { id: DEFAUL_BANGGIA_ID },
                        include: {
                            sanpham: {
                                include: {
                                    sanpham: true
                                }
                            },
                        },
                    });
                    for (const donhangId of batch) {
                        try {
                            const donhang = await prisma.donhang.findUnique({
                                where: { id: donhangId },
                                include: {
                                    banggia: {
                                        include: {
                                            sanpham: {
                                                include: {
                                                    sanpham: true
                                                }
                                            },
                                        },
                                    },
                                    khachhang: {
                                        include: {
                                            banggia: {
                                                include: {
                                                    sanpham: {
                                                        include: {
                                                            sanpham: true
                                                        }
                                                    },
                                                },
                                            },
                                        },
                                    },
                                    sanpham: {
                                        include: {
                                            sanpham: true
                                        }
                                    },
                                },
                            });
                            console.log(`Đơn hàng ${donhangId} đã được tìm thấy`);
                            if (!donhang) {
                                console.warn(`Đơn hàng ${donhangId} không tồn tại`);
                                errorCount++;
                                continue;
                            }
                            if (!donhang.banggia && !donhang.khachhang?.banggia) {
                                console.warn(`Đơn hàng ${donhang.madonhang} không có bảng giá (trên đơn và trên khách hàng)`);
                                errorCount++;
                                continue;
                            }
                            const { banggiaUuTien, usingKhBanggia, banggiaFallback, shouldUpdateBanggiaId, } = this.resolveDongbogiaPriceLists(donhang, useCustomerBanggia);
                            console.log(`Cập nhật giá cho đơn hàng ${donhang.madonhang} từ bảng giá ${banggiaUuTien.mabanggia} (${usingKhBanggia ? 'của khách hàng' : 'trên đơn hàng'})`);
                            let tongchua = 0;
                            let hasUpdates = false;
                            for (const donhangSanpham of donhang.sanpham) {
                                const { giaban, giaSource } = this.resolveProductSyncPrice(donhangSanpham.idSP, banggiaUuTien, usingKhBanggia, banggiaFallback, useCustomerBanggia, banggiaDefault);
                                if (giaSource !== 'none') {
                                    const sldat = Number(donhangSanpham.sldat) || 0;
                                    const slgiao = Number(donhangSanpham.slgiao) || 0;
                                    const slnhan = Number(donhangSanpham.slnhan) || 0;
                                    const vat = donhang.isshowvat ? (Number(donhangSanpham.vat) || 0) : 0;
                                    const oldGiaban = Number(donhangSanpham.giaban) || 0;
                                    const oldTtdat = Number(donhangSanpham.ttdat) || 0;
                                    const oldTtgiao = Number(donhangSanpham.ttgiao) || 0;
                                    const oldTtnhan = Number(donhangSanpham.ttnhan) || 0;
                                    const oldTtsauvat = Number(donhangSanpham.ttsauvat) || 0;
                                    const ttdat = giaban * sldat;
                                    const ttgiao = giaban * slgiao;
                                    const ttnhan = giaban * slnhan;
                                    const ttsauvat = ttnhan * (1 + vat);
                                    tongchua += ttnhan;
                                    const hasGiaChange = oldGiaban !== giaban ||
                                        oldTtnhan !== ttnhan ||
                                        oldTtdat !== ttdat ||
                                        oldTtgiao !== ttgiao ||
                                        oldTtsauvat !== ttsauvat;
                                    if (hasGiaChange) {
                                        await prisma.donhangsanpham.update({
                                            where: { id: donhangSanpham.id },
                                            data: {
                                                giaban: giaban,
                                                ttdat: ttdat,
                                                ttgiao: ttgiao,
                                                ttnhan: ttnhan,
                                                ttsauvat: ttsauvat,
                                            },
                                        });
                                        await prisma.auditLog.create({
                                            data: {
                                                entityName: 'Donhangsanpham',
                                                entityId: donhangSanpham.id,
                                                action: 'UPDATE',
                                                oldValues: {
                                                    giaban: oldGiaban,
                                                    ttdat: oldTtdat,
                                                    ttgiao: oldTtgiao,
                                                    ttnhan: oldTtnhan,
                                                    ttsauvat: oldTtsauvat,
                                                },
                                                newValues: {
                                                    giaban: giaban,
                                                    ttdat: ttdat,
                                                    ttgiao: ttgiao,
                                                    ttnhan: ttnhan,
                                                    ttsauvat: ttsauvat,
                                                },
                                                changedFields: ['giaban', 'ttdat', 'ttgiao', 'ttnhan', 'ttsauvat'],
                                                metadata: {
                                                    action: 'DONGBOGIA',
                                                    useCustomerBanggia,
                                                    donhangId: donhang.id,
                                                    madonhang: donhang.madonhang,
                                                    khachhangId: donhang.khachhang?.id,
                                                    khachhangName: donhang.khachhang?.name,
                                                    banggiaId: banggiaUuTien.id,
                                                    mabanggia: banggiaUuTien.mabanggia,
                                                    sanphamId: donhangSanpham.idSP,
                                                    sanphamTitle: donhangSanpham.sanpham?.title,
                                                    sanphamMasp: donhangSanpham.sanpham?.masp,
                                                    giaSource: giaSource,
                                                    giaDifference: giaban - oldGiaban,
                                                    percentChange: oldGiaban > 0 ? ((giaban - oldGiaban) / oldGiaban * 100).toFixed(2) + '%' : 'N/A',
                                                },
                                                status: 'SUCCESS',
                                            },
                                        });
                                        hasUpdates = true;
                                        console.log(`✅ Cập nhật sản phẩm ${donhangSanpham.sanpham?.title} - Giá: ${oldGiaban} → ${giaban} (từ ${giaSource})`);
                                    }
                                    else {
                                        console.log(`ℹ️ Sản phẩm ${donhangSanpham.sanpham?.title} - Giá không đổi: ${giaban} (từ ${giaSource})`);
                                    }
                                }
                                else {
                                    const currentTtnhan = Number(donhangSanpham.ttnhan) || 0;
                                    tongchua += currentTtnhan;
                                    console.warn(`⚠️ Sản phẩm ${donhangSanpham.sanpham?.title} - không tìm thấy giá hợp lệ, sử dụng ttnhan hiện tại: ${currentTtnhan}`);
                                }
                            }
                            const oldVat = Number(donhang.vat) || 0;
                            const oldTongvat = Number(donhang.tongvat) || 0;
                            const oldTongtien = Number(donhang.tongtien) || 0;
                            const vatRate = donhang.isshowvat ? oldVat : 0;
                            const tongvat = Math.round(tongchua * vatRate * 100) / 100;
                            const tongtien = Math.round((tongchua + tongvat) * 100) / 100;
                            const needsVatHeal = !donhang.isshowvat && (oldVat !== 0 || oldTongvat !== 0);
                            const hasTotalChange = Math.abs(tongtien - oldTongtien) > 0.01 ||
                                Math.abs(tongvat - oldTongvat) > 0.01;
                            if (hasTotalChange || hasUpdates || shouldUpdateBanggiaId || needsVatHeal) {
                                const updateData = {
                                    tongvat: tongvat,
                                    tongtien: tongtien,
                                };
                                const changedFields = ['tongvat', 'tongtien'];
                                const oldValues = {
                                    tongvat: oldTongvat,
                                    tongtien: oldTongtien,
                                };
                                const newValues = {
                                    tongvat: tongvat,
                                    tongtien: tongtien,
                                };
                                if (shouldUpdateBanggiaId && donhang.khachhang?.banggia) {
                                    updateData.banggiaId = donhang.khachhang.banggia.id;
                                    changedFields.push('banggiaId');
                                    oldValues.banggiaId = donhang.banggiaId;
                                    oldValues.mabanggia = donhang.banggia?.mabanggia || null;
                                    newValues.banggiaId = donhang.khachhang.banggia.id;
                                    newValues.mabanggia = donhang.khachhang.banggia.mabanggia;
                                }
                                if (needsVatHeal) {
                                    updateData.vat = 0;
                                    changedFields.push('vat');
                                    oldValues.vat = oldVat;
                                    newValues.vat = 0;
                                }
                                await prisma.donhang.update({
                                    where: { id: donhangId },
                                    data: updateData,
                                });
                                await prisma.auditLog.create({
                                    data: {
                                        entityName: 'Donhang',
                                        entityId: donhang.id,
                                        action: 'UPDATE',
                                        oldValues,
                                        newValues,
                                        changedFields,
                                        metadata: {
                                            action: 'DONGBOGIA_TOTAL',
                                            useCustomerBanggia,
                                            banggiaUpdated: shouldUpdateBanggiaId,
                                            madonhang: donhang.madonhang,
                                            khachhangId: donhang.khachhang?.id,
                                            khachhangName: donhang.khachhang?.name,
                                            banggiaId: banggiaUuTien.id,
                                            mabanggia: banggiaUuTien.mabanggia,
                                            tongchua: tongchua,
                                            vatRate: vatRate,
                                            tongtienDifference: tongtien - oldTongtien,
                                            percentChange: oldTongtien > 0 ? ((tongtien - oldTongtien) / oldTongtien * 100).toFixed(2) + '%' : 'N/A',
                                            updatedProductsCount: donhang.sanpham.length,
                                            reason: shouldUpdateBanggiaId
                                                ? 'Customer banggia applied and order banggiaId updated'
                                                : hasUpdates
                                                    ? 'Price changed'
                                                    : 'Total/VAT recalculation',
                                        },
                                        status: 'SUCCESS',
                                    },
                                });
                                console.log(`✅ Cập nhật tổng tiền đơn hàng ${donhang.madonhang}: Tổng chưa VAT: ${tongchua}, VAT: ${tongvat}, Tổng tiền: ${oldTongtien} → ${tongtien}`);
                            }
                            else {
                                console.log(`ℹ️ Đơn hàng ${donhang.madonhang}: Tổng tiền không thay đổi (${tongtien})`);
                            }
                            updatedCount++;
                        }
                        catch (error) {
                            console.error(`Lỗi khi cập nhật đơn hàng ${donhangId}:`, error);
                            errorCount++;
                        }
                    }
                    return { updatedCount, errorCount };
                }, {
                    maxWait: 15000,
                    timeout: 12000,
                });
                totalUpdatedCount += batchResult.updatedCount;
                totalErrorCount += batchResult.errorCount;
                console.log(`Hoàn thành batch: ${batchResult.updatedCount} thành công, ${batchResult.errorCount} lỗi`);
                if (i + batchSize < listdonhang.length) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
            catch (error) {
                console.error(`Lỗi khi xử lý batch từ ${i} đến ${i + batchSize - 1}:`, error);
                totalErrorCount += batch.length;
            }
        }
        return {
            status: 'success',
            message: `Đã đồng bộ giá thành công cho ${totalUpdatedCount} đơn hàng${totalErrorCount > 0 ? `, ${totalErrorCount} đơn hàng lỗi` : ''}`,
            updatedCount: totalUpdatedCount,
            errorCount: totalErrorCount,
            totalProcessed: listdonhang.length,
        };
    }
    async phieuchuyen(params) {
        const { Batdau, Ketthuc, Type } = params;
        const dateRange = {
            gte: Batdau ? new Date(Batdau) : undefined,
            lte: Ketthuc ? new Date(Ketthuc) : undefined,
        };
        const result = await this.prisma.donhang.findMany({
            where: {
                ngaygiao: dateRange,
                status: Array.isArray(params.Status)
                    ? { in: params.Status }
                    : params.Status,
            },
            include: {
                sanpham: {
                    include: {
                        sanpham: true,
                    },
                },
                khachhang: true,
            },
            orderBy: { createdAt: 'desc' },
        });
        return result.map(({ khachhang, sanpham, ...donhang }) => {
            return {
                ...donhang,
                name: khachhang?.name,
                diachi: khachhang?.diachi,
                sdt: khachhang?.sdt,
                gionhanhang: khachhang?.gionhanhang,
                machuyen: khachhang?.machuyen,
                tongsomon: sanpham.length,
                soluongtt: parseFloat(sanpham.reduce((total, item) => total + Number(item.slgiao || 0), 0).toFixed(3)),
                loadpoint: parseFloat(sanpham.reduce((total, item) => total + (Number(item.sanpham?.loadpoint || 0) * Number(item.sldat || 0)), 0).toFixed(3)),
                shipper: donhang.shipper || null,
                nhanvienchiahang: donhang.nhanvienchiahang || null,
                phieuve: donhang.phieuve,
                giodi: donhang.giodi,
                giove: donhang.giove,
                kynhan: donhang.kynhan,
            };
        });
    }
    async phieugiao(params) {
        const result = await this.prisma.donhang.findUnique({
            where: params,
            include: {
                sanpham: {
                    include: {
                        sanpham: true,
                    },
                },
                khachhang: { include: { banggia: { select: { id: true, title: true, mabanggia: true } } } },
                banggia: { select: { id: true, title: true, mabanggia: true } },
            },
        });
        if (!result) {
            throw new common_1.NotFoundException('DonHang not found');
        }
        return {
            ...result,
            loadpoint: parseFloat(result?.sanpham?.reduce((total, item) => total + (Number(item.sanpham?.loadpoint || 0) * Number(item.sldat || 0)), 0).toFixed(3)),
            sanpham: result.sanpham.map((item) => {
                const ttnhanVal = parseFloat((item.ttnhan ?? 0).toString());
                const vatVal = parseFloat((item.vat ?? 0).toString());
                return {
                    ...item.sanpham,
                    idSP: item.idSP,
                    giaban: item.giaban,
                    sldat: parseFloat((item.sldat ?? 0).toFixed(3)),
                    slgiao: parseFloat((item.slgiao ?? 0).toFixed(3)),
                    slnhan: parseFloat((item.slnhan ?? 0).toFixed(3)),
                    slhuy: parseFloat((item.slhuy ?? 0).toFixed(3)),
                    ttdat: parseFloat((item.ttdat ?? 0).toFixed(3)),
                    ttgiao: parseFloat((item.ttgiao ?? 0).toFixed(3)),
                    ttnhan: ttnhanVal,
                    vat: result.isshowvat ? vatVal : 0,
                    ttsauvat: result.isshowvat ? parseFloat((ttnhanVal * (1 + vatVal)).toFixed(3)) : ttnhanVal,
                    ghichu: item.ghichu,
                };
            })
        };
    }
    async findAll() {
        return await performance_logger_1.PerformanceLogger.logAsync('DonhangService.findAll', async () => {
            const donhangs = await this.prisma.donhang.findMany({
                include: {
                    sanpham: {
                        include: {
                            sanpham: true,
                        },
                    },
                    khachhang: true,
                },
                orderBy: { createdAt: 'desc' },
            });
            const result = donhangs.map((donhang) => ({
                ...donhang,
                sanpham: donhang.sanpham.map((item) => {
                    const ttnhanVal = parseFloat((item.ttnhan ?? 0).toString());
                    const vatVal = parseFloat((item.vat ?? 0).toString());
                    return {
                        ...item.sanpham,
                        idSP: item.idSP,
                        giaban: item.giaban,
                        sldat: parseFloat((item.sldat ?? 0).toFixed(3)),
                        slgiao: parseFloat((item.slgiao ?? 0).toFixed(3)),
                        slnhan: parseFloat((item.slnhan ?? 0).toFixed(3)),
                        ttdat: parseFloat((item.ttdat ?? 0).toFixed(3)),
                        ttgiao: parseFloat((item.ttgiao ?? 0).toFixed(3)),
                        ttnhan: ttnhanVal,
                        vat: donhang.isshowvat ? vatVal : 0,
                        ttsauvat: donhang.isshowvat ? parseFloat((ttnhanVal * (1 + vatVal)).toFixed(3)) : ttnhanVal,
                        ghichu: item.ghichu,
                    };
                }),
                name: donhang.khachhang?.name,
            }));
            return result;
        });
    }
    async searchfield(searchParams) {
        const where = {};
        for (const [key, value] of Object.entries(searchParams)) {
            if (!value)
                continue;
            if (key === 'id') {
                where[key] = value;
            }
            else if (typeof value === 'number' || typeof value === 'boolean') {
                where[key] = value;
            }
            else {
                where[key] = { contains: value, mode: 'insensitive' };
            }
        }
        const donhang = await this.prisma.donhang.findFirst({
            where,
            include: {
                sanpham: {
                    include: {
                        sanpham: true,
                    },
                },
                khachhang: true,
            },
        });
        if (!donhang)
            throw new common_1.NotFoundException('DonHang not found');
        return {
            ...donhang,
            sanpham: donhang.sanpham.map((item) => {
                const ttnhanVal = parseFloat((item.ttnhan ?? 0).toString());
                const vatVal = parseFloat((item.vat ?? 0).toString());
                return {
                    ...item.sanpham,
                    idSP: item.idSP,
                    giaban: item.giaban,
                    sldat: parseFloat((item.sldat ?? 0).toFixed(3)),
                    slgiao: parseFloat((item.slgiao ?? 0).toFixed(3)),
                    slnhan: parseFloat((item.slnhan ?? 0).toFixed(3)),
                    ttdat: parseFloat((item.ttdat ?? 0).toFixed(3)),
                    ttgiao: parseFloat((item.ttgiao ?? 0).toFixed(3)),
                    ttnhan: ttnhanVal,
                    vat: donhang.isshowvat ? vatVal : 0,
                    ttsauvat: donhang.isshowvat ? parseFloat((ttnhanVal * (1 + vatVal)).toFixed(3)) : ttnhanVal,
                    ghichu: item.ghichu,
                };
            }),
            khachhang: donhang.khachhang || null,
        };
    }
    async findOne(id) {
        const donhang = await this.prisma.donhang.findUnique({
            where: { id },
            include: {
                sanpham: {
                    include: {
                        sanpham: true,
                    },
                },
                khachhang: true,
            },
        });
        if (!donhang)
            throw new common_1.NotFoundException('DonHang not found');
        const result = {
            ...donhang,
            sanpham: donhang.sanpham.map((item) => {
                const ttnhanVal = parseFloat((item.ttnhan ?? 0).toString());
                const vatVal = parseFloat((item.vat ?? 0).toString());
                return {
                    ...item.sanpham,
                    idSP: item.idSP,
                    giaban: item.giaban,
                    sldat: parseFloat((item.sldat ?? 0).toFixed(3)),
                    slgiao: parseFloat((item.slgiao ?? 0).toFixed(3)),
                    slnhan: parseFloat((item.slnhan ?? 0).toFixed(3)),
                    slhuy: parseFloat((item.slhuy ?? 0).toFixed(3)),
                    ttdat: parseFloat((item.ttdat ?? 0).toFixed(3)),
                    ttgiao: parseFloat((item.ttgiao ?? 0).toFixed(3)),
                    ttnhan: ttnhanVal,
                    vat: donhang.isshowvat ? vatVal : 0,
                    ttsauvat: donhang.isshowvat ? parseFloat((ttnhanVal * (1 + vatVal)).toFixed(3)) : ttnhanVal,
                    ghichu: item.ghichu,
                };
            }),
        };
        return result;
    }
    async ImportDonhangOld(dulieu) {
        const rawData = await Promise.all(dulieu.map(async (v) => {
            try {
                const mappedSanpham = await Promise.all(v.sanpham.map(async (item) => {
                    try {
                        const sp = await this.prisma.sanpham.findFirst({
                            where: { masp: item.ItemCode },
                        });
                        if (!sp) {
                            console.warn(`Sản phẩm với mã ${item.ItemCode} không tồn tại, bỏ qua`);
                            return null;
                        }
                        return {
                            id: sp.id,
                            sldat: parseFloat((item.Quantity ?? 0).toFixed(3)),
                            slgiao: parseFloat((item.Quantity ?? 0).toFixed(3)),
                            slnhan: parseFloat((item.Quantity ?? 0).toFixed(3)),
                            slhuy: 0,
                            ttdat: 0,
                            ttgiao: 0,
                            ttnhan: 0,
                            ghichu: item.Remark || '',
                        };
                    }
                    catch (error) {
                        console.warn(`Lỗi xử lý sản phẩm ${item.ItemCode}, bỏ qua:`, error, item);
                        return null;
                    }
                }));
                const validSanpham = mappedSanpham.filter((item) => item !== null);
                if (validSanpham.length === 0) {
                    console.warn(`Đơn hàng ${v.tenkh} không có sản phẩm hợp lệ, bỏ qua`);
                    return null;
                }
                return {
                    title: `Import ${v.tenkh} - ${this.formatDateUnderscored()}`,
                    type: 'donsi',
                    ngaygiao: new Date(v.ngaygiao) || new Date(),
                    khachhangId: v.khachhangId,
                    sanpham: validSanpham,
                    originalData: v,
                };
            }
            catch (error) {
                console.warn(`Lỗi xử lý đơn hàng ${v.tenkh}, bỏ qua:`, error);
                return null;
            }
        }));
        const validRawData = rawData.filter((item) => item !== null);
        const duplicateChecks = [];
        const processResults = {
            success: 0,
            fail: 0,
            skip: 0,
            duplicates: [],
            errors: []
        };
        for (const order of validRawData) {
            try {
                if (!order || !order.khachhangId || !order.ngaygiao) {
                    processResults.fail++;
                    processResults.errors.push({
                        customer: order?.originalData?.tenkh || 'Unknown',
                        error: 'Missing required data (khachhangId or ngaygiao)'
                    });
                    continue;
                }
                const startOfDay = this.getStartOfDay(order.ngaygiao);
                const endOfDay = this.getEndOfDay(order.ngaygiao);
                const existingOrders = await this.prisma.donhang.findMany({
                    where: {
                        khachhangId: order.khachhangId,
                        ngaygiao: {
                            gte: startOfDay,
                            lte: endOfDay
                        },
                    },
                    include: {
                        sanpham: true,
                        khachhang: true
                    },
                });
                if (existingOrders.length > 0) {
                    duplicateChecks.push({
                        order: order,
                        existingOrders: existingOrders,
                        customerName: order.originalData?.tenkh || 'Unknown',
                        deliveryDate: order.ngaygiao,
                        newProductCount: order.sanpham.length,
                        existingProductCounts: existingOrders.map(eo => eo.sanpham.length)
                    });
                }
                else {
                    try {
                        await this.create(order);
                        processResults.success++;
                    }
                    catch (createError) {
                        console.error(`Lỗi tạo đơn hàng cho ${order.originalData?.tenkh}:`, createError);
                        processResults.fail++;
                        processResults.errors.push({
                            customer: order.originalData?.tenkh,
                            error: createError.message || 'Unknown error'
                        });
                    }
                }
            }
            catch (checkError) {
                console.error(`Lỗi kiểm tra đơn hàng cho ${order.originalData?.tenkh}:`, checkError);
                processResults.fail++;
                processResults.errors.push({
                    customer: order.originalData?.tenkh,
                    error: checkError.message || 'Check error'
                });
            }
        }
        if (duplicateChecks.length > 0) {
            return {
                status: 'duplicates_found',
                message: `Tìm thấy ${duplicateChecks.length} đơn hàng trùng ngày giao`,
                duplicates: duplicateChecks.map(dup => ({
                    customerName: dup.customerName,
                    deliveryDate: dup.deliveryDate,
                    newProductCount: dup.newProductCount,
                    existingOrderCount: dup.existingOrders.length,
                    existingProductCounts: dup.existingProductCounts
                })),
                processResults,
                pendingOrders: duplicateChecks.map(dup => dup.order)
            };
        }
        return {
            status: 'completed',
            message: `Import hoàn tất: ${processResults.success} thành công, ${processResults.fail} thất bại`,
            ...processResults
        };
    }
    async ImportDonhangOldConfirmed(pendingOrders, userChoice) {
        const processResults = {
            success: 0,
            fail: 0,
            skip: 0,
            errors: []
        };
        if (userChoice === 'skip') {
            processResults.skip = pendingOrders.length;
            return {
                status: 'skipped',
                message: `Đã bỏ qua ${pendingOrders.length} đơn hàng trùng lặp`,
                ...processResults
            };
        }
        for (const order of pendingOrders) {
            try {
                await this.create(order);
                processResults.success++;
            }
            catch (createError) {
                console.error(`Lỗi tạo đơn hàng cho ${order.originalData?.tenkh}:`, createError);
                processResults.fail++;
                processResults.errors.push({
                    customer: order.originalData?.tenkh,
                    error: createError.message || 'Unknown error'
                });
            }
        }
        return {
            status: 'completed',
            message: `Import hoàn tất: ${processResults.success} thành công, ${processResults.fail} thất bại`,
            ...processResults
        };
    }
    async ImportDonhang(data) {
        const acc = {};
        const productTracker = {};
        for (const curr of data) {
            if (!acc[curr.makh]) {
                const khachhang = await this.prisma.khachhang.findFirst({
                    where: { makh: curr.makh },
                });
                acc[curr.makh] = {
                    title: `Import ${this.formatDateUnderscored()}`,
                    ngaygiao: curr.ngaygiao,
                    makh: curr.makh,
                    khachhangId: khachhang?.id,
                    name: khachhang?.name,
                    mabanggia: curr.mabanggia,
                    sanpham: [],
                    khachhang: {
                        makh: curr.makh,
                    },
                };
                productTracker[curr.makh] = new Map();
            }
            const sanphamRecord = await this.prisma.sanpham.findFirst({
                where: { masp: curr.masp },
            });
            const tracker = productTracker[curr.makh];
            const existingProduct = tracker.get(curr.masp);
            if (existingProduct) {
                console.log(`⚠️ [IMPORT] Duplicate product ${curr.masp} for customer ${curr.makh} - merging quantities`);
                existingProduct.sldat = Number(existingProduct.sldat) + Number(curr.sldat);
                existingProduct.slgiao = Number(existingProduct.slgiao) + Number(curr.slgiao);
                existingProduct.slnhan = Number(existingProduct.slnhan) + Number(curr.slnhan);
                if (curr.ghichu && curr.ghichu !== existingProduct.ghichu) {
                    existingProduct.ghichu = existingProduct.ghichu
                        ? `${existingProduct.ghichu}; ${curr.ghichu}`
                        : curr.ghichu;
                }
            }
            else {
                const productData = {
                    masp: curr.masp,
                    id: sanphamRecord?.id,
                    sldat: Number(curr.sldat),
                    slgiao: Number(curr.slgiao),
                    slnhan: Number(curr.slnhan),
                    ghichu: curr.ghichu,
                };
                tracker.set(curr.masp, productData);
                acc[curr.makh].sanpham.push(productData);
            }
        }
        const convertData = Object.values(acc);
        let success = 0;
        let fail = 0;
        const successList = [];
        const failList = [];
        const duplicateInfo = [];
        for (const element of convertData) {
            try {
                const result = await this.create(element);
                success += 1;
                successList.push({
                    makh: element.makh,
                    name: element.name,
                    madonhang: result.madonhang,
                    totalProducts: element.sanpham.length,
                    ngaygiao: element.ngaygiao
                });
                const mergedProducts = element.sanpham.filter((sp) => sp.sldat > 0 || sp.slgiao > 0 || sp.slnhan > 0);
                if (mergedProducts.length < data.filter((d) => d.makh === element.makh).length) {
                    duplicateInfo.push({
                        makh: element.makh,
                        originalCount: data.filter((d) => d.makh === element.makh).length,
                        mergedCount: mergedProducts.length,
                        saved: data.filter((d) => d.makh === element.makh).length - mergedProducts.length
                    });
                }
            }
            catch (error) {
                console.error(`❌ [IMPORT] Failed to import order for ${element.makh}:`, error.message);
                await this.prisma.importHistory.create({
                    data: {
                        codeId: element.madonhang,
                        title: element.title,
                        type: 'donhang',
                        caseDetail: {
                            errorMessage: error.message,
                            errorStack: error.stack,
                            additionalInfo: 'Failed during donhang import process',
                        },
                        order: 1,
                        createdBy: 'system',
                    },
                });
                fail += 1;
                failList.push({
                    makh: element.makh,
                    name: element.name,
                    error: error.message
                });
            }
        }
        if (success > 0) {
            this.notificationService.broadcastToAdmins({
                title: 'Import Đơn Hàng Thành Công',
                body: `Đã import thành công ${success} đơn hàng.`,
                url: '/admin/donhang/list',
                type: 'import'
            }).catch(err => console.error('Failed to send notification:', err));
        }
        console.log('✅ [IMPORT] Import completed:', {
            total: convertData.length,
            success,
            fail,
            duplicatesDetected: duplicateInfo.length
        });
        return {
            total: convertData.length,
            success,
            fail,
            successList,
            failList,
            duplicateInfo: duplicateInfo.length > 0 ? duplicateInfo : undefined,
            message: `Imported ${success}/${convertData.length} orders successfully${duplicateInfo.length > 0 ? `, merged ${duplicateInfo.reduce((sum, d) => sum + d.saved, 0)} duplicate products` : ''}`
        };
    }
    async DonhangcodeToNumber(code) {
        if (!code.match(/^TG-[A-Z]{2}\d{5}$/)) {
            throw new Error('Mã không đúng định dạng TG-XXYYYYY');
        }
        const letters = code.slice(3, 5);
        const number = parseInt(code.slice(5), 10);
        const letterValue = (letters.charCodeAt(0) - 65) * 26 + (letters.charCodeAt(1) - 65);
        return letterValue * 100000 + number;
    }
    async DonhangnumberToCode(number) {
        if (number < 1 || number > 676 * 100000) {
            throw new Error('Số thứ tự không hợp lệ');
        }
        const letterValue = Math.floor(number / 100000);
        const numValue = number % 100000;
        const firstLetter = String.fromCharCode(65 + Math.floor(letterValue / 26));
        const secondLetter = String.fromCharCode(65 + (letterValue % 26));
        const numStr = numValue.toString().padStart(5, '0');
        return `TG-${firstLetter}${secondLetter}${numStr}`;
    }
    calculateDonhangTotals(sanpham, vatRate = 0.05) {
        const tong = sanpham.reduce((total, sp) => {
            const giaban = parseFloat((sp.giaban || 0).toString());
            const slnhan = parseFloat((sp.slnhan || 0).toString());
            return total + (giaban * slnhan);
        }, 0);
        const tongvat = tong * vatRate;
        const tongtien = tong + tongvat;
        return { tong, tongvat, tongtien };
    }
    deduplicateSanpham(sanpham) {
        if (!Array.isArray(sanpham))
            return [];
        const seen = new Set();
        return sanpham.filter((sp) => {
            const idSP = sp.idSP || sp.id;
            if (!idSP || seen.has(idSP))
                return false;
            seen.add(idSP);
            return true;
        });
    }
    deduplicateAndMergeSanpham(sanpham) {
        if (!Array.isArray(sanpham))
            return [];
        const merged = [];
        for (const sp of sanpham) {
            const idSP = sp.idSP || sp.id;
            const giaban = parseFloat((sp.giaban ?? 0).toString());
            const vat = parseFloat((sp.vat ?? 0).toString());
            const existing = merged.find(item => (item.idSP || item.id) === idSP &&
                parseFloat((item.giaban ?? 0).toString()) === giaban &&
                parseFloat((item.vat ?? 0).toString()) === vat);
            if (existing) {
                existing.sldat = parseFloat(((existing.sldat || 0) + (parseFloat((sp.sldat ?? 0).toString()))).toFixed(3));
                existing.slgiao = parseFloat(((existing.slgiao || 0) + (parseFloat((sp.slgiao ?? 0).toString()))).toFixed(3));
                existing.slnhan = parseFloat(((existing.slnhan || 0) + (parseFloat((sp.slnhan ?? 0).toString()))).toFixed(3));
                existing.slhuy = parseFloat(((existing.slhuy || 0) + (parseFloat((sp.slhuy ?? 0).toString()))).toFixed(3));
                existing.ttdat = parseFloat(((existing.ttdat || 0) + (parseFloat((sp.ttdat ?? 0).toString()))).toFixed(3));
                existing.ttgiao = parseFloat(((existing.ttgiao || 0) + (parseFloat((sp.ttgiao ?? 0).toString()))).toFixed(3));
                existing.ttnhan = parseFloat(((existing.ttnhan || 0) + (parseFloat((sp.ttnhan ?? 0).toString()))).toFixed(3));
                existing.ttsauvat = parseFloat(((existing.ttsauvat || 0) + (parseFloat((sp.ttsauvat ?? 0).toString()))).toFixed(3));
                if (sp.ghichu && sp.ghichu !== existing.ghichu) {
                    existing.ghichu = existing.ghichu
                        ? `${existing.ghichu}; ${sp.ghichu}`
                        : sp.ghichu;
                }
            }
            else {
                merged.push({
                    ...sp,
                    idSP: idSP,
                    giaban: giaban,
                    vat: vat,
                    sldat: parseFloat((sp.sldat ?? 0).toString()),
                    slgiao: parseFloat((sp.slgiao ?? 0).toString()),
                    slnhan: parseFloat((sp.slnhan ?? 0).toString()),
                    slhuy: parseFloat((sp.slhuy ?? 0).toString()),
                    ttdat: parseFloat((sp.ttdat ?? 0).toString()),
                    ttgiao: parseFloat((sp.ttgiao ?? 0).toString()),
                    ttnhan: parseFloat((sp.ttnhan ?? 0).toString()),
                    ttsauvat: parseFloat((sp.ttsauvat ?? 0).toString()),
                });
            }
        }
        return merged;
    }
    async create(dto) {
        const maxOrderResult = await this.prisma.donhang.aggregate({
            _max: {
                order: true,
            },
        });
        let maxOrder = maxOrderResult._max.order || 0;
        let madonhang = await this.DonhangnumberToCode(maxOrder + 1);
        let existingDonhang = await this.prisma.donhang.findUnique({ where: { madonhang } });
        let attempts = 0;
        const maxOrderAttempts = 50;
        while (existingDonhang && attempts < maxOrderAttempts) {
            maxOrder++;
            madonhang = await this.DonhangnumberToCode(maxOrder + 1);
            existingDonhang = await this.prisma.donhang.findUnique({
                where: { madonhang },
            });
            attempts++;
        }
        if (existingDonhang) {
            throw new common_1.InternalServerErrorException(`Không thể tạo mã đơn hàng duy nhất sau ${maxOrderAttempts} lần thử`);
        }
        const result = await this.prisma.$transaction(async (prisma) => {
            const khachhang = await prisma.khachhang.findUnique({
                where: { id: dto.khachhangId },
                include: { banggia: true },
            });
            if (!khachhang) {
                throw new common_1.NotFoundException('Khách hàng không tồn tại');
            }
            const banggia = await prisma.banggia.findUnique({
                where: { id: dto.banggiaId || khachhang.banggiaId || DEFAUL_BANGGIA_ID },
                include: { sanpham: true },
            });
            const banggiaDefault = await prisma.banggia.findUnique({
                where: { id: DEFAUL_BANGGIA_ID },
                include: { sanpham: true },
            });
            let sanphamArray;
            if (Array.isArray(dto?.sanpham)) {
                sanphamArray = dto.sanpham;
            }
            else if (dto?.sanpham?.create && Array.isArray(dto.sanpham.create)) {
                sanphamArray = dto.sanpham.create;
            }
            else {
                sanphamArray = [];
            }
            const resolvedSanpham = sanphamArray.map((sp) => {
                const giaSanpham = banggia?.sanpham.find(bgsp => bgsp.sanphamId === (sp.idSP || sp.id));
                const giaSanphamDefault = banggiaDefault?.sanpham.find(bgsp => bgsp.sanphamId === (sp.idSP || sp.id));
                const isBanggiaOnDon = Boolean(dto.banggiaId && dto.banggiaId !== khachhang.banggiaId);
                const giabanFromBanggia = giaSanpham ? parseFloat(giaSanpham.giaban.toString()) : 0;
                const giabanFromDefault = giaSanphamDefault ? parseFloat(giaSanphamDefault.giaban.toString()) : 0;
                let giaban = 0;
                if (giabanFromBanggia > 0) {
                    giaban = giabanFromBanggia;
                }
                else if (giabanFromDefault > 0) {
                    giaban = giabanFromDefault;
                }
                else if (sp.giaban !== undefined && parseFloat(sp.giaban.toString()) > 0) {
                    giaban = parseFloat(sp.giaban.toString());
                }
                else {
                    giaban = 0;
                }
                const sldat = parseFloat((sp.sldat ?? 0).toString());
                const slgiao = parseFloat((sp.slgiao ?? 0).toString());
                const slnhan = parseFloat((sp.slnhan ?? 0).toString());
                const slhuy = parseFloat((sp.slhuy ?? 0).toString());
                const vat = khachhang.isshowvat ? parseFloat((sp.vat ?? 0).toString()) : 0;
                return {
                    ...sp,
                    idSP: sp.idSP || sp.id,
                    giaban: giaban,
                    sldat: sldat,
                    slgiao: slgiao,
                    slnhan: slnhan,
                    slhuy: slhuy,
                    vat: vat,
                    ttdat: giaban * sldat,
                    ttgiao: giaban * slgiao,
                    ttnhan: giaban * slnhan,
                    ttsauvat: (giaban * slnhan) * (1 + vat),
                    order: sp.order || 1,
                    isActive: sp.isActive !== undefined ? sp.isActive : true,
                };
            });
            const updatedSanpham = this.deduplicateAndMergeSanpham(resolvedSanpham);
            const newDonhang = await prisma.donhang.create({
                data: {
                    title: dto.title,
                    type: dto.type || 'donsi',
                    madonhang: madonhang,
                    ngaygiao: new Date(dto.ngaygiao),
                    khachhangId: dto.khachhangId,
                    banggiaId: dto.banggiaId || khachhang.banggiaId || DEFAUL_BANGGIA_ID,
                    vat: dto.vat !== undefined ? parseFloat(dto.vat.toString()) : (khachhang.loaikh === 'khachsi' && !khachhang.isshowvat ? 0 : 0.05),
                    isActive: dto.isActive,
                    order: maxOrder + 1,
                    ghichu: dto.ghichu,
                    khoId: dto.khoId || DEFAUL_KHO_ID,
                    isshowvat: khachhang.isshowvat,
                    sanpham: {
                        create: updatedSanpham.map((sp) => ({
                            idSP: sp.idSP,
                            giaban: sp.giaban,
                            ghichu: sp.ghichu || '',
                            sldat: sp.sldat,
                            slgiao: sp.slgiao,
                            slnhan: sp.slnhan,
                            slhuy: sp.slhuy,
                            ttdat: sp.ttdat,
                            ttgiao: sp.ttgiao,
                            ttnhan: sp.ttnhan,
                            vat: sp.vat,
                            ttsauvat: sp.ttsauvat,
                            order: sp.order,
                            isActive: sp.isActive,
                        }))
                    },
                },
                include: {
                    sanpham: true,
                },
            });
            await Promise.all(updatedSanpham.map(async (sp) => {
                const originalProduct = sanphamArray.find(p => (p.idSP || p.id) === sp.idSP);
                const originalPrice = originalProduct ? parseFloat((originalProduct.giaban || 0).toString()) : 0;
                if (sp.giaban !== originalPrice) {
                    try {
                        await prisma.auditLog.create({
                            data: {
                                entityName: 'Donhangsanpham',
                                entityId: `${newDonhang.id}-${sp.idSP}`,
                                action: 'UPDATE',
                                userId: dto.userId || null,
                                oldValues: { giaban: originalPrice },
                                newValues: { giaban: sp.giaban },
                                changedFields: ['giaban'],
                                metadata: {
                                    donhangId: newDonhang.id,
                                    madonhang: newDonhang.madonhang,
                                    sanphamId: sp.idSP,
                                    banggiaId: dto.banggiaId || khachhang.banggiaId || DEFAUL_BANGGIA_ID,
                                    capturedAt: new Date().toISOString(),
                                    priceSource: 'banggia',
                                    priceChange: {
                                        from: originalPrice,
                                        to: sp.giaban,
                                        difference: sp.giaban - originalPrice,
                                        percentChange: originalPrice > 0 ? ((sp.giaban - originalPrice) / originalPrice * 100) : 0
                                    },
                                    userNote: sp.ghichu || ''
                                }
                            }
                        });
                    }
                    catch (auditError) {
                        console.error('Failed to create price audit log:', auditError);
                    }
                }
            }));
            const vatRate = khachhang.isshowvat ? parseFloat((dto.vat || 0.05).toString()) : 0;
            const { tongvat, tongtien } = this.calculateDonhangTotals(updatedSanpham, vatRate);
            await prisma.donhang.update({
                where: { id: newDonhang.id },
                data: {
                    tongvat: tongvat,
                    tongtien: tongtien,
                },
            });
            for (const sp of updatedSanpham) {
                const incrementValue = parseFloat(sp.sldat.toFixed(3));
                await prisma.tonKho.upsert({
                    where: { sanphamId: sp.idSP },
                    update: {
                        slchogiao: { increment: incrementValue },
                    },
                    create: {
                        sanphamId: sp.idSP,
                        slton: 0,
                        slchogiao: incrementValue,
                    },
                });
            }
            return newDonhang;
        });
        if (result) {
            const khachhang = result.khachhangId ? await this.prisma.khachhang.findUnique({ where: { id: result.khachhangId } }) : null;
            this.notificationService.broadcastToAdmins({
                title: 'Đơn Hàng Mới',
                body: `Đơn hàng ${result.madonhang} đã được tạo cho KH ${khachhang?.name || 'N/A'}.`,
                url: `/admin/donhang/detail/${result.id}`,
                type: 'donhang'
            }).catch(err => console.error('Failed to send notification:', err));
            this.notificationService.handleOrderEvent(result, 'CREATE').catch(err => {
                console.error('Error sending Telegram notification for order creation:', err);
            });
        }
        return result;
    }
    async shouldSkipInventory(donhang, prisma) {
        const targetKhoId = donhang.khoId || "4cc01811-61f5-4bdc-83de-a493764e9258";
        let latestChot = await prisma.chotkho.findFirst({
            where: { khoId: targetKhoId, isActive: true },
            orderBy: { ngaychot: 'desc' },
            select: { ngaychot: true }
        });
        if (!latestChot && targetKhoId !== "4cc01811-61f5-4bdc-83de-a493764e9258") {
            latestChot = await prisma.chotkho.findFirst({
                where: { khoId: "4cc01811-61f5-4bdc-83de-a493764e9258", isActive: true },
                orderBy: { ngaychot: 'desc' },
                select: { ngaychot: true }
            });
        }
        if (!latestChot)
            return false;
        const effectiveDate = donhang.ngaygiao || donhang.createdAt;
        const toVNDateStr = (date) => {
            const d = new Date(new Date(date).getTime() + 7 * 60 * 60 * 1000);
            return d.toISOString().split('T')[0];
        };
        const orderDateStr = toVNDateStr(effectiveDate);
        const chotkhoDateStr = toVNDateStr(latestChot.ngaychot);
        return orderDateStr <= chotkhoDateStr;
    }
    async update(id, data, tx) {
        let oldDonhangForAlert = null;
        if (!tx) {
            oldDonhangForAlert = await this.prisma.donhang.findUnique({
                where: { id },
                include: { sanpham: { include: { sanpham: true } } }
            });
        }
        const result = await (tx ? this._updateInternal(id, data, tx) : this.prisma.safeTransaction(async (p) => {
            return this._updateInternal(id, data, p);
        }));
        if (result && oldDonhangForAlert) {
            this.notificationService.handleOrderEvent(result, 'UPDATE', oldDonhangForAlert).catch(err => {
                console.error('Error handling order update event for Telegram:', err);
            });
        }
        return result;
    }
    async _updateInternal(id, data, prisma) {
        const oldDonhang = await prisma.donhang.findUnique({
            where: { id },
            include: { sanpham: { include: { sanpham: true } } },
        });
        if (!oldDonhang) {
            throw new common_1.NotFoundException('Đơn hàng không tồn tại');
        }
        const isStatusChanged = data.status && data.status !== oldDonhang.status;
        const tonkhoOps = [];
        if (isStatusChanged) {
            if (['dagiao', 'danhan', 'hoanthanh'].includes(oldDonhang.status)) {
                for (const sp of oldDonhang.sanpham) {
                    let val = 0;
                    if (oldDonhang.status === 'dagiao') {
                        val = parseFloat((sp.slgiao ?? 0).toFixed(3));
                    }
                    else {
                        val = parseFloat((Number(sp.slnhan ?? 0) + Number(sp.slhuy ?? 0)).toFixed(3));
                    }
                    if (val > 0) {
                        tonkhoOps.push({
                            sanphamId: sp.idSP,
                            khoId: oldDonhang.khoId,
                            operation: 'increment',
                            slton: val,
                            slchogiao: val,
                            reason: `Rollback FROM ${oldDonhang.status} for order ${oldDonhang.madonhang}`
                        });
                    }
                }
            }
            else if (oldDonhang.status === 'dadat') {
                for (const sp of oldDonhang.sanpham) {
                    const val = parseFloat((sp.sldat ?? 0).toFixed(3));
                    if (val > 0) {
                        tonkhoOps.push({
                            sanphamId: sp.idSP,
                            operation: 'decrement',
                            slchogiao: val,
                            reason: `Clear reservation FROM DADAT for order ${oldDonhang.madonhang}`
                        });
                    }
                }
            }
        }
        const targetStatus = data.status || oldDonhang.status;
        if (isStatusChanged || targetStatus === 'dadat') {
            if (['dagiao', 'danhan', 'hoanthanh'].includes(targetStatus)) {
                const products = data.sanpham || oldDonhang.sanpham.map(sp => ({
                    id: sp.idSP,
                    slgiao: sp.slgiao,
                    slnhan: sp.slnhan,
                    slhuy: sp.slhuy,
                    sldat: sp.sldat
                }));
                for (const sp of products) {
                    let val = 0;
                    if (targetStatus === 'dagiao') {
                        val = parseFloat((sp.slgiao ?? sp.sldat ?? 0).toFixed(3));
                    }
                    else {
                        val = parseFloat((Number(sp.slnhan ?? sp.slgiao ?? 0) + Number(sp.slhuy ?? 0)).toFixed(3));
                    }
                    if (val > 0) {
                        tonkhoOps.push({
                            sanphamId: sp.id,
                            khoId: data.khoId || oldDonhang.khoId,
                            operation: 'decrement',
                            sltontt: val,
                            slton: val,
                            reason: `Physical and Available deduction for ${targetStatus} for order ${oldDonhang.madonhang}`
                        });
                    }
                }
            }
            else if (targetStatus === 'dadat') {
                const products = data.sanpham || oldDonhang.sanpham.map(sp => ({ id: sp.idSP, sldat: sp.sldat }));
                for (const sp of products) {
                    const val = parseFloat((sp.sldat ?? 0).toFixed(3));
                    if (val > 0) {
                        tonkhoOps.push({
                            sanphamId: sp.id,
                            operation: 'increment',
                            slchogiao: val,
                            reason: `Reserve for DADAT for order ${oldDonhang.madonhang}`
                        });
                    }
                }
            }
        }
        const skipInventory = await this.shouldSkipInventory(oldDonhang, prisma);
        if (tonkhoOps.length > 0 && !skipInventory) {
            await this.tonkhoManager.updateTonkhoAtomic(tonkhoOps, prisma);
        }
        const maphieu = `PX-${oldDonhang.madonhang}`;
        if (isStatusChanged && ['huy', 'choxuly', 'khonggiao', 'dadat'].includes(targetStatus)) {
            const existingPhieu = await prisma.phieuKho.findUnique({ where: { maphieu } });
            if (existingPhieu) {
                await prisma.phieuKhoSanpham.deleteMany({ where: { phieuKhoId: existingPhieu.id } });
                await prisma.phieuKho.delete({ where: { id: existingPhieu.id } });
            }
        }
        else if (targetStatus === 'dagiao' || (isStatusChanged && ['danhan', 'hoanthanh'].includes(targetStatus))) {
            const phieuData = {
                ngay: data.ngaygiao ? new Date(data.ngaygiao) : (oldDonhang.ngaygiao || new Date()),
                type: 'xuat',
                khoId: DEFAUL_KHO_ID,
                ghichu: data.ghichu || oldDonhang.ghichu,
                isActive: true,
                madonhang: oldDonhang.madonhang,
            };
            const productsRaw = data.sanpham || oldDonhang.sanpham.map(sp => ({
                id: sp.idSP,
                slgiao: sp.slgiao,
                slnhan: sp.slnhan,
                slhuy: sp.slhuy,
                sldat: sp.sldat,
                ghichu: sp.ghichu
            }));
            const productsMap = new Map();
            for (const p of productsRaw) {
                const sanphamId = p.id || p.idSP;
                let soluong = 0;
                if (targetStatus === 'dagiao') {
                    soluong = parseFloat((Number(p.slgiao ?? p.sldat ?? 0)).toFixed(3));
                }
                else {
                    soluong = parseFloat((Number(p.slnhan ?? p.slgiao ?? 0) + Number(p.slhuy ?? 0)).toFixed(3));
                }
                if (productsMap.has(sanphamId)) {
                    const existing = productsMap.get(sanphamId);
                    existing.soluong = parseFloat((Number(existing.soluong) + soluong).toFixed(3));
                    if (p.ghichu)
                        existing.ghichu = (existing.ghichu ? existing.ghichu + ' | ' : '') + p.ghichu;
                }
                else {
                    productsMap.set(sanphamId, { sanphamId, soluong: soluong, ghichu: p.ghichu });
                }
            }
            const products = Array.from(productsMap.values());
            await prisma.phieuKho.upsert({
                where: { maphieu },
                create: {
                    maphieu,
                    ...phieuData,
                    sanpham: { create: products }
                },
                update: {
                    ...phieuData,
                    sanpham: {
                        deleteMany: {},
                        create: products
                    }
                }
            });
        }
        if (!isStatusChanged && ['dagiao', 'danhan', 'hoanthanh'].includes(targetStatus) && data.sanpham) {
            for (const item of data.sanpham) {
                const oldSp = oldDonhang.sanpham.find(o => o.idSP === item.id || o.idSP === item.idSP);
                if (oldSp) {
                    let oldVal = 0;
                    let newVal = 0;
                    if (targetStatus === 'dagiao') {
                        oldVal = parseFloat((Number(oldSp.slgiao || oldSp.sldat) ?? 0).toFixed(3));
                        newVal = parseFloat((Number(item.slgiao || item.sldat) ?? 0).toFixed(3));
                    }
                    else {
                        oldVal = parseFloat((Number(oldSp.slnhan ?? 0) + Number(oldSp.slhuy ?? 0)).toFixed(3));
                        newVal = parseFloat((Number(item.slnhan ?? 0) + Number(item.slhuy ?? 0)).toFixed(3));
                    }
                    const delta = newVal - oldVal;
                    if (delta !== 0 && !skipInventory) {
                        await this.tonkhoManager.updateTonkhoAtomic([{
                                sanphamId: oldSp.idSP,
                                khoId: data.khoId || oldDonhang.khoId,
                                operation: delta > 0 ? 'decrement' : 'increment',
                                slton: Math.abs(delta),
                                sltontt: Math.abs(delta),
                                reason: `Điều chỉnh số lượng xuất thực tế cho đơn ${oldDonhang.madonhang} (${oldVal} -> ${newVal})`
                            }], prisma);
                        console.log(`📌 [DONHANG-UPDATE] Adjusted stock for ${oldSp.idSP}: delta ${delta}`);
                    }
                }
            }
        }
        const updatedDonhang = await prisma.donhang.update({
            where: { id },
            data: {
                title: data.title,
                type: data.type,
                ngaygiao: data.ngaygiao ? new Date(data.ngaygiao) : undefined,
                khachhangId: data.khachhangId,
                banggiaId: data.banggiaId,
                vat: data.vat !== undefined ? parseFloat(data.vat.toString()) : undefined,
                isActive: data.isActive !== undefined
                    ? data.isActive
                    : (['huy', 'danhan', 'hoanthanh'].includes(targetStatus) ? false : oldDonhang.isActive),
                status: targetStatus,
                ghichu: data.ghichu,
                nhanvienchiahang: data.nhanvienchiahang,
                shipper: data.shipper,
                printCount: data.printCount,
                ngayHoanThanhThucte: isStatusChanged
                    ? (['dagiao', 'danhan', 'hoanthanh'].includes(targetStatus)
                        ? (oldDonhang.ngayHoanThanhThucte || new Date())
                        : null)
                    : undefined,
                sanpham: data.sanpham ? {
                    deleteMany: {},
                    create: this.deduplicateAndMergeSanpham(data.sanpham).map((sp) => ({
                        idSP: sp.id || sp.idSP,
                        sldat: sp.sldat !== undefined ? parseFloat(sp.sldat.toString()) : 0,
                        slgiao: sp.slgiao !== undefined ? parseFloat(sp.slgiao.toString()) : 0,
                        slnhan: sp.slnhan !== undefined ? parseFloat(sp.slnhan.toString()) : 0,
                        slhuy: sp.slhuy !== undefined ? parseFloat(sp.slhuy.toString()) : 0,
                        ghichu: sp.ghichu,
                        giaban: sp.giaban !== undefined ? parseFloat(sp.giaban.toString()) : 0,
                        vat: sp.vat !== undefined ? parseFloat(sp.vat.toString()) : 0,
                        ttdat: sp.ttdat !== undefined ? parseFloat(sp.ttdat.toString()) : 0,
                        ttgiao: sp.ttgiao !== undefined ? parseFloat(sp.ttgiao.toString()) : 0,
                        ttnhan: sp.ttnhan !== undefined ? parseFloat(sp.ttnhan.toString()) : 0,
                        ttsauvat: sp.ttsauvat !== undefined ? parseFloat(sp.ttsauvat.toString()) : 0,
                    }))
                } : undefined
            },
            include: { sanpham: true }
        });
        const isCompleted = ['danhan', 'hoanthanh'].includes(updatedDonhang.status);
        const isShipped = updatedDonhang.status === 'dagiao';
        const { tongvat, tongtien } = this.calculateDonhangTotals(updatedDonhang.sanpham.map(sp => {
            const qty = isCompleted
                ? (sp.slnhan !== null && sp.slnhan !== undefined ? Number(sp.slnhan) : 0)
                : (isShipped ? (Number(sp.slgiao) || Number(sp.sldat) || 0) : (Number(sp.sldat) || 0));
            return { giaban: sp.giaban, slnhan: qty };
        }), parseFloat((updatedDonhang.vat || 0).toString()));
        return prisma.donhang.update({
            where: { id },
            data: { tongvat, tongtien },
            include: { sanpham: true }
        });
    }
    async danhan(id, data) {
        return this.update(id, { ...data, status: 'danhan' });
    }
    async dagiao(id, data) {
        return this.update(id, { ...data, status: 'dagiao' });
    }
    async updatePhieugiao(id, data) {
        try {
            const oldDonhangForAlert = await this.prisma.donhang.findUnique({
                where: { id },
                include: { sanpham: { include: { sanpham: true } } }
            });
            const result = await this.prisma.safeTransaction(async (prisma) => {
                const oldDonhang = await prisma.donhang.findUnique({
                    where: { id },
                    include: { sanpham: true }
                });
                if (!oldDonhang) {
                    throw new common_1.NotFoundException('Đơn hàng không tồn tại');
                }
                const updatedDonhang = await prisma.donhang.update({
                    where: { id },
                    data: {
                        title: data.title,
                        type: data.type,
                        madonhang: data.madonhang,
                        ngaygiao: new Date(data.ngaygiao),
                        khachhangId: data.khachhangId,
                        isActive: data.isActive,
                        status: data.status,
                        order: data.order,
                        ghichu: data.ghichu,
                        printCount: data.printCount,
                        isshowvat: data.isshowvat,
                        tongtien: parseFloat((data.tongtien ?? 0).toFixed(3)),
                        tongvat: parseFloat((data.tongvat ?? 0).toFixed(3)),
                        sanpham: data.sanpham ? {
                            deleteMany: {},
                            create: this.deduplicateAndMergeSanpham(data.sanpham).map((sp) => ({
                                idSP: sp.idSP || sp.id,
                                sldat: sp.sldat !== undefined ? parseFloat(sp.sldat.toString()) : 0,
                                slgiao: sp.slgiao !== undefined ? parseFloat(sp.slgiao.toString()) : 0,
                                slnhan: sp.slnhan !== undefined ? parseFloat(sp.slnhan.toString()) : 0,
                                slhuy: sp.slhuy !== undefined ? parseFloat(sp.slhuy.toString()) : 0,
                                ghichu: sp.ghichu || '',
                                giaban: sp.giaban !== undefined ? parseFloat(sp.giaban.toString()) : 0,
                                vat: sp.vat !== undefined ? parseFloat(sp.vat.toString()) : 0,
                                ttdat: sp.ttdat !== undefined ? parseFloat(sp.ttdat.toString()) : 0,
                                ttgiao: sp.ttgiao !== undefined ? parseFloat(sp.ttgiao.toString()) : 0,
                                ttnhan: sp.ttnhan !== undefined ? parseFloat(sp.ttnhan.toString()) : 0,
                                ttsauvat: sp.ttsauvat !== undefined ? parseFloat(sp.ttsauvat.toString()) : 0,
                            }))
                        } : undefined
                    },
                    include: {
                        sanpham: true,
                    },
                });
                const finalDonhang = await prisma.donhang.findUnique({
                    where: { id },
                    include: { sanpham: true }
                });
                if (finalDonhang) {
                    const targetStatus = finalDonhang.status;
                    const tonkhoOps = [];
                    const allSpIds = new Set([
                        ...oldDonhang.sanpham.map(sp => sp.idSP),
                        ...finalDonhang.sanpham.map(sp => sp.idSP)
                    ]);
                    for (const idSP of allSpIds) {
                        let oldXuat = 0;
                        const oldLines = oldDonhang.sanpham.filter(o => o.idSP === idSP);
                        for (const oldSp of oldLines) {
                            if (oldDonhang.status === 'dagiao') {
                                oldXuat += parseFloat((Number(oldSp.slgiao) || 0).toFixed(3));
                            }
                            else if (['danhan', 'hoanthanh'].includes(oldDonhang.status)) {
                                oldXuat += parseFloat((Number(oldSp.slnhan ?? 0) + Number(oldSp.slhuy ?? 0)).toFixed(3));
                            }
                        }
                        oldXuat = parseFloat(oldXuat.toFixed(3));
                        let newXuat = 0;
                        if (['dagiao', 'danhan', 'hoanthanh'].includes(targetStatus)) {
                            const newLines = finalDonhang.sanpham.filter(n => n.idSP === idSP);
                            for (const newSp of newLines) {
                                if (targetStatus === 'dagiao') {
                                    newXuat += parseFloat((Number(newSp.slgiao) || 0).toFixed(3));
                                }
                                else {
                                    newXuat += parseFloat((Number(newSp.slnhan ?? 0) + Number(newSp.slhuy ?? 0)).toFixed(3));
                                }
                            }
                        }
                        newXuat = parseFloat(newXuat.toFixed(3));
                        const delta = newXuat - oldXuat;
                        if (delta !== 0) {
                            tonkhoOps.push({
                                sanphamId: idSP,
                                khoId: finalDonhang.khoId || oldDonhang.khoId,
                                operation: delta > 0 ? 'decrement' : 'increment',
                                slton: Math.abs(delta),
                                sltontt: Math.abs(delta),
                                reason: `Cập nhật số lượng phiếu giao cho đơn ${finalDonhang.madonhang} (${oldXuat} -> ${newXuat})`
                            });
                        }
                    }
                    const skipInventory = await this.shouldSkipInventory(finalDonhang, prisma);
                    if (tonkhoOps.length > 0 && !skipInventory) {
                        await this.tonkhoManager.updateTonkhoAtomic(tonkhoOps, prisma);
                        console.log(`📌 [PHIEUGIAO-UPDATE] Adjusted stock for ${tonkhoOps.length} items`);
                    }
                    const maphieu = `PX-${finalDonhang.madonhang}`;
                    if (['dagiao', 'danhan', 'hoanthanh'].includes(targetStatus)) {
                        const phieuData = {
                            ngay: finalDonhang.ngaygiao || new Date(),
                            type: 'xuat',
                            khoId: DEFAUL_KHO_ID,
                            ghichu: finalDonhang.ghichu,
                            isActive: true,
                            madonhang: finalDonhang.madonhang,
                        };
                        const productsMap = new Map();
                        for (const p of finalDonhang.sanpham) {
                            let soluong = 0;
                            if (targetStatus === 'dagiao') {
                                soluong = parseFloat((Number(p.slgiao) || 0).toFixed(3));
                            }
                            else {
                                soluong = parseFloat((Number(p.slnhan ?? 0) + Number(p.slhuy ?? 0)).toFixed(3));
                            }
                            if (soluong > 0) {
                                const existing = productsMap.get(p.idSP);
                                if (existing) {
                                    existing.soluong = parseFloat((existing.soluong + soluong).toFixed(3));
                                    if (p.ghichu && p.ghichu !== existing.ghichu) {
                                        existing.ghichu = existing.ghichu
                                            ? `${existing.ghichu}; ${p.ghichu}`
                                            : p.ghichu;
                                    }
                                }
                                else {
                                    productsMap.set(p.idSP, {
                                        sanphamId: p.idSP,
                                        soluong,
                                        ghichu: p.ghichu || ''
                                    });
                                }
                            }
                        }
                        const products = Array.from(productsMap.values());
                        await prisma.phieuKho.upsert({
                            where: { maphieu },
                            create: {
                                maphieu,
                                ...phieuData,
                                sanpham: { create: products }
                            },
                            update: {
                                ...phieuData,
                                sanpham: {
                                    deleteMany: {},
                                    create: products
                                }
                            }
                        });
                    }
                }
                return updatedDonhang;
            }, {
                timeout: 45000,
                maxWait: 10000,
                retries: 2
            });
            if (result && oldDonhangForAlert) {
                this.notificationService.handleOrderEvent(result, 'UPDATE', oldDonhangForAlert).catch(err => {
                    console.error('Error handling order update event for Telegram:', err);
                });
            }
            return result;
        }
        catch (error) {
            console.error('Error updating phieugiao:', error);
            throw error;
        }
    }
    async updateBulk(ids, status) {
        const BATCH_SIZE = 5;
        let totalSuccess = 0;
        let totalFail = 0;
        const oldOrders = await this.prisma.donhang.findMany({
            where: { id: { in: ids } },
            include: { sanpham: { include: { sanpham: true } } }
        });
        for (let i = 0; i < ids.length; i += BATCH_SIZE) {
            const batch = ids.slice(i, i + BATCH_SIZE);
            try {
                await this.prisma.safeTransaction(async (prisma) => {
                    for (const id of batch) {
                        await this._updateInternal(id, { status }, prisma);
                        totalSuccess++;
                    }
                }, {
                    timeout: 60000,
                    maxWait: 10000,
                    retries: 1
                });
                for (const id of batch) {
                    const oldOrder = oldOrders.find(o => o.id === id);
                    if (oldOrder) {
                        const updatedOrder = await this.prisma.donhang.findUnique({
                            where: { id },
                            include: { sanpham: { include: { sanpham: true } } }
                        });
                        if (updatedOrder) {
                            this.notificationService.handleOrderEvent(updatedOrder, 'UPDATE', oldOrder).catch(err => {
                                console.error('Error handling order update event for Telegram:', err);
                            });
                        }
                    }
                }
                if (i + BATCH_SIZE < ids.length) {
                    await new Promise(resolve => setTimeout(resolve, 100));
                }
            }
            catch (error) {
                console.error(`Batch ${Math.floor(i / BATCH_SIZE) + 1} failed:`, error);
                totalFail += batch.length;
            }
        }
        return { success: totalSuccess, fail: totalFail };
    }
    async remove(id) {
    }
    async removeBulk(ids) {
        const ordersToDelete = await this.prisma.donhang.findMany({
            where: { id: { in: ids } },
            include: { sanpham: { include: { sanpham: true } } }
        });
        const result = await this.prisma.$transaction(async (prisma) => {
            let success = 0;
            let fail = 0;
            for (const id of ids) {
                try {
                    const donhang = await prisma.donhang.findUnique({
                        where: { id },
                        include: { sanpham: true },
                    });
                    if (!donhang) {
                        fail++;
                        continue;
                    }
                    for (const sp of donhang.sanpham) {
                        const sldat = parseFloat((sp.sldat ?? 0).toFixed(3));
                        if (donhang.status === 'dagiao' || donhang.status === 'danhan') {
                            const slgiao = parseFloat((sp.slgiao ?? 0).toFixed(3));
                            await prisma.tonKho.update({
                                where: { sanphamId: sp.idSP },
                                data: {
                                    slton: { increment: slgiao },
                                },
                            });
                        }
                        else {
                            await prisma.tonKho.update({
                                where: { sanphamId: sp.idSP },
                                data: {
                                    slchogiao: { decrement: sldat },
                                },
                            });
                        }
                    }
                    const maphieuXuat = `PX-${donhang.madonhang}-${this.formatDateForFilename()}`;
                    const maphieuNhap = `PN-${donhang.madonhang}-RET-${this.formatDateForFilename()}`;
                    const phieuXuat = await prisma.phieuKho.findUnique({
                        where: { maphieu: maphieuXuat },
                    });
                    if (phieuXuat) {
                        await prisma.phieuKhoSanpham.deleteMany({
                            where: { phieuKhoId: phieuXuat.id },
                        });
                        await prisma.phieuKho.delete({ where: { maphieu: maphieuXuat } });
                    }
                    const phieuNhap = await prisma.phieuKho.findUnique({
                        where: { maphieu: maphieuNhap },
                    });
                    if (phieuNhap) {
                        await prisma.phieuKhoSanpham.deleteMany({
                            where: { phieuKhoId: phieuNhap.id },
                        });
                        await prisma.phieuKho.delete({ where: { maphieu: maphieuNhap } });
                    }
                    await prisma.donhang.delete({ where: { id } });
                    success++;
                }
                catch (error) {
                    fail++;
                }
            }
            return { success, fail };
        });
        if (result && result.success > 0) {
            for (const order of ordersToDelete) {
                this.notificationService.handleOrderEvent(order, 'DELETE').catch(err => {
                    console.error('Error handling order delete event for Telegram:', err);
                });
            }
        }
        return result;
    }
    async findByProductId(idSP) {
        const donhangs = await this.prisma.donhang.findMany({
            where: {
                sanpham: {
                    some: { idSP },
                },
            },
            include: {
                sanpham: {
                    where: { idSP },
                    include: {
                        sanpham: true,
                    },
                },
                khachhang: true,
            },
            orderBy: { createdAt: 'desc' },
        });
        return donhangs.map((donhang) => ({
            ...donhang,
            sanpham: donhang.sanpham.find((item) => item.idSP === idSP),
        }));
    }
    async findOrdersByStatus(params) {
        try {
            const data = await this.prisma.donhang.findMany({
                where: {
                    status: { in: params.status },
                    sanpham: {
                        some: {
                            idSP: params.sanphamId
                        }
                    }
                },
                include: {
                    sanpham: {
                        where: { idSP: params.sanphamId }
                    },
                    khachhang: {
                        select: {
                            id: true,
                            name: true,
                            makh: true
                        }
                    }
                }
            });
            return data || [];
        }
        catch (error) {
            console.error('Error finding orders by status:', error);
            return [];
        }
    }
    async completeDonhang(id, data) {
        try {
            return await this.prisma.$transaction(async (prisma) => {
                const donhang = await prisma.donhang.findUnique({
                    where: { id },
                    include: { sanpham: true }
                });
                if (!donhang) {
                    return { success: false, message: 'Đơn hàng không tồn tại' };
                }
                await prisma.donhang.update({
                    where: { id },
                    data: {
                        status: 'danhan',
                        ghichu: data.ghichu,
                        ngayHoanThanhThucte: donhang.ngayHoanThanhThucte || new Date(),
                        updatedAt: new Date()
                    }
                });
                let tongchua = 0;
                const skipInventory = await this.shouldSkipInventory(donhang, prisma);
                for (const sp of donhang.sanpham) {
                    const giaban = parseFloat((sp.giaban || 0).toString());
                    const vat = parseFloat((sp.vat || 0).toString());
                    const newSlnhan = parseFloat(data.slnhan.toString());
                    const ttnhan = giaban * newSlnhan;
                    const ttsauvat = ttnhan * (1 + vat);
                    tongchua += ttnhan;
                    await prisma.donhangsanpham.update({
                        where: { id: sp.id },
                        data: {
                            slnhan: newSlnhan,
                            ttnhan: parseFloat(ttnhan.toFixed(3)),
                            ttsauvat: parseFloat(ttsauvat.toFixed(3)),
                            ghichu: data.ghichu
                        }
                    });
                    const oldSlgiao = parseFloat((sp.slgiao || 0).toString());
                    const shortage = oldSlgiao - newSlnhan;
                    if (!skipInventory) {
                        await this.updateTonKhoSafely(sp.idSP, {
                            sltontt: { decrement: newSlnhan },
                            slchogiao: { decrement: oldSlgiao },
                            slton: { increment: shortage }
                        });
                    }
                }
                const vatRate = parseFloat((donhang.vat || 0).toString());
                const tongvat = tongchua * vatRate;
                const tongtien = tongchua + tongvat;
                await prisma.donhang.update({
                    where: { id },
                    data: {
                        tongtien: parseFloat(tongtien.toFixed(3)),
                        tongvat: parseFloat(tongvat.toFixed(3)),
                    }
                });
                return { success: true, message: 'Hoàn tất đơn hàng thành công' };
            });
        }
        catch (error) {
            console.error('Error completing donhang:', error);
            return { success: false, message: error.message };
        }
    }
    async completePendingDeliveriesForProduct(sanphamId) {
        try {
            const pendingOrders = await this.prisma.donhang.findMany({
                where: {
                    status: { in: ['dadat', 'dagiao'] },
                    sanpham: {
                        some: {
                            idSP: sanphamId,
                            slgiao: { gt: 0 }
                        }
                    }
                },
                include: {
                    sanpham: {
                        where: { idSP: sanphamId }
                    }
                }
            });
            if (pendingOrders.length === 0) {
                return {
                    success: true,
                    count: 0,
                    message: 'Không có đơn hàng chờ giao nào'
                };
            }
            const batchSize = 10;
            let totalCompleted = 0;
            for (let i = 0; i < pendingOrders.length; i += batchSize) {
                const batch = pendingOrders.slice(i, i + batchSize);
                const batchResult = await this.prisma.$transaction(async (prisma) => {
                    let batchCount = 0;
                    for (const order of batch) {
                        let tongchua = 0;
                        const sanphamUpdates = order.sanpham.map(sp => {
                            const giaban = parseFloat((sp.giaban || 0).toString());
                            const vat = parseFloat((sp.vat || 0).toString());
                            const slnhan = parseFloat((sp.slgiao || 0).toString());
                            const ttnhan = giaban * slnhan;
                            const ttsauvat = ttnhan * (1 + vat);
                            tongchua += ttnhan;
                            return {
                                id: sp.id,
                                slnhan: slnhan,
                                ttnhan: parseFloat(ttnhan.toFixed(3)),
                                ttsauvat: parseFloat(ttsauvat.toFixed(3)),
                                ghichu: (sp.ghichu || '') + ' | Auto-completed for inventory close'
                            };
                        });
                        const vatRate = parseFloat((order.vat || 0).toString());
                        const tongvat = tongchua * vatRate;
                        const tongtien = tongchua + tongvat;
                        await prisma.donhang.update({
                            where: { id: order.id },
                            data: {
                                status: 'danhan',
                                tongtien: parseFloat(tongtien.toFixed(3)),
                                tongvat: parseFloat(tongvat.toFixed(3)),
                                ghichu: (order.ghichu || '') + ' | Tự động hoàn tất trước chốt kho',
                                ngayHoanThanhThucte: order.ngayHoanThanhThucte || new Date(),
                                updatedAt: new Date()
                            }
                        });
                        for (const update of sanphamUpdates) {
                            await prisma.donhangsanpham.update({
                                where: { id: update.id },
                                data: {
                                    slnhan: update.slnhan,
                                    ttnhan: update.ttnhan,
                                    ttsauvat: update.ttsauvat,
                                    ghichu: update.ghichu
                                }
                            });
                        }
                        const skipInventory = await this.shouldSkipInventory(order, prisma);
                        if (!skipInventory) {
                            for (const sp of order.sanpham) {
                                await this.tonkhoManager.updateTonkhoAtomic([{
                                        sanphamId: sp.idSP,
                                        operation: 'decrement',
                                        sltontt: parseFloat(sp.slgiao.toString()),
                                        slchogiao: parseFloat(sp.slgiao.toString()),
                                        reason: `Auto-complete pending delivery for order ${order.madonhang}`
                                    }]);
                            }
                        }
                        batchCount += order.sanpham.length;
                    }
                    return batchCount;
                }, {
                    timeout: 30000
                });
                totalCompleted += batchResult;
            }
            return {
                success: true,
                count: totalCompleted,
                message: `Đã hoàn tất ${totalCompleted} đơn hàng chờ giao`
            };
        }
        catch (error) {
            console.error('Error completing pending deliveries:', error);
            return {
                success: false,
                count: 0,
                message: error.message || 'Lỗi khi hoàn tất đơn hàng chờ giao'
            };
        }
    }
    async updateTonKhoSafely(sanphamId, updateData) {
        try {
            const existingTonKho = await this.prisma.tonKho.findUnique({
                where: { sanphamId }
            });
            if (existingTonKho) {
                await this.prisma.tonKho.update({
                    where: { sanphamId },
                    data: updateData
                });
            }
            else {
                const initialValue = this.calculateInitialTonKhoValue(updateData);
                await this.prisma.tonKho.create({
                    data: {
                        sanphamId,
                        slton: initialValue.slton,
                        slchogiao: initialValue.slchogiao,
                        slchonhap: initialValue.slchonhap
                    }
                });
            }
        }
        catch (error) {
            console.error(`Error updating TonKho for product ${sanphamId}:`, error);
            throw error;
        }
    }
    calculateInitialTonKhoValue(updateData) {
        let slton = 0;
        let slchogiao = 0;
        let slchonhap = 0;
        if (updateData.slton) {
            if (typeof updateData.slton === 'object' && updateData.slton.increment) {
                slton = updateData.slton.increment;
            }
            else {
                slton = updateData.slton;
            }
        }
        if (updateData.slchogiao) {
            if (typeof updateData.slchogiao === 'object' && updateData.slchogiao.increment) {
                slchogiao = updateData.slchogiao.increment;
            }
            else if (typeof updateData.slchogiao === 'object' && updateData.slchogiao.decrement) {
                slchogiao = -updateData.slchogiao.decrement;
            }
            else {
                slchogiao = updateData.slchogiao;
            }
        }
        if (updateData.slchonhap) {
            if (typeof updateData.slchonhap === 'object' && updateData.slchonhap.increment) {
                slchonhap = updateData.slchonhap.increment;
            }
            else if (typeof updateData.slchonhap === 'object' && updateData.slchonhap.decrement) {
                slchonhap = -updateData.slchonhap.decrement;
            }
            else {
                slchonhap = updateData.slchonhap;
            }
        }
        return { slton, slchogiao, slchonhap };
    }
    async getPendingOrdersForProduct(sanphamId) {
        try {
            const orders = await this.prisma.donhang.findMany({
                where: {
                    status: { in: ['dadat', 'dagiao'] },
                    sanpham: {
                        some: {
                            idSP: sanphamId,
                            slgiao: { gt: 0 }
                        }
                    }
                },
                include: {
                    sanpham: {
                        where: { idSP: sanphamId }
                    },
                    khachhang: {
                        select: {
                            id: true,
                            name: true,
                            makh: true
                        }
                    }
                }
            });
            return orders.map(order => ({
                id: order.id,
                status: order.status,
                khachhang: order.khachhang,
                sanpham: order.sanpham[0],
                createdAt: order.createdAt
            }));
        }
        catch (error) {
            console.error('Error getting pending orders for product:', error);
            return [];
        }
    }
    extractPriceMetadata(ghichu) {
        try {
            if (!ghichu)
                return null;
            return JSON.parse(ghichu);
        }
        catch (error) {
            return { userNote: ghichu };
        }
    }
    async verifyOrderPrices(donhangId) {
        try {
            const donhang = await this.prisma.donhang.findUnique({
                where: { id: donhangId },
                include: {
                    sanpham: {
                        include: {
                            sanpham: { select: { masp: true, title: true } }
                        }
                    },
                    banggia: { select: { mabanggia: true, title: true } }
                }
            });
            if (!donhang) {
                throw new common_1.NotFoundException('Đơn hàng không tồn tại');
            }
            const discrepancies = [];
            for (const item of donhang.sanpham) {
                const metadata = this.extractPriceMetadata(item.ghichu || '');
                if (!metadata?.banggiaId || !metadata?.capturedAt) {
                    discrepancies.push({
                        sanphamId: item.idSP,
                        sanphamCode: item.sanpham.masp,
                        issue: 'NO_PRICE_METADATA',
                        message: 'Không có thông tin giá gốc'
                    });
                    continue;
                }
                try {
                    const currentPrice = await this.priceHistoryService.getCurrentPrice(metadata.banggiaId, item.idSP);
                    if (!currentPrice) {
                        discrepancies.push({
                            sanphamId: item.idSP,
                            sanphamCode: item.sanpham.masp,
                            issue: 'PRICE_NOT_FOUND',
                            message: 'Không tìm thấy giá hiện tại'
                        });
                        continue;
                    }
                    const orderPrice = Number(item.giaban);
                    const currentPriceValue = currentPrice;
                    if (orderPrice !== currentPriceValue) {
                        const priceDiff = currentPriceValue - orderPrice;
                        const percentChange = ((priceDiff / orderPrice) * 100).toFixed(2);
                        discrepancies.push({
                            sanphamId: item.idSP,
                            sanphamCode: item.sanpham.masp,
                            sanphamTitle: item.sanpham.title,
                            issue: 'PRICE_CHANGED',
                            orderPrice: orderPrice,
                            currentPrice: currentPriceValue,
                            difference: priceDiff,
                            percentChange: parseFloat(percentChange),
                            capturedAt: metadata.capturedAt,
                            message: `Giá đã thay đổi ${percentChange}% so với khi đặt hàng`
                        });
                    }
                }
                catch (error) {
                    discrepancies.push({
                        sanphamId: item.idSP,
                        sanphamCode: item.sanpham.masp,
                        issue: 'VERIFICATION_ERROR',
                        message: error.message
                    });
                }
            }
            return {
                donhangId: donhang.id,
                madonhang: donhang.madonhang,
                verifiedAt: new Date().toISOString(),
                totalItems: donhang.sanpham.length,
                discrepancies: discrepancies,
                hasDiscrepancies: discrepancies.length > 0
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message || 'Error verifying order prices');
        }
    }
    async getPriceAtDate(banggiaId, sanphamId, date) {
        try {
            const history = await this.priceHistoryService.getPriceHistory(banggiaId, sanphamId);
            if (!history || !Array.isArray(history) || history.length === 0) {
                return null;
            }
            const targetDate = new Date(date);
            const sortedHistory = history.sort((a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime());
            for (const change of sortedHistory) {
                const changeDate = new Date(change.changedAt);
                if (changeDate <= targetDate) {
                    return {
                        banggiaId,
                        sanphamId,
                        date: date,
                        price: change.newPrice,
                        priceChangeDate: change.changedAt,
                        metadata: change
                    };
                }
            }
            const oldestChange = sortedHistory[sortedHistory.length - 1];
            return {
                banggiaId,
                sanphamId,
                date: date,
                price: oldestChange.oldPrice || oldestChange.newPrice,
                priceChangeDate: oldestChange.changedAt,
                note: 'Price before first recorded change'
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message || 'Error getting price at date');
        }
    }
    async updateProductPrice(dto) {
        try {
            const donhang = await this.prisma.donhang.findUnique({
                where: { id: dto.donhangId },
                include: {
                    sanpham: {
                        where: { id: dto.donhangsanphamId },
                        include: { sanpham: true }
                    }
                }
            });
            if (!donhang) {
                throw new common_1.NotFoundException(`Đơn hàng không tồn tại`);
            }
            if (donhang.status === 'dagiao' || donhang.status === 'hoanthanh') {
                throw new common_1.BadRequestException('Không thể sửa giá đơn hàng đã giao/hoàn thành');
            }
            const donhangsanpham = donhang.sanpham[0];
            if (!donhangsanpham) {
                throw new common_1.NotFoundException('Sản phẩm không tồn tại trong đơn hàng');
            }
            const oldPrice = Number(donhangsanpham.giaban);
            const changePercent = oldPrice !== 0 ? ((dto.newPrice - oldPrice) / oldPrice) * 100 : 0;
            if (Math.abs(changePercent) > 20 && !dto.changeReason) {
                throw new common_1.BadRequestException('Thay đổi giá > 20% yêu cầu nhập lý do');
            }
            return await this.prisma.$transaction(async (tx) => {
                const updated = await tx.donhangsanpham.update({
                    where: { id: dto.donhangsanphamId },
                    data: {
                        giaban: dto.newPrice,
                        ttnhan: dto.newPrice * Number(donhangsanpham.slnhan),
                        ttgiao: dto.newPrice * Number(donhangsanpham.slgiao),
                        ttdat: dto.newPrice * Number(donhangsanpham.sldat),
                    }
                });
                await this.donhangPriceHistoryService.trackDonhangPriceChange(dto, oldPrice);
                const allProducts = await tx.donhangsanpham.findMany({
                    where: { donhangId: dto.donhangId }
                });
                const tongtien = allProducts.reduce((sum, p) => sum + Number(p.ttnhan), 0);
                const tongvat = tongtien * (Number(donhang.vat || 0) / 100);
                await tx.donhang.update({
                    where: { id: dto.donhangId },
                    data: {
                        tongtien,
                        tongvat
                    }
                });
                return {
                    success: true,
                    message: 'Cập nhật giá thành công',
                    data: {
                        donhangsanphamId: dto.donhangsanphamId,
                        sanpham: donhangsanpham.sanpham.title,
                        oldPrice,
                        newPrice: dto.newPrice,
                        changePercent: changePercent.toFixed(2) + '%',
                        newTotals: {
                            tongtien,
                            tongvat,
                            tongcong: tongtien + tongvat
                        }
                    }
                };
            });
        }
        catch (error) {
            if (error instanceof common_1.NotFoundException || error instanceof common_1.BadRequestException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException(error.message || 'Lỗi khi cập nhật giá sản phẩm');
        }
    }
    async getDonhangPriceAudit(donhangId) {
        try {
            return await this.donhangPriceHistoryService.getDonhangPriceAudit({
                donhangId,
                limit: 100
            });
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message || 'Lỗi khi lấy lịch sử giá');
        }
    }
};
exports.DonhangService = DonhangService;
exports.DonhangService = DonhangService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        importdata_service_1.ImportdataService,
        status_machine_service_1.StatusMachineService,
        tonkho_manager_service_1.TonkhoManagerService,
        cancel_order_service_1.CancelOrderService,
        banggia_price_history_service_1.BanggiaPriceHistoryService,
        price_history_service_1.PriceHistoryService,
        notification_service_1.NotificationService])
], DonhangService);
//# sourceMappingURL=donhang.service.js.map