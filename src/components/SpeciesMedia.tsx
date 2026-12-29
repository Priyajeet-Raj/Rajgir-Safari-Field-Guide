import React, {useState} from 'react';
import {Compass} from 'lucide-react';
import {useSafari} from '../context/SafariContext';
import {UI_COPY, t} from '../i18n/translations';

interface SpeciesMediaProps {
  src?: string;
  alt: string;
  title: string;
  scientificName?: string;
  illustrationKey?:
    | 'sambar'
    | 'blackbuck'
    | 'hog_deer'
    | 'barking_deer'
    | 'wild_boar'
    | 'nilgai'
    | 'scarlet_macaw'
    | 'black_swan'
    | 'aviary';
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

const FieldPlateSVG: React.FC<{
  kind: NonNullable<SpeciesMediaProps['illustrationKey']>;
}> = ({kind}) => {
  const stroke = '#173D32';
  const accent = '#C6A66B';
  const soft = '#819783';

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="400" height="300" fill="#ECE6D7" />
      <rect x="16" y="16" width="368" height="268" fill="none" stroke="#D1C7B2" strokeWidth="1" />
      <circle cx="200" cy="138" r="82" fill="#E3DAC6" />

      {/* Subtle botanical horizon */}
      <path d="M56 218 Q130 202 200 214 T344 212" fill="none" stroke={soft} strokeWidth="1.5" strokeOpacity="0.55" />

      {(kind === 'sambar' || kind === 'hog_deer' || kind === 'barking_deer') && (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M132 198 L142 152 Q152 128 190 130 L238 134 Q264 136 266 158 L268 198" fill="#173D32" fillOpacity="0.08" />
          <path d="M236 134 Q246 108 260 98 L274 96 Q280 100 278 106 L262 114" fill="#173D32" fillOpacity="0.08" />
          {kind === 'sambar' && (
            <>
              <path d="M255 98 L248 70 M248 70 L236 58 M248 70 L260 56" stroke={accent} strokeWidth="2.2" />
              <path d="M262 96 L268 72 M268 72 L282 62" stroke={accent} strokeWidth="2.2" />
            </>
          )}
          {kind === 'hog_deer' && (
            <path d="M256 98 L254 78 L248 68 M261 97 L268 79" stroke={accent} strokeWidth="2" />
          )}
          {kind === 'barking_deer' && (
            <path d="M257 98 L255 82 M263 97 L267 84" stroke={accent} strokeWidth="2" />
          )}
          <line x1="150" y1="196" x2="146" y2="216" />
          <line x1="168" y1="192" x2="170" y2="216" />
          <line x1="234" y1="194" x2="232" y2="216" />
          <line x1="252" y1="194" x2="256" y2="216" />
          <path d="M132 152 Q122 146 124 162" />
        </g>
      )}

      {kind === 'blackbuck' && (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M138 194 L148 148 Q162 128 198 132 L240 132 Q256 130 264 106 L278 100 L282 108 L266 118 L258 148 L262 198" fill="#102B25" fillOpacity="0.14" />
          {/* Iconic spiral horns */}
          <path d="M261 103 C252 88 242 78 232 62 C226 52 222 46 214 40" stroke={accent} strokeWidth="2.6" />
          <path d="M265 101 C258 84 252 72 246 56" stroke={accent} strokeWidth="1.9" strokeDasharray="3 3" />
          <line x1="156" y1="192" x2="152" y2="216" />
          <line x1="176" y1="188" x2="178" y2="216" />
          <line x1="238" y1="188" x2="236" y2="216" />
          <line x1="252" y1="192" x2="256" y2="216" />
        </g>
      )}

      {kind === 'nilgai' && (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M134 198 L142 152 Q160 120 202 114 L240 112 Q256 98 268 88 L286 92 L288 100 L268 106 L256 146 L260 198" fill="#173D32" fillOpacity="0.12" />
          <path d="M262 90 L258 74 M269 89 L272 74" stroke={accent} strokeWidth="2.2" />
          <line x1="152" y1="192" x2="150" y2="216" />
          <line x1="172" y1="188" x2="174" y2="216" />
          <line x1="232" y1="188" x2="230" y2="216" />
          <line x1="248" y1="192" x2="252" y2="216" />
        </g>
      )}

      {kind === 'wild_boar' && (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M126 172 Q132 132 184 128 Q232 126 254 148 L282 158 L282 172 L256 180 L250 198" fill="#102B25" fillOpacity="0.14" />
          <path d="M274 168 Q284 166 286 156" stroke={accent} strokeWidth="2.4" />
          <line x1="154" y1="182" x2="150" y2="214" />
          <line x1="176" y1="182" x2="178" y2="214" />
          <line x1="226" y1="182" x2="224" y2="214" />
          <line x1="244" y1="182" x2="248" y2="214" />
          <path d="M126 168 Q112 162 114 148" />
        </g>
      )}

      {(kind === 'scarlet_macaw' || kind === 'aviary') && (
        <g fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M124 176 L278 164" stroke={soft} strokeWidth="2" />
          <path d="M188 158 Q186 112 208 92 Q224 88 228 104 Q216 122 214 160 L192 228 L184 224 Z" fill="#C6A66B" fillOpacity="0.22" />
          <path d="M225 96 Q238 96 236 112" stroke={accent} strokeWidth="2.2" />
          <circle cx="215" cy="101" r="2.2" fill={stroke} />
          <path d="M204 128 Q226 138 222 174" stroke={stroke} strokeWidth="1.6" />
          {kind === 'aviary' && (
            <path d="M108 134 C146 62 254 62 292 134" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" />
          )}
        </g>
      )}

      {kind === 'black_swan' && (
        <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M132 184 Q158 148 202 154 Q226 156 238 140 Q246 118 232 98 Q226 84 240 80 Q254 78 258 92 Q264 114 252 142 Q268 156 258 186 Z" fill="#102B25" fillOpacity="0.16" />
          <path d="M255 86 L272 90 L256 96" stroke="#A64B3C" strokeWidth="2.4" fill="#A64B3C" fillOpacity="0.35" />
          <path d="M118 190 Q160 198 200 190 T286 190" stroke={soft} strokeWidth="1.6" />
          <path d="M138 202 Q180 208 220 202 T270 202" stroke={soft} strokeWidth="1.2" strokeOpacity="0.6" />
        </g>
      )}
    </svg>
  );
};

export const SpeciesMedia: React.FC<SpeciesMediaProps> = ({
  src,
  alt,
  title,
  scientificName,
  illustrationKey,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const {lang} = useSafari();

  if (src && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#102B25]/10 ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (illustrationKey) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE6D7] ${aspectClass} ${className}`}>
        <FieldPlateSVG kind={illustrationKey} />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-[#252B27]/70 tracking-wide">
          <span className="truncate font-medium">
            {lang === 'en' ? 'Field Plate Illustration' : 'प्रकृति चित्रण'}
          </span>
          {scientificName && <span className="italic truncate ml-2">{scientificName}</span>}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#173D32] to-[#102B25] flex flex-col items-center justify-center p-6 text-center text-[#F6F4EC] ${aspectClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <Compass className="w-7 h-7 text-[#C6A66B] mb-2" strokeWidth={1.5} />
      <p className="font-editorial text-lg leading-snug">{title}</p>
      <p className="text-xs text-[#E7DFCE]/80 mt-1">{t(UI_COPY.common.offlineReady, lang)}</p>
    </div>
  );
};
