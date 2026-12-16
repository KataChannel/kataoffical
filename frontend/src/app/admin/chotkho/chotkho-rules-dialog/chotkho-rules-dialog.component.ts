import { Component, Inject, OnInit, ChangeDetectorRef, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ChotkhoRulesConfig, ChotkhoService, SanphamInterface } from '../chotkho.service';

export interface MatchedProductInfo {
  product: SanphamInterface;
  reason: string;
  type: 'keyword' | 'manual_code';
}

@Component({
  selector: 'app-chotkho-rules-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSlideToggleModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatTooltipModule
  ],
  template: `
    <div class="rules-dialog bg-white text-slate-900 rounded-xl overflow-hidden border border-slate-200 shadow-2xl flex flex-col h-[90vh] max-h-[920px] w-full">
      
      <!-- COMPACT 1-ROW HEADER: Title, Count, Inline Tabs & Close Button -->
      <div class="flex items-center justify-between px-3.5 py-2 border-b border-slate-200 bg-white shrink-0 gap-2">
        <div class="flex items-center gap-3 overflow-x-auto no-scrollbar">
          
          <!-- Title & Total Badge -->
          <div class="flex items-center gap-1.5 shrink-0 pr-3 border-r border-slate-200">
            <mat-icon class="text-blue-600 scale-90" style="width: 18px; height: 18px; font-size: 18px">tune</mat-icon>
            <span class="font-bold text-xs text-slate-800 uppercase tracking-tight">Quy Tắc Chốt Kho</span>
            <span class="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 font-mono">
              {{ allProducts.length }} SP
            </span>
          </div>

          <!-- Inline Navigation Tabs in the same single row -->
          <div class="flex items-center gap-1 shrink-0">
            <button (click)="currentTab = 1" 
                    [class]="'px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ' + 
                             (currentTab === 1 ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100')">
              <mat-icon class="scale-75" style="width: 15px; height: 15px; font-size: 15px">fast_forward</mat-icon>
              1. Tự Động Giữ Tồn
              <span [class]="'px-1.5 py-0.2 text-[10px] rounded-full font-bold ' + (currentTab === 1 ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600')">
                {{ matchedAutoCarryCount }}
              </span>
            </button>

            <button (click)="currentTab = 2" 
                    [class]="'px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ' + 
                             (currentTab === 2 ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100')">
              <mat-icon class="scale-75" style="width: 15px; height: 15px; font-size: 15px">merge</mat-icon>
              2. Gom Tồn Quy Đổi
              <span [class]="'px-1.5 py-0.2 text-[10px] rounded-full font-bold ' + (currentTab === 2 ? 'bg-amber-700 text-white' : 'bg-slate-100 text-slate-600')">
                {{ config.consolidation.groups.length }}
              </span>
            </button>

            <button (click)="currentTab = 4" 
                    [class]="'px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ' + 
                             (currentTab === 4 ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100')">
              <mat-icon class="scale-75" style="width: 15px; height: 15px; font-size: 15px">table_view</mat-icon>
              3. Tra Cứu Toàn Bộ SP
            </button>

            <button (click)="currentTab = 3" 
                    [class]="'px-2.5 py-1 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ' + 
                             (currentTab === 3 ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100')">
              <mat-icon class="scale-75" style="width: 15px; height: 15px; font-size: 15px">settings</mat-icon>
              4. Quy Tắc Chung
            </button>
          </div>

        </div>

        <!-- Close button -->
        <button (click)="onClose()" class="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-700 transition-colors shrink-0">
          <mat-icon style="font-size: 18px; width: 18px; height: 18px; line-height: 18px">close</mat-icon>
        </button>
      </div>

      <!-- MAIN CONTENT: Maximized Space -->
      <div class="dialog-body flex-1 overflow-y-auto p-3.5 bg-slate-50/50">

        <!-- Loading State -->
        <div *ngIf="isLoadingProducts" class="flex flex-col items-center justify-center p-12 text-slate-500 gap-3">
          <mat-spinner diameter="32"></mat-spinner>
          <span class="text-xs font-medium">Đang tải danh mục sản phẩm từ hệ thống...</span>
        </div>
        
        <div *ngIf="!isLoadingProducts">

          <!-- ======================================================== -->
          <!-- TAB 1: AUTO CARRY (COMPACT 2-COLUMN LAYOUT)              -->
          <!-- ======================================================== -->
          <div *ngIf="currentTab === 1" class="flex flex-col gap-3">
            
            <!-- Compact Toggle Banner -->
            <div class="flex items-center justify-between px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-xs">
              <div class="flex items-center gap-2">
                <span class="font-bold text-xs text-slate-800">Quy tắc Tự động giữ tồn (Auto-Carry)</span>
                <span class="text-[11px] text-slate-500 hidden sm:inline">- Giữ nguyên số tồn hệ thống đối với sản phẩm vắng mặt trong file Excel kiểm kho</span>
              </div>
              <mat-slide-toggle [(ngModel)]="config.autoCarry.enabled" (ngModelChange)="refreshAll()" color="primary"></mat-slide-toggle>
            </div>

            <!-- Two-column grid -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
              
              <!-- LEFT COLUMN (5 cols): Keyword and Rule Settings -->
              <div class="lg:col-span-5 flex flex-col gap-2.5">
                
                <!-- Keywords Included -->
                <div class="p-3 border border-slate-200 rounded-lg bg-white shadow-xs">
                  <div class="flex items-center justify-between mb-1.5">
                    <label class="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Từ khóa tên sản phẩm giữ tồn:
                    </label>
                    <span class="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.2 rounded-full">
                      {{ config.autoCarry.keywords.length }} từ khóa
                    </span>
                  </div>
                  
                  <div class="flex flex-wrap gap-1 mb-2">
                    <span *ngFor="let kw of config.autoCarry.keywords; let idx = index"
                          class="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 rounded text-xs font-medium">
                      {{ kw }}
                      <button (click)="removeKeyword(idx)" class="hover:text-red-600 font-bold ml-1 text-slate-400 cursor-pointer">✕</button>
                    </span>
                    <span *ngIf="!config.autoCarry.keywords || config.autoCarry.keywords.length === 0" class="text-xs text-slate-400 italic">
                      Chưa có từ khóa nào
                    </span>
                  </div>

                  <div class="flex gap-1.5">
                    <input type="text" [(ngModel)]="newKeyword" (keydown.enter)="addKeyword()" placeholder="Thêm từ khóa (vd: bí đỏ, khoai tây...)"
                           class="flex-1 px-2.5 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-blue-500" />
                    <button (click)="addKeyword()" mat-flat-button color="primary" class="!text-xs !h-7 !px-2.5">
                      <mat-icon class="scale-75" style="width: 14px; height: 14px; font-size: 14px">add</mat-icon> Thêm
                    </button>
                  </div>
                </div>

                <!-- Exclude Keywords -->
                <div class="p-3 border border-slate-200 rounded-lg bg-white shadow-xs">
                  <div class="flex items-center justify-between mb-1">
                    <label class="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Từ khóa loại trừ (Exclusions):
                    </label>
                    <span class="text-[10px] text-rose-600 font-bold bg-rose-50 px-1.5 py-0.2 rounded-full">
                      {{ config.autoCarry.excludeKeywords.length }} từ khóa
                    </span>
                  </div>
                  <p class="text-[10px] text-slate-500 mb-1.5">Ví dụ: bắp cải, bắp chuối, bắp bò... để không nhầm với bắp/ngô.</p>
                  
                  <div class="flex flex-wrap gap-1 mb-2">
                    <span *ngFor="let ex of config.autoCarry.excludeKeywords; let idx = index"
                          class="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs font-medium">
                      {{ ex }}
                      <button (click)="removeExcludeKeyword(idx)" class="hover:text-red-700 font-bold ml-1 text-slate-400 cursor-pointer">✕</button>
                    </span>
                  </div>

                  <div class="flex gap-1.5">
                    <input type="text" [(ngModel)]="newExcludeKeyword" (keydown.enter)="addExcludeKeyword()" placeholder="Thêm từ khóa loại trừ..."
                           class="flex-1 px-2.5 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-rose-500" />
                    <button (click)="addExcludeKeyword()" mat-stroked-button color="warn" class="!text-xs !h-7 !px-2.5">
                      <mat-icon class="scale-75" style="width: 14px; height: 14px; font-size: 14px">add</mat-icon> Thêm
                    </button>
                  </div>
                </div>

                <!-- Specific Product Codes & Excluded Product Codes -->
                <div class="p-3 border border-slate-200 rounded-lg bg-white shadow-xs">
                  <div class="flex items-center justify-between mb-1">
                    <label class="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      Mã sản phẩm cố định giữ tồn:
                    </label>
                  </div>
                  
                  <div class="flex gap-1.5 mb-2">
                    <input type="text" [(ngModel)]="newProductCode" (keydown.enter)="addProductCode()" placeholder="Thêm mã SP giữ tồn (vd: I100008)..."
                           class="flex-1 px-2.5 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-blue-500 font-mono uppercase" />
                    <button type="button" (click)="addProductCode()" mat-stroked-button class="!text-xs !h-7 !px-2.5">
                      <mat-icon class="scale-75" style="width: 14px; height: 14px; font-size: 14px">add</mat-icon> Thêm
                    </button>
                  </div>

                  <div class="flex flex-wrap gap-1 mb-2">
                    <span *ngFor="let code of config.autoCarry.productCodes; let idx = index"
                          class="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 border border-slate-300 text-slate-700 rounded text-xs font-semibold font-mono">
                      {{ code }}
                      <button type="button" (click)="removeProductCode(idx)" class="hover:text-red-600 font-bold ml-1 text-slate-400 cursor-pointer">✕</button>
                    </span>
                    <span *ngIf="!config.autoCarry.productCodes || config.autoCarry.productCodes.length === 0" class="text-xs text-slate-400 italic">
                      Không có mã cố định
                    </span>
                  </div>

                  <!-- Explicitly Excluded Product Codes -->
                  <div class="mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1.5">
                    <div class="flex items-center justify-between">
                      <label class="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                        Mã sản phẩm bị loại trừ đích danh:
                      </label>
                      <span *ngIf="config.autoCarry.excludeProductCodes && config.autoCarry.excludeProductCodes.length > 0"
                            class="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded-full">
                        {{ config.autoCarry.excludeProductCodes.length }} mã
                      </span>
                    </div>

                    <div class="flex gap-1.5">
                      <input type="text" [(ngModel)]="newExcludeProductCode" (keydown.enter)="addExplicitExcludeProductCode()"
                             placeholder="Nhập mã SP loại trừ (vd: I100008)..."
                             class="flex-1 px-2.5 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-rose-500 font-mono uppercase" />
                      <button type="button" (click)="addExplicitExcludeProductCode()" mat-stroked-button color="warn" class="!text-xs !h-7 !px-2.5">
                        <mat-icon class="scale-75" style="width: 14px; height: 14px; font-size: 14px">block</mat-icon> Loại trừ
                      </button>
                    </div>

                    <div *ngIf="config.autoCarry.excludeProductCodes && config.autoCarry.excludeProductCodes.length > 0" class="flex flex-wrap gap-1 mt-1">
                      <span *ngFor="let exCode of config.autoCarry.excludeProductCodes; let idx = index"
                            class="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-50 border border-rose-200 text-rose-700 rounded text-xs font-mono font-bold shadow-2xs">
                        {{ exCode }}
                        <button type="button" (click)="removeExplicitExcludeCode(idx, $event)" class="hover:text-rose-900 font-bold ml-1 text-rose-400 cursor-pointer">✕</button>
                      </span>
                    </div>
                    <span *ngIf="!config.autoCarry.excludeProductCodes || config.autoCarry.excludeProductCodes.length === 0" class="text-xs text-slate-400 italic">
                      Chưa có mã loại trừ đích danh nào
                    </span>
                  </div>
                </div>

              </div>

              <!-- RIGHT COLUMN (7 cols): REALTIME MATCHED PRODUCT LIST -->
              <div class="lg:col-span-7 flex flex-col gap-2 p-3 bg-white border border-slate-200 rounded-lg shadow-xs">
                
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
                  <div class="flex items-center gap-2">
                    <span class="font-bold text-xs text-slate-800 uppercase tracking-tight">Sản phẩm áp dụng thực tế</span>
                    <span class="px-2 py-0.2 rounded-full text-xs font-black bg-emerald-100 text-emerald-800 font-mono">
                      {{ filteredAutoCarryProducts.length }} SP
                    </span>
                  </div>

                  <!-- Quick search in matched list -->
                  <div class="relative w-full sm:w-44 shrink-0">
                    <input type="text" [(ngModel)]="autoCarrySearch" (input)="refreshAutoCarry()" placeholder="Tìm kiếm SP..."
                           class="w-full pl-6 pr-2 py-0.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-blue-500" />
                    <mat-icon class="absolute left-1.5 top-1 text-slate-400" style="font-size: 13px; width: 13px; height: 13px">search</mat-icon>
                  </div>
                </div>

                <!-- Products Table with Expanded Height -->
                <div class="max-h-[460px] overflow-y-auto border border-slate-100 rounded">
                  <table class="w-full text-left text-xs border-collapse">
                    <thead class="bg-slate-50 text-slate-600 sticky top-0 z-10 border-b border-slate-200">
                      <tr>
                        <th class="py-1.5 px-2.5 font-semibold w-10 text-center">STT</th>
                        <th class="py-1.5 px-2.5 font-semibold w-24">Mã SP</th>
                        <th class="py-1.5 px-2.5 font-semibold">Tên Sản Phẩm</th>
                        <th class="py-1.5 px-2.5 font-semibold w-14 text-center">ĐVT</th>
                        <th class="py-1.5 px-2.5 font-semibold">Lý Do Áp Dụng</th>
                        <th class="py-1.5 px-2.5 font-semibold w-16 text-center">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                      <tr *ngFor="let item of filteredAutoCarryProducts; trackBy: trackByMasp; let idx = index" class="hover:bg-blue-50/40 transition-colors">
                        <td class="py-1.5 px-2.5 text-center text-slate-400 font-mono text-[11px]">{{ idx + 1 }}</td>
                        <td class="py-1.5 px-2.5 font-mono font-bold text-blue-700">{{ item.product.masp }}</td>
                        <td class="py-1.5 px-2.5 font-medium text-slate-800">{{ item.product.title }}</td>
                        <td class="py-1.5 px-2.5 text-center text-slate-600 font-medium">{{ item.product.dvt || '-' }}</td>
                        <td class="py-1.5 px-2.5">
                          <span [class]="'inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-medium ' + 
                                         (item.type === 'manual_code' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200')">
                            {{ item.reason }}
                          </span>
                        </td>
                        <td class="py-1.5 px-2.5 text-center">
                          <button type="button" 
                                  (click)="excludeProduct(item.product.masp, $event)" 
                                  title="Loại trừ sản phẩm này khỏi tự động giữ tồn (sẽ chốt về 0 khi thiếu trong Excel)"
                                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-800 border border-rose-200 cursor-pointer transition-all shadow-2xs">
                            <mat-icon style="font-size: 13px; width: 13px; height: 13px; line-height: 13px">block</mat-icon>
                            Loại trừ
                          </button>
                        </td>
                      </tr>
                      <tr *ngIf="filteredAutoCarryProducts.length === 0">
                        <td colspan="6" class="py-8 text-center text-slate-400 italic">
                          Không tìm thấy sản phẩm nào khớp với quy tắc hiện tại
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <!-- Excluded preview alert if any -->
                <div *ngIf="excludedAutoCarryCount > 0" class="flex items-center justify-between p-2 bg-rose-50/60 border border-rose-200 rounded text-xs text-rose-800">
                  <div class="flex items-center gap-1.5">
                    <mat-icon class="scale-75 text-rose-600" style="width: 14px; height: 14px; font-size: 14px">block</mat-icon>
                    <span>Có <b>{{ excludedAutoCarryCount }}</b> sản phẩm chứa từ khóa nhưng đã được loại trừ (bắp cải, bắp chuối...).</span>
                  </div>
                  <button (click)="showExcludedList = !showExcludedList" class="text-[11px] font-bold underline text-rose-700 hover:text-rose-900 cursor-pointer">
                    {{ showExcludedList ? 'Ẩn chi tiết' : 'Xem danh sách' }}
                  </button>
                </div>

                <div *ngIf="showExcludedList && excludedAutoCarryCount > 0" class="p-2.5 bg-white border border-rose-200 rounded max-h-32 overflow-y-auto">
                  <div class="text-[10px] font-bold text-slate-700 mb-1">Các sản phẩm đang bị loại trừ khỏi Auto-Carry:</div>
                  <div class="flex flex-wrap gap-1">
                    <span *ngFor="let p of excludedAutoCarryProducts; trackBy: trackByMasp" class="inline-flex items-center gap-1 text-[11px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      <b class="font-mono">{{ p.masp }}</b>: {{ p.title }}
                      <button *ngIf="isExplicitlyExcluded(p.masp)" (click)="undoExcludeProduct(p.masp)" title="Bỏ loại trừ" class="text-blue-600 font-bold ml-1 hover:text-blue-800 cursor-pointer">✕</button>
                    </span>
                  </div>
                </div>

              </div>

            </div>

          </div>

          <!-- ======================================================== -->
          <!-- TAB 2: CONSOLIDATION GROUPS                              -->
          <!-- ======================================================== -->
          <div *ngIf="currentTab === 2" class="flex flex-col gap-3">
            
            <div class="flex items-center justify-between px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-xs">
              <div class="flex items-center gap-2">
                <span class="font-bold text-xs text-slate-800">Quy tắc Gom tồn quy đổi (Consolidation)</span>
                <span class="text-[11px] text-slate-500 hidden sm:inline">- Cộng dồn số dư thực tế, hệ thống và hủy từ các sản phẩm thành phần về sản phẩm gốc</span>
              </div>
              <mat-slide-toggle [(ngModel)]="config.consolidation.enabled" color="primary"></mat-slide-toggle>
            </div>

            <div *ngIf="config.consolidation.enabled" class="flex flex-col gap-3">
              
              <div *ngFor="let group of config.consolidation.groups; let gIdx = index" 
                   class="p-4 border border-amber-200 bg-white rounded-xl shadow-xs flex flex-col gap-3">
                
                <!-- Group Title Bar -->
                <div class="flex items-center justify-between border-b border-amber-100 pb-2">
                  <div class="flex items-center gap-2">
                    <span class="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                      {{ gIdx + 1 }}
                    </span>
                    <input type="text" [(ngModel)]="group.name" placeholder="Tên nhóm quy đổi..."
                           class="font-bold text-xs bg-transparent border-b border-dashed border-amber-400 focus:outline-none focus:border-amber-600 text-slate-800 min-w-56" />
                  </div>
                  <button (click)="removeConsolidationGroup(gIdx)" class="text-rose-600 hover:text-rose-800 text-xs flex items-center gap-1 cursor-pointer">
                    <mat-icon class="scale-75" style="width: 14px; height: 14px; font-size: 14px">delete</mat-icon> Xóa nhóm
                  </button>
                </div>

                <!-- Configuration Row -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  
                  <!-- Target Product -->
                  <div class="p-2.5 bg-blue-50/50 border border-blue-200 rounded-lg flex flex-col gap-1">
                    <label class="font-bold text-blue-900 flex items-center justify-between text-[11px]">
                      <span>Mã SP ĐÍCH (Gốc nhận gom):</span>
                      <span *ngIf="getTargetProduct(group.targetMasp)" class="text-[9px] text-emerald-700 bg-emerald-100 px-1 py-0.2 rounded font-bold">
                        Đã khớp SP
                      </span>
                    </label>
                    <input type="text" [(ngModel)]="group.targetMasp" placeholder="vd: I100220"
                           class="w-full px-2.5 py-1 border border-blue-300 rounded bg-white font-mono font-bold text-blue-700 text-xs" />
                    
                    <div *ngIf="getTargetProduct(group.targetMasp)" class="text-[11px] text-slate-700 font-medium">
                      🎯 <b>{{ getTargetProduct(group.targetMasp)?.title }}</b> (ĐVT: {{ getTargetProduct(group.targetMasp)?.dvt }})
                    </div>
                    <div *ngIf="!getTargetProduct(group.targetMasp) && group.targetMasp" class="text-[10px] text-rose-600 italic">
                      ⚠️ Chưa tìm thấy mã '{{ group.targetMasp }}' trong danh mục sản phẩm
                    </div>
                  </div>

                  <!-- Source Keywords -->
                  <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-1">
                    <label class="font-bold text-slate-700 text-[11px]">Từ khóa sản phẩm NGUỒN:</label>
                    <input type="text" [ngModel]="group.sourceKeywords.join(', ')" (ngModelChange)="group.sourceKeywords = parseCommaSeparated($event)"
                           placeholder="vd: thơm, khóm"
                           class="w-full px-2.5 py-1 border border-slate-300 rounded bg-white text-xs" />
                    <span class="text-[10px] text-slate-500">Các SP chứa từ khóa này sẽ dồn số lượng về mã ĐÍCH.</span>
                  </div>

                  <!-- Exclude Keywords -->
                  <div class="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-1">
                    <label class="font-bold text-slate-700 text-[11px]">Từ khóa LOẠI TRỪ khỏi nhóm:</label>
                    <input type="text" [ngModel]="group.excludeKeywords.join(', ')" (ngModelChange)="group.excludeKeywords = parseCommaSeparated($event)"
                           placeholder="vd: rau thơm, gọt"
                           class="w-full px-2.5 py-1 border border-slate-300 rounded bg-white text-xs" />
                    <span class="text-[10px] text-slate-500">Các SP loại trừ (vd: Thơm gọt) sẽ độc lập, không bị gom tồn.</span>
                  </div>

                </div>

                <!-- Live list of Source Products being consolidated -->
                <div class="border border-slate-200 rounded-lg overflow-hidden bg-slate-50/30">
                  <div class="px-3 py-1.5 bg-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                    <div class="flex items-center gap-1.5">
                      <mat-icon class="scale-75 text-amber-600" style="width: 14px; height: 14px; font-size: 14px">call_merge</mat-icon>
                      <span>DANH SÁCH SẢN PHẨM NGUỒN SẼ GOM VỀ [{{ group.targetMasp || '...' }}]:</span>
                    </div>
                    <span class="px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[10px]">
                      {{ getMatchedSourceProducts(group).length }} SP nguồn
                    </span>
                  </div>

                  <div class="max-h-40 overflow-y-auto">
                    <table class="w-full text-left text-xs border-collapse">
                      <thead class="bg-white text-slate-500 border-b border-slate-200 sticky top-0">
                        <tr>
                          <th class="py-1 px-2.5 w-10 text-center">STT</th>
                          <th class="py-1 px-2.5 w-24">Mã SP</th>
                          <th class="py-1 px-2.5">Tên Sản Phẩm Nguồn</th>
                          <th class="py-1 px-2.5 w-14 text-center">ĐVT</th>
                          <th class="py-1 px-2.5 w-28">Hành Động Khi Chốt</th>
                          <th class="py-1 px-2.5 w-16 text-center">Loại trừ</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 bg-white">
                        <tr *ngFor="let sp of getMatchedSourceProducts(group); let sIdx = index" class="hover:bg-amber-50/30">
                          <td class="py-1 px-2.5 text-center text-slate-400 font-mono text-[11px]">{{ sIdx + 1 }}</td>
                          <td class="py-1 px-2.5 font-mono font-bold text-amber-800">{{ sp.masp }}</td>
                          <td class="py-1 px-2.5 font-medium text-slate-800">{{ sp.title }}</td>
                          <td class="py-1 px-2.5 text-center text-slate-600">{{ sp.dvt || '-' }}</td>
                          <td class="py-1 px-2.5 text-amber-700 font-medium text-[11px]">
                            ➔ Dồn về {{ group.targetMasp }}
                          </td>
                          <td class="py-1 px-2.5 text-center">
                            <button (click)="excludeFromGroup(group, sp.masp)" class="text-[11px] text-rose-600 hover:text-rose-800 font-bold hover:underline cursor-pointer">
                              Loại trừ
                            </button>
                          </td>
                        </tr>
                        <tr *ngIf="getMatchedSourceProducts(group).length === 0">
                          <td colspan="6" class="py-3 text-center text-slate-400 italic">
                            Chưa tìm thấy sản phẩm nguồn nào khớp với từ khóa
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <!-- Excluded products from this consolidation group -->
                  <div *ngIf="getExcludedSourceProducts(group).length > 0" class="px-3 py-1.5 bg-slate-100/70 border-t border-slate-200 text-[11px] flex items-center justify-between">
                    <span class="text-slate-600">
                      🛡️ <b>{{ getExcludedSourceProducts(group).length }}</b> sản phẩm được giữ độc lập (không bị gom):
                      <span class="text-slate-700 italic">
                        {{ getExcludedSourceNamesPreview(group) }}
                      </span>
                    </span>
                  </div>
                </div>

              </div>

              <button (click)="addConsolidationGroup()" mat-stroked-button color="primary" class="!py-1.5 !border-dashed cursor-pointer !text-xs">
                <mat-icon class="scale-75" style="width: 14px; height: 14px; font-size: 14px">add_circle</mat-icon> Thêm Nhóm Quy Đổi Mới
              </button>

            </div>

          </div>

          <!-- ======================================================== -->
          <!-- TAB 4: COMPREHENSIVE PRODUCT MATRIX & SEARCH             -->
          <!-- ======================================================== -->
          <div *ngIf="currentTab === 4" class="flex flex-col gap-2.5">
            
            <div class="px-3 py-2 bg-white border border-slate-200 rounded-lg shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div class="font-bold text-xs text-slate-800 uppercase tracking-tight">Tra cứu trạng thái toàn bộ sản phẩm</div>
                <div class="text-[11px] text-slate-500">Kiểm tra chính xác từng sản phẩm trong kho sẽ ứng xử thế nào nếu bị thiếu trong file Excel.</div>
              </div>

              <!-- Quick search bar -->
              <div class="relative w-full sm:w-56">
                <input type="text" [(ngModel)]="matrixSearch" (input)="refreshMatrix()" placeholder="Tìm theo mã hoặc tên SP..."
                       class="w-full pl-7 pr-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-indigo-500" />
                <mat-icon class="absolute left-2 top-1.5 text-slate-400" style="font-size: 14px; width: 14px; height: 14px">search</mat-icon>
              </div>
            </div>

            <!-- Filter Status Chips -->
            <div class="flex flex-wrap items-center gap-1.5">
              <button (click)="matrixFilter = 'all'; refreshMatrix()" 
                      [class]="'px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ' + 
                               (matrixFilter === 'all' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100')">
                Tất cả ({{ allProducts.length }})
              </button>
              <button (click)="matrixFilter = 'auto_carry'; refreshMatrix()" 
                      [class]="'px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ' + 
                               (matrixFilter === 'auto_carry' ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100')">
                🟡 Giữ nguyên tồn ({{ matchedAutoCarryCount }})
              </button>
              <button (click)="matrixFilter = 'consolidation'; refreshMatrix()" 
                      [class]="'px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ' + 
                               (matrixFilter === 'consolidation' ? 'bg-amber-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100')">
                🔵 Gom tồn quy đổi ({{ consolidationProductsCount }})
              </button>
              <button (click)="matrixFilter = 'reset_zero'; refreshMatrix()" 
                      [class]="'px-2.5 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ' + 
                               (matrixFilter === 'reset_zero' ? 'bg-rose-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100')">
                ⚪ Chốt về 0 ({{ resetZeroProductsCount }})
              </button>
            </div>

            <!-- Matrix Table -->
            <div class="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs">
              <div class="max-h-[500px] overflow-y-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-slate-50 text-slate-600 border-b border-slate-200 sticky top-0 z-10">
                    <tr>
                      <th class="py-1.5 px-2.5 font-semibold w-10 text-center">STT</th>
                      <th class="py-1.5 px-2.5 font-semibold w-24">Mã SP</th>
                      <th class="py-1.5 px-2.5 font-semibold">Tên Sản Phẩm</th>
                      <th class="py-1.5 px-2.5 font-semibold w-14 text-center">ĐVT</th>
                      <th class="py-1.5 px-2.5 font-semibold w-44">Trạng Thái Khi Thiếu Trong Excel</th>
                      <th class="py-1.5 px-2.5 font-semibold">Ghi Chú Quy Tắc</th>
                      <th class="py-1.5 px-2.5 font-semibold w-24 text-center">Chuyển đổi</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr *ngFor="let item of filteredMatrixProducts; trackBy: trackByMasp; let idx = index" class="hover:bg-slate-50/70 transition-colors">
                      <td class="py-1.5 px-2.5 text-center text-slate-400 font-mono text-[11px]">{{ idx + 1 }}</td>
                      <td class="py-1.5 px-2.5 font-mono font-bold text-slate-800">{{ item.product.masp }}</td>
                      <td class="py-1.5 px-2.5 font-medium text-slate-800">{{ item.product.title }}</td>
                      <td class="py-1.5 px-2.5 text-center text-slate-600">{{ item.product.dvt || '-' }}</td>
                      
                      <!-- Status Badge -->
                      <td class="py-1.5 px-2.5">
                        <span *ngIf="item.status === 'auto_carry'" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          Giữ nguyên tồn
                        </span>
                        <span *ngIf="item.status === 'consolidation_target'" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                          <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          Nhận gom tồn (Gốc)
                        </span>
                        <span *ngIf="item.status === 'consolidation_source'" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                          <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                          Gom về {{ item.targetMasp }}
                        </span>
                        <span *ngIf="item.status === 'reset_zero'" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                          <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                          Chốt về 0
                        </span>
                      </td>

                      <td class="py-1.5 px-2.5 text-slate-500 text-[11px]">
                        {{ item.ruleNote }}
                      </td>

                      <!-- Action Button -->
                      <td class="py-1.5 px-2.5 text-center">
                        <button *ngIf="item.status === 'reset_zero'" 
                                type="button"
                                (click)="addSpecificCodeToAutoCarry(item.product.masp, $event)"
                                title="Chuyển sang Giữ tồn khi thiếu"
                                class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-800 border border-blue-200 cursor-pointer transition-all">
                          + Giữ tồn
                        </button>
                        <button *ngIf="item.status === 'auto_carry'" 
                                type="button"
                                (click)="excludeProduct(item.product.masp, $event)"
                                title="Chuyển sang Reset về 0"
                                class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[11px] font-bold bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-800 border border-rose-200 cursor-pointer transition-all">
                          Reset về 0
                        </button>
                      </td>
                    </tr>
                    <tr *ngIf="filteredMatrixProducts.length === 0">
                      <td colspan="7" class="py-8 text-center text-slate-400 italic">
                        Không có sản phẩm nào phù hợp với bộ lọc tìm kiếm
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          <!-- ======================================================== -->
          <!-- TAB 3: GENERAL SETTINGS                                  -->
          <!-- ======================================================== -->
          <div *ngIf="currentTab === 3" class="flex flex-col gap-3">
            
            <div class="p-3.5 border border-slate-200 rounded-lg bg-white flex flex-col gap-2.5 shadow-xs">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-bold text-xs text-slate-800 uppercase tracking-tight">Tự động triệt tiêu kho âm (Negative Reset)</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">Nếu tồn hệ thống của sản phẩm &lt; 0, tự động đưa về 0 để tránh âm ảo lũy kế</div>
                </div>
                <mat-slide-toggle [(ngModel)]="config.resetNegativeStock" color="primary"></mat-slide-toggle>
              </div>
            </div>

            <div class="p-3.5 border border-slate-200 rounded-lg bg-white flex flex-col gap-2 shadow-xs">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Hành động mặc định cho sản phẩm thiếu trong file Excel:
              </label>
              <p class="text-[11px] text-slate-500 mb-1.5">Áp dụng cho các sản phẩm KHÔNG thuộc nhóm Tự động giữ tồn và KHÔNG thuộc nhóm Gom tồn quy đổi.</p>

              <div class="flex flex-col gap-2">
                <label class="flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors"
                       [ngClass]="config.defaultMissingAction === 'RESET_ZERO' ? 'bg-blue-50/50 border-blue-400' : 'bg-slate-50 border-slate-200'">
                  <input type="radio" name="defaultAction" [(ngModel)]="config.defaultMissingAction" value="RESET_ZERO" class="mt-0.5" />
                  <div>
                    <div class="font-bold text-xs text-slate-800">Chốt Baseline về 0 (Khuyến nghị chuẩn)</div>
                    <div class="text-[10px] text-slate-500">Tự động đặt tồn thực tế = 0 và hủy = 0 đối với các mặt hàng kiểm kho không đếm tới.</div>
                  </div>
                </label>

                <label class="flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors"
                       [ngClass]="config.defaultMissingAction === 'AUTO_CARRY' ? 'bg-blue-50/50 border-blue-400' : 'bg-slate-50 border-slate-200'">
                  <input type="radio" name="defaultAction" [(ngModel)]="config.defaultMissingAction" value="AUTO_CARRY" class="mt-0.5" />
                  <div>
                    <div class="font-bold text-xs text-slate-800">Tự động giữ nguyên tồn hệ thống (Carry Over All)</div>
                    <div class="text-[10px] text-slate-500">Mặc định chuyển toàn bộ số dư hệ thống sang thực tế nếu file Excel không liệt kê.</div>
                  </div>
                </label>
              </div>
            </div>

            <div class="p-3.5 border border-slate-200 rounded-lg bg-white flex flex-col gap-2 shadow-xs">
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Hành động cho sản phẩm CÓ trong file Excel nhưng để trống ô slton:
              </label>
              <p class="text-[11px] text-slate-500 mb-1.5">Áp dụng khi dòng sản phẩm có mã SP trong file Excel nhưng cột tồn kho (slton) bị bỏ trống.</p>

              <div class="flex flex-col gap-2">
                <label class="flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors"
                       [ngClass]="config.emptySltonAction === 'RESET_ZERO' ? 'bg-blue-50/50 border-blue-400' : 'bg-slate-50 border-slate-200'">
                  <input type="radio" name="emptySltonAction" [(ngModel)]="config.emptySltonAction" value="RESET_ZERO" class="mt-0.5" />
                  <div>
                    <div class="font-bold text-xs text-slate-800">Reset về 0 (Mặc định)</div>
                    <div class="text-[10px] text-slate-500">Tự động đặt tồn thực tế = 0 khi sản phẩm có trong file Excel nhưng để trống ô slton.</div>
                  </div>
                </label>

                <label class="flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors"
                       [ngClass]="config.emptySltonAction === 'AUTO_CARRY' ? 'bg-blue-50/50 border-blue-400' : 'bg-slate-50 border-slate-200'">
                  <input type="radio" name="emptySltonAction" [(ngModel)]="config.emptySltonAction" value="AUTO_CARRY" class="mt-0.5" />
                  <div>
                    <div class="font-bold text-xs text-slate-800">Giữ nguyên tồn hệ thống cũ</div>
                    <div class="text-[10px] text-slate-500">Giữ nguyên số dư tồn hệ thống hiện tại nếu sản phẩm có trong file Excel nhưng để trống ô slton.</div>
                  </div>
                </label>
              </div>
            </div>

          </div>

        </div>

      </div>

      <!-- COMPACT 1-ROW FOOTER -->
      <div class="flex items-center justify-between px-3.5 py-2 border-t border-slate-200 bg-white shrink-0">
        <button (click)="resetToDefaults()" mat-button color="warn" class="!text-xs !h-8 !px-2.5 cursor-pointer">
          <mat-icon class="scale-75" style="width: 15px; height: 15px; font-size: 15px">restore</mat-icon> 
          Khôi phục mặc định
        </button>
        <div class="flex items-center gap-2">
          <button (click)="onClose()" mat-stroked-button class="!text-xs !h-8 !px-3.5 cursor-pointer">
            Hủy
          </button>
          <button (click)="onSave()" [disabled]="isSaving" mat-flat-button color="primary" class="!text-xs !h-8 !px-4 cursor-pointer">
            <mat-icon *ngIf="!isSaving" class="scale-75" style="width: 15px; height: 15px; font-size: 15px">check</mat-icon>
            {{ isSaving ? 'Đang lưu...' : 'Lưu Cấu Hình' }}
          </button>
        </div>
      </div>

    </div>
  `
})
export class ChotkhoRulesDialogComponent implements OnInit {
  currentTab = 1;
  isSaving = false;
  isLoadingProducts = false;

