import { useEffect, useState } from 'react';
import { Order } from '../types';
import { getOrders } from '../services/orderService';
import PrintOrder from '../components/PrintOrder';

export default function PrintPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderDataParam = params.get('orderData');
    const autoprint = params.get('autoprint');

    if (orderDataParam) {
      try {
        const decodedData = decodeURIComponent(orderDataParam);
        const foundOrder = JSON.parse(decodedData) as Order;

        setOrder(foundOrder);

        if (autoprint === '1') {
          setTimeout(() => {
            window.print();
          }, 500);
        }
      } catch (e) {
        setDebugInfo(`Fel vid parsning av orderdata: ${e}`);
      }
    } else {
      setDebugInfo('Ingen orderdata i URL-parametrar');
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#E8E0DA' }}>
        <p className="text-lg" style={{ color: '#695B3A' }}>Laddar...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8" style={{ backgroundColor: '#E8E0DA' }}>
        <div className="text-center">
          <p className="text-lg mb-4" style={{ color: '#695B3A' }}>Order hittades inte</p>
          {debugInfo && (
            <p className="text-sm text-gray-600 bg-white p-4 rounded border border-gray-300 max-w-2xl">
              {debugInfo}
            </p>
          )}
        </div>
      </div>
    );
  }

  return <PrintOrder order={order} onClose={() => window.close()} />;
}
