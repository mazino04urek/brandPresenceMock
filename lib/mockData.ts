export interface Brand {
  id: string;
  name: string;
  logo: string;
  color: string;
}

export interface Detection {
  id: string;
  imageUrl: string;
  platform: 'Instagram' | 'Twitter' | 'Reddit';
  confidence: number;
  brandId: string;
  sentiment: 'Positive' | 'Neutral';
  caption?: string;
  timestamp: string;
}

export const mockBrands: Brand[] = [
  {
    id: 'brand-1',
    name: 'StrideWear',
    logo: '👟',
    color: '#3B82F6',
  },
  {
    id: 'brand-2',
    name: 'PureBean Coffee',
    logo: '☕',
    color: '#8B5CF6',
  },
  {
    id: 'brand-3',
    name: 'UrbanFit Apparel',
    logo: '👕',
    color: '#10B981',
  },
  {
    id: 'brand-4',
    name: 'TechPack',
    logo: '🎒',
    color: '#F59E0B',
  },
];

export const mockDetections: Detection[] = [
  {
    id: 'det-1',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    platform: 'Instagram',
    confidence: 94,
    brandId: 'brand-1',
    sentiment: 'Positive',
    caption: 'New kicks arrived! 🔥',
    timestamp: '2024-02-07T10:30:00Z',
  },
  {
    id: 'det-2',
    imageUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
    platform: 'Twitter',
    confidence: 89,
    brandId: 'brand-1',
    sentiment: 'Positive',
    caption: 'Finally got my hands on these',
    timestamp: '2024-02-07T09:15:00Z',
  },
  {
    id: 'det-3',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
    platform: 'Instagram',
    confidence: 92,
    brandId: 'brand-2',
    sentiment: 'Positive',
    caption: 'Morning ritual ☕',
    timestamp: '2024-02-07T08:00:00Z',
  },
  {
    id: 'det-4',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop',
    platform: 'Reddit',
    confidence: 87,
    brandId: 'brand-2',
    sentiment: 'Neutral',
    caption: 'Coffee setup complete',
    timestamp: '2024-02-07T07:45:00Z',
  },
  {
    id: 'det-5',
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    platform: 'Instagram',
    confidence: 91,
    brandId: 'brand-3',
    sentiment: 'Positive',
    caption: 'Workout ready',
    timestamp: '2024-02-07T06:30:00Z',
  },
  {
    id: 'det-6',
    imageUrl: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=400&h=400&fit=crop',
    platform: 'Twitter',
    confidence: 88,
    brandId: 'brand-3',
    sentiment: 'Positive',
    caption: 'New gear arrived',
    timestamp: '2024-02-07T05:20:00Z',
  },
  {
    id: 'det-7',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    platform: 'Instagram',
    confidence: 93,
    brandId: 'brand-4',
    sentiment: 'Positive',
    caption: 'Travel essentials',
    timestamp: '2024-02-07T04:10:00Z',
  },
  {
    id: 'det-8',
    imageUrl: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop',
    platform: 'Reddit',
    confidence: 86,
    brandId: 'brand-1',
    sentiment: 'Positive',
    caption: 'Daily driver',
    timestamp: '2024-02-07T03:00:00Z',
  },
  {
    id: 'det-9',
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400&h=400&fit=crop',
    platform: 'Instagram',
    confidence: 90,
    brandId: 'brand-2',
    sentiment: 'Positive',
    caption: 'Best coffee in town',
    timestamp: '2024-02-06T22:30:00Z',
  },
  {
    id: 'det-10',
    imageUrl: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop',
    platform: 'Twitter',
    confidence: 95,
    brandId: 'brand-1',
    sentiment: 'Positive',
    caption: 'These are amazing',
    timestamp: '2024-02-06T21:15:00Z',
  },
  {
    id: 'det-11',
    imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop',
    platform: 'Instagram',
    confidence: 88,
    brandId: 'brand-3',
    sentiment: 'Positive',
    caption: 'Gym fit',
    timestamp: '2024-02-06T20:00:00Z',
  },
  {
    id: 'det-12',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    platform: 'Reddit',
    confidence: 89,
    brandId: 'brand-4',
    sentiment: 'Neutral',
    caption: 'My everyday carry',
    timestamp: '2024-02-06T19:30:00Z',
  },
];

export function getDetectionsByBrand(brandId: string): Detection[] {
  return mockDetections.filter(d => d.brandId === brandId);
}

export function getBrandById(brandId: string): Brand | undefined {
  return mockBrands.find(b => b.id === brandId);
}
