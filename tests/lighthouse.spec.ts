// ============================================================================
// File: tests/lighthouse.spec.ts
// ============================================================================

import { test } from '@playwright/test';
import { LighthouseAuditor } from '../src/core/lighthouse.auditor';

test.describe('Lighthouse Audits', () => {
  test('should pass Lighthouse audit for homepage - desktop', async () => {
    const auditor = new LighthouseAuditor({
      url: 'https://authoritypartners.com',
      outputDir: './lighthouse-reports',
      device: 'desktop',
      thresholds: {
        performance: 70,
        accessibility: 90,
        bestPractices: 80,
        seo: 90
      }
    });

    await auditor.runAudit();
  });

  test('should pass Lighthouse audit for homepage - mobile', async () => {
    const auditor = new LighthouseAuditor({
      url: 'https://authoritypartners.com',
      device: 'mobile',
      thresholds: {
        performance: 60,
        accessibility: 90,
        bestPractices: 80,
        seo: 90
      }
    });

    await auditor.runAudit();
  });
});