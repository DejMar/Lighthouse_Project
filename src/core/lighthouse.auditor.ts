// ============================================================================
// File: src/core/lighthouse.auditor.ts
// ============================================================================

import { chromium } from '@playwright/test';
import lighthouse, { Flags, RunnerResult } from 'lighthouse';
import { LighthouseConfig } from '../types/lighthouse.types';
import { 
  DEFAULT_THRESHOLDS, 
  DEFAULT_CATEGORIES, 
  DEVICE_EMULATION,
  BROWSER_ARGS 
} from '../config/lighthouse.config';
import { ConsoleReporter } from '../reporters/console.reporter';
import { FileReporter } from '../reporters/file.reporter';
import { ThresholdValidator } from '../validators/threshold.validator';
import { Logger } from '../utils/logger.utils';

export class LighthouseAuditor {
  private config: Required<LighthouseConfig>;
  private consoleReporter: ConsoleReporter;
  private fileReporter: FileReporter;
  private thresholdValidator: ThresholdValidator;

  constructor(config: LighthouseConfig) {
    this.config = {
      url: config.url,
      outputDir: config.outputDir || './lighthouse-reports',
      thresholds: { ...DEFAULT_THRESHOLDS, ...config.thresholds },
      categories: config.categories || DEFAULT_CATEGORIES,
      device: config.device || 'desktop'
    };

    this.consoleReporter = new ConsoleReporter();
    this.fileReporter = new FileReporter(this.config.outputDir);
    this.thresholdValidator = new ThresholdValidator();
  }

  async runAudit(): Promise<RunnerResult> {
    const browser = await chromium.launch({ args: BROWSER_ARGS });

    try {
      Logger.info(`\n🔍 Running Lighthouse audit for: ${this.config.url}`);
      Logger.info(`📱 Device: ${this.config.device}\n`);

      const result = await this.executeLighthouse();
      
      await this.fileReporter.saveReports(result, this.config.url);
      this.consoleReporter.displayResults(result);
      this.thresholdValidator.validate(result, this.config.thresholds);

      return result;
    } finally {
      await browser.close();
    }
  }

  private async executeLighthouse(): Promise<RunnerResult> {
    const flags: Flags = {
      port: 9222,
      output: ['html', 'json'],
      onlyCategories: this.config.categories,
      formFactor: this.config.device,
      screenEmulation: DEVICE_EMULATION[this.config.device]
    };

    const result = await lighthouse(this.config.url, flags);
    
    if (!result) {
      throw new Error('Lighthouse audit failed to return results');
    }

    return result;
  }
}