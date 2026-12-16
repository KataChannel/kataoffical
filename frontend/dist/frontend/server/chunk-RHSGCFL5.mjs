import './polyfills.server.mjs';
import {
  ProductTimelineDialogComponent
} from "./chunk-YIZFJ5HW.mjs";
import {
  ChotkhoService
} from "./chunk-FND3IKL4.mjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef
} from "./chunk-5PWX7G23.mjs";
import {
  MatTooltipModule
} from "./chunk-4QEJTP76.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-VOLHFDBH.mjs";
import {
  MatButtonModule
} from "./chunk-K6ADGRHN.mjs";
import {
  CommonModule,
  DatePipe,
  DecimalPipe
} from "./chunk-UP6A7POK.mjs";
import {
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-I6KZCWLZ.mjs";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-FMEBT56H.mjs";

// src/app/admin/dathang/nhucaudathang/stock-warning-dialog.component.ts
var _c0 = () => [];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.masp;
function StockWarningDialogComponent_Conditional_34_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_34_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tab1SearchTerm = "");
    });
    \u0275\u0275elementStart(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 22)(2, "mat-icon", 23);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span", 24);
    \u0275\u0275text(6, "\u{1F534} Nguy\xEAn nh\xE2n:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Do b\xE1n h\xE0ng v\u1EADt l\xFD \u0111i tr\u01B0\u1EDBc khi x\xE1c nh\u1EADn nh\u1EADn h\xE0ng t\u1EEB Nh\xE0 cung c\u1EA5p tr\xEAn ph\u1EA7n m\u1EC1m. ");
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10, "\u{1F449} H\u01B0\u1EDBng x\u1EED l\xFD:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Click ch\u1ECDn c\xE1c \u0111\u01A1n NCC b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 h\u1EC7 th\u1ED1ng t\u1EF1 \u0111\u1ED9ng l\xE0m th\u1EE7 t\u1EE5c nh\u1EADp kho b\xF9 ch\xEAnh l\u1EC7ch tr\u01B0\u1EDBc khi ch\u1ED1t. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "mat-icon", 26);
    \u0275\u0275text(14, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 27);
    \u0275\u0275listener("input", function StockWarningDialogComponent_Conditional_34_Template_input_input_15_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab1SearchTerm = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, StockWarningDialogComponent_Conditional_34_Conditional_16_Template, 3, 0, "button", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("value", ctx_r1.tab1SearchTerm);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tab1SearchTerm ? 16 : -1);
  }
}
function StockWarningDialogComponent_Conditional_35_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_35_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.searchTerm = "");
    });
    \u0275\u0275elementStart(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 31)(2, "mat-icon", 32);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span", 24);
    \u0275\u0275text(6, "\u{1F7E1} Nguy\xEAn nh\xE2n:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, ' T\u1ED3n kho s\u1ED5 s\xE1ch l\u1EC7ch v\xE0 c\xF3 \u0111\u01A1n h\xE0ng mua/b\xE1n \u0111ang "trung chuy\u1EC3n" qu\xE1 24h ch\u01B0a ho\xE0n t\u1EA5t. C\xF3 r\u1EE7i ro nh\xE2n vi\xEAn \u0111\u1EBFm l\u1EB7p c\u1EA3 h\xE0ng \u0111ang v\u1EC1. ');
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10, "\u{1F449} H\u01B0\u1EDBng x\u1EED l\xFD:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Ki\u1EC3m tra h\xE0ng h\xF3a v\u1EADt l\xFD th\u1EF1c t\u1EBF \u0111\xE3 nh\u1EADp/xu\u1EA5t kho ch\u01B0a \u0111\u1EC3 c\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i \u0111\u01A1n t\u01B0\u01A1ng \u1EE9ng, tr\xE1nh \u0111\u1EBFm l\u1EB7p g\xE2y sai l\u1EC7ch k\xE9p. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "mat-icon", 26);
    \u0275\u0275text(14, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 33);
    \u0275\u0275listener("input", function StockWarningDialogComponent_Conditional_35_Template_input_input_15_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.searchTerm = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, StockWarningDialogComponent_Conditional_35_Conditional_16_Template, 3, 0, "button", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("value", ctx_r1.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.searchTerm ? 16 : -1);
  }
}
function StockWarningDialogComponent_Conditional_36_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_36_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.searchTerm = "");
    });
    \u0275\u0275elementStart(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 22)(2, "mat-icon", 23);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span", 24);
    \u0275\u0275text(6, "\u26A0\uFE0F Nguy\xEAn nh\xE2n:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Ch\xEAnh l\u1EC7ch s\u1ED1 li\u1EC7u ki\u1EC3m k\xEA v\xE0 s\u1ED5 s\xE1ch v\u01B0\u1EE3t ng\u01B0\u1EE1ng b\u1EA5t th\u01B0\u1EDDng (hao h\u1EE5t l\u1EDBn ho\u1EB7c g\xF5 nh\u1EA7m s\u1ED1 khi ki\u1EC3m \u0111\u1EBFm). ");
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10, "\u{1F449} H\u01B0\u1EDBng x\u1EED l\xFD:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Y\xEAu c\u1EA7u ki\u1EC3m \u0111\u1EBFm (\u0111\u1EBFm l\u1EA1i) th\u1EF1c t\u1EBF s\u1EA3n ph\u1EA9m n\xE0y m\u1ED9t l\u1EA7n n\u1EEFa \u0111\u1EC3 x\xE1c nh\u1EADn s\u1ED1 li\u1EC7u ch\xEDnh x\xE1c. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "mat-icon", 26);
    \u0275\u0275text(14, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 34);
    \u0275\u0275listener("input", function StockWarningDialogComponent_Conditional_36_Template_input_input_15_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.searchTerm = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, StockWarningDialogComponent_Conditional_36_Conditional_16_Template, 3, 0, "button", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("value", ctx_r1.searchTerm);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.searchTerm ? 16 : -1);
  }
}
function StockWarningDialogComponent_Conditional_37_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_37_Conditional_16_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tab4SearchTerm = "");
    });
    \u0275\u0275elementStart(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 35)(2, "mat-icon", 36);
    \u0275\u0275text(3, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span", 24);
    \u0275\u0275text(6, "\u26A0\uFE0F C\u1EA3nh b\xE1o m\u1EA5t t\u1ED3n:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " C\xE1c s\u1EA3n ph\u1EA9m n\xE0y hi\u1EC7n c\xF3 t\u1ED3n tr\xEAn h\u1EC7 th\u1ED1ng nh\u01B0ng kh\xF4ng c\xF3 m\u1EB7t trong file Excel ki\u1EC3m kho. H\u1EC7 th\u1ED1ng s\u1EBD **t\u1EF1 \u0111\u1ED9ng reset t\u1ED3n v\u1EC1 0** sau khi ch\u1ED1t kho! ");
    \u0275\u0275element(8, "br");
    \u0275\u0275elementStart(9, "span", 24);
    \u0275\u0275text(10, "\u{1F449} H\u01B0\u1EDBng x\u1EED l\xFD:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Vui l\xF2ng ki\u1EC3m tra l\u1EA1i file Excel v\xE0 b\u1ED5 sung c\xE1c m\xE3 h\xE0ng n\xE0y n\u1EBFu ch\xFAng th\u1EF1c t\u1EBF v\u1EABn c\xF2n t\u1ED3n kho. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "mat-icon", 26);
    \u0275\u0275text(14, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 37);
    \u0275\u0275listener("input", function StockWarningDialogComponent_Conditional_37_Template_input_input_15_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab4SearchTerm = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, StockWarningDialogComponent_Conditional_37_Conditional_16_Template, 3, 0, "button", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(15);
    \u0275\u0275property("value", ctx_r1.tab4SearchTerm);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tab4SearchTerm ? 16 : -1);
  }
}
function StockWarningDialogComponent_Conditional_38_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_38_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.tab5SearchTerm = "");
    });
    \u0275\u0275elementStart(1, "mat-icon", 30);
    \u0275\u0275text(2, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 38)(2, "mat-icon", 39);
    \u0275\u0275text(3, "check_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div")(5, "span", 24);
    \u0275\u0275text(6, "\u2705 Tr\u1EA1ng th\xE1i:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " S\u1ED1 li\u1EC7u th\u1EF1c t\u1EBF \u0111\u1EBFm \u0111\u01B0\u1EE3c t\u1EEB Excel tr\xF9ng kh\u1EDBp ho\xE0n to\xE0n v\u1EDBi s\u1ED1 t\u1ED3n t\xEDnh to\xE1n tr\xEAn h\u1EC7 th\u1ED1ng. Kh\xF4ng ph\xE1t hi\u1EC7n sai l\u1EC7ch. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 25)(9, "mat-icon", 26);
    \u0275\u0275text(10, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 40);
    \u0275\u0275listener("input", function StockWarningDialogComponent_Conditional_38_Template_input_input_11_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.tab5SearchTerm = $event.target.value);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, StockWarningDialogComponent_Conditional_38_Conditional_12_Template, 3, 0, "button", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(11);
    \u0275\u0275property("value", ctx_r1.tab5SearchTerm);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.tab5SearchTerm ? 12 : -1);
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 41);
    \u0275\u0275element(1, "div", 44);
    \u0275\u0275elementStart(2, "p", 45);
    \u0275\u0275text(3, "\u0110ang t\xEDnh to\xE1n d\u1EEF li\u1EC7u t\u1ED3n \xE2m t\u1EEB \u0111\u1EE3t ch\u1ED1t kho Excel g\u1EA7n nh\u1EA5t...");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 49);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("\u0110\u01B0\u1EE3c \u0111\u1ED1i so\xE1t t\u1EEB: ", ctx_r1.latestChotkhoInfo.title, " (", \u0275\u0275pipeBind2(2, 2, ctx_r1.latestChotkhoInfo.ngaychot, "HH:mm dd/MM/yyyy"), ")");
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42)(1, "div", 46)(2, "mat-icon", 47);
    \u0275\u0275text(3, "check_circle_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 48);
    \u0275\u0275text(5, "Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o b\u1ECB t\u1ED3n \xE2m h\u1EC7 th\u1ED1ng trong ng\xE0y!");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, StockWarningDialogComponent_Conditional_40_Conditional_1_Conditional_6_Template, 3, 5, "p", 49);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ctx_r1.latestChotkhoInfo ? 6 : -1);
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 50)(1, "mat-icon", 59);
    \u0275\u0275text(2, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " T\xEDnh t\u1EEB phi\xEAn ch\u1ED1t kho Excel g\u1EA7n nh\u1EA5t: ");
    \u0275\u0275elementStart(4, "span", 60);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.latestChotkhoInfo.title);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (", \u0275\u0275pipeBind2(7, 2, ctx_r1.latestChotkhoInfo.ngaychot, "HH:mm:ss dd/MM/yyyy"), ") ");
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_For_13_Template_button_click_0_listener() {
      const order_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.goToDetail(order_r15));
    });
    \u0275\u0275elementStart(1, "mat-icon", 75);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r15 = ctx.$implicit;
    \u0275\u0275classMap("flex items-center gap-0.5 px-1.5 py-0.5 rounded border text-[9px] font-black cursor-pointer transition-all shadow-sm " + (order_r15.type === "dathang" ? "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100" : "bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100"));
    \u0275\u0275advance();
    \u0275\u0275classMap(order_r15.type === "dathang" ? "text-blue-500" : "text-orange-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", order_r15.type === "dathang" ? "shopping_cart" : "local_shipping", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", order_r15.code, " (", \u0275\u0275pipeBind2(4, 7, order_r15.soluong, "1.0-2"), " kg) ");
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 73);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r13 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, item_r13.excelQty, "1.0-3"), " ");
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 74);
    \u0275\u0275text(1, "0");
    \u0275\u0275elementEnd();
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 58)(1, "td", 61)(2, "div", 3)(3, "span", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 63);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 64)(8, "button", 65);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Template_button_click_8_listener() {
      const item_r13 = \u0275\u0275restoreView(_r12).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openTimeline(item_r13));
    });
    \u0275\u0275elementStart(9, "mat-icon", 66);
    \u0275\u0275text(10, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " L\u1ECBch s\u1EED ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(12, StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_For_13_Template, 5, 10, "button", 67, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "td", 68);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "td", 69);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td", 70);
    \u0275\u0275text(21);
    \u0275\u0275pipe(22, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "td", 55)(24, "span", 71);
    \u0275\u0275text(25);
    \u0275\u0275pipe(26, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "td", 72);
    \u0275\u0275template(28, StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Conditional_28_Template, 3, 4, "span", 73)(29, StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Conditional_29_Template, 2, 0, "span", 74);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r13.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r13.masp, " - ", item_r13.dvt, "");
    \u0275\u0275advance(6);
    \u0275\u0275repeater(item_r13.pendingList || \u0275\u0275pureFunction0(20, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(16, 8, item_r13.initialQty, "1.0-3"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("+", \u0275\u0275pipeBind2(19, 11, item_r13.receivedQty, "1.0-3"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("-", \u0275\u0275pipeBind2(22, 14, item_r13.shippedQty, "1.0-3"), "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(26, 17, item_r13.systemQty, "1.0-3"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(item_r13.excelQty > 0 ? 28 : 29);
  }
}
function StockWarningDialogComponent_Conditional_40_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275template(1, StockWarningDialogComponent_Conditional_40_Conditional_2_Conditional_1_Template, 8, 5, "div", 50);
    \u0275\u0275elementStart(2, "div", 51)(3, "table", 52)(4, "thead")(5, "tr", 53)(6, "th", 54);
    \u0275\u0275text(7, "S\u1EA3n Ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th", 55);
    \u0275\u0275text(9, "T\u1ED3n \u0110\u1EA7u");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "th", 55);
    \u0275\u0275text(11, "Nh\u1EADp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "th", 55);
    \u0275\u0275text(13, "Xu\u1EA5t");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th", 55);
    \u0275\u0275text(15, "H\u1EC7 Th\u1ED1ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th", 56);
    \u0275\u0275text(17, "Th\u1EF1c T\u1EBF T\u1EEB Excel");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "tbody", 57);
    \u0275\u0275repeaterCreate(19, StockWarningDialogComponent_Conditional_40_Conditional_2_For_20_Template, 30, 21, "tr", 58, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.latestChotkhoInfo ? 1 : -1);
    \u0275\u0275advance(18);
    \u0275\u0275repeater(ctx_r1.filteredTab1List);
  }
}
function StockWarningDialogComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockWarningDialogComponent_Conditional_40_Conditional_0_Template, 4, 0, "div", 41)(1, StockWarningDialogComponent_Conditional_40_Conditional_1_Template, 7, 1, "div", 42)(2, StockWarningDialogComponent_Conditional_40_Conditional_2_Template, 21, 1, "div", 43);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.isLoadingNegativeStock ? 0 : ctx_r1.filteredTab1List.length === 0 ? 1 : 2);
  }
}
function StockWarningDialogComponent_Conditional_41_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 46)(2, "mat-icon", 47);
    \u0275\u0275text(3, "check_circle_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 48);
    \u0275\u0275text(5, "Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o b\u1ECB tr\u1EC5 ch\u1EE9ng t\u1EEB ho\u1EB7c \u0111\u1EBFm l\u1EB7p!");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 78);
    \u0275\u0275text(1, "TR\u1EC4");
    \u0275\u0275elementEnd();
  }
}
function StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 10);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_For_17_Template_button_click_0_listener() {
      const order_r19 = \u0275\u0275restoreView(_r18).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.goToDetail(order_r19));
    });
    \u0275\u0275elementStart(1, "mat-icon", 75);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const order_r19 = ctx.$implicit;
    \u0275\u0275classMap("flex items-center gap-0.5 px-1.5 py-0.5 rounded border text-[9px] font-black cursor-pointer transition-all shadow-sm " + (order_r19.type === "dathang" ? "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100" : "bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100"));
    \u0275\u0275advance();
    \u0275\u0275classMap(order_r19.type === "dathang" ? "text-blue-500" : "text-orange-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", order_r19.type === "dathang" ? "shopping_cart" : "local_shipping", " ");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", order_r19.code, " (", \u0275\u0275pipeBind2(4, 7, order_r19.soluong, "1.0-2"), " kg) ");
  }
}
function StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 58)(1, "td", 61)(2, "div", 3)(3, "div", 77)(4, "span", 62);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_Conditional_6_Template, 2, 0, "span", 78);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 63);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 79);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 64)(12, "button", 65);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_Template_button_click_12_listener() {
      const item_r17 = \u0275\u0275restoreView(_r16).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openTimeline(item_r17));
    });
    \u0275\u0275elementStart(13, "mat-icon", 66);
    \u0275\u0275text(14, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " L\u1ECBch s\u1EED ");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(16, StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_For_17_Template, 5, 10, "button", 67, _forTrack0);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(18, "td", 68);
    \u0275\u0275text(19);
    \u0275\u0275pipe(20, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "td", 72)(22, "span", 73);
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "td", 55)(26, "span", 80);
    \u0275\u0275text(27);
    \u0275\u0275pipe(28, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r17 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r17.title);
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r17.isLate ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r17.masp, " - ", item_r17.dvt, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \u26A0\uFE0F ", item_r17.lyDoCanhBao, " ");
    \u0275\u0275advance(6);
    \u0275\u0275repeater(item_r17.pendingList || \u0275\u0275pureFunction0(24, _c0));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(20, 15, item_r17.sltonCu, "1.0-3"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(24, 18, item_r17.sltonMoi, "1.0-3"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("text-green-600", item_r17.loaiDieuChinh === "tang")("text-rose-600", item_r17.loaiDieuChinh === "giam")("text-slate-400", item_r17.loaiDieuChinh === "khong_doi");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", item_r17.loaiDieuChinh === "tang" ? "+" : item_r17.loaiDieuChinh === "giam" ? "-" : "", "", \u0275\u0275pipeBind2(28, 21, item_r17.chenhLech, "1.0-3"), " ");
  }
}
function StockWarningDialogComponent_Conditional_41_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 51)(2, "table", 52)(3, "thead")(4, "tr", 53)(5, "th", 54);
    \u0275\u0275text(6, "S\u1EA3n Ph\u1EA9m & C\u1EA3nh B\xE1o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 55);
    \u0275\u0275text(8, "T\u1ED3n H\u1EC7 Th\u1ED1ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 56);
    \u0275\u0275text(10, "Th\u1EF1c T\u1EBF T\u1EEB Excel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 55);
    \u0275\u0275text(12, "Ch\xEAnh L\u1EC7ch");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody", 57);
    \u0275\u0275repeaterCreate(14, StockWarningDialogComponent_Conditional_41_Conditional_1_For_15_Template, 29, 25, "tr", 58, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r1.filteredTab2List);
  }
}
function StockWarningDialogComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockWarningDialogComponent_Conditional_41_Conditional_0_Template, 6, 0, "div", 76)(1, StockWarningDialogComponent_Conditional_41_Conditional_1_Template, 16, 0, "div", 43);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.filteredTab2List.length === 0 ? 0 : 1);
  }
}
function StockWarningDialogComponent_Conditional_42_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 46)(2, "mat-icon", 47);
    \u0275\u0275text(3, "check_circle_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 48);
    \u0275\u0275text(5, "Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o b\u1ECB c\u1EA3nh b\xE1o sai l\u1EC7ch l\u1EDBn!");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_42_Conditional_1_For_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 58)(1, "td", 61)(2, "div", 3)(3, "div", 77)(4, "span", 62);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 81);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "span", 63);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 82);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 64)(13, "button", 65);
    \u0275\u0275listener("click", function StockWarningDialogComponent_Conditional_42_Conditional_1_For_15_Template_button_click_13_listener() {
      const item_r21 = \u0275\u0275restoreView(_r20).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.openTimeline(item_r21));
    });
    \u0275\u0275elementStart(14, "mat-icon", 66);
    \u0275\u0275text(15, "history");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " L\u1ECBch s\u1EED ");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(17, "td", 68);
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td", 72)(21, "span", 73);
    \u0275\u0275text(22);
    \u0275\u0275pipe(23, "number");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "td", 55)(25, "span", 80);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "number");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r21 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(item_r21.title);
    \u0275\u0275advance();
    \u0275\u0275classProp("bg-rose-50", item_r21.mucDoNghiemTrong === "cao")("text-rose-700", item_r21.mucDoNghiemTrong === "cao")("bg-amber-50", item_r21.mucDoNghiemTrong === "trung_binh")("text-amber-700", item_r21.mucDoNghiemTrong === "trung_binh");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r21.mucDoNghiemTrong === "cao" ? "\u{1F534} CAO" : "\u{1F7E1} TB", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r21.masp, " - ", item_r21.dvt, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \u26A0\uFE0F ", item_r21.lyDoCanhBao, " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(19, 23, item_r21.sltonCu, "1.0-3"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(23, 26, item_r21.sltonMoi, "1.0-3"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275classProp("text-green-600", item_r21.loaiDieuChinh === "tang")("text-rose-600", item_r21.loaiDieuChinh === "giam")("text-slate-400", item_r21.loaiDieuChinh === "khong_doi");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", item_r21.loaiDieuChinh === "tang" ? "+" : item_r21.loaiDieuChinh === "giam" ? "-" : "", "", \u0275\u0275pipeBind2(27, 29, item_r21.chenhLech, "1.0-3"), " ");
  }
}
function StockWarningDialogComponent_Conditional_42_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 51)(2, "table", 52)(3, "thead")(4, "tr", 53)(5, "th", 54);
    \u0275\u0275text(6, "S\u1EA3n Ph\u1EA9m & C\u1EA3nh B\xE1o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 55);
    \u0275\u0275text(8, "T\u1ED3n H\u1EC7 Th\u1ED1ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 56);
    \u0275\u0275text(10, "Th\u1EF1c T\u1EBF T\u1EEB Excel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 55);
    \u0275\u0275text(12, "Ch\xEAnh L\u1EC7ch");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody", 57);
    \u0275\u0275repeaterCreate(14, StockWarningDialogComponent_Conditional_42_Conditional_1_For_15_Template, 28, 32, "tr", 58, _forTrack1);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r1.filteredTab3List);
  }
}
function StockWarningDialogComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockWarningDialogComponent_Conditional_42_Conditional_0_Template, 6, 0, "div", 76)(1, StockWarningDialogComponent_Conditional_42_Conditional_1_Template, 16, 0, "div", 43);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.filteredTab3List.length === 0 ? 0 : 1);
  }
}
function StockWarningDialogComponent_Conditional_43_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 46)(2, "mat-icon", 47);
    \u0275\u0275text(3, "check_circle_outline");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 48);
    \u0275\u0275text(5, "Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o b\u1ECB b\u1ECF s\xF3t trong file Excel!");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_43_Conditional_1_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 58)(1, "td", 61)(2, "div", 3)(3, "span", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 63);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td", 68);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 84);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 85);
    \u0275\u0275text(14, "0.000 ");
    \u0275\u0275elementStart(15, "span", 86);
    \u0275\u0275text(16, "(T\u1EF1 \u0111\u1ED9ng reset)");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r22 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r22.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r22.masp, " - ", item_r22.dvt, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 5, item_r22.sltontt, "1.0-3"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 8, item_r22.slton, "1.0-3"));
  }
}
function StockWarningDialogComponent_Conditional_43_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 51)(2, "table", 52)(3, "thead")(4, "tr", 53)(5, "th", 54);
    \u0275\u0275text(6, "S\u1EA3n Ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 55);
    \u0275\u0275text(8, "T\u1ED3n \u0110\u1EA7u Baseline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 55);
    \u0275\u0275text(10, "T\u1ED3n H\u1EC7 Th\u1ED1ng Hi\u1EC7n T\u1EA1i");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 83);
    \u0275\u0275text(12, "T\u1ED3n Ch\u1ED1t M\u1EDBi D\u1EF1 Ki\u1EBFn");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody", 57);
    \u0275\u0275repeaterCreate(14, StockWarningDialogComponent_Conditional_43_Conditional_1_For_15_Template, 17, 11, "tr", 58, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r1.filteredTab4List);
  }
}
function StockWarningDialogComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockWarningDialogComponent_Conditional_43_Conditional_0_Template, 6, 0, "div", 76)(1, StockWarningDialogComponent_Conditional_43_Conditional_1_Template, 16, 0, "div", 43);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.filteredTab4List.length === 0 ? 0 : 1);
  }
}
function StockWarningDialogComponent_Conditional_44_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 76)(1, "div", 46)(2, "mat-icon", 47);
    \u0275\u0275text(3, "search_off");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 48);
    \u0275\u0275text(5, "Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o kh\u1EDBp s\u1ED1 li\u1EC7u ho\xE0n to\xE0n!");
    \u0275\u0275elementEnd()();
  }
}
function StockWarningDialogComponent_Conditional_44_Conditional_1_For_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 58)(1, "td", 61)(2, "div", 3)(3, "span", 62);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 63);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td", 68);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 88);
    \u0275\u0275text(11);
    \u0275\u0275pipe(12, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td", 89);
    \u0275\u0275text(14, "0.000");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r23 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(item_r23.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", item_r23.masp, " - ", item_r23.dvt, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(9, 5, item_r23.systemQty, "1.0-3"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 8, item_r23.excelQty, "1.0-3"));
  }
}
function StockWarningDialogComponent_Conditional_44_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43)(1, "div", 51)(2, "table", 52)(3, "thead")(4, "tr", 53)(5, "th", 54);
    \u0275\u0275text(6, "S\u1EA3n Ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 55);
    \u0275\u0275text(8, "T\u1ED3n H\u1EC7 Th\u1ED1ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "th", 87);
    \u0275\u0275text(10, "T\u1ED3n Ki\u1EC3m K\xEA Excel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "th", 55);
    \u0275\u0275text(12, "Ch\xEAnh L\u1EC7ch");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "tbody", 57);
    \u0275\u0275repeaterCreate(14, StockWarningDialogComponent_Conditional_44_Conditional_1_For_15_Template, 15, 11, "tr", 58, _forTrack0);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r1.filteredTab5List);
  }
}
function StockWarningDialogComponent_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, StockWarningDialogComponent_Conditional_44_Conditional_0_Template, 6, 0, "div", 76)(1, StockWarningDialogComponent_Conditional_44_Conditional_1_Template, 16, 0, "div", 43);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.filteredTab5List.length === 0 ? 0 : 1);
  }
}
var StockWarningDialogComponent = class _StockWarningDialogComponent {
  dialogRef;
  data;
  hasCriticalWarnings;
  searchTerm = "";
  tab1SearchTerm = "";
  tab4SearchTerm = "";
  tab5SearchTerm = "";
  selectedFilter = "all";
  // Tab properties
  activeTab = 1;
  isLoadingNegativeStock = false;
  negativeStockList = [];
  latestChotkhoInfo = null;
  // New Tab lists
  allSystemProducts = [];
  lateAndDoubleCountingList = [];
  // Tab 2
  largeDiscrepancyList = [];
  // Tab 3
  missingStockList = [];
  // Tab 4
  matchedStockList = [];
  // Tab 5
  chotkhoService = inject(ChotkhoService);
  dialog = inject(MatDialog);
  get filteredList() {
    let list = this.data.danhSachCanhBao || [];
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter((item) => item.masp.toLowerCase().includes(term) || item.title.toLowerCase().includes(term));
    }
    return list;
  }
  get filteredTab1List() {
    let list = this.negativeStockList || [];
    if (this.tab1SearchTerm.trim()) {
      const term = this.tab1SearchTerm.toLowerCase().trim();
      list = list.filter((item) => item.masp.toLowerCase().includes(term) || item.title.toLowerCase().includes(term));
    }
    return list;
  }
  get filteredTab2List() {
    let list = this.lateAndDoubleCountingList || [];
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter((item) => item.masp.toLowerCase().includes(term) || item.title.toLowerCase().includes(term));
    }
    return list;
  }
  get filteredTab3List() {
    let list = this.largeDiscrepancyList || [];
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      list = list.filter((item) => item.masp.toLowerCase().includes(term) || item.title.toLowerCase().includes(term));
    }
    return list;
  }
  get filteredTab4List() {
    let list = this.missingStockList || [];
    if (this.tab4SearchTerm.trim()) {
      const term = this.tab4SearchTerm.toLowerCase().trim();
      list = list.filter((item) => item.masp.toLowerCase().includes(term) || item.title.toLowerCase().includes(term));
    }
    return list;
  }
  get filteredTab5List() {
    let list = this.matchedStockList || [];
    if (this.tab5SearchTerm.trim()) {
      const term = this.tab5SearchTerm.toLowerCase().trim();
      list = list.filter((item) => item.masp.toLowerCase().includes(term) || item.title.toLowerCase().includes(term));
    }
    return list;
  }
  constructor(dialogRef, data) {
    this.dialogRef = dialogRef;
    this.data = data;
    this.hasCriticalWarnings = data.danhSachCanhBao.some((w) => w.mucDoNghiemTrong === "cao");
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.isLoadingNegativeStock = true;
      try {
        yield Promise.all([
          this.loadNegativeStockReport(),
          this.loadAllSystemProducts()
        ]);
        this.categorizeLists();
      } catch (err) {
        console.error("Error on init stock warning dialog:", err);
      } finally {
        this.isLoadingNegativeStock = false;
      }
    });
  }
  loadNegativeStockReport() {
    return __async(this, null, function* () {
      try {
        const response = yield this.chotkhoService.getNegativeStockReport();
        if (response && response.products) {
          this.latestChotkhoInfo = response.latestChotkho;
          const excelQtyMap = /* @__PURE__ */ new Map();
          if (this.data.danhSachExcel && this.data.danhSachExcel.length > 0) {
            this.data.danhSachExcel.forEach((item) => {
              excelQtyMap.set(item.sanphamId, Number(item.soluong || 0));
            });
          }
          this.negativeStockList = response.products.map((p) => {
            const excelQty = excelQtyMap.has(p.id) ? excelQtyMap.get(p.id) : 0;
            return __spreadProps(__spreadValues({}, p), { excelQty });
          });
        }
      } catch (error) {
        console.error("Error loading negative stock report:", error);
      }
    });
  }
  loadAllSystemProducts() {
    return __async(this, null, function* () {
      try {
        const response = yield this.chotkhoService.getAllProducts();
        this.allSystemProducts = response || [];
      } catch (error) {
        console.error("Error loading all system products:", error);
      }
    });
  }
  categorizeLists() {
    const warningList = this.data.danhSachCanhBao || [];
    const rawLate = warningList.filter((item) => item.isLate || item.lyDoCanhBao.includes("\u0110\u1EBEM L\u1EB6P") || item.lyDoCanhBao.includes("l\u1EB7p") || item.lyDoCanhBao.includes("trung chuy\u1EC3n"));
    this.lateAndDoubleCountingList = rawLate.map((item) => {
      const p = this.allSystemProducts.find((sp) => sp.masp === item.masp);
      return __spreadProps(__spreadValues({}, item), { dvt: p?.dvt || "Kg", id: p?.id || "" });
    });
    const rawLarge = warningList.filter((item) => !rawLate.some((late) => late.masp === item.masp));
    this.largeDiscrepancyList = rawLarge.map((item) => {
      const p = this.allSystemProducts.find((sp) => sp.masp === item.masp);
      return __spreadProps(__spreadValues({}, item), { dvt: p?.dvt || "Kg", id: p?.id || "" });
    });
    const excelSpIds = new Set(this.data.danhSachExcel?.map((item) => item.sanphamId) || []);
    this.missingStockList = this.allSystemProducts.filter((p) => {
      const hasStock = Number(p.tonkho?.slton) > 0 || Number(p.tonkho?.sltinhthucte) > 0;
      return hasStock && !excelSpIds.has(p.id);
    }).map((p) => ({
      id: p.id,
      masp: p.masp,
      title: p.title,
      dvt: p.dvt,
      slton: Number(p.tonkho?.slton) || 0,
      sltontt: Number(p.tonkho?.sltinhthucte) || 0
    }));
    const warningMaspSet = new Set(warningList.map((w) => w.masp));
    this.matchedStockList = (this.data.danhSachExcel || []).map((item) => {
      const p = this.allSystemProducts.find((sp) => sp.id === item.sanphamId);
      return p ? {
        id: p.id,
        masp: p.masp,
        title: p.title,
        dvt: p.dvt,
        excelQty: item.soluong,
        systemQty: Number(p.tonkho?.slton) || 0
      } : null;
    }).filter((p) => p !== null && !warningMaspSet.has(p.masp));
  }
  onConfirm() {
    this.dialogRef.close(true);
  }
  onCancel() {
    this.dialogRef.close(false);
  }
  goToDetail(order) {
    const url = order.type === "dathang" ? `/admin/dathang/${order.id}` : `/admin/phieugiaohang/${order.id}`;
    if (typeof window !== "undefined") {
      window.open(url, "_blank");
    }
  }
  openTimeline(item) {
    this.dialog.open(ProductTimelineDialogComponent, {
      width: "900px",
      maxWidth: "95vw",
      maxHeight: "92vh",
      data: {
        sanphamId: item.id || item.sanphamId,
        masp: item.masp,
        title: item.title,
        dvt: item.dvt
      }
    });
  }
  static \u0275fac = function StockWarningDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StockWarningDialogComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StockWarningDialogComponent, selectors: [["app-stock-warning-dialog"]], decls: 62, vars: 33, consts: [[1, "flex", "flex-col", "h-full", "w-full", "bg-white", "rounded-xl", "shadow-2xl", "overflow-hidden", "border", "border-slate-200"], [1, "px-6", "py-4", "border-b", "border-slate-100", "bg-slate-50/50"], [1, "flex", "items-center", "justify-between"], [1, "flex", "flex-col", "gap-0.5"], [1, "text-xl", "font-bold", "tracking-tight", "text-slate-900", "flex", "items-center", "gap-2"], [1, "text-amber-500", "scale-110"], [1, "text-[12px]", "text-slate-500", "font-medium", "italic"], [1, "p-1.5", "hover:bg-slate-200/50", "rounded-full", "transition-colors", "font-bold", "text-slate-500", 3, "click"], [1, "text-slate-400", "scale-90"], [1, "flex", "border-b", "border-slate-200", "mt-4", "overflow-x-auto", "no-scrollbar", "shrink-0"], [3, "click"], [2, "font-size", "16px", "width", "16px", "height", "16px"], [1, "flex", "flex-col", "gap-3", "mt-4"], [1, "flex-1", "overflow-y-auto", "px-6", "py-4", "custom-scrollbar", "bg-slate-50/30", "shadow-inner"], [1, "px-6", "py-4", "border-t", "border-slate-100", "bg-white", "flex", "flex-col", "sm:flex-row", "justify-between", "items-center", "gap-4", "shadow-[0_-5px_15px_rgba(0,0,0,0.02)]"], [1, "flex", "items-center", "gap-4", "text-[11px]", "text-center", "sm:text-left"], [1, "font-medium", "text-slate-500", "leading-relaxed"], [1, "font-black", "text-green-600"], [1, "font-black", "text-rose-600"], [1, "flex", "w-full", "sm:w-auto", "gap-2.5"], [1, "flex-1", "sm:flex-none", "px-4", "py-2", "text-xs", "font-bold", "text-slate-500", "hover:text-slate-800", "hover:bg-slate-100", "rounded-lg", "transition-all", "border", "border-slate-200", 3, "click"], [1, "flex-1", "sm:flex-none", "px-6", "py-2", "text-xs", "font-black", "text-white", "rounded-lg", "shadow-md", "transition-all", "active:scale-95", "flex", "items-center", "justify-center", "gap-2", 3, "click"], [1, "flex", "items-start", "gap-2.5", "p-3", "rounded-lg", "border", "bg-rose-50", "border-rose-100", "text-rose-800", "text-[11px]", "font-medium", "leading-relaxed"], [1, "text-rose-500", "scale-90", "shrink-0", 2, "width", "16px", "height", "16px", "font-size", "16px"], [1, "font-black"], [1, "relative", "w-full", "overflow-hidden"], [1, "absolute", "left-3", "top-1/2", "-translate-y-1/2", "text-slate-400", "scale-75", 2, "width", "18px", "height", "18px", "font-size", "18px"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm theo m\xE3 h\xE0ng, t\xEAn s\u1EA3n ph\u1EA9m b\u1ECB \xE2m...", 1, "w-full", "pl-10", "pr-4", "py-2", "bg-white", "border", "border-slate-200", "rounded-lg", "text-xs", "font-medium", "focus:ring-2", "focus:ring-blue-500/20", "focus:border-blue-500", "transition-all", "outline-none", "shadow-sm", 3, "input", "value"], [1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-slate-400", "hover:text-slate-600", "transition-colors"], [1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-slate-400", "hover:text-slate-600", "transition-colors", 3, "click"], [2, "width", "14px", "height", "14px", "font-size", "14px"], [1, "flex", "items-start", "gap-2.5", "p-3", "rounded-lg", "border", "bg-amber-50", "border-amber-100", "text-amber-800", "text-[11px]", "font-medium", "leading-relaxed"], [1, "text-amber-500", "scale-90", "shrink-0", 2, "width", "16px", "height", "16px", "font-size", "16px"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm m\xE3 h\xE0ng, t\xEAn s\u1EA3n ph\u1EA9m c\xF3 \u0111\u01A1n treo...", 1, "w-full", "pl-10", "pr-4", "py-2", "bg-white", "border", "border-slate-200", "rounded-lg", "text-xs", "font-medium", "focus:ring-2", "focus:ring-blue-500/20", "focus:border-blue-500", "transition-all", "outline-none", "shadow-sm", 3, "input", "value"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm m\xE3 h\xE0ng, t\xEAn s\u1EA3n ph\u1EA9m l\u1EC7ch l\u1EDBn...", 1, "w-full", "pl-10", "pr-4", "py-2", "bg-white", "border", "border-slate-200", "rounded-lg", "text-xs", "font-medium", "focus:ring-2", "focus:ring-blue-500/20", "focus:border-blue-500", "transition-all", "outline-none", "shadow-sm", 3, "input", "value"], [1, "flex", "items-start", "gap-2.5", "p-3", "rounded-lg", "border", "bg-slate-100", "border-slate-200", "text-slate-800", "text-[11px]", "font-medium", "leading-relaxed"], [1, "text-slate-500", "scale-90", "shrink-0", 2, "width", "16px", "height", "16px", "font-size", "16px"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm m\xE3 s\u1EA3n ph\u1EA9m, t\xEAn s\u1EA3n ph\u1EA9m b\u1ECF s\xF3t...", 1, "w-full", "pl-10", "pr-4", "py-2", "bg-white", "border", "border-slate-200", "rounded-lg", "text-xs", "font-medium", "focus:ring-2", "focus:ring-blue-500/20", "focus:border-blue-500", "transition-all", "outline-none", "shadow-sm", 3, "input", "value"], [1, "flex", "items-start", "gap-2.5", "p-3", "rounded-lg", "border", "bg-green-50", "border-green-100", "text-green-850", "text-[11px]", "font-medium", "leading-relaxed"], [1, "text-green-500", "scale-90", "shrink-0", 2, "width", "16px", "height", "16px", "font-size", "16px"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm m\xE3 s\u1EA3n ph\u1EA9m, t\xEAn s\u1EA3n ph\u1EA9m tr\xF9ng kh\u1EDBp...", 1, "w-full", "pl-10", "pr-4", "py-2", "bg-white", "border", "border-slate-200", "rounded-lg", "text-xs", "font-medium", "focus:ring-2", "focus:ring-blue-500/20", "focus:border-blue-500", "transition-all", "outline-none", "shadow-sm", 3, "input", "value"], [1, "flex", "flex-col", "items-center", "justify-center", "py-20", "gap-3"], [1, "flex", "flex-col", "items-center", "justify-center", "py-20", "text-slate-400"], [1, "bg-white", "rounded-xl", "border", "border-slate-200", "shadow-sm", "overflow-hidden", "mb-4"], [1, "animate-spin", "rounded-full", "h-8", "w-8", "border-b-2", "border-blue-600"], [1, "text-xs", "text-slate-500", "font-bold"], [1, "bg-slate-100", "p-4", "rounded-full", "mb-4"], [1, "text-slate-400", "scale-150"], [1, "font-bold", "text-slate-600"], [1, "text-[11px]", "text-slate-400", "mt-1", "italic"], [1, "bg-amber-50/50", "px-4", "py-2.5", "border-b", "border-slate-100", "text-[11px]", "text-slate-600", "font-semibold", "italic", "flex", "items-center", "gap-1.5", "shrink-0"], [1, "overflow-x-auto"], [1, "w-full", "border-collapse", "text-left"], [1, "bg-slate-50/70", "border-b", "border-slate-100", "text-[10px]", "font-black", "uppercase", "text-slate-400", "tracking-wider"], [1, "py-3.5", "px-4"], [1, "py-3.5", "px-4", "text-center"], [1, "py-3.5", "px-4", "text-center", "bg-blue-50/30", "text-blue-700"], [1, "divide-y", "divide-slate-100", "text-xs"], [1, "hover:bg-slate-50/50", "transition-colors"], [1, "text-amber-500", "scale-90", 2, "width", "16px", "height", "16px", "font-size", "16px"], [1, "font-black", "text-slate-900"], [1, "py-3.5", "px-4", "font-bold", "text-slate-800"], [1, "text-slate-800", "text-sm", "font-semibold"], [1, "text-[10px]", "text-slate-400", "font-medium", "leading-none"], [1, "flex", "flex-wrap", "gap-1", "mt-1.5", "shrink-0"], [1, "flex", "items-center", "gap-0.5", "px-1.5", "py-0.5", "rounded", "bg-slate-100", "text-slate-600", "border", "border-slate-200/60", "hover:bg-slate-200", "hover:text-slate-850", "text-[9px]", "font-black", "cursor-pointer", "transition-all", "shadow-sm", 3, "click"], [1, "text-slate-500", "scale-90", "!m-0", 2, "font-size", "11px", "width", "11px", "height", "11px"], [3, "class"], [1, "py-3.5", "px-4", "text-center", "text-slate-500", "font-medium"], [1, "py-3.5", "px-4", "text-center", "text-green-600", "font-semibold"], [1, "py-3.5", "px-4", "text-center", "text-rose-600", "font-semibold"], [1, "px-2.5", "py-0.5", "rounded-full", "text-[11px]", "font-black", "bg-rose-50", "text-rose-600", "border", "border-rose-100", "shadow-sm"], [1, "py-3.5", "px-4", "text-center", "bg-blue-50/10", "font-black", "text-blue-700"], [1, "px-2.5", "py-0.5", "rounded-full", "bg-blue-50", "text-blue-600", "border", "border-blue-100", "shadow-sm"], [1, "text-slate-400"], [1, "!m-0", 2, "font-size", "11px", "width", "11px", "height", "11px"], [1, "flex", "flex-col", "items-center", "justify-center", "h-full", "text-slate-400", "py-20"], [1, "flex", "items-center", "gap-2"], [1, "px-1.5", "py-0.5", "rounded", "text-[8px]", "font-black", "uppercase", "bg-rose-600", "text-white", "animate-pulse"], [1, "mt-1", "text-[10px]", "px-2", "py-1", "bg-amber-50", "text-amber-850", "rounded", "border", "border-amber-100/60", "leading-tight", "font-medium", "max-w-xl"], [1, "px-2", "py-0.5", "rounded", "font-black", "text-[11px]"], [1, "px-1.5", "py-0.5", "rounded", "text-[8px]", "font-bold", "uppercase"], [1, "mt-1", "text-[10px]", "px-2", "py-1", "bg-rose-50", "text-rose-800", "rounded", "border", "border-rose-100/60", "leading-tight", "font-medium", "max-w-xl"], [1, "py-3.5", "px-4", "text-center", "bg-rose-50/30", "text-rose-700"], [1, "py-3.5", "px-4", "text-center", "text-slate-900", "font-semibold"], [1, "py-3.5", "px-4", "text-center", "bg-rose-50/10", "font-black", "text-rose-600"], [1, "text-[9px]", "font-medium", "text-rose-400"], [1, "py-3.5", "px-4", "text-center", "bg-green-50/30", "text-green-700"], [1, "py-3.5", "px-4", "text-center", "bg-green-50/10", "font-semibold", "text-green-700"], [1, "py-3.5", "px-4", "text-center", "text-slate-400"]], template: function StockWarningDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "h2", 4)(5, "mat-icon", 5);
      \u0275\u0275text(6, "auto_graph");
      \u0275\u0275elementEnd();
      \u0275\u0275text(7);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9, "\u0110\u1ED1i so\xE1t d\u1EEF li\u1EC7u nh\u1EADp t\u1EEB Excel - Ph\xE1t hi\u1EC7n c\xE1c \u0111i\u1EC3m c\u1EA7n l\u01B0u \xFD");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "button", 7);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_10_listener() {
        return ctx.onCancel();
      });
      \u0275\u0275elementStart(11, "mat-icon", 8);
      \u0275\u0275text(12, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 9)(14, "button", 10);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_14_listener() {
        return ctx.activeTab = 1;
      });
      \u0275\u0275elementStart(15, "mat-icon", 11);
      \u0275\u0275text(16, "trending_down");
      \u0275\u0275elementEnd();
      \u0275\u0275text(17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "button", 10);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_18_listener() {
        return ctx.activeTab = 2;
      });
      \u0275\u0275elementStart(19, "mat-icon", 11);
      \u0275\u0275text(20, "update");
      \u0275\u0275elementEnd();
      \u0275\u0275text(21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 10);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_22_listener() {
        return ctx.activeTab = 3;
      });
      \u0275\u0275elementStart(23, "mat-icon", 11);
      \u0275\u0275text(24, "warning");
      \u0275\u0275elementEnd();
      \u0275\u0275text(25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "button", 10);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_26_listener() {
        return ctx.activeTab = 4;
      });
      \u0275\u0275elementStart(27, "mat-icon", 11);
      \u0275\u0275text(28, "feedback");
      \u0275\u0275elementEnd();
      \u0275\u0275text(29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "button", 10);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_30_listener() {
        return ctx.activeTab = 5;
      });
      \u0275\u0275elementStart(31, "mat-icon", 11);
      \u0275\u0275text(32, "check_circle");
      \u0275\u0275elementEnd();
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(34, StockWarningDialogComponent_Conditional_34_Template, 17, 2, "div", 12)(35, StockWarningDialogComponent_Conditional_35_Template, 17, 2, "div", 12)(36, StockWarningDialogComponent_Conditional_36_Template, 17, 2, "div", 12)(37, StockWarningDialogComponent_Conditional_37_Template, 17, 2, "div", 12)(38, StockWarningDialogComponent_Conditional_38_Template, 13, 2, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "div", 13);
      \u0275\u0275template(40, StockWarningDialogComponent_Conditional_40_Template, 3, 1)(41, StockWarningDialogComponent_Conditional_41_Template, 2, 1)(42, StockWarningDialogComponent_Conditional_42_Template, 2, 1)(43, StockWarningDialogComponent_Conditional_43_Template, 2, 1)(44, StockWarningDialogComponent_Conditional_44_Template, 2, 1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "div", 14)(46, "div", 15)(47, "p", 16);
      \u0275\u0275text(48, "S\u1EBD th\u1EF1c hi\u1EC7n: ");
      \u0275\u0275elementStart(49, "span", 17);
      \u0275\u0275text(50);
      \u0275\u0275elementEnd();
      \u0275\u0275text(51, ", ");
      \u0275\u0275elementStart(52, "span", 18);
      \u0275\u0275text(53);
      \u0275\u0275elementEnd();
      \u0275\u0275text(54, " m\xE3 h\xE0ng ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "div", 19)(56, "button", 20);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_56_listener() {
        return ctx.onCancel();
      });
      \u0275\u0275text(57, " H\u1EE7y l\u1EC7nh ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "button", 21);
      \u0275\u0275listener("click", function StockWarningDialogComponent_Template_button_click_58_listener() {
        return ctx.onConfirm();
      });
      \u0275\u0275elementStart(59, "mat-icon", 11);
      \u0275\u0275text(60, "check_circle");
      \u0275\u0275elementEnd();
      \u0275\u0275text(61);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", ctx.data.title || "\u0110\u1ED1i so\xE1t t\u1ED3n kho", " ");
      \u0275\u0275advance(7);
      \u0275\u0275classMap("pb-3 px-6 text-xs font-black transition-all flex items-center gap-2 border-b-2 tracking-tight whitespace-nowrap " + (ctx.activeTab === 1 ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400 hover:text-slate-600 hover:border-slate-300"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" T\u1ED2N \xC2M H\u1EC6 TH\u1ED0NG (", ctx.negativeStockList.length, ") ");
      \u0275\u0275advance();
      \u0275\u0275classMap("pb-3 px-6 text-xs font-black transition-all flex items-center gap-2 border-b-2 tracking-tight whitespace-nowrap " + (ctx.activeTab === 2 ? "border-amber-500 text-amber-600" : "border-transparent text-slate-400 hover:text-slate-600 hover:border-slate-300"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" TR\u1EC4 CH\u1EE8NG T\u1EEA & \u0110\u1EBEM L\u1EB6P (", ctx.lateAndDoubleCountingList.length, ") ");
      \u0275\u0275advance();
      \u0275\u0275classMap("pb-3 px-6 text-xs font-black transition-all flex items-center gap-2 border-b-2 tracking-tight whitespace-nowrap " + (ctx.activeTab === 3 ? "border-rose-500 text-rose-600" : "border-transparent text-slate-400 hover:text-slate-600 hover:border-slate-300"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" SAI L\u1EC6CH L\u1EDAN (", ctx.largeDiscrepancyList.length, ") ");
      \u0275\u0275advance();
      \u0275\u0275classMap("pb-3 px-6 text-xs font-black transition-all flex items-center gap-2 border-b-2 tracking-tight whitespace-nowrap " + (ctx.activeTab === 4 ? "border-slate-600 text-slate-700" : "border-transparent text-slate-400 hover:text-slate-600 hover:border-slate-300"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" S\u1EA2N PH\u1EA8M B\u1ECE S\xD3T (", ctx.missingStockList.length, ") ");
      \u0275\u0275advance();
      \u0275\u0275classMap("pb-3 px-6 text-xs font-black transition-all flex items-center gap-2 border-b-2 tracking-tight whitespace-nowrap " + (ctx.activeTab === 5 ? "border-green-600 text-green-600" : "border-transparent text-slate-400 hover:text-slate-600 hover:border-slate-300"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" KH\u1EDAP S\u1ED0 LI\u1EC6U (", ctx.matchedStockList.length, ") ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 1 ? 34 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 2 ? 35 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 3 ? 36 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 4 ? 37 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 5 ? 38 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.activeTab === 1 ? 40 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 2 ? 41 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 3 ? 42 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 4 ? 43 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.activeTab === 5 ? 44 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("Nh\u1EADp +", ctx.data.danhSachNhap.length, "");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Xu\u1EA5t -", ctx.data.danhSachXuat.length, "");
      \u0275\u0275advance(5);
      \u0275\u0275classProp("bg-slate-900", !ctx.hasCriticalWarnings)("bg-rose-600", ctx.hasCriticalWarnings);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", ctx.hasCriticalWarnings ? "V\u1EABn x\xE1c nh\u1EADn" : "X\xE1c nh\u1EADn", " ");
    }
  }, dependencies: [CommonModule, DecimalPipe, DatePipe, MatButtonModule, MatIconModule, MatIcon, MatTooltipModule], styles: ["\n\n.custom-scrollbar[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 5px;\n}\n.custom-scrollbar[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.custom-scrollbar[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #e2e8f0;\n  border-radius: 10px;\n}\n.custom-scrollbar[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #cbd5e1;\n}\n/*# sourceMappingURL=stock-warning-dialog.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StockWarningDialogComponent, { className: "StockWarningDialogComponent", filePath: "src/app/admin/dathang/nhucaudathang/stock-warning-dialog.component.ts", lineNumber: 593 });
})();

export {
  StockWarningDialogComponent
};
//# sourceMappingURL=chunk-RHSGCFL5.mjs.map
