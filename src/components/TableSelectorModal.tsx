import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Table, Check, QrCode, Sparkles, MapPin } from 'lucide-react';

interface TableSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTable: string;
  onSelectTable: (table: string) => void;
}

export const TableSelectorModal: React.FC<TableSelectorModalProps> = ({
  isOpen,
  onClose,
  currentTable,
  onSelectTable,
}) => {
  const [customTable, setCustomTable] = useState('');
  const [activeTab, setActiveTab] = useState<'select' | 'qr'>('select');

  if (!isOpen) return null;

  const tables = Array.from({ length: 20 }, (_, i) => `Table ${i + 1}`);

  const handleChoose = (t: string) => {
    onSelectTable(t);
    onClose();
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customTable.trim()) {
      onSelectTable(customTable.trim());
      onClose();
    }
  };

  const tableQrUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}?table=${encodeURIComponent(currentTable)}` 
    : `https://brewhaven.cafe?table=${encodeURIComponent(currentTable)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#161512] border border-[#2A2824] text-[#E5E5E5] max-w-lg w-full p-5 sm:p-6 shadow-2xl relative space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A2824] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#C5A059] text-black flex items-center justify-center font-bold">
              <Table className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif italic text-[#C5A059]">Select Table / Seating Area</h2>
              <p className="text-xs text-[#8E8A82]">Current Location: <strong className="text-[#C5A059]">{currentTable}</strong></p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-[#1A1815] text-[#8E8A82] hover:text-white border border-[#2A2824]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 bg-[#0F0E0C] p-1 border border-[#2A2824] text-xs font-bold">
          <button
            onClick={() => setActiveTab('select')}
            className={`py-2 transition-colors flex items-center justify-center gap-1 ${
              activeTab === 'select' ? 'bg-[#C5A059] text-black font-bold' : 'text-[#8E8A82] hover:text-white'
            }`}
          >
            <Table className="w-3.5 h-3.5" /> Table Grid
          </button>
          
          <button
            onClick={() => setActiveTab('qr')}
            className={`py-2 transition-colors flex items-center justify-center gap-1 ${
              activeTab === 'qr' ? 'bg-[#C5A059] text-black font-bold' : 'text-[#8E8A82] hover:text-white'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" /> Table QR Code
          </button>
        </div>

        {activeTab === 'select' ? (
          <>
            {/* Visual Tables Grid */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#C5A059]">Indoor AC Hall Tables (1 - 20):</p>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-56 overflow-y-auto p-1 custom-scrollbar">
                {tables.map((t) => {
                  const isSelected = currentTable === t;
                  return (
                    <button
                      key={t}
                      onClick={() => handleChoose(t)}
                      className={`p-2.5 border text-xs font-mono font-bold flex flex-col items-center gap-1 transition-all ${
                        isSelected
                          ? 'bg-[#C5A059] text-black border-[#C5A059]'
                          : 'bg-[#12110E] text-[#8E8A82] border-[#2A2824] hover:bg-[#1A1815] hover:border-[#3A3732]'
                      }`}
                    >
                      <Table className="w-3.5 h-3.5" />
                      <span>{t.replace('Table ', 'T-')}</span>
                      {isSelected && <Check className="w-3 h-3 text-black" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Table Input */}
            <form onSubmit={handleCustomSubmit} className="space-y-1.5 pt-2 border-t border-[#2A2824]">
              <label className="text-xs font-semibold text-[#C5A059] block">
                Custom Table / Outdoor Section (e.g. Garden Table 2, Rooftop Lounge):
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customTable}
                  onChange={(e) => setCustomTable(e.target.value)}
                  placeholder="e.g. Garden Table 03"
                  className="flex-1 bg-[#12110E] border border-[#3A3732] px-3 py-2 text-xs text-[#E5E5E5] placeholder-[#6B665E] focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#C5A059] text-black font-bold text-xs"
                >
                  Save
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Table QR Generator view for Cafe Table Stickers */
          <div className="bg-[#12110E] p-5 border border-[#2A2824] text-center space-y-3">
            <div className="p-3 bg-white inline-block border border-[#3A3732]">
              <QRCodeSVG
                value={tableQrUrl}
                size={160}
                level="H"
              />
            </div>
            <div>
              <p className="text-sm font-bold font-serif italic text-[#C5A059]">
                Brijesh Cafe Table Sticker: <strong className="text-white">{currentTable}</strong>
              </p>
              <p className="text-[11px] text-[#8E8A82] max-w-xs mx-auto mt-1">
                Scanning this QR code automatically opens Brijesh Cafe menu set to <strong>{currentTable}</strong> for direct WhatsApp ordering!
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
