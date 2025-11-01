
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-square-icon',
  standalone: true,
  template: `
    <svg
      [attr.class]="'lucide lucide-square ' + class"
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
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SquareIconComponent {
  @Input() class: string = 'h-6 w-6';
}
