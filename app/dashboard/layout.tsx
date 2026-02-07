'use client';

import { Sidebar } from '@/components/dashboard/Sidebar';
import { TopBar } from '@/components/dashboard/TopBar';
import { BrandProvider, useBrand } from '@/contexts/BrandContext';
import { SettingsProvider } from '@/contexts/SettingsContext';

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { selectedBrand, handleBrandChange } = useBrand();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        selectedBrand={selectedBrand}
        onBrandChange={handleBrandChange}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar selectedBrand={selectedBrand} />
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SettingsProvider>
      <BrandProvider>
        <DashboardLayoutContent>{children}</DashboardLayoutContent>
      </BrandProvider>
    </SettingsProvider>
  );
}
