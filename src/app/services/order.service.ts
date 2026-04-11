import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Order } from '../models/order.model';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders: Order[] = [];
  private orderCounter: number = 1;
  private ordersSubj = new BehaviorSubject<Order[]>([]);
  public pendingOrder: Order | null = null;

  public orders$: Observable<Order[]> = this.ordersSubj.asObservable();

  constructor(private storage: StorageService) {
    this.loadData();
  }

  private loadData(): void {
    this.orders = this.storage.getOrders();
    this.orderCounter = this.storage.getCounter();
    this.ordersSubj.next(this.orders);
  }

  generateOrderId(counter: number): string {
    const d = new Date();
    const yy = String(d.getFullYear()).slice(-2);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `PW-${yy}${mm}-${String(counter).padStart(4, '0')}`;
  }

  stageOrder(order: Order): void {
    this.pendingOrder = order;
  }

  confirmOrder(): Order | null {
    if (!this.pendingOrder) return null;
    const id = this.generateOrderId(this.orderCounter);
    const saved: Order = {
      ...this.pendingOrder,
      orderId: id,
      csrOrderedDate: ''
    };
    this.orders.unshift(saved);
    this.orderCounter++;
    this.pendingOrder = null;
    this.saveData();
    return saved;
  }

  getOrders(): Order[] {
    return this.orders;
  }

  deleteOrder(orderId: string): void {
    this.orders = this.orders.filter(o => o.orderId !== orderId);
    this.saveData();
  }

  updateCsrDate(orderId: string, date: string): void {
    const order = this.orders.find(o => o.orderId === orderId);
    if (order) {
      order.csrOrderedDate = date;
      this.saveData();
    }
  }

  private saveData(): void {
    this.storage.saveOrders(this.orders);
    this.storage.saveCounter(this.orderCounter);
    this.ordersSubj.next(this.orders);
  }
}
