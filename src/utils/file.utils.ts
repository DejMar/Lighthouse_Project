// ============================================================================
// File: src/utils/file.utils.ts
// ============================================================================

import * as fs from 'fs';
import * as path from 'path';

export class FileUtils {
  static ensureDirectory(dirPath: string): void {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  static generateFileName(url: string, extension: string): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const urlSlug = url.replace(/[^a-z0-9]/gi, '_').substring(0, 50);
    return `${urlSlug}_${timestamp}.${extension}`;
  }

  static saveFile(filePath: string, content: string): void {
    fs.writeFileSync(filePath, content);
  }
}
