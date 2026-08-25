import { Component, ChangeDetectionStrategy, input, output, signal, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../../core/models/product.model';
import { CartService } from '../../../../core/services/cart.service';

@Component({
  selector: 'app-actions',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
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
  popupMessage = signal<string | null>(null);
  popupType = signal<'success' | 'error'>('success');

  ngOnInit(): void {
    const storages = this.product().options?.storages;
    const colors = this.product().options?.colors;
    if (storages?.length) this.selectedStorage = String(storages[0].code);
    if (colors?.length) this.selectedColor = String(colors[0].code);
  }

  addToCart(): void {
    if (!this.selectedStorage || !this.selectedColor) {
      this.showPopup('Por favor, selecciona almacenamiento y color.', 'error');
      return;
    }

    this.adding.set(true);

    this.cartService.addToCart({
      id: this.product().id,
      colorCode: this.selectedColor,
      storageCode: this.selectedStorage
    }).subscribe({
      next: () => {
        this.adding.set(false);
        this.added.emit();
        this.showPopup('Producto añadido correctamente.', 'success');
      },
      error: (error) => {
        this.adding.set(false);
        this.showPopup(error.message || 'Error al añadir a la cesta.', 'error');
      }
    });
  }

  closePopup(): void {
    this.popupMessage.set(null);
  }

  private showPopup(message: string, type: 'success' | 'error'): void {
    this.popupType.set(type);
    this.popupMessage.set(message);
    setTimeout(() => this.popupMessage.set(null), 3000);
  }
}