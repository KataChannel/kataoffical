import './polyfills.server.mjs';
import {
  ListChotkhoComponent
} from "./chunk-BF2XIXCE.mjs";
import "./chunk-FND3IKL4.mjs";
import "./chunk-S3RNB2QN.mjs";
import "./chunk-K3I5UUJH.mjs";
import "./chunk-2FMT7VQU.mjs";
import "./chunk-L7SSJQ22.mjs";
import "./chunk-ODATNI3K.mjs";
import "./chunk-EB4UUH73.mjs";
import "./chunk-NLITAXID.mjs";
import "./chunk-MERRXGHS.mjs";
import "./chunk-DX7YIIY5.mjs";
import "./chunk-IQORQLD3.mjs";
import "./chunk-KAQTAO6I.mjs";
import "./chunk-JQ4A67MK.mjs";
import "./chunk-N2ZQLIJT.mjs";
import {
  RouterModule
} from "./chunk-TLYIA537.mjs";
import "./chunk-PNVQZUNP.mjs";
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
import {
  __spreadValues
} from "./chunk-FMEBT56H.mjs";

// src/app/admin/chotkho/chotkho.route.ts
var routes = [
  {
    path: "",
    component: ListChotkhoComponent,
    children: [
      __spreadValues({
        path: ":id",
        loadComponent: () => import("./chunk-U3RPHE47.mjs").then((c) => c.DetailChotkhoComponent)
      }, true ? { \u0275entryName: "src/app/admin/chotkho/detailchotkho/detailchotkho.ts" } : {})
    ]
  }
];
var ChotkhoRoutingModule = class _ChotkhoRoutingModule {
  static \u0275fac = function ChotkhoRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChotkhoRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChotkhoRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};
export {
  ChotkhoRoutingModule
};
//# sourceMappingURL=chunk-RA5KANVA.mjs.map
