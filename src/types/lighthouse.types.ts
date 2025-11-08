// ============================================================================
// File: src/types/lighthouse.types.ts
// ============================================================================

export interface LighthouseConfig {
    url: string;
    outputDir?: string;
    thresholds?: {
      performance?: number;
      accessibility?: number;
      bestPractices?: number;
      seo?: number;
      pwa?: number;
    };
    categories?: string[];
    device?: 'mobile' | 'desktop';
  }
  
  export interface AuditThresholds {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
    pwa: number;
  }
  
  export interface ScreenEmulation {
    mobile: boolean;
    width: number;
    height: number;
    deviceScaleFactor: number;
  }