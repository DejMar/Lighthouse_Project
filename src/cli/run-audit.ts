// ============================================================================
// File: src/cli/run-audit.ts
// ============================================================================

import { LighthouseAuditor } from '../core/lighthouse.auditor';
import { Logger } from '../utils/logger.utils';

async function runStandaloneAudit() {
  const url = process.argv[2] || 'https://example.com';
  
  const auditor = new LighthouseAuditor({
    url,
    device: 'desktop'
  });

  try {
    await auditor.runAudit();
    Logger.success('Audit completed successfully!');
  } catch (error) {
    Logger.error(`Audit failed: ${error}`);
    process.exit(1);
  }
}

runStandaloneAudit();
