// ============================================================================
// File: src/reporters/console.reporter.ts
// ============================================================================

import { RunnerResult } from 'lighthouse';
import { Logger } from '../utils/logger.utils';

export class ConsoleReporter {
  private readonly categoryMap: { [key: string]: string } = {
    'performance': '⚡ Performance',
    'accessibility': '♿ Accessibility',
    'best-practices': '✅ Best Practices',
    'seo': '🔍 SEO',
    'pwa': '📱 PWA'
  };

  displayResults(result: RunnerResult): void {
    this.displayScores(result);
    this.displayPerformanceMetrics(result);
    this.displayCriticalIssues(result);
  }

  private displayScores(result: RunnerResult): void {
    const { categories } = result.lhr;
    
    Logger.section('📊 LIGHTHOUSE AUDIT RESULTS');

    Object.entries(categories).forEach(([key, category]) => {
      const score = Math.round((category.score || 0) * 100);
      const emoji = this.getScoreEmoji(score);
      Logger.info(`${emoji} ${this.categoryMap[key] || key}: ${score}/100`);
    });

    console.log('='.repeat(60) + '\n');
  }

  private displayPerformanceMetrics(result: RunnerResult): void {
    const { categories, audits } = result.lhr;

    if (!categories.performance) return;

    Logger.info('⏱️  KEY PERFORMANCE METRICS:');
    
    const metrics = [
      { key: 'first-contentful-paint', label: 'First Contentful Paint' },
      { key: 'largest-contentful-paint', label: 'Largest Contentful Paint' },
      { key: 'total-blocking-time', label: 'Total Blocking Time' },
      { key: 'cumulative-layout-shift', label: 'Cumulative Layout Shift' },
      { key: 'speed-index', label: 'Speed Index' }
    ];

    metrics.forEach(({ key, label }) => {
      if (audits[key]) {
        Logger.metric(label, audits[key].displayValue || 'N/A');
      }
    });

    console.log('');
  }

  private displayCriticalIssues(result: RunnerResult): void {
    const failedAudits = Object.values(result.lhr.audits)
      .filter(audit => audit.score !== null && audit.score < 0.9 && audit.score >= 0)
      .sort((a, b) => (a.score || 0) - (b.score || 0))
      .slice(0, 5);

    if (failedAudits.length === 0) return;

    Logger.info('⚠️  TOP ISSUES TO ADDRESS:');
    failedAudits.forEach((audit, index) => {
      Logger.info(`   ${index + 1}. ${audit.title}`);
      if (audit.description) {
        Logger.info(`      ${audit.description.substring(0, 100)}...`);
      }
    });
    console.log('');
  }

  private getScoreEmoji(score: number): string {
    if (score >= 90) return '🟢';
    if (score >= 50) return '🟡';
    return '🔴';
  }
}