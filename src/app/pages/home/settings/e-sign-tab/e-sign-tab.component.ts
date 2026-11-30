import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { SETTING } from '@constants/settings';
import { IconComponent } from '@shared/components/icon/icon.component';
import { DataService } from '@shared/services/data.service';
import { environment } from 'environments/environment';

@Component({
  selector: 'app-e-sign-tab',
  imports: [IconComponent],
  templateUrl: './e-sign-tab.component.html',
  styleUrl: './e-sign-tab.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ESignTabComponent implements OnInit {
  readonly content = SETTING.eSign;

  private readonly data = inject(DataService);
  private readonly toast = inject(ToastrService);
  private readonly destroyRef = inject(DestroyRef);

  readonly isActive = computed(() => this.data.isESignActive());
  readonly isPending = computed(() => this.data.eSignStatus() === 'Pending');
  readonly isVerifying = signal(false);

  private popupTimer: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    void this.data.refreshESignStatus();
    this.destroyRef.onDestroy(() => this.clearPopupTimer());
  }

  verify() {
    if (this.isVerifying() || this.isPending()) return;

    const id = this.data.providerIdForEsign();
    if (id == null) {
      this.toast.error('Provider ID not available.', 'Error!');
      return;
    }

    const popup = window.open(`${environment.idMeUrl}${id}`, 'idme_esign', 'height=500,width=550');
    if (!popup) {
      this.toast.error('Popup blocked. Please allow popups and try again.', 'Error!');
      return;
    }

    popup.focus();
    this.isVerifying.set(true);
    this.clearPopupTimer();
    this.popupTimer = setInterval(() => {
      if (popup.closed) {
        this.clearPopupTimer();
        void this.data.refreshESignStatus().finally(() => {
          this.isVerifying.set(false);
        });
      }
    }, 1000);
  }

  private clearPopupTimer() {
    if (this.popupTimer != null) {
      clearInterval(this.popupTimer);
      this.popupTimer = null;
    }
  }
}
