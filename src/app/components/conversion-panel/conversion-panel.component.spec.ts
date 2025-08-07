import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { ConversionPanelComponent } from './conversion-panel.component';
import { CurrencyService } from '../../services/currency.service';
import { TransactionService } from '../../services/transaction.service';

describe('ConversionPanelComponent', () => {
  let component: ConversionPanelComponent;
  let fixture: ComponentFixture<ConversionPanelComponent>;
  let mockCurrencyService: jasmine.SpyObj<CurrencyService>;
  let mockTransactionService: jasmine.SpyObj<TransactionService>;

  beforeEach(async () => {
    const currencyServiceSpy = jasmine.createSpyObj('CurrencyService', 
      ['getCurrentRate', 'updateRate', 'setRate', 'convertCurrency']);
    const transactionServiceSpy = jasmine.createSpyObj('TransactionService', 
      ['addTransaction', 'saveTransaction', 'generateTransactionId']);

    await TestBed.configureTestingModule({
      declarations: [ConversionPanelComponent],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: CurrencyService, useValue: currencyServiceSpy },
        { provide: TransactionService, useValue: transactionServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConversionPanelComponent);
    component = fixture.componentInstance;
    mockCurrencyService = TestBed.inject(CurrencyService) as jasmine.SpyObj<CurrencyService>;
    mockTransactionService = TestBed.inject(TransactionService) as jasmine.SpyObj<TransactionService>;

    // Setup default mock returns
    mockCurrencyService.getCurrentRate.and.returnValue(of({
      rate: 2.5,
      lastUpdated: new Date()
    }));
    mockCurrencyService.convertCurrency.and.returnValue(250);
    mockTransactionService.generateTransactionId.and.returnValue('TEST001');
    mockTransactionService.addTransaction.and.returnValue(of({
      id: 'TEST001',
      sourceCurrency: 'Ouro Real',
      targetCurrency: 'Tibar',
      value: 100,
      convertedValue: 250,
      date: new Date()
    }));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    fixture.detectChanges();
    
    expect(component.conversionForm.get('sourceCurrency')?.value).toBe('Ouro Real');
    expect(component.conversionForm.get('targetCurrency')?.value).toBe('Tibar');
    expect(component.conversionForm.get('amount')?.value).toBe('');
  });

  it('should load current rate on init', () => {
    fixture.detectChanges();
    
    expect(mockCurrencyService.getCurrentRate).toHaveBeenCalled();
    expect(component.currentRate).toEqual({
      rate: 2.5,
      lastUpdated: jasmine.any(Date)
    });
  });

  it('should calculate conversion when form values change', () => {
    fixture.detectChanges();
    
    component.conversionForm.patchValue({
      sourceCurrency: 'Ouro Real',
      targetCurrency: 'Tibar',
      amount: 100
    });

    expect(mockCurrencyService.convertCurrency).toHaveBeenCalledWith(
      100, 'Ouro Real', 'Tibar'
    );
    expect(component.convertedValue).toBe(250);
  });

  it('should swap currencies when onCurrencySwap is called', () => {
    fixture.detectChanges();
    
    component.conversionForm.patchValue({
      sourceCurrency: 'Ouro Real',
      targetCurrency: 'Tibar'
    });

    component.onCurrencySwap();

    expect(component.conversionForm.get('sourceCurrency')?.value).toBe('Tibar');
    expect(component.conversionForm.get('targetCurrency')?.value).toBe('Ouro Real');
  });

  it('should validate form correctly', () => {
    fixture.detectChanges();
    
    // Invalid form (empty amount)
    expect(component.isFormValid).toBeFalsy();
    
    // Valid form
    component.conversionForm.patchValue({
      sourceCurrency: 'Ouro Real',
      targetCurrency: 'Tibar',
      amount: 100
    });
    component.convertedValue = 250;
    
    expect(component.isFormValid).toBeTruthy();
  });

  it('should open and close rate modal', () => {
    expect(component.showRateModal).toBeFalsy();
    
    component.openRateModal();
    expect(component.showRateModal).toBeTruthy();
    
    component.closeRateModal();
    expect(component.showRateModal).toBeFalsy();
  });

  it('should handle rate update', () => {
    const newRate = { rate: 3.0, lastUpdated: new Date() };
    
    component.onRateUpdated(newRate);
    
    expect(component.currentRate).toEqual(newRate);
    expect(mockCurrencyService.setRate).toHaveBeenCalledWith(newRate);
    expect(component.showRateModal).toBeFalsy();
  });
});

