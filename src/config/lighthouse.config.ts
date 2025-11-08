// ============================================================================
// File: src/config/lighthouse.config.ts
// ============================================================================

import { AuditThresholds } from '../types/lighthouse.types';

export const DEFAULT_THRESHOLDS: AuditThresholds = {
  performance: 70,
  accessibility: 90,
  bestPractices: 80,
  seo: 90,
  pwa: 50
};

export const DEFAULT_CATEGORIES = [
  'performance',
  'accessibility',
  'best-practices',
  'seo',
  'pwa'
];

export const DEVICE_EMULATION = {
  mobile: {
    mobile: true,
    width: 375,
    height: 667,
    deviceScaleFactor: 2
  },
  desktop: {
    mobile: false,
    width: 1920,
    height: 1080,
    deviceScaleFactor: 1
  }
};

export const BROWSER_ARGS = [
  '--remote-debugging-port=9222',
  '--no-sandbox'
];