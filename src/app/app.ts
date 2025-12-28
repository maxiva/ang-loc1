import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ang-loc1');
  protected userStatus = signal<'online'| 'offline'>('offline');

  goOnline() {
    this.userStatus.set('online');
  }
  goOffline() {
    this.userStatus.set('offline');
  }

  protected toggleStatus() {
    this.userStatus.update(status => status === 'online' ? 'offline' : 'online');
  }
}
