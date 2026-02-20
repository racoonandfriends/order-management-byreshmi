export type ProductType = 'Soulwear – Cuff' | 'Dead Gorgeous – Skulptur';

export type OrderStatus = 'Ny' | 'I produktion' | 'Klar' | 'Levererad';

export type DisplayColor = 'Mörkbrun (#695B3A)' | 'Varm vit (#E8E0DA)' | 'Svart (#1C1A1A)' | string;

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  date: string;
  productType: ProductType;
  series: string;
  seriesOther?: string;
  size: string;
  sizeOther?: string;
  wristSize?: number;
  opening?: number;
  displayNeeded: boolean;
  displayColor?: DisplayColor;
  displayColorOther?: string;
  notes?: string;
  price: number;
  deposit: number;
  deliveryDate: string;
  status: OrderStatus;
  createdAt: number;
  updatedAt: number;
}
