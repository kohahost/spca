import { Component, ChangeDetectionStrategy, signal, inject, OnInit, WritableSignal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, Passphrase } from '../../services/api.service';
import { TimeAgoPipe } from '../../pipes/time-ago.pipe';
import { WalletIconComponent } from '../../icons/wallet-icon.component';
import { CirclePlusIconComponent } from '../../icons/circle-plus-icon.component';
import { LoaderCircleIconComponent } from '../../icons/loader-circle-icon.component';
import { CheckIconComponent } from '../../icons/check-icon.component';
import { XIconComponent } from '../../icons/x-icon.component';

interface UploadMessage {
  msg?: string;
  error?: string;
}

@Component({
  selector: 'app-wallets',
  standalone: true,
  imports: [CommonModule, FormsModule, TimeAgoPipe, WalletIconComponent, CirclePlusIconComponent, LoaderCircleIconComponent, CheckIconComponent, XIconComponent],
  templateUrl: './wallets.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WalletsComponent implements OnInit {
  private apiService = inject(ApiService);

  mnemonicsInput = signal('');
  uploadLogs: WritableSignal<UploadMessage[]> = signal([]);
  isUploading = signal(false);

  allData = signal<Passphrase[]>([]);
  dataLoading = signal(true);
  
  // Table state
  filterText = signal('');
  statusFilter = signal('__ALL__');
  sortBy = signal<'createdAt' | 'claimableAt' | 'status'>('createdAt');
  sortDirection = signal<'asc' | 'desc'>('desc');
  currentPage = signal(1);
  rowsPerPage = signal(10);
  
  // Copy/Delete state
  copiedId = signal<string | null>(null);
  deletingId = signal<string | null>(null);

  uniqueStatuses = computed(() => {
    const statuses = new Set(this.allData().map(item => item.status).filter(Boolean));
    return Array.from(statuses).sort();
  });
  
  filteredData = computed(() => {
    const data = this.allData();
    const filter = this.filterText().toLowerCase();
    const status = this.statusFilter();
    
    return data
      .filter(item => (status === '__ALL__' || item.status === status))
      .filter(item => !filter || item.mnemonic.toLowerCase().includes(filter));
  });
  
  sortedData = computed(() => {
    const data = [...this.filteredData()];
    const key = this.sortBy();
    const direction = this.sortDirection() === 'asc' ? 1 : -1;
    
    return data.sort((a, b) => {
      const valA = (key === 'status' ? a.status || '' : new Date(a[key] || 0).getTime()) as any;
      const valB = (key === 'status' ? b.status || '' : new Date(b[key] || 0).getTime()) as any;
      if (valA < valB) return -1 * direction;
      if (valA > valB) return 1 * direction;
      return 0;
    });
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.sortedData().length / this.rowsPerPage())));
  
  paginatedData = computed(() => {
    const data = this.sortedData();
    const start = (this.currentPage() - 1) * this.rowsPerPage();
    const end = start + this.rowsPerPage();
    return data.slice(start, end);
  });
  

  ngOnInit() {
    this.fetchData();
  }

  async fetchData() {
    this.dataLoading.set(true);
    try {
      const data = await this.apiService.getPassphrases();
      this.allData.set(data);
    } catch (e) {
      console.error('Failed to fetch passphrases', e);
    } finally {
      this.dataLoading.set(false);
    }
  }

  async uploadWallets() {
    this.isUploading.set(true);
    this.uploadLogs.set([{ msg: 'Setting up wallets for upload' }]);
    
    const mnemonics = this.mnemonicsInput().trim().split(/\s+/).filter(m => m.length > 0);
    const wallets = this.chunkArray(mnemonics, 24);
    
    await this.delay(500);
    this.uploadLogs.update(logs => [...logs, { msg: `Discovered ${wallets.length} wallets for upload` }]);
    await this.delay(500);

    for (const wallet of wallets) {
      const mnemonic = wallet.join(' ');
      this.uploadLogs.update(logs => [...logs, { msg: `Uploading: ${mnemonic.slice(0, 15)}...` }]);
      try {
        const result = await this.apiService.uploadPassphrase(mnemonic);
        this.uploadLogs.update(logs => [...logs, result.success ? { msg: result.feedback } : { error: result.error }]);
      } catch (e) {
        this.uploadLogs.update(logs => [...logs, { error: 'Upload failed for a wallet' }]);
      }
      await this.delay(1000);
    }
    
    this.uploadLogs.update(logs => [...logs, { msg: 'Uploading completed.' }]);
    this.mnemonicsInput.set('');
    this.isUploading.set(false);
    this.fetchData(); // Refresh data
  }

  async handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this passphrase?')) return;
    this.deletingId.set(id);
    try {
      await this.apiService.deletePassphrase(id);
      this.allData.update(data => data.filter(item => item._id !== id));
      alert('Passphrase deleted.');
    } catch (e) {
      console.error('Delete failed', e);
      alert('Delete failed.');
    } finally {
      this.deletingId.set(null);
    }
  }
  
  async copyMnemonic(mnemonic: string, id: string) {
    try {
      await navigator.clipboard.writeText(mnemonic);
      this.copiedId.set(id);
      setTimeout(() => this.copiedId.set(null), 1200);
    } catch (e) {
      alert('Failed to copy.');
    }
  }

  changePage(page: number) {
    this.currentPage.set(Math.min(Math.max(1, page), this.totalPages()));
  }

  toggleSortDirection() {
    this.sortDirection.update(dir => dir === 'asc' ? 'desc' : 'asc');
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private chunkArray(array: string[], size: number): string[][] {
    const result = [];
    for (let i = 0; i < array.length; i += size) {
      result.push(array.slice(i, i + size));
    }
    return result;
  }
}
