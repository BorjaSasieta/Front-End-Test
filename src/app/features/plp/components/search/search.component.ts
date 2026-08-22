import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {
  readonly searchTerm = signal('');
  readonly searchChange = output<string>();

  onSearch(value: string): void {
    this.searchTerm.set(value);
    this.searchChange.emit(value);
  }
}
