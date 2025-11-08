// ============================================================================
// File: src/reporters/file.reporter.ts
// ============================================================================

import { RunnerResult } from 'lighthouse';
import * as path from 'path';
import { FileUtils } from '../utils/file.utils';
import { Logger } from '../utils/logger.utils';

export class FileReporter {
  constructor(private outputDir: string) {
    FileUtils.ensureDirectory(outputDir);
  }

  async saveReports(result: RunnerResult, url: string): Promise<void> {
    this.saveHtmlReport(result, url);
    this.saveJsonReport(result, url);
  }

  private saveHtmlReport(result: RunnerResult, url: string): void {
    const fileName = FileUtils.generateFileName(url, 'html');
    const filePath = path.join(this.outputDir, fileName);
    FileUtils.saveFile(filePath, result.report[0]);
    Logger.info(`📄 HTML Report saved: ${filePath}`);
  }

  private saveJsonReport(result: RunnerResult, url: string): void {
    const fileName = FileUtils.generateFileName(url, 'json');
    const filePath = path.join(this.outputDir, fileName);
    FileUtils.saveFile(filePath, result.report[1]);
    Logger.info(`📊 JSON Report saved: ${filePath}`);
  }
}
