import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-image',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss']
})
export class ImageComponent {
  readonly imageUrl = input.required<string>();
  readonly alt = input<string>('');
}
