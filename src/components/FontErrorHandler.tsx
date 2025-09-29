/**
 * Font Error Handler Component
 * Monitors font loading and provides fallback when Google Fonts fail
 */

'use client';

import { useEffect, useState } from 'react';

export default function FontErrorHandler() {
  const [fontStatus, setFontStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  useEffect(() => {
    const checkFontLoading = () => {
      try {
        // Check if Inter font is loaded
        const testElement = document.createElement('span');
        testElement.style.fontFamily = 'Inter, sans-serif';
        testElement.style.fontSize = '20px';
        testElement.innerHTML = 'mmmmmmmmmmlli';
        testElement.style.position = 'absolute';
        testElement.style.left = '-9999px';
        document.body.appendChild(testElement);

        const interWidth = testElement.offsetWidth;
        testElement.style.fontFamily = 'sans-serif';
        const sansWidth = testElement.offsetWidth;

        document.body.removeChild(testElement);

        // If widths are different, Inter is loaded
        if (interWidth !== sansWidth) {
          setFontStatus('loaded');
          document.documentElement.classList.add('fonts-loaded');
        } else {
          // Inter not loaded, apply fallback
          setFontStatus('fallback');
          applyFallback();
        }
      } catch (error) {
        console.error('Font detection failed:', error);
        setFontStatus('fallback');
        applyFallback();
      }
    };

    // Wait for fonts to load
    const timer = setTimeout(checkFontLoading, 1000);
    
    // Also listen for font loading events
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        clearTimeout(timer);
        checkFontLoading();
      });
    }

    return () => clearTimeout(timer);
  }, []);

  const applyFallback = () => {
    // Apply system font fallback
    const style = document.createElement('style');
    style.textContent = `
      body, .font-sans {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
      }
    `;
    document.head.appendChild(style);
    
    document.documentElement.classList.add('fonts-fallback');
    console.warn('Google Fonts (Inter) not available - using system font fallback');
  };

  // This component doesn't render anything visible
  return null;
}