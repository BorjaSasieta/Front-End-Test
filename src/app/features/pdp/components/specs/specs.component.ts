import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-specs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './specs.component.html',
  styleUrls: ['./specs.component.scss']
})
export class SpecsComponent {
  readonly product = input.required<Product>();

  formatCamera(camera: string | string[]): string {
    return Array.isArray(camera) ? camera.filter(Boolean).join(', ') : camera;
  }
}
