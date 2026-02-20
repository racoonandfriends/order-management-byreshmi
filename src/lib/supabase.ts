import { createClient } from '@supabase/supabase-js';
import { Order } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_name: string;
          phone: string;
          email: string;
          date: string;
          product_type: string;
          series: string;
          series_other: string | null;
          size: string;
          size_other: string | null;
          wrist_size: number | null;
          opening: number | null;
          display_needed: boolean;
          display_color: string | null;
          display_color_other: string | null;
          notes: string | null;
          price: number;
          deposit: number;
          delivery_date: string;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          customer_name: string;
          phone?: string;
          email?: string;
          date: string;
          product_type: string;
          series: string;
          series_other?: string | null;
          size: string;
          size_other?: string | null;
          wrist_size?: number | null;
          opening?: number | null;
          display_needed?: boolean;
          display_color?: string | null;
          display_color_other?: string | null;
          notes?: string | null;
          price?: number;
          deposit?: number;
          delivery_date?: string;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_number?: string;
          customer_name?: string;
          phone?: string;
          email?: string;
          date?: string;
          product_type?: string;
          series?: string;
          series_other?: string | null;
          size?: string;
          size_other?: string | null;
          wrist_size?: number | null;
          opening?: number | null;
          display_needed?: boolean;
          display_color?: string | null;
          display_color_other?: string | null;
          notes?: string | null;
          price?: number;
          deposit?: number;
          delivery_date?: string;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export const mapDbOrderToOrder = (dbOrder: Database['public']['Tables']['orders']['Row']): Order => {
  return {
    id: dbOrder.id,
    orderNumber: dbOrder.order_number,
    customerName: dbOrder.customer_name,
    phone: dbOrder.phone,
    email: dbOrder.email,
    date: dbOrder.date,
    productType: dbOrder.product_type as Order['productType'],
    series: dbOrder.series,
    seriesOther: dbOrder.series_other || undefined,
    size: dbOrder.size,
    sizeOther: dbOrder.size_other || undefined,
    wristSize: dbOrder.wrist_size || undefined,
    opening: dbOrder.opening || undefined,
    displayNeeded: dbOrder.display_needed,
    displayColor: dbOrder.display_color || undefined,
    displayColorOther: dbOrder.display_color_other || undefined,
    notes: dbOrder.notes || undefined,
    price: dbOrder.price,
    deposit: dbOrder.deposit,
    deliveryDate: dbOrder.delivery_date,
    status: dbOrder.status as Order['status'],
    createdAt: new Date(dbOrder.created_at).getTime(),
    updatedAt: new Date(dbOrder.updated_at).getTime(),
  };
};

export const mapOrderToDbOrder = (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Database['public']['Tables']['orders']['Insert'] => {
  return {
    order_number: '', // Will be generated
    customer_name: order.customerName,
    phone: order.phone || '',
    email: order.email || '',
    date: order.date,
    product_type: order.productType,
    series: order.series,
    series_other: order.seriesOther || null,
    size: order.size,
    size_other: order.sizeOther || null,
    wrist_size: order.wristSize || null,
    opening: order.opening || null,
    display_needed: order.displayNeeded,
    display_color: order.displayColor || null,
    display_color_other: order.displayColorOther || null,
    notes: order.notes || null,
    price: order.price,
    deposit: order.deposit,
    delivery_date: order.deliveryDate || '',
    status: order.status,
  };
};
