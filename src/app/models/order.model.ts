export interface SizeObj {
  waist?: string;
  inseam?: string;
  size?: string;
  length?: string;
}

export interface OrderItem {
  code: string;
  desc: string;
  qty: number;
  sizeType: 'pant' | 'shirt' | 'jacket' | 'coverall';
  sizes?: SizeObj;
  sizeDisplay?: string;
}

export interface Order {
  orderId?: string;
  date: string; // ISO string
  location: string;
  firstName: string;
  lastName: string;
  nickname?: string;
  costCenter: string;
  package: string;
  items: OrderItem[];
  csrOrderedDate?: string;
}
