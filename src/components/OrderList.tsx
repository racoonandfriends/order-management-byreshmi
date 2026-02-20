import { useState, useMemo } from 'react';
import { Order } from '../types';
import { Search, Edit, ArrowLeft, FileText } from 'lucide-react';

interface OrderListProps {
  orders: Order[];
  onEdit: (order: Order) => void;
  onPrint: (order: Order) => void;
  onBack: () => void;
}

export default function OrderList({ orders, onEdit, onPrint, onBack }: OrderListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = useMemo(() => {
    const sorted = [...orders].sort((a, b) => b.createdAt - a.createdAt);

    if (!searchTerm.trim()) return sorted;

    const term = searchTerm.toLowerCase();
    return sorted.filter(order =>
      order.customerName.toLowerCase().includes(term)
    );
  }, [orders, searchTerm]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ny':
        return '#3B82F6';
      case 'I produktion':
        return '#F59E0B';
      case 'Klar':
        return '#10B981';
      case 'Levererad':
        return '#6B7280';
      default:
        return '#695B3A';
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6" style={{ backgroundColor: '#E8E0DA' }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white hover:bg-opacity-50 rounded-full transition"
            style={{ color: '#695B3A' }}
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl font-bold" style={{ color: '#F56A00' }}>
            Orderlista
          </h1>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2"
              size={20}
              style={{ color: '#695B3A' }}
            />
            <input
              type="text"
              placeholder="Sök på kundnamn..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-opacity-50 outline-none"
              style={{ backgroundColor: 'white' }}
            />
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center" style={{ color: '#695B3A' }}>
            {searchTerm ? 'Inga ordrar hittades' : 'Inga ordrar ännu'}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-bold" style={{ color: '#695B3A' }}>
                          {order.customerName}
                        </h3>
                        <p className="text-sm text-gray-500">{order.orderNumber}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">Produkttyp:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.productType}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Serie:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.series === 'Annat…' ? order.seriesOther : order.series}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Storlek:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.size === 'Annat…' ? order.sizeOther : order.size}
                        </span>
                      </div>
                      {order.productType === 'Soulwear – Cuff' && (order.wristSize || order.opening) && (
                        <div>
                          <span className="text-gray-500">Mått:</span>
                          <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                            {order.wristSize ? `H: ${order.wristSize}cm` : ''}{order.wristSize && order.opening ? ' | ' : ''}{order.opening ? `Ö: ${order.opening}cm` : ''}
                          </span>
                        </div>
                      )}
                      <div>
                        <span className="text-gray-500">Pris:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.price.toLocaleString('sv-SE')} SEK
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Datum:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.date}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Status:</span>
                        <span
                          className="ml-2 px-2 py-1 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: getStatusColor(order.status) }}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>

                    {order.displayNeeded && (
                      <div className="text-sm">
                        <span className="text-gray-500">Display:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          Ja - {order.displayColor || order.displayColorOther}
                        </span>
                      </div>
                    )}

                    {order.deliveryDate && (
                      <div className="text-sm">
                        <span className="text-gray-500">Leveransdatum:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.deliveryDate}
                        </span>
                      </div>
                    )}

                    {order.notes && (
                      <div className="text-sm">
                        <span className="text-gray-500">Notering:</span>
                        <span className="ml-2 font-medium" style={{ color: '#695B3A' }}>
                          {order.notes.length > 50 ? `${order.notes.substring(0, 50)}...` : order.notes}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 self-end md:self-start">
                    <button
                      onClick={() => onEdit(order)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white hover:opacity-90 transition"
                      style={{ backgroundColor: '#F56A00' }}
                    >
                      <Edit size={16} />
                      Redigera
                    </button>
                    <button
                      onClick={() => onPrint(order)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white hover:opacity-90 transition"
                      style={{ backgroundColor: '#695B3A' }}
                    >
                      <FileText size={16} />
                      Skapa orderblad
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
