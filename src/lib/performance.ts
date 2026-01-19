// Performance monitoring utilities for API routes

export function measureTime<T>(fn: () => Promise<T>, label: string): Promise<T> {
  return new Promise(async (resolve, reject) => {
    const start = Date.now();
    try {
      const result = await fn();
      const duration = Date.now() - start;
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`⏱️ ${label}: ${duration}ms`);
      }
      
      // Log slow queries in production
      if (duration > 1000) {
        console.warn(`🐌 Slow query detected - ${label}: ${duration}ms`);
      }
      
      resolve(result);
    } catch (error) {
      const duration = Date.now() - start;
      console.error(`❌ ${label} failed after ${duration}ms:`, error);
      reject(error);
    }
  });
}

export function logDatabaseQuery(query: string, params?: any) {
  if (process.env.NODE_ENV === 'development') {
    console.log('🔍 DB Query:', query, params ? { params } : '');
  }
}

// Cache helper for API responses
export class SimpleCache {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>();

  set(key: string, data: any, ttlMs = 60000) {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl: ttlMs
    });
  }

  get(key: string) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  clear() {
    this.cache.clear();
  }
}

export const apiCache = new SimpleCache();