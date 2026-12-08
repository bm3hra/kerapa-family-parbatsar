import React from 'react';
import { useArchive } from '../context/ArchiveContext';

interface PageHeaderProps {
  kickerEn: string;
  kickerHi: string;
  titleEn: string;
  titleHi: string;
  subtitleEn?: string;
  subtitleHi?: string;
  isDemo?: boolean;
  isVerified?: boolean;
  actions?: React.ReactNode;
}

export function PageHeader({
  kickerEn,
  kickerHi,
  titleEn,
  titleHi,
  subtitleEn,
  subtitleHi,
  isDemo,
  isVerified,
  actions,
}: PageHeaderProps) {
  const { t } = useArchive();

  return (
    <section className="relative border-b border-[#D6DFEE] bg-gradient-to-b from-[#EEF2FA] to-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#1D44B8] font-semibold mb-3">
              <span>{t(kickerEn, kickerHi)}</span>
              {isDemo && (
                <>
                  <span aria-hidden="true" className="text-[#B8921D]">·</span>
                  <span className="text-[#B8921D]">
                    {t('DEMO DATA · Editable Placeholder', 'नमूना डेटा · संपादन योग्य प्रारूप')}
                  </span>
                </>
              )}
              {isVerified && (
                <>
                  <span aria-hidden="true" className="text-[#B8921D]">·</span>
                  <span className="text-[#143B2E]">
                    {t('Verified Record', 'सत्यापित अभिलेख')}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold text-[#111827] tracking-tight leading-[1.08]">
              {t(titleEn, titleHi)}
            </h1>

            {(subtitleEn || subtitleHi) && (
              <p className="mt-4 text-base md:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
                {t(subtitleEn || subtitleHi || '', subtitleHi || subtitleEn || '')}
              </p>
            )}
          </div>

          {actions && (
            <div className="shrink-0 flex flex-wrap items-center gap-3 pt-1 md:pt-0">{actions}</div>
          )}
        </div>
      </div>
    </section>
  );
}
