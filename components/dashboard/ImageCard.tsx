'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Detection } from '@/lib/mockData';
import { Instagram, Twitter } from 'lucide-react';

interface ImageCardProps {
  detection: Detection;
  onAnalyze: (detection: Detection) => void;
}

export function ImageCard({ detection, onAnalyze }: ImageCardProps) {
  const getPlatformIcon = () => {
    switch (detection.platform) {
      case 'Instagram':
        return <Instagram className="h-3 w-3" />;
      case 'Twitter':
        return <Twitter className="h-3 w-3" />;
      case 'Reddit':
        return <span className="text-xs font-bold">R</span>;
      default:
        return null;
    }
  };

  const getPlatformColor = () => {
    switch (detection.platform) {
      case 'Instagram':
        return 'bg-pink-100 text-pink-700 border-pink-200';
      case 'Twitter':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Reddit':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white transition-all hover:border-blue-300 hover:shadow-lg">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={detection.imageUrl}
          alt="Detected content"
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <Badge
            variant="outline"
            className={`${getPlatformColor()} flex items-center gap-1`}
          >
            {getPlatformIcon()}
            {detection.platform}
          </Badge>
          <Badge variant="outline" className="bg-green-50 text-green-700">
            {detection.confidence}% match
          </Badge>
        </div>

        <Button
          onClick={() => onAnalyze(detection)}
          className="w-full bg-blue-600 hover:bg-blue-700"
          size="sm"
        >
          Analyze
        </Button>
      </div>
    </div>
  );
}
