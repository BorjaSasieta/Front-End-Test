import { Component, ChangeDetectionStrategy, inject, input, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ProductState } from '../../core/state/product.state';
import { ImageComponent } from './components/image/image.component';
import { DescriptionComponent } from './components/description/description.component';
import { SpecsComponent } from './components/specs/specs.component';
import { ActionsComponent } from './components/actions/actions.component';

@Component({
  selector: 'app-pdp',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ImageComponent, DescriptionComponent, SpecsComponent, ActionsComponent],
  templateUrl: './pdp.component.html',
  styleUrls: ['./pdp.component.scss']
})
export class PdpComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly productState = inject(ProductState);

  readonly id = input<string>('');

  readonly product = this.productState.selectedProduct;
  readonly loading = this.productState.loading;
  readonly error = this.productState.error;

  ngOnInit(): void {
    if (this.id()) {
      this.productService.getProductById(this.id()).subscribe();
    }
  }
}