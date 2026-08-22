import { Component, input, output, signal, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../../core/models/product.model';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-actions',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.scss']
})
export class ActionsComponent implements OnInit {
  private readonly cartService = inject(CartService);

  readonly product = input.required<Product>();
  readonly added = output<void>();

  selectedStorage = '';
  selectedColor = '';
  adding = signal(false);
  addedSignal = signal(false);

  ngOnInit(): void {
    const storages = this.product().options?.storages;
    const colors = this.product().options?.colors;
    if (storages?.length) this.selectedStorage = String(storages[0].code);
    if (colors?.length) this.selectedColor = String(colors[0].code);
  }

  addToCart(): void {
    this.adding.set(true);

    this.cartService.addToCart({
      id: this.product().id,
      colorCode: this.selectedColor,
      storageCode: this.selectedStorage
    }).subscribe({
      next: () => {
        this.adding.set(false);
        this.addedSignal.set(true);
        this.added.emit();
        setTimeout(() => this.addedSignal.set(false), 3000);
      },
      error: () => {
        this.adding.set(false);
      }
    });
  }
}
