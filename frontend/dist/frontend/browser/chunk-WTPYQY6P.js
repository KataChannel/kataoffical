import {
  ListChotkhoComponent
} from "./chunk-IRYU473N.js";
import "./chunk-KZTEUZKS.js";
import "./chunk-42RMCTZZ.js";
import "./chunk-TK4U3V5E.js";
import "./chunk-FTMLWTPE.js";
import "./chunk-L6NA2FGV.js";
import "./chunk-R2Y5XV4U.js";
import "./chunk-DR2JAJDC.js";
import "./chunk-YC6JXKMA.js";
import "./chunk-QY5L4FGH.js";
import "./chunk-D7PAKJDY.js";
import "./chunk-SGATKUCE.js";
import {
  RouterModule
} from "./chunk-2GXGFE2W.js";
import "./chunk-DGYBLSTA.js";
import "./chunk-F5CW4EPT.js";
import "./chunk-KFQ5QPP6.js";
import "./chunk-S4MQPFWW.js";
import "./chunk-Y6PF6L3J.js";
import "./chunk-3D4DVDG5.js";
import "./chunk-DZLBI5KX.js";
import "./chunk-FKZK4VUL.js";
import "./chunk-SFXQEO6B.js";
import "./chunk-QEGCNOFQ.js";
import "./chunk-SP2Z3Q73.js";
import "./chunk-ZLNLOWDF.js";
import "./chunk-TAPSLW5I.js";
import "./chunk-LRAWLZXH.js";
import "./chunk-ZJTZHIOO.js";
import "./chunk-CP3XZOSL.js";
import "./chunk-SBA7MCRS.js";
import "./chunk-GSONKL3O.js";
import "./chunk-DKLGAVRA.js";
import "./chunk-6PYLDKWR.js";
import "./chunk-FL6G6YYX.js";
import "./chunk-EPU6HK6I.js";
import "./chunk-XM7PTE63.js";
import "./chunk-TAI2MURD.js";
import {
  ɵɵdefineInjector,
  ɵɵdefineNgModule
} from "./chunk-SEHLAVZZ.js";
import "./chunk-E3MB3462.js";
import {
  __spreadValues
} from "./chunk-SXK72SKC.js";

// src/app/admin/chotkho/chotkho.route.ts
var routes = [
  {
    path: "",
    component: ListChotkhoComponent,
    children: [
      __spreadValues({
        path: ":id",
        loadComponent: () => import("./chunk-HFBHMQDA.js").then((c) => c.DetailChotkhoComponent)
      }, false ? { \u0275entryName: "src/app/admin/chotkho/detailchotkho/detailchotkho.ts" } : {})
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
//# sourceMappingURL=chunk-WTPYQY6P.js.map
