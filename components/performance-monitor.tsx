
"use client";

import { useEffect } from 'react';
import { reportWebVitals } from '@/lib/performance';

export default function PerformanceMonitor() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') {
      reportWebVitals();
    }
  }, []);

  return null; // This component doesn't render anything
}
