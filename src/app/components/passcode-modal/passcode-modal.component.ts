import { Component, Output, EventEmitter, signal, ChangeDetectionStrategy, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-passcode-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './passcode-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasscodeModalComponent {
  @Output() loginSuccess = new EventEmitter<void>();

  passcode: WritableSignal<string> = signal('');
  rememberMe: WritableSignal<boolean> = signal(true);
  error: WritableSignal<string> = signal('');
  showPassword: WritableSignal<boolean> = signal(false);

  private readonly correctPasscode = 'JRUEOTOX3D2BSGD';

  checkPasscode(event: Event): void {
    event.preventDefault();
    if (this.passcode() === this.correctPasscode) {
      if (this.rememberMe()) {
        localStorage.setItem('site_ok', '1');
      } else {
        sessionStorage.setItem('site_ok', '1');
      }
      this.loginSuccess.emit();
    } else {
      this.error.set('Wrong passcode. Try again.');
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(value => !value);
  }

  async pasteFromClipboard() {
    try {
      const text = await navigator.clipboard.readText();
      this.passcode.set(text || '');
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err);
    }
  }
}
