'use client';

import { useState } from 'react';
import { DetectionGrid } from '@/components/dashboard/DetectionGrid';
import { AnalysisModal } from '@/components/dashboard/AnalysisModal';
import { getDetectionsByBrand, Detection } from '@/lib/mockData';
import { useBrand } from '@/contexts/BrandContext';
import { toast } from 'sonner';

export default function DashboardPage() {
  const { selectedBrand } = useBrand();
  const [selectedDetection, setSelectedDetection] = useState<Detection | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const detections = getDetectionsByBrand(selectedBrand.id);

  const handleAnalyze = (detection: Detection) => {
    setSelectedDetection(detection);
    setIsModalOpen(true);
  };

  const handleSlackAlert = () => {
    toast.success('Alert sent to Slack', {
      description: 'Your team has been notified of this detection.',
    });
    setIsModalOpen(false);
  };

  const handleMarkLead = () => {
    toast.success('Marked as Lead', {
      description: 'This detection has been added to your leads pipeline.',
    });
    setIsModalOpen(false);
  };

  return (
    <>
      <DetectionGrid detections={detections} onAnalyze={handleAnalyze} />
      <AnalysisModal
        detection={selectedDetection}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSlackAlert={handleSlackAlert}
        onMarkLead={handleMarkLead}
      />
    </>
  );
}
