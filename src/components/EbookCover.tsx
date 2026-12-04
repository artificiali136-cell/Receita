import { useState } from 'react';
import { HankoSeal } from './HankoSeal';

interface EbookCoverProps {
  className?: string;
  size?: 'hero' | 'offer';
}

const EBOOK_COVER_URL = 'https://basepic.com/WW32UMGL';

export function EbookCover({ className = '', size = 'hero' }: EbookCoverProps) {
  const [hasError, setHasError] = useState(false);

  const dimensionClasses =
    size === 'hero'
      ? 'w-full max-w-[360px] sm:max-w-[390px] aspect-[3/4]'
      : 'w-full max-w-[270px] sm:max-w-[300px] aspect-[3/4]';

  return (
    <div className={`relative mx-auto ${dimensionClasses} ${className}`}>
      {/* Subtle book spine & soft ambient shadow */}
      <div
        className="absolute -inset-3 rounded-xl bg-[#DED4C6]/45 blur-xl -z-10"
        aria-hidden="true"
      />

      <div className="relative h-full w-full overflow-hidden rounded-lg border border-[#DED4C6] bg-[#F2EAE0] shadow-[0_22px_48px_-14px_rgba(31,28,25,0.22)]">
        {!hasError ? (
          <img
            src={EBOOK_COVER_URL}
            alt="60 Easy Japanese & Asian Recipes ebook cover by Reina Fujimoto"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF6F0] p-6 sm:p-7 text-[#1F1C19]">
            <div className="flex items-start justify-between border-b border-[#DED4C6] pb-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-[#7A7067] uppercase">
                  Digital PDF Edition
                </p>
                <p className="mt-1 text-xs font-medium text-[#B83B2E]">
                  Reina Fujimoto
                </p>
              </div>
              <HankoSeal className="h-9 w-9 shrink-0" />
            </div>

            <div className="my-4 flex-1 overflow-hidden rounded border border-[#DED4C6]">
              <img
                src="/src/assets/images/ramen_bowl_artisan_1796402736194.jpg"
                alt="Homemade Japanese shoyu ramen"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="border-t border-[#DED4C6] pt-4">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-[1.08] tracking-tight text-[#1F1C19]">
                60 Easy Japanese &amp; Asian Recipes
              </h3>
              <p className="mt-1.5 text-xs text-[#5C534B]">
                Everyday home cooking with step-by-step instructions
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
