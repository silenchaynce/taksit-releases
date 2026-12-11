export interface PublicPlan {
  tier_id: string;
  display_name: string;
  monthly_price_idr: number;
  yearly_price_idr: number;
  original_monthly_price_idr: number | null;
  original_yearly_price_idr: number | null;
  monthly_subscription_tokens: number;
  initial_topup_tokens: number;
  badge: string | null;
  tagline: string;
  highlights: string[];
  is_popular: boolean;
  is_disabled: boolean;
  disabled_reason: string | null;
  description: string;
  max_devices: number;
  has_watermark: boolean;
}

export interface PublicTokenPackage {
  id: string;
  display_name: string;
  token_amount: number;
  price_idr: number;
  original_price_idr: number | null;
  bonus_percentage: number;
  badge: string | null;
  is_popular: boolean;
  is_disabled: boolean;
  disabled_reason: string | null;
}

export interface PublicCatalogData {
  version: string;
  setup_download_url: string;
  portable_download_url: string | null;
  plans: PublicPlan[];
  packages: PublicTokenPackage[];
  updated_at: string;
}

export type PlaygroundMode = 'censor' | 'translate' | 'karaoke';

export interface KaraokeSegment {
  word: string;
  start_ms: number;
  end_ms: number;
  censored: boolean;
}
