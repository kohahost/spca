import { Component, ChangeDetectionStrategy, input, output, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, BotStatus } from '../../services/api.service';
import { Tab } from '../layout/layout.component';

import { UsersIconComponent } from '../../icons/users-icon.component';
import { WalletIconComponent } from '../../icons/wallet-icon.component';
import { SettingsIconComponent } from '../../icons/settings-icon.component';
import { ActivityIconComponent } from '../../icons/activity-icon.component';
import { LoaderCircleIconComponent } from '../../icons/loader-circle-icon.component';
import { PlayIconComponent } from '../../icons/play-icon.component';
import { SquareIconComponent } from '../../icons/square-icon.component';
import { WritableSignal, signal } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    UsersIconComponent,
    WalletIconComponent,
    SettingsIconComponent,
    ActivityIconComponent,
    LoaderCircleIconComponent,
    PlayIconComponent,
    SquareIconComponent
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  sidebarOpen = input.required<boolean>();
  activeTab = input.required<Tab>();
  navigateTo = output<Tab>();
  closeSidebar = output<void>();

  private apiService = inject(ApiService);

  isOnline: WritableSignal<boolean> = signal(false);
  isLoading: WritableSignal<boolean> = signal(false);

  navItems = [
    { key: 'sponsors' as Tab, label: 'Sponsors', icon: UsersIconComponent },
    { key: 'wallets' as Tab, label: 'Wallets', icon: WalletIconComponent },
    { key: 'settings' as Tab, label: 'Settings', icon: SettingsIconComponent },
    { key: 'activities' as Tab, label: 'Activities', icon: ActivityIconComponent },
  ];

  constructor() {
    effect(() => {
        this.fetchBotStatus();
    }, { allowSignalWrites: true });
  }

  async fetchBotStatus() {
      try {
          const status: BotStatus = await this.apiService.getBotStatus();
          this.isOnline.set(status.success);
      } catch (error) {
          console.error('Failed to fetch bot status', error);
          this.isOnline.set(false);
      }
  }

  onNavigateTo(tab: Tab) {
    this.navigateTo.emit(tab);
  }
  
  async handleBotToggle() {
      this.isLoading.set(true);
      try {
          if (this.isOnline()) {
              await this.apiService.stopBot();
          } else {
              await this.apiService.startBot();
          }
          await this.fetchBotStatus();
      } catch (error) {
          console.error('Failed to toggle bot state', error);
      } finally {
          this.isLoading.set(false);
      }
  }
}
