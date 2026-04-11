import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ADMIN_PASSWORD } from '../models/constants';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private adminUnlockedSubj = new BehaviorSubject<boolean>(false);
  public adminUnlocked$: Observable<boolean> = this.adminUnlockedSubj.asObservable();

  constructor() { }

  checkAdminPassword(password: string): boolean {
    const isCorrect = password === ADMIN_PASSWORD;
    if (isCorrect) {
      this.adminUnlockedSubj.next(true);
    }
    return isCorrect;
  }

  unlockAdmin(): void {
    this.adminUnlockedSubj.next(true);
  }

  lockAdmin(): void {
    this.adminUnlockedSubj.next(false);
  }

  isAdminUnlocked(): boolean {
    return this.adminUnlockedSubj.value;
  }
}
