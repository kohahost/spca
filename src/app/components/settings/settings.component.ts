import { Component, ChangeDetectionStrategy, signal, inject, OnInit, WritableSignal } from '@angular/core';
import { ApiService, Settings } from '../../services/api.service';
import { FormsModule } from '@angular/forms';
import { SettingsIconComponent } from '../../icons/settings-icon.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, SettingsIconComponent],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent implements OnInit {
  private apiService = inject(ApiService);

  settings: WritableSignal<Partial<Settings>> = signal({});
  isLoading = signal(true);
  isSaving = signal(false);
  
  feeType: WritableSignal<'Base Fee' | 'Custom Fee'> = signal('Base Fee');
  customFee: WritableSignal<string> = signal('0.02');

  ngOnInit() {
    this.fetchSettings();
  }

  async fetchSettings() {
    this.isLoading.set(true);
    try {
      const fetchedSettings = await this.apiService.getSettings();
      this.settings.set(fetchedSettings);
      if (fetchedSettings.fee !== 'Base Fee') {
        this.feeType.set('Custom Fee');
        this.customFee.set(fetchedSettings.fee);
      } else {
        this.feeType.set('Base Fee');
      }
    } catch (error) {
      console.error('Failed to fetch settings', error);
    } finally {
      this.isLoading.set(false);
    }
  }

  async saveSettings() {
    this.isSaving.set(true);
    try {
      const currentSettings = this.settings();
      const payload: Partial<Settings> = {
        ...currentSettings,
        fee: this.feeType() === 'Base Fee' ? 'Base Fee' : this.customFee(),
      };
      await this.apiService.updateSettings(payload);
      alert('Settings updated successfully!');
    } catch (error) {
      console.error('Failed to save settings', error);
      alert('Failed to save settings. Please try again.');
    } finally {
      this.isSaving.set(false);
    }
  }
}
