import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { ImageComponent } from './components/image/image.component';
import { DescriptionComponent } from './components/description/description.component';
import { SpecsComponent } from './components/specs/specs.component';
import { ActionsComponent } from './components/actions/actions.component';

@Component({
  selector: 'app-pdp',
  standalone: true,
  imports: [RouterLink, ImageComponent, DescriptionComponent, SpecsComponent, ActionsComponent],
  templateUrl: './pdp.component.html',
  styleUrls: ['./pdp.component.scss']
})
export class PdpComponent implements OnInit {
  private readonly productService = inject(ProductService);

  readonly id = input<string>('');

  readonly product = signal<Product | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct(): void {
    this.loading.set(true);
    this.error.set(null);

    this.productService.getProductById(this.id()).subscribe({
      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar el producto.');
        this.loading.set(false);
      }
    });
  }
}
