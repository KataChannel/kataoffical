import {
  ListKhachhangComponent
} from "./chunk-5RBYC6HF.js";
import "./chunk-W2AEWQA4.js";
import "./chunk-FTMLWTPE.js";
import "./chunk-L6NA2FGV.js";
import "./chunk-2DPLPREP.js";
import "./chunk-R2Y5XV4U.js";
import "./chunk-DR2JAJDC.js";
import "./chunk-7EMWT4VA.js";
import "./chunk-LIKOVN7R.js";
import "./chunk-TPCMQIAP.js";
import "./chunk-I2ZL5X6B.js";
import "./chunk-YC6JXKMA.js";
import "./chunk-QY5L4FGH.js";
import "./chunk-D7PAKJDY.js";
import {
  RouterModule
} from "./chunk-2GXGFE2W.js";
import "./chunk-DGYBLSTA.js";
import "./chunk-F5CW4EPT.js";
import "./chunk-KFQ5QPP6.js";
import "./chunk-6ECEDFXD.js";
import "./chunk-S4MQPFWW.js";
import "./chunk-Y6PF6L3J.js";
import "./chunk-3D4DVDG5.js";
import "./chunk-DZLBI5KX.js";
import "./chunk-SFXQEO6B.js";
import "./chunk-QEGCNOFQ.js";
import "./chunk-SP2Z3Q73.js";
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

// src/app/admin/khachhang/khachhang.route.ts
var routes = [
  {
    path: "",
    component: ListKhachhangComponent,
    children: [
      __spreadValues({
        path: ":id",
        loadComponent: () => import("./chunk-UBWTM24A.js").then((c) => c.DetailKhachhangComponent)
      }, false ? { \u0275entryName: "src/app/admin/khachhang/detailkhachhang/detailkhachhang.component.ts" } : {})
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
//# sourceMappingURL=chunk-LRURB44B.js.map
