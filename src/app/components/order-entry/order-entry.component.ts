import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfigService } from '../../services/config.service';
import { OrderService } from '../../services/order.service';
import { Order, OrderItem } from '../../models/order.model';
import { PANT_WAISTS, PANT_INSEAMS, SHIRT_SIZES, LENGTHS, COVERALL_SIZES } from '../../models/constants';

@Component({
  selector: 'app-order-entry',
  templateUrl: './order-entry.component.html',
  styleUrls: ['./order-entry.component.scss']
})
export class OrderEntryComponent implements OnInit {
  form!: FormGroup;
  locations: string[] = [];
  costCenters: string[] = [];
  packages: any[] = [];
  currentPackage: any = null;
  formError = '';

  // Observables for template
  locations$ = this.config.locations$;
  packages$ = this.config.packages$;

  // Size options
  pantWaists = PANT_WAISTS;
  pantInseams = PANT_INSEAMS;
  shirtSizes = SHIRT_SIZES;
  lengths = LENGTHS;
  coverallSizes = COVERALL_SIZES;

  constructor(
    private fb: FormBuilder,
    private config: ConfigService,
    private order: OrderService,
    private router: Router
  ) {
    this.form = this.fb.group({
      location: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      nickname: [''],
      costCenter: [{ value: '', disabled: true }, Validators.required],
      selectedPackage: ['', Validators.required],
      itemSizes: this.fb.group({})
    });
  }

  ngOnInit(): void {
    this.config.locations$.subscribe(locs => {
      this.locations = locs;
    });

    this.config.costCenters$.subscribe(() => {
      this.updateCostCenters();
    });

    this.config.packages$.subscribe(pkgs => {
      this.packages = pkgs;
    });

    this.form.get('location')?.valueChanges.subscribe(location => {
      this.form.get('costCenter')?.reset();
      this.updateCostCenters();
      if (location) {
        this.form.get('costCenter')?.enable();
      } else {
        this.form.get('costCenter')?.disable();
      }
    });

    this.form.get('selectedPackage')?.valueChanges.subscribe(pkgName => {
      if (pkgName) {
        this.currentPackage = this.config.getPackageByName(pkgName);
        this.updateSizeControls();
      } else {
        this.currentPackage = null;
      }
    });
  }

  private updateCostCenters(): void {
    const location = this.form.get('location')?.value;
    if (location) {
      this.costCenters = this.config.getCostCentersForLocation(location);
    } else {
      this.costCenters = [];
    }
  }

  private updateSizeControls(): void {
    if (!this.currentPackage) {
      this.form.setControl('itemSizes', this.fb.group({}));
      return;
    }

    const controls: { [key: string]: any } = {};
    for (const item of this.currentPackage.items) {
      controls[item.code] = this.fb.group({
        waist: [''],
        inseam: [''],
        size: [''],
        length: ['']
      });
    }
    this.form.setControl('itemSizes', this.fb.group(controls));
  }

  submit(): void {
    this.formError = '';

    if (!this.form.get('location')?.value) {
      this.formError = 'Select a location.';
      return;
    }

    if (!this.form.get('firstName')?.value?.trim() || !this.form.get('lastName')?.value?.trim()) {
      this.formError = 'First and last name are required.';
      return;
    }

    if (!this.form.getRawValue().costCenter) {
      this.formError = 'Select a cost center.';
      return;
    }

    if (!this.form.get('selectedPackage')?.value || !this.currentPackage) {
      this.formError = 'Select a uniform package.';
      return;
    }

    // Validate all item sizes
    const itemSizesGroup = this.form.get('itemSizes') as FormGroup;
    for (const item of this.currentPackage.items) {
      const sizes = itemSizesGroup.get(item.code)?.value;
      if (!this.validateSizes(item, sizes)) {
        this.formError = `Complete sizing for ${item.desc} (${item.code}).`;
        return;
      }
    }

    // Build order
    const orderItems: OrderItem[] = this.currentPackage.items.map((item: any) => ({
      ...item,
      sizes: itemSizesGroup.get(item.code)?.value,
      sizeDisplay: this.formatSize(item, itemSizesGroup.get(item.code)?.value)
    }));

    const newOrder: Order = {
      date: new Date().toISOString(),
      location: this.form.get('location')!.value,
      firstName: this.form.get('firstName')!.value.trim(),
      lastName: this.form.get('lastName')!.value.trim(),
      nickname: this.form.get('nickname')!.value.trim(),
      costCenter: this.form.getRawValue().costCenter,
      package: this.form.get('selectedPackage')!.value,
      items: orderItems
    };

    // Stage order and navigate to review (not saved yet)
    this.order.stageOrder(newOrder);
    this.router.navigate(['/review']);
  }

  private validateSizes(item: any, sizes: any): boolean {
    if (item.sizeType === 'pant') {
      return sizes?.waist && sizes?.inseam;
    }
    return sizes?.size && sizes?.length;
  }

  private formatSize(item: any, sizes: any): string {
    if (item.sizeType === 'pant') {
      return `${sizes?.waist || '—'} x ${sizes?.inseam || '—'}`;
    }
    if (item.sizeType === 'shirt' || item.sizeType === 'jacket' || item.sizeType === 'coverall') {
      return `${sizes?.size || '—'} / ${sizes?.length || '—'}`;
    }
    return '—';
  }

  getSizeOptions(sizeType: string): string[] {
    switch (sizeType) {
      case 'pant': return this.pantWaists;
      case 'shirt':
      case 'jacket': return this.shirtSizes;
      case 'coverall': return this.coverallSizes;
      default: return [];
    }
  }

  getItemSizeFormGroup(itemCode: string): FormGroup {
    const itemSizesGroup = this.form.get('itemSizes') as FormGroup;
    return itemSizesGroup.get(itemCode) as FormGroup;
  }
}
