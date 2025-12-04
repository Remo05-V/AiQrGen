export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export interface QRConfig {
  value: string;
  fgColor: string;
  bgColor: string;
  level: ErrorCorrectionLevel;
  size: number;
  logoUrl?: string;
  logoSize: number; // Percentage of QR size (0.1 - 0.3)
}

export enum TabMode {
  URL = 'URL',
  TEXT = 'Text',
  AI = 'AI Magic'
}

export interface AIResponse {
  formattedData: string;
  explanation?: string;
}