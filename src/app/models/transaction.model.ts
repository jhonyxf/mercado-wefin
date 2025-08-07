export interface Transaction {
  id: string;
  sourceCurrency: 'Ouro Real' | 'Tibar';
  targetCurrency: 'Ouro Real' | 'Tibar';
  value: number;
  convertedValue: number;
  date: Date;
}

export interface ExchangeRate {
  rate: number; // Taxa de conversão de Ouro Real para Tibar
  lastUpdated: Date;
}

