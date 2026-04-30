import { Component, Input } from "../../../../../node_modules/@angular/core/types/core";

@Component({
  selector: 'app-category-chart',
  template: `
    <div class="bg-white rounded-xl shadow p-5">

      <h3 class="text-sm text-gray-500 mb-4">
        Gastos por categoria
      </h3>

      <div *ngFor="let item of data" class="flex justify-between mb-2">
        <span>{{ item.categoria }}</span>
        <span class="font-semibold">
          {{ item.valor | currency:'BRL' }}
        </span>
      </div>

    </div>
  `
})
export class CategoryChartComponent {
  @Input() data: { categoria: string; valor: number }[] = [];
}