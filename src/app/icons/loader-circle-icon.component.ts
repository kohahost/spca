
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-loader-circle-icon',
  standalone: true,
  template: `
    <svg
      [attr.class]="'lucide lucide-loader-circle ' + class"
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
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoaderCircleIconComponent {
  @Input() class: string = 'h-6 w-6';
}
