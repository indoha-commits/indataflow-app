/**
 * Logger Service
 * Centralized logging with different levels
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: any;
  context?: string;
}

class Logger {
  private static instance: Logger;
  private isDevelopment = import.meta.env.MODE === 'development';

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private formatLog(level: LogLevel, message: string, data?: any, context?: string): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      data,
      context,
    };
  }

  private shouldLog(level: LogLevel): boolean {
    if (this.isDevelopment) return true;
    return ['warn', 'error'].includes(level);
  }

  debug(message: string, data?: any, context?: string): void {
    if (this.shouldLog('debug')) {
      const log = this.formatLog('debug', message, data, context);
      console.debug(`[${log.context || 'APP'}] ${message}`, data || '');
    }
  }

  info(message: string, data?: any, context?: string): void {
    if (this.shouldLog('info')) {
      const log = this.formatLog('info', message, data, context);
      console.info(`[${log.context || 'APP'}] ${message}`, data || '');
    }
  }

  warn(message: string, data?: any, context?: string): void {
    if (this.shouldLog('warn')) {
      const log = this.formatLog('warn', message, data, context);
      console.warn(`[${log.context || 'APP'}] ${message}`, data || '');
    }
  }

  error(message: string, error?: any, context?: string): void {
    if (this.shouldLog('error')) {
      const log = this.formatLog('error', message, error, context);
      console.error(`[${log.context || 'APP'}] ${message}`, error || '');
      
      // In production, send to external service
      if (!this.isDevelopment && context !== 'AUTH') {
        this.sendToExternalLogger(log);
      }
    }
  }

  private sendToExternalLogger(log: LogEntry): void {
    // Placeholder for external logging service (Sentry, LogRocket, etc.)
    // Implementation would depend on chosen service
    console.log('Would send to external logger:', log);
  }
}

export const logger = Logger.getInstance();