import { Component, PLATFORM_ID, Inject, signal, effect, ChangeDetectionStrategy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PasscodeModalComponent } from './app/components/passcode-modal/passcode-modal.component';
import { LayoutComponent } from './app/components/layout/layout.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [PasscodeModalComponent, LayoutComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  isAuthenticated = signal<boolean>(false);
  isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (this.isBrowser) {
      this.checkAuth();
    }
  }

  checkAuth(): void {
    const isOk = localStorage.getItem('site_ok') === '1' || sessionStorage.getItem('site_ok') === '1';
    this.isAuthenticated.set(isOk);
  }

  handleLoginSuccess(): void {
    this.isAuthenticated.set(true);
  }
}
