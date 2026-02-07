import { Badge } from '@/components/ui/badge';
import { Brand } from '@/lib/mockData';

interface TopBarProps {
  selectedBrand: Brand;
}

export function TopBar({ selectedBrand }: TopBarProps) {
  return (
    <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-8">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{selectedBrand.logo}</span>
        <div>
          <h1 className="text-lg font-semibold text-gray-900">
            {selectedBrand.name}
          </h1>
          <p className="text-xs text-gray-500">Brand Dashboard</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Badge
          variant="outline"
          className="border-green-200 bg-green-50 text-green-700"
        >
          <div className="mr-2 h-2 w-2 animate-pulse rounded-full bg-green-500" />
          Live Monitoring (Mock)
        </Badge>
      </div>
    </div>
  );
}
