import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private transactionsSubject = new BehaviorSubject<Transaction[]>([]);
  public transactions$ = this.transactionsSubject.asObservable();

  constructor() {
    // Dados mockados para demonstração
    this.generateMockTransactions();
  }

  private generateMockTransactions(): void {
    const mockTransactions: Transaction[] = [
      {
        id: 'TXN001',
        sourceCurrency: 'Ouro Real',
        targetCurrency: 'Tibar',
        value: 100,
        convertedValue: 250,
        date: new Date('2025-07-01T10:30:00')
      },
      {
        id: 'TXN002',
        sourceCurrency: 'Tibar',
        targetCurrency: 'Ouro Real',
        value: 500,
        convertedValue: 200,
        date: new Date('2025-07-02T14:15:00')
      },
      {
        id: 'TXN003',
        sourceCurrency: 'Ouro Real',
        targetCurrency: 'Tibar',
        value: 75,
        convertedValue: 187.5,
        date: new Date('2025-07-03T09:45:00')
      },
      {
        id: 'TXN004',
        sourceCurrency: 'Tibar',
        targetCurrency: 'Ouro Real',
        value: 300,
        convertedValue: 120,
        date: new Date('2025-07-03T16:20:00')
      },
      {
        id: 'TXN005',
        sourceCurrency: 'Ouro Real',
        targetCurrency: 'Tibar',
        value: 200,
        convertedValue: 500,
        date: new Date('2025-07-04T11:10:00')
      }
    ];

    this.transactionsSubject.next(mockTransactions);
  }

  getTransactions(): Observable<Transaction[]> {
    // Simula uma chamada de API
    return of(this.transactionsSubject.value).pipe(delay(800));
  }

  addTransaction(transaction: Transaction): Observable<Transaction> {
    // Simula uma chamada de API para adicionar transação
    const currentTransactions = this.transactionsSubject.value;
    const newTransactions = [transaction, ...currentTransactions];
    
    return of(transaction).pipe(
      delay(500)
    ).pipe(
      delay(0) // Para garantir que o observable seja executado
    );
  }

  saveTransaction(transaction: Transaction): void {
    const currentTransactions = this.transactionsSubject.value;
    const newTransactions = [transaction, ...currentTransactions];
    this.transactionsSubject.next(newTransactions);
  }

  getTransactionById(id: string): Observable<Transaction | undefined> {
    const transaction = this.transactionsSubject.value.find(t => t.id === id);
    return of(transaction).pipe(delay(300));
  }

  generateTransactionId(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `TXN${timestamp}${random}`;
  }
}

