'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { mockBrands, Brand } from '@/lib/mockData';

interface BrandContextType {
  selectedBrand: Brand;
  setSelectedBrand: (brand: Brand) => void;
  handleBrandChange: (brandId: string) => void;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export function BrandProvider({ children }: { children: ReactNode }) {
  const [selectedBrand, setSelectedBrand] = useState<Brand>(mockBrands[0]);

  const handleBrandChange = (brandId: string) => {
    const brand = mockBrands.find((b) => b.id === brandId);
    if (brand) {
      setSelectedBrand(brand);
    }
  };

  return (
    <BrandContext.Provider
      value={{ selectedBrand, setSelectedBrand, handleBrandChange }}
    >
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const context = useContext(BrandContext);
  if (context === undefined) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
}
