import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderExportService {

  constructor() { }

  exportToXlsx(orders: Order[], filename: string = 'Priority_Waste_Orders'): void {
    const rows: any[] = [];

    for (const order of orders) {
      for (const item of order.items) {
        rows.push({
          'Order ID': order.orderId,
          'Order Date': new Date(order.date).toLocaleDateString(),
          'Location': order.location,
          'First Name': order.firstName,
          'Last Name': order.lastName,
          'Name Emblem': order.nickname || '',
          'Cost Center': order.costCenter,
          'Package': order.package,
          'Item Code': item.code,
          'Item Description': item.desc,
          'Qty': item.qty,
          'Size': item.sizeDisplay,
          'CSR Ordered Date': order.csrOrderedDate || ''
        });
      }
    }

    const ws = XLSX.utils.json_to_sheet(rows);
    const colWidths = [
      { wch: 16 }, { wch: 12 }, { wch: 16 }, { wch: 12 }, { wch: 14 },
      { wch: 10 }, { wch: 36 }, { wch: 24 }, { wch: 10 }, { wch: 24 },
      { wch: 5 }, { wch: 16 }, { wch: 16 }
    ];
    ws['!cols'] = colWidths;

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Orders');
    XLSX.writeFile(wb, `${filename}.xlsx`);
  }
}
