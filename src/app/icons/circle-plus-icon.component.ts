
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-circle-plus-icon',
  standalone: true,
  template: `
    <svg
      [attr.class]="'lucide lucide-circle-plus ' + class"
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
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CirclePlusIconComponent {
  @Input() class: string = 'h-6 w-6';
}
