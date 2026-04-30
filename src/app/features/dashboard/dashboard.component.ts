import { TransactionService } from '../../core/services/transaction.service';
import { Transaction } from '../../core/models/transaction.model.ts/transaction.model';
import { Component } from '../../../../node_modules/@angular/core/types/_discovery-chunk';
import { OnInit } from '../../../../node_modules/@angular/core/types/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  transactions: Transaction[] = [];

  constructor(private transactionService: TransactionService) { }

  ngOnInit(): void {
    this.transactions = this.transactionService.getAll();
  }

  get saldo(): number {
    return this.transactions.reduce((acc, t) => acc + t.valor, 0);
  }

  get receitas(): number {
    return this.transactions
      .filter(t => t.tipo === 'receita')
      .reduce((acc, t) => acc + t.valor, 0);
  }

  get despesas(): number {
    return this.transactions
      .filter(t => t.tipo === 'despesa')
      .reduce((acc, t) => acc + t.valor, 0);
  }

  get gastosPorCategoria() {
    const mapa: { [categoria: string]: number } = {};

    this.transactions
      .filter(t => t.tipo === 'despesa')
      .forEach(t => {
        if (!mapa[t.categoria]) {
          mapa[t.categoria] = 0;
        }
        mapa[t.categoria] += Math.abs(t.valor);
      });

    return Object.entries(mapa).map(([categoria, valor]) => ({
      categoria,
      valor
    }));
  }
}