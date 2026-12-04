export interface ProductSwatch {
  name: string;
  hex: string;
  available: boolean;
  isLight?: boolean;
}

export interface ProductReview {
  author: string;
  date: string;
  text: string;
  verified?: boolean;
  rating: number;
}

export interface ProductAccordion {
  title: string;
  html: string;
}

export interface Product {
  id: number;
  slug: string;
  title: string;
  price: number;
  originalPrice?: number | null;
  inStock: boolean;
  image: string;
  images: string[];
  swatches: ProductSwatch[];
  extraSwatches?: number;
  sizes: string[];
  categories: string[];
  collections: string[];
  brand: {
    slug: string;
    name: string;
  };
  sku: string;
  ratingValue: number;
  reviewCount: number;
  description: string;
  accordions: ProductAccordion[];
  reviews: ProductReview[];
  breadcrumbs: { name: string; url: string }[];
}

export interface CategoryMeta {
  slug: string;
  name: string;
  count: number;
  image: string;
}

export interface LookbookSet {
  id: string;
  label: string;
  figureImage: string;
  items: string[];
}

export interface CartGift {
  designId: string;
  designName: string;
  from: string;
  message: string;
  price: number;
}

export interface CartItem {
  key: string;
  product: Product;
  color?: string;
  size?: string;
  quantity: number;
  gift?: CartGift;
}

export interface SavedAddress {
  id: string;
  firstName: string;
  lastName: string;
  mobile: string;
  province: string;
  city: string;
  streetAddress1: string;
  streetAddress2?: string;
  postalCode?: string;
  isDefault?: boolean;
}

export interface UserVoucher {
  code: string;
  title: string;
  amountLabel: string;
  discountPercent?: number;
  discountFixed?: number;
  expiresAt: string;
  source: 'wheel' | 'box' | 'gift';
  used?: boolean;
}

export interface OrderRecord {
  id: string;
  token: string;
  createdAtFa: string;
  status: 'processing' | 'shipped' | 'delivered';
  statusLabel: string;
  items: {
    slug: string;
    title: string;
    image: string;
    color?: string;
    size?: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  total: number;
  address: SavedAddress;
}
