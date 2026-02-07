'use client';

import { Detection } from '@/lib/mockData';
import { ImageCard } from './ImageCard';

interface DetectionGridProps {
  detections: Detection[];
  onAnalyze: (detection: Detection) => void;
}

export function DetectionGrid({ detections, onAnalyze }: DetectionGridProps) {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Detected Images</h2>
        <p className="mt-1 text-sm text-gray-600">
          Untagged brand appearances across social platforms
        </p>
      </div>

      {detections.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-500">No detections found for this brand</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {detections.map((detection) => (
            <ImageCard
              key={detection.id}
              detection={detection}
              onAnalyze={onAnalyze}
            />
          ))}
        </div>
      )}
    </div>
  );
}
