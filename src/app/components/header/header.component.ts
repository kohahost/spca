import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { BotIconComponent } from '../../icons/bot-icon.component';
import { MenuIconComponent } from '../../icons/menu-icon.component';
import { XIconComponent } from '../../icons/x-icon.component';
import { LayoutDashboardIconComponent } from '../../icons/layout-dashboard-icon.component';
import { Tab } from '../layout/layout.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [BotIconComponent, MenuIconComponent, XIconComponent, LayoutDashboardIconComponent],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  sidebarOpen = input.required<boolean>();
  toggleSidebar = output<void>();
  navigateTo = output<Tab>();

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  onNavigateTo(tab: Tab) {
    this.navigateTo.emit(tab);
  }
}
