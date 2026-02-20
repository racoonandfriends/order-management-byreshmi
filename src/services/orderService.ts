import { Order } from '../types';
import { supabase, mapDbOrderToOrder, mapOrderToDbOrder } from '../lib/supabase';

export const generateOrderNumber = async (): Promise<string> => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const prefix = `BR-${year}${month}${day}`;

  const { data: orders } = await supabase
    .from('orders')
    .select('order_number')
    .like('order_number', `${prefix}%`)
    .order('order_number', { ascending: false });

  const nextNumber = String((orders?.length || 0) + 1).padStart(3, '0');
  return `${prefix}-${nextNumber}`;
};

export const getOrders = async (): Promise<Order[]> => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching orders:', error);
      return [];
    }

    return data ? data.map(mapDbOrderToOrder) : [];
  } catch (error) {
    console.error('Error reading orders:', error);
    return [];
  }
};

export const saveOrder = async (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Promise<Order> => {
  const orderNumber = await generateOrderNumber();
  const dbOrder = mapOrderToDbOrder(order);

  const { data, error } = await supabase
    .from('orders')
    .insert({
      ...dbOrder,
      order_number: orderNumber,
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving order:', error);
    throw new Error('Failed to save order');
  }

  return mapDbOrderToOrder(data);
};

export const updateOrder = async (id: string, updates: Partial<Order>): Promise<Order | null> => {
  const dbUpdates: any = {};

  if (updates.customerName !== undefined) dbUpdates.customer_name = updates.customerName;
  if (updates.phone !== undefined) dbUpdates.phone = updates.phone;
  if (updates.email !== undefined) dbUpdates.email = updates.email;
  if (updates.date !== undefined) dbUpdates.date = updates.date;
  if (updates.productType !== undefined) dbUpdates.product_type = updates.productType;
  if (updates.series !== undefined) dbUpdates.series = updates.series;
  if (updates.seriesOther !== undefined) dbUpdates.series_other = updates.seriesOther || null;
  if (updates.size !== undefined) dbUpdates.size = updates.size;
  if (updates.sizeOther !== undefined) dbUpdates.size_other = updates.sizeOther || null;
  if (updates.wristSize !== undefined) dbUpdates.wrist_size = updates.wristSize || null;
  if (updates.opening !== undefined) dbUpdates.opening = updates.opening || null;
  if (updates.displayNeeded !== undefined) dbUpdates.display_needed = updates.displayNeeded;
  if (updates.displayColor !== undefined) dbUpdates.display_color = updates.displayColor || null;
  if (updates.displayColorOther !== undefined) dbUpdates.display_color_other = updates.displayColorOther || null;
  if (updates.notes !== undefined) dbUpdates.notes = updates.notes || null;
  if (updates.price !== undefined) dbUpdates.price = updates.price;
  if (updates.deposit !== undefined) dbUpdates.deposit = updates.deposit;
  if (updates.deliveryDate !== undefined) dbUpdates.delivery_date = updates.deliveryDate;
  if (updates.status !== undefined) dbUpdates.status = updates.status;

  dbUpdates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from('orders')
    .update(dbUpdates)
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error updating order:', error);
    return null;
  }

  return data ? mapDbOrderToOrder(data) : null;
};

export const deleteOrder = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting order:', error);
    return false;
  }

  return true;
};

export const exportToCSV = async (): Promise<void> => {
  const orders = await getOrders();

  const headers = [
    'Ordernummer',
    'Kundnamn',
    'Telefon',
    'E-post',
    'Datum',
    'Produkttyp',
    'Serie',
    'Storlek',
    'Handled (cm)',
    'Öppning (cm)',
    'Display önskas',
    'Displayfärg',
    'Notering',
    'Pris',
    'Deposition',
    'Leveransdatum',
    'Status',
  ];

  const rows = orders.map(order => [
    order.orderNumber,
    order.customerName,
    order.phone,
    order.email,
    order.date,
    order.productType,
    order.series === 'Annat…' ? order.seriesOther || '' : order.series || '',
    order.size === 'Annat…' ? order.sizeOther || '' : order.size || '',
    order.wristSize?.toString() || '',
    order.opening?.toString() || '',
    order.displayNeeded ? 'Ja' : 'Nej',
    order.displayNeeded ? (order.displayColor === 'Annat…' ? order.displayColorOther || '' : order.displayColor || '') : '',
    order.notes || '',
    order.price.toString(),
    order.deposit.toString(),
    order.deliveryDate,
    order.status,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `ordrar_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
