import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  currentView = 'entry';

  constructor(
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit(): void {}

  navigate(route: string): void {
    if (route === 'admin' && !this.auth.isAdminUnlocked()) {
      this.auth.lockAdmin();
    }
    this.router.navigate([route]);
    this.updateCurrentView(route);
  }

  private updateCurrentView(route: string): void {
    if (route.startsWith('admin')) {
      this.currentView = 'admin';
    } else if (route.startsWith('history')) {
      this.currentView = 'history';
    } else if (route.startsWith('transfer')) {
      this.currentView = 'transfer';
    } else {
      this.currentView = 'entry';
    }
  }
}
