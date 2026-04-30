import { Injectable } from '../../../../node_modules/@angular/core/types/core';
import { Transaction } from '../models/transaction.model.ts/transaction.model';

@Injectable({ providedIn: 'root' })
export class TransactionService {

  private transactions: Transaction[] = [
    {
      id: '1',
      descricao: 'Salário',
      valor: 5000,
      data: new Date(),
      categoria: 'Salário',
      tipo: 'receita'
    },
    {
      id: '2',
      descricao: 'Alimentação',
      valor: -300,
      data: new Date(),
      categoria: 'Alimentação',
      tipo: 'despesa'
    },
    {
      id: '3',
      descricao: 'Transporte',
      valor: -150,
      data: new Date(),
      categoria: 'Transporte',
      tipo: 'despesa'
    },
    {
      id: '4',
      descricao: 'Lazer',
      valor: -200,
      data: new Date(),
      categoria: 'Lazer',
      tipo: 'despesa'
    },
    {
      id: '5',
      descricao: 'Freelance',
      valor: 1200,
      data: new Date(),
      categoria: 'Extra',
      tipo: 'receita'
    }
  ];

  getAll(): Transaction[] {
    return this.transactions;
  }
}