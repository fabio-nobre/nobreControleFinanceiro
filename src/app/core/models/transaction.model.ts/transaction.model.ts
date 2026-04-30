export interface Transaction {
  id: string;
  descricao: string;
  valor: number;
  data: Date;
  categoria: string;
  tipo: 'receita' | 'despesa';
}