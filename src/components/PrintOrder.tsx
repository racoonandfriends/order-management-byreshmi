import { Order } from '../types';
import { Printer } from 'lucide-react';
import { useState } from 'react';

interface PrintOrderProps {
  order: Order;
  onClose: () => void;
}

export default function PrintOrder({ order, onClose }: PrintOrderProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const isInIframe = window.self !== window.top;

  const productionSteps = [
    'Gjutning',
    'Slipning',
    'Lack/Finish',
    'Montering kristall',
    'Montering display',
    'Foto',
    'Packning',
    'Levererad',
  ];

  const toggleCheck = (step: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [step]: !prev[step],
    }));
  };

  const handlePrint = () => {
    if (isInIframe) {
      const printUrl = `${window.location.origin}${window.location.pathname}?print=true&orderId=${order.id}&autoprint=1`;
      window.open(printUrl, '_blank');
    } else {
      window.print();
    }
  };

  const displayColor = order.displayColor === 'Annat…' ? order.displayColorOther : order.displayColor;
  const series = order.series === 'Annat…' ? order.seriesOther : order.series;
  const size = order.size === 'Annat…' ? order.sizeOther : order.size;

  return (
    <>
      <style>{`
        @media print {
          html {
            height: auto !important;
            overflow: visible !important;
          }

          body {
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
            overflow: visible !important;
            height: auto !important;
          }

          .no-print {
            display: none !important;
          }

          .print-page {
            font-size: 10.5pt;
            line-height: 1.3;
            color: #000;
            transform: none !important;
            position: static !important;
            padding: 0 !important;
            height: auto !important;
            width: 100% !important;
            max-width: none !important;
            box-shadow: none !important;
          }

          @page {
            size: A4;
            margin: 10mm;
          }

          * {
            box-shadow: none !important;
            transform: none !important;
          }

          .min-h-screen {
            min-height: auto !important;
            background: white !important;
          }

          .max-w-4xl {
            max-width: none !important;
          }

          .mx-auto {
            margin-left: 0 !important;
            margin-right: 0 !important;
          }

          .shadow-lg {
            box-shadow: none !important;
          }

          .print-header {
            margin-bottom: 8pt;
            padding-bottom: 8pt;
          }

          .print-section-title {
            font-size: 11pt;
            font-weight: 700;
            margin-bottom: 4pt;
            padding-bottom: 3pt;
          }

          .print-field-label {
            font-size: 8pt;
            color: #666;
            margin-bottom: 1pt;
          }

          .print-field-value {
            font-size: 10.5pt;
            font-weight: 600;
            margin-bottom: 4pt;
          }

          .print-two-column {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12pt;
            margin-bottom: 8pt;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .print-section {
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .print-notes-box {
            border: 1.5pt solid #D0D0D0;
            padding: 6pt;
            min-height: 80mm;
            max-height: 80mm;
            overflow: hidden;
            background: #FAFAFA;
            font-size: 9pt;
            line-height: 1.5;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .print-checkbox {
            width: 12pt;
            height: 12pt;
            border: 1.5pt solid #000;
            flex-shrink: 0;
          }

          .print-checkbox.checked {
            background: #695B3A;
          }

          .print-cuff-highlight {
            background: #F5F5F5;
            border-left: 3pt solid #F56A00;
            padding: 6pt;
            margin: 6pt 0;
            font-size: 11pt;
            font-weight: 700;
          }

          .print-checklist {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4pt 8pt;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          .print-checklist-item {
            display: flex;
            align-items: center;
            gap: 4pt;
            font-size: 9pt;
          }
        }

        @media screen {
          body {
            background: #f3f4f6;
            margin: 0;
            padding: 0;
          }
        }
      `}</style>

      <div className="min-h-screen bg-gray-100">
        <div className="no-print bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
          <h1 className="text-2xl font-bold" style={{ color: '#F56A00' }}>
            Orderblad {order.orderNumber}
          </h1>
          <div className="flex gap-3 items-center">
            {isInIframe && (
              <p className="text-sm mr-2" style={{ color: '#695B3A' }}>
                Utskrift fungerar bäst i ny flik.
              </p>
            )}
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white hover:opacity-90 transition"
              style={{ backgroundColor: '#F56A00' }}
            >
              <Printer size={20} />
              {isInIframe ? 'Öppna för utskrift' : 'Skriv ut'}
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 border-2 rounded-lg font-medium hover:bg-gray-50 transition"
              style={{ color: '#695B3A', borderColor: '#695B3A' }}
            >
              Stäng
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="bg-white shadow-lg print-page p-8">
            <div className="print-header mb-4 pb-4 border-b-2" style={{ borderColor: '#695B3A' }}>
              <h1 className="text-2xl font-bold mb-1" style={{ color: '#F56A00' }}>
                by Reshmi
              </h1>
              <p className="text-lg font-medium mb-3" style={{ color: '#695B3A' }}>
                Orderblad
              </p>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="print-field-label text-gray-500 font-medium">Ordernummer</p>
                  <p className="print-field-value text-lg font-bold" style={{ color: '#695B3A' }}>
                    {order.orderNumber}
                  </p>
                </div>
                <div>
                  <p className="print-field-label text-gray-500 font-medium">Datum</p>
                  <p className="print-field-value text-lg font-bold" style={{ color: '#695B3A' }}>
                    {order.date}
                  </p>
                </div>
                <div>
                  <p className="print-field-label text-gray-500 font-medium">Status</p>
                  <p className="print-field-value text-lg font-bold" style={{ color: '#695B3A' }}>
                    {order.status}
                  </p>
                </div>
              </div>
            </div>

            <div className="print-two-column grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div className="print-section space-y-4">
                <div>
                  <h2 className="print-section-title text-base font-bold mb-2 pb-1 border-b-2" style={{ color: '#F56A00', borderColor: '#F56A00' }}>
                    KUND
                  </h2>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="print-field-label text-gray-500 font-medium text-xs">Namn</p>
                      <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                        {order.customerName}
                      </p>
                    </div>
                    <div>
                      <p className="print-field-label text-gray-500 font-medium text-xs">Telefon</p>
                      <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                        {order.phone || '—'}
                      </p>
                    </div>
                    <div>
                      <p className="print-field-label text-gray-500 font-medium text-xs">E-post</p>
                      <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                        {order.email || '—'}
                      </p>
                    </div>
                  </div>
                </div>

                {order.productType === 'Dead Gorgeous – Skulptur' && (
                  <div>
                    <h2 className="print-section-title text-base font-bold mb-2 pb-1 border-b-2" style={{ color: '#F56A00', borderColor: '#F56A00' }}>
                      DISPLAY
                    </h2>
                    <div className="space-y-2 text-sm">
                      <div>
                        <p className="print-field-label text-gray-500 font-medium text-xs">Display önskas?</p>
                        <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                          {order.displayNeeded ? 'Ja' : 'Nej'}
                        </p>
                      </div>
                      {order.displayNeeded && (
                        <div>
                          <p className="print-field-label text-gray-500 font-medium text-xs">Färg på displaybas</p>
                          <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                            {displayColor?.replace(/\s*\(#[A-F0-9]{6}\)/, '')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="print-section space-y-4">
                <div>
                  <h2 className="print-section-title text-base font-bold mb-2 pb-1 border-b-2" style={{ color: '#F56A00', borderColor: '#F56A00' }}>
                    VERK
                  </h2>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="print-field-label text-gray-500 font-medium text-xs">Produkttyp</p>
                      <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                        {order.productType}
                      </p>
                    </div>
                    <div>
                      <p className="print-field-label text-gray-500 font-medium text-xs">Serie</p>
                      <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                        {series}
                      </p>
                    </div>
                    <div>
                      <p className="print-field-label text-gray-500 font-medium text-xs">Storlek</p>
                      <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                        {size}
                      </p>
                    </div>
                    {order.productType === 'Soulwear – Cuff' && (order.wristSize || order.opening) && (
                      <>
                        {order.wristSize && (
                          <div>
                            <p className="print-field-label text-gray-500 font-medium text-xs">Handled</p>
                            <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                              {order.wristSize} cm
                            </p>
                          </div>
                        )}
                        {order.opening && (
                          <div>
                            <p className="print-field-label text-gray-500 font-medium text-xs">Öppning</p>
                            <p className="print-field-value font-medium text-sm" style={{ color: '#695B3A' }}>
                              {order.opening} cm
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="print-section-title text-base font-bold mb-2 pb-1 border-b-2" style={{ color: '#F56A00', borderColor: '#F56A00' }}>
                    EKONOMI & LEVERANS
                  </h2>
                  <div className="space-y-2 text-sm">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="print-field-label text-gray-500 font-medium text-xs">Pris</p>
                        <p className="print-field-value font-bold text-sm" style={{ color: '#695B3A' }}>
                          {order.price.toLocaleString('sv-SE')} SEK
                        </p>
                      </div>
                      <div>
                        <p className="print-field-label text-gray-500 font-medium text-xs">Deposition</p>
                        <p className="print-field-value font-bold text-sm" style={{ color: '#695B3A' }}>
                          {order.deposit.toLocaleString('sv-SE')} SEK
                        </p>
                      </div>
                    </div>
                    {order.deliveryDate && (
                      <div>
                        <p className="print-field-label text-gray-500 font-medium text-xs">Utlovat leveransdatum</p>
                        <p className="print-field-value font-bold text-sm" style={{ color: '#695B3A' }}>
                          {order.deliveryDate}
                        </p>
                      </div>
                    )}
                    {order.price > 0 && order.deposit > 0 && (
                      <div>
                        <p className="print-field-label text-gray-500 font-medium text-xs">Slutbetalning</p>
                        <p className="print-field-value font-bold text-sm" style={{ color: '#695B3A' }}>
                          {(order.price - order.deposit).toLocaleString('sv-SE')} SEK
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {order.notes && (
              <div className="print-section mb-3">
                <h2 className="print-section-title text-base font-bold mb-2 pb-1 border-b-2" style={{ color: '#F56A00', borderColor: '#F56A00' }}>
                  NOTERING
                </h2>
                <div className="print-notes-box border p-3" style={{ borderColor: '#D0D0D0', backgroundColor: '#FAFAFA' }}>
                  <p className="text-xs" style={{ color: '#695B3A', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    {order.notes}
                  </p>
                </div>
              </div>
            )}

            <div className="print-section">
              <h2 className="print-section-title text-base font-bold mb-2 pb-1 border-b-2" style={{ color: '#F56A00', borderColor: '#F56A00' }}>
                PRODUKTIONSCHECKLISTA
              </h2>
              <div className="print-checklist grid grid-cols-2 gap-2">
                {productionSteps.map(step => (
                  <div key={step} className="print-checklist-item flex items-center gap-2">
                    <div
                      className={`print-checkbox w-4 h-4 border rounded flex items-center justify-center cursor-pointer flex-shrink-0 ${checkedItems[step] ? 'checked' : ''}`}
                      style={{
                        borderColor: '#695B3A',
                        backgroundColor: checkedItems[step] ? '#695B3A' : 'white',
                      }}
                      onClick={() => toggleCheck(step)}
                    >
                      {checkedItems[step] && (
                        <span className="text-white font-bold text-xs">✓</span>
                      )}
                    </div>
                    <label
                      className="flex-1 text-xs font-medium cursor-pointer"
                      style={{ color: '#695B3A' }}
                      onClick={() => toggleCheck(step)}
                    >
                      {step}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
