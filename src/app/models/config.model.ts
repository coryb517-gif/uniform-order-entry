import { OrderItem } from './order.model';

export interface Package {
  name: string;
  items: OrderItem[];
}

export interface Config {
  locations: string[];
  costCenters: { [location: string]: string[] };
  packages: Package[];
}
