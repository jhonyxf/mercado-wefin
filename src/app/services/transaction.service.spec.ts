import { TestBed } from '@angular/core/testing';
import { TransactionService } from './transaction.service';
import { Transaction } from '../models/transaction.model';

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return mock transactions', (done) => {
    service.getTransactions().subscribe(transactions => {
      expect(transactions).toBeTruthy();
      expect(transactions.length).toBeGreaterThan(0);
      expect(transactions[0].id).toBe('TXN001');
      done();
    });
  });

  it('should generate unique transaction IDs', () => {
    const id1 = service.generateTransactionId();
    const id2 = service.generateTransactionId();
    
    expect(id1).toMatch(/^TXN\d+/);
    expect(id2).toMatch(/^TXN\d+/);
    expect(id1).not.toBe(id2);
  });

  it('should add new transaction', (done) => {
    const newTransaction: Transaction = {
      id: 'TEST001',
      sourceCurrency: 'Ouro Real',
      targetCurrency: 'Tibar',
      value: 50,
      convertedValue: 125,
      date: new Date()
    };

    service.addTransaction(newTransaction).subscribe(transaction => {
      expect(transaction).toEqual(newTransaction);
      done();
    });
  });

  it('should save transaction to the list', () => {
    const initialCount = 5; // Mock data has 5 transactions
    const newTransaction: Transaction = {
      id: 'TEST002',
      sourceCurrency: 'Tibar',
      targetCurrency: 'Ouro Real',
      value: 150,
      convertedValue: 60,
      date: new Date()
    };

    service.saveTransaction(newTransaction);

    service.transactions$.subscribe(transactions => {
      expect(transactions.length).toBe(initialCount + 1);
      expect(transactions[0]).toEqual(newTransaction); // Should be first (newest)
    });
  });

  it('should find transaction by ID', (done) => {
    service.getTransactionById('TXN001').subscribe(transaction => {
      expect(transaction).toBeTruthy();
      expect(transaction!.id).toBe('TXN001');
      expect(transaction!.sourceCurrency).toBe('Ouro Real');
      done();
    });
  });

  it('should return undefined for non-existent transaction ID', (done) => {
    service.getTransactionById('NONEXISTENT').subscribe(transaction => {
      expect(transaction).toBeUndefined();
      done();
    });
  });
});

