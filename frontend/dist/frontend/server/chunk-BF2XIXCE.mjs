import './polyfills.server.mjs';
import {
  ChotkhoService
} from "./chunk-FND3IKL4.mjs";
import {
  MatProgressBar,
  MatProgressBarModule
} from "./chunk-K3I5UUJH.mjs";
import {
  Debounce,
  memoize
} from "./chunk-2FMT7VQU.mjs";
import {
  SearchfilterComponent
} from "./chunk-L7SSJQ22.mjs";
import {
  MatPaginator,
  MatPaginatorModule
} from "./chunk-ODATNI3K.mjs";
import {
  MatSort,
  MatSortHeader,
  MatSortModule
} from "./chunk-EB4UUH73.mjs";
import {
  MatCheckboxModule
} from "./chunk-NLITAXID.mjs";
import {
  MatDrawer,
  MatDrawerContainer,
  MatSidenavModule
} from "./chunk-DX7YIIY5.mjs";
import {
  MatMenu,
  MatMenuItem,
  MatMenuModule,
  MatMenuTrigger
} from "./chunk-IQORQLD3.mjs";
import {
  MatSlideToggle,
  MatSlideToggleModule
} from "./chunk-KAQTAO6I.mjs";
import {
  Router,
  RouterOutlet
} from "./chunk-TLYIA537.mjs";
import {
  MatChip,
  MatChipsModule
} from "./chunk-PNVQZUNP.mjs";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
  MatTableModule
} from "./chunk-3VZFOMYA.mjs";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef
} from "./chunk-5PWX7G23.mjs";
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-KJH76OSC.mjs";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-EA3NIRSG.mjs";
import {
  MatInput,
  MatInputModule
} from "./chunk-2XHY2CNR.mjs";
import {
  MatTooltip,
  MatTooltipModule
} from "./chunk-4QEJTP76.mjs";
import {
  MatFormField,
  MatFormFieldModule,
  MatLabel,
  MatPrefix
} from "./chunk-NVNTLJRH.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  RadioControlValueAccessor
} from "./chunk-U25A76WN.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-VOLHFDBH.mjs";
import {
  MatSnackBar
} from "./chunk-AF3EHXCM.mjs";
import {
  MatButton,
  MatButtonModule,
  MatIconButton
} from "./chunk-K6ADGRHN.mjs";
import {
  BreakpointObserver,
  Breakpoints,
  MatOption
} from "./chunk-VMLPK7VD.mjs";
import {
  CommonModule,
  DatePipe,
  NgClass,
  NgForOf,
  NgIf
} from "./chunk-UP6A7POK.mjs";
import {
  ChangeDetectorRef,
  effect,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-I6KZCWLZ.mjs";
import {
  __decorate
} from "./chunk-QS2IQGEQ.mjs";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-FMEBT56H.mjs";

// src/app/admin/chotkho/chotkho-rules-dialog/chotkho-rules-dialog.component.ts
function ChotkhoRulesDialogComponent_div_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275element(1, "mat-spinner", 22);
    \u0275\u0275elementStart(2, "span", 23);
    \u0275\u0275text(3, "\u0110ang t\u1EA3i danh m\u1EE5c s\u1EA3n ph\u1EA9m t\u1EEB h\u1EC7 th\u1ED1ng...");
    \u0275\u0275elementEnd()();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 79);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 80);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_span_17_Template_button_click_2_listener() {
      const idx_r4 = \u0275\u0275restoreView(_r3).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeKeyword(idx_r4));
    });
    \u0275\u0275text(3, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const kw_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", kw_r5, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 81);
    \u0275\u0275text(1, " Ch\u01B0a c\xF3 t\u1EEB kh\xF3a n\xE0o ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 82);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 83);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_span_34_Template_button_click_2_listener() {
      const idx_r7 = \u0275\u0275restoreView(_r6).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeExcludeKeyword(idx_r7));
    });
    \u0275\u0275text(3, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ex_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ex_r8, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 84);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 85);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_span_52_Template_button_click_2_listener() {
      const idx_r10 = \u0275\u0275restoreView(_r9).index;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.removeProductCode(idx_r10));
    });
    \u0275\u0275text(3, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const code_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", code_r11, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 81);
    \u0275\u0275text(1, " Kh\xF4ng c\xF3 m\xE3 c\u1ED1 \u0111\u1ECBnh ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 86);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.config.autoCarry.excludeProductCodes.length, " m\xE3 ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_div_65_span_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 90);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_div_65_span_1_Template_button_click_2_listener($event) {
      const idx_r13 = \u0275\u0275restoreView(_r12).index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeExplicitExcludeCode(idx_r13, $event));
    });
    \u0275\u0275text(3, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const exCode_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", exCode_r14, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_div_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 87);
    \u0275\u0275template(1, ChotkhoRulesDialogComponent_div_36_div_1_div_65_span_1_Template, 4, 1, "span", 88);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.config.autoCarry.excludeProductCodes);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_span_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 81);
    \u0275\u0275text(1, " Ch\u01B0a c\xF3 m\xE3 lo\u1EA1i tr\u1EEB \u0111\xEDch danh n\xE0o ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_tr_95_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 91)(1, "td", 92);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 93);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 94);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 95);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 96)(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 97)(13, "button", 98);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_tr_95_Template_button_click_13_listener($event) {
      const item_r16 = \u0275\u0275restoreView(_r15).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.excludeProduct(item_r16.product.masp, $event));
    });
    \u0275\u0275elementStart(14, "mat-icon", 99);
    \u0275\u0275text(15, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16, " Lo\u1EA1i tr\u1EEB ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r16 = ctx.$implicit;
    const idx_r17 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(idx_r17 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r16.product.masp);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r16.product.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r16.product.dvt || "-");
    \u0275\u0275advance(2);
    \u0275\u0275classMap("inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-medium " + (item_r16.type === "manual_code" ? "bg-purple-50 text-purple-700 border border-purple-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r16.reason, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_tr_96_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 100);
    \u0275\u0275text(2, " Kh\xF4ng t\xECm th\u1EA5y s\u1EA3n ph\u1EA9m n\xE0o kh\u1EDBp v\u1EDBi quy t\u1EAFc hi\u1EC7n t\u1EA1i ");
    \u0275\u0275elementEnd()();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_div_97_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 101)(1, "div", 102)(2, "mat-icon", 103);
    \u0275\u0275text(3, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "C\xF3 ");
    \u0275\u0275elementStart(6, "b");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275text(8, " s\u1EA3n ph\u1EA9m ch\u1EE9a t\u1EEB kh\xF3a nh\u01B0ng \u0111\xE3 \u0111\u01B0\u1EE3c lo\u1EA1i tr\u1EEB (b\u1EAFp c\u1EA3i, b\u1EAFp chu\u1ED1i...).");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 104);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_div_97_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.showExcludedList = !ctx_r1.showExcludedList);
    });
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.excludedAutoCarryCount);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.showExcludedList ? "\u1EA8n chi ti\u1EBFt" : "Xem danh s\xE1ch", " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_div_98_span_4_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 112);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_div_98_span_4_button_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r19);
      const p_r20 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.undoExcludeProduct(p_r20.masp));
    });
    \u0275\u0275text(1, "\u2715");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_div_98_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 109)(1, "b", 110);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275template(4, ChotkhoRulesDialogComponent_div_36_div_1_div_98_span_4_button_4_Template, 2, 0, "button", 111);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r20 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r20.masp);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(": ", p_r20.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isExplicitlyExcluded(p_r20.masp));
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_div_98_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 105)(1, "div", 106);
    \u0275\u0275text(2, "C\xE1c s\u1EA3n ph\u1EA9m \u0111ang b\u1ECB lo\u1EA1i tr\u1EEB kh\u1ECFi Auto-Carry:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 107);
    \u0275\u0275template(4, ChotkhoRulesDialogComponent_div_36_div_1_div_98_span_4_Template, 5, 3, "span", 108);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.excludedAutoCarryProducts)("ngForTrackBy", ctx_r1.trackByMasp);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "div", 17)(3, "span", 28);
    \u0275\u0275text(4, "Quy t\u1EAFc T\u1EF1 \u0111\u1ED9ng gi\u1EEF t\u1ED3n (Auto-Carry)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275text(6, "- Gi\u1EEF nguy\xEAn s\u1ED1 t\u1ED3n h\u1EC7 th\u1ED1ng \u0111\u1ED1i v\u1EDBi s\u1EA3n ph\u1EA9m v\u1EAFng m\u1EB7t trong file Excel ki\u1EC3m kho");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-slide-toggle", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_mat_slide_toggle_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.autoCarry.enabled, $event) || (ctx_r1.config.autoCarry.enabled = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_mat_slide_toggle_ngModelChange_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshAll());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 31)(9, "div", 32)(10, "div", 33)(11, "div", 34)(12, "label", 35);
    \u0275\u0275text(13, " T\u1EEB kh\xF3a t\xEAn s\u1EA3n ph\u1EA9m gi\u1EEF t\u1ED3n: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span", 36);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "div", 37);
    \u0275\u0275template(17, ChotkhoRulesDialogComponent_div_36_div_1_span_17_Template, 4, 1, "span", 38)(18, ChotkhoRulesDialogComponent_div_36_div_1_span_18_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 40)(20, "input", 41);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newKeyword, $event) || (ctx_r1.newKeyword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_keydown_enter_20_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addKeyword());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 42);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addKeyword());
    });
    \u0275\u0275elementStart(22, "mat-icon", 43);
    \u0275\u0275text(23, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, " Th\xEAm ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 33)(26, "div", 44)(27, "label", 35);
    \u0275\u0275text(28, " T\u1EEB kh\xF3a lo\u1EA1i tr\u1EEB (Exclusions): ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 45);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "p", 46);
    \u0275\u0275text(32, "V\xED d\u1EE5: b\u1EAFp c\u1EA3i, b\u1EAFp chu\u1ED1i, b\u1EAFp b\xF2... \u0111\u1EC3 kh\xF4ng nh\u1EA7m v\u1EDBi b\u1EAFp/ng\xF4.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "div", 37);
    \u0275\u0275template(34, ChotkhoRulesDialogComponent_div_36_div_1_span_34_Template, 4, 1, "span", 47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "div", 40)(36, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newExcludeKeyword, $event) || (ctx_r1.newExcludeKeyword = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_keydown_enter_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addExcludeKeyword());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "button", 49);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addExcludeKeyword());
    });
    \u0275\u0275elementStart(38, "mat-icon", 43);
    \u0275\u0275text(39, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(40, " Th\xEAm ");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 33)(42, "div", 44)(43, "label", 35);
    \u0275\u0275text(44, " M\xE3 s\u1EA3n ph\u1EA9m c\u1ED1 \u0111\u1ECBnh gi\u1EEF t\u1ED3n: ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "div", 50)(46, "input", 51);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_ngModelChange_46_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newProductCode, $event) || (ctx_r1.newProductCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_keydown_enter_46_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addProductCode());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "button", 52);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_Template_button_click_47_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addProductCode());
    });
    \u0275\u0275elementStart(48, "mat-icon", 43);
    \u0275\u0275text(49, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(50, " Th\xEAm ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 37);
    \u0275\u0275template(52, ChotkhoRulesDialogComponent_div_36_div_1_span_52_Template, 4, 1, "span", 53)(53, ChotkhoRulesDialogComponent_div_36_div_1_span_53_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 54)(55, "div", 55)(56, "label", 56);
    \u0275\u0275text(57, " M\xE3 s\u1EA3n ph\u1EA9m b\u1ECB lo\u1EA1i tr\u1EEB \u0111\xEDch danh: ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(58, ChotkhoRulesDialogComponent_div_36_div_1_span_58_Template, 2, 1, "span", 57);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(59, "div", 40)(60, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_ngModelChange_60_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.newExcludeProductCode, $event) || (ctx_r1.newExcludeProductCode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keydown.enter", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_keydown_enter_60_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addExplicitExcludeProductCode());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "button", 59);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_1_Template_button_click_61_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.addExplicitExcludeProductCode());
    });
    \u0275\u0275elementStart(62, "mat-icon", 43);
    \u0275\u0275text(63, "block");
    \u0275\u0275elementEnd();
    \u0275\u0275text(64, " Lo\u1EA1i tr\u1EEB ");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(65, ChotkhoRulesDialogComponent_div_36_div_1_div_65_Template, 2, 1, "div", 60)(66, ChotkhoRulesDialogComponent_div_36_div_1_span_66_Template, 2, 0, "span", 39);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(67, "div", 61)(68, "div", 62)(69, "div", 17)(70, "span", 5);
    \u0275\u0275text(71, "S\u1EA3n ph\u1EA9m \xE1p d\u1EE5ng th\u1EF1c t\u1EBF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(72, "span", 63);
    \u0275\u0275text(73);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(74, "div", 64)(75, "input", 65);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_ngModelChange_75_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.autoCarrySearch, $event) || (ctx_r1.autoCarrySearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function ChotkhoRulesDialogComponent_div_36_div_1_Template_input_input_75_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshAutoCarry());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(76, "mat-icon", 66);
    \u0275\u0275text(77, "search");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(78, "div", 67)(79, "table", 68)(80, "thead", 69)(81, "tr")(82, "th", 70);
    \u0275\u0275text(83, "STT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(84, "th", 71);
    \u0275\u0275text(85, "M\xE3 SP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "th", 72);
    \u0275\u0275text(87, "T\xEAn S\u1EA3n Ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(88, "th", 73);
    \u0275\u0275text(89, "\u0110VT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "th", 72);
    \u0275\u0275text(91, "L\xFD Do \xC1p D\u1EE5ng");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(92, "th", 74);
    \u0275\u0275text(93, "Thao t\xE1c");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(94, "tbody", 75);
    \u0275\u0275template(95, ChotkhoRulesDialogComponent_div_36_div_1_tr_95_Template, 17, 7, "tr", 76)(96, ChotkhoRulesDialogComponent_div_36_div_1_tr_96_Template, 3, 0, "tr", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(97, ChotkhoRulesDialogComponent_div_36_div_1_div_97_Template, 11, 2, "div", 77)(98, ChotkhoRulesDialogComponent_div_36_div_1_div_98_Template, 5, 2, "div", 78);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.autoCarry.enabled);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1(" ", ctx_r1.config.autoCarry.keywords.length, " t\u1EEB kh\xF3a ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.config.autoCarry.keywords);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.config.autoCarry.keywords || ctx_r1.config.autoCarry.keywords.length === 0);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newKeyword);
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate1(" ", ctx_r1.config.autoCarry.excludeKeywords.length, " t\u1EEB kh\xF3a ");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r1.config.autoCarry.excludeKeywords);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newExcludeKeyword);
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newProductCode);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngForOf", ctx_r1.config.autoCarry.productCodes);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.config.autoCarry.productCodes || ctx_r1.config.autoCarry.productCodes.length === 0);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.config.autoCarry.excludeProductCodes && ctx_r1.config.autoCarry.excludeProductCodes.length > 0);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.newExcludeProductCode);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.config.autoCarry.excludeProductCodes && ctx_r1.config.autoCarry.excludeProductCodes.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.config.autoCarry.excludeProductCodes || ctx_r1.config.autoCarry.excludeProductCodes.length === 0);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.filteredAutoCarryProducts.length, " SP ");
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.autoCarrySearch);
    \u0275\u0275advance(20);
    \u0275\u0275property("ngForOf", ctx_r1.filteredAutoCarryProducts)("ngForTrackBy", ctx_r1.trackByMasp);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredAutoCarryProducts.length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.excludedAutoCarryCount > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.showExcludedList && ctx_r1.excludedAutoCarryCount > 0);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 147);
    \u0275\u0275text(1, " \u0110\xE3 kh\u1EDBp SP ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 148);
    \u0275\u0275text(1, " \u{1F3AF} ");
    \u0275\u0275elementStart(2, "b");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_7_0;
    let tmp_8_0;
    const group_r24 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_7_0 = ctx_r1.getTargetProduct(group_r24.targetMasp)) == null ? null : tmp_7_0.title);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" (\u0110VT: ", (tmp_8_0 = ctx_r1.getTargetProduct(group_r24.targetMasp)) == null ? null : tmp_8_0.dvt, ") ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 149);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const group_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u26A0\uFE0F Ch\u01B0a t\xECm th\u1EA5y m\xE3 '", group_r24.targetMasp, "' trong danh m\u1EE5c s\u1EA3n ph\u1EA9m ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_tr_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 150)(1, "td", 151);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 152);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 153);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 154);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 155);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 156)(12, "button", 157);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_tr_57_Template_button_click_12_listener() {
      const sp_r27 = \u0275\u0275restoreView(_r26).$implicit;
      const group_r24 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.excludeFromGroup(group_r24, sp_r27.masp));
    });
    \u0275\u0275text(13, " Lo\u1EA1i tr\u1EEB ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const sp_r27 = ctx.$implicit;
    const sIdx_r28 = ctx.index;
    const group_r24 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sIdx_r28 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sp_r27.masp);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sp_r27.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(sp_r27.dvt || "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" \u2794 D\u1ED3n v\u1EC1 ", group_r24.targetMasp, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_tr_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 158);
    \u0275\u0275text(2, " Ch\u01B0a t\xECm th\u1EA5y s\u1EA3n ph\u1EA9m ngu\u1ED3n n\xE0o kh\u1EDBp v\u1EDBi t\u1EEB kh\xF3a ");
    \u0275\u0275elementEnd()();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_div_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 159)(1, "span", 160);
    \u0275\u0275text(2, " \u{1F6E1}\uFE0F ");
    \u0275\u0275elementStart(3, "b");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " s\u1EA3n ph\u1EA9m \u0111\u01B0\u1EE3c gi\u1EEF \u0111\u1ED9c l\u1EADp (kh\xF4ng b\u1ECB gom): ");
    \u0275\u0275elementStart(6, "span", 161);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const group_r24 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.getExcludedSourceProducts(group_r24).length);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getExcludedSourceNamesPreview(group_r24), " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 115)(1, "div", 116)(2, "div", 17)(3, "span", 117);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 118);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template_input_ngModelChange_5_listener($event) {
      const group_r24 = \u0275\u0275restoreView(_r23).$implicit;
      \u0275\u0275twoWayBindingSet(group_r24.name, $event) || (group_r24.name = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "button", 119);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template_button_click_6_listener() {
      const gIdx_r25 = \u0275\u0275restoreView(_r23).index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removeConsolidationGroup(gIdx_r25));
    });
    \u0275\u0275elementStart(7, "mat-icon", 43);
    \u0275\u0275text(8, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " X\xF3a nh\xF3m ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 120)(11, "div", 121)(12, "label", 122)(13, "span");
    \u0275\u0275text(14, "M\xE3 SP \u0110\xCDCH (G\u1ED1c nh\u1EADn gom):");
    \u0275\u0275elementEnd();
    \u0275\u0275template(15, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_span_15_Template, 2, 0, "span", 123);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 124);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template_input_ngModelChange_16_listener($event) {
      const group_r24 = \u0275\u0275restoreView(_r23).$implicit;
      \u0275\u0275twoWayBindingSet(group_r24.targetMasp, $event) || (group_r24.targetMasp = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(17, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_div_17_Template, 5, 2, "div", 125)(18, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_div_18_Template, 2, 1, "div", 126);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 127)(20, "label", 128);
    \u0275\u0275text(21, "T\u1EEB kh\xF3a s\u1EA3n ph\u1EA9m NGU\u1ED2N:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 129);
    \u0275\u0275listener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template_input_ngModelChange_22_listener($event) {
      const group_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(group_r24.sourceKeywords = ctx_r1.parseCommaSeparated($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 130);
    \u0275\u0275text(24, "C\xE1c SP ch\u1EE9a t\u1EEB kh\xF3a n\xE0y s\u1EBD d\u1ED3n s\u1ED1 l\u01B0\u1EE3ng v\u1EC1 m\xE3 \u0110\xCDCH.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "div", 127)(26, "label", 128);
    \u0275\u0275text(27, "T\u1EEB kh\xF3a LO\u1EA0I TR\u1EEA kh\u1ECFi nh\xF3m:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "input", 131);
    \u0275\u0275listener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template_input_ngModelChange_28_listener($event) {
      const group_r24 = \u0275\u0275restoreView(_r23).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(group_r24.excludeKeywords = ctx_r1.parseCommaSeparated($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span", 130);
    \u0275\u0275text(30, "C\xE1c SP lo\u1EA1i tr\u1EEB (vd: Th\u01A1m g\u1ECDt) s\u1EBD \u0111\u1ED9c l\u1EADp, kh\xF4ng b\u1ECB gom t\u1ED3n.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 132)(32, "div", 133)(33, "div", 102)(34, "mat-icon", 134);
    \u0275\u0275text(35, "call_merge");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span");
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "span", 135);
    \u0275\u0275text(39);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 136)(41, "table", 68)(42, "thead", 137)(43, "tr")(44, "th", 138);
    \u0275\u0275text(45, "STT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "th", 139);
    \u0275\u0275text(47, "M\xE3 SP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "th", 140);
    \u0275\u0275text(49, "T\xEAn S\u1EA3n Ph\u1EA9m Ngu\u1ED3n");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "th", 141);
    \u0275\u0275text(51, "\u0110VT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "th", 142);
    \u0275\u0275text(53, "H\xE0nh \u0110\u1ED9ng Khi Ch\u1ED1t");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "th", 143);
    \u0275\u0275text(55, "Lo\u1EA1i tr\u1EEB");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(56, "tbody", 144);
    \u0275\u0275template(57, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_tr_57_Template, 14, 5, "tr", 145)(58, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_tr_58_Template, 3, 0, "tr", 14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(59, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_div_59_Template, 8, 2, "div", 146);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const group_r24 = ctx.$implicit;
    const gIdx_r25 = ctx.index;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", gIdx_r25 + 1, " ");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", group_r24.name);
    \u0275\u0275advance(10);
    \u0275\u0275property("ngIf", ctx_r1.getTargetProduct(group_r24.targetMasp));
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", group_r24.targetMasp);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getTargetProduct(group_r24.targetMasp));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r1.getTargetProduct(group_r24.targetMasp) && group_r24.targetMasp);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngModel", group_r24.sourceKeywords.join(", "));
    \u0275\u0275advance(6);
    \u0275\u0275property("ngModel", group_r24.excludeKeywords.join(", "));
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate1("DANH S\xC1CH S\u1EA2N PH\u1EA8M NGU\u1ED2N S\u1EBC GOM V\u1EC0 [", group_r24.targetMasp || "...", "]:");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.getMatchedSourceProducts(group_r24).length, " SP ngu\u1ED3n ");
    \u0275\u0275advance(18);
    \u0275\u0275property("ngForOf", ctx_r1.getMatchedSourceProducts(group_r24));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getMatchedSourceProducts(group_r24).length === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.getExcludedSourceProducts(group_r24).length > 0);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275template(1, ChotkhoRulesDialogComponent_div_36_div_2_div_8_div_1_Template, 60, 13, "div", 113);
    \u0275\u0275elementStart(2, "button", 114);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_2_div_8_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addConsolidationGroup());
    });
    \u0275\u0275elementStart(3, "mat-icon", 43);
    \u0275\u0275text(4, "add_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " Th\xEAm Nh\xF3m Quy \u0110\u1ED5i M\u1EDBi ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.config.consolidation.groups);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 27)(2, "div", 17)(3, "span", 28);
    \u0275\u0275text(4, "Quy t\u1EAFc Gom t\u1ED3n quy \u0111\u1ED5i (Consolidation)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 29);
    \u0275\u0275text(6, "- C\u1ED9ng d\u1ED3n s\u1ED1 d\u01B0 th\u1EF1c t\u1EBF, h\u1EC7 th\u1ED1ng v\xE0 h\u1EE7y t\u1EEB c\xE1c s\u1EA3n ph\u1EA9m th\xE0nh ph\u1EA7n v\u1EC1 s\u1EA3n ph\u1EA9m g\u1ED1c");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "mat-slide-toggle", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_2_Template_mat_slide_toggle_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r21);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.consolidation.enabled, $event) || (ctx_r1.config.consolidation.enabled = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(8, ChotkhoRulesDialogComponent_div_36_div_2_div_8_Template, 6, 1, "div", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.consolidation.enabled);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.config.consolidation.enabled);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 185);
    \u0275\u0275element(1, "span", 186);
    \u0275\u0275text(2, " Gi\u1EEF nguy\xEAn t\u1ED3n ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 187);
    \u0275\u0275element(1, "span", 188);
    \u0275\u0275text(2, " Nh\u1EADn gom t\u1ED3n (G\u1ED1c) ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 189);
    \u0275\u0275element(1, "span", 190);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r30 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" Gom v\u1EC1 ", item_r30.targetMasp, " ");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 191);
    \u0275\u0275element(1, "span", 192);
    \u0275\u0275text(2, " Ch\u1ED1t v\u1EC1 0 ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 193);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_button_17_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r31);
      const item_r30 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.addSpecificCodeToAutoCarry(item_r30.product.masp, $event));
    });
    \u0275\u0275text(1, " + Gi\u1EEF t\u1ED3n ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 194);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_button_18_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r32);
      const item_r30 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.excludeProduct(item_r30.product.masp, $event));
    });
    \u0275\u0275text(1, " Reset v\u1EC1 0 ");
    \u0275\u0275elementEnd();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 175)(1, "td", 92);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 176);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 94);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 177);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 96);
    \u0275\u0275template(10, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_10_Template, 3, 0, "span", 178)(11, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_11_Template, 3, 0, "span", 179)(12, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_12_Template, 3, 1, "span", 180)(13, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_span_13_Template, 3, 0, "span", 181);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td", 182);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "td", 97);
    \u0275\u0275template(17, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_button_17_Template, 2, 0, "button", 183)(18, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_button_18_Template, 2, 0, "button", 184);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r30 = ctx.$implicit;
    const idx_r33 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(idx_r33 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r30.product.masp);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r30.product.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r30.product.dvt || "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r30.status === "auto_carry");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r30.status === "consolidation_target");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r30.status === "consolidation_source");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r30.status === "reset_zero");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", item_r30.ruleNote, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", item_r30.status === "reset_zero");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", item_r30.status === "auto_carry");
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_tr_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 195);
    \u0275\u0275text(2, " Kh\xF4ng c\xF3 s\u1EA3n ph\u1EA9m n\xE0o ph\xF9 h\u1EE3p v\u1EDBi b\u1ED9 l\u1ECDc t\xECm ki\u1EBFm ");
    \u0275\u0275elementEnd()();
  }
}
function ChotkhoRulesDialogComponent_div_36_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 162)(1, "div", 163)(2, "div")(3, "div", 5);
    \u0275\u0275text(4, "Tra c\u1EE9u tr\u1EA1ng th\xE1i to\xE0n b\u1ED9 s\u1EA3n ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 164);
    \u0275\u0275text(6, "Ki\u1EC3m tra ch\xEDnh x\xE1c t\u1EEBng s\u1EA3n ph\u1EA9m trong kho s\u1EBD \u1EE9ng x\u1EED th\u1EBF n\xE0o n\u1EBFu b\u1ECB thi\u1EBFu trong file Excel.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 165)(8, "input", 166);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_3_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.matrixSearch, $event) || (ctx_r1.matrixSearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("input", function ChotkhoRulesDialogComponent_div_36_div_3_Template_input_input_8_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshMatrix());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 167);
    \u0275\u0275text(10, "search");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 168)(12, "button", 8);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_3_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.matrixFilter = "all";
      return \u0275\u0275resetView(ctx_r1.refreshMatrix());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 8);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_3_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.matrixFilter = "auto_carry";
      return \u0275\u0275resetView(ctx_r1.refreshMatrix());
    });
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 8);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_3_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.matrixFilter = "consolidation";
      return \u0275\u0275resetView(ctx_r1.refreshMatrix());
    });
    \u0275\u0275text(17);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "button", 8);
    \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_div_36_div_3_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r29);
      const ctx_r1 = \u0275\u0275nextContext(2);
      ctx_r1.matrixFilter = "reset_zero";
      return \u0275\u0275resetView(ctx_r1.refreshMatrix());
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 169)(21, "div", 170)(22, "table", 68)(23, "thead", 171)(24, "tr")(25, "th", 70);
    \u0275\u0275text(26, "STT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "th", 71);
    \u0275\u0275text(28, "M\xE3 SP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "th", 72);
    \u0275\u0275text(30, "T\xEAn S\u1EA3n Ph\u1EA9m");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "th", 73);
    \u0275\u0275text(32, "\u0110VT");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "th", 172);
    \u0275\u0275text(34, "Tr\u1EA1ng Th\xE1i Khi Thi\u1EBFu Trong Excel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "th", 72);
    \u0275\u0275text(36, "Ghi Ch\xFA Quy T\u1EAFc");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "th", 173);
    \u0275\u0275text(38, "Chuy\u1EC3n \u0111\u1ED5i");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "tbody", 75);
    \u0275\u0275template(40, ChotkhoRulesDialogComponent_div_36_div_3_tr_40_Template, 19, 11, "tr", 174)(41, ChotkhoRulesDialogComponent_div_36_div_3_tr_41_Template, 3, 0, "tr", 14);
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.matrixSearch);
    \u0275\u0275advance(4);
    \u0275\u0275classMap("px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors " + (ctx_r1.matrixFilter === "all" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" T\u1EA5t c\u1EA3 (", ctx_r1.allProducts.length, ") ");
    \u0275\u0275advance();
    \u0275\u0275classMap("px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors " + (ctx_r1.matrixFilter === "auto_carry" ? "bg-emerald-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F7E1} Gi\u1EEF nguy\xEAn t\u1ED3n (", ctx_r1.matchedAutoCarryCount, ") ");
    \u0275\u0275advance();
    \u0275\u0275classMap("px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors " + (ctx_r1.matrixFilter === "consolidation" ? "bg-amber-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u{1F535} Gom t\u1ED3n quy \u0111\u1ED5i (", ctx_r1.consolidationProductsCount, ") ");
    \u0275\u0275advance();
    \u0275\u0275classMap("px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors " + (ctx_r1.matrixFilter === "reset_zero" ? "bg-rose-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \u26AA Ch\u1ED1t v\u1EC1 0 (", ctx_r1.resetZeroProductsCount, ") ");
    \u0275\u0275advance(21);
    \u0275\u0275property("ngForOf", ctx_r1.filteredMatrixProducts)("ngForTrackBy", ctx_r1.trackByMasp);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.filteredMatrixProducts.length === 0);
  }
}
function ChotkhoRulesDialogComponent_div_36_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 26)(1, "div", 196)(2, "div", 55)(3, "div")(4, "div", 5);
    \u0275\u0275text(5, "T\u1EF1 \u0111\u1ED9ng tri\u1EC7t ti\xEAu kho \xE2m (Negative Reset)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 197);
    \u0275\u0275text(7, "N\u1EBFu t\u1ED3n h\u1EC7 th\u1ED1ng c\u1EE7a s\u1EA3n ph\u1EA9m < 0, t\u1EF1 \u0111\u1ED9ng \u0111\u01B0a v\u1EC1 0 \u0111\u1EC3 tr\xE1nh \xE2m \u1EA3o l\u0169y k\u1EBF");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "mat-slide-toggle", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_4_Template_mat_slide_toggle_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.resetNegativeStock, $event) || (ctx_r1.config.resetNegativeStock = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 198)(10, "label", 199);
    \u0275\u0275text(11, " H\xE0nh \u0111\u1ED9ng m\u1EB7c \u0111\u1ECBnh cho s\u1EA3n ph\u1EA9m thi\u1EBFu trong file Excel: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 200);
    \u0275\u0275text(13, "\xC1p d\u1EE5ng cho c\xE1c s\u1EA3n ph\u1EA9m KH\xD4NG thu\u1ED9c nh\xF3m T\u1EF1 \u0111\u1ED9ng gi\u1EEF t\u1ED3n v\xE0 KH\xD4NG thu\u1ED9c nh\xF3m Gom t\u1ED3n quy \u0111\u1ED5i.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 201)(15, "label", 202)(16, "input", 203);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_4_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.defaultMissingAction, $event) || (ctx_r1.config.defaultMissingAction = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div")(18, "div", 28);
    \u0275\u0275text(19, "Ch\u1ED1t Baseline v\u1EC1 0 (Khuy\u1EBFn ngh\u1ECB chu\u1EA9n)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 130);
    \u0275\u0275text(21, "T\u1EF1 \u0111\u1ED9ng \u0111\u1EB7t t\u1ED3n th\u1EF1c t\u1EBF = 0 v\xE0 h\u1EE7y = 0 \u0111\u1ED1i v\u1EDBi c\xE1c m\u1EB7t h\xE0ng ki\u1EC3m kho kh\xF4ng \u0111\u1EBFm t\u1EDBi.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(22, "label", 202)(23, "input", 204);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_4_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.defaultMissingAction, $event) || (ctx_r1.config.defaultMissingAction = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div")(25, "div", 28);
    \u0275\u0275text(26, "T\u1EF1 \u0111\u1ED9ng gi\u1EEF nguy\xEAn t\u1ED3n h\u1EC7 th\u1ED1ng (Carry Over All)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 130);
    \u0275\u0275text(28, "M\u1EB7c \u0111\u1ECBnh chuy\u1EC3n to\xE0n b\u1ED9 s\u1ED1 d\u01B0 h\u1EC7 th\u1ED1ng sang th\u1EF1c t\u1EBF n\u1EBFu file Excel kh\xF4ng li\u1EC7t k\xEA.");
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(29, "div", 198)(30, "label", 199);
    \u0275\u0275text(31, " H\xE0nh \u0111\u1ED9ng cho s\u1EA3n ph\u1EA9m C\xD3 trong file Excel nh\u01B0ng \u0111\u1EC3 tr\u1ED1ng \xF4 slton: ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "p", 200);
    \u0275\u0275text(33, "\xC1p d\u1EE5ng khi d\xF2ng s\u1EA3n ph\u1EA9m c\xF3 m\xE3 SP trong file Excel nh\u01B0ng c\u1ED9t t\u1ED3n kho (slton) b\u1ECB b\u1ECF tr\u1ED1ng.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div", 201)(35, "label", 202)(36, "input", 205);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_4_Template_input_ngModelChange_36_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.emptySltonAction, $event) || (ctx_r1.config.emptySltonAction = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "div")(38, "div", 28);
    \u0275\u0275text(39, "Reset v\u1EC1 0 (M\u1EB7c \u0111\u1ECBnh)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div", 130);
    \u0275\u0275text(41, "T\u1EF1 \u0111\u1ED9ng \u0111\u1EB7t t\u1ED3n th\u1EF1c t\u1EBF = 0 khi s\u1EA3n ph\u1EA9m c\xF3 trong file Excel nh\u01B0ng \u0111\u1EC3 tr\u1ED1ng \xF4 slton.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(42, "label", 202)(43, "input", 206);
    \u0275\u0275twoWayListener("ngModelChange", function ChotkhoRulesDialogComponent_div_36_div_4_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r34);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.config.emptySltonAction, $event) || (ctx_r1.config.emptySltonAction = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "div")(45, "div", 28);
    \u0275\u0275text(46, "Gi\u1EEF nguy\xEAn t\u1ED3n h\u1EC7 th\u1ED1ng c\u0169");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 130);
    \u0275\u0275text(48, "Gi\u1EEF nguy\xEAn s\u1ED1 d\u01B0 t\u1ED3n h\u1EC7 th\u1ED1ng hi\u1EC7n t\u1EA1i n\u1EBFu s\u1EA3n ph\u1EA9m c\xF3 trong file Excel nh\u01B0ng \u0111\u1EC3 tr\u1ED1ng \xF4 slton.");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.resetNegativeStock);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngClass", ctx_r1.config.defaultMissingAction === "RESET_ZERO" ? "bg-blue-50/50 border-blue-400" : "bg-slate-50 border-slate-200");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.defaultMissingAction);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r1.config.defaultMissingAction === "AUTO_CARRY" ? "bg-blue-50/50 border-blue-400" : "bg-slate-50 border-slate-200");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.defaultMissingAction);
    \u0275\u0275advance(12);
    \u0275\u0275property("ngClass", ctx_r1.config.emptySltonAction === "RESET_ZERO" ? "bg-blue-50/50 border-blue-400" : "bg-slate-50 border-slate-200");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.emptySltonAction);
    \u0275\u0275advance(6);
    \u0275\u0275property("ngClass", ctx_r1.config.emptySltonAction === "AUTO_CARRY" ? "bg-blue-50/50 border-blue-400" : "bg-slate-50 border-slate-200");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.config.emptySltonAction);
  }
}
function ChotkhoRulesDialogComponent_div_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275template(1, ChotkhoRulesDialogComponent_div_36_div_1_Template, 99, 22, "div", 24)(2, ChotkhoRulesDialogComponent_div_36_div_2_Template, 9, 2, "div", 24)(3, ChotkhoRulesDialogComponent_div_36_div_3_Template, 42, 16, "div", 25)(4, ChotkhoRulesDialogComponent_div_36_div_4_Template, 49, 9, "div", 24);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentTab === 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentTab === 2);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentTab === 4);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.currentTab === 3);
  }
}
function ChotkhoRulesDialogComponent_mat_icon_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 9);
    \u0275\u0275text(1, "check");
    \u0275\u0275elementEnd();
  }
}
var ChotkhoRulesDialogComponent = class _ChotkhoRulesDialogComponent {
  dialogRef;
  data;
  chotkhoService;
  snackBar;
  cdr;
  currentTab = 1;
  isSaving = false;
  isLoadingProducts = false;
  allProducts = [];
  newKeyword = "";
  newExcludeKeyword = "";
  newProductCode = "";
  newExcludeProductCode = "";
  autoCarrySearch = "";
  showExcludedList = false;
  matrixSearch = "";
  matrixFilter = "all";
  // Cached, stable lists to eliminate DOM thrashing and ensure reliable click events
  filteredAutoCarryProducts = [];
  matchedAutoCarryCount = 0;
  excludedAutoCarryProducts = [];
  excludedAutoCarryCount = 0;
  filteredMatrixProducts = [];
  consolidationProductsCount = 0;
  resetZeroProductsCount = 0;
  trackByMasp(index, item) {
    return item?.product?.masp || item?.masp || index.toString();
  }
  config = {
    autoCarry: {
      enabled: true,
      keywords: ["d\u01B0a h\u1EA5u", "b\u1EAFp", "c\u1EA3i chua", "h\xE0nh t\xE2y"],
      excludeKeywords: ["c\u1EA3i", "chu\u1ED1i", "\u0111\u1EADu", "th\u1ECBt"],
      productCodes: [],
      excludeProductCodes: []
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
          excludeProductCodes: [],
          ratio: 1
        }
      ]
    },
    resetNegativeStock: true,
    defaultMissingAction: "RESET_ZERO",
    emptySltonAction: "RESET_ZERO"
  };
  constructor(dialogRef, data, chotkhoService, snackBar, cdr) {
    this.dialogRef = dialogRef;
    this.data = data;
    this.chotkhoService = chotkhoService;
    this.snackBar = snackBar;
    this.cdr = cdr;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      this.isLoadingProducts = true;
      try {
        const [productsRes, configRes] = yield Promise.all([
          this.chotkhoService.getAllProducts().catch((err) => {
            console.warn("Could not load products:", err);
            return [];
          }),
          this.data?.config ? Promise.resolve(this.data.config) : this.chotkhoService.getRulesConfig().catch((err) => {
            console.warn("Could not load config:", err);
            return null;
          })
        ]);
        this.allProducts = productsRes || [];
        if (configRes) {
          this.config = JSON.parse(JSON.stringify(configRes));
        }
        if (!Array.isArray(this.config.autoCarry.keywords)) {
          this.config.autoCarry.keywords = ["d\u01B0a h\u1EA5u", "b\u1EAFp", "c\u1EA3i chua", "h\xE0nh t\xE2y"];
        }
        if (!Array.isArray(this.config.autoCarry.excludeKeywords)) {
          this.config.autoCarry.excludeKeywords = ["c\u1EA3i", "chu\u1ED1i", "\u0111\u1EADu", "th\u1ECBt"];
        }
        if (!Array.isArray(this.config.autoCarry.productCodes)) {
          this.config.autoCarry.productCodes = [];
        }
        if (!Array.isArray(this.config.autoCarry.excludeProductCodes)) {
          this.config.autoCarry.excludeProductCodes = [];
        }
        if (!this.config.emptySltonAction) {
          this.config.emptySltonAction = "RESET_ZERO";
        }
      } finally {
        this.isLoadingProducts = false;
        this.refreshAll();
      }
    });
  }
  // ==========================================================
  // STABLE CACHED LISTS & REFRESH LOGIC
  // ==========================================================
  refreshAutoCarry() {
    this.excludedAutoCarryProducts = this.calculateExcludedAutoCarryProducts();
    this.excludedAutoCarryCount = this.excludedAutoCarryProducts.length;
    const matched = this.calculateMatchedAutoCarryList();
    this.matchedAutoCarryCount = matched.length;
    const query = this.autoCarrySearch.trim().toLowerCase();
    if (!query) {
      this.filteredAutoCarryProducts = matched;
    } else {
      this.filteredAutoCarryProducts = matched.filter((item) => item.product.masp?.toLowerCase().includes(query) || item.product.title?.toLowerCase().includes(query));
    }
    this.cdr.detectChanges();
  }
  refreshMatrix() {
    const matrix = this.getAllProductMatrix();
    this.consolidationProductsCount = matrix.filter((i) => i.status === "consolidation_source" || i.status === "consolidation_target").length;
    this.resetZeroProductsCount = matrix.filter((i) => i.status === "reset_zero").length;
    let list = matrix;
    if (this.matrixFilter !== "all") {
      if (this.matrixFilter === "auto_carry") {
        list = list.filter((item) => item.status === "auto_carry");
      } else if (this.matrixFilter === "consolidation") {
        list = list.filter((item) => item.status === "consolidation_source" || item.status === "consolidation_target");
      } else if (this.matrixFilter === "reset_zero") {
        list = list.filter((item) => item.status === "reset_zero");
      }
    }
    const query = this.matrixSearch.trim().toLowerCase();
    if (query) {
      list = list.filter((item) => item.product.masp?.toLowerCase().includes(query) || item.product.title?.toLowerCase().includes(query));
    }
    this.filteredMatrixProducts = list;
    this.cdr.detectChanges();
  }
  refreshAll() {
    this.refreshAutoCarry();
    this.refreshMatrix();
  }
  getMatchedAutoCarryList() {
    return this.calculateMatchedAutoCarryList();
  }
  // ==========================================================
  // TAB 1: AUTO CARRY LOGIC & MATCHING
  // ==========================================================
  calculateMatchedAutoCarryList() {
    if (!this.config.autoCarry.enabled || this.allProducts.length === 0)
      return [];
    const result = [];
    const keywords = (this.config.autoCarry.keywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const exclusions = (this.config.autoCarry.excludeKeywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const productCodes = (this.config.autoCarry.productCodes || []).map((c) => c.trim().toLowerCase());
    const excludeProductCodes = (this.config.autoCarry.excludeProductCodes || []).map((c) => c.trim().toLowerCase());
    for (const p of this.allProducts) {
      const maspLower = (p.masp || "").trim().toLowerCase();
      const titleLower = (p.title || "").trim().toLowerCase();
      if (excludeProductCodes.includes(maspLower))
        continue;
      if (productCodes.includes(maspLower)) {
        result.push({
          product: p,
          reason: `M\xE3 SP c\u1ED1 \u0111\u1ECBnh: [${p.masp}]`,
          type: "manual_code"
        });
        continue;
      }
      const matchedKw = keywords.find((kw) => titleLower.includes(kw));
      if (matchedKw) {
        const isExcluded = exclusions.some((ex) => titleLower.includes(ex));
        if (!isExcluded) {
          result.push({
            product: p,
            reason: `Kh\u1EDBp t\u1EEB kh\xF3a: "${matchedKw}"`,
            type: "keyword"
          });
        }
      }
    }
    return result;
  }
  calculateExcludedAutoCarryProducts() {
    if (this.allProducts.length === 0)
      return [];
    const keywords = (this.config.autoCarry.keywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const exclusions = (this.config.autoCarry.excludeKeywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const excludeProductCodes = (this.config.autoCarry.excludeProductCodes || []).map((c) => c.trim().toLowerCase());
    const result = [];
    for (const p of this.allProducts) {
      const maspLower = (p.masp || "").trim().toLowerCase();
      const titleLower = (p.title || "").trim().toLowerCase();
      if (excludeProductCodes.includes(maspLower)) {
        result.push(p);
        continue;
      }
      const hasKeyword = keywords.some((kw) => titleLower.includes(kw));
      if (hasKeyword) {
        const isExcluded = exclusions.some((ex) => titleLower.includes(ex));
        if (isExcluded) {
          result.push(p);
        }
      }
    }
    return result;
  }
  isExplicitlyExcluded(masp) {
    const clean = (masp || "").trim().toLowerCase();
    return (this.config.autoCarry.excludeProductCodes || []).some((c) => c.toLowerCase() === clean);
  }
  excludeProduct(masp, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const clean = (masp || "").trim().toUpperCase();
    if (!clean)
      return;
    if (!Array.isArray(this.config.autoCarry.excludeProductCodes)) {
      this.config.autoCarry.excludeProductCodes = [];
    }
    if (!Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes = [];
    }
    if (!this.config.autoCarry.excludeProductCodes.includes(clean)) {
      this.config.autoCarry.excludeProductCodes.push(clean);
      this.config.autoCarry.productCodes = this.config.autoCarry.productCodes.filter((c) => (c || "").toUpperCase() !== clean);
      this.refreshAll();
      this.snackBar.open(`\u0110\xE3 lo\u1EA1i tr\u1EEB m\xE3 [${clean}] kh\u1ECFi Auto-Carry (s\u1EBD reset v\u1EC1 0 khi thi\u1EBFu trong Excel)`, "\u0110\xF3ng", {
        duration: 3e3
      });
    } else {
      this.snackBar.open(`M\xE3 [${clean}] \u0111\xE3 n\u1EB1m trong danh s\xE1ch lo\u1EA1i tr\u1EEB r\u1ED3i`, "\u0110\xF3ng", { duration: 2e3 });
    }
  }
  undoExcludeProduct(masp, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const clean = (masp || "").trim().toUpperCase();
    if (Array.isArray(this.config.autoCarry.excludeProductCodes)) {
      this.config.autoCarry.excludeProductCodes = this.config.autoCarry.excludeProductCodes.filter((c) => (c || "").toUpperCase() !== clean);
      this.refreshAll();
      this.snackBar.open(`\u0110\xE3 h\u1EE7y lo\u1EA1i tr\u1EEB m\xE3 [${clean}]`, "\u0110\xF3ng", { duration: 2500 });
    }
  }
  addExplicitExcludeProductCode() {
    const clean = (this.newExcludeProductCode || "").trim().toUpperCase();
    if (!clean)
      return;
    this.excludeProduct(clean);
    this.newExcludeProductCode = "";
  }
  removeExplicitExcludeCode(idx, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (Array.isArray(this.config.autoCarry.excludeProductCodes)) {
      this.config.autoCarry.excludeProductCodes.splice(idx, 1);
      this.refreshAll();
    }
  }
  addSpecificCodeToAutoCarry(masp, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const clean = (masp || "").trim().toUpperCase();
    if (!Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes = [];
    }
    if (!this.config.autoCarry.productCodes.includes(clean)) {
      this.config.autoCarry.productCodes.push(clean);
      if (Array.isArray(this.config.autoCarry.excludeProductCodes)) {
        this.config.autoCarry.excludeProductCodes = this.config.autoCarry.excludeProductCodes.filter((c) => (c || "").toUpperCase() !== clean);
      }
      this.refreshAll();
      this.snackBar.open(`\u0110\xE3 th\xEAm m\xE3 [${clean}] v\xE0o danh s\xE1ch gi\u1EEF t\u1ED3n`, "\u0110\xF3ng", { duration: 2500 });
    }
  }
  addKeyword() {
    const val = this.newKeyword.trim();
    if (val && !this.config.autoCarry.keywords.includes(val)) {
      this.config.autoCarry.keywords.push(val);
      this.newKeyword = "";
      this.refreshAll();
    }
  }
  removeKeyword(idx) {
    this.config.autoCarry.keywords.splice(idx, 1);
    this.refreshAll();
  }
  addExcludeKeyword() {
    const val = this.newExcludeKeyword.trim();
    if (val && !this.config.autoCarry.excludeKeywords.includes(val)) {
      this.config.autoCarry.excludeKeywords.push(val);
      this.newExcludeKeyword = "";
      this.refreshAll();
    }
  }
  removeExcludeKeyword(idx) {
    this.config.autoCarry.excludeKeywords.splice(idx, 1);
    this.refreshAll();
  }
  addProductCode() {
    const val = this.newProductCode.trim().toUpperCase();
    if (!Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes = [];
    }
    if (val && !this.config.autoCarry.productCodes.includes(val)) {
      this.config.autoCarry.productCodes.push(val);
      this.newProductCode = "";
      this.refreshAll();
    }
  }
  removeProductCode(idx) {
    if (Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes.splice(idx, 1);
      this.refreshAll();
    }
  }
  // ==========================================================
  // TAB 2: CONSOLIDATION GROUPS LOGIC
  // ==========================================================
  getTargetProduct(targetMasp) {
    if (!targetMasp)
      return void 0;
    const clean = targetMasp.trim().toLowerCase();
    return this.allProducts.find((p) => (p.masp || "").trim().toLowerCase() === clean);
  }
  getMatchedSourceProducts(group) {
    if (this.allProducts.length === 0)
      return [];
    const targetClean = (group.targetMasp || "").trim().toLowerCase();
    const sourceKeywords = (group.sourceKeywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const excludeKeywords = (group.excludeKeywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const excludeProductCodes = (group.excludeProductCodes || []).map((c) => c.trim().toLowerCase());
    return this.allProducts.filter((p) => {
      const maspLower = (p.masp || "").trim().toLowerCase();
      if (maspLower === targetClean)
        return false;
      if (excludeProductCodes.includes(maspLower))
        return false;
      const titleLower = (p.title || "").trim().toLowerCase();
      const hasKeyword = sourceKeywords.some((kw) => titleLower.includes(kw));
      if (!hasKeyword)
        return false;
      const isExcluded = excludeKeywords.some((ex) => titleLower.includes(ex));
      return !isExcluded;
    });
  }
  getExcludedSourceProducts(group) {
    if (this.allProducts.length === 0)
      return [];
    const targetClean = (group.targetMasp || "").trim().toLowerCase();
    const sourceKeywords = (group.sourceKeywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const excludeKeywords = (group.excludeKeywords || []).map((k) => k.trim().toLowerCase()).filter((k) => k.length > 0);
    const excludeProductCodes = (group.excludeProductCodes || []).map((c) => c.trim().toLowerCase());
    return this.allProducts.filter((p) => {
      const maspLower = (p.masp || "").trim().toLowerCase();
      if (maspLower === targetClean)
        return false;
      if (excludeProductCodes.includes(maspLower))
        return true;
      const titleLower = (p.title || "").trim().toLowerCase();
      const hasKeyword = sourceKeywords.some((kw) => titleLower.includes(kw));
      if (!hasKeyword)
        return false;
      const isExcluded = excludeKeywords.some((ex) => titleLower.includes(ex));
      return isExcluded;
    });
  }
  getExcludedSourceNamesPreview(group) {
    const list = this.getExcludedSourceProducts(group);
    return list.slice(0, 3).map((p) => p.title).join(", ") + (list.length > 3 ? `, +${list.length - 3} SP kh\xE1c` : "");
  }
  excludeFromGroup(group, masp) {
    const clean = (masp || "").trim().toUpperCase();
    if (!group.excludeProductCodes) {
      group.excludeProductCodes = [];
    }
    if (!group.excludeProductCodes.includes(clean)) {
      group.excludeProductCodes.push(clean);
      this.snackBar.open(`\u0110\xE3 lo\u1EA1i tr\u1EEB m\xE3 [${clean}] kh\u1ECFi nh\xF3m gom`, "\u0110\xF3ng", { duration: 2500 });
    }
  }
  addConsolidationGroup() {
    const id = "group_" + Date.now();
    this.config.consolidation.groups.push({
      id,
      name: "Nh\xF3m quy \u0111\u1ED5i m\u1EDBi",
      targetMasp: "",
      sourceKeywords: [],
      excludeKeywords: [],
      sourceMasps: [],
      excludeProductCodes: [],
      ratio: 1
    });
  }
  removeConsolidationGroup(idx) {
    this.config.consolidation.groups.splice(idx, 1);
  }
  parseCommaSeparated(str) {
    if (!str)
      return [];
    return str.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
  }
  // ==========================================================
  // TAB 4: COMPREHENSIVE PRODUCT MATRIX
  // ==========================================================
  getAllProductMatrix() {
    if (this.allProducts.length === 0)
      return [];
    const autoCarryMatched = new Set(this.calculateMatchedAutoCarryList().map((m) => m.product.masp));
    const targetMap = /* @__PURE__ */ new Map();
    const sourceMap = /* @__PURE__ */ new Map();
    if (this.config.consolidation.enabled) {
      for (const group of this.config.consolidation.groups) {
        if (group.targetMasp) {
          targetMap.set(group.targetMasp.trim().toUpperCase(), group.name);
        }
        const sources = this.getMatchedSourceProducts(group);
        sources.forEach((sp) => {
          sourceMap.set(sp.masp.trim().toUpperCase(), {
            targetMasp: group.targetMasp,
            groupName: group.name
          });
        });
      }
    }
    return this.allProducts.map((p) => {
      const maspClean = (p.masp || "").trim().toUpperCase();
      if (targetMap.has(maspClean)) {
        return {
          product: p,
          status: "consolidation_target",
          ruleNote: `M\xE3 \u0111\xEDch nh\u1EADn d\u1ED3n t\u1ED3n (${targetMap.get(maspClean)})`
        };
      }
      if (sourceMap.has(maspClean)) {
        const info = sourceMap.get(maspClean);
        return {
          product: p,
          status: "consolidation_source",
          targetMasp: info.targetMasp,
          ruleNote: `D\u1ED3n t\u1ED3n v\u1EC1 [${info.targetMasp}] (${info.groupName})`
        };
      }
      if (autoCarryMatched.has(p.masp)) {
        return {
          product: p,
          status: "auto_carry",
          ruleNote: "T\u1EF1 \u0111\u1ED9ng chuy\u1EC3n qua gi\u1EEF nguy\xEAn t\u1ED3n"
        };
      }
      return {
        product: p,
        status: "reset_zero",
        ruleNote: this.config.defaultMissingAction === "AUTO_CARRY" ? "M\u1EB7c \u0111\u1ECBnh: Gi\u1EEF t\u1ED3n" : "Ch\u1ED1t Baseline \u0111\u01B0a v\u1EC1 0"
      };
    });
  }
  getFilteredMatrixProducts() {
    let list = this.getAllProductMatrix();
    if (this.matrixFilter !== "all") {
      if (this.matrixFilter === "auto_carry") {
        list = list.filter((item) => item.status === "auto_carry");
      } else if (this.matrixFilter === "consolidation") {
        list = list.filter((item) => item.status === "consolidation_source" || item.status === "consolidation_target");
      } else if (this.matrixFilter === "reset_zero") {
        list = list.filter((item) => item.status === "reset_zero");
      }
    }
    const query = this.matrixSearch.trim().toLowerCase();
    if (!query)
      return list;
    return list.filter((item) => item.product.masp?.toLowerCase().includes(query) || item.product.title?.toLowerCase().includes(query));
  }
  getConsolidationProductsCount() {
    return this.getAllProductMatrix().filter((i) => i.status === "consolidation_source" || i.status === "consolidation_target").length;
  }
  getResetZeroProductsCount() {
    return this.getAllProductMatrix().filter((i) => i.status === "reset_zero").length;
  }
  // ==========================================================
  // GENERAL ACTIONS
  // ==========================================================
  resetToDefaults() {
    this.config = {
      autoCarry: {
        enabled: true,
        keywords: ["d\u01B0a h\u1EA5u", "b\u1EAFp", "c\u1EA3i chua", "h\xE0nh t\xE2y"],
        excludeKeywords: ["c\u1EA3i", "chu\u1ED1i", "\u0111\u1EADu", "th\u1ECBt"],
        productCodes: [],
        excludeProductCodes: []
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
            excludeProductCodes: [],
            ratio: 1
          }
        ]
      },
      resetNegativeStock: true,
      defaultMissingAction: "RESET_ZERO",
      emptySltonAction: "RESET_ZERO"
    };
    this.refreshAll();
    this.snackBar.open("\u0110\xE3 kh\xF4i ph\u1EE5c c\xE1c gi\xE1 tr\u1ECB m\u1EB7c \u0111\u1ECBnh chu\u1EA9n", "\u0110\xF3ng", { duration: 3e3 });
  }
  onSave() {
    return __async(this, null, function* () {
      try {
        this.isSaving = true;
        const res = yield this.chotkhoService.updateRulesConfig(this.config);
        this.dialogRef.close(res);
      } catch (e) {
        this.snackBar.open(`L\u1ED7i l\u01B0u c\u1EA5u h\xECnh: ${e.message}`, "\u0110\xF3ng", { duration: 4e3 });
      } finally {
        this.isSaving = false;
      }
    });
  }
  onClose() {
    this.dialogRef.close();
  }
  static \u0275fac = function ChotkhoRulesDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChotkhoRulesDialogComponent)(\u0275\u0275directiveInject(MatDialogRef), \u0275\u0275directiveInject(MAT_DIALOG_DATA), \u0275\u0275directiveInject(ChotkhoService), \u0275\u0275directiveInject(MatSnackBar), \u0275\u0275directiveInject(ChangeDetectorRef));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChotkhoRulesDialogComponent, selectors: [["app-chotkho-rules-dialog"]], decls: 48, vars: 20, consts: [[1, "rules-dialog", "bg-white", "text-slate-900", "rounded-xl", "overflow-hidden", "border", "border-slate-200", "shadow-2xl", "flex", "flex-col", "h-[90vh]", "max-h-[920px]", "w-full"], [1, "flex", "items-center", "justify-between", "px-3.5", "py-2", "border-b", "border-slate-200", "bg-white", "shrink-0", "gap-2"], [1, "flex", "items-center", "gap-3", "overflow-x-auto", "no-scrollbar"], [1, "flex", "items-center", "gap-1.5", "shrink-0", "pr-3", "border-r", "border-slate-200"], [1, "text-blue-600", "scale-90", 2, "width", "18px", "height", "18px", "font-size", "18px"], [1, "font-bold", "text-xs", "text-slate-800", "uppercase", "tracking-tight"], [1, "px-1.5", "py-0.2", "rounded-full", "text-[10px]", "font-bold", "bg-blue-100", "text-blue-700", "font-mono"], [1, "flex", "items-center", "gap-1", "shrink-0"], [3, "click"], [1, "scale-75", 2, "width", "15px", "height", "15px", "font-size", "15px"], [1, "p-1", "hover:bg-slate-100", "rounded-lg", "text-slate-400", "hover:text-slate-700", "transition-colors", "shrink-0", 3, "click"], [2, "font-size", "18px", "width", "18px", "height", "18px", "line-height", "18px"], [1, "dialog-body", "flex-1", "overflow-y-auto", "p-3.5", "bg-slate-50/50"], ["class", "flex flex-col items-center justify-center p-12 text-slate-500 gap-3", 4, "ngIf"], [4, "ngIf"], [1, "flex", "items-center", "justify-between", "px-3.5", "py-2", "border-t", "border-slate-200", "bg-white", "shrink-0"], ["mat-button", "", "color", "warn", 1, "!text-xs", "!h-8", "!px-2.5", "cursor-pointer", 3, "click"], [1, "flex", "items-center", "gap-2"], ["mat-stroked-button", "", 1, "!text-xs", "!h-8", "!px-3.5", "cursor-pointer", 3, "click"], ["mat-flat-button", "", "color", "primary", 1, "!text-xs", "!h-8", "!px-4", "cursor-pointer", 3, "click", "disabled"], ["class", "scale-75", "style", "width: 15px; height: 15px; font-size: 15px", 4, "ngIf"], [1, "flex", "flex-col", "items-center", "justify-center", "p-12", "text-slate-500", "gap-3"], ["diameter", "32"], [1, "text-xs", "font-medium"], ["class", "flex flex-col gap-3", 4, "ngIf"], ["class", "flex flex-col gap-2.5", 4, "ngIf"], [1, "flex", "flex-col", "gap-3"], [1, "flex", "items-center", "justify-between", "px-3", "py-1.5", "bg-white", "border", "border-slate-200", "rounded-lg", "shadow-xs"], [1, "font-bold", "text-xs", "text-slate-800"], [1, "text-[11px]", "text-slate-500", "hidden", "sm:inline"], ["color", "primary", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-1", "lg:grid-cols-12", "gap-3", "items-start"], [1, "lg:col-span-5", "flex", "flex-col", "gap-2.5"], [1, "p-3", "border", "border-slate-200", "rounded-lg", "bg-white", "shadow-xs"], [1, "flex", "items-center", "justify-between", "mb-1.5"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-slate-700"], [1, "text-[10px]", "text-blue-600", "font-bold", "bg-blue-50", "px-1.5", "py-0.2", "rounded-full"], [1, "flex", "flex-wrap", "gap-1", "mb-2"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 rounded text-xs font-medium", 4, "ngFor", "ngForOf"], ["class", "text-xs text-slate-400 italic", 4, "ngIf"], [1, "flex", "gap-1.5"], ["type", "text", "placeholder", "Th\xEAm t\u1EEB kh\xF3a (vd: b\xED \u0111\u1ECF, khoai t\xE2y...)", 1, "flex-1", "px-2.5", "py-1", "text-xs", "border", "border-slate-300", "rounded", "focus:outline-none", "focus:border-blue-500", 3, "ngModelChange", "keydown.enter", "ngModel"], ["mat-flat-button", "", "color", "primary", 1, "!text-xs", "!h-7", "!px-2.5", 3, "click"], [1, "scale-75", 2, "width", "14px", "height", "14px", "font-size", "14px"], [1, "flex", "items-center", "justify-between", "mb-1"], [1, "text-[10px]", "text-rose-600", "font-bold", "bg-rose-50", "px-1.5", "py-0.2", "rounded-full"], [1, "text-[10px]", "text-slate-500", "mb-1.5"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs font-medium", 4, "ngFor", "ngForOf"], ["type", "text", "placeholder", "Th\xEAm t\u1EEB kh\xF3a lo\u1EA1i tr\u1EEB...", 1, "flex-1", "px-2.5", "py-1", "text-xs", "border", "border-slate-300", "rounded", "focus:outline-none", "focus:border-rose-500", 3, "ngModelChange", "keydown.enter", "ngModel"], ["mat-stroked-button", "", "color", "warn", 1, "!text-xs", "!h-7", "!px-2.5", 3, "click"], [1, "flex", "gap-1.5", "mb-2"], ["type", "text", "placeholder", "Th\xEAm m\xE3 SP gi\u1EEF t\u1ED3n (vd: I100008)...", 1, "flex-1", "px-2.5", "py-1", "text-xs", "border", "border-slate-300", "rounded", "focus:outline-none", "focus:border-blue-500", "font-mono", "uppercase", 3, "ngModelChange", "keydown.enter", "ngModel"], ["type", "button", "mat-stroked-button", "", 1, "!text-xs", "!h-7", "!px-2.5", 3, "click"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 border border-slate-300 text-slate-700 rounded text-xs font-semibold font-mono", 4, "ngFor", "ngForOf"], [1, "mt-2.5", "pt-2", "border-t", "border-slate-100", "flex", "flex-col", "gap-1.5"], [1, "flex", "items-center", "justify-between"], [1, "text-[11px]", "font-bold", "uppercase", "tracking-wider", "text-rose-700"], ["class", "text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded-full", 4, "ngIf"], ["type", "text", "placeholder", "Nh\u1EADp m\xE3 SP lo\u1EA1i tr\u1EEB (vd: I100008)...", 1, "flex-1", "px-2.5", "py-1", "text-xs", "border", "border-slate-300", "rounded", "focus:outline-none", "focus:border-rose-500", "font-mono", "uppercase", 3, "ngModelChange", "keydown.enter", "ngModel"], ["type", "button", "mat-stroked-button", "", "color", "warn", 1, "!text-xs", "!h-7", "!px-2.5", 3, "click"], ["class", "flex flex-wrap gap-1 mt-1", 4, "ngIf"], [1, "lg:col-span-7", "flex", "flex-col", "gap-2", "p-3", "bg-white", "border", "border-slate-200", "rounded-lg", "shadow-xs"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-2", "border-b", "border-slate-100", "pb-2"], [1, "px-2", "py-0.2", "rounded-full", "text-xs", "font-black", "bg-emerald-100", "text-emerald-800", "font-mono"], [1, "relative", "w-full", "sm:w-44", "shrink-0"], ["type", "text", "placeholder", "T\xECm ki\u1EBFm SP...", 1, "w-full", "pl-6", "pr-2", "py-0.5", "text-xs", "border", "border-slate-300", "rounded", "focus:outline-none", "focus:border-blue-500", 3, "ngModelChange", "input", "ngModel"], [1, "absolute", "left-1.5", "top-1", "text-slate-400", 2, "font-size", "13px", "width", "13px", "height", "13px"], [1, "max-h-[460px]", "overflow-y-auto", "border", "border-slate-100", "rounded"], [1, "w-full", "text-left", "text-xs", "border-collapse"], [1, "bg-slate-50", "text-slate-600", "sticky", "top-0", "z-10", "border-b", "border-slate-200"], [1, "py-1.5", "px-2.5", "font-semibold", "w-10", "text-center"], [1, "py-1.5", "px-2.5", "font-semibold", "w-24"], [1, "py-1.5", "px-2.5", "font-semibold"], [1, "py-1.5", "px-2.5", "font-semibold", "w-14", "text-center"], [1, "py-1.5", "px-2.5", "font-semibold", "w-16", "text-center"], [1, "divide-y", "divide-slate-100"], ["class", "hover:bg-blue-50/40 transition-colors", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["class", "flex items-center justify-between p-2 bg-rose-50/60 border border-rose-200 rounded text-xs text-rose-800", 4, "ngIf"], ["class", "p-2.5 bg-white border border-rose-200 rounded max-h-32 overflow-y-auto", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "bg-blue-50", "border", "border-blue-200", "text-blue-700", "rounded", "text-xs", "font-medium"], [1, "hover:text-red-600", "font-bold", "ml-1", "text-slate-400", "cursor-pointer", 3, "click"], [1, "text-xs", "text-slate-400", "italic"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "bg-rose-50", "border", "border-rose-200", "text-rose-700", "rounded", "text-xs", "font-medium"], [1, "hover:text-red-700", "font-bold", "ml-1", "text-slate-400", "cursor-pointer", 3, "click"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "bg-slate-100", "border", "border-slate-300", "text-slate-700", "rounded", "text-xs", "font-semibold", "font-mono"], ["type", "button", 1, "hover:text-red-600", "font-bold", "ml-1", "text-slate-400", "cursor-pointer", 3, "click"], [1, "text-[10px]", "font-bold", "text-rose-600", "bg-rose-50", "px-1.5", "py-0.2", "rounded-full"], [1, "flex", "flex-wrap", "gap-1", "mt-1"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs font-mono font-bold shadow-2xs", 4, "ngFor", "ngForOf"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "bg-rose-50", "border", "border-rose-200", "text-rose-700", "rounded", "text-xs", "font-mono", "font-bold", "shadow-2xs"], ["type", "button", 1, "hover:text-rose-900", "font-bold", "ml-1", "text-rose-400", "cursor-pointer", 3, "click"], [1, "hover:bg-blue-50/40", "transition-colors"], [1, "py-1.5", "px-2.5", "text-center", "text-slate-400", "font-mono", "text-[11px]"], [1, "py-1.5", "px-2.5", "font-mono", "font-bold", "text-blue-700"], [1, "py-1.5", "px-2.5", "font-medium", "text-slate-800"], [1, "py-1.5", "px-2.5", "text-center", "text-slate-600", "font-medium"], [1, "py-1.5", "px-2.5"], [1, "py-1.5", "px-2.5", "text-center"], ["type", "button", "title", "Lo\u1EA1i tr\u1EEB s\u1EA3n ph\u1EA9m n\xE0y kh\u1ECFi t\u1EF1 \u0111\u1ED9ng gi\u1EEF t\u1ED3n (s\u1EBD ch\u1ED1t v\u1EC1 0 khi thi\u1EBFu trong Excel)", 1, "inline-flex", "items-center", "gap-1", "px-2.5", "py-1", "rounded-md", "text-[11px]", "font-bold", "bg-rose-50", "text-rose-600", "hover:bg-rose-100", "hover:text-rose-800", "border", "border-rose-200", "cursor-pointer", "transition-all", "shadow-2xs", 3, "click"], [2, "font-size", "13px", "width", "13px", "height", "13px", "line-height", "13px"], ["colspan", "6", 1, "py-8", "text-center", "text-slate-400", "italic"], [1, "flex", "items-center", "justify-between", "p-2", "bg-rose-50/60", "border", "border-rose-200", "rounded", "text-xs", "text-rose-800"], [1, "flex", "items-center", "gap-1.5"], [1, "scale-75", "text-rose-600", 2, "width", "14px", "height", "14px", "font-size", "14px"], [1, "text-[11px]", "font-bold", "underline", "text-rose-700", "hover:text-rose-900", "cursor-pointer", 3, "click"], [1, "p-2.5", "bg-white", "border", "border-rose-200", "rounded", "max-h-32", "overflow-y-auto"], [1, "text-[10px]", "font-bold", "text-slate-700", "mb-1"], [1, "flex", "flex-wrap", "gap-1"], ["class", "inline-flex items-center gap-1 text-[11px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 border border-slate-200", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "inline-flex", "items-center", "gap-1", "text-[11px]", "px-1.5", "py-0.2", "rounded", "bg-slate-100", "text-slate-700", "border", "border-slate-200"], [1, "font-mono"], ["title", "B\u1ECF lo\u1EA1i tr\u1EEB", "class", "text-blue-600 font-bold ml-1 hover:text-blue-800 cursor-pointer", 3, "click", 4, "ngIf"], ["title", "B\u1ECF lo\u1EA1i tr\u1EEB", 1, "text-blue-600", "font-bold", "ml-1", "hover:text-blue-800", "cursor-pointer", 3, "click"], ["class", "p-4 border border-amber-200 bg-white rounded-xl shadow-xs flex flex-col gap-3", 4, "ngFor", "ngForOf"], ["mat-stroked-button", "", "color", "primary", 1, "!py-1.5", "!border-dashed", "cursor-pointer", "!text-xs", 3, "click"], [1, "p-4", "border", "border-amber-200", "bg-white", "rounded-xl", "shadow-xs", "flex", "flex-col", "gap-3"], [1, "flex", "items-center", "justify-between", "border-b", "border-amber-100", "pb-2"], [1, "w-5", "h-5", "rounded-full", "bg-amber-500", "text-white", "flex", "items-center", "justify-center", "text-[10px]", "font-bold", "shadow-xs"], ["type", "text", "placeholder", "T\xEAn nh\xF3m quy \u0111\u1ED5i...", 1, "font-bold", "text-xs", "bg-transparent", "border-b", "border-dashed", "border-amber-400", "focus:outline-none", "focus:border-amber-600", "text-slate-800", "min-w-56", 3, "ngModelChange", "ngModel"], [1, "text-rose-600", "hover:text-rose-800", "text-xs", "flex", "items-center", "gap-1", "cursor-pointer", 3, "click"], [1, "grid", "grid-cols-1", "md:grid-cols-3", "gap-3", "text-xs"], [1, "p-2.5", "bg-blue-50/50", "border", "border-blue-200", "rounded-lg", "flex", "flex-col", "gap-1"], [1, "font-bold", "text-blue-900", "flex", "items-center", "justify-between", "text-[11px]"], ["class", "text-[9px] text-emerald-700 bg-emerald-100 px-1 py-0.2 rounded font-bold", 4, "ngIf"], ["type", "text", "placeholder", "vd: I100220", 1, "w-full", "px-2.5", "py-1", "border", "border-blue-300", "rounded", "bg-white", "font-mono", "font-bold", "text-blue-700", "text-xs", 3, "ngModelChange", "ngModel"], ["class", "text-[11px] text-slate-700 font-medium", 4, "ngIf"], ["class", "text-[10px] text-rose-600 italic", 4, "ngIf"], [1, "p-2.5", "bg-slate-50", "border", "border-slate-200", "rounded-lg", "flex", "flex-col", "gap-1"], [1, "font-bold", "text-slate-700", "text-[11px]"], ["type", "text", "placeholder", "vd: th\u01A1m, kh\xF3m", 1, "w-full", "px-2.5", "py-1", "border", "border-slate-300", "rounded", "bg-white", "text-xs", 3, "ngModelChange", "ngModel"], [1, "text-[10px]", "text-slate-500"], ["type", "text", "placeholder", "vd: rau th\u01A1m, g\u1ECDt", 1, "w-full", "px-2.5", "py-1", "border", "border-slate-300", "rounded", "bg-white", "text-xs", 3, "ngModelChange", "ngModel"], [1, "border", "border-slate-200", "rounded-lg", "overflow-hidden", "bg-slate-50/30"], [1, "px-3", "py-1.5", "bg-slate-100", "flex", "items-center", "justify-between", "text-xs", "font-bold", "text-slate-700"], [1, "scale-75", "text-amber-600", 2, "width", "14px", "height", "14px", "font-size", "14px"], [1, "px-1.5", "py-0.2", "rounded-full", "bg-amber-100", "text-amber-800", "text-[10px]"], [1, "max-h-40", "overflow-y-auto"], [1, "bg-white", "text-slate-500", "border-b", "border-slate-200", "sticky", "top-0"], [1, "py-1", "px-2.5", "w-10", "text-center"], [1, "py-1", "px-2.5", "w-24"], [1, "py-1", "px-2.5"], [1, "py-1", "px-2.5", "w-14", "text-center"], [1, "py-1", "px-2.5", "w-28"], [1, "py-1", "px-2.5", "w-16", "text-center"], [1, "divide-y", "divide-slate-100", "bg-white"], ["class", "hover:bg-amber-50/30", 4, "ngFor", "ngForOf"], ["class", "px-3 py-1.5 bg-slate-100/70 border-t border-slate-200 text-[11px] flex items-center justify-between", 4, "ngIf"], [1, "text-[9px]", "text-emerald-700", "bg-emerald-100", "px-1", "py-0.2", "rounded", "font-bold"], [1, "text-[11px]", "text-slate-700", "font-medium"], [1, "text-[10px]", "text-rose-600", "italic"], [1, "hover:bg-amber-50/30"], [1, "py-1", "px-2.5", "text-center", "text-slate-400", "font-mono", "text-[11px]"], [1, "py-1", "px-2.5", "font-mono", "font-bold", "text-amber-800"], [1, "py-1", "px-2.5", "font-medium", "text-slate-800"], [1, "py-1", "px-2.5", "text-center", "text-slate-600"], [1, "py-1", "px-2.5", "text-amber-700", "font-medium", "text-[11px]"], [1, "py-1", "px-2.5", "text-center"], [1, "text-[11px]", "text-rose-600", "hover:text-rose-800", "font-bold", "hover:underline", "cursor-pointer", 3, "click"], ["colspan", "6", 1, "py-3", "text-center", "text-slate-400", "italic"], [1, "px-3", "py-1.5", "bg-slate-100/70", "border-t", "border-slate-200", "text-[11px]", "flex", "items-center", "justify-between"], [1, "text-slate-600"], [1, "text-slate-700", "italic"], [1, "flex", "flex-col", "gap-2.5"], [1, "px-3", "py-2", "bg-white", "border", "border-slate-200", "rounded-lg", "shadow-xs", "flex", "flex-col", "sm:flex-row", "sm:items-center", "justify-between", "gap-2"], [1, "text-[11px]", "text-slate-500"], [1, "relative", "w-full", "sm:w-56"], ["type", "text", "placeholder", "T\xECm theo m\xE3 ho\u1EB7c t\xEAn SP...", 1, "w-full", "pl-7", "pr-2", "py-1", "text-xs", "border", "border-slate-300", "rounded", "focus:outline-none", "focus:border-indigo-500", 3, "ngModelChange", "input", "ngModel"], [1, "absolute", "left-2", "top-1.5", "text-slate-400", 2, "font-size", "14px", "width", "14px", "height", "14px"], [1, "flex", "flex-wrap", "items-center", "gap-1.5"], [1, "bg-white", "border", "border-slate-200", "rounded-lg", "overflow-hidden", "shadow-xs"], [1, "max-h-[500px]", "overflow-y-auto"], [1, "bg-slate-50", "text-slate-600", "border-b", "border-slate-200", "sticky", "top-0", "z-10"], [1, "py-1.5", "px-2.5", "font-semibold", "w-44"], [1, "py-1.5", "px-2.5", "font-semibold", "w-24", "text-center"], ["class", "hover:bg-slate-50/70 transition-colors", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "hover:bg-slate-50/70", "transition-colors"], [1, "py-1.5", "px-2.5", "font-mono", "font-bold", "text-slate-800"], [1, "py-1.5", "px-2.5", "text-center", "text-slate-600"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200", 4, "ngIf"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200", 4, "ngIf"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200", 4, "ngIf"], ["class", "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200", 4, "ngIf"], [1, "py-1.5", "px-2.5", "text-slate-500", "text-[11px]"], ["type", "button", "title", "Chuy\u1EC3n sang Gi\u1EEF t\u1ED3n khi thi\u1EBFu", "class", "inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-800 border border-blue-200 cursor-pointer transition-all", 3, "click", 4, "ngIf"], ["type", "button", "title", "Chuy\u1EC3n sang Reset v\u1EC1 0", "class", "inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-800 border border-rose-200 cursor-pointer transition-all", 3, "click", 4, "ngIf"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-emerald-50", "text-emerald-700", "border", "border-emerald-200"], [1, "w-1.5", "h-1.5", "rounded-full", "bg-emerald-500"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-blue-50", "text-blue-700", "border", "border-blue-200"], [1, "w-1.5", "h-1.5", "rounded-full", "bg-blue-500"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-amber-50", "text-amber-700", "border", "border-amber-200"], [1, "w-1.5", "h-1.5", "rounded-full", "bg-amber-500"], [1, "inline-flex", "items-center", "gap-1", "px-2", "py-0.5", "rounded-full", "text-[10px]", "font-bold", "bg-slate-100", "text-slate-600", "border", "border-slate-200"], [1, "w-1.5", "h-1.5", "rounded-full", "bg-slate-400"], ["type", "button", "title", "Chuy\u1EC3n sang Gi\u1EEF t\u1ED3n khi thi\u1EBFu", 1, "inline-flex", "items-center", "gap-0.5", "px-2", "py-0.5", "rounded", "text-[11px]", "font-bold", "bg-blue-50", "text-blue-600", "hover:bg-blue-100", "hover:text-blue-800", "border", "border-blue-200", "cursor-pointer", "transition-all", 3, "click"], ["type", "button", "title", "Chuy\u1EC3n sang Reset v\u1EC1 0", 1, "inline-flex", "items-center", "gap-0.5", "px-2", "py-0.5", "rounded", "text-[11px]", "font-bold", "bg-rose-50", "text-rose-600", "hover:bg-rose-100", "hover:text-rose-800", "border", "border-rose-200", "cursor-pointer", "transition-all", 3, "click"], ["colspan", "7", 1, "py-8", "text-center", "text-slate-400", "italic"], [1, "p-3.5", "border", "border-slate-200", "rounded-lg", "bg-white", "flex", "flex-col", "gap-2.5", "shadow-xs"], [1, "text-[11px]", "text-slate-500", "mt-0.5"], [1, "p-3.5", "border", "border-slate-200", "rounded-lg", "bg-white", "flex", "flex-col", "gap-2", "shadow-xs"], [1, "block", "text-xs", "font-bold", "uppercase", "tracking-wider", "text-slate-700"], [1, "text-[11px]", "text-slate-500", "mb-1.5"], [1, "flex", "flex-col", "gap-2"], [1, "flex", "items-start", "gap-2.5", "p-2.5", "rounded-lg", "border", "cursor-pointer", "transition-colors", 3, "ngClass"], ["type", "radio", "name", "defaultAction", "value", "RESET_ZERO", 1, "mt-0.5", 3, "ngModelChange", "ngModel"], ["type", "radio", "name", "defaultAction", "value", "AUTO_CARRY", 1, "mt-0.5", 3, "ngModelChange", "ngModel"], ["type", "radio", "name", "emptySltonAction", "value", "RESET_ZERO", 1, "mt-0.5", 3, "ngModelChange", "ngModel"], ["type", "radio", "name", "emptySltonAction", "value", "AUTO_CARRY", 1, "mt-0.5", 3, "ngModelChange", "ngModel"]], template: function ChotkhoRulesDialogComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon", 4);
      \u0275\u0275text(5, "tune");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 5);
      \u0275\u0275text(7, "Quy T\u1EAFc Ch\u1ED1t Kho");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "span", 6);
      \u0275\u0275text(9);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 7)(11, "button", 8);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_11_listener() {
        return ctx.currentTab = 1;
      });
      \u0275\u0275elementStart(12, "mat-icon", 9);
      \u0275\u0275text(13, "fast_forward");
      \u0275\u0275elementEnd();
      \u0275\u0275text(14, " 1. T\u1EF1 \u0110\u1ED9ng Gi\u1EEF T\u1ED3n ");
      \u0275\u0275elementStart(15, "span");
      \u0275\u0275text(16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(17, "button", 8);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_17_listener() {
        return ctx.currentTab = 2;
      });
      \u0275\u0275elementStart(18, "mat-icon", 9);
      \u0275\u0275text(19, "merge");
      \u0275\u0275elementEnd();
      \u0275\u0275text(20, " 2. Gom T\u1ED3n Quy \u0110\u1ED5i ");
      \u0275\u0275elementStart(21, "span");
      \u0275\u0275text(22);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(23, "button", 8);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_23_listener() {
        return ctx.currentTab = 4;
      });
      \u0275\u0275elementStart(24, "mat-icon", 9);
      \u0275\u0275text(25, "table_view");
      \u0275\u0275elementEnd();
      \u0275\u0275text(26, " 3. Tra C\u1EE9u To\xE0n B\u1ED9 SP ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "button", 8);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_27_listener() {
        return ctx.currentTab = 3;
      });
      \u0275\u0275elementStart(28, "mat-icon", 9);
      \u0275\u0275text(29, "settings");
      \u0275\u0275elementEnd();
      \u0275\u0275text(30, " 4. Quy T\u1EAFc Chung ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "button", 10);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_31_listener() {
        return ctx.onClose();
      });
      \u0275\u0275elementStart(32, "mat-icon", 11);
      \u0275\u0275text(33, "close");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(34, "div", 12);
      \u0275\u0275template(35, ChotkhoRulesDialogComponent_div_35_Template, 4, 0, "div", 13)(36, ChotkhoRulesDialogComponent_div_36_Template, 5, 4, "div", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 15)(38, "button", 16);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_38_listener() {
        return ctx.resetToDefaults();
      });
      \u0275\u0275elementStart(39, "mat-icon", 9);
      \u0275\u0275text(40, "restore");
      \u0275\u0275elementEnd();
      \u0275\u0275text(41, " Kh\xF4i ph\u1EE5c m\u1EB7c \u0111\u1ECBnh ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 17)(43, "button", 18);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_43_listener() {
        return ctx.onClose();
      });
      \u0275\u0275text(44, " H\u1EE7y ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "button", 19);
      \u0275\u0275listener("click", function ChotkhoRulesDialogComponent_Template_button_click_45_listener() {
        return ctx.onSave();
      });
      \u0275\u0275template(46, ChotkhoRulesDialogComponent_mat_icon_46_Template, 2, 0, "mat-icon", 20);
      \u0275\u0275text(47);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate1(" ", ctx.allProducts.length, " SP ");
      \u0275\u0275advance(2);
      \u0275\u0275classMap("px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer " + (ctx.currentTab === 1 ? "bg-blue-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap("px-1.5 py-0.2 text-[10px] rounded-full font-bold " + (ctx.currentTab === 1 ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600"));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.matchedAutoCarryCount, " ");
      \u0275\u0275advance();
      \u0275\u0275classMap("px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer " + (ctx.currentTab === 2 ? "bg-amber-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap("px-1.5 py-0.2 text-[10px] rounded-full font-bold " + (ctx.currentTab === 2 ? "bg-amber-700 text-white" : "bg-slate-100 text-slate-600"));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.config.consolidation.groups.length, " ");
      \u0275\u0275advance();
      \u0275\u0275classMap("px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer " + (ctx.currentTab === 4 ? "bg-indigo-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap("px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer " + (ctx.currentTab === 3 ? "bg-emerald-600 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"));
      \u0275\u0275advance(8);
      \u0275\u0275property("ngIf", ctx.isLoadingProducts);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoadingProducts);
      \u0275\u0275advance(9);
      \u0275\u0275property("disabled", ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSaving);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.isSaving ? "\u0110ang l\u01B0u..." : "L\u01B0u C\u1EA5u H\xECnh", " ");
    }
  }, dependencies: [
    CommonModule,
    NgClass,
    NgForOf,
    NgIf,
    FormsModule,
    DefaultValueAccessor,
    RadioControlValueAccessor,
    NgControlStatus,
    NgModel,
    MatDialogModule,
    MatButtonModule,
    MatButton,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatIcon,
    MatSlideToggleModule,
    MatSlideToggle,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatProgressSpinner,
    MatChipsModule,
    MatTooltipModule
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChotkhoRulesDialogComponent, { className: "ChotkhoRulesDialogComponent", filePath: "src/app/admin/chotkho/chotkho-rules-dialog/chotkho-rules-dialog.component.ts", lineNumber: 702 });
})();

