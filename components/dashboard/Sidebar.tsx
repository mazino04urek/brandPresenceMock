'use client';

import { Eye, LayoutDashboard, Bell, AlertCircle, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { mockBrands, Brand } from '@/lib/mockData';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SidebarProps {
  selectedBrand: Brand;
  onBrandChange: (brandId: string) => void;
}

export function Sidebar({ selectedBrand, onBrandChange }: SidebarProps) {
  const pathname = usePathname();
  
  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
    { icon: AlertCircle, label: 'Detections', href: '/dashboard/detections' },
    { icon: Bell, label: 'Alerts', href: '/dashboard/alerts' },
    { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
  ];

  return (
    <div className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <Eye className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-bold text-gray-900">BrandPresence</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-6">
          <label className="mb-2 block text-xs font-medium text-gray-500">
            SELECT BRAND
          </label>
          <Select value={selectedBrand.id} onValueChange={onBrandChange}>
            <SelectTrigger>
              <SelectValue>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{selectedBrand.logo}</span>
                  <span className="font-medium">{selectedBrand.name}</span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {mockBrands.map((brand) => (
                <SelectItem key={brand.id} value={brand.id}>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{brand.logo}</span>
                    <span>{brand.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-gray-200 p-4">
        <div className="rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
          <p className="text-xs font-medium text-gray-900">Demo Mode</p>
          <p className="mt-1 text-xs text-gray-600">
            This is a prototype dashboard with mock data
          </p>
        </div>
      </div>
    </div>
  );
}
