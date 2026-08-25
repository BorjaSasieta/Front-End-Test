import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-item',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss']
})
export class ItemComponent {
  readonly product = input.required<Product>();

  readonly itemLabel = computed(() => {
    const p = this.product();
    return `${p.brand} ${p.model}, ${p.price} euros`;
  });

  readonly itemImageAlt = computed(() => {
    const p = this.product();
    return `${p.brand} ${p.model}`;
  });
}