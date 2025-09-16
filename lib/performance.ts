
// Performance monitoring utilities
import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals';

export function reportWebVitals() {
  onCLS(console.log);
  onINP(console.log); // INP replaced FID in newer versions
  onFCP(console.log);
  onLCP(console.log);
  onTTFB(console.log);
}

// Image optimization utilities
export const imageOptimization = {
  // Generate responsive image sizes
  generateSizes: (breakpoints: number[] = [640, 768, 1024, 1280, 1536]) => {
    return breakpoints
      .map((bp, index) => {
        const size = index === 0 ? '100vw' : `(max-width: ${bp}px) 100vw`;
        return size;
      })
      .join(', ') + ', 100vw';
  },

  // Quality settings based on device
  getQuality: () => {
    if (typeof window !== 'undefined') {
      // Reduce quality on slower connections
      const connection = (navigator as any).connection;
      if (connection) {
        if (connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g') {
          return 50;
        }
        if (connection.effectiveType === '3g') {
          return 70;
        }
      }
    }
    return 85; // Default quality
  },

  // Check if device prefers reduced data
  prefersReducedData: () => {
    if (typeof window !== 'undefined') {
      const connection = (navigator as any).connection;
      return connection?.saveData === true;
    }
    return false;
  }
};

// Lazy loading utilities
export const lazyLoadOptions = {
  threshold: 0.1,
  rootMargin: '50px 0px', // Start loading 50px before element comes into view
  triggerOnce: true
};

// Memory management for large image sets
export class ImagePreloader {
  private loadedImages: Set<string> = new Set();
  private loadingPromises: Map<string, Promise<void>> = new Map();
  
  async preloadImage(src: string): Promise<void> {
    if (this.loadedImages.has(src)) {
      return Promise.resolve();
    }
    
    if (this.loadingPromises.has(src)) {
      return this.loadingPromises.get(src)!;
    }
    
    const promise = new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.loadedImages.add(src);
        this.loadingPromises.delete(src);
        resolve();
      };
      img.onerror = () => {
        this.loadingPromises.delete(src);
        reject(new Error(`Failed to load image: ${src}`));
      };
      img.src = src;
    });
    
    this.loadingPromises.set(src, promise);
    return promise;
  }
  
  preloadImages(sources: string[], batchSize: number = 3): Promise<void> {
    return new Promise((resolve) => {
      const batches: string[][] = [];
      for (let i = 0; i < sources.length; i += batchSize) {
        batches.push(sources.slice(i, i + batchSize));
      }
      
      const processBatch = async (batchIndex: number) => {
        if (batchIndex >= batches.length) {
          resolve();
          return;
        }
        
        const batch = batches[batchIndex];
        try {
          await Promise.allSettled(
            batch.map(src => this.preloadImage(src))
          );
        } catch (error) {
          console.warn('Batch preload error:', error);
        }
        
        // Small delay between batches to not overwhelm the network
        setTimeout(() => processBatch(batchIndex + 1), 100);
      };
      
      processBatch(0);
    });
  }
  
  isLoaded(src: string): boolean {
    return this.loadedImages.has(src);
  }
  
  clearCache(): void {
    this.loadedImages.clear();
    this.loadingPromises.clear();
  }
}
