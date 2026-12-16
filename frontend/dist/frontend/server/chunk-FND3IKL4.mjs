import './polyfills.server.mjs';
import {
  DynamicnumberToCode
} from "./chunk-S3RNB2QN.mjs";
import {
  UserService
} from "./chunk-N2ZQLIJT.mjs";
import {
  GraphqlService
} from "./chunk-LUN7BSZD.mjs";
import {
  StorageService
} from "./chunk-A5AQV4K7.mjs";
import {
  environment
} from "./chunk-OWHCCJ6T.mjs";
import {
  Apollo,
  gql
} from "./chunk-ZZDECD7O.mjs";
import {
  MatSnackBar
} from "./chunk-AF3EHXCM.mjs";
import {
  HttpClient
} from "./chunk-AJDW274Y.mjs";
import {
  firstValueFrom,
  inject,
  signal,
  ɵɵdefineInjectable
} from "./chunk-I6KZCWLZ.mjs";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-FMEBT56H.mjs";

// src/app/admin/chotkho/chotkho.service.ts
var ChotkhoService = class _ChotkhoService {
  graphqlService = inject(GraphqlService);
  storageService = inject(StorageService);
  userService = inject(UserService);
  snackBar = inject(MatSnackBar);
  http = inject(HttpClient);
  apollo = inject(Apollo);
  apiUrl = environment.APIURL;
  modelName = "chotkho";
  detailModelName = "chotkhodetail";
  chotkhos = signal([]);
  isLoading = signal(false);
  selectedChotkho = signal(null);
  ListChotkho = signal([]);
  DetailChotkho = signal(null);
  page = signal(1);
  totalPages = signal(1);
  total = signal(0);
  pageSize = signal(50);
  chotkhoId = signal(null);
  isRefreshing = signal(false);
  lastUpdated = signal(null);
  getTraceLog(chotkhoId, sanphamId) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const response = yield firstValueFrom(this.http.get(`${environment.APIURL}/chotkho/${chotkhoId}/trace-log/${sanphamId}`, {
          headers: {
            Authorization: `Bearer ${this.storageService.getItem("token")}`
          }
        }));
        return response;
      } catch (error) {
        console.error("Error getting trace log:", error);
        this.showErrorMessage("L\u1ED7i khi l\u1EA5y d\u1EEF li\u1EC7u \u0111\u1ED1i so\xE1t");
        return null;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  getProductTimeline(sanphamId, khoId, fromDate, toDate) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const response = yield firstValueFrom(this.http.get(`${environment.APIURL}/chotkho/products/${sanphamId}/timeline`, {
          params: {
            khoId,
            fromDate,
            toDate
          },
          headers: {
            Authorization: `Bearer ${this.storageService.getItem("token")}`
          }
        }));
        return response;
      } catch (error) {
        console.error("Error getting product timeline:", error);
        this.showErrorMessage("L\u1ED7i khi l\u1EA5y l\u1ECBch s\u1EED giao d\u1ECBch s\u1EA3n ph\u1EA9m");
        return null;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  getNegativeStockReport() {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const response = yield firstValueFrom(this.http.get(`${environment.APIURL}/chotkho/negative-stock-report`, {
          headers: {
            Authorization: `Bearer ${this.storageService.getItem("token")}`
          }
        }));
        return response;
      } catch (error) {
        console.error("Error getting negative stock report:", error);
        return null;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  /**
   * 🎯 NEW: Lấy danh sách đơn hàng đang ở trạng thái 'Đã đặt' để hỗ trợ chốt kho nhanh
   */
  getPendingOrders(khoId) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const response = yield firstValueFrom(this.http.get(`${environment.APIURL}/chotkho/pending-orders/${khoId}`, {
          headers: {
            Authorization: `Bearer ${this.storageService.getItem("token")}`
          }
        }));
        return response || [];
      } catch (error) {
        console.error("Error getting pending orders:", error);
        return [];
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  ChotkhoCodeId() {
    return __async(this, null, function* () {
      try {
        const maxOrderResult = yield this.graphqlService.aggregate("chotkho", {
          _max: { order: true }
        });
        let maxOrder = maxOrderResult._max?.order || 0;
        let newOrder = maxOrder + 1;
        let codeId = DynamicnumberToCode("Chotkho", newOrder, false);
        let existingCodeId = yield this.graphqlService.findFirst("chotkho", {
          where: { codeId },
          select: { codeId: true }
        });
        while (existingCodeId && existingCodeId.codeId) {
          newOrder++;
          codeId = DynamicnumberToCode("Chotkho", newOrder, false);
          existingCodeId = yield this.graphqlService.findFirst("chotkho", {
            where: { codeId },
            select: { codeId: true }
          });
        }
        return { codeId, newOrder };
      } catch (error) {
        console.error("Error generating chotkho code ID:", error);
        this.showErrorMessage("L\u1ED7i khi t\u1EA1o m\xE3 ch\u1ED1t kho");
        const timestamp = Date.now().toString().slice(-6);
        const maxOrderResult = yield this.graphqlService.aggregate("chotkho", {
          _max: { order: true }
        });
        let maxOrder = maxOrderResult._max?.order || 0;
        let newOrder = maxOrder + 1;
        return { codeId: `CK-${timestamp}`, newOrder };
      }
    });
  }
  createChotkhoWithDetails(data) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const currentUserId = data.userId || (yield this.getCurrentUserId());
        const detailsData = data.details && data.details.length > 0 ? data.details.map((detail) => ({
          sanphamId: detail.sanphamId,
          sltonhethong: Number(detail.sltonhethong) || 0,
          sltonthucte: Math.max(0, Number(detail.sltonthucte) || 0),
          slhuy: Math.max(0, Number(detail.slhuy) || 0),
          ghichu: detail.ghichu || ""
        })) : [];
        const mutation = gql`
        mutation ChotkhoCreate($data: JSON!) {
          chotkhoCreate(data: $data)
        }
      `;
        const variables = {
          data: {
            ngaychot: data.ngaychot,
            title: data.title,
            ghichu: data.ghichu,
            khoId: data.khoId,
            userId: currentUserId,
            details: detailsData,
            confirmOrderIds: data.confirmOrderIds || [],
            missingProductOverrides: data.missingProductOverrides || []
          }
        };
        const result = yield firstValueFrom(this.apollo.mutate({
          mutation,
          variables
        }));
        const masterResult = result.data?.chotkhoCreate;
        if (!masterResult || !masterResult.success) {
          this.showErrorMessage(masterResult?.message || "L\u1ED7i khi t\u1EA1o ch\u1ED1t kho");
          return false;
        }
        console.log("Ch\u1ED1t kho \u0111\xE3 \u0111\u01B0\u1EE3c t\u1EA1o th\xE0nh c\xF4ng:", masterResult);
        this.showSuccessMessage(masterResult.message || `T\u1EA1o ch\u1ED1t kho th\xE0nh c\xF4ng`);
        yield this.getAllChotkho();
        return masterResult.data;
      } catch (error) {
        console.error("Error creating chotkho with details:", error);
        this.showErrorMessage("L\u1ED7i khi t\u1EA1o ch\u1ED1t kho");
        return false;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  /**
   * Lấy cấu hình quy tắc chốt kho (Auto-carry, gom tồn, kho âm)
   */
  getRulesConfig() {
    return __async(this, null, function* () {
      try {
        const query = gql`
        query ChotkhoRulesConfig {
          chotkhoRulesConfig
        }
      `;
        const result = yield firstValueFrom(this.apollo.query({
          query,
          fetchPolicy: "network-only"
        }));
        if (result.data?.chotkhoRulesConfig) {
          return result.data.chotkhoRulesConfig;
        }
        throw new Error("No GraphQL data returned");
      } catch (error) {
        console.warn("Falling back to REST API for getRulesConfig:", error);
        try {
          return yield firstValueFrom(this.http.get(`${this.apiUrl}/rules-config`));
        } catch (e) {
          console.error("Failed to get rules config from both GraphQL and REST, using fallback defaults:", e);
          return {
            autoCarry: {
              enabled: true,
              keywords: ["d\u01B0a h\u1EA5u", "b\u1EAFp", "c\u1EA3i chua", "h\xE0nh t\xE2y"],
              excludeKeywords: ["c\u1EA3i", "chu\u1ED1i", "\u0111\u1EADu", "th\u1ECBt"],
              productCodes: []
            },
            consolidation: {
              enabled: true,
              groups: [
                {
                  id: "thom_group",
                  name: "Gom t\u1ED3n nh\xF3m Th\u01A1m v\u1EC1 Th\u01A1m tr\xE1i xanh",
                  targetMasp: "I100220",
                  sourceKeywords: ["th\u01A1m"],
                  excludeKeywords: ["rau th\u01A1m", "g\u1ECDt"],
                  sourceMasps: [],
                  ratio: 1
                }
              ]
            },
            resetNegativeStock: true,
            defaultMissingAction: "RESET_ZERO",
            emptySltonAction: "RESET_ZERO"
          };
        }
      }
    });
  }
  /**
   * Cập nhật cấu hình quy tắc chốt kho
   */
  updateRulesConfig(config) {
    return __async(this, null, function* () {
      try {
        const mutation = gql`
        mutation ChotkhoUpdateRulesConfig($config: JSON!) {
          chotkhoUpdateRulesConfig(config: $config)
        }
      `;
        const result = yield firstValueFrom(this.apollo.mutate({
          mutation,
          variables: { config }
        }));
        this.showSuccessMessage("C\u1EADp nh\u1EADt quy t\u1EAFc ch\u1ED1t kho th\xE0nh c\xF4ng");
        return result.data?.chotkhoUpdateRulesConfig;
      } catch (error) {
        console.warn("Falling back to REST API for updateRulesConfig:", error);
        const res = yield firstValueFrom(this.http.post(`${this.apiUrl}/rules-config`, config));
        this.showSuccessMessage("C\u1EADp nh\u1EADt quy t\u1EAFc ch\u1ED1t kho th\xE0nh c\xF4ng");
        return res;
      }
    });
  }
  getAllChotkho(searchParam) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        let whereClause = "isActive: true";
        if (searchParam) {
          const conditions = [];
          if (searchParam.khoId) {
            conditions.push(`khoId: "${searchParam.khoId}"`);
          }
          if (searchParam.userId) {
            conditions.push(`userId: "${searchParam.userId}"`);
          }
          if (searchParam.startDate && searchParam.endDate) {
            conditions.push(`ngaychot: { gte: "${searchParam.startDate}", lte: "${searchParam.endDate}" }`);
          }
          if (searchParam.searchText) {
            conditions.push(`OR: [
            { title: { contains: "${searchParam.searchText}" } },
            { ghichu: { contains: "${searchParam.searchText}" } },
            { codeId: { contains: "${searchParam.searchText}" } }
          ]`);
          }
          if (conditions.length > 0) {
            whereClause = `AND: [{ isActive: true }, { ${conditions.join(", ")} }]`;
          }
        }
        const result = yield this.graphqlService.findMany(this.modelName, {
          where: whereClause,
          orderBy: { ngaychot: "desc" },
          skip: ((searchParam?.page || 1) - 1) * (searchParam?.limit || 50),
          take: searchParam?.limit || 50,
          include: {
            kho: {
              select: { id: true, name: true }
            },
            user: {
              select: {
                id: true,
                email: true,
                profile: {
                  select: { name: true }
                }
              }
            }
          }
        });
        if (result) {
          this.ListChotkho.set(result || []);
          this.chotkhos.set(result || []);
          this.total.set(result.length || 0);
          this.totalPages.set(Math.ceil((result.length || 0) / (searchParam?.limit || 50)));
          this.page.set(searchParam?.page || 1);
        }
      } catch (error) {
        console.error("Error getting chotkho data:", error);
        this.showErrorMessage("L\u1ED7i khi t\u1EA3i d\u1EEF li\u1EC7u ch\u1ED1t kho");
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  getChotkhoById(id) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const result = yield this.graphqlService.findUnique(this.modelName, { id }, {
          include: {
            user: {
              select: {
                id: true,
                email: true,
                profile: {
                  select: { name: true }
                }
              }
            },
            details: {
              include: {
                sanpham: {
                  select: {
                    id: true,
                    title: true,
                    masp: true,
                    dvt: true
                  }
                }
              }
            }
          }
        });
        if (result) {
          const processedResult = __spreadProps(__spreadValues({}, result), {
            details: result.details?.map((detail) => __spreadProps(__spreadValues({}, detail), {
              // Flatten sanpham fields to detail level for table display
              title: detail.sanpham?.title,
              masp: detail.sanpham?.masp,
              dvt: detail.sanpham?.dvt,
              // Keep original sanpham object for reference
              sanpham: detail.sanpham
            })) || []
          });
          this.selectedChotkho.set(processedResult);
          this.DetailChotkho.set(processedResult);
          return processedResult;
        }
        return null;
      } catch (error) {
        console.error("Error getting chotkho by id:", error);
        this.showErrorMessage("L\u1ED7i khi l\u1EA5y th\xF4ng tin ch\u1ED1t kho");
        return null;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  updateChotkho(id, data) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const updateData = {
          ngaychot: data.ngaychot,
          title: data.title,
          ghichu: data.ghichu,
          isActive: data.isActive
        };
        const result = yield this.graphqlService.updateOne(this.modelName, { id }, updateData, {
          select: {
            id: true,
            ngaychot: true,
            title: true,
            ghichu: true,
            khoId: true
          }
        });
        if (result) {
          this.showSuccessMessage("C\u1EADp nh\u1EADt ch\u1ED1t kho th\xE0nh c\xF4ng");
          yield this.getAllChotkho();
          return true;
        }
        return false;
      } catch (error) {
        console.error("Error updating chotkho:", error);
        this.showErrorMessage("L\u1ED7i khi c\u1EADp nh\u1EADt ch\u1ED1t kho");
        return false;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  updateChotkhoWithDetails(id, data) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const updateData = {
          ngaychot: data.ngaychot,
          title: data.title,
          ghichu: data.ghichu,
          isActive: data.isActive,
          details: data.details?.map((detail) => ({
            sanphamId: detail.sanphamId,
            sltonhethong: Number(detail.sltonhethong) || 0,
            sltonthucte: Math.max(0, Number(detail.sltonthucte) || 0),
            slhuy: Math.max(0, Number(detail.slhuy) || 0),
            ghichu: detail.ghichu || ""
          }))
        };
        const response = yield firstValueFrom(this.http.patch(`${environment.APIURL}/chotkho/${id}/with-details`, updateData, {
          headers: {
            Authorization: `Bearer ${this.storageService.getItem("token")}`
          }
        }));
        if (response) {
          this.showSuccessMessage("C\u1EADp nh\u1EADt ch\u1ED1t kho v\xE0 chi ti\u1EBFt th\xE0nh c\xF4ng");
          yield this.getAllChotkho();
          yield this.getChotkhoById(id);
          return true;
        }
        return false;
      } catch (error) {
        console.error("Error updating chotkho with details:", error);
        this.showErrorMessage("L\u1ED7i khi c\u1EADp nh\u1EADt ch\u1ED1t kho");
        return false;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  deleteChotkho(id) {
    return __async(this, null, function* () {
      try {
        this.isLoading.set(true);
        const chotkhoData = yield this.graphqlService.findUnique(this.modelName, { id }, {
          include: {
            details: {
              include: {
                sanpham: {
                  select: {
                    title: true,
                    masp: true
                  }
                }
              }
            }
          }
        });
        if (!chotkhoData) {
          this.showErrorMessage("Kh\xF4ng t\xECm th\u1EA5y ch\u1ED1t kho c\u1EA7n x\xF3a");
          return false;
        }
        const detailCount = chotkhoData.details?.length || 0;
        const confirmMessage = `
        B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a ch\u1ED1t kho n\xE0y kh\xF4ng?
        
        \u{1F4CB} M\xE3 ch\u1ED1t kho: ${chotkhoData.codeId || "N/A"}
        \u{1F4DD} Ti\xEAu \u0111\u1EC1: ${chotkhoData.title || "N/A"}
        \u{1F4E6} S\u1ED1 l\u01B0\u1EE3ng s\u1EA3n ph\u1EA9m: ${detailCount}
        
        \u26A0\uFE0F Thao t\xE1c n\xE0y s\u1EBD x\xF3a v\u0129nh vi\u1EC5n:
        \u2022 Ch\u1ED1t kho ch\xEDnh
        \u2022 T\u1EA5t c\u1EA3 ${detailCount} chi ti\u1EBFt s\u1EA3n ph\u1EA9m
        
        Kh\xF4ng th\u1EC3 kh\xF4i ph\u1EE5c sau khi x\xF3a!
      `.trim();
        const confirmed = window.confirm(confirmMessage);
        if (!confirmed) {
          console.log("User cancelled deletion");
          return false;
        }
        if (chotkhoData.details && chotkhoData.details.length > 0) {
          console.log(`\u{1F5D1}\uFE0F \u0110ang x\xF3a ${chotkhoData.details.length} chi ti\u1EBFt ch\u1ED1t kho...`);
          for (const detail of chotkhoData.details) {
            try {
              yield this.graphqlService.deleteOne(this.detailModelName, {
                id: detail.id
              });
              console.log(`\u2705 \u0110\xE3 x\xF3a detail ID: ${detail.id}`);
            } catch (detailError) {
              console.error(`\u274C L\u1ED7i x\xF3a detail ${detail.id}:`, detailError);
            }
          }
        }
        console.log(`\u{1F5D1}\uFE0F \u0110ang x\xF3a ch\u1ED1t kho ch\xEDnh ID: ${id}...`);
        const result = yield this.graphqlService.deleteOne(this.modelName, {
          id
        });
        if (result) {
          this.showSuccessMessage(`X\xF3a ch\u1ED1t kho v\xE0 ${detailCount} chi ti\u1EBFt th\xE0nh c\xF4ng`);
          yield this.getAllChotkho();
          if (this.selectedChotkho()?.id === id) {
            this.selectedChotkho.set(null);
            this.DetailChotkho.set(null);
          }
          return true;
        }
        return false;
      } catch (error) {
        console.error("Error deleting chotkho with details:", error);
        this.showErrorMessage("L\u1ED7i khi x\xF3a ch\u1ED1t kho v\xE0 chi ti\u1EBFt");
        return false;
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  addChotkhoDetail(chotkhoId, detailData) {
    return __async(this, null, function* () {
      try {
        const data = __spreadProps(__spreadValues({}, detailData), {
          chotkhoId,
          userId: yield this.getCurrentUserId(),
          chenhlech: this.calculateChenhLech(detailData.sltonhethong || 0, detailData.sltonthucte || 0, detailData.slhuy || 0)
        });
        const result = yield this.graphqlService.createOne(this.detailModelName, data, {
          select: {
            id: true,
            sanphamId: true,
            sltonhethong: true,
            sltonthucte: true,
            slhuy: true,
            chenhlech: true,
            ghichu: true,
            chotkhoId: true
          }
        });
        if (result) {
          this.showSuccessMessage("Th\xEAm chi ti\u1EBFt th\xE0nh c\xF4ng");
          yield this.getChotkhoById(chotkhoId);
          return true;
        }
        return false;
      } catch (error) {
        console.error("Error adding chotkho detail:", error);
        this.showErrorMessage("L\u1ED7i khi th\xEAm chi ti\u1EBFt ch\u1ED1t kho");
        return false;
      }
    });
  }
  deleteChotkhoDetail(detailId, chotkhoId) {
    return __async(this, null, function* () {
      try {
        const detailData = yield this.graphqlService.findUnique(this.detailModelName, { id: detailId }, {
          include: {
            sanpham: {
              select: {
                title: true,
                masp: true
              }
            }
          }
        });
        if (!detailData) {
          this.showErrorMessage("Kh\xF4ng t\xECm th\u1EA5y chi ti\u1EBFt c\u1EA7n x\xF3a");
          return false;
        }
        const confirmMessage = `
        B\u1EA1n c\xF3 ch\u1EAFc mu\u1ED1n x\xF3a chi ti\u1EBFt n\xE0y kh\xF4ng?
        
        \u{1F4E6} S\u1EA3n ph\u1EA9m: ${detailData.sanpham?.title || "N/A"}
        \u{1F522} M\xE3 SP: ${detailData.sanpham?.masp || "N/A"}
        \u{1F4CA} SL t\u1ED3n h\u1EC7 th\u1ED1ng: ${detailData.sltonhethong || 0}
        \u{1F4CA} SL t\u1ED3n th\u1EF1c t\u1EBF: ${detailData.sltonthucte || 0}
        \u{1F4CA} SL h\u1EE7y: ${detailData.slhuy || 0}
        
        \u26A0\uFE0F Kh\xF4ng th\u1EC3 kh\xF4i ph\u1EE5c sau khi x\xF3a!
      `.trim();
        const confirmed = window.confirm(confirmMessage);
        if (!confirmed) {
          return false;
        }
        const result = yield this.graphqlService.deleteOne(this.detailModelName, {
          id: detailId
        });
        if (result) {
          this.showSuccessMessage("X\xF3a chi ti\u1EBFt th\xE0nh c\xF4ng");
          yield this.getChotkhoById(chotkhoId);
          return true;
        }
        return false;
      } catch (error) {
        console.error("Error deleting chotkho detail:", error);
        this.showErrorMessage("L\u1ED7i khi x\xF3a chi ti\u1EBFt ch\u1ED1t kho");
        return false;
      }
    });
  }
  calculateChenhLech(sltonhethong, sltonthucte, slhuy) {
    return sltonhethong - sltonthucte - slhuy;
  }
  generateChotkhoCode() {
    const now = /* @__PURE__ */ new Date();
    const dateStr = now.getFullYear().toString().substr(-2) + (now.getMonth() + 1).toString().padStart(2, "0") + now.getDate().toString().padStart(2, "0");
    const timeStr = now.getHours().toString().padStart(2, "0") + now.getMinutes().toString().padStart(2, "0");
    return `CK${dateStr}${timeStr}`;
  }
  setChotkhoId(id) {
    this.chotkhoId.set(id);
  }
  getCurrentUserId() {
    return __async(this, null, function* () {
      try {
        const profile = yield this.userService.getProfile();
        return profile?.id || null;
      } catch (error) {
        console.error("Error getting current user:", error);
        return null;
      }
    });
  }
  showSuccessMessage(message) {
    this.snackBar.open(message, "\u0110\xF3ng", {
      duration: 3e3,
      horizontalPosition: "center",
      verticalPosition: "top",
      panelClass: ["snackbar-success"]
    });
  }
  showErrorMessage(message) {
    this.snackBar.open(message, "\u0110\xF3ng", {
      duration: 5e3,
      horizontalPosition: "center",
      verticalPosition: "top",
      panelClass: ["snackbar-error"]
    });
  }
  // Additional methods used by listchotkho component (placeholder implementations)
  getUpdatedCodeIds() {
    return __async(this, null, function* () {
      console.log("getUpdatedCodeIds - implement if needed");
    });
  }
  DeleteChotkho(item) {
    return __async(this, null, function* () {
      if (item?.id) {
        yield this.deleteChotkho(item.id);
      }
    });
  }
  getStatistics() {
    return __async(this, null, function* () {
      return {
        total: this.ListChotkho().length,
        active: this.ListChotkho().filter((item) => item.isActive).length
      };
    });
  }
  generateReport(options) {
    return __async(this, null, function* () {
      console.log("generateReport - implement if needed", options);
      return { success: true, message: "Report placeholder" };
    });
  }
  bulkUpdateStatus(ids, status) {
    return __async(this, null, function* () {
      console.log("bulkUpdateStatus - implement if needed", ids, status);
      return true;
    });
  }
  importFromExcel(file, options) {
    return __async(this, null, function* () {
      console.log("importFromExcel - implement if needed", file, options);
      return { success: true, message: "Import placeholder" };
    });
  }
  backupData(type) {
    return __async(this, null, function* () {
      console.log("backupData - implement if needed", type);
      return true;
    });
  }
  optimizePerformance() {
    return __async(this, null, function* () {
      console.log("optimizePerformance - implement if needed");
      return { success: true };
    });
  }
  getSystemHealth() {
    return __async(this, null, function* () {
      console.log("getSystemHealth - implement if needed");
      return { status: "healthy" };
    });
  }
  generateImportTemplate(type) {
    return __async(this, null, function* () {
      console.log("generateImportTemplate - implement if needed", type);
      return true;
    });
  }
  exportData(format, options) {
    return __async(this, null, function* () {
      console.log("exportData - implement if needed", format, options);
      return true;
    });
  }
  smartCheckChenhLech(id) {
    return __async(this, null, function* () {
      console.log("smartCheckChenhLech - implement if needed", id);
      return { success: true };
    });
  }
  restoreFromBackup(file) {
    return __async(this, null, function* () {
      console.log("restoreFromBackup - implement if needed", file);
      return true;
    });
  }
  // Get all warehouses for selection
  getAllWarehouses() {
    return __async(this, null, function* () {
      const query = gql`
      query chotkhoGetAllWarehouses {
        chotkhoGetAllWarehouses
      }
    `;
      try {
        const response = yield firstValueFrom(this.apollo.query({
          query,
          fetchPolicy: "cache-first"
        }));
        return response.data.chotkhoGetAllWarehouses || [];
      } catch (error) {
        console.error("Error getting warehouses:", error);
        throw error;
      }
    });
  }
  // Get all products in a specific warehouse
  getProductsByWarehouse(khoId) {
    return __async(this, null, function* () {
      const query = gql`
      query chotkhoGetProductsByWarehouse($khoId: String!) {
        chotkhoGetProductsByWarehouse(khoId: $khoId)
      }
    `;
      try {
        const response = yield firstValueFrom(this.apollo.query({
          query,
          variables: { khoId },
          fetchPolicy: "cache-first"
        }));
        return response.data.chotkhoGetProductsByWarehouse || [];
      } catch (error) {
        console.error("Error getting products by warehouse:", error);
        throw error;
      }
    });
  }
  // Get all products with tonkho information (no warehouse filter)
  getAllProducts() {
    return __async(this, null, function* () {
      const query = gql`
      query chotkhoGetAllProducts {
        chotkhoGetAllProducts
      }
    `;
      try {
        const response = yield firstValueFrom(this.apollo.query({
          query,
          fetchPolicy: "cache-first"
        }));
        return response.data.chotkhoGetAllProducts || [];
      } catch (error) {
        console.error("Error getting all products:", error);
        throw error;
      }
    });
  }
  static \u0275fac = function ChotkhoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChotkhoService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ChotkhoService, factory: _ChotkhoService.\u0275fac, providedIn: "root" });
};

export {
  ChotkhoService
};
//# sourceMappingURL=chunk-FND3IKL4.mjs.map
