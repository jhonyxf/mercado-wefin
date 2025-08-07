import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CurrencyService } from '../../services/currency.service';
import { ExchangeRate } from '../../models/transaction.model';

@Component({
  selector: 'app-rate-update-modal',
  templateUrl: './rate-update-modal.component.html',
  styleUrls: ['./rate-update-modal.component.css']
})
export class RateUpdateModalComponent implements OnInit {
  @Input() currentRate: ExchangeRate | null = null;
  @Output() rateUpdated = new EventEmitter<ExchangeRate>();
  @Output() modalClosed = new EventEmitter<void>();

  rateForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private currencyService: CurrencyService
  ) {
    this.rateForm = this.fb.group({
      newRate: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    if (this.currentRate) {
      this.rateForm.patchValue({
        newRate: this.currentRate.rate
      });
    }
  }

  onSubmit(): void {
    if (this.rateForm.valid) {
      const newRateValue = this.rateForm.get('newRate')?.value;
      this.isLoading = true;
      this.errorMessage = '';

      this.currencyService.updateRate(newRateValue).subscribe({
        next: (updatedRate) => {
          this.rateUpdated.emit(updatedRate);
          this.isLoading = false;
        },
        error: (error) => {
          this.errorMessage = 'Erro ao atualizar a taxa. Tente novamente.';
          this.isLoading = false;
        }
      });
    }
  }

  onCancel(): void {
    this.modalClosed.emit();
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onCancel();
    }
  }

  get newRateControl() {
    return this.rateForm.get('newRate');
  }
}

