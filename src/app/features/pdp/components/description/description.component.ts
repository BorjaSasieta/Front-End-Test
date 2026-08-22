import { Component, input } from '@angular/core';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-description',
  standalone: true,
  templateUrl: './description.component.html',
  styleUrls: ['./description.component.scss']
})
export class DescriptionComponent {
  readonly product = input.required<Product>();

  formatCamera(camera: string | string[]): string {
    return Array.isArray(camera) ? camera.filter(Boolean).join(', ') : camera;
  }
}
