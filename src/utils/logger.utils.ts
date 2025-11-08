// ============================================================================
// File: src/utils/logger.utils.ts
// ============================================================================

export class Logger {
    static info(message: string): void {
      console.log(message);
    }
  
    static success(message: string): void {
      console.log(`✅ ${message}`);
    }
  
    static error(message: string): void {
      console.error(`❌ ${message}`);
    }
  
    static section(title: string): void {
      console.log('\n' + '='.repeat(60));
      console.log(title);
      console.log('='.repeat(60));
    }
  
    static metric(label: string, value: string): void {
      console.log(`   ${label}: ${value}`);
    }
  }
  