// src/app/admin/chotkho/listchotkho/listchotkho.ts
var _c0 = ["drawer"];
var _c1 = () => ({ standalone: true });
var _forTrack0 = ($index, $item) => $item.key;
function ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Conditional_0_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const item_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      ctx_r3.toggleColumn(item_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("disabled", true);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.isShow ? "check_box" : "check_box_outline_blank");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.value);
  }
}
function ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Conditional_1_Template_button_click_0_listener($event) {
      \u0275\u0275restoreView(_r7);
      const item_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(4);
      ctx_r3.toggleColumn(item_r6);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.isShow ? "check_box" : "check_box_outline_blank");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r6.value);
  }
}
function ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Conditional_0_Template, 5, 3, "button", 47)(1, ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Conditional_1_Template, 5, 2, "button", 48);
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275conditional(item_r6.key == "stt" ? 0 : 1);
  }
}
function ListChotkhoComponent_For_55_Conditional_1_th_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 37)(1, "button", 41)(2, "mat-icon");
    \u0275\u0275text(3, "tune");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "mat-menu", null, 7)(6, "div", 42)(7, "mat-form-field", 43)(8, "input", 44);
    \u0275\u0275listener("input", function ListChotkhoComponent_For_55_Conditional_1_th_0_Template_input_input_8_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.doFilterColumns($event));
    })("click", function ListChotkhoComponent_For_55_Conditional_1_th_0_Template_input_click_8_listener($event) {
      \u0275\u0275restoreView(_r3);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "mat-icon", 45);
    \u0275\u0275text(10, "search");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 28);
    \u0275\u0275listener("click", function ListChotkhoComponent_For_55_Conditional_1_th_0_Template_button_click_11_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.updateDisplayedColumns());
    });
    \u0275\u0275elementStart(12, "mat-icon");
    \u0275\u0275text(13, "check_circle");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 46);
    \u0275\u0275repeaterCreate(15, ListChotkhoComponent_For_55_Conditional_1_th_0_For_16_Template, 2, 1, null, null, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const menu_r8 = \u0275\u0275reference(5);
    const ctx_r3 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("matMenuTriggerFor", menu_r8);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r3.FilterColumns);
  }
}
function ListChotkhoComponent_For_55_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ListChotkhoComponent_For_55_Conditional_1_th_0_Template, 17, 1, "th", 40);
  }
}
function ListChotkhoComponent_For_55_Conditional_2_th_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "th", 38)(1, "span", 52);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "app-searchfilter", 53);
    \u0275\u0275listener("OutFilter", function ListChotkhoComponent_For_55_Conditional_2_th_0_Template_app_searchfilter_OutFilter_3_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.onOutFilter($event));
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const column_r10 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r3.ColumnName[column_r10], " ");
    \u0275\u0275advance();
    \u0275\u0275property("icon", "filter_alt")("ListItem", ctx_r3.Listchotkho())("fieldsearch", column_r10)("ListFilter", ctx_r3.ListFilter)("filterItem", ctx_r3.FilterHederColumn(ctx_r3.dataSource.filteredData, column_r10));
  }
}
function ListChotkhoComponent_For_55_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ListChotkhoComponent_For_55_Conditional_2_th_0_Template, 4, 6, "th", 51);
  }
}
function ListChotkhoComponent_For_55_td_3_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 59);
    \u0275\u0275listener("click", function ListChotkhoComponent_For_55_td_3_Case_1_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const row_r12 = \u0275\u0275nextContext().$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.goToDetail(row_r12));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    const column_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r12[column_r10], " ");
  }
}
function ListChotkhoComponent_For_55_td_3_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 56)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const idx_r13 = \u0275\u0275nextContext().index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(idx_r13 + 1);
  }
}
function ListChotkhoComponent_For_55_td_3_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    const column_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r12[column_r10], "HH:mm:ss dd/MM/yyyy"), " ");
  }
}
function ListChotkhoComponent_For_55_td_3_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    const column_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r12[column_r10], "dd/MM/yyyy"), " ");
  }
}
function ListChotkhoComponent_For_55_td_3_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (row_r12.kho == null ? null : row_r12.kho.name) || (row_r12.kho == null ? null : row_r12.kho.makho) || "Ch\u01B0a ch\u1ECDn kho", " ");
  }
}
function ListChotkhoComponent_For_55_td_3_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 58)(1, "mat-chip", 60);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (row_r12.details == null ? null : row_r12.details.length) || 0, " SP ");
  }
}
function ListChotkhoComponent_For_55_td_3_Case_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 61);
    \u0275\u0275text(1, "check_circle");
    \u0275\u0275elementEnd();
  }
}
function ListChotkhoComponent_For_55_td_3_Case_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 62);
    \u0275\u0275text(1, "cancel");
    \u0275\u0275elementEnd();
  }
}
function ListChotkhoComponent_For_55_td_3_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275template(1, ListChotkhoComponent_For_55_td_3_Case_7_Conditional_1_Template, 2, 0, "mat-icon", 61)(2, ListChotkhoComponent_For_55_td_3_Case_7_Conditional_2_Template, 2, 0, "mat-icon", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    const column_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r12[column_r10] ? 1 : 2);
  }
}
function ListChotkhoComponent_For_55_td_3_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 57);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r12 = \u0275\u0275nextContext().$implicit;
    const column_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", row_r12[column_r10], " ");
  }
}
function ListChotkhoComponent_For_55_td_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 54);
    \u0275\u0275template(1, ListChotkhoComponent_For_55_td_3_Case_1_Template, 2, 1, "span", 55)(2, ListChotkhoComponent_For_55_td_3_Case_2_Template, 3, 1, "span", 56)(3, ListChotkhoComponent_For_55_td_3_Case_3_Template, 3, 4, "span", 57)(4, ListChotkhoComponent_For_55_td_3_Case_4_Template, 3, 4, "span", 57)(5, ListChotkhoComponent_For_55_td_3_Case_5_Template, 2, 1, "span", 57)(6, ListChotkhoComponent_For_55_td_3_Case_6_Template, 3, 1, "span", 58)(7, ListChotkhoComponent_For_55_td_3_Case_7_Template, 3, 1, "span", 57)(8, ListChotkhoComponent_For_55_td_3_Case_8_Template, 2, 1, "span", 57);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_20_0;
    const column_r10 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_20_0 = column_r10) === "codeId" ? 1 : tmp_20_0 === "stt" ? 2 : tmp_20_0 === "createdAt" ? 3 : tmp_20_0 === "ngaychot" ? 4 : tmp_20_0 === "khoId" ? 5 : tmp_20_0 === "details" ? 6 : tmp_20_0 === "isActive" ? 7 : 8);
  }
}
function ListChotkhoComponent_For_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0, 33);
    \u0275\u0275template(1, ListChotkhoComponent_For_55_Conditional_1_Template, 1, 0, "th", 37)(2, ListChotkhoComponent_For_55_Conditional_2_Template, 1, 0, "th", 38)(3, ListChotkhoComponent_For_55_td_3_Template, 9, 1, "td", 39);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const column_r10 = ctx.$implicit;
    \u0275\u0275property("matColumnDef", column_r10);
    \u0275\u0275advance();
    \u0275\u0275conditional(column_r10 == "stt" ? 1 : 2);
  }
}
function ListChotkhoComponent_tr_56_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 63);
  }
}
function ListChotkhoComponent_tr_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 64);
    \u0275\u0275listener("click", function ListChotkhoComponent_tr_57_Template_tr_click_0_listener() {
      const row_r15 = \u0275\u0275restoreView(_r14).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.goToDetail(row_r15));
    });
    \u0275\u0275elementEnd();
  }
}
function ListChotkhoComponent_tr_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr", 65)(1, "td", 66);
    \u0275\u0275text(2, "Kh\xF4ng t\xECm th\u1EA5y");
    \u0275\u0275elementEnd()();
  }
}
function ListChotkhoComponent_ng_template_59_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "mat-progress-bar", 75);
    \u0275\u0275elementStart(2, "div", 76);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r3.importProgress);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.importProgress, "% Complete");
  }
}
function ListChotkhoComponent_ng_template_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-dialog-content")(1, "div", 67)(2, "div", 68);
    \u0275\u0275text(3, "Import Excel File");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 69)(5, "input", 70);
    \u0275\u0275listener("change", function ListChotkhoComponent_ng_template_59_Template_input_change_5_listener($event) {
      \u0275\u0275restoreView(_r16);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onFileSelected($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, ListChotkhoComponent_ng_template_59_div_6_Template, 4, 2, "div", 71);
    \u0275\u0275elementStart(7, "div", 72)(8, "button", 73);
    \u0275\u0275listener("click", function ListChotkhoComponent_ng_template_59_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.startImport());
    });
    \u0275\u0275text(9, " Start Import ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 74);
    \u0275\u0275text(11, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r3.importProgress > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", !ctx_r3.selectedFile || ctx_r3.importProgress > 0);
  }
}
function ListChotkhoComponent_ng_template_61_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "mat-progress-bar", 75);
    \u0275\u0275elementStart(2, "div", 76);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r3.exportProgress);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.exportProgress, "% Complete");
  }
}
function ListChotkhoComponent_ng_template_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-dialog-content")(1, "div", 67)(2, "div", 68);
    \u0275\u0275text(3, "Export to Excel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 69)(5, "mat-form-field", 77)(6, "mat-label");
    \u0275\u0275text(7, "Export Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-select", 78);
    \u0275\u0275twoWayListener("valueChange", function ListChotkhoComponent_ng_template_61_Template_mat_select_valueChange_8_listener($event) {
      \u0275\u0275restoreView(_r17);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.exportType, $event) || (ctx_r3.exportType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(9, "mat-option", 79);
    \u0275\u0275text(10, "All Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "mat-option", 80);
    \u0275\u0275text(12, "Filtered Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "mat-option", 81);
    \u0275\u0275text(14, "Selected Items");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(15, ListChotkhoComponent_ng_template_61_div_15_Template, 4, 2, "div", 71);
    \u0275\u0275elementStart(16, "div", 72)(17, "button", 73);
    \u0275\u0275listener("click", function ListChotkhoComponent_ng_template_61_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.startExport());
    });
    \u0275\u0275text(18, " Start Export ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 74);
    \u0275\u0275text(20, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("value", ctx_r3.exportType);
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r3.exportProgress > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.exportProgress > 0);
  }
}
function ListChotkhoComponent_ng_template_63_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "mat-form-field", 77)(2, "mat-label");
    \u0275\u0275text(3, "Backup Type");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-select", 78);
    \u0275\u0275twoWayListener("valueChange", function ListChotkhoComponent_ng_template_63_div_4_Template_mat_select_valueChange_4_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.backupType, $event) || (ctx_r3.backupType = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(5, "mat-option", 82);
    \u0275\u0275text(6, "Full Backup");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-option", 83);
    \u0275\u0275text(8, "Incremental Backup");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "mat-form-field", 77)(10, "mat-label");
    \u0275\u0275text(11, "Backup Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 84);
    \u0275\u0275twoWayListener("ngModelChange", function ListChotkhoComponent_ng_template_63_div_4_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r19);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.backupName, $event) || (ctx_r3.backupName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("value", ctx_r3.backupType);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.backupName);
  }
}
function ListChotkhoComponent_ng_template_63_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 69)(1, "input", 85);
    \u0275\u0275listener("change", function ListChotkhoComponent_ng_template_63_div_5_Template_input_change_1_listener($event) {
      \u0275\u0275restoreView(_r20);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.onBackupFileSelected($event));
    });
    \u0275\u0275elementEnd()();
  }
}
function ListChotkhoComponent_ng_template_63_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69);
    \u0275\u0275element(1, "mat-progress-bar", 75);
    \u0275\u0275elementStart(2, "div", 76);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r3.backupProgress);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.backupProgress, "% Complete");
  }
}
function ListChotkhoComponent_ng_template_63_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-dialog-content")(1, "div", 67)(2, "div", 68);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ListChotkhoComponent_ng_template_63_div_4_Template, 13, 2, "div", 71)(5, ListChotkhoComponent_ng_template_63_div_5_Template, 2, 0, "div", 71)(6, ListChotkhoComponent_ng_template_63_div_6_Template, 4, 2, "div", 71);
    \u0275\u0275elementStart(7, "div", 72)(8, "button", 73);
    \u0275\u0275listener("click", function ListChotkhoComponent_ng_template_63_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.isRestoreMode ? ctx_r3.startRestore() : ctx_r3.startBackup());
    });
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "button", 74);
    \u0275\u0275text(11, "Cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.isRestoreMode ? "Restore Data" : "Create Backup");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.isRestoreMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.isRestoreMode);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.backupProgress > 0);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r3.backupProgress > 0 || ctx_r3.isRestoreMode && !ctx_r3.selectedBackupFile || !ctx_r3.isRestoreMode && !ctx_r3.backupName);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.isRestoreMode ? "Start Restore" : "Start Backup", " ");
  }
}
function ListChotkhoComponent_ng_template_65_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 89)(1, "div", 90)(2, "span", 91);
    \u0275\u0275text(3, "Database");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 92)(5, "mat-icon", 93);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 94);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "div", 90)(10, "span", 91);
    \u0275\u0275text(11, "API Server");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 92)(13, "mat-icon", 93);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span", 94);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(17, "div", 90)(18, "span", 91);
    \u0275\u0275text(19, "Memory Usage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "div", 92)(21, "mat-icon", 93);
    \u0275\u0275text(22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "span", 94);
    \u0275\u0275text(24);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "div", 95)(26, "span", 91);
    \u0275\u0275text(27, "Last Check");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "span", 94);
    \u0275\u0275text(29);
    \u0275\u0275pipe(30, "date");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.healthCheck.database.status === "healthy" ? "bg-green-50" : "bg-red-50");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r3.healthCheck.database.status === "healthy" ? "text-green-500" : "text-red-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.healthCheck.database.status === "healthy" ? "check_circle" : "error", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.healthCheck.database.responseTime, "ms");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.healthCheck.api.status === "healthy" ? "bg-green-50" : "bg-red-50");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r3.healthCheck.api.status === "healthy" ? "text-green-500" : "text-red-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.healthCheck.api.status === "healthy" ? "check_circle" : "error", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.healthCheck.api.responseTime, "ms");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.healthCheck.memory.status === "healthy" ? "bg-green-50" : "bg-yellow-50");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r3.healthCheck.memory.status === "healthy" ? "text-green-500" : "text-yellow-500");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.healthCheck.memory.status === "healthy" ? "check_circle" : "warning", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.healthCheck.memory.usage, "%");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(30, 13, ctx_r3.healthCheck.timestamp, "dd/MM/yyyy HH:mm:ss"));
  }
}
function ListChotkhoComponent_ng_template_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-dialog-content")(1, "div", 86)(2, "div", 68);
    \u0275\u0275text(3, "System Health Status");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, ListChotkhoComponent_ng_template_65_div_4_Template, 31, 16, "div", 87);
    \u0275\u0275elementStart(5, "div", 72)(6, "button", 88);
    \u0275\u0275listener("click", function ListChotkhoComponent_ng_template_65_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.checkSystemHealth());
    });
    \u0275\u0275text(7, " Refresh Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 74);
    \u0275\u0275text(9, "Close");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r3.healthCheck);
  }
}
var ListChotkhoComponent = class _ListChotkhoComponent {
  displayedColumns = [];
  ColumnName = {
    stt: "#",
    codeId: "M\xE3 ch\u1ED1t kho",
    title: "Ti\xEAu \u0111\u1EC1",
    // khoId: 'Kho',
    ngaychot: "Ng\xE0y ch\u1ED1t",
    ghichu: "Ghi ch\xFA",
    // isActive: 'Trạng thái',
    createdAt: "Ng\xE0y t\u1EA1o"
    // order: 'Thứ tự',
    // details: 'Số SP'
  };
  FilterColumns = JSON.parse(localStorage.getItem("ChotkhoColFilter") || "[]");
  Columns = [];
  paginator;
  sort;
  drawer;
  _ChotkhoService = inject(ChotkhoService);
  _breakpointObserver = inject(BreakpointObserver);
  _router = inject(Router);
  _dialog = inject(MatDialog);
  _snackBar = inject(MatSnackBar);
  Listchotkho = this._ChotkhoService.ListChotkho;
  page = this._ChotkhoService.page;
  totalPages = this._ChotkhoService.totalPages;
  total = this._ChotkhoService.total;
  pageSize = this._ChotkhoService.pageSize;
  chotkhoId = this._ChotkhoService.chotkhoId;
  isLoading = this._ChotkhoService.isLoading;
  isRefreshing = this._ChotkhoService.isRefreshing;
  lastUpdated = this._ChotkhoService.lastUpdated;
  dataSource = new MatTableDataSource([]);
  EditList = [];
  isSearch = signal(false);
  searchParam = {};
  // Performance tracking
  performanceMetrics = signal({
    loadTime: 0,
    renderTime: 0,
    totalItems: 0,
    lastRefresh: null
  });
  // Dialog-related properties
  selectedFile = null;
  selectedBackupFile = null;
  exportType = "all";
  backupType = "full";
  backupName = "";
  isRestoreMode = false;
  importProgress = 0;
  exportProgress = 0;
  backupProgress = 0;
  healthCheck = null;
  constructor() {
    effect(() => {
      const startTime = performance.now();
      this.dataSource.data = this.Listchotkho();
      this.dataSource.sort = this.sort;
      if (this.paginator) {
        this.paginator.pageIndex = this.page() - 1;
        this.paginator.pageSize = this.pageSize();
        this.paginator.length = this.total();
      }
      const endTime = performance.now();
      this.performanceMetrics.update((metrics) => __spreadProps(__spreadValues({}, metrics), {
        renderTime: endTime - startTime,
        totalItems: this.Listchotkho().length,
        lastRefresh: /* @__PURE__ */ new Date()
      }));
    });
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const startTime = performance.now();
      yield this._ChotkhoService.getAllChotkho(this.searchParam);
      this.displayedColumns = Object.keys(this.ColumnName);
      this.dataSource = new MatTableDataSource(this.Listchotkho());
      this.dataSource.sort = this.sort;
      this.initializeColumns();
      this.setupDrawer();
      const endTime = performance.now();
      this.performanceMetrics.update((metrics) => __spreadProps(__spreadValues({}, metrics), {
        loadTime: endTime - startTime
      }));
    });
  }
  openRulesConfigDialog() {
    this._dialog.open(ChotkhoRulesDialogComponent, {
      width: "1200px",
      maxWidth: "96vw",
      maxHeight: "92vh",
      disableClose: false
    });
  }
  initializeColumns() {
    this.Columns = Object.entries(this.ColumnName).map(([key, value]) => ({ key, value, isShow: true }));
    this.FilterColumns = this.FilterColumns.length ? this.FilterColumns : this.Columns;
    localStorage.setItem("ChotkhoColFilter", JSON.stringify(this.FilterColumns));
    this.displayedColumns = this.FilterColumns.filter((col) => col.isShow).map((col) => col.key);
    this.ColumnName = this.FilterColumns.reduce((acc, { key, value, isShow }) => isShow ? __spreadProps(__spreadValues({}, acc), { [key]: value }) : acc, {});
  }
  applyFilter(event) {
    const filterValue = event.target.value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  getUpdatedCodeIds() {
    return __async(this, null, function* () {
      yield this._ChotkhoService.getUpdatedCodeIds();
    });
  }
  setupDrawer() {
    this._breakpointObserver.observe([Breakpoints.Handset]).subscribe((result) => {
      if (result.matches) {
        this.drawer.mode = "over";
      } else {
        this.drawer.mode = "over";
      }
    });
  }
  toggleColumn(item) {
    const column = this.FilterColumns.find((v) => v.key === item.key);
    if (column) {
      column.isShow = !column.isShow;
    }
  }
  FilterHederColumn(list, column) {
    const uniqueList = list.filter((obj, index, self) => index === self.findIndex((t) => t[column] === obj[column]));
    return uniqueList;
  }
  ListFilter = [];
  onOutFilter(event) {
    this.dataSource.data = event;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  updateDisplayedColumns() {
    this.displayedColumns = this.FilterColumns.filter((v) => v.isShow).map((item) => item.key);
    this.ColumnName = this.FilterColumns.reduce((obj, item) => {
      if (item.isShow)
        obj[item.key] = item.value;
      return obj;
    }, {});
    localStorage.setItem("ChotkhoColFilter", JSON.stringify(this.FilterColumns));
  }
  doFilterColumns(event) {
    const query = event.target.value.toLowerCase();
    this.FilterColumns = this.Columns.filter((v) => v.value.toLowerCase().includes(query));
  }
  create() {
    this.drawer.open();
    this._router.navigate(["admin/chotkho", "new"]);
  }
  CheckSelect(item) {
    return this.EditList.some((v) => v.id === item.id) ? true : false;
  }
  openDeleteDialog(template) {
    const dialogDeleteRef = this._dialog.open(template, {
      hasBackdrop: true,
      disableClose: true
    });
    dialogDeleteRef.afterClosed().subscribe((result) => {
      if (result === "true") {
        this.DeleteListItem();
      }
    });
  }
  DeleteListItem() {
    return __async(this, null, function* () {
      if (!this.EditList?.length) {
        this._snackBar.open("Kh\xF4ng c\xF3 m\u1EE5c n\xE0o \u0111\u01B0\u1EE3c ch\u1ECDn \u0111\u1EC3 x\xF3a", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-warning"]
        });
        return;
      }
      this.isLoading.set(true);
      try {
        let successCount = 0;
        let errorCount = 0;
        for (const item of this.EditList) {
          try {
            yield this._ChotkhoService.deleteChotkho(item.id);
            successCount++;
          } catch (error) {
            console.error("Error deleting item:", error);
            errorCount++;
          }
        }
        this._snackBar.open(`X\xF3a th\xE0nh c\xF4ng ${successCount} ch\u1ED7 kho${errorCount > 0 ? `, ${errorCount} l\u1ED7i` : ""}`, "", {
          duration: 3e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-success"]
        });
        this.EditList = [];
        yield this._ChotkhoService.getAllChotkho(this.searchParam);
      } catch (error) {
        console.error("Error during bulk delete:", error);
        this._snackBar.open(`L\u1ED7i khi x\xF3a: ${error.message}`, "", {
          duration: 3e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      } finally {
        this.isLoading.set(false);
      }
    });
  }
  AddToEdit(item) {
    const existingItem = this.EditList.find((v) => v.id === item.id);
    if (existingItem) {
      this.EditList = this.EditList.filter((v) => v.id !== item.id);
    } else {
      this.EditList.push(item);
    }
  }
  CheckItemInEdit(item) {
    return this.EditList.some((v) => v.id === item.id);
  }
  goToDetail(item) {
    this.drawer.open();
    this._ChotkhoService.setChotkhoId(item.id);
    this._router.navigate(["admin/chotkho", item.id]);
  }
  trackByFn(index, item) {
    return item.id;
  }
  // Phương thức xuất báo cáo
  generateReport() {
    return __async(this, null, function* () {
      const statistics = yield this._ChotkhoService.getStatistics();
      if (statistics) {
        const report = yield this._ChotkhoService.generateReport({
          dateFrom: new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3).toISOString(),
          dateTo: (/* @__PURE__ */ new Date()).toISOString(),
          format: "json"
        });
        if (report) {
          this._snackBar.open("B\xE1o c\xE1o \u0111\xE3 \u0111\u01B0\u1EE3c t\u1EA1o th\xE0nh c\xF4ng", "", {
            duration: 2e3,
            horizontalPosition: "end",
            verticalPosition: "top",
            panelClass: ["snackbar-success"]
          });
          const blob = new Blob([JSON.stringify(report, null, 2)], {
            type: "application/json"
          });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `bao-cao-chot-kho-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`;
          a.click();
          window.URL.revokeObjectURL(url);
        }
      }
    });
  }
  // Phương thức cập nhật hàng loạt trạng thái
  bulkUpdateStatus(status) {
    return __async(this, null, function* () {
      if (this.EditList.length === 0) {
        this._snackBar.open("Vui l\xF2ng ch\u1ECDn \xEDt nh\u1EA5t m\u1ED9t m\u1EE5c", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-warning"]
        });
        return;
      }
      const ids = this.EditList.map((item) => item.id);
      const success = yield this._ChotkhoService.bulkUpdateStatus(ids, status);
      if (success) {
        this.EditList = [];
        this._snackBar.open(`C\u1EADp nh\u1EADt tr\u1EA1ng th\xE1i th\xE0nh c\xF4ng cho ${ids.length} m\u1EE5c`, "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-success"]
        });
      }
    });
  }
  // Phương thức hiển thị thống kê
  showStatistics() {
    return __async(this, null, function* () {
      const stats = yield this._ChotkhoService.getStatistics();
      if (stats) {
        const message = `
        T\u1ED5ng s\u1ED1: ${stats.total}
        \u0110ang ho\u1EA1t \u0111\u1ED9ng: ${stats.active}
        Kh\xF4ng ho\u1EA1t \u0111\u1ED9ng: ${stats.inactive}
        Ch\xEAnh l\u1EC7ch trung b\xECnh: ${stats.averageChenhLech?.toFixed(3) || 0}
      `;
        this._snackBar.open(message, "\u0110\xF3ng", {
          duration: 5e3,
          horizontalPosition: "center",
          verticalPosition: "top",
          panelClass: ["snackbar-info"]
        });
      }
    });
  }
  // Phương thức tìm kiếm nâng cao
  advancedSearch(criteria) {
    return __async(this, null, function* () {
      this.searchParam = __spreadValues(__spreadValues({}, this.searchParam), criteria);
      yield this._ChotkhoService.getAllChotkho(this.searchParam);
    });
  }
  // Phương thức refresh dữ liệu
  refreshData() {
    return __async(this, null, function* () {
      this.isSearch.set(false);
      this.searchParam = {};
      this.EditList = [];
      yield this._ChotkhoService.getAllChotkho();
      this._snackBar.open("D\u1EEF li\u1EC7u \u0111\xE3 \u0111\u01B0\u1EE3c l\xE0m m\u1EDBi", "", {
        duration: 1e3,
        horizontalPosition: "end",
        verticalPosition: "top",
        panelClass: ["snackbar-success"]
      });
    });
  }
  // Phương thức làm mới dữ liệu thông minh
  smartRefresh() {
    return __async(this, null, function* () {
      this.isSearch.set(false);
      this.searchParam = {};
      this.EditList = [];
      const loadingSnackBar = this._snackBar.open("\u0110ang c\u1EADp nh\u1EADt d\u1EEF li\u1EC7u...", "", {
        duration: 0,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: ["snackbar-info"]
      });
      try {
        yield this._ChotkhoService.getAllChotkho();
        loadingSnackBar.dismiss();
        this._snackBar.open("D\u1EEF li\u1EC7u \u0111\xE3 \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt", "", {
          duration: 1e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-success"]
        });
      } catch (error) {
        loadingSnackBar.dismiss();
        this._snackBar.open("L\u1ED7i c\u1EADp nh\u1EADt d\u1EEF li\u1EC7u", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
    });
  }
  // Phương thức import Excel
  importExcel(event) {
    return __async(this, null, function* () {
      const file = event.target.files[0];
      if (!file)
        return;
      const loadingSnackBar = this._snackBar.open("\u0110ang import d\u1EEF li\u1EC7u...", "", {
        duration: 0,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: ["snackbar-info"]
      });
      try {
        const result = yield this._ChotkhoService.importFromExcel(file, {
          validateData: true,
          skipDuplicates: true
        });
        loadingSnackBar.dismiss();
        if (result) {
          this._snackBar.open(`Import th\xE0nh c\xF4ng ${result.successCount}/${result.totalCount} b\u1EA3n ghi`, "", {
            duration: 3e3,
            horizontalPosition: "end",
            verticalPosition: "top",
            panelClass: ["snackbar-success"]
          });
        }
      } catch (error) {
        loadingSnackBar.dismiss();
        this._snackBar.open("L\u1ED7i import file", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
      event.target.value = "";
    });
  }
  // Phương thức backup
  createBackup(type = "full") {
    return __async(this, null, function* () {
      const loadingSnackBar = this._snackBar.open("\u0110ang t\u1EA1o backup...", "", {
        duration: 0,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: ["snackbar-info"]
      });
      try {
        const success = yield this._ChotkhoService.backupData(type);
        loadingSnackBar.dismiss();
        if (success) {
          this._snackBar.open("Backup th\xE0nh c\xF4ng", "", {
            duration: 2e3,
            horizontalPosition: "end",
            verticalPosition: "top",
            panelClass: ["snackbar-success"]
          });
        }
      } catch (error) {
        loadingSnackBar.dismiss();
        this._snackBar.open("L\u1ED7i t\u1EA1o backup", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
    });
  }
  // Phương thức tối ưu hóa
  optimizeSystem() {
    return __async(this, null, function* () {
      const loadingSnackBar = this._snackBar.open("\u0110ang t\u1ED1i \u01B0u h\xF3a h\u1EC7 th\u1ED1ng...", "", {
        duration: 0,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: ["snackbar-info"]
      });
      try {
        const result = yield this._ChotkhoService.optimizePerformance();
        loadingSnackBar.dismiss();
        if (result) {
          this._snackBar.open(`T\u1ED1i \u01B0u h\xF3a th\xE0nh c\xF4ng! C\u1EA3i thi\u1EC7n hi\u1EC7u su\u1EA5t`, "", {
            duration: 3e3,
            horizontalPosition: "end",
            verticalPosition: "top",
            panelClass: ["snackbar-success"]
          });
        }
      } catch (error) {
        loadingSnackBar.dismiss();
        this._snackBar.open("L\u1ED7i t\u1ED1i \u01B0u h\xF3a", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
    });
  }
  // Phương thức kiểm tra sức khỏe hệ thống
  checkSystemHealth() {
    return __async(this, null, function* () {
      try {
        const health = yield this._ChotkhoService.getSystemHealth();
        if (health) {
          const message = `
\u{1F3E5} S\u1EE8C KH\u1ECEE H\u1EC6 TH\u1ED0NG:
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F4BE} Database: ${health.database?.status || "OK"}
\u{1F504} API: ${health.api?.responseTime || "< 100"}ms
\u{1F4CA} Memory: ${health.memory?.usage || "< 80"}%
\u{1F50B} CPU: ${health.cpu?.usage || "< 60"}%
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
        `;
          this._snackBar.open(message, "\u0110\xF3ng", {
            duration: 8e3,
            horizontalPosition: "center",
            verticalPosition: "top",
            panelClass: ["snackbar-info"]
          });
        }
      } catch (error) {
        this._snackBar.open("Kh\xF4ng th\u1EC3 ki\u1EC3m tra s\u1EE9c kh\u1ECFe h\u1EC7 th\u1ED1ng", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
    });
  }
  // Phương thức tạo mẫu import
  downloadImportTemplate(type = "standard") {
    return __async(this, null, function* () {
      try {
        const success = yield this._ChotkhoService.generateImportTemplate(type);
        if (success) {
          this._snackBar.open("\u0110\xE3 t\u1EA3i xu\u1ED1ng m\u1EABu import", "", {
            duration: 2e3,
            horizontalPosition: "end",
            verticalPosition: "top",
            panelClass: ["snackbar-success"]
          });
        }
      } catch (error) {
        this._snackBar.open("L\u1ED7i t\u1EA3i m\u1EABu import", "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
    });
  }
  // Phương thức export dữ liệu nâng cao
  exportAdvanced(format = "excel") {
    return __async(this, null, function* () {
      const loadingSnackBar = this._snackBar.open(`\u0110ang export ${format.toUpperCase()}...`, "", {
        duration: 0,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: ["snackbar-info"]
      });
      try {
        const success = yield this._ChotkhoService.exportData(format, __spreadProps(__spreadValues({}, this.searchParam), {
          selectedIds: this.EditList.map((item) => item.id),
          includeDetails: true
        }));
        loadingSnackBar.dismiss();
        if (success) {
          this._snackBar.open(`Export ${format.toUpperCase()} th\xE0nh c\xF4ng`, "", {
            duration: 2e3,
            horizontalPosition: "end",
            verticalPosition: "top",
            panelClass: ["snackbar-success"]
          });
        }
      } catch (error) {
        loadingSnackBar.dismiss();
        this._snackBar.open(`L\u1ED7i export ${format.toUpperCase()}`, "", {
          duration: 2e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: ["snackbar-error"]
        });
      }
    });
  }
  // Phương thức kiểm tra chênh lệch thông minh
  smartCheckChenhLech() {
    return __async(this, null, function* () {
      if (!this.validateBeforeAction(this.EditList, "ki\u1EC3m tra ch\xEAnh l\u1EC7ch")) {
        return;
      }
      const loadingSnackBar = this._snackBar.open("\u0110ang ki\u1EC3m tra ch\xEAnh l\u1EC7ch...", "", {
        duration: 0,
        horizontalPosition: "center",
        verticalPosition: "top",
        panelClass: ["snackbar-info"]
      });
      try {
        const results = [];
        for (const item of this.EditList) {
          const result = yield this._ChotkhoService.smartCheckChenhLech(item.id);
          if (result) {
            results.push(result);
          }
        }
        loadingSnackBar.dismiss();
        const totalChenhLech = results.reduce((sum, r) => sum + (r.chenhLech || 0), 0);
        this._snackBar.open(`Ki\u1EC3m tra ho\xE0n t\u1EA5t. T\u1ED5ng ch\xEAnh l\u1EC7ch: ${totalChenhLech}`, "", {
          duration: 3e3,
          horizontalPosition: "end",
          verticalPosition: "top",
          panelClass: totalChenhLech === 0 ? ["snackbar-success"] : ["snackbar-warning"]
        });
        yield this.smartRefresh();
      } catch (error) {
        loadingSnackBar.dismiss();
        this.handleOperationError("ki\u1EC3m tra ch\xEAnh l\u1EC7ch", error);
      }
    });
  }
  // Phương thức xử lý lỗi thông minh
  handleOperationError(operation, error) {
    console.error(`L\u1ED7i ${operation}:`, error);
    this._snackBar.open(`C\xF3 l\u1ED7i x\u1EA3y ra khi ${operation}`, "Th\u1EED l\u1EA1i", {
      duration: 5e3,
      horizontalPosition: "end",
      verticalPosition: "top",
      panelClass: ["snackbar-error"]
    }).onAction().subscribe(() => {
      this.smartRefresh();
    });
  }
  // Phương thức validate before action
  validateBeforeAction(items, action) {
    if (items.length === 0) {
      this._snackBar.open(`Vui l\xF2ng ch\u1ECDn \xEDt nh\u1EA5t m\u1ED9t m\u1EE5c \u0111\u1EC3 ${action}`, "", {
        duration: 2e3,
        horizontalPosition: "end",
        verticalPosition: "top",
        panelClass: ["snackbar-warning"]
      });
      return false;
    }
    return true;
  }
  // Phương thức cập nhật pageSize thông minh
  onPageSizeChange(size, menuHienthi) {
    const maxSize = this.total();
    const finalSize = size > maxSize ? maxSize : size;
    if (size > maxSize) {
      this._snackBar.open(`S\u1ED1 l\u01B0\u1EE3ng t\u1ED1i \u0111a ${maxSize}`, "", {
        duration: 1e3,
        horizontalPosition: "end",
        verticalPosition: "top",
        panelClass: ["snackbar-warning"]
      });
    }
    this._ChotkhoService.pageSize.set(finalSize);
    this._ChotkhoService.page.set(1);
    this._ChotkhoService.getAllChotkho(this.searchParam);
    menuHienthi.closeMenu();
  }
  // Phương thức chuyển trang được tối ưu
  onPreviousPage() {
    return __async(this, null, function* () {
      if (this.page() > 1) {
        this._ChotkhoService.page.set(this.page() - 1);
        yield this._ChotkhoService.getAllChotkho(this.searchParam);
      }
    });
  }
  onNextPage() {
    return __async(this, null, function* () {
      if (this.page() < this.totalPages()) {
        this._ChotkhoService.page.set(this.page() + 1);
        yield this._ChotkhoService.getAllChotkho(this.searchParam);
      }
    });
  }
  // Enhanced dialog methods for template compatibility
  onFileSelected(event) {
    const file = event.target.files[0];
    if (file && (file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || file.type === "application/vnd.ms-excel")) {
      this.selectedFile = file;
    } else {
      this._snackBar.open("Please select a valid Excel file (.xlsx or .xls)", "Close", { duration: 3e3 });
    }
  }
  onBackupFileSelected(event) {
    const file = event.target.files[0];
    if (file && file.name.endsWith(".backup")) {
      this.selectedBackupFile = file;
    } else {
      this._snackBar.open("Please select a valid backup file (.backup)", "Close", { duration: 3e3 });
    }
  }
  // Enhanced import method with progress
  startImport() {
    return __async(this, null, function* () {
      if (!this.selectedFile)
        return;
      this.importProgress = 0;
      const progressInterval = setInterval(() => {
        this.importProgress += 5;
        if (this.importProgress >= 95) {
          clearInterval(progressInterval);
        }
      }, 100);
      try {
        yield this._ChotkhoService.importFromExcel(this.selectedFile, {});
        this.importProgress = 100;
        setTimeout(() => {
          this.importProgress = 0;
          this.selectedFile = null;
          this._dialog.closeAll();
        }, 500);
      } catch (error) {
        clearInterval(progressInterval);
        this.importProgress = 0;
        this.handleOperationError("Import failed", error);
      }
    });
  }
  // Enhanced export method with progress  
  startExport() {
    return __async(this, null, function* () {
      this.exportProgress = 0;
      const progressInterval = setInterval(() => {
        this.exportProgress += 8;
        if (this.exportProgress >= 95) {
          clearInterval(progressInterval);
        }
      }, 150);
      try {
        yield this.exportExcel();
        this.exportProgress = 100;
        setTimeout(() => {
          this.exportProgress = 0;
          this._dialog.closeAll();
        }, 500);
      } catch (error) {
        clearInterval(progressInterval);
        this.exportProgress = 0;
        this.handleOperationError("Export failed", error);
      }
    });
  }
  // Enhanced backup method with progress
  startBackup() {
    return __async(this, null, function* () {
      if (!this.backupName) {
        this._snackBar.open("Please enter a backup name", "Close", { duration: 3e3 });
        return;
      }
      this.backupProgress = 0;
      const progressInterval = setInterval(() => {
        this.backupProgress += 6;
        if (this.backupProgress >= 95) {
          clearInterval(progressInterval);
        }
      }, 200);
      try {
        yield this._ChotkhoService.backupData(this.backupType);
        this.backupProgress = 100;
        setTimeout(() => {
          this.backupProgress = 0;
          this.backupName = "";
          this._dialog.closeAll();
        }, 500);
      } catch (error) {
        clearInterval(progressInterval);
        this.backupProgress = 0;
        this.handleOperationError("Backup failed", error);
      }
    });
  }
  // Enhanced restore method with progress
  startRestore() {
    return __async(this, null, function* () {
      if (!this.selectedBackupFile) {
        this._snackBar.open("Please select a backup file", "Close", { duration: 3e3 });
        return;
      }
      this.backupProgress = 0;
      const progressInterval = setInterval(() => {
        this.backupProgress += 7;
        if (this.backupProgress >= 95) {
          clearInterval(progressInterval);
        }
      }, 180);
      try {
        yield this._ChotkhoService.restoreFromBackup(this.selectedBackupFile);
        this.backupProgress = 100;
        setTimeout(() => {
          this.backupProgress = 0;
          this.selectedBackupFile = null;
          this._dialog.closeAll();
        }, 500);
      } catch (error) {
        clearInterval(progressInterval);
        this.backupProgress = 0;
        this.handleOperationError("Restore failed", error);
      }
    });
  }
  // Export method implementation
  exportExcel() {
    return __async(this, null, function* () {
      try {
        let dataToExport = [];
        switch (this.exportType) {
          case "all":
            dataToExport = this.Listchotkho();
            break;
          case "filtered":
            dataToExport = this.dataSource.filteredData;
            break;
          case "selected":
            dataToExport = this.EditList;
            break;
          default:
            dataToExport = this.Listchotkho();
        }
        yield this._ChotkhoService.exportData("excel", { data: dataToExport });
        this._snackBar.open("Export completed successfully", "Close", { duration: 3e3 });
      } catch (error) {
        this.handleOperationError("Export failed", error);
      }
    });
  }
  // Clear cache method implementation
  clearAllCacheMethod() {
    return __async(this, null, function* () {
      try {
        if ("caches" in window) {
          const cacheNames = yield caches.keys();
          yield Promise.all(cacheNames.map((name) => caches.delete(name)));
        }
        const keys = Object.keys(localStorage);
        keys.forEach((key) => {
          if (key.includes("chotkho") || key.includes("Chotkho")) {
            localStorage.removeItem(key);
          }
        });
        yield this.smartRefresh();
        this._snackBar.open("Cache cleared successfully", "Close", { duration: 3e3 });
      } catch (error) {
        this.handleOperationError("Clear cache failed", error);
      }
    });
  }
  // Method aliases for template compatibility  
  importFromExcel() {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".xlsx,.xls";
    fileInput.onchange = (event) => this.importExcel(event);
    fileInput.click();
  }
  exportToExcel() {
    this.exportAdvanced("excel");
  }
  restoreFromBackup() {
    this.isRestoreMode = true;
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".backup";
    fileInput.onchange = (event) => {
      this.onBackupFileSelected(event);
      if (this.selectedBackupFile) {
        this.startRestore();
      }
    };
    fileInput.click();
  }
  clearAllCache() {
    this.clearAllCacheMethod();
  }
  /**
   * Toggle all items selection
   */
  ToggleAll() {
    if (this.EditList.length === this.dataSource.filteredData.length) {
      this.EditList = [];
    } else {
      this.EditList = [...this.dataSource.filteredData];
    }
  }
  static \u0275fac = function ListChotkhoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ListChotkhoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ListChotkhoComponent, selectors: [["app-listchotkho"]], viewQuery: function ListChotkhoComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(MatPaginator, 5);
      \u0275\u0275viewQuery(MatSort, 5);
      \u0275\u0275viewQuery(_c0, 7);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.paginator = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.sort = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.drawer = _t.first);
    }
  }, decls: 67, vars: 17, consts: [["drawer", ""], ["menuHienthi", "matMenuTrigger"], ["menu1", "matMenu"], ["ImportDialog", ""], ["ExportDialog", ""], ["BackupDialog", ""], ["HealthDialog", ""], ["menu", "matMenu"], ["autosize", "", 1, "w-full", "h-full"], ["mode", "over", 1, "flex", "flex-col", "!w-full", "h-full", 3, "position"], [1, "flex", "flex-col", "space-y-2", "h-screen-16", "w-full", "p-2"], [1, "p-2", "cursor-pointer", "w-full", "relative", "flex", "lg:flex-row", "lg:space-y-2", "space-y-0", "flex-col", "space-x-2", "justify-between", "items-center", "bg-white", "rounded-lg"], [1, "w-full", "flex", "flex-col", "gap-2", "lg:flex-row", "lg:items-center", "lg:justify-between"], [1, "flex", "flex-row", "space-x-2", "items-center"], [1, "relative", "w-full"], ["type", "text", "placeholder", "T\xECm Ki\u1EBFm...", 1, "block", "w-full", "pl-10", "pr-4", "py-2", "text-gray-700", "bg-white", "border", "border-gray-300", "rounded-lg", "focus:border-blue-400", "focus:ring-blue-400", "focus:outline-none", "focus:ring", "focus:ring-opacity-40", 3, "keyup"], [1, "absolute", "inset-y-0", "left-0", "flex", "items-center", "pl-3", "pointer-events-none"], [1, "material-symbols-outlined", "text-gray-500"], ["mat-stroked-button", "", "color", "primary", "matTooltip", "C\u1EA5u h\xECnh quy t\u1EAFc ch\u1ED1t kho", 1, "whitespace-nowrap", 3, "click"], [1, "ml-1", "text-xs", "font-semibold"], [1, "w-full", "flex", "flex-row", "space-x-4", "justify-end", "items-center"], [1, "flex", "items-center", "text-center"], [1, "flex", "items-center", "justify-center"], [1, "flex", "flex-row", "space-x-2", "justify-center", "items-center"], [1, "font-bold", "text-blue-600", 3, "matMenuTriggerFor"], [1, "w-full", "flex", "flex-row", "space-x-2", "p-4", 3, "click"], ["appearance", "outline", "subscriptSizing", "dynamic"], ["matInput", "", "placeholder", "Vui l\xF2ng Nh\u1EADp S\u1ED1 L\u01B0\u1EE3ng", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["mat-icon-button", "", "color", "primary", 3, "click"], [1, "flex", "flex-row", "items-center"], ["mat-icon-button", "", "color", "primary", 3, "click", "disabled"], [1, "w-full", "h-full", "overflow-auto"], ["mat-table", "", "matSort", "", 1, "!border", "w-full", "cursor-pointer", 3, "dataSource"], [3, "matColumnDef"], ["mat-header-row", "", 4, "matHeaderRowDef", "matHeaderRowDefSticky"], ["mat-row", "", "class", "hover:bg-slate-100 cursor-pointer", 3, "click", 4, "matRowDef", "matRowDefColumns"], ["class", "mat-row border", 4, "matNoDataRow"], ["mat-header-cell", "", 1, "flex", "!border", "!bg-slate-100", "justify-center"], ["mat-header-cell", "", "mat-sort-header", "", 1, "!border", "whitespace-nowrap", "!bg-slate-100"], ["class", "border", "mat-cell", "", 4, "matCellDef"], ["class", "flex !border !bg-slate-100 justify-center", "mat-header-cell", "", 4, "matHeaderCellDef"], ["matTooltip", "\u1EA8n hi\u1EC7n c\u1ED9t", "mat-icon-button", "", "color", "primary", 3, "matMenuTriggerFor"], [1, "flex", "flex-row", "space-x-2", "items-center", "p-4"], ["appearance", "outline", "subscriptSizing", "dynamic", 1, "w-full"], ["matInput", "", "placeholder", "T\xECm Ki\u1EBFm", 3, "input", "click"], ["matPrefix", ""], [1, "flex", "flex-col", "max-h-80", "overflow-auto"], ["mat-menu-item", "", 3, "disabled"], ["mat-menu-item", ""], ["mat-menu-item", "", 3, "click", "disabled"], ["mat-menu-item", "", 3, "click"], ["class", "!border whitespace-nowrap !bg-slate-100", "mat-header-cell", "", "mat-sort-header", "", 4, "matHeaderCellDef"], [1, "max-w-40", "line-clamp-4", "me-4"], [3, "OutFilter", "icon", "ListItem", "fieldsearch", "ListFilter", "filterItem"], ["mat-cell", "", 1, "border"], [1, "max-w-40", "line-clamp-4", "font-bold", "text-blue-600"], [1, "flex", "justify-center", "items-center", "font-bold", "text-blue-600"], [1, "max-w-40", "line-clamp-4"], [1, "max-w-40", "line-clamp-4", "text-center"], [1, "max-w-40", "line-clamp-4", "font-bold", "text-blue-600", 3, "click"], [1, "bg-blue-100", "text-blue-800"], [1, "text-green-500"], [1, "text-red-500"], ["mat-header-row", ""], ["mat-row", "", 1, "hover:bg-slate-100", "cursor-pointer", 3, "click"], [1, "mat-row", "border"], ["colspan", "4", 1, "mat-cell", "p-4"], [1, "flex", "flex-col", "space-y-4", "min-w-80"], [1, "font-bold", "text-center"], [1, "flex", "flex-col", "space-y-2"], ["type", "file", "accept", ".xlsx,.xls", 1, "block", "w-full", "text-sm", "text-gray-500", "file:mr-4", "file:py-2", "file:px-4", "file:rounded-full", "file:border-0", "file:text-sm", "file:font-semibold", "file:bg-blue-50", "file:text-blue-700", "hover:file:bg-blue-100", 3, "change"], ["class", "flex flex-col space-y-2", 4, "ngIf"], [1, "flex", "flex-row", "space-x-2", "justify-center"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], ["mat-flat-button", "", "color", "warn", "mat-dialog-close", ""], ["mode", "determinate", 3, "value"], [1, "text-sm", "text-center"], ["appearance", "outline"], [3, "valueChange", "value"], ["value", "all"], ["value", "filtered"], ["value", "selected"], ["value", "full"], ["value", "incremental"], ["matInput", "", "placeholder", "Enter backup name", 3, "ngModelChange", "ngModel"], ["type", "file", "accept", ".backup", 1, "block", "w-full", "text-sm", "text-gray-500", "file:mr-4", "file:py-2", "file:px-4", "file:rounded-full", "file:border-0", "file:text-sm", "file:font-semibold", "file:bg-green-50", "file:text-green-700", "hover:file:bg-green-100", 3, "change"], [1, "flex", "flex-col", "space-y-4", "min-w-96"], ["class", "flex flex-col space-y-3", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "flex", "flex-col", "space-y-3"], [1, "flex", "justify-between", "items-center", "p-2", "rounded", 3, "ngClass"], [1, "font-medium"], [1, "flex", "items-center", "space-x-2"], [3, "ngClass"], [1, "text-sm"], [1, "flex", "justify-between", "items-center", "p-2", "rounded", "bg-blue-50"]], template: function ListChotkhoComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "mat-drawer-container", 8)(1, "mat-drawer", 9, 0);
      \u0275\u0275element(3, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 10)(5, "div", 11)(6, "div", 12)(7, "div", 13)(8, "div", 14)(9, "input", 15);
      \u0275\u0275listener("keyup", function ListChotkhoComponent_Template_input_keyup_9_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.applyFilter($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div", 16)(11, "span", 17);
      \u0275\u0275text(12, "search");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "button", 18);
      \u0275\u0275listener("click", function ListChotkhoComponent_Template_button_click_13_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.openRulesConfigDialog());
      });
      \u0275\u0275elementStart(14, "mat-icon");
      \u0275\u0275text(15, "tune");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "span", 19);
      \u0275\u0275text(17, "Quy T\u1EAFc Ch\u1ED1t Kho");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(18, "div", 20)(19, "div", 21)(20, "strong");
      \u0275\u0275text(21);
      \u0275\u0275elementEnd();
      \u0275\u0275text(22, " - ");
      \u0275\u0275elementStart(23, "strong");
      \u0275\u0275text(24);
      \u0275\u0275elementEnd();
      \u0275\u0275text(25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 22)(27, "span");
      \u0275\u0275text(28);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "span");
      \u0275\u0275text(30, "Trang");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 23)(32, "span", 24, 1);
      \u0275\u0275text(34);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "mat-menu", null, 2)(37, "div", 25);
      \u0275\u0275listener("click", function ListChotkhoComponent_Template_div_click_37_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView($event.stopPropagation());
      });
      \u0275\u0275elementStart(38, "mat-form-field", 26)(39, "mat-label");
      \u0275\u0275text(40, "S\u1ED1 l\u01B0\u1EE3ng");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "input", 27);
      \u0275\u0275twoWayListener("ngModelChange", function ListChotkhoComponent_Template_input_ngModelChange_41_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.pageSize, $event) || (ctx.pageSize = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "button", 28);
      \u0275\u0275listener("click", function ListChotkhoComponent_Template_button_click_42_listener() {
        \u0275\u0275restoreView(_r1);
        const menuHienthi_r2 = \u0275\u0275reference(33);
        return \u0275\u0275resetView(ctx.onPageSizeChange(ctx.pageSize(), menuHienthi_r2));
      });
      \u0275\u0275elementStart(43, "mat-icon");
      \u0275\u0275text(44, "published_with_changes");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(45, "div", 29)(46, "button", 30);
      \u0275\u0275listener("click", function ListChotkhoComponent_Template_button_click_46_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPreviousPage());
      });
      \u0275\u0275elementStart(47, "mat-icon");
      \u0275\u0275text(48, "keyboard_arrow_left");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "button", 30);
      \u0275\u0275listener("click", function ListChotkhoComponent_Template_button_click_49_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onNextPage());
      });
      \u0275\u0275elementStart(50, "mat-icon");
      \u0275\u0275text(51, "keyboard_arrow_right");
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(52, "div", 31)(53, "table", 32);
      \u0275\u0275repeaterCreate(54, ListChotkhoComponent_For_55_Template, 4, 2, "ng-container", 33, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275template(56, ListChotkhoComponent_tr_56_Template, 1, 0, "tr", 34)(57, ListChotkhoComponent_tr_57_Template, 1, 0, "tr", 35)(58, ListChotkhoComponent_tr_58_Template, 3, 0, "tr", 36);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(59, ListChotkhoComponent_ng_template_59_Template, 12, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor)(61, ListChotkhoComponent_ng_template_61_Template, 21, 3, "ng-template", null, 4, \u0275\u0275templateRefExtractor)(63, ListChotkhoComponent_ng_template_63_Template, 12, 6, "ng-template", null, 5, \u0275\u0275templateRefExtractor)(65, ListChotkhoComponent_ng_template_65_Template, 10, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const menu1_r22 = \u0275\u0275reference(36);
      \u0275\u0275advance();
      \u0275\u0275property("position", "end");
      \u0275\u0275advance(20);
      \u0275\u0275textInterpolate((ctx.page() - 1) * ctx.pageSize() + 1);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.page() * ctx.pageSize() > ctx.total() ? ctx.total() : ctx.page() * ctx.pageSize());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" / ", ctx.total(), " m\u1EE5c ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", ctx.page(), "/", ctx.totalPages(), " ");
      \u0275\u0275advance(4);
      \u0275\u0275property("matMenuTriggerFor", menu1_r22);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1("", ctx.pageSize(), " m\u1EE5c");
      \u0275\u0275advance(7);
      \u0275\u0275twoWayProperty("ngModel", ctx.pageSize);
      \u0275\u0275property("ngModelOptions", \u0275\u0275pureFunction0(16, _c1));
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.page() === 1);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", ctx.page() === ctx.totalPages());
      \u0275\u0275advance(4);
      \u0275\u0275property("dataSource", ctx.dataSource);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.displayedColumns);
      \u0275\u0275advance(2);
      \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns)("matHeaderRowDefSticky", true);
      \u0275\u0275advance();
      \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
    }
  }, dependencies: [
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatPrefix,
    MatInputModule,
    MatInput,
    MatTableModule,
    MatTable,
    MatHeaderCellDef,
    MatHeaderRowDef,
    MatColumnDef,
    MatCellDef,
    MatRowDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatNoDataRow,
    MatSortModule,
    MatSort,
    MatSortHeader,
    MatPaginatorModule,
    MatMenuModule,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatSidenavModule,
    MatDrawer,
    MatDrawerContainer,
    RouterOutlet,
    MatIconModule,
    MatIcon,
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatSelectModule,
    MatSelect,
    MatOption,
    CommonModule,
    NgClass,
    NgIf,
    DatePipe,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    MatTooltipModule,
    MatTooltip,
    MatDialogModule,
    MatDialogClose,
    MatDialogContent,
    MatChipsModule,
    MatChip,
    SearchfilterComponent,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatProgressBar,
    MatCheckboxModule
  ], encapsulation: 2, changeDetection: 0 });
};
__decorate([
  Debounce(500)
], ListChotkhoComponent.prototype, "applyFilter", null);
__decorate([
  memoize()
], ListChotkhoComponent.prototype, "FilterHederColumn", null);
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ListChotkhoComponent, { className: "ListChotkhoComponent", filePath: "src/app/admin/chotkho/listchotkho/listchotkho.ts", lineNumber: 56 });
})();

export {
  ChotkhoRulesDialogComponent,
  ListChotkhoComponent
};
//# sourceMappingURL=chunk-BF2XIXCE.mjs.map
