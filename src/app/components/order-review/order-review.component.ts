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
    // In a real app, this would come from a route resolver
    // For now, we'll show the last pending order if available
    // This is a simplified approach - normally you'd use a dedicated state/service
  }

  submit(): void {
    if (this.order) {
      // Submit is actually done in OrderEntryComponent
      // This just confirms and navigates
      this.router.navigate(['/entry']);
    }
  }

  editOrder(): void {
    this.router.navigate(['/entry']);
  }
}
