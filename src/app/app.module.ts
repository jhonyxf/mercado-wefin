import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ConversionPanelComponent } from './components/conversion-panel/conversion-panel.component';
import { TransactionHistoryComponent } from './components/transaction-history/transaction-history.component';
import { RateUpdateModalComponent } from './components/rate-update-modal/rate-update-modal.component';
import { TransactionDetailModalComponent } from './components/transaction-detail-modal/transaction-detail-modal.component';

@NgModule({
  declarations: [
    AppComponent,
    ConversionPanelComponent,
    TransactionHistoryComponent,
    RateUpdateModalComponent,
    TransactionDetailModalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
