
import { useEffect, useState, useCallback } from 'react';

// Hook for managing performance optimizations
export const usePerformance = () => {
  const [isSlowConnection, setIsSlowConnection] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [supportsWebP, setSupportsWebP] = useState(true);

  useEffect(() => {
    // Check connection quality
    const connection = (navigator as any).connection;
    if (connection) {
      const slowTypes = ['slow-2g', '2g'];
      setIsSlowConnection(slowTypes.includes(connection.effectiveType));
      
      connection.addEventListener('change', () => {
        setIsSlowConnection(slowTypes.includes(connection.effectiveType));
      });
    }

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', (e) => {
      setPrefersReducedMotion(e.matches);
    });

    // Check WebP support
    const checkWebPSupport = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dataURL = canvas.toDataURL('image/webp');
        setSupportsWebP(dataURL.indexOf('data:image/webp') === 0);
      }
    };
    
    checkWebPSupport();
  }, []);

  const getOptimizedImageSettings = useCallback(() => {
    return {
      quality: isSlowConnection ? 60 : 85,
      loading: 'lazy' as const,
      format: supportsWebP ? 'webp' : 'jpg',
    };
  }, [isSlowConnection, supportsWebP]);

  const getAnimationSettings = useCallback(() => {
    return {
      reduceMotion: prefersReducedMotion,
      duration: prefersReducedMotion ? 0 : isSlowConnection ? 200 : 300,
    };
  }, [prefersReducedMotion, isSlowConnection]);

  return {
    isSlowConnection,
    prefersReducedMotion,
    supportsWebP,
    getOptimizedImageSettings,
    getAnimationSettings,
  };
};

// Hook for intersection observer with performance optimizations
export const useIntersectionObserver = (
  callback: (entry: IntersectionObserverEntry) => void,
  options?: IntersectionObserverInit
) => {
  const [elementRef, setElementRef] = useState<Element | null>(null);

  useEffect(() => {
    if (!elementRef) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(callback);
      },
      {
        threshold: 0.1,
        rootMargin: '50px 0px',
        ...options,
      }
    );

    observer.observe(elementRef);

    return () => {
      observer.disconnect();
    };
  }, [elementRef, callback, options]);

  return setElementRef;
};

// Hook for managing image preloading with priority
export const useImagePreloader = () => {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());

  const preloadImage = useCallback((src: string, priority: 'high' | 'low' = 'low') => {
    if (loadedImages.has(src) || loadingImages.has(src)) {
      return Promise.resolve();
    }

    setLoadingImages(prev => new Set(prev).add(src));

    return new Promise<void>((resolve, reject) => {
      const img = new Image();
      
      img.onload = () => {
        setLoadedImages(prev => new Set(prev).add(src));
        setLoadingImages(prev => {
          const newSet = new Set(prev);
          newSet.delete(src);
          return newSet;
        });
        resolve();
      };

      img.onerror = () => {
        setLoadingImages(prev => {
          const newSet = new Set(prev);
          newSet.delete(src);
          return newSet;
        });
        reject(new Error(`Failed to load image: ${src}`));
      };

      // Add priority hint for modern browsers
      if ('fetchPriority' in img) {
        (img as any).fetchPriority = priority;
      }

      img.src = src;
    });
  }, [loadedImages, loadingImages]);

  const preloadImages = useCallback(async (
    sources: string[], 
    options?: { 
      batchSize?: number; 
      priority?: 'high' | 'low';
      delay?: number;
    }
  ) => {
    const { batchSize = 3, priority = 'low', delay = 100 } = options || {};
    
    for (let i = 0; i < sources.length; i += batchSize) {
      const batch = sources.slice(i, i + batchSize);
      
      try {
        await Promise.allSettled(
          batch.map(src => preloadImage(src, priority))
        );
        
        // Small delay between batches to avoid overwhelming the network
        if (i + batchSize < sources.length && delay > 0) {
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      } catch (error) {
        console.warn('Batch preload error:', error);
      }
    }
  }, [preloadImage]);

  const isImageLoaded = useCallback((src: string) => {
    return loadedImages.has(src);
  }, [loadedImages]);

  const isImageLoading = useCallback((src: string) => {
    return loadingImages.has(src);
  }, [loadingImages]);

  return {
    preloadImage,
    preloadImages,
    isImageLoaded,
    isImageLoading,
    loadedImages: Array.from(loadedImages),
    loadingImages: Array.from(loadingImages),
  };
};
