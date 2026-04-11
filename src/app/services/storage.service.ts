import { Injectable } from '@angular/core';
import { STORAGE_KEYS } from '../models/constants';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  // Orders
  getOrders(): any[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.orders);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading orders:', e);
      return [];
    }
  }

  saveOrders(orders: any[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders:', e);
    }
  }

  // Config
  getConfig(): any {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.config);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error loading config:', e);
      return null;
    }
  }

  saveConfig(config: any): void {
    try {
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
    } catch (e) {
      console.error('Error saving config:', e);
    }
  }

  // Counter
  getCounter(): number {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.counter);
      return data ? parseInt(data, 10) : 1;
    } catch (e) {
      console.error('Error loading counter:', e);
      return 1;
    }
  }

  saveCounter(counter: number): void {
    try {
      localStorage.setItem(STORAGE_KEYS.counter, String(counter));
    } catch (e) {
      console.error('Error saving counter:', e);
    }
  }

  // Clear all
  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.orders);
      localStorage.removeItem(STORAGE_KEYS.config);
      localStorage.removeItem(STORAGE_KEYS.counter);
    } catch (e) {
      console.error('Error clearing storage:', e);
    }
  }
}
