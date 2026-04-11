import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { OrderService } from '../../services/order.service';
import { OrderExportService } from '../../services/order-export.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-order-history',
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.scss']
})
export class OrderHistoryComponent implements OnInit {
  filterForm!: FormGroup;
  allOrders: Order[] = [];
  filteredOrders: Order[] = [];

  constructor(
    private fb: FormBuilder,
    private order: OrderService,
    private exportService: OrderExportService
  ) {
    this.filterForm = this.fb.group({
      from: [''],
      to: ['']
    });
  }

  ngOnInit(): void {
    this.order.orders$.subscribe(orders => {
      this.allOrders = orders;
      this.applyFilters();
    });

    this.filterForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });

    // Load initial orders
    this.allOrders = this.order.getOrders();
    this.applyFilters();
  }

  applyFilters(): void {
    const from = this.filterForm.get('from')?.value;
    const to = this.filterForm.get('to')?.value;

    this.filteredOrders = this.allOrders.filter(o => {
      const orderDate = new Date(o.date);
      if (from && orderDate < new Date(from)) return false;
      if (to && orderDate > new Date(to + 'T23:59:59')) return false;
      return true;
    });
  }

  clearFilters(): void {
    this.filterForm.reset();
  }

  exportOrders(): void {
    this.exportService.exportToXlsx(this.filteredOrders, 'PW_Order_History');
  }
}
