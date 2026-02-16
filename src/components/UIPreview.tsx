'use client';

interface ProductCardProps {
  locale: 'en-US' | 'ar-SA' | 'de-DE';
  variant: 'broken' | 'fixed';
}

const LOCALE_META = {
  'en-US': { flag: '🇺🇸', label: 'English (US)', dir: 'ltr' as const },
  'ar-SA': { flag: '🇸🇦', label: 'Arabic (Saudi)', dir: 'rtl' as const },
  'de-DE': { flag: '🇩🇪', label: 'German (Germany)', dir: 'ltr' as const },
};

const CONTENT = {
  'en-US': {
    title: 'Wireless Headphones',
    description: 'Premium noise-cancelling audio with 30-hour battery life.',
    button: 'Add to Cart',
    brokenPrice: '$1234.5',
    fixedPrice: '$1,234.50',
  },
  'ar-SA': {
    title: 'سماعات لاسلكية',
    description: 'صوت متميز مع إلغاء الضوضاء وبطارية تدوم 30 ساعة.',
    button: 'أضف إلى السلة',
    brokenPrice: '$1234.5',
    fixedPrice: new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR' }).format(1234.5),
  },
  'de-DE': {
    title: 'Kabellose Kopfhörer',
    description: 'Premium Geräuschunterdrückung mit 30 Stunden Akkulaufzeit.',
    button: 'In den Warenkorb',
    brokenPrice: '$1234.5',
    fixedPrice: new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(1234.5),
  },
};

