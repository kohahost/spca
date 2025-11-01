import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { OverviewComponent } from '../overview/overview.component';
import { SponsorsComponent } from '../sponsors/sponsors.component';
import { WalletsComponent } from '../wallets/wallets.component';
import { SettingsComponent } from '../settings/settings.component';
import { ActivitiesComponent } from '../activities/activities.component';

export type Tab = 'overview' | 'sponsors' | 'wallets' | 'settings' | 'activities';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    HeaderComponent,
    SidebarComponent,
    OverviewComponent,
    SponsorsComponent,
    WalletsComponent,
    SettingsComponent,
    ActivitiesComponent
  ],
  templateUrl: './layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {
  activeTab = signal<Tab>('overview');
  sidebarOpen = signal<boolean>(false);

  setActiveTab(tab: Tab): void {
    this.activeTab.set(tab);
    this.sidebarOpen.set(false);
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(open => !open);
  }
}
