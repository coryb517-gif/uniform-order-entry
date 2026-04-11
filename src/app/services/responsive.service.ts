import { Injectable } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResponsiveService {
  public isMobile$: Observable<boolean>;

  constructor(private breakpointObserver: BreakpointObserver) {
    // Custom breakpoint for 640px (matching the app's mobile threshold)
    this.isMobile$ = this.breakpointObserver
      .observe(['(max-width: 640px)'])
      .pipe(
        map(result => result.matches)
      );
  }
}
