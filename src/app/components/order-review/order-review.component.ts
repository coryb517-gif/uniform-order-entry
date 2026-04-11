import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.model';

@Component({
  selector: 'app-order-review',
  templateUrl: './order-review.component.html',
  styleUrls: ['./order-review.component.scss']
})
export class OrderReviewComponent implements OnInit {
  order: Order | null = null;

  constructor(
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.order = this.orderService.pendingOrder;
  }

  confirm(): void {
    const submitted = this.orderService.confirmOrder();
    if (submitted) {
      this.router.navigate(['/confirmed', submitted.orderId]);
    }
  }

  editOrder(): void {
    this.router.navigate(['/entry']);
  }
}
