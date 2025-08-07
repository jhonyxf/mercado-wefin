import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-history',
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.css']
})
export class TransactionHistoryComponent implements OnInit {
  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  paginatedTransactions: Transaction[] = [];
  
  filterForm: FormGroup;
  isLoading = false;
  
  // Paginação
  currentPage = 1;
  itemsPerPage = 5;
  totalPages = 0;
  
  // Modal
  selectedTransaction: Transaction | null = null;
  showDetailModal = false;
  
  // Filtros
  currencies = ['Todos', 'Ouro Real', 'Tibar'];

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService
  ) {
    this.filterForm = this.fb.group({
      sourceCurrency: ['Todos'],
      targetCurrency: ['Todos'],
      dateFrom: [''],
      dateTo: [''],
      minValue: [''],
      maxValue: ['']
    });
  }

  ngOnInit(): void {
    this.loadTransactions();
    this.setupFilterSubscriptions();
  }

  private loadTransactions(): void {
    this.isLoading = true;
    this.transactionService.getTransactions().subscribe({
      next: (transactions) => {
        this.transactions = transactions;
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar transações:', error);
        this.isLoading = false;
      }
    });

    // Também escuta mudanças em tempo real
    this.transactionService.transactions$.subscribe(transactions => {
      this.transactions = transactions;
      this.applyFilters();
    });
  }

  private setupFilterSubscriptions(): void {
    this.filterForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const filters = this.filterForm.value;
    
    this.filteredTransactions = this.transactions.filter(transaction => {
      // Filtro por moeda de origem
      if (filters.sourceCurrency !== 'Todos' && transaction.sourceCurrency !== filters.sourceCurrency) {
        return false;
      }
      
      // Filtro por moeda de destino
      if (filters.targetCurrency !== 'Todos' && transaction.targetCurrency !== filters.targetCurrency) {
        return false;
      }
      
      // Filtro por data inicial
      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom);
        const transactionDate = new Date(transaction.date);
        if (transactionDate < fromDate) {
          return false;
        }
      }
      
      // Filtro por data final
      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo);
        toDate.setHours(23, 59, 59, 999); // Incluir o dia todo
        const transactionDate = new Date(transaction.date);
        if (transactionDate > toDate) {
          return false;
        }
      }
      
      // Filtro por valor mínimo
      if (filters.minValue && transaction.value < filters.minValue) {
        return false;
      }
      
      // Filtro por valor máximo
      if (filters.maxValue && transaction.value > filters.maxValue) {
        return false;
      }
      
      return true;
    });
    
    this.updatePagination();
  }

  private updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredTransactions.length / this.itemsPerPage);
    
    // Ajustar página atual se necessário
    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    } else if (this.totalPages === 0) {
      this.currentPage = 1;
    }
    
    this.updatePaginatedTransactions();
  }

  private updatePaginatedTransactions(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedTransactions = this.filteredTransactions.slice(startIndex, endIndex);
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedTransactions();
    }
  }

  onTransactionClick(transaction: Transaction): void {
    this.selectedTransaction = transaction;
    this.showDetailModal = true;
  }

  closeDetailModal(): void {
    this.showDetailModal = false;
    this.selectedTransaction = null;
  }

  clearFilters(): void {
    this.filterForm.reset({
      sourceCurrency: 'Todos',
      targetCurrency: 'Todos',
      dateFrom: '',
      dateTo: '',
      minValue: '',
      maxValue: ''
    });
  }

  get pageNumbers(): number[] {
    const pages = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  get hasTransactions(): boolean {
    return this.filteredTransactions.length > 0;
  }

  get showingRange(): string {
    if (!this.hasTransactions) return '0 de 0';
    
    const start = (this.currentPage - 1) * this.itemsPerPage + 1;
    const end = Math.min(this.currentPage * this.itemsPerPage, this.filteredTransactions.length);
    return `${start}-${end} de ${this.filteredTransactions.length}`;
  }
}

