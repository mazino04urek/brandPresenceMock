'use client';

import { useState } from 'react';
import { Search, Filter, Calendar, ChevronDown, Eye, ExternalLink } from 'lucide-react';
import { mockDetections, mockBrands, getBrandById, Detection } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AnalysisModal } from '@/components/dashboard/AnalysisModal';
import { toast } from 'sonner';

export default function DetectionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [sentimentFilter, setSentimentFilter] = useState<string>('all');
  const [selectedDetection, setSelectedDetection] = useState<Detection | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredDetections = mockDetections.filter((detection) => {
    const brand = getBrandById(detection.brandId);
    const matchesSearch = 
      brand?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detection.caption?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      detection.platform.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPlatform = platformFilter === 'all' || detection.platform === platformFilter;
    const matchesSentiment = sentimentFilter === 'all' || detection.sentiment === sentimentFilter;
    
    return matchesSearch && matchesPlatform && matchesSentiment;
  });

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

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">All Detections</h1>
        <p className="text-sm text-gray-500 mt-1">
          Browse and manage all detected brand appearances across platforms
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search by brand, caption, or platform..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="Instagram">Instagram</SelectItem>
            <SelectItem value="Twitter">Twitter</SelectItem>
            <SelectItem value="Reddit">Reddit</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Sentiment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sentiment</SelectItem>
            <SelectItem value="Positive">Positive</SelectItem>
            <SelectItem value="Neutral">Neutral</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-medium text-gray-500">Total Detections</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{mockDetections.length}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-medium text-gray-500">Instagram</p>
          <p className="mt-1 text-2xl font-bold text-pink-600">
            {mockDetections.filter(d => d.platform === 'Instagram').length}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-medium text-gray-500">Twitter</p>
          <p className="mt-1 text-2xl font-bold text-blue-500">
            {mockDetections.filter(d => d.platform === 'Twitter').length}
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-medium text-gray-500">Reddit</p>
          <p className="mt-1 text-2xl font-bold text-orange-600">
            {mockDetections.filter(d => d.platform === 'Reddit').length}
          </p>
        </div>
      </div>

      {/* Detections Table */}
      <div className="rounded-lg border border-gray-200 bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Platform</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>Sentiment</TableHead>
              <TableHead>Caption</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDetections.map((detection) => {
              const brand = getBrandById(detection.brandId);
              return (
                <TableRow key={detection.id}>
                  <TableCell>
                    <img
                      src={detection.imageUrl}
                      alt="Detection"
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{brand?.logo}</span>
                      <span className="font-medium">{brand?.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        detection.platform === 'Instagram'
                          ? 'bg-pink-50 text-pink-700 border-pink-200'
                          : detection.platform === 'Twitter'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-orange-50 text-orange-700 border-orange-200'
                      }
                    >
                      {detection.platform}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 rounded-full bg-gray-200">
                        <div
                          className="h-2 rounded-full bg-blue-600"
                          style={{ width: `${detection.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">{detection.confidence}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        detection.sentiment === 'Positive'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-gray-50 text-gray-700 border-gray-200'
                      }
                    >
                      {detection.sentiment}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[200px] truncate text-sm text-gray-600">
                    {detection.caption || '-'}
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {formatDate(detection.timestamp)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleAnalyze(detection)}
                      className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Analyze
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>

        {filteredDetections.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <Search className="h-12 w-12 text-gray-300" />
            <p className="mt-4 text-lg font-medium text-gray-900">No detections found</p>
            <p className="text-sm text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <AnalysisModal
        detection={selectedDetection}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSlackAlert={handleSlackAlert}
        onMarkLead={handleMarkLead}
      />
    </div>
  );
}
