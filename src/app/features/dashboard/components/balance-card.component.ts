import { Component, Input } from "../../../../../node_modules/@angular/core/types/core";

@Component({
  selector: 'app-balance-card',
  template: `
    <div class="bg-white rounded-xl shadow p-5">
      <h3 class="text-sm text-gray-500 mb-2">
        {{ titulo }}
      </h3>

      <div class="text-2xl font-bold">
        {{ valor | currency:'BRL' }}
      </div>
    </div>
  `
})
export class BalanceCardComponent {
  @Input() titulo!: string;
  @Input() valor!: number;
}