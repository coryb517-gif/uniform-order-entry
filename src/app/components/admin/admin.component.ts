import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ConfigService } from '../../services/config.service';
import { OrderService } from '../../services/order.service';
import { OrderExportService } from '../../services/order-export.service';
import { Package } from '../../models/config.model';
import { OrderItem } from '../../models/order.model';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  adminUnlocked = false;
  adminTab = 'packages';
  passwordForm!: FormGroup;
  passwordError = false;

  // Packages tab
  packages: Package[] = [];
  editPackageIdx: number | null = null;
  editPackage: Package | null = null;
  editPackageForm!: FormGroup;
  newItem: Partial<OrderItem> = { code: '', desc: '', qty: 1, sizeType: 'shirt' };
  sizeTypes: Array<'pant' | 'shirt' | 'jacket' | 'coverall'> = ['pant', 'shirt', 'jacket', 'coverall'];

  // Locations tab
  locations: string[] = [];
  newLocationForm!: FormGroup;

  // Cost Centers tab
  costCenters: { [key: string]: string[] } = {};
  ccForm!: FormGroup;

  // Orders tab
  orders: any[] = [];

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private config: ConfigService,
    private order: OrderService,
    private exportService: OrderExportService
  ) {
    this.passwordForm = this.fb.group({
      password: ['', Validators.required]
    });
    this.newLocationForm = this.fb.group({
      locationName: ['']
    });
    this.ccForm = this.fb.group({
      location: [''],
      costCenterName: ['']
    });
    this.editPackageForm = this.fb.group({
      packageName: ['']
    });
  }

  ngOnInit(): void {
    this.config.packages$.subscribe(pkgs => this.packages = pkgs);
    this.config.locations$.subscribe(locs => this.locations = locs);
    this.config.costCenters$.subscribe(ccs => this.costCenters = ccs);
    this.order.orders$.subscribe(ord => this.orders = ord);

    this.adminUnlocked = this.auth.isAdminUnlocked();
  }

  checkPassword(): void {
    const password = this.passwordForm.get('password')?.value;
    if (this.auth.checkAdminPassword(password)) {
      this.adminUnlocked = true;
      this.passwordError = false;
    } else {
      this.passwordError = true;
    }
  }

  lockAdmin(): void {
    this.auth.lockAdmin();
    this.adminUnlocked = false;
    this.passwordForm.reset();
  }

  // Packages
  addPackage(): void {
    this.editPackageIdx = null;
    this.editPackage = { name: '', items: [] };
    this.resetNewItem();
  }

  editPackageStart(idx: number, pkg: Package): void {
    this.editPackageIdx = idx;
    this.editPackage = { name: pkg.name, items: [...pkg.items.map(i => ({ ...i }))] };
    this.resetNewItem();
  }

  savePackage(): void {
    if (!this.editPackage || !this.editPackage.name.trim()) return;
    this.config.savePackage(this.editPackage, this.editPackageIdx ?? undefined);
    this.editPackage = null;
    this.editPackageIdx = null;
  }

  removePackage(idx: number): void {
    this.config.removePackage(idx);
  }

  addItemToPackage(): void {
    if (!this.editPackage) return;
    const { code, desc, qty, sizeType } = this.newItem;
    if (!code?.trim() || !desc?.trim() || !qty || !sizeType) return;
    this.editPackage.items.push({ code: code.trim(), desc: desc.trim(), qty, sizeType });
    this.resetNewItem();
  }

  removeItemFromPackage(idx: number): void {
    if (!this.editPackage) return;
    this.editPackage.items.splice(idx, 1);
  }

  resetNewItem(): void {
    this.newItem = { code: '', desc: '', qty: 1, sizeType: 'shirt' };
  }

  // Locations
  addLocation(): void {
    const name = this.newLocationForm.get('locationName')?.value?.trim();
    if (name) {
      this.config.addLocation(name);
      this.newLocationForm.reset();
    }
  }

  removeLocation(loc: string): void {
    this.config.removeLocation(loc);
  }

  // Cost Centers
  addCostCenter(): void {
    const location = this.ccForm.get('location')?.value;
    const costCenter = this.ccForm.get('costCenterName')?.value?.trim();
    if (location && costCenter) {
      this.config.addCostCenter(location, costCenter);
      this.ccForm.reset();
    }
  }

  removeCostCenter(location: string, cc: string): void {
    this.config.removeCostCenter(location, cc);
  }

  // Orders
  updateCsrDate(orderId: string, event: any): void {
    const date = event && event.target ? event.target.value : event;
    this.order.updateCsrDate(orderId, date);
  }

  deleteOrder(orderId: string): void {
    this.order.deleteOrder(orderId);
  }

  exportAllOrders(): void {
    this.exportService.exportToXlsx(this.orders, 'PW_All_Orders');
  }

  // Template getter methods
  get passwordControl() {
    return this.passwordForm.get('password') as any;
  }

  get locationNameControl() {
    return this.newLocationForm.get('locationName') as any;
  }

  get locationControl() {
    return this.ccForm.get('location') as any;
  }

  get costCenterNameControl() {
    return this.ccForm.get('costCenterName') as any;
  }
}
