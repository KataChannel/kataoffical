import './polyfills.server.mjs';
import {
  ListKhachhangComponent
} from "./chunk-U3HDJYKM.mjs";
import "./chunk-VL2LVL37.mjs";
import "./chunk-2FMT7VQU.mjs";
import "./chunk-L7SSJQ22.mjs";
import "./chunk-7OSI4ORM.mjs";
import "./chunk-ODATNI3K.mjs";
import "./chunk-EB4UUH73.mjs";
import "./chunk-UA3YH7TG.mjs";
import "./chunk-TEMMKMG5.mjs";
import "./chunk-233BLFDB.mjs";
import "./chunk-TACHADZV.mjs";
import "./chunk-MERRXGHS.mjs";
import "./chunk-DX7YIIY5.mjs";
import "./chunk-IQORQLD3.mjs";
import "./chunk-KAQTAO6I.mjs";
import "./chunk-JQ4A67MK.mjs";
import {
  RouterModule
} from "./chunk-TLYIA537.mjs";
import "./chunk-3VZFOMYA.mjs";
import "./chunk-5PWX7G23.mjs";
import "./chunk-LUN7BSZD.mjs";
import "./chunk-KJH76OSC.mjs";
import "./chunk-EA3NIRSG.mjs";
import "./chunk-2XHY2CNR.mjs";
import "./chunk-4QEJTP76.mjs";
import "./chunk-NVNTLJRH.mjs";
import "./chunk-U25A76WN.mjs";
import "./chunk-VOLHFDBH.mjs";
import "./chunk-A5AQV4K7.mjs";
import "./chunk-OWHCCJ6T.mjs";
import "./chunk-ZZDECD7O.mjs";
import "./chunk-AF3EHXCM.mjs";
import "./chunk-LOJIWTVC.mjs";
import "./chunk-K6ADGRHN.mjs";
import "./chunk-VMLPK7VD.mjs";
import "./chunk-RILUB63S.mjs";
import "./chunk-AJDW274Y.mjs";
import "./chunk-UP6A7POK.mjs";
import {
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-I6KZCWLZ.mjs";
import "./chunk-QS2IQGEQ.mjs";
import "./chunk-3RMAAFYO.mjs";
import {
  __spreadValues
} from "./chunk-FMEBT56H.mjs";

// src/app/admin/khachhang/khachhang.route.ts
var routes = [
  {
    path: "",
    component: ListKhachhangComponent,
    children: [
      __spreadValues({
        path: ":id",
        loadComponent: () => import("./chunk-ICAQ6FCF.mjs").then((c) => c.DetailKhachhangComponent)
      }, true ? { \u0275entryName: "src/app/admin/khachhang/detailkhachhang/detailkhachhang.component.ts" } : {})
    ]
  }
];
var KhachhangRoutingModule = class _KhachhangRoutingModule {
  static \u0275fac = function KhachhangRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _KhachhangRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _KhachhangRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};
export {
  KhachhangRoutingModule
};
//# sourceMappingURL=chunk-6SA4GQIB.mjs.map
