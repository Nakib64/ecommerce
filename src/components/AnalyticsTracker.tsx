"use client";

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackVisit } from '@/lib/api';

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const startTimeRef = useRef<number>(Date.now());
  const sessionIdRef = useRef<string | null>(null);

  useEffect(() => {
    // 1. Initialize or Retrieve Session ID
    let sid = sessionStorage.getItem('hypefly_session_id');
    if (!sid) {
      sid = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2);
      sessionStorage.setItem('hypefly_session_id', sid);
    }
    sessionIdRef.current = sid;

    // 2. Track initial page view
    const handleTrack = async () => {
      try {
        await trackVisit({
          sessionId: sessionIdRef.current!,
          pageUrl: window.location.href,
          duration: 0 // Initial hit
        });
      } catch (err) {
        // Silently fail analytics
      }
    };

    handleTrack();

    // 3. Track duration on leave (approximate via beforeunload)
    const handleUnload = () => {
      const duration = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const data = JSON.stringify({
        sessionId: sessionIdRef.current,
        pageUrl: window.location.href,
        duration: duration
      });
      navigator.sendBeacon(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'}/analytics/track`, data);
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [pathname]); // Re-run on route change

  return null;
}
