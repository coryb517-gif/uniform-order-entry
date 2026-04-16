import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { OrderEntryComponent } from './components/order-entry/order-entry.component';
import { OrderReviewComponent } from './components/order-review/order-review.component';
import { OrderConfirmedComponent } from './components/order-confirmed/order-confirmed.component';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { AdminComponent } from './components/admin/admin.component';
import { EmployeeTransferComponent } from './components/employee-transfer/employee-transfer.component';

@NgModule({
  declarations: [
    AppComponent,
    OrderEntryComponent,
    OrderReviewComponent,
    OrderConfirmedComponent,
    OrderHistoryComponent,
    AdminComponent,
    EmployeeTransferComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    CommonModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
