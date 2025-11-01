
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-play-icon',
  standalone: true,
  template: `
    <svg
      [attr.class]="'lucide lucide-play ' + class"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayIconComponent {
  @Input() class: string = 'h-6 w-6';
}
