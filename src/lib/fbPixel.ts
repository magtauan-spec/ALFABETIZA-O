/**
 * Facebook Pixel Tracking Utility
 */

declare global {
  interface Window {
    fbq: any;
  }
}

export const FB_PIXEL_ID = '956246347051371';

/**
 * Tracks a standard Facebook event
 */
export const trackEvent = (eventName: string, options = {}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, options);
    console.debug(`[FB Pixel] Tracked: ${eventName}`, options);
  }
};

/**
 * Tracks a custom Facebook event
 */
export const trackCustomEvent = (eventName: string, options = {}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventName, options);
    console.debug(`[FB Pixel] Tracked Custom: ${eventName}`, options);
  }
};

/**
 * Common events for this application
 */
export const fbPixelEvents = {
  pageView: () => trackEvent('PageView'),
  initiateCheckout: (value?: number, currency = 'BRL') => 
    trackEvent('InitiateCheckout', { 
      value, 
      currency,
      content_name: 'Venda Tudo',
      content_category: 'Alfabetização'
    }),
  lead: (contentName?: string) => 
    trackEvent('Lead', { content_name: contentName }),
  purchase: (value: number, currency = 'BRL') => 
    trackEvent('Purchase', { value, currency }),
};
