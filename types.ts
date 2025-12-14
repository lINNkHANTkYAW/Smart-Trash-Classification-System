export enum WasteCategory {
  PLASTIC = 'Plastic',
  METAL = 'Metal',
  PAPER = 'Paper',
  ORGANIC = 'Organic',
  GLASS = 'Glass',
  ELECTRONIC = 'Electronic',
  TRASH = 'Trash'
}

export type Language = 'en' | 'my';

export interface ClassificationResult {
  category: WasteCategory;
  confidence: number;
  detectedItem: string;
  disposalTip: string;
}

export interface HistoryItem extends ClassificationResult {
  id: string;
  timestamp: number;
  imageUrl: string;
}

export interface CameraError {
  type: 'permission' | 'device' | 'unknown';
  message: string;
}
