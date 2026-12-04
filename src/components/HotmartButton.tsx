import { useEffect, useState } from 'react';

declare global {
  interface Window {
    checkoutElements?: {
      init: (
        mode: string,
        options: { off: string }
      ) => {
        attach: (selector: string) => void;
      };
    };
  }
}

export function HotmartCheckoutButton() {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.hotmart.com/lib/hotmart-checkout-elements.js"]'
    );

    if (existingScript) {
      if (window.checkoutElements) {
        const elements = window.checkoutElements.init('overlayCheckout', {
          off: '7j5uq8b6',
        });
        elements.attach('#payment_button');
      }
      return;
    }

    const imported = document.createElement('script');
    imported.src = 'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';
    imported.onload = function () {
      if (window.checkoutElements) {
        const elements = window.checkoutElements.init('overlayCheckout', {
          off: '7j5uq8b6',
        });
        elements.attach('#payment_button');
      }
    };
    document.head.appendChild(imported);
  }, []);

  return (
    <button
      type="button"
      style={{
        background: 'linear-gradient(limegreen, green)',
        border: 'none',
        borderRadius: '4px',
        padding: '15px 25px',
        color: '#FFF',
        cursor: 'pointer',
        fontSize: '18px',
        fontWeight: 600,
      }}
      id="payment_button"
      aria-label="Buy 60 Easy Japanese & Asian Recipes for $9 USD via Hotmart"
      className="inline-flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1C19]"
    >
      {!imgFailed ? (
        <img
          src="https://static.hotmart.com/img/btn-buy-green.png"
          alt="Buy Now - Hotmart Checkout"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span>Buy Now — $9 USD</span>
      )}
    </button>
  );
}

export function HotmartSecondaryButton() {
  const [imgFailed, setImgFailed] = useState(false);

  const handleOfferClick = () => {
    const primaryButton = document.getElementById('payment_button');
    if (primaryButton) {
      primaryButton.click();
    }
  };

  return (
    <button
      type="button"
      onClick={handleOfferClick}
      style={{
        background: 'linear-gradient(limegreen, green)',
        border: 'none',
        borderRadius: '4px',
        padding: '15px 25px',
        color: '#FFF',
        cursor: 'pointer',
        fontSize: '18px',
        fontWeight: 600,
      }}
      aria-label="Get instant access to 60 Easy Japanese & Asian Recipes for $9 USD"
      className="inline-flex items-center justify-center transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
    >
      {!imgFailed ? (
        <img
          src="https://static.hotmart.com/img/btn-buy-green.png"
          alt="Buy Now - Hotmart Checkout"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span>Buy Now — $9 USD</span>
      )}
    </button>
  );
}
