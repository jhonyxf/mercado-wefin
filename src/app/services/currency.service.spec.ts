import { TestBed } from '@angular/core/testing';
import { CurrencyService } from './currency.service';

describe('CurrencyService', () => {
  let service: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial exchange rate of 2.5', (done) => {
    service.getCurrentRate().subscribe(rate => {
      expect(rate.rate).toBe(2.5);
      expect(rate.lastUpdated).toBeInstanceOf(Date);
      done();
    });
  });

  it('should convert Ouro Real to Tibar correctly', () => {
    const result = service.convertCurrency(100, 'Ouro Real', 'Tibar');
    expect(result).toBe(250); // 100 * 2.5
  });

  it('should convert Tibar to Ouro Real correctly', () => {
    const result = service.convertCurrency(250, 'Tibar', 'Ouro Real');
    expect(result).toBe(100); // 250 / 2.5
  });

  it('should return same amount for same currency conversion', () => {
    const result = service.convertCurrency(100, 'Ouro Real', 'Ouro Real');
    expect(result).toBe(100);
  });

  it('should update exchange rate', (done) => {
    service.updateRate(3.0).subscribe(updatedRate => {
      expect(updatedRate.rate).toBe(3.0);
      expect(updatedRate.lastUpdated).toBeInstanceOf(Date);
      done();
    });
  });

  it('should emit updated rate through observable', (done) => {
    const newRate = { rate: 4.0, lastUpdated: new Date() };
    service.setRate(newRate);
    
    service.exchangeRate$.subscribe(rate => {
      expect(rate.rate).toBe(4.0);
      done();
    });
  });
});

