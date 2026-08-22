import { Injectable } from '@angular/core';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class CacheService {
  private readonly TTL = 60 * 60 * 1000; // 1 hora en milisegundos
  private readonly PREFIX = 'phone_store_';

  get<T>(key: string): T | null {
    const stored = localStorage.getItem(this.PREFIX + key);
    if (!stored) return null;

    try {
      const entry: CacheEntry<T> = JSON.parse(stored);
      if (this.isExpired(entry.timestamp)) {
        this.remove(key);
        return null;
      }
      return entry.data;
    } catch {
      this.remove(key);
      return null;
    }
  }

  set<T>(key: string, data: T): void {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(this.PREFIX + key, JSON.stringify(entry));
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }

  remove(key: string): void {
    localStorage.removeItem(this.PREFIX + key);
  }

  clear(): void {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(this.PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  }

  private isExpired(timestamp: number): boolean {
    return Date.now() - timestamp > this.TTL;
  }
}
