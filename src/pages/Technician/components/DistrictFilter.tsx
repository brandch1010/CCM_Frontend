import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Loader2, ChevronDown, X, Phone } from 'lucide-react';
import type { DistrictOption } from '../../../features/visits/types/visit.types';

interface DistrictFilterProps {
  districts: DistrictOption[];
  selectedDistrict: string;
  searchTerm: string;
  phoneTerm: string;
  loading: boolean;
  onDistrictChange: (distrito: string) => void;
  onSearchChange: (search: string) => void;
  onPhoneChange: (phone: string) => void;
  onSearch: () => void;
}

export const DistrictFilter = ({
  districts,
  selectedDistrict,
  searchTerm,
  phoneTerm,
  loading,
  onDistrictChange,
  onSearchChange,
  onPhoneChange,
  onSearch,
}: DistrictFilterProps) => {
  const [districtSearch, setDistrictSearch] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchMode, setSearchMode] = useState<'distrito' | 'telefono'>('distrito');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredDistricts = districts.filter((d) =>
    d.distrito.toLowerCase().includes(districtSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectDistrict = (distrito: string) => {
    onDistrictChange(distrito);
    setDistrictSearch('');
    setShowDropdown(false);
  };

  const handleClearDistrict = () => {
    onDistrictChange('');
    setDistrictSearch('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  /** Limpiar teléfono (solo dígitos) */
  const handlePhoneInput = (value: string) => {
    const digits = value.replace(/\D/g, '');
    onPhoneChange(digits);
  };

  const selectedLabel = selectedDistrict
    ? districts.find((d) => d.distrito === selectedDistrict)
    : null;

  const canSearch = selectedDistrict || phoneTerm.length >= 7 || searchTerm;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
      {/* Toggle modo de búsqueda */}
      <div className="flex bg-slate-100 rounded-xl p-1">
        <button
          onClick={() => setSearchMode('distrito')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
            searchMode === 'distrito'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500'
          }`}
        >
          <MapPin size={14} />
          Por Distrito
        </button>
        <button
          onClick={() => setSearchMode('telefono')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
            searchMode === 'telefono'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500'
          }`}
        >
          <Phone size={14} />
          Por Teléfono
        </button>
      </div>

      {searchMode === 'distrito' ? (
        /* Selector de distrito con búsqueda */
        <div ref={dropdownRef} className="relative">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            <MapPin size={14} className="inline mr-1" />
            Distrito
          </label>

          {selectedDistrict ? (
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl">
              <span className="flex-1 text-sm font-medium text-slate-900">
                {selectedLabel?.distrito} ({selectedLabel?.count})
              </span>
              <button
                onClick={handleClearDistrict}
                className="p-1 hover:bg-slate-200 rounded-lg transition-colors"
                title="Cambiar distrito"
              >
                <X size={16} className="text-slate-500" />
              </button>
            </div>
          ) : (
            <>
              <div
                className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                onClick={() => {
                  setShowDropdown(true);
                  setTimeout(() => inputRef.current?.focus(), 50);
                }}
              >
                <Search size={16} className="text-slate-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={districtSearch}
                  onChange={(e) => {
                    setDistrictSearch(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Buscar distrito..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
                <ChevronDown size={16} className="text-slate-400" />
              </div>

              {showDropdown && (
                <div className="absolute z-20 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                  {filteredDistricts.length > 0 ? (
                    filteredDistricts.slice(0, 50).map((d) => (
                      <button
                        key={d.distrito}
                        onClick={() => handleSelectDistrict(d.distrito)}
                        className="w-full px-3 py-2.5 text-left text-sm hover:bg-slate-50 flex items-center justify-between transition-colors"
                      >
                        <span className="font-medium text-slate-900">{d.distrito}</span>
                        <span className="text-xs text-slate-500">{d.count} clientes</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-4 text-center text-sm text-slate-500">
                      No se encontraron distritos
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        /* Búsqueda por teléfono */
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            <Phone size={14} className="inline mr-1" />
            Número de teléfono
          </label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                type="tel"
                inputMode="numeric"
                value={phoneTerm}
                onChange={(e) => handlePhoneInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ingresa al menos 7 dígitos..."
                maxLength={15}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                disabled={loading}
              />
              {phoneTerm && (
                <button
                  onClick={() => onPhoneChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-200 rounded-lg"
                >
                  <X size={14} className="text-slate-400" />
                </button>
              )}
            </div>
            <button
              onClick={onSearch}
              disabled={loading || phoneTerm.length < 7}
              className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Busca en: Principal, Contacto, Celular y Celular 2
          </p>
        </div>
      )}

      {/* Búsqueda por texto (solo en modo distrito) */}
      {searchMode === 'distrito' && (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            <Search size={14} className="inline mr-1" />
            Buscar cliente
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Nombre o dirección..."
              className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              disabled={loading}
            />
            <button
              onClick={onSearch}
              disabled={loading || !canSearch}
              className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
