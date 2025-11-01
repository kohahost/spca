import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { ApiService, Log } from '../../services/api.service';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { ActivityIconComponent } from '../../icons/activity-icon.component';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [TimeAgoPipe, ActivityIconComponent],
  templateUrl: './activities.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivitiesComponent implements OnInit {
  private apiService = inject(ApiService);

  logs = signal<Log[]>([]);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.fetchLogs();
  }

  async fetchLogs() {
    this.loading.set(true);
    try {
      const fetchedLogs = await this.apiService.getLogs();
      this.logs.set(fetchedLogs.reverse());
    } catch (error) {
      console.error('Failed to fetch logs', error);
    } finally {
      this.loading.set(false);
    }
  }

  shortenMnemonic(mnemonic: string): string {
    if (!mnemonic || mnemonic.length < 30) return mnemonic;
    return `${mnemonic.slice(0, 15)}...${mnemonic.slice(-15)}`;
  }
}
