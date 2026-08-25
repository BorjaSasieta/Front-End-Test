import { Component, ChangeDetectionStrategy, output, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

const DEBOUNCE_MS = 300;
const MAX_SEARCH_LENGTH = 50;
const SEARCH_PATTERN = /^[a-zA-ZáéíóúñüÁÉÍÓÚÑÜ\s]*$/;
const SEARCH_ERROR_MESSAGE = `Solo se permiten letras y espacios (máximo ${MAX_SEARCH_LENGTH} caracteres).`;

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
      Validators.maxLength(MAX_SEARCH_LENGTH),
      Validators.pattern(SEARCH_PATTERN)
    ],
    nonNullable: true
  });

  readonly error = signal<string | null>(null);

  constructor() {
    this.searchControl.valueChanges.pipe(
      debounceTime(DEBOUNCE_MS),
      distinctUntilChanged()
    ).subscribe(value => {
      if (this.searchControl.invalid && value.length > 0) {
        this.error.set(SEARCH_ERROR_MESSAGE);
        return;
      }

      this.error.set(null);
      this.searchChange.emit(value);
    });
  }
}