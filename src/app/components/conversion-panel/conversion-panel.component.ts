import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CurrencyService } from '../../services/currency.service';
import { TransactionService } from '../../services/transaction.service';
import { ExchangeRate, Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-conversion-panel',
  templateUrl: './conversion-panel.component.html',
  styleUrls: ['./conversion-panel.component.css']
})
export class ConversionPanelComponent implements OnInit {
  conversionForm: FormGroup;
  currentRate: ExchangeRate | null = null;
  convertedValue: number = 0;
  isLoading = false;
  showRateModal = false;
  errorMessage = '';

  currencies = ['Ouro Real', 'Tibar'];

  constructor(
    private fb: FormBuilder,
    private currencyService: CurrencyService,
    private transactionService: TransactionService
  ) {
    this.conversionForm = this.fb.group({
      sourceCurrency: ['Ouro Real', Validators.required],
      targetCurrency: ['Tibar', Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadCurrentRate();
    this.setupFormSubscriptions();
  }

  private loadCurrentRate(): void {
    this.isLoading = true;
    this.currencyService.getCurrentRate().subscribe({
      next: (rate) => {
        this.currentRate = rate;
        this.isLoading = false;
        this.calculateConversion();
      },
      error: (error) => {
        this.errorMessage = 'Erro ao carregar a taxa de câmbio';
        this.isLoading = false;
      }
    });
  }

  private setupFormSubscriptions(): void {
    this.conversionForm.valueChanges.subscribe(() => {
      this.calculateConversion();
      this.errorMessage = '';
    });
  }

  calculateConversion(): void {
    if (this.conversionForm.valid && this.currentRate) {
      const { sourceCurrency, targetCurrency, amount } = this.conversionForm.value;
      
      if (sourceCurrency === targetCurrency) {
        this.convertedValue = amount;
        return;
      }

      this.convertedValue = this.currencyService.convertCurrency(
        amount,
        sourceCurrency,
        targetCurrency
      );
    } else {
      this.convertedValue = 0;
    }
  }

  onCurrencySwap(): void {
    const sourceCurrency = this.conversionForm.get('sourceCurrency')?.value;
    const targetCurrency = this.conversionForm.get('targetCurrency')?.value;
    
    this.conversionForm.patchValue({
      sourceCurrency: targetCurrency,
      targetCurrency: sourceCurrency
    });
  }

  onConvert(): void {
    if (this.conversionForm.valid && this.convertedValue > 0) {
      const { sourceCurrency, targetCurrency, amount } = this.conversionForm.value;
      
      const transaction: Transaction = {
        id: this.transactionService.generateTransactionId(),
        sourceCurrency,
        targetCurrency,
        value: amount,
        convertedValue: this.convertedValue,
        date: new Date()
      };

      this.isLoading = true;
      this.transactionService.addTransaction(transaction).subscribe({
        next: (savedTransaction) => {
          this.transactionService.saveTransaction(savedTransaction);
          this.isLoading = false;
          this.conversionForm.reset({
            sourceCurrency: 'Ouro Real',
            targetCurrency: 'Tibar',
            amount: ''
          });
          this.convertedValue = 0;
        },
        error: (error) => {
          this.errorMessage = 'Erro ao salvar a transação';
          this.isLoading = false;
        }
      });
    }
  }

  openRateModal(): void {
    this.showRateModal = true;
  }

  closeRateModal(): void {
    this.showRateModal = false;
  }

  onRateUpdated(newRate: ExchangeRate): void {
    this.currentRate = newRate;
    this.currencyService.setRate(newRate);
    this.calculateConversion();
    this.closeRateModal();
  }

  get isFormValid(): boolean {
    return this.conversionForm.valid && this.convertedValue > 0;
  }

  get amountControl() {
    return this.conversionForm.get('amount');
  }
}

