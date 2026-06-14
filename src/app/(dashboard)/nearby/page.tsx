'use client';

import React, { useState } from 'react';
import { 
  MapPin, 
  Map, 
  Phone, 
  Globe, 
  Star,
  Layers,
  ChevronRight,
  Navigation
} from 'lucide-react';
import { motion } from 'framer-motion';

interface Initiative {
  id: string;
  name: string;
  category: 'Recycling' | 'Park' | 'NGO' | 'Drive' | 'Event';
  address: string;
  phone: string;
  website: string;
  distance: string;
  rating: number;
}

const INITIATIVES: Initiative[] = [
  {
    id: 'ini_1',
    name: 'EcoCycle Community Recycling Center',
    category: 'Recycling',
    address: '42 Pine St, Boston, MA 02108',
    phone: '(617) 555-0143',
    website: 'ecocycle-boston.org',
    distance: '1.2 km',
    rating: 4.8
  },
  {
    id: 'ini_2',
    name: 'Common Green Park & Reserve',
    category: 'Park',
    address: 'Charles St, Boston, MA 02116',
    phone: '(617) 555-0294',
    website: 'bostonparks.gov',
    distance: '2.5 km',
    rating: 4.9
  },
  {
    id: 'ini_3',
    name: 'TreeSustain Plantation Drive',
    category: 'Drive',
    address: 'Franklin Park, Dorchester, MA 02121',
    phone: '(617) 555-0988',
    website: 'treesustain.org',
    distance: '4.8 km',
    rating: 4.7
  },
  {
    id: 'ini_4',
    name: 'EarthKeepers Conservation NGO',
    category: 'NGO',
    address: '101 Tremont St, Boston, MA 02108',
    phone: '(617) 555-0761',
    website: 'earthkeepers-global.net',
    distance: '0.8 km',
    rating: 4.6
  },
  {
    id: 'ini_5',
    name: 'Zero-Waste Workshop & Seminar',
    category: 'Event',
    address: '800 Boylston St, Boston, MA 02199',
    phone: '(617) 555-0312',
    website: 'zerowaste-boston.org',
    distance: '3.1 km',
    rating: 4.5
  }
];

export default function NearbyInitiativesPage() {
  const [selected, setSelected] = useState<Initiative>(INITIATIVES[0]);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Recycling', 'Park', 'NGO', 'Drive', 'Event'];

  const filtered = filter === 'All'
    ? INITIATIVES
    : INITIATIVES.filter((item) => item.category === filter);

  const getMapIframe = (address: string) => {
    return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  };

  const getCategoryColor = (cat: string) => {
    if (cat === 'Recycling') return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    if (cat === 'Park') return 'bg-primary-green/10 text-primary-green border-primary-green/20';
    if (cat === 'Drive') return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header Banner */}
      <div>
        <span className="text-xs font-bold text-primary-green uppercase tracking-widest">Community Maps</span>
        <h1 className="text-3xl font-black tracking-tight text-foreground font-heading">Nearby Green Initiatives</h1>
        <p className="text-xs text-muted-gray mt-1">Locate recycling points, parks, tree drives, and environmental NGOs near you.</p>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              filter === cat
                ? 'bg-primary-green border-primary-green text-white shadow-md'
                : 'bg-primary-green/5 border-card-border text-foreground/75 hover:bg-primary-green/10'
            }`}
          >
            {cat} {cat === 'All' ? '' : 'Hubs'}
          </button>
        ))}
      </div>

      {/* Grid: side panel left, map right */}
      <div className="grid lg:grid-cols-5 gap-8 items-stretch">
        
        {/* Side Panel Location Cards */}
        <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-2">
          {filtered.map((item) => {
            const isSelected = selected.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                className={`p-4 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-primary-green/5 border-primary-green/45 border-2 scale-[1.01] shadow-md shadow-primary-green/5'
                    : 'glass-panel border-card-border hover:border-primary-green/30'
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex gap-2 items-center">
                    <span className={`text-[8px] font-bold border px-2 py-0.5 rounded-md uppercase ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                    <span className="text-[8px] text-muted-gray font-bold uppercase">{item.distance} away</span>
                    <span className="text-[8px] text-accent-lime font-bold flex items-center gap-0.5 ml-auto">
                      <Star className="h-3 w-3 fill-current" /> {item.rating}
                    </span>
                  </div>

                  <h3 className="font-bold text-xs text-foreground truncate font-heading">{item.name}</h3>

                  <div className="flex items-center gap-1 text-[10px] text-muted-gray truncate">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-primary-green" />
                    <span>{item.address}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-card-border pt-3">
                  <a 
                    href={`https://maps.google.com/?q=${encodeURIComponent(item.address)}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-[9px] text-primary-green hover:underline font-bold flex items-center gap-0.5"
                  >
                    <Navigation className="h-3 w-3" /> Get Directions
                  </a>
                  <ChevronRight className="h-4 w-4 text-muted-gray/40 shrink-0" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Embed */}
        <div className="lg:col-span-3 flex flex-col items-stretch glass-panel border border-card-border rounded-3xl overflow-hidden min-h-[400px]">
          
          {/* Map Header */}
          <div className="bg-primary-green/5 p-4 border-b border-card-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Map className="h-4.5 w-4.5 text-primary-green" />
              <div>
                <h4 className="text-xs font-bold text-foreground font-heading">{selected.name}</h4>
                <span className="text-[9px] text-muted-gray">{selected.address}</span>
              </div>
            </div>
          </div>

          {/* Map Iframe */}
          <div className="flex-1 w-full bg-slate-900/10 relative">
            <iframe
              width="100%"
              height="100%"
              className="border-0 min-h-[350px]"
              loading="lazy"
              src={getMapIframe(selected.address)}
              title={`Map coordinates of ${selected.name}`}
            ></iframe>
          </div>

          {/* Contact Details */}
          <div className="bg-card-bg p-4 border-t border-card-border grid grid-cols-2 gap-4 text-[10px] font-semibold text-muted-gray">
            <div className="flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-primary-green" />
              <span>{selected.phone}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-primary-green" />
              <a href={`https://${selected.website}`} target="_blank" rel="noreferrer" className="hover:underline text-primary-green truncate">
                {selected.website}
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
