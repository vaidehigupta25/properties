import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Map as MapIcon, 
  List, 
  Filter, 
  ChevronDown, 
  User, 
  LogOut, 
  Menu,
  Bed,
  MapPin,
  CheckCircle2,
  X,
  Maximize2,
  Bath,
  Square,
  Calendar,
  ExternalLink,
  Tag,
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { properties, Property } from './data';

// Fix Leaflet marker icons
const DefaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState<[number, number]>([39.7392, -104.9903]); // Denver center
  const [activeUnitTab, setActiveUnitTab] = useState<string>('All');

  useEffect(() => {
    if (selectedProperty) {
      setActiveUnitTab('All');
    }
  }, [selectedProperty]);

  const filteredProperties = properties.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setMapCenter([property.lat, property.lng]);
  };

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between z-50 flex-shrink-0">
        <div className="flex items-center gap-4">
          <Menu className="w-6 h-6 text-slate-500 cursor-pointer" />
          <h1 className="text-xl font-bold tracking-tight text-slate-800">Properties</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <span>Jane Cooper</span>
            <button className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <span className="text-xs">Sign out</span>
              <LogOut className="w-3 h-3" />
            </button>
          </div>
          <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
            <User className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Filters and List */}
        <div className={`w-full flex flex-col border-r border-slate-200 bg-white transition-all duration-500 ease-in-out ${selectedProperty ? 'lg:w-full' : 'lg:w-[60%]'}`}>
          {/* Header Controls */}
          <div className="p-6 border-b border-slate-100 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by name, location, type..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                />
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-500 mr-2">{filteredProperties.length} listings</span>
                <div className="flex bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-sm">
                  <button className="flex items-center gap-2 px-4 py-1.5 bg-white text-indigo-600 rounded-lg text-sm font-bold shadow-sm border border-slate-100">
                    <List className="w-4 h-4" />
                    <span>Table + Map</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors">
                    <MapIcon className="w-4 h-4" />
                    <span>Map</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors">
                    <List className="w-4 h-4" />
                    <span>Full List</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors whitespace-nowrap">
                <Filter className="w-3 h-3" />
                Filters
              </button>
              {['Price', 'Beds & Baths', 'Home Type', 'More'].map(filter => (
                <button key={filter} className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-full text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap">
                  {filter}
                  <ChevronDown className="w-3 h-3" />
                </button>
              ))}
            </div>
          </div>

          {/* Listings List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="grid grid-cols-12 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-50">
              <div className="col-span-6">Property</div>
              <div className="col-span-3">Location</div>
              <div className="col-span-3 text-right">Price</div>
            </div>
            <div className="space-y-2">
              {filteredProperties.map((property) => (
                <motion.div 
                  key={property.id}
                  className={`grid grid-cols-12 px-4 py-4 items-center rounded-2xl border transition-all cursor-pointer group ${selectedProperty?.id === property.id ? 'bg-indigo-50 border-indigo-200 shadow-md' : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-sm'}`}
                  onClick={() => handlePropertyClick(property)}
                  layoutId={`row-${property.id}`}
                >
                  <div className="col-span-6 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 shadow-sm">
                      <img 
                        src={property.image} 
                        alt={property.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors">{property.name}</h3>
                      <p className="text-xs text-slate-400 font-medium">{property.type}</p>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                          <Bed className="w-3 h-3" /> {property.beds} bd
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                          <Bath className="w-3 h-3" /> {property.baths} ba
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                          <Square className="w-3 h-3" /> {property.sqft} sqft
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-3 flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-300" />
                    <span className="text-xs font-medium truncate">{property.address.split(',')[0]}</span>
                  </div>
                  <div className="col-span-3 text-right">
                    <div className="font-black text-slate-800 text-base">{property.price}</div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 text-[9px] font-bold uppercase tracking-wider mt-1">
                      Available
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Map */}
        <div className={`hidden lg:block relative transition-all duration-500 ease-in-out overflow-hidden ${selectedProperty ? 'w-0 opacity-0' : 'lg:w-[40%] opacity-100'}`}>
          <MapContainer 
            center={mapCenter} 
            zoom={13} 
            style={{ height: '100%', width: '100%' }}
            zoomControl={false}
          >
            <ChangeView center={mapCenter} zoom={13} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filteredProperties.map(p => (
              <Marker 
                key={p.id} 
                position={[p.lat, p.lng]}
                eventHandlers={{
                  click: () => handlePropertyClick(p),
                }}
              >
                <Popup>
                  <div className="p-1">
                    <h4 className="font-bold text-sm">{p.name}</h4>
                    <p className="text-xs text-indigo-600 font-bold">{p.price}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
          
          {/* Map Controls Overlay */}
          <div className="absolute top-6 right-6 flex flex-col gap-2 z-[1000]">
            <button className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-colors border border-slate-100">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Property Detail Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setSelectedProperty(null)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProperty(null)}
                className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Section */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedProperty.image} 
                  alt={selectedProperty.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 flex gap-2">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[11px] font-bold text-slate-800 shadow-md">
                    {selectedProperty.status}
                  </span>
                  <span className="px-4 py-1.5 bg-indigo-600/90 backdrop-blur-md rounded-full text-[11px] font-bold text-white shadow-md">
                    {selectedProperty.type}
                  </span>
                </div>
              </div>

              {/* Modal Content Section */}
              <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto">
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider rounded-md border border-emerald-100">
                      Available
                    </span>
                    <span className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded-md border border-slate-100">
                      Residential
                    </span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 leading-tight mb-2">{selectedProperty.name}</h2>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm font-medium">{selectedProperty.address}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-8 pb-8 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Bed className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">{selectedProperty.beds} Beds</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bedrooms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Bath className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">{selectedProperty.baths} Baths</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Bathrooms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Square className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">{selectedProperty.sqft} sqft</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Area</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-black text-slate-900">Built {selectedProperty.built}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Year Built</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-4">Description</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedProperty.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-4">Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProperty.amenities.map(amenity => (
                        <span key={amenity} className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold border border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-colors cursor-default">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProperty.units && selectedProperty.units.length > 0 && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em]">Available Units</h4>
                        <div className="flex gap-2">
                          {['All', 'Studio', '1 bed', '2 bed'].map(tab => {
                            const count = tab === 'All' 
                              ? selectedProperty.units?.length 
                              : selectedProperty.units?.filter(u => 
                                  (tab === 'Studio' && u.beds === 0) || 
                                  (tab === '1 bed' && u.beds === 1) || 
                                  (tab === '2 bed' && u.beds === 2)
                                ).length;
                            
                            if (count === 0 && tab !== 'All') return null;

                            return (
                              <button 
                                key={tab}
                                onClick={() => setActiveUnitTab(tab)}
                                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${activeUnitTab === tab ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                              >
                                {tab} ({count})
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="border border-slate-100 rounded-2xl overflow-hidden">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                              <th className="px-4 py-3">Unit</th>
                              <th className="px-4 py-3">Sqft</th>
                              <th className="px-4 py-3">Available</th>
                              <th className="px-4 py-3">Price</th>
                              <th className="px-4 py-3"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {selectedProperty.units
                              .filter(u => {
                                if (activeUnitTab === 'All') return true;
                                if (activeUnitTab === 'Studio') return u.beds === 0;
                                if (activeUnitTab === '1 bed') return u.beds === 1;
                                if (activeUnitTab === '2 bed') return u.beds === 2;
                                return true;
                              })
                              .map(unit => (
                                <tr key={unit.id} className="group hover:bg-slate-50/50 transition-colors">
                                  <td className="px-4 py-4">
                                    <div className="flex items-center gap-3">
                                      {unit.floorPlanImage && (
                                        <div className="w-10 h-10 rounded-lg border border-slate-100 overflow-hidden flex-shrink-0">
                                          <img src={unit.floorPlanImage} alt="Floor plan" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                        </div>
                                      )}
                                      <div>
                                        <div className="text-sm font-black text-slate-900">{unit.name}</div>
                                        <div className="text-[10px] text-slate-400 font-bold">{unit.beds === 0 ? 'Studio' : `${unit.beds} bd`}, {unit.baths} ba</div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-4 py-4 text-xs font-bold text-slate-600">{unit.sqft}</td>
                                  <td className="px-4 py-4 text-xs font-bold text-slate-600">{unit.available}</td>
                                  <td className="px-4 py-4 text-sm font-black text-indigo-600">{unit.price}</td>
                                  <td className="px-4 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                                        <MessageSquare className="w-4 h-4" />
                                      </button>
                                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                                    </div>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100">
                    <h4 className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <Tag className="w-3 h-3" />
                      Current Offers
                    </h4>
                    <p className="text-sm font-bold text-indigo-900">$500/mo HOA waiver for 6 months</p>
                  </div>
                </div>

                <div className="mt-10 flex gap-4">
                  <button className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl text-sm font-black shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    View Full Details
                  </button>
                  <button 
                    onClick={() => setSelectedProperty(null)}
                    className="px-8 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl text-sm font-black hover:bg-slate-50 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer / Status Bar */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest flex-shrink-0">
        <div className="flex gap-6">
          <span>© 2026 Denver Property Finder</span>
          <span className="hover:text-indigo-600 cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-indigo-600 cursor-pointer transition-colors">Terms of Service</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span>System Status: Operational</span>
        </div>
      </footer>
    </div>
  );
}
