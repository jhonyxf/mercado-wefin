import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-detail-modal',
  templateUrl: './transaction-detail-modal.component.html',
  styleUrls: ['./transaction-detail-modal.component.css']
})
export class TransactionDetailModalComponent {
  @Input() transaction: Transaction | null = null;
  @Output() modalClosed = new EventEmitter<void>();

  constructor() { }

  onClose(): void {
    this.modalClosed.emit();
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  calculateExchangeRate(): number {
    if (!this.transaction) return 0;
    
    if (this.transaction.sourceCurrency === 'Ouro Real' && this.transaction.targetCurrency === 'Tibar') {
      return this.transaction.convertedValue / this.transaction.value;
    } else if (this.transaction.sourceCurrency === 'Tibar' && this.transaction.targetCurrency === 'Ouro Real') {
      return this.transaction.value / this.transaction.convertedValue;
    }
    
    return 1; // Mesma moeda
  }

  getExchangeRateText(): string {
    if (!this.transaction) return '';
    
    const rate = this.calculateExchangeRate();
    
    if (this.transaction.sourceCurrency === 'Ouro Real' && this.transaction.targetCurrency === 'Tibar') {
      return `1 Ouro Real = ${rate.toFixed(2)} Tibares`;
    } else if (this.transaction.sourceCurrency === 'Tibar' && this.transaction.targetCurrency === 'Ouro Real') {
      return `1 Ouro Real = ${rate.toFixed(2)} Tibares`;
    }
    
    return 'Mesma moeda';
  }
}

