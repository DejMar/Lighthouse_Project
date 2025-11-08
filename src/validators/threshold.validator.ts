// ============================================================================
// File: src/validators/threshold.validator.ts
// ============================================================================

import { RunnerResult } from 'lighthouse';
import { AuditThresholds } from '../types/lighthouse.types';
import { Logger } from '../utils/logger.utils';

export class ThresholdValidator {
  private readonly scoreMap: { [key: string]: keyof AuditThresholds } = {
    'performance': 'performance',
    'accessibility': 'accessibility',
    'best-practices': 'bestPractices',
    'seo': 'seo',
    'pwa': 'pwa'
  };

  validate(result: RunnerResult, thresholds: AuditThresholds): void {
    const failures = this.collectFailures(result, thresholds);

    if (failures.length > 0) {
      this.reportFailures(failures);
      throw new Error(`Lighthouse audit failed to meet thresholds:\n${failures.join('\n')}`);
    } else {
      Logger.success('All thresholds passed!\n');
    }
  }

  private collectFailures(result: RunnerResult, thresholds: AuditThresholds): string[] {
    const { categories } = result.lhr;
    const failures: string[] = [];

    Object.entries(categories).forEach(([key, category]) => {
      const score = Math.round((category.score || 0) * 100);
      const thresholdKey = this.scoreMap[key];
      const threshold = thresholds[thresholdKey];

      if (threshold !== undefined && score < threshold) {
        failures.push(
          `${category.title}: ${score}/100 (threshold: ${threshold}/100)`
        );
      }
    });

    return failures;
  }

  private reportFailures(failures: string[]): void {
    Logger.error('THRESHOLD FAILURES:');
    failures.forEach(failure => Logger.info(`   - ${failure}`));
  }
}