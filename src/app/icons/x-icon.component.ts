
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-x-icon',
  standalone: true,
  template: `
    <svg
      [attr.class]="'lucide lucide-x ' + class"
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class XIconComponent {
  @Input() class: string = 'h-6 w-6';
}
