
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-layout-dashboard-icon',
  standalone: true,
  template: `
    <svg
      [attr.class]="'lucide lucide-layout-dashboard ' + class"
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
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutDashboardIconComponent {
  @Input() class: string = 'h-6 w-6';
}