function ProductCard({ locale, variant }: ProductCardProps) {
  const meta = LOCALE_META[locale];
  const content = CONTENT[locale];
  const isBroken = variant === 'broken';
  const isRTL = meta.dir === 'rtl';
  const borderColor = isBroken ? '#ef4444' : '#10b981';

  return (
    <div
      dir={isBroken ? 'ltr' : meta.dir}
      style={{
        width: isBroken ? '260px' : '100%',
        maxWidth: '260px',
        border: `1.5px solid ${borderColor}`,
        borderRadius: '10px',
        padding: '12px',
        marginLeft: isBroken ? '12px' : undefined,
        marginInlineStart: isBroken ? undefined : '0',
        backgroundColor: '#18181b',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      {/* Image placeholder */}
      <div style={{
        width: '100%', height: '110px', backgroundColor: '#27272a',
        borderRadius: '6px', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', marginBottom: '10px',
        border: isBroken ? '2px dashed #f97316' : '1px solid #3f3f46',
      }}>
        <span style={{ fontSize: '26px' }}>{isBroken ? '🖼️' : '🎧'}</span>
        {isBroken ? (
          <span style={{ color: '#f97316', fontSize: '9px', fontFamily: 'monospace', marginTop: '3px' }}>
            alt="" ← missing!
          </span>
        ) : (
          <span style={{ color: '#10b981', fontSize: '9px', fontFamily: 'monospace', marginTop: '3px' }}>
            alt="Wireless Headphones" ✓
          </span>
        )}
      </div>

      {/* Title */}
      <div style={{ position: 'relative', marginBottom: '5px' }}>
        <h3 style={{
          textAlign: isBroken ? 'left' : 'start',
          fontSize: '13px', fontWeight: 'bold', color: '#ffffff', margin: 0,
        }}>
          {content.title}
        </h3>
        {isBroken && (
          <span style={{
            position: 'absolute', top: 0,
            right: isRTL ? undefined : 0,
            left: isRTL ? 0 : undefined,
            fontSize: '8px', color: '#f97316', fontFamily: 'monospace',
            backgroundColor: '#431407', padding: '1px 3px', borderRadius: '3px',
          }}>
            textAlign:left ✗
          </span>
        )}
      </div>

      {/* Description */}
      <p style={{
        textAlign: isBroken ? 'left' : 'start',
        fontSize: '10px', color: '#9ca3af', margin: '0 0 10px 0', lineHeight: 1.4,
      }}>
        {content.description}
      </p>

      {/* Price + Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <span style={{ fontSize: '15px', fontWeight: 'bold', color: isBroken ? '#ffffff' : '#10b981' }}>
            {isBroken ? content.brokenPrice : content.fixedPrice}
          </span>
          {isBroken && (
            <span style={{ display: 'block', fontSize: '8px', color: '#f97316', fontFamily: 'monospace' }}>
              no i18n ✗
            </span>
          )}
        </div>
        <div>
          <button style={{
            backgroundColor: isBroken ? '#3b82f6' : '#10b981',
            color: 'white', padding: '5px 10px', border: 'none',
            borderRadius: '5px', cursor: 'pointer',
            width: isBroken ? '90px' : 'auto',
            minWidth: isBroken ? undefined : '70px',
            fontSize: '10px', fontFamily: 'system-ui, sans-serif',
          }}>
            {content.button}
          </button>
          {isBroken && (
            <span style={{ display: 'block', textAlign: 'right', fontSize: '8px', color: '#f97316', fontFamily: 'monospace' }}>
              width:90px ✗
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function LocaleSection({ locale, isLight }: { locale: 'en-US' | 'ar-SA' | 'de-DE'; isLight?: boolean }) {
  const meta = LOCALE_META[locale];

  return (
    <div className={`rounded-xl border overflow-hidden ${isLight ? 'border-slate-200 bg-white' : 'border-zinc-800 bg-zinc-900/50'}`}>
      {/* Locale header */}
      <div className={`flex items-center gap-2 px-4 py-3 border-b ${isLight ? 'border-slate-200 bg-slate-50' : 'border-zinc-800 bg-zinc-900/80'}`}>
        <span className="text-lg">{meta.flag}</span>
        <span className={`font-semibold text-sm ${isLight ? 'text-zinc-800' : 'text-white'}`}>{meta.label}</span>
        <span className={`text-xs font-mono px-2 py-0.5 rounded ml-1 ${isLight ? 'text-slate-500 bg-slate-200' : 'text-zinc-500 bg-zinc-800'}`}>{locale}</span>
        {meta.dir === 'rtl' && (
          <span className="text-xs font-mono text-amber-400 bg-amber-950/50 border border-amber-800/40 px-2 py-0.5 rounded">
            RTL ↩
          </span>
        )}
      </div>

      {/* Broken | Fixed side by side */}
      <div className={`grid grid-cols-2 divide-x ${isLight ? 'divide-slate-200' : 'divide-zinc-800'}`}>
        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-xs font-semibold text-red-400 uppercase tracking-wider font-mono">Broken</span>
          </div>
          <div className="flex justify-center">
            <ProductCard locale={locale} variant="broken" />
          </div>
        </div>
        <div className="p-4 flex flex-col gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider font-mono">Fixed</span>
          </div>
          <div className="flex justify-center">
            <ProductCard locale={locale} variant="fixed" />
          </div>
        </div>
      </div>

      {/* Per-locale key fix */}
      <div className={`px-4 py-2.5 border-t text-xs font-mono ${isLight ? 'border-slate-200 bg-slate-50 text-slate-500' : 'border-zinc-800 bg-zinc-950/40 text-zinc-400'}`}>
        {locale === 'en-US' && (
          <>
            <span className="text-zinc-500">Key fix: </span>
            Price <span className="text-red-400">$1234.5</span> → <span className="text-emerald-400">$1,234.50</span>
            {' '}via <span className="text-amber-300">Intl.NumberFormat</span> · Fixed-width button → <span className="text-emerald-400">auto</span>
          </>
        )}
        {locale === 'ar-SA' && (
          <>
            <span className="text-zinc-500">Key fix: </span>
            <span className="text-red-400">dir="ltr"</span> → <span className="text-emerald-400">dir="rtl"</span>
            {' '}· <span className="text-red-400">textAlign:left</span> → <span className="text-emerald-400">textAlign:start</span>
            {' '}· Price in <span className="text-emerald-400">SAR</span>
          </>
        )}
        {locale === 'de-DE' && (
          <>
            <span className="text-zinc-500">Key fix: </span>
            Price <span className="text-red-400">$1234.5</span> → <span className="text-emerald-400">1.234,50 €</span>
            {' '}· Comma decimal · Euro symbol · <span className="text-amber-300">Intl.NumberFormat(&apos;de-DE&apos;)</span>
          </>
        )}
      </div>
    </div>
  );
}

export default function UIPreview({ isLight }: { isLight?: boolean }) {
  return (
    <div className={`w-full border rounded-xl overflow-hidden ${isLight ? 'border-slate-200 bg-white' : 'border-zinc-800 bg-zinc-900/40'}`}>
      {/* Header */}
      <div className={`px-6 py-4 border-b ${isLight ? 'border-slate-200 bg-slate-50' : 'border-zinc-800 bg-zinc-900/60'}`}>
        <h2 className={`font-semibold text-sm flex items-center gap-2 ${isLight ? 'text-zinc-800' : 'text-white'}`}>
          <span>🌍</span> Frontend UI Preview
          <span className="text-xs font-normal text-zinc-500 font-mono">— ProductCard.tsx</span>
        </h2>
        <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-400' : 'text-zinc-500'}`}>
          Same component across 3 locales — broken vs fixed side by side
        </p>
      </div>

      {/* Three locale sections */}
      <div className="p-4 sm:p-6 flex flex-col gap-5">
        <LocaleSection locale="en-US" isLight={isLight} />
        <LocaleSection locale="ar-SA" isLight={isLight} />
        <LocaleSection locale="de-DE" isLight={isLight} />
      </div>

      {/* Talk track */}
      <div className={`mx-6 mb-6 p-3 rounded-lg text-xs font-mono leading-relaxed border ${isLight ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-zinc-950/60 border-zinc-700 text-zinc-400'}`}>
        💡 <strong className={isLight ? 'text-zinc-700' : 'text-zinc-200'}>Talk track:</strong>{' '}
        &quot;The broken card looks fine in English — but in Arabic the layout is LTR when it should be RTL, the price shows dollars with no formatting, and the button clips the text. The Fixer Agent produces one corrected component that works across all three locales automatically.&quot;
      </div>
    </div>
  );
}
