import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderEntryComponent } from './components/order-entry/order-entry.component';
import { OrderReviewComponent } from './components/order-review/order-review.component';
import { OrderConfirmedComponent } from './components/order-confirmed/order-confirmed.component';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { AdminComponent } from './components/admin/admin.component';
import { EmployeeTransferComponent } from './components/employee-transfer/employee-transfer.component';
import { AdminGuard } from './guards/admin.guard';

const routes: Routes = [
  { path: '', redirectTo: 'entry', pathMatch: 'full' },
  { path: 'entry', component: OrderEntryComponent },
  { path: 'review', component: OrderReviewComponent },
  { path: 'confirmed/:id', component: OrderConfirmedComponent },
  { path: 'history', component: OrderHistoryComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'transfer', component: EmployeeTransferComponent },
  { path: '**', redirectTo: 'entry' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
