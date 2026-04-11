import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Config, Package } from '../models/config.model';
import { StorageService } from './storage.service';
import { DEFAULT_LOCATIONS, DEFAULT_COST_CENTERS, DEFAULT_PACKAGES } from '../models/constants';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private config!: Config;
  private locationsSubj = new BehaviorSubject<string[]>([]);
  private costCentersSubj = new BehaviorSubject<{ [key: string]: string[] }>({});
  private packagesSubj = new BehaviorSubject<Package[]>([]);

  public locations$: Observable<string[]> = this.locationsSubj.asObservable();
  public costCenters$: Observable<{ [key: string]: string[] }> = this.costCentersSubj.asObservable();
  public packages$: Observable<Package[]> = this.packagesSubj.asObservable();

  constructor(private storage: StorageService) {
    this.loadConfig();
  }

  private loadConfig(): void {
    const saved = this.storage.getConfig();
    if (saved && saved.locations && saved.costCenters && saved.packages) {
      this.config = saved;
      console.log('Loaded config from storage:', this.config);
    } else {
      this.config = {
        locations: DEFAULT_LOCATIONS,
        costCenters: DEFAULT_COST_CENTERS,
        packages: DEFAULT_PACKAGES
      };
      console.log('No saved config, using defaults:', this.config);
      this.saveConfig();
    }
    this.updateSubjects();
  }

  private updateSubjects(): void {
    console.log('Updating subjects with:', {
      locations: this.config.locations?.length,
      costCenters: Object.keys(this.config.costCenters).length,
      packages: this.config.packages?.length
    });
    this.locationsSubj.next(this.config.locations);
    this.costCentersSubj.next(this.config.costCenters);
    this.packagesSubj.next(this.config.packages);
  }

  private saveConfig(): void {
    this.storage.saveConfig(this.config);
  }

  // Location methods
  addLocation(name: string): void {
    if (!name || this.config.locations.includes(name)) return;
    this.config.locations.push(name);
    this.config.locations.sort();
    this.config.costCenters[name] = [];
    this.saveConfig();
    this.updateSubjects();
  }

  removeLocation(name: string): void {
    this.config.locations = this.config.locations.filter(l => l !== name);
    delete this.config.costCenters[name];
    this.saveConfig();
    this.updateSubjects();
  }

  // Cost center methods
  addCostCenter(location: string, costCenter: string): void {
    if (!location || !costCenter) return;
    if (!this.config.costCenters[location]) {
      this.config.costCenters[location] = [];
    }
    this.config.costCenters[location].push(costCenter);
    this.saveConfig();
    this.updateSubjects();
  }

  removeCostCenter(location: string, costCenter: string): void {
    if (this.config.costCenters[location]) {
      this.config.costCenters[location] = this.config.costCenters[location].filter(cc => cc !== costCenter);
      this.saveConfig();
      this.updateSubjects();
    }
  }

  // Package methods
  savePackage(pkg: Package, index?: number): void {
    if (!pkg || !pkg.name) return;
    if (index !== undefined && index >= 0) {
      this.config.packages[index] = pkg;
    } else {
      this.config.packages.push(pkg);
    }
    this.saveConfig();
    this.updateSubjects();
  }

  removePackage(index: number): void {
    if (index >= 0 && index < this.config.packages.length) {
      this.config.packages.splice(index, 1);
      this.saveConfig();
      this.updateSubjects();
    }
  }

  // Get methods
  getLocations(): string[] {
    return this.config.locations;
  }

  getCostCentersForLocation(location: string): string[] {
    const cc = this.config.costCenters[location] || [];
    console.log('getCostCentersForLocation(' + location + '):', cc);
    return cc;
  }

  getPackages(): Package[] {
    return this.config.packages;
  }

  getPackageByName(name: string): Package | undefined {
    const pkg = this.config.packages.find(p => p.name === name);
    console.log('getPackageByName(' + name + '):', pkg);
    return pkg;
  }
}
