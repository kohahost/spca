import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { ApiService, Passphrase, Sponsor } from '../../services/api.service';
import { CommonModule } from '@angular/common';

import { WalletIconComponent } from '../../icons/wallet-icon.component';
import { TimerIconComponent } from '../../icons/timer-icon.component';
import { UsersIconComponent } from '../../icons/users-icon.component';
import { CoinsIconComponent } from '../../icons/coins-icon.component';
import { XIconComponent } from '../../icons/x-icon.component';

interface StatCard {
  title: string;
  value: number;
  icon: any;
}

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, WalletIconComponent, TimerIconComponent, UsersIconComponent, CoinsIconComponent, XIconComponent],
  templateUrl: './overview.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OverviewComponent implements OnInit {
  private apiService = inject(ApiService);

  stats = signal<StatCard[]>([]);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.fetchStats();
  }

  async fetchStats() {
    this.loading.set(true);
    try {
      const [passphrases, sponsors] = await Promise.all([
        this.apiService.getPassphrases(),
        this.apiService.getSponsors(),
      ]);

      const totalWallets = passphrases.length;
      const lockedWallets = passphrases.filter(p => p.status === 'pending' && p.claimableAt != null).length;
      const claimedWallets = passphrases.filter(p => p.status === 'claimed').length;
      const failedWallets = passphrases.filter(p => p.status === 'failed').length;
      const totalSponsors = sponsors.length;

      this.stats.set([
        { title: 'Total Wallets', value: totalWallets, icon: WalletIconComponent },
        { title: 'Locked Wallets', value: lockedWallets, icon: TimerIconComponent },
        { title: 'Sponsors', value: totalSponsors, icon: UsersIconComponent },
        { title: 'Failed', value: failedWallets, icon: XIconComponent },
        { title: 'Claimed', value: claimedWallets, icon: CoinsIconComponent },
      ]);
    } catch (error) {
      console.error('Failed to fetch stats', error);
    } finally {
      this.loading.set(false);
    }
  }
}
