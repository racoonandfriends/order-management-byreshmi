import { useState, useEffect, useRef } from 'react';
import { Order, ProductType, OrderStatus } from '../types';
import { saveOrder, updateOrder } from '../services/orderService';
import { X } from 'lucide-react';

interface OrderFormProps {
  order?: Order;
  onClose: () => void;
  onSave: () => void;
}

const getDefaultFormData = () => ({
  customerName: '',
  phone: '',
  email: '',
  date: new Date().toISOString().split('T')[0],
  productType: 'Soulwear – Cuff' as ProductType,
  series: '',
  seriesOther: '',
  size: '',
  sizeOther: '',
  wristSize: undefined as number | undefined,
  opening: undefined as number | undefined,
  displayNeeded: false,
  displayColor: 'Mörkbrun (#695B3A)',
  displayColorOther: '',
  notes: '',
  price: 0,
  deposit: 0,
  deliveryDate: '',
  status: 'Ny' as OrderStatus,
});

export default function OrderForm({ order, onClose, onSave }: OrderFormProps) {
  const [formData, setFormData] = useState(getDefaultFormData());
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (order) {
      setFormData({
        customerName: order.customerName,
        phone: order.phone,
        email: order.email,
        date: order.date,
        productType: order.productType,
        series: order.series,
        seriesOther: order.seriesOther || '',
        size: order.size,
        sizeOther: order.sizeOther || '',
        wristSize: order.wristSize,
        opening: order.opening,
        displayNeeded: order.displayNeeded,
        displayColor: order.displayColor || 'Mörkbrun (#695B3A)',
        displayColorOther: order.displayColorOther || '',
        notes: order.notes || '',
        price: order.price,
        deposit: order.deposit,
        deliveryDate: order.deliveryDate,
        status: order.status,
      });
    } else {
      setFormData(getDefaultFormData());
    }
  }, [order]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    firstInputRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName.trim()) {
      alert('Kundnamn är obligatoriskt');
      return;
    }

    if (!formData.series.trim()) {
      alert('Serie är obligatorisk');
      return;
    }

    if (formData.series === 'Annat…' && !formData.seriesOther.trim()) {
      alert('Serie (annan) är obligatorisk när "Annat…" är valt');
      return;
    }

    if (!formData.size.trim()) {
      alert('Storlek är obligatorisk');
      return;
    }

    if (formData.size === 'Annat…' && !formData.sizeOther.trim()) {
      alert('Storlek (annan) är obligatorisk när "Annat…" är valt');
      return;
    }

    if (formData.price < 0) {
      alert('Pris kan inte vara negativt');
      return;
    }

    if (formData.displayNeeded && !formData.displayColor) {
      alert('Färg på displaybas är obligatorisk när display önskas');
      return;
    }

    const dataToSave = { ...formData };
    if (formData.series !== 'Annat…') {
      dataToSave.seriesOther = '';
    }
    if (formData.size !== 'Annat…') {
      dataToSave.sizeOther = '';
    }
    if (!formData.displayNeeded) {
      dataToSave.displayColor = '';
      dataToSave.displayColorOther = '';
    } else if (formData.displayColor !== 'Annat…') {
      dataToSave.displayColorOther = '';
    }
    if (formData.productType !== 'Soulwear – Cuff') {
      dataToSave.wristSize = undefined;
      dataToSave.opening = undefined;
    }

    try {
      if (order) {
        await updateOrder(order.id, dataToSave);
      } else {
        await saveOrder(dataToSave);
      }
      onSave();
    } catch (error) {
      alert('Ett fel uppstod när ordern skulle sparas. Försök igen.');
      console.error('Error saving order:', error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      const numValue = value === '' ? undefined : parseFloat(value);
      setFormData(prev => ({ ...prev, [name]: numValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleProductTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProductType = e.target.value as ProductType;
    setFormData(prev => ({
      ...prev,
      productType: newProductType,
      series: '',
      seriesOther: '',
      size: '',
      sizeOther: '',
      wristSize: undefined,
      opening: undefined,
      displayNeeded: false,
      displayColor: 'Mörkbrun (#695B3A)',
      displayColorOther: '',
    }));
  };

  const getSeriesOptions = () => {
    if (formData.productType === 'Soulwear – Cuff') {
      return ['Radiant Flow', 'Soft Matter', 'Annat…'];
    } else {
      return ['Metal Echoes', 'Neon Relics', 'Still Matter', 'Annat…'];
    }
  };

  const getSizeOptions = () => {
    if (formData.productType === 'Soulwear – Cuff') {
      return ['Wide', 'Slim', 'Annat…'];
    } else {
      return [
        'Skalle A – L',
        'Skalle A – M',
        'Skalle A – S',
        'Skalle B – L',
        'Skalle B – M',
        'Skalle B – S',
      ];
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col p-4 z-50" style={{ paddingTop: 'calc(12px + env(safe-area-inset-top))' }}>
      <div className="bg-white rounded-lg w-full max-w-2xl flex flex-col" style={{ maxHeight: 'calc(100vh - 24px)' }}>
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold" style={{ color: '#F56A00' }}>
            {order ? 'Redigera order' : 'Ny order'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition flex-shrink-0"
            style={{ color: '#695B3A' }}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 overflow-y-auto flex-1">
          <div className="space-y-6">
            <section>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#F56A00' }}>
                KUND
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Kundnamn *
                  </label>
                  <input
                    ref={firstInputRef}
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                    style={{ focusRingColor: '#695B3A' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Telefon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    E-post
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Datum
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                  />
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#F56A00' }}>
                VERK
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#695B3A' }}>
                    Produkttyp
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="productType"
                        value="Soulwear – Cuff"
                        checked={formData.productType === 'Soulwear – Cuff'}
                        onChange={handleProductTypeChange}
                        className="mr-2"
                      />
                      <span style={{ color: '#695B3A' }}>Soulwear – Cuff</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="productType"
                        value="Dead Gorgeous – Skulptur"
                        checked={formData.productType === 'Dead Gorgeous – Skulptur'}
                        onChange={handleProductTypeChange}
                        className="mr-2"
                      />
                      <span style={{ color: '#695B3A' }}>Dead Gorgeous – Skulptur</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Serie *
                  </label>
                  <select
                    name="series"
                    value={formData.series}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                    style={{ color: '#695B3A' }}
                  >
                    <option value="">Välj serie...</option>
                    {getSeriesOptions().map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {formData.series === 'Annat…' && (
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                      Serie (annan) *
                    </label>
                    <input
                      type="text"
                      name="seriesOther"
                      value={formData.seriesOther}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                      placeholder="Ange serienamn"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Storlek *
                  </label>
                  <select
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                    style={{ color: '#695B3A' }}
                  >
                    <option value="">Välj storlek...</option>
                    {getSizeOptions().map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {formData.size === 'Annat…' && (
                  <div>
                    <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                      Storlek (annan) *
                    </label>
                    <input
                      type="text"
                      name="sizeOther"
                      value={formData.sizeOther}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                      placeholder="Ange storlek"
                    />
                  </div>
                )}

                {formData.productType === 'Soulwear – Cuff' && (
                  <div className="pt-2">
                    <h4 className="text-md font-semibold mb-3" style={{ color: '#695B3A' }}>
                      CUFF – MÅTT
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                          Handled (cm)
                        </label>
                        <input
                          type="number"
                          name="wristSize"
                          value={formData.wristSize ?? ''}
                          onChange={handleChange}
                          min="0"
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                          placeholder="0.0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                          Öppning (cm)
                        </label>
                        <input
                          type="number"
                          name="opening"
                          value={formData.opening ?? ''}
                          onChange={handleChange}
                          min="0"
                          step="0.1"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                          placeholder="0.0"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {formData.productType === 'Dead Gorgeous – Skulptur' && (
                  <>
                    <div>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="displayNeeded"
                          checked={formData.displayNeeded}
                          onChange={handleChange}
                          className="mr-2"
                        />
                        <span className="text-sm font-medium" style={{ color: '#695B3A' }}>
                          Display önskas?
                        </span>
                      </label>
                    </div>

                    {formData.displayNeeded && (
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                          Färg på displaybas *
                        </label>
                        <select
                          name="displayColor"
                          value={formData.displayColor}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                          style={{ color: '#695B3A' }}
                        >
                          <option value="Mörkbrun (#695B3A)">Mörkbrun (#695B3A)</option>
                          <option value="Varm vit (#E8E0DA)">Varm vit (#E8E0DA)</option>
                          <option value="Svart (#1C1A1A)">Svart (#1C1A1A)</option>
                          <option value="Annat…">Annat…</option>
                        </select>
                      </div>
                    )}

                    {formData.displayNeeded && formData.displayColor === 'Annat…' && (
                      <div>
                        <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                          Färg på displaybas (annan) *
                        </label>
                        <input
                          type="text"
                          name="displayColorOther"
                          value={formData.displayColorOther}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                          placeholder="Ange färgbeskrivning"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#F56A00' }}>
                EKONOMI & LEVERANS
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Pris (SEK)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Deposition (SEK)
                  </label>
                  <input
                    type="number"
                    name="deposit"
                    value={formData.deposit}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Leveransdatum
                  </label>
                  <input
                    type="date"
                    name="deliveryDate"
                    value={formData.deliveryDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none"
                    style={{ color: '#695B3A' }}
                  >
                    <option value="Ny">Ny</option>
                    <option value="I produktion">I produktion</option>
                    <option value="Klar">Klar</option>
                    <option value="Levererad">Levererad</option>
                  </select>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#F56A00' }}>
                NOTERINGAR
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1" style={{ color: '#695B3A' }}>
                    Notering
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Lägg till eventuella noteringar..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-50 outline-none resize-none"
                    rows={4}
                    style={{ color: '#695B3A' }}
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
              style={{ color: '#695B3A' }}
            >
              Avbryt
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 rounded-lg font-medium text-white hover:opacity-90 transition"
              style={{ backgroundColor: '#F56A00' }}
            >
              {order ? 'Uppdatera' : 'Spara'} order
            </button>
          </div>
        </form>

        <div style={{ height: 'env(safe-area-inset-bottom)' }} />
      </div>
    </div>
  );
}
