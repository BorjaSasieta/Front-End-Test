import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-search',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {
  readonly searchChange = output<string>();

  readonly searchControl = new FormControl('', {
    validators: [
      Validators.maxLength(50),
      Validators.pattern(/^[a-zA-ZáéíóúñüÁÉÍÓÚÑÜ\s]*$/)
    ],
    nonNullable: true
  });

  readonly searchTerm = toSignal(this.searchControl.valueChanges, { initialValue: '' });
  readonly error = signal<string | null>(null);

  constructor() {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(value => {
      if (this.searchControl.invalid && value.length > 0) {
        this.error.set('Solo se permiten letras y espacios (máximo 50 caracteres).');
        return;
      }

      this.error.set(null);
      this.searchChange.emit(value);
    });
  }
}