  allProducts: SanphamInterface[] = [];

  newKeyword = '';
  newExcludeKeyword = '';
  newProductCode = '';
  newExcludeProductCode = '';

  autoCarrySearch = '';
  showExcludedList = false;

  matrixSearch = '';
  matrixFilter: 'all' | 'auto_carry' | 'consolidation' | 'reset_zero' = 'all';

  // Cached, stable lists to eliminate DOM thrashing and ensure reliable click events
  filteredAutoCarryProducts: MatchedProductInfo[] = [];
  matchedAutoCarryCount = 0;
  excludedAutoCarryProducts: SanphamInterface[] = [];
  excludedAutoCarryCount = 0;

  filteredMatrixProducts: any[] = [];
  consolidationProductsCount = 0;
  resetZeroProductsCount = 0;

  trackByMasp(index: number, item: any): string {
    return item?.product?.masp || item?.masp || index.toString();
  }

  config: ChotkhoRulesConfig = {
    autoCarry: {
      enabled: true,
      keywords: ['dưa hấu', 'bắp', 'cải chua', 'hành tây'],
      excludeKeywords: ['cải', 'chuối', 'đậu', 'thịt'],
      productCodes: [],
      excludeProductCodes: []
    },
    consolidation: {
      enabled: true,
      groups: [
        {
          id: 'thom_group',
          name: 'Gom tồn nhóm Thơm về Thơm trái xanh',
          targetMasp: 'I100220',
          sourceKeywords: ['thơm'],
          excludeKeywords: ['rau thơm', 'gọt'],
          sourceMasps: [],
          excludeProductCodes: [],
          ratio: 1
        }
      ]
    },
    resetNegativeStock: true,
    defaultMissingAction: 'RESET_ZERO',
    emptySltonAction: 'RESET_ZERO'
  };

  constructor(
    private dialogRef: MatDialogRef<ChotkhoRulesDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { config?: ChotkhoRulesConfig },
    private chotkhoService: ChotkhoService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    this.isLoadingProducts = true;
    try {
      const [productsRes, configRes] = await Promise.all([
        this.chotkhoService.getAllProducts().catch(err => {
          console.warn('Could not load products:', err);
          return [];
        }),
        this.data?.config ? Promise.resolve(this.data.config) : this.chotkhoService.getRulesConfig().catch(err => {
          console.warn('Could not load config:', err);
          return null;
        })
      ]);

      this.allProducts = productsRes || [];

      if (configRes) {
        this.config = JSON.parse(JSON.stringify(configRes));
      }
      if (!Array.isArray(this.config.autoCarry.keywords)) {
        this.config.autoCarry.keywords = ['dưa hấu', 'bắp', 'cải chua', 'hành tây'];
      }
      if (!Array.isArray(this.config.autoCarry.excludeKeywords)) {
        this.config.autoCarry.excludeKeywords = ['cải', 'chuối', 'đậu', 'thịt'];
      }
      if (!Array.isArray(this.config.autoCarry.productCodes)) {
        this.config.autoCarry.productCodes = [];
      }
      if (!Array.isArray(this.config.autoCarry.excludeProductCodes)) {
        this.config.autoCarry.excludeProductCodes = [];
      }
      if (!this.config.emptySltonAction) {
        this.config.emptySltonAction = 'RESET_ZERO';
      }
    } finally {
      this.isLoadingProducts = false;
      this.refreshAll();
    }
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
      this.filteredAutoCarryProducts = matched.filter(item => 
        item.product.masp?.toLowerCase().includes(query) ||
        item.product.title?.toLowerCase().includes(query)
      );
    }
    this.cdr.detectChanges();
  }

  refreshMatrix() {
    const matrix = this.getAllProductMatrix();
    this.consolidationProductsCount = matrix.filter((i: any) => i.status === 'consolidation_source' || i.status === 'consolidation_target').length;
    this.resetZeroProductsCount = matrix.filter((i: any) => i.status === 'reset_zero').length;

    let list = matrix;
    if (this.matrixFilter !== 'all') {
      if (this.matrixFilter === 'auto_carry') {
        list = list.filter((item: any) => item.status === 'auto_carry');
      } else if (this.matrixFilter === 'consolidation') {
        list = list.filter((item: any) => item.status === 'consolidation_source' || item.status === 'consolidation_target');
      } else if (this.matrixFilter === 'reset_zero') {
        list = list.filter((item: any) => item.status === 'reset_zero');
      }
    }

    const query = this.matrixSearch.trim().toLowerCase();
    if (query) {
      list = list.filter((item: any) => 
        item.product.masp?.toLowerCase().includes(query) ||
        item.product.title?.toLowerCase().includes(query)
      );
    }
    this.filteredMatrixProducts = list;
    this.cdr.detectChanges();
  }

  refreshAll() {
    this.refreshAutoCarry();
    this.refreshMatrix();
  }

  getMatchedAutoCarryList(): MatchedProductInfo[] {
    return this.calculateMatchedAutoCarryList();
  }

  // ==========================================================
  // TAB 1: AUTO CARRY LOGIC & MATCHING
  // ==========================================================

  calculateMatchedAutoCarryList(): MatchedProductInfo[] {
    if (!this.config.autoCarry.enabled || this.allProducts.length === 0) return [];

    const result: MatchedProductInfo[] = [];
    const keywords = (this.config.autoCarry.keywords || []).map(k => k.trim().toLowerCase()).filter(k => k.length > 0);
    const exclusions = (this.config.autoCarry.excludeKeywords || []).map(k => k.trim().toLowerCase()).filter(k => k.length > 0);
    const productCodes = (this.config.autoCarry.productCodes || []).map(c => c.trim().toLowerCase());
    const excludeProductCodes = (this.config.autoCarry.excludeProductCodes || []).map(c => c.trim().toLowerCase());

    for (const p of this.allProducts) {
      const maspLower = (p.masp || '').trim().toLowerCase();
      const titleLower = (p.title || '').trim().toLowerCase();

      // Check explicit exclusion first
      if (excludeProductCodes.includes(maspLower)) continue;

      // Check explicit product code include
      if (productCodes.includes(maspLower)) {
        result.push({
          product: p,
          reason: `Mã SP cố định: [${p.masp}]`,
          type: 'manual_code'
        });
        continue;
      }

      // Check keywords
      const matchedKw = keywords.find(kw => titleLower.includes(kw));
      if (matchedKw) {
        const isExcluded = exclusions.some(ex => titleLower.includes(ex));
        if (!isExcluded) {
          result.push({
            product: p,
            reason: `Khớp từ khóa: "${matchedKw}"`,
            type: 'keyword'
          });
        }
      }
    }

    return result;
  }

  calculateExcludedAutoCarryProducts(): SanphamInterface[] {
    if (this.allProducts.length === 0) return [];
    const keywords = (this.config.autoCarry.keywords || []).map(k => k.trim().toLowerCase()).filter(k => k.length > 0);
    const exclusions = (this.config.autoCarry.excludeKeywords || []).map(k => k.trim().toLowerCase()).filter(k => k.length > 0);
    const excludeProductCodes = (this.config.autoCarry.excludeProductCodes || []).map(c => c.trim().toLowerCase());

    const result: SanphamInterface[] = [];
    for (const p of this.allProducts) {
      const maspLower = (p.masp || '').trim().toLowerCase();
      const titleLower = (p.title || '').trim().toLowerCase();

      if (excludeProductCodes.includes(maspLower)) {
        result.push(p);
        continue;
      }

      const hasKeyword = keywords.some(kw => titleLower.includes(kw));
      if (hasKeyword) {
        const isExcluded = exclusions.some(ex => titleLower.includes(ex));
        if (isExcluded) {
          result.push(p);
        }
      }
    }
    return result;
  }

  isExplicitlyExcluded(masp: string): boolean {
    const clean = (masp || '').trim().toLowerCase();
    return (this.config.autoCarry.excludeProductCodes || []).some(c => c.toLowerCase() === clean);
  }

  excludeProduct(masp: string, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const clean = (masp || '').trim().toUpperCase();
    if (!clean) return;

    if (!Array.isArray(this.config.autoCarry.excludeProductCodes)) {
      this.config.autoCarry.excludeProductCodes = [];
    }
    if (!Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes = [];
    }

    if (!this.config.autoCarry.excludeProductCodes.includes(clean)) {
      this.config.autoCarry.excludeProductCodes.push(clean);
      this.config.autoCarry.productCodes = this.config.autoCarry.productCodes.filter(c => (c || '').toUpperCase() !== clean);
      this.refreshAll();
      this.snackBar.open(`Đã loại trừ mã [${clean}] khỏi Auto-Carry (sẽ reset về 0 khi thiếu trong Excel)`, 'Đóng', { 
        duration: 3000 
      });
    } else {
      this.snackBar.open(`Mã [${clean}] đã nằm trong danh sách loại trừ rồi`, 'Đóng', { duration: 2000 });
    }
  }

  undoExcludeProduct(masp: string, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const clean = (masp || '').trim().toUpperCase();
    if (Array.isArray(this.config.autoCarry.excludeProductCodes)) {
      this.config.autoCarry.excludeProductCodes = this.config.autoCarry.excludeProductCodes.filter(c => (c || '').toUpperCase() !== clean);
      this.refreshAll();
      this.snackBar.open(`Đã hủy loại trừ mã [${clean}]`, 'Đóng', { duration: 2500 });
    }
  }

  addExplicitExcludeProductCode() {
    const clean = (this.newExcludeProductCode || '').trim().toUpperCase();
    if (!clean) return;
    this.excludeProduct(clean);
    this.newExcludeProductCode = '';
  }

  removeExplicitExcludeCode(idx: number, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (Array.isArray(this.config.autoCarry.excludeProductCodes)) {
      this.config.autoCarry.excludeProductCodes.splice(idx, 1);
      this.refreshAll();
    }
  }

  addSpecificCodeToAutoCarry(masp: string, event?: Event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const clean = (masp || '').trim().toUpperCase();
    if (!Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes = [];
    }
    if (!this.config.autoCarry.productCodes.includes(clean)) {
      this.config.autoCarry.productCodes.push(clean);
      if (Array.isArray(this.config.autoCarry.excludeProductCodes)) {
        this.config.autoCarry.excludeProductCodes = this.config.autoCarry.excludeProductCodes.filter(c => (c || '').toUpperCase() !== clean);
      }
      this.refreshAll();
      this.snackBar.open(`Đã thêm mã [${clean}] vào danh sách giữ tồn`, 'Đóng', { duration: 2500 });
    }
  }

  addKeyword() {
    const val = this.newKeyword.trim();
    if (val && !this.config.autoCarry.keywords.includes(val)) {
      this.config.autoCarry.keywords.push(val);
      this.newKeyword = '';
      this.refreshAll();
    }
  }

  removeKeyword(idx: number) {
    this.config.autoCarry.keywords.splice(idx, 1);
    this.refreshAll();
  }

  addExcludeKeyword() {
    const val = this.newExcludeKeyword.trim();
    if (val && !this.config.autoCarry.excludeKeywords.includes(val)) {
      this.config.autoCarry.excludeKeywords.push(val);
      this.newExcludeKeyword = '';
      this.refreshAll();
    }
  }

  removeExcludeKeyword(idx: number) {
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
      this.newProductCode = '';
      this.refreshAll();
    }
  }

  removeProductCode(idx: number) {
    if (Array.isArray(this.config.autoCarry.productCodes)) {
      this.config.autoCarry.productCodes.splice(idx, 1);
      this.refreshAll();
    }
  }

  // ==========================================================
  // TAB 2: CONSOLIDATION GROUPS LOGIC
  // ==========================================================

  getTargetProduct(targetMasp: string): SanphamInterface | undefined {
    if (!targetMasp) return undefined;
    const clean = targetMasp.trim().toLowerCase();
    return this.allProducts.find(p => (p.masp || '').trim().toLowerCase() === clean);
  }

  getMatchedSourceProducts(group: any): SanphamInterface[] {
    if (this.allProducts.length === 0) return [];
    const targetClean = (group.targetMasp || '').trim().toLowerCase();
    const sourceKeywords = (group.sourceKeywords || []).map((k: string) => k.trim().toLowerCase()).filter((k: string) => k.length > 0);
    const excludeKeywords = (group.excludeKeywords || []).map((k: string) => k.trim().toLowerCase()).filter((k: string) => k.length > 0);
    const excludeProductCodes = (group.excludeProductCodes || []).map((c: string) => c.trim().toLowerCase());

    return this.allProducts.filter(p => {
      const maspLower = (p.masp || '').trim().toLowerCase();
      if (maspLower === targetClean) return false;
      if (excludeProductCodes.includes(maspLower)) return false;

      const titleLower = (p.title || '').trim().toLowerCase();
      const hasKeyword = sourceKeywords.some((kw: string) => titleLower.includes(kw));
      if (!hasKeyword) return false;

      const isExcluded = excludeKeywords.some((ex: string) => titleLower.includes(ex));
      return !isExcluded;
    });
  }

  getExcludedSourceProducts(group: any): SanphamInterface[] {
    if (this.allProducts.length === 0) return [];
    const targetClean = (group.targetMasp || '').trim().toLowerCase();
    const sourceKeywords = (group.sourceKeywords || []).map((k: string) => k.trim().toLowerCase()).filter((k: string) => k.length > 0);
    const excludeKeywords = (group.excludeKeywords || []).map((k: string) => k.trim().toLowerCase()).filter((k: string) => k.length > 0);
    const excludeProductCodes = (group.excludeProductCodes || []).map((c: string) => c.trim().toLowerCase());

    return this.allProducts.filter(p => {
      const maspLower = (p.masp || '').trim().toLowerCase();
      if (maspLower === targetClean) return false;
      if (excludeProductCodes.includes(maspLower)) return true;

      const titleLower = (p.title || '').trim().toLowerCase();
      const hasKeyword = sourceKeywords.some((kw: string) => titleLower.includes(kw));
      if (!hasKeyword) return false;

      const isExcluded = excludeKeywords.some((ex: string) => titleLower.includes(ex));
      return isExcluded;
    });
  }

  getExcludedSourceNamesPreview(group: any): string {
    const list = this.getExcludedSourceProducts(group);
    return list.slice(0, 3).map(p => p.title).join(', ') + (list.length > 3 ? `, +${list.length - 3} SP khác` : '');
  }

  excludeFromGroup(group: any, masp: string) {
    const clean = (masp || '').trim().toUpperCase();
    if (!group.excludeProductCodes) {
      group.excludeProductCodes = [];
    }
    if (!group.excludeProductCodes.includes(clean)) {
      group.excludeProductCodes.push(clean);
      this.snackBar.open(`Đã loại trừ mã [${clean}] khỏi nhóm gom`, 'Đóng', { duration: 2500 });
    }
  }

  addConsolidationGroup() {
    const id = 'group_' + Date.now();
    this.config.consolidation.groups.push({
      id,
      name: 'Nhóm quy đổi mới',
      targetMasp: '',
      sourceKeywords: [],
      excludeKeywords: [],
      sourceMasps: [],
      excludeProductCodes: [],
      ratio: 1
    });
  }

  removeConsolidationGroup(idx: number) {
    this.config.consolidation.groups.splice(idx, 1);
  }

  parseCommaSeparated(str: string): string[] {
    if (!str) return [];
    return str.split(',').map(s => s.trim()).filter(s => s.length > 0);
  }

  // ==========================================================
  // TAB 4: COMPREHENSIVE PRODUCT MATRIX
  // ==========================================================

  getAllProductMatrix(): Array<{
    product: SanphamInterface;
    status: 'auto_carry' | 'consolidation_target' | 'consolidation_source' | 'reset_zero';
    targetMasp?: string;
    ruleNote: string;
  }> {
    if (this.allProducts.length === 0) return [];

    const autoCarryMatched = new Set(this.calculateMatchedAutoCarryList().map((m: any) => m.product.masp));
    
    const targetMap = new Map<string, string>();
    const sourceMap = new Map<string, { targetMasp: string; groupName: string }>();

    if (this.config.consolidation.enabled) {
      for (const group of this.config.consolidation.groups) {
        if (group.targetMasp) {
          targetMap.set(group.targetMasp.trim().toUpperCase(), group.name);
        }
        const sources = this.getMatchedSourceProducts(group);
        sources.forEach(sp => {
          sourceMap.set(sp.masp.trim().toUpperCase(), {
            targetMasp: group.targetMasp,
            groupName: group.name
          });
        });
      }
    }

    return this.allProducts.map(p => {
      const maspClean = (p.masp || '').trim().toUpperCase();

      if (targetMap.has(maspClean)) {
        return {
          product: p,
          status: 'consolidation_target',
          ruleNote: `Mã đích nhận dồn tồn (${targetMap.get(maspClean)})`
        };
      }

      if (sourceMap.has(maspClean)) {
        const info = sourceMap.get(maspClean)!;
        return {
          product: p,
          status: 'consolidation_source',
          targetMasp: info.targetMasp,
          ruleNote: `Dồn tồn về [${info.targetMasp}] (${info.groupName})`
        };
      }

      if (autoCarryMatched.has(p.masp)) {
        return {
          product: p,
          status: 'auto_carry',
          ruleNote: 'Tự động chuyển qua giữ nguyên tồn'
        };
      }

      return {
        product: p,
        status: 'reset_zero',
        ruleNote: this.config.defaultMissingAction === 'AUTO_CARRY' ? 'Mặc định: Giữ tồn' : 'Chốt Baseline đưa về 0'
      };
    });
  }

  getFilteredMatrixProducts() {
    let list = this.getAllProductMatrix();

    if (this.matrixFilter !== 'all') {
      if (this.matrixFilter === 'auto_carry') {
        list = list.filter(item => item.status === 'auto_carry');
      } else if (this.matrixFilter === 'consolidation') {
        list = list.filter(item => item.status === 'consolidation_source' || item.status === 'consolidation_target');
      } else if (this.matrixFilter === 'reset_zero') {
        list = list.filter(item => item.status === 'reset_zero');
      }
    }

    const query = this.matrixSearch.trim().toLowerCase();
    if (!query) return list;

    return list.filter(item => 
      item.product.masp?.toLowerCase().includes(query) ||
      item.product.title?.toLowerCase().includes(query)
    );
  }

  getConsolidationProductsCount(): number {
    return this.getAllProductMatrix().filter(i => i.status === 'consolidation_source' || i.status === 'consolidation_target').length;
  }

  getResetZeroProductsCount(): number {
    return this.getAllProductMatrix().filter(i => i.status === 'reset_zero').length;
  }

  // ==========================================================
  // GENERAL ACTIONS
  // ==========================================================

  resetToDefaults() {
    this.config = {
      autoCarry: {
        enabled: true,
        keywords: ['dưa hấu', 'bắp', 'cải chua', 'hành tây'],
        excludeKeywords: ['cải', 'chuối', 'đậu', 'thịt'],
        productCodes: [],
        excludeProductCodes: []
      },
      consolidation: {
        enabled: true,
        groups: [
          {
            id: 'thom_group',
            name: 'Gom tồn nhóm Thơm về Thơm trái xanh',
            targetMasp: 'I100220',
            sourceKeywords: ['thơm'],
            excludeKeywords: ['rau thơm', 'gọt'],
            sourceMasps: [],
            excludeProductCodes: [],
            ratio: 1
          }
        ]
      },
      resetNegativeStock: true,
      defaultMissingAction: 'RESET_ZERO',
      emptySltonAction: 'RESET_ZERO'
    };
    this.refreshAll();
    this.snackBar.open('Đã khôi phục các giá trị mặc định chuẩn', 'Đóng', { duration: 3000 });
  }

  async onSave() {
    try {
      this.isSaving = true;
      const res = await this.chotkhoService.updateRulesConfig(this.config);
      this.dialogRef.close(res);
    } catch (e: any) {
      this.snackBar.open(`Lỗi lưu cấu hình: ${e.message}`, 'Đóng', { duration: 4000 });
    } finally {
      this.isSaving = false;
    }
  }

  onClose() {
    this.dialogRef.close();
  }
}
