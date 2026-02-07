'use client';

import { useState, useEffect } from 'react';
import { X, TrendingUp, MessageSquare, Send } from 'lucide-react';
import { Detection, getBrandById } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';

interface AnalysisModalProps {
  detection: Detection | null;
  open: boolean;
  onClose: () => void;
  onSlackAlert: () => void;
  onMarkLead: () => void;
}

export function AnalysisModal({
  detection,
  open,
  onClose,
  onSlackAlert,
  onMarkLead,
}: AnalysisModalProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (open && detection) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [open, detection]);

  if (!detection) return null;

  const brand = getBrandById(detection.brandId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Detection Analysis
            {!isLoading && (
              <Badge
                variant="outline"
                className="bg-blue-50 text-blue-700"
              >
                {detection.confidence}% Confidence
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : (
            <>
              <div className="overflow-hidden rounded-lg border border-gray-200">
                <img
                  src={detection.imageUrl}
                  alt="Detected content"
                  className="w-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="rounded-lg bg-blue-50 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        Untagged Brand Appearance Detected
                      </h3>
                      <p className="mt-1 text-sm text-gray-700">
                        This image contains an untagged appearance of{' '}
                        <span className="font-semibold">{brand?.name}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                      <MessageSquare className="h-4 w-4 text-gray-400" />
                      Sentiment
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      <Badge
                        variant="outline"
                        className={
                          detection.sentiment === 'Positive'
                            ? 'bg-green-50 text-green-700'
                            : 'bg-gray-50 text-gray-700'
                        }
                      >
                        {detection.sentiment}
                      </Badge>
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                      <Send className="h-4 w-4 text-gray-400" />
                      Platform
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      {detection.platform}
                    </p>
                  </div>
                </div>

                {detection.caption && (
                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="text-sm font-medium text-gray-900">
                      Original Caption
                    </div>
                    <p className="mt-2 text-sm italic text-gray-600">
                      "{detection.caption}"
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={onSlackAlert}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Slack Alert
                </Button>
                <Button
                  onClick={onMarkLead}
                  variant="outline"
                  className="flex-1"
                >
                  Mark as Lead
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
