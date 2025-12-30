import {Component, computed, inject, OnInit, signal} from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import {OidcSecurityService} from 'angular-auth-oidc-client';
import {AuthService} from './shared/auth-service';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private oidcSecurityService = inject(OidcSecurityService);
  protected authService = inject(AuthService);

  ngOnInit() {
    this.oidcSecurityService.checkAuth().subscribe(({ isAuthenticated, userData, accessToken, idToken }) => {
      console.log('app authenticated', isAuthenticated);
    });
  }
  protected readonly title = signal('ang-loc1');
  protected userStatus = signal<'online'| 'offline' | 'away'>('offline');
  notificationsEnabled = computed( () => this.userStatus() === 'online')
  statusMessage = computed(() => {
    const status = this.userStatus();
    switch (status) {
      case 'online':
        return 'Available for meetings and messages';
      case 'away':
        return 'Temporarily away, will respond soon';
      case 'offline':
        return 'Not available, check back later';
      default:
        return 'Status unknown';
    }
  });
  isWithinWorkingHours = computed(() => {
    const now = new Date();
    const hour = now.getHours();
    const isWeekday = now.getDay() > 0 && now.getDay() < 6;
    return isWeekday && hour >= 9 && hour < 17 && this.userStatus() !== 'offline';
  });
  goOnline() {
    this.userStatus.set('online');
  }
  goOffline() {
    this.userStatus.set('offline');
  }

  goAway() {
    this.userStatus.set('away');
  }
  toggleStatus() {
    const current = this.userStatus();
    switch (current) {
      case 'offline':
        this.userStatus.set('online');
        break;
      case 'online':
        this.userStatus.set('away');
        break;
      case 'away':
        this.userStatus.set('offline');
        break;
    }
  }
}
