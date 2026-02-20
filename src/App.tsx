import { useState, useEffect } from 'react';
import { Order } from './types';
import { getOrders, exportToCSV } from './services/orderService';
import OrderForm from './components/OrderForm';
import OrderList from './components/OrderList';
import PrintPage from './pages/PrintPage';
import { Plus, List, Download } from 'lucide-react';

type View = 'home' | 'list' | 'form';

function App() {
  const [view, setView] = useState<View>('home');
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | undefined>();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('print') === 'true') {
      return;
    }
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const loadedOrders = await getOrders();
    setOrders(loadedOrders);
  };

  const handleNewOrder = () => {
    setSelectedOrder(undefined);
    setView('form');
  };

  const handleEditOrder = (order: Order) => {
    setSelectedOrder(order);
    setView('form');
  };

  const handleCloseForm = () => {
    setSelectedOrder(undefined);
    setView('home');
  };

  const handleSaveOrder = () => {
    loadOrders();
    setSelectedOrder(undefined);
    setView('home');
  };

  const handleExport = async () => {
    await exportToCSV();
  };

  const handlePrintOrder = (order: Order) => {
    const orderData = encodeURIComponent(JSON.stringify(order));
    const printUrl = `${window.location.origin}${window.location.pathname}?print=true&orderData=${orderData}&autoprint=1`;
    window.open(printUrl, '_blank');
  };

  const params = new URLSearchParams(window.location.search);
  if (params.get('print') === 'true') {
    return <PrintPage />;
  }

  if (view === 'list') {
    return (
      <OrderList
        orders={orders}
        onEdit={handleEditOrder}
        onPrint={handlePrintOrder}
        onBack={() => setView('home')}
      />
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E8E0DA' }}>
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#F56A00' }}>
            by Reshmi
          </h1>
          <p className="text-xl md:text-2xl font-light" style={{ color: '#695B3A' }}>
            Order (MVP)
          </p>
        </div>

        <div className="grid gap-4 md:gap-6">
          <button
            onClick={handleNewOrder}
            className="bg-white rounded-lg p-6 md:p-8 hover:shadow-lg transition flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-full"
                style={{ backgroundColor: '#F56A00' }}
              >
                <Plus size={28} className="text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-xl md:text-2xl font-bold" style={{ color: '#695B3A' }}>
                  Ny order
                </h2>
                <p className="text-sm text-gray-500 mt-1">Skapa en ny order</p>
              </div>
            </div>
            <div
              className="text-2xl group-hover:translate-x-2 transition-transform"
              style={{ color: '#F56A00' }}
            >
              →
            </div>
          </button>

          <button
            onClick={() => setView('list')}
            className="bg-white rounded-lg p-6 md:p-8 hover:shadow-lg transition flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-full"
                style={{ backgroundColor: '#695B3A' }}
              >
                <List size={28} className="text-white" />
              </div>
              <div className="text-left">
                <h2 className="text-xl md:text-2xl font-bold" style={{ color: '#695B3A' }}>
                  Orderlista
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {orders.length} {orders.length === 1 ? 'order' : 'ordrar'}
                </p>
              </div>
            </div>
            <div
              className="text-2xl group-hover:translate-x-2 transition-transform"
              style={{ color: '#695B3A' }}
            >
              →
            </div>
          </button>

          <button
            onClick={handleExport}
            className="bg-white rounded-lg p-6 md:p-8 hover:shadow-lg transition flex items-center justify-between group"
            disabled={orders.length === 0}
          >
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-full"
                style={{
                  backgroundColor: orders.length > 0 ? '#695B3A' : '#D1D5DB',
                }}
              >
                <Download size={28} className="text-white" />
              </div>
              <div className="text-left">
                <h2
                  className="text-xl md:text-2xl font-bold"
                  style={{ color: orders.length > 0 ? '#695B3A' : '#9CA3AF' }}
                >
                  Exportera CSV
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {orders.length > 0
                    ? 'Ladda ner alla ordrar'
                    : 'Inga ordrar att exportera'}
                </p>
              </div>
            </div>
            {orders.length > 0 && (
              <div
                className="text-2xl group-hover:translate-x-2 transition-transform"
                style={{ color: '#695B3A' }}
              >
                →
              </div>
            )}
          </button>
        </div>
      </div>

      {view === 'form' && (
        <OrderForm
          order={selectedOrder}
          onClose={handleCloseForm}
          onSave={handleSaveOrder}
        />
      )}
    </div>
  );
}

export default App;
