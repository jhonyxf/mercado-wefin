import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ExchangeRate } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private exchangeRateSubject = new BehaviorSubject<ExchangeRate>({
    rate: 2.5,
    lastUpdated: new Date()
  });

  public exchangeRate$ = this.exchangeRateSubject.asObservable();

  constructor() { }

  getCurrentRate(): Observable<ExchangeRate> {
    // Simula uma chamada de API
    return of(this.exchangeRateSubject.value).pipe(delay(500));
  }

  updateRate(newRate: number): Observable<ExchangeRate> {
    // Simula uma chamada de API para atualizar a taxa
    const updatedRate: ExchangeRate = {
      rate: newRate,
      lastUpdated: new Date()
    };
    
    return of(updatedRate).pipe(
      delay(1000)
    ).pipe(
      delay(0) // Para garantir que o observable seja executado
    );
  }

  setRate(rate: ExchangeRate): void {
    this.exchangeRateSubject.next(rate);
  }

  convertCurrency(amount: number, fromCurrency: 'Ouro Real' | 'Tibar', toCurrency: 'Ouro Real' | 'Tibar'): number {
    const currentRate = this.exchangeRateSubject.value.rate;
    
    if (fromCurrency === toCurrency) {
      return amount;
    }
    
    if (fromCurrency === 'Ouro Real' && toCurrency === 'Tibar') {
      return amount * currentRate;
    } else if (fromCurrency === 'Tibar' && toCurrency === 'Ouro Real') {
      return amount / currentRate;
    }
    
    return 0;
  }
}

