import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-description',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './description.component.html',
  styleUrls: ['./description.component.scss']
})
export class DescriptionComponent {
  readonly product = input.required<Product>();
}
