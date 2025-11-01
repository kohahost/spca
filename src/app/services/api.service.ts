import { Injectable } from '@angular/core';

export interface Log {
  action: string;
  mnemonic: string;
  timestamp: string;
}

export interface Settings {
  maxFlood: string;
  activeSponsors: string;
  fee: string;
  sweep: boolean;
  funderMnemonic: string;
  botAddress: string;
  minSponsorBalance: string;
}

export interface Passphrase {
  _id: string;
  mnemonic: string;
  status?: string;
  amount?: number;
  claimableAt?: string;
  createdAt?: string;
}

export interface Sponsor {
  _id: string;
  mnemonic: string;
  createdAt?: string;
}

export interface BotStatus {
  success: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly baseUrl = 'https://api.zendsdev.web.id/api';
  private readonly authToken = 'Bearer hfhryeujhshbxhdsjjskaas';

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers || {});
    headers.set('Content-Type', 'application/json');
    headers.set('Authorization', this.authToken);

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`);
    }
    return response.json() as Promise<T>;
  }

  // Logs
  getLogs(): Promise<Log[]> {
    return this.request('/logs/noble');
  }

  // Settings
  getSettings(): Promise<Settings> {
    return this.request('/settings/noble');
  }

  updateSettings(settings: Partial<Settings>): Promise<{ _id: string }> {
    return this.request('/settings', {
      method: 'POST',
      body: JSON.stringify({ ...settings, name: 'noble' }),
    });
  }

  // Passphrases
  getPassphrases(): Promise<Passphrase[]> {
    return this.request('/passphrases/list', {
      method: 'POST',
      body: JSON.stringify({ receiverAddress: 'noble' }),
    });
  }
  
  uploadPassphrase(mnemonic: string): Promise<{ success: boolean; feedback?: string; error?: string }> {
    return this.request('/passphrases/upload', {
        method: 'POST',
        body: JSON.stringify({ mnemonic, name: 'noble' }),
    });
  }

  deletePassphrase(id: string): Promise<{ message: string }> {
    return this.request(`/passphrases/${id}`, { method: 'DELETE' });
  }

  // Sponsors
  getSponsors(): Promise<Sponsor[]> {
    return this.request('/sponsors/list', {
      method: 'POST',
      body: JSON.stringify({ name: 'noble' }),
    });
  }
  
  uploadSponsor(mnemonic: string): Promise<{ success: boolean; feedback?: string; error?: string }> {
    return this.request('/sponsors', {
        method: 'POST',
        body: JSON.stringify({ mnemonic, name: 'noble' }),
    });
  }

  deleteSponsor(id: string): Promise<{ message: string }> {
    return this.request(`/sponsors/${id}`, { method: 'DELETE' });
  }

  // Bot Control
  getBotStatus(): Promise<BotStatus> {
    return this.request('/bot/noble/status', { method: 'POST' });
  }

  startBot(): Promise<any> {
    return this.request('/bot/noble/start', { method: 'POST' });
  }

  stopBot(): Promise<any> {
    return this.request('/bot/noble/stop', { method: 'POST' });
  }
}
