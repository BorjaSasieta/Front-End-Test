import { Component, input } from '@angular/core';

@Component({
  selector: 'app-image',
  standalone: true,
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss']
})
export class ImageComponent {
  readonly imageUrl = input.required<string>();
  readonly alt = input<string>('');
}
