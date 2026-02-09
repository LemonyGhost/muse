import React, { useState, useMemo } from 'react'
import Header from './components/Header'
import FilterChips from './components/FilterChips'
import PaintList from './components/PaintList'
import FAB from './components/FAB'
import BottomNav from './components/BottomNav'

const INITIAL_PAINTS = [
  { id: 1, name: 'Mephiston Red', brand: 'Citadel', type: 'Base', hex: '#990101', category: 'BASE', owned: true },
  { id: 2, name: 'Caliban Green', brand: 'Citadel', type: 'Layer', hex: '#2B5D34', category: 'LAYER', owned: false },
  { id: 3, name: 'Akhelian Green', brand: 'Citadel', type: 'Contrast', hex: '#0076A4', category: 'CONTRAST', owned: true },
  { id: 4, name: 'Dead White', brand: 'Vallejo', type: 'Game Color', hex: '#F6F1E6', category: 'AIR', owned: false },
  { id: 5, name: 'Retributor Armor', brand: 'Citadel', type: 'Base', hex: '#E6B212', category: 'METALLIC', owned: true },
  { id: 6, name: 'Rhinox Hide', brand: 'Citadel', type: 'Layer', hex: '#5B4A3F', category: 'LAYER', owned: false },
];

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('All Brands')
  const [viewMode, setViewMode] = useState('Owned')

  const filteredPaints = useMemo(() => {
    return INITIAL_PAINTS.filter(paint => {
      // Filter by Owned/Wishlist
      const modeMatch = viewMode === 'Owned' ? paint.owned : !paint.owned;

      // Filter by Brand
      const brandMatch = selectedBrand === 'All Brands' || paint.brand === selectedBrand;

      // Filter by Search Query
      const searchMatch = paint.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          paint.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          paint.hex.toLowerCase().includes(searchQuery.toLowerCase());

      return modeMatch && brandMatch && searchMatch;
    });
  }, [searchQuery, selectedBrand, viewMode]);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="sticky top-[148px] z-40">
         <FilterChips
            selectedBrand={selectedBrand}
            setSelectedBrand={setSelectedBrand}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />
      </div>
      <PaintList paints={filteredPaints} />
      <FAB />
      <BottomNav />
      {/* Extra Spacer for Bottom Nav */}
      <div className="h-24"></div>
    </div>
  )
}

export default App
