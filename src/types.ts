export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'kitchen' | 'wardrobe' | 'other';
  image: string;
  specs: string;
  price?: string;
  description?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  serviceType: string;
}

export interface EstimateState {
  itemType: 'kitchen' | 'wardrobe';
  layout: string;
  material: string;
  dimensions: {
    length: number; // in feet
    width?: number; // in feet for L/U shapes
    height: number; // in feet
  };
  accessories: string[];
}
