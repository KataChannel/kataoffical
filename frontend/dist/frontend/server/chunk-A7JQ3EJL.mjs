import './polyfills.server.mjs';
import {
  MatProgressSpinner,
  MatProgressSpinnerModule
} from "./chunk-KJH76OSC.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-U25A76WN.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-VOLHFDBH.mjs";
import {
  StorageService
} from "./chunk-A5AQV4K7.mjs";
import {
  environment
} from "./chunk-OWHCCJ6T.mjs";
import {
  MatSnackBar
} from "./chunk-AF3EHXCM.mjs";
import "./chunk-LOJIWTVC.mjs";
import {
  MatButton,
  MatButtonModule
} from "./chunk-K6ADGRHN.mjs";
import "./chunk-VMLPK7VD.mjs";
import "./chunk-RILUB63S.mjs";
import "./chunk-AJDW274Y.mjs";
import {
  CommonModule,
  NgClass,
  NgIf
} from "./chunk-UP6A7POK.mjs";
import {
  ChangeDetectorRef,
  inject,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-I6KZCWLZ.mjs";
import "./chunk-QS2IQGEQ.mjs";
import {
  __async,
  __spreadValues
} from "./chunk-FMEBT56H.mjs";

// src/app/admin/settings/company-settings/company-settings.component.ts
function CompanySettingsComponent_mat_spinner_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "mat-spinner", 14);
  }
}
function CompanySettingsComponent_mat_icon_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 15);
    \u0275\u0275text(1, "save");
    \u0275\u0275elementEnd();
  }
}
function CompanySettingsComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275element(1, "mat-spinner", 17);
    \u0275\u0275elementStart(2, "span", 18);
    \u0275\u0275text(3, "\u0110ang t\u1EA3i c\u1EA5u h\xECnh th\xF4ng tin c\xF4ng ty...");
    \u0275\u0275elementEnd()();
  }
}
function CompanySettingsComponent_div_22_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 31)(1, "div", 32)(2, "span", 33);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 34);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div")(7, "label", 35);
    \u0275\u0275text(8, "T\xEAn C\xF4ng Ty (D\xF2ng 1 in \u0111\u1EADm to)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 36);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_9_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.companyName, $event) || (currentProfile_r4.companyName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div")(11, "label", 37);
    \u0275\u0275text(12, "H\u1EE3p T\xE1c X\xE3 / \u0110\u01A1n V\u1ECB Tr\u1EF1c Thu\u1ED9c (D\xF2ng 2)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 38);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_13_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.subName, $event) || (currentProfile_r4.subName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 39)(15, "div", 33);
    \u0275\u0275text(16, "\u0110\u1ECBa ch\u1EC9 & Nh\xE3n hi\u1EC3n th\u1ECB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 40)(18, "div", 41)(19, "label", 37);
    \u0275\u0275text(20, "Nh\xE3n d\xF2ng 1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 42);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_21_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.labelHtx, $event) || (currentProfile_r4.labelHtx = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 43)(23, "label", 37);
    \u0275\u0275text(24, "\u0110\u1ECBa ch\u1EC9 d\xF2ng 1");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 44);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_25_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.addressHtx, $event) || (currentProfile_r4.addressHtx = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 40)(27, "div", 41)(28, "label", 37);
    \u0275\u0275text(29, "Nh\xE3n d\xF2ng 2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "input", 45);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_30_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.labelOffice, $event) || (currentProfile_r4.labelOffice = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 43)(32, "label", 37);
    \u0275\u0275text(33, "\u0110\u1ECBa ch\u1EC9 d\xF2ng 2");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "input", 46);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_34_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.addressOffice, $event) || (currentProfile_r4.addressOffice = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(35, "div", 40)(36, "div", 41)(37, "label", 37);
    \u0275\u0275text(38, "Nh\xE3n d\xF2ng 3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "input", 47);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_39_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.labelKho1, $event) || (currentProfile_r4.labelKho1 = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(40, "div", 43)(41, "label", 37);
    \u0275\u0275text(42, "\u0110\u1ECBa ch\u1EC9 d\xF2ng 3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "input", 46);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_43_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.addressKho1, $event) || (currentProfile_r4.addressKho1 = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(44, "div", 40)(45, "div", 41)(46, "label", 37);
    \u0275\u0275text(47, "Nh\xE3n d\xF2ng 4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "input", 48);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_48_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.labelKho2, $event) || (currentProfile_r4.labelKho2 = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(49, "div", 43)(50, "label", 37);
    \u0275\u0275text(51, "\u0110\u1ECBa ch\u1EC9 d\xF2ng 4");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "input", 49);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_52_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.addressKho2, $event) || (currentProfile_r4.addressKho2 = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(53, "div", 50)(54, "div")(55, "label", 37);
    \u0275\u0275text(56, "Website");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "input", 51);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_57_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.website, $event) || (currentProfile_r4.website = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "div")(59, "label", 37);
    \u0275\u0275text(60, "Hotline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "input", 52);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_61_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.hotline, $event) || (currentProfile_r4.hotline = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(62, "div", 53)(63, "div")(64, "label", 37);
    \u0275\u0275text(65, " \u0110\u01B0\u1EDDng d\u1EABn Logo (URL tuy\u1EC7t \u0111\u1ED1i ho\u1EB7c t\u01B0\u01A1ng \u0111\u1ED1i) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(66, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_66_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.logoUrl, $event) || (currentProfile_r4.logoUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(67, "div")(68, "label", 37);
    \u0275\u0275text(69, " \u0110\u01B0\u1EDDng d\u1EABn M\xE3 QR (URL tuy\u1EC7t \u0111\u1ED1i ho\u1EB7c t\u01B0\u01A1ng \u0111\u1ED1i) ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(70, "input", 55);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_70_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.qrUrl, $event) || (currentProfile_r4.qrUrl = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(71, "div", 56)(72, "div", 33);
    \u0275\u0275text(73, "Ti\xEAu \u0111\u1EC1 & N\u1ED9i dung ch\u1EE9ng t\u1EEB");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(74, "div")(75, "label", 35);
    \u0275\u0275text(76, "Ti\xEAu \u0111\u1EC1 ch\xEDnh (t\u1EF1 \u0111\u1ED9ng gh\xE9p ng\xE0y giao ph\xEDa sau)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(77, "input", 57);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_77_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.documentTitle, $event) || (currentProfile_r4.documentTitle = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(78, "div")(79, "label", 37);
    \u0275\u0275text(80, "Ti\xEAu \u0111\u1EC1 ph\u1EE5 (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu kh\xF4ng hi\u1EC3n th\u1ECB)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(81, "input", 58);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_81_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.documentSubtitle, $event) || (currentProfile_r4.documentSubtitle = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(82, "div", 40)(83, "div", 59)(84, "label", 37);
    \u0275\u0275text(85, "Nh\xE3n n\u1ED9i dung");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(86, "input", 60);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_86_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.documentContentLabel, $event) || (currentProfile_r4.documentContentLabel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(87, "div", 61)(88, "label", 37);
    \u0275\u0275text(89, "N\u1ED9i dung x\xE1c nh\u1EADn (\u0111\u1EC3 tr\u1ED1ng n\u1EBFu \u1EA9n)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(90, "textarea", 62);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_textarea_ngModelChange_90_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.documentContent, $event) || (currentProfile_r4.documentContent = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(91, "div", 56)(92, "div", 33);
    \u0275\u0275text(93, "Ch\u1EEF k\xFD cu\u1ED1i phi\u1EBFu (3 c\u1ED9t)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(94, "div", 63)(95, "div", 64)(96, "label", 65);
    \u0275\u0275text(97, "C\u1ED9t 1 (Tr\xE1i)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(98, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_98_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.signer1Title, $event) || (currentProfile_r4.signer1Title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(99, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_99_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.signer1Note, $event) || (currentProfile_r4.signer1Note = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(100, "div", 64)(101, "label", 65);
    \u0275\u0275text(102, "C\u1ED9t 2 (Gi\u1EEFa)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(103, "input", 68);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_103_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.signer2Title, $event) || (currentProfile_r4.signer2Title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(104, "input", 69);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_104_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.signer2Note, $event) || (currentProfile_r4.signer2Note = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(105, "div", 64)(106, "label", 65);
    \u0275\u0275text(107, "C\u1ED9t 3 (Ph\u1EA3i)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(108, "input", 70);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_108_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.signer3Title, $event) || (currentProfile_r4.signer3Title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(109, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function CompanySettingsComponent_div_22_div_13_Template_input_ngModelChange_109_listener($event) {
      const currentProfile_r4 = \u0275\u0275restoreView(_r3).ngIf;
      \u0275\u0275twoWayBindingSet(currentProfile_r4.signer3Note, $event) || (currentProfile_r4.signer3Note = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const currentProfile_r4 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Th\xF4ng tin hi\u1EC3n th\u1ECB: ", ctx_r1.activeTab() === "company1" ? "M\u1EABu C\xF4ng ty TNHH" : "M\u1EABu C\xF4ng ty C\u1ED5 Ph\u1EA7n", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r1.activeTab() === "company1" ? "bg-emerald-50 text-emerald-700" : "bg-purple-50 text-purple-700");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.activeTab() === "company1" ? "Phi\u1EBFu chu\u1EA9n" : "Phi\u1EBFu 2", " ");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.companyName);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.subName);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.labelHtx);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.addressHtx);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.labelOffice);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.addressOffice);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.labelKho1);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.addressKho1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.labelKho2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.addressKho2);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.website);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.hotline);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.logoUrl);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.qrUrl);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.documentTitle);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.documentSubtitle);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.documentContentLabel);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.documentContent);
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.signer1Title);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.signer1Note);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.signer2Title);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.signer2Note);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.signer3Title);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", currentProfile_r4.signer3Note);
  }
}
function CompanySettingsComponent_div_22_div_22_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 95);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", currentProfile_r5.subName, " ");
  }
}
function CompanySettingsComponent_div_22_div_22_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", currentProfile_r5.labelHtx || "Kho T\xE2y Ninh", ": ", currentProfile_r5.addressHtx, "");
  }
}
function CompanySettingsComponent_div_22_div_22_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", currentProfile_r5.labelOffice || "V\u0103n Ph\xF2ng", ": ", currentProfile_r5.addressOffice, "");
  }
}
function CompanySettingsComponent_div_22_div_22_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", currentProfile_r5.labelKho1 || "Kho HCM", ": ", currentProfile_r5.addressKho1, "");
  }
}
function CompanySettingsComponent_div_22_div_22_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", currentProfile_r5.labelKho2 || "Kho \u0110\xE0 L\u1EA1t", ": ", currentProfile_r5.addressKho2, "");
  }
}
function CompanySettingsComponent_div_22_div_22_span_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Website: ", currentProfile_r5.website, "");
  }
}
function CompanySettingsComponent_div_22_div_22_span_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " - ");
    \u0275\u0275elementEnd();
  }
}
function CompanySettingsComponent_div_22_div_22_span_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Hotline: ", currentProfile_r5.hotline, "");
  }
}
function CompanySettingsComponent_div_22_div_22_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 96);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", currentProfile_r5.documentSubtitle, " ");
  }
}
function CompanySettingsComponent_div_22_div_22_div_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 85)(1, "span", 86);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(currentProfile_r5.documentContentLabel || "N\u1ED9i dung:");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(currentProfile_r5.documentContent);
  }
}
function CompanySettingsComponent_div_22_div_22_div_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(currentProfile_r5.signer1Note);
  }
}
function CompanySettingsComponent_div_22_div_22_div_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(currentProfile_r5.signer2Note);
  }
}
function CompanySettingsComponent_div_22_div_22_div_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 97);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const currentProfile_r5 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(currentProfile_r5.signer3Note);
  }
}
function CompanySettingsComponent_div_22_div_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "div", 72)(2, "div", 73);
    \u0275\u0275element(3, "img", 74);
    \u0275\u0275elementStart(4, "div", 75)(5, "div", 76);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, CompanySettingsComponent_div_22_div_22_div_7_Template, 2, 1, "div", 77)(8, CompanySettingsComponent_div_22_div_22_div_8_Template, 2, 2, "div", 78)(9, CompanySettingsComponent_div_22_div_22_div_9_Template, 2, 2, "div", 78)(10, CompanySettingsComponent_div_22_div_22_div_10_Template, 2, 2, "div", 78)(11, CompanySettingsComponent_div_22_div_22_div_11_Template, 2, 2, "div", 78);
    \u0275\u0275elementStart(12, "div", 79);
    \u0275\u0275template(13, CompanySettingsComponent_div_22_div_22_span_13_Template, 2, 1, "span", 78)(14, CompanySettingsComponent_div_22_div_22_span_14_Template, 2, 0, "span", 78)(15, CompanySettingsComponent_div_22_div_22_span_15_Template, 2, 1, "span", 78);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(16, "img", 80);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 81)(18, "div", 82);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, CompanySettingsComponent_div_22_div_22_div_20_Template, 2, 1, "div", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 84)(22, "div", 85)(23, "span", 86);
    \u0275\u0275text(24, "T\xEAn kh\xE1ch h\xE0ng:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "span", 87);
    \u0275\u0275text(26, "KH\xC1CH H\xC0NG M\u1EAAU");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 85)(28, "span", 86);
    \u0275\u0275text(29, "\u0110\u1ECBa ch\u1EC9:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "span");
    \u0275\u0275text(31, "TP. H\u1ED3 Ch\xED Minh");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 85)(33, "span", 86);
    \u0275\u0275text(34, "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "span");
    \u0275\u0275text(36, "0900000000");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(37, CompanySettingsComponent_div_22_div_22_div_37_Template, 5, 2, "div", 88);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 89)(39, "div", 90)(40, "div", 87);
    \u0275\u0275text(41);
    \u0275\u0275elementEnd();
    \u0275\u0275template(42, CompanySettingsComponent_div_22_div_22_div_42_Template, 2, 1, "div", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "div", 90)(44, "div", 87);
    \u0275\u0275text(45);
    \u0275\u0275elementEnd();
    \u0275\u0275template(46, CompanySettingsComponent_div_22_div_22_div_46_Template, 2, 1, "div", 91);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 90)(48, "div", 87);
    \u0275\u0275text(49);
    \u0275\u0275elementEnd();
    \u0275\u0275template(50, CompanySettingsComponent_div_22_div_22_div_50_Template, 2, 1, "div", 91);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(51, "div", 92)(52, "mat-icon", 93);
    \u0275\u0275text(53, "lightbulb");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(54, "div", 94)(55, "strong");
    \u0275\u0275text(56, "Ghi ch\xFA:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(57, " Kh\xE1ch h\xE0ng n\xE0o \u0111\u01B0\u1EE3c b\u1EADt ");
    \u0275\u0275elementStart(58, "em");
    \u0275\u0275text(59, '"S\u1EED d\u1EE5ng phi\u1EBFu giao h\xE0ng 2"');
    \u0275\u0275elementEnd();
    \u0275\u0275text(60, " s\u1EBD t\u1EF1 \u0111\u1ED9ng in theo th\xF4ng tin c\u1EE7a ");
    \u0275\u0275elementStart(61, "strong");
    \u0275\u0275text(62, "C\xF4ng Ty 2");
    \u0275\u0275elementEnd();
    \u0275\u0275text(63, ", c\xE1c kh\xE1ch h\xE0ng c\xF2n l\u1EA1i s\u1EBD in theo ");
    \u0275\u0275elementStart(64, "strong");
    \u0275\u0275text(65, "C\xF4ng Ty 1");
    \u0275\u0275elementEnd();
    \u0275\u0275text(66, ". ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const currentProfile_r5 = ctx.ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275property("src", currentProfile_r5.logoUrl || "/images/logo-dark.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", currentProfile_r5.companyName || "CH\u01AFA NH\u1EACP T\xCAN C\xD4NG TY", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.subName);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.addressHtx);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.addressOffice);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.addressKho1);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.addressKho2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", currentProfile_r5.website);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.website && currentProfile_r5.hotline);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.hotline);
    \u0275\u0275advance();
    \u0275\u0275property("src", currentProfile_r5.qrUrl || "/images/qrcodedonhang.svg", \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", currentProfile_r5.documentTitle || "BI\xCAN B\u1EA2N GIAO H\xC0NG V\xC0 X\xC1C NH\u1EACN C\xD4NG N\u1EE2 NG\xC0Y", " 07/11/2026 ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.documentSubtitle);
    \u0275\u0275advance(17);
    \u0275\u0275property("ngIf", currentProfile_r5.documentContent);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(currentProfile_r5.signer1Title || "NG\u01AF\u1EDCI GIAO H\xC0NG");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.signer1Note);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(currentProfile_r5.signer2Title || "\u0110\u1EA0I DI\u1EC6N B\xCAN NH\u1EACN");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.signer2Note);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(currentProfile_r5.signer3Title || "\u0110\u1EA0I DI\u1EC6N B\xCAN GIAO");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", currentProfile_r5.signer3Note);
  }
}
function CompanySettingsComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 20)(2, "div", 21)(3, "button", 22);
    \u0275\u0275listener("click", function CompanySettingsComponent_div_22_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab.set("company1"));
    });
    \u0275\u0275elementStart(4, "mat-icon", 23);
    \u0275\u0275text(5, "business");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "C\xF4ng Ty 1 (M\u1EB7c \u0110\u1ECBnh - TNHH & HTX)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 22);
    \u0275\u0275listener("click", function CompanySettingsComponent_div_22_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.activeTab.set("company2"));
    });
    \u0275\u0275elementStart(9, "mat-icon", 23);
    \u0275\u0275text(10, "apartment");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span");
    \u0275\u0275text(12, "C\xF4ng Ty 2 (C\xF4ng Ty C\u1ED5 Ph\u1EA7n)");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(13, CompanySettingsComponent_div_22_div_13_Template, 110, 27, "div", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "div", 25)(15, "div", 26)(16, "span", 27)(17, "mat-icon", 28);
    \u0275\u0275text(18, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, " Xem tr\u01B0\u1EDBc m\u1EABu phi\u1EBFu in th\u1EF1c t\u1EBF ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span", 29);
    \u0275\u0275text(21, "T\u1EF1 \u0111\u1ED9ng c\u1EADp nh\u1EADt theo n\u1ED9i dung nh\u1EADp");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, CompanySettingsComponent_div_22_div_22_Template, 67, 20, "div", 30);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r1.activeTab() === "company1" ? "bg-white shadow-sm text-emerald-700 font-bold border border-slate-200" : "text-slate-600 hover:text-slate-900");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r1.activeTab() === "company2" ? "bg-white shadow-sm text-purple-700 font-bold border border-slate-200" : "text-slate-600 hover:text-slate-900");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r1.profiles()[ctx_r1.activeTab()]);
    \u0275\u0275advance(9);
    \u0275\u0275property("ngIf", ctx_r1.profiles()[ctx_r1.activeTab()]);
  }
}
var COMMON_TEMPLATE_DEFAULTS = {
  labelHtx: "Kho T\xE2y Ninh",
  labelOffice: "V\u0103n Ph\xF2ng",
  labelKho1: "Kho HCM",
  labelKho2: "Kho \u0110\xE0 L\u1EA1t",
  documentTitle: "BI\xCAN B\u1EA2N GIAO H\xC0NG V\xC0 X\xC1C NH\u1EACN C\xD4NG N\u1EE2 NG\xC0Y",
  documentSubtitle: "T\xC0I KHO\u1EA2N 131- PH\u1EA2I THU KH\xC1CH H\xC0NG",
  documentContentLabel: "N\u1ED9i dung:",
  documentContent: "Hai b\xEAn c\xF9ng th\u1ED1ng nh\u1EA5t l\u1EADp bi\xEAn b\u1EA3n ghi nh\u1EADn vi\u1EC7c giao h\xE0ng v\xE0 x\xE1c nh\u1EADn s\u1ED1 d\u01B0 c\xF4ng n\u1EE3 ph\xE1t sinh tr\xEAn",
  signer1Title: "NG\u01AF\u1EDCI GIAO H\xC0NG",
  signer1Note: "",
  signer2Title: "\u0110\u1EA0I DI\u1EC6N B\xCAN NH\u1EACN",
  signer2Note: "(X\xE1c nh\u1EADn SL v\xE0 ch\u1EE5p h\xECnh g\u1EEDi l\xEAn nh\xF3m)",
  signer3Title: "\u0110\u1EA0I DI\u1EC6N B\xCAN GIAO",
  signer3Note: ""
};
var DEFAULT_COMPANY_PROFILES = {
  company1: __spreadValues({
    code: "TNHH",
    companyName: "C\xD4NG TY TNHH N\xD4NG S\u1EA2N TH\u1EF0C PH\u1EA8M TR\u1EA6N GIA",
    subName: "H\u1EE3p T\xE1c X\xE3 N\xF4ng Nghi\u1EC7p C\xF4ng Ngh\u1EC7 Cao Tr\u1EA7n Gia Farm",
    addressHtx: "\u1EA4p L\u1ED9c Trung, X\xE3 M\u1EF9 L\u1ED9c, T\u1EC9nh T\xE2y Ninh",
    addressOffice: "30 Kha V\u1EA1n C\xE2n, Ph\u01B0\u1EDDng Hi\u1EC7p B\xECnh, TP.HCM",
    addressKho1: "30 Kha V\u1EA1n C\xE2n, Ph\u01B0\u1EDDng Hi\u1EC7p B\xECnh, TP.HCM",
    addressKho2: "59 L\u1EA1c Long Qu\xE2n, X\xE3 \u0110\u1EE9c Tr\u1ECDng, T\u1EC9nh L\xE2m \u0110\u1ED3ng",
    website: "http://rausachtrangia.com",
    hotline: "0868614214 \u2013 0902458081",
    logoUrl: "/images/logo-dark.svg",
    qrUrl: "/images/qrcodedonhang.svg"
  }, COMMON_TEMPLATE_DEFAULTS),
  company2: __spreadValues({
    code: "COPHAN",
    companyName: "C\xD4NG TY C\u1ED4 PH\u1EA6N N\xD4NG NGHI\u1EC6P TH\u1EF0C PH\u1EA8M TR\u1EA6N GIA",
    subName: "H\u1EE3p T\xE1c X\xE3 N\xF4ng Nghi\u1EC7p C\xF4ng Ngh\u1EC7 Cao Tr\u1EA7n Gia Farm",
    addressHtx: "\u1EA4p L\u1ED9c Trung, X\xE3 M\u1EF9 L\u1ED9c, T\u1EC9nh T\xE2y Ninh",
    addressOffice: "30 Kha V\u1EA1n C\xE2n, Ph\u01B0\u1EDDng Hi\u1EC7p B\xECnh, TP.HCM",
    addressKho1: "30 Kha V\u1EA1n C\xE2n, Ph\u01B0\u1EDDng Hi\u1EC7p B\xECnh, TP.HCM",
    addressKho2: "59 L\u1EA1c Long Qu\xE2n, X\xE3 \u0110\u1EE9c Tr\u1ECDng, T\u1EC9nh L\xE2m \u0110\u1ED3ng",
    website: "http://rausachtrangia.com",
    hotline: "0868614214 \u2013 0902458081",
    logoUrl: "/images/logo-dark.svg",
    qrUrl: "/images/qr-congty2.jpg"
  }, COMMON_TEMPLATE_DEFAULTS)
};
var CompanySettingsComponent = class _CompanySettingsComponent {
  _storageService = inject(StorageService);
  _snackBar = inject(MatSnackBar);
  _cdr = inject(ChangeDetectorRef);
  activeTab = signal("company1");
  isLoading = signal(false);
  isSaving = signal(false);
  profiles = signal(JSON.parse(JSON.stringify(DEFAULT_COMPANY_PROFILES)));
  ngOnInit() {
    return __async(this, null, function* () {
      yield this.loadProfiles();
    });
  }
  loadProfiles() {
    return __async(this, null, function* () {
      this.isLoading.set(true);
      try {
        const res = yield fetch(`${environment.APIURL}/settings/print-company-profiles`);
        if (res.ok) {
          const data = yield res.json();
          if (data?.company1 && data?.company2) {
            this.profiles.set({
              company1: __spreadValues(__spreadValues({}, DEFAULT_COMPANY_PROFILES.company1), data.company1),
              company2: __spreadValues(__spreadValues({}, DEFAULT_COMPANY_PROFILES.company2), data.company2)
            });
          }
        }
      } catch (e) {
        console.warn("Could not load company profiles from server:", e);
        this._snackBar.open("Kh\xF4ng th\u1EC3 t\u1EA3i d\u1EEF li\u1EC7u t\u1EEB m\xE1y ch\u1EE7, \u0111ang d\xF9ng c\u1EA5u h\xECnh d\u1EF1 ph\xF2ng", "\u0110\xF3ng", {
          duration: 3e3
        });
      } finally {
        this.isLoading.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  saveProfiles() {
    return __async(this, null, function* () {
      this.isSaving.set(true);
      try {
        const payload = this.profiles();
        const token = this._storageService.getItem("token");
        const res = yield fetch(`${environment.APIURL}/settings/print-company-profiles`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token
          },
          body: JSON.stringify(payload)
        });
        if (!res.ok)
          throw new Error(`HTTP error ${res.status}`);
        const saved = yield res.json();
        this.profiles.set(saved);
        this._snackBar.open("\u2705 \u0110\xE3 l\u01B0u c\u1EA5u h\xECnh th\xF4ng tin 2 c\xF4ng ty th\xE0nh c\xF4ng!", "\u0110\xF3ng", {
          duration: 3e3,
          panelClass: ["snackbar-success"]
        });
      } catch (err) {
        console.error("Error saving company profiles:", err);
        this._snackBar.open("\u274C L\u1ED7i khi l\u01B0u c\u1EA5u h\xECnh th\xF4ng tin c\xF4ng ty", "\u0110\xF3ng", {
          duration: 3e3,
          panelClass: ["snackbar-error"]
        });
      } finally {
        this.isSaving.set(false);
        this._cdr.markForCheck();
      }
    });
  }
  resetToDefault() {
    this.profiles.set(JSON.parse(JSON.stringify(DEFAULT_COMPANY_PROFILES)));
    this._cdr.markForCheck();
    this._snackBar.open('\u0110\xE3 kh\xF4i ph\u1EE5c th\xF4ng tin v\u1EC1 m\u1EABu m\u1EB7c \u0111\u1ECBnh. B\u1EA5m "L\u01B0u C\u1EA5u H\xECnh" \u0111\u1EC3 x\xE1c nh\u1EADn l\u01B0u.', "\u0110\xF3ng", {
      duration: 3500
    });
  }
  static \u0275fac = function CompanySettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CompanySettingsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CompanySettingsComponent, selectors: [["app-company-settings"]], decls: 23, vars: 7, consts: [[1, "p-4", "md:p-6", "max-w-7xl", "mx-auto", "flex", "flex-col", "space-y-6"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4", "pb-4", "border-b", "border-slate-200"], [1, "flex", "items-center", "gap-2"], [1, "p-2", "bg-emerald-100", "text-emerald-700", "rounded-xl"], [1, "!text-2xl", "!h-6", "!w-6"], [1, "text-xl", "md:text-2xl", "font-bold", "text-slate-800", "m-0"], [1, "text-xs", "md:text-sm", "text-slate-500", "mt-1", "m-0"], ["type", "button", "mat-stroked-button", "", 1, "!border-slate-300", "!text-slate-700", "hover:!bg-slate-50", "text-xs", "font-semibold", "py-2", "px-3", "rounded-lg", 3, "click", "disabled"], [1, "!text-base", "!h-4", "!w-4", "mr-1"], ["type", "button", "mat-flat-button", "", "color", "primary", 1, "!bg-emerald-600", "!text-white", "hover:!bg-emerald-700", "text-xs", "font-semibold", "py-2", "px-4", "rounded-lg", "shadow-sm", "flex", "items-center", "gap-2", 3, "click", "disabled"], ["diameter", "16", 4, "ngIf"], ["class", "!text-base !h-4 !w-4", 4, "ngIf"], ["class", "py-12 flex flex-col items-center justify-center space-y-3", 4, "ngIf"], ["class", "grid grid-cols-1 lg:grid-cols-12 gap-6", 4, "ngIf"], ["diameter", "16"], [1, "!text-base", "!h-4", "!w-4"], [1, "py-12", "flex", "flex-col", "items-center", "justify-center", "space-y-3"], ["diameter", "36"], [1, "text-sm", "text-slate-500"], [1, "grid", "grid-cols-1", "lg:grid-cols-12", "gap-6"], [1, "lg:col-span-7", "flex", "flex-col", "space-y-4"], [1, "flex", "items-center", "p-1.5", "bg-slate-100", "rounded-2xl", "border", "border-slate-200"], ["type", "button", 1, "flex-1", "py-2.5", "px-3", "text-xs", "md:text-sm", "rounded-xl", "transition-all", "flex", "items-center", "justify-center", "gap-2", 3, "click", "ngClass"], [1, "!text-lg", "!h-5", "!w-5"], ["class", "bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4", 4, "ngIf"], [1, "lg:col-span-5", "flex", "flex-col", "space-y-3"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-slate-500", "flex", "items-center", "gap-1.5"], [1, "!text-sm", "!h-4", "!w-4", "text-emerald-600"], [1, "text-[11px]", "text-slate-400"], ["class", "bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 font-times text-slate-800 space-y-3", 4, "ngIf"], [1, "bg-white", "rounded-2xl", "border", "border-slate-200", "p-5", "shadow-sm", "space-y-4"], [1, "flex", "items-center", "justify-between", "pb-3", "border-b", "border-slate-100"], [1, "text-xs", "font-bold", "uppercase", "tracking-wider", "text-slate-400"], [1, "inline-flex", "items-center", "gap-1", "text-[11px]", "font-semibold", "px-2", "py-0.5", "rounded-full", 3, "ngClass"], [1, "block", "text-xs", "font-bold", "text-slate-700", "mb-1"], ["type", "text", "placeholder", "VD: C\xD4NG TY TNHH N\xD4NG S\u1EA2N TH\u1EF0C PH\u1EA8M TR\u1EA6N GIA", 1, "w-full", "px-3.5", "py-2.5", "text-xs", "md:text-sm", "font-bold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "block", "text-xs", "font-semibold", "text-slate-700", "mb-1"], ["type", "text", "placeholder", "VD: H\u1EE3p T\xE1c X\xE3 N\xF4ng Nghi\u1EC7p C\xF4ng Ngh\u1EC7 Cao Tr\u1EA7n Gia Farm", 1, "w-full", "px-3.5", "py-2", "text-xs", "md:text-sm", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "space-y-3", "pt-2", "border-t", "border-slate-100"], [1, "grid", "grid-cols-1", "md:grid-cols-12", "gap-2"], [1, "md:col-span-4"], ["type", "text", "placeholder", "Kho T\xE2y Ninh", 1, "w-full", "px-3", "py-2", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "md:col-span-8"], ["type", "text", "placeholder", "\u1EA4p L\u1ED9c Trung, X\xE3 M\u1EF9 L\u1ED9c, T\u1EC9nh T\xE2y Ninh", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "V\u0103n Ph\xF2ng", 1, "w-full", "px-3", "py-2", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "30 Kha V\u1EA1n C\xE2n, Ph\u01B0\u1EDDng Hi\u1EC7p B\xECnh, TP.HCM", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Kho HCM", 1, "w-full", "px-3", "py-2", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Kho \u0110\xE0 L\u1EA1t", 1, "w-full", "px-3", "py-2", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "59 L\u1EA1c Long Qu\xE2n, X\xE3 \u0110\u1EE9c Tr\u1ECDng, T\u1EC9nh L\xE2m \u0110\u1ED3ng", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4"], ["type", "text", "placeholder", "http://rausachtrangia.com", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "0868614214 \u2013 0902458081", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "gap-4", "pt-2", "border-t", "border-slate-100"], ["type", "text", "placeholder", "/images/logo-dark.svg ho\u1EB7c https://...", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", "font-mono", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "/images/qrcodedonhang.svg ho\u1EB7c https://...", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", "font-mono", 3, "ngModelChange", "ngModel"], [1, "space-y-3", "pt-3", "border-t", "border-slate-100"], ["type", "text", "placeholder", "VD: BI\xCAN B\u1EA2N GIAO H\xC0NG V\xC0 X\xC1C NH\u1EACN C\xD4NG N\u1EE2 NG\xC0Y", 1, "w-full", "px-3.5", "py-2", "text-xs", "md:text-sm", "font-bold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "VD: T\xC0I KHO\u1EA2N 131- PH\u1EA2I THU KH\xC1CH H\xC0NG", 1, "w-full", "px-3.5", "py-2", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "md:col-span-3"], ["type", "text", "placeholder", "N\u1ED9i dung:", 1, "w-full", "px-3", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "md:col-span-9"], ["rows", "2", "placeholder", "Hai b\xEAn c\xF9ng th\u1ED1ng nh\u1EA5t l\u1EADp bi\xEAn b\u1EA3n ghi nh\u1EADn vi\u1EC7c giao h\xE0ng v\xE0 x\xE1c nh\u1EADn s\u1ED1 d\u01B0 c\xF4ng n\u1EE3 ph\xE1t sinh tr\xEAn", 1, "w-full", "px-3.5", "py-2", "text-xs", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", "transition-all", 3, "ngModelChange", "ngModel"], [1, "grid", "grid-cols-1", "md:grid-cols-3", "gap-3"], [1, "space-y-1.5"], [1, "block", "text-xs", "font-semibold", "text-slate-700"], ["type", "text", "placeholder", "NG\u01AF\u1EDCI GIAO H\xC0NG", 1, "w-full", "px-3", "py-1.5", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "Ghi ch\xFA in nghi\xEAng (t\xF9y ch\u1ECDn)", 1, "w-full", "px-3", "py-1.5", "text-[11px]", "text-slate-600", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "\u0110\u1EA0I DI\u1EC6N B\xCAN NH\u1EACN", 1, "w-full", "px-3", "py-1.5", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "(X\xE1c nh\u1EADn SL v\xE0 ch\u1EE5p h\xECnh g\u1EEDi l\xEAn nh\xF3m)", 1, "w-full", "px-3", "py-1.5", "text-[11px]", "text-slate-600", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", 3, "ngModelChange", "ngModel"], ["type", "text", "placeholder", "\u0110\u1EA0I DI\u1EC6N B\xCAN GIAO", 1, "w-full", "px-3", "py-1.5", "text-xs", "font-semibold", "text-slate-800", "border", "border-slate-200", "rounded-xl", "focus:outline-none", "focus:ring-2", "focus:ring-emerald-500/20", "focus:border-emerald-500", 3, "ngModelChange", "ngModel"], [1, "bg-white", "rounded-2xl", "border", "border-slate-200", "shadow-sm", "p-4", "sm:p-5", "font-times", "text-slate-800", "space-y-3"], [1, "border", "border-dashed", "border-slate-300", "rounded-xl", "p-3", "bg-slate-50/50"], [1, "flex", "flex-row", "space-x-2", "items-center", "justify-between", "text-[11px]", "leading-tight"], [1, "h-10", "max-w-[70px]", "object-contain", 3, "src"], [1, "flex-1", "flex", "flex-col", "pl-2"], [1, "font-bold", "text-[13px]", "text-slate-900", "leading-tight"], ["class", "font-bold text-[11px] text-slate-700", 4, "ngIf"], [4, "ngIf"], [1, "text-[10px]", "text-slate-600"], [1, "h-16", "max-w-[70px]", "object-contain", "p-1", 3, "src"], [1, "text-center", "py-2", "border-y", "border-slate-100", "space-y-0.5"], [1, "font-bold", "text-xs", "uppercase", "text-slate-900"], ["class", "font-bold text-[11px] uppercase text-slate-800", 4, "ngIf"], [1, "text-[11px]", "space-y-0.5", "text-slate-700", "px-1"], [1, "flex"], [1, "w-24", "font-medium", "shrink-0"], [1, "font-bold", "uppercase"], ["class", "flex", 4, "ngIf"], [1, "border-t", "border-slate-100", "pt-2", "flex", "justify-between", "text-center", "text-[10px]", "text-slate-800", "gap-2"], [1, "flex-1"], ["class", "italic text-[9px] text-slate-500", 4, "ngIf"], [1, "bg-amber-50", "rounded-xl", "p-3", "border", "border-amber-200", "flex", "items-start", "gap-2"], [1, "!text-base", "!h-4", "!w-4", "text-amber-600", "mt-0.5"], [1, "text-xs", "text-amber-800"], [1, "font-bold", "text-[11px]", "text-slate-700"], [1, "font-bold", "text-[11px]", "uppercase", "text-slate-800"], [1, "italic", "text-[9px]", "text-slate-500"]], template: function CompanySettingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2)(4, "div", 3)(5, "mat-icon", 4);
      \u0275\u0275text(6, "settings_suggest");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "h1", 5);
      \u0275\u0275text(8, "C\xE0i \u0110\u1EB7t Th\xF4ng Tin Doanh Nghi\u1EC7p & Phi\u1EBFu In");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "p", 6);
      \u0275\u0275text(10, " Qu\u1EA3n l\xFD th\xF4ng tin hi\u1EC3n th\u1ECB tr\xEAn ti\xEAu \u0111\u1EC1 phi\u1EBFu giao h\xE0ng cho c\u1EA3 2 m\xF4 h\xECnh (C\xF4ng ty TNHH & C\xF4ng ty C\u1ED5 Ph\u1EA7n) ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 2)(12, "button", 7);
      \u0275\u0275listener("click", function CompanySettingsComponent_Template_button_click_12_listener() {
        return ctx.resetToDefault();
      });
      \u0275\u0275elementStart(13, "mat-icon", 8);
      \u0275\u0275text(14, "restart_alt");
      \u0275\u0275elementEnd();
      \u0275\u0275text(15, " Kh\xF4i ph\u1EE5c m\u1EABu chu\u1EA9n ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "button", 9);
      \u0275\u0275listener("click", function CompanySettingsComponent_Template_button_click_16_listener() {
        return ctx.saveProfiles();
      });
      \u0275\u0275template(17, CompanySettingsComponent_mat_spinner_17_Template, 1, 0, "mat-spinner", 10)(18, CompanySettingsComponent_mat_icon_18_Template, 2, 0, "mat-icon", 11);
      \u0275\u0275elementStart(19, "span");
      \u0275\u0275text(20);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(21, CompanySettingsComponent_div_21_Template, 4, 0, "div", 12)(22, CompanySettingsComponent_div_22_Template, 23, 4, "div", 13);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275property("disabled", ctx.isSaving() || ctx.isLoading());
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.isSaving() || ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isSaving());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isSaving());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.isSaving() ? "\u0110ang l\u01B0u..." : "L\u01B0u C\u1EA5u H\xECnh");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.isLoading());
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.isLoading());
    }
  }, dependencies: [CommonModule, NgClass, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatButtonModule, MatButton, MatIconModule, MatIcon, MatProgressSpinnerModule, MatProgressSpinner], styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=company-settings.component.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CompanySettingsComponent, { className: "CompanySettingsComponent", filePath: "src/app/admin/settings/company-settings/company-settings.component.ts", lineNumber: 73 });
})();
export {
  CompanySettingsComponent
};
//# sourceMappingURL=chunk-A7JQ3EJL.mjs.map
