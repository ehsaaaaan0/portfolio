import type { FeaturedProject } from '../data/portfolioData';

export function ProjectPreviewGraphic({ type }: { type: FeaturedProject['previewType'] }) {
  switch (type) {
    case 'microservices':
      return (
        <svg viewBox="0 0 420 185" width="100%" height="185" role="img" aria-label="Microservices gRPC and Kafka architecture schematic">
          <rect x="8" y="10" width="404" height="165" rx="12" fill="#0B0101" stroke="#874000" strokeOpacity="0.45" />
          <path d="M98 92 H152 M224 92 H276 M298 62 V122" fill="none" stroke="#F4442E" strokeWidth="1.6" className="signal-flow" />
          <rect x="20" y="66" width="80" height="52" rx="8" fill="#2B0504" stroke="#F4442E" />
          <text x="60" y="88" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">JWT</text>
          <text x="60" y="104" textAnchor="middle" fill="#BC5F04" fontSize="8.5" fontFamily="JetBrains Mono, monospace">API Gateway</text>

          <rect x="150" y="42" width="82" height="40" rx="8" fill="#180303" stroke="#BC5F04" />
          <text x="191" y="66" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">gRPC Core</text>

          <rect x="150" y="102" width="82" height="40" rx="8" fill="#180303" stroke="#F4442E" />
          <text x="191" y="126" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">Kafka Bus</text>

          <rect x="276" y="34" width="120" height="48" rx="8" fill="#2B0504" stroke="#874000" />
          <text x="336" y="55" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">PostgreSQL</text>
          <text x="336" y="70" textAnchor="middle" fill="#D4C0B6" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ACID / JPA</text>

          <rect x="276" y="102" width="120" height="48" rx="8" fill="#2B0504" stroke="#BC5F04" />
          <text x="336" y="123" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">AWS Cloud</text>
          <text x="336" y="138" textAnchor="middle" fill="#F4442E" fontSize="8.5" fontFamily="JetBrains Mono, monospace">CloudFormation</text>
        </svg>
      );

    case 'aroom':
      return (
        <svg viewBox="0 0 420 185" width="100%" height="185" role="img" aria-label="ARoom 3D AR plane tracking preview">
          <rect x="8" y="10" width="404" height="165" rx="12" fill="#0B0101" stroke="#874000" strokeOpacity="0.45" />
          {/* Perspective grid */}
          <path
            d="M40 148 L125 104 H295 L380 148 M75 130 H345 M102 117 H318 M210 104 V148"
            stroke="#874000"
            strokeOpacity="0.55"
            strokeWidth="1"
            fill="none"
          />
          {/* 3D isometric chair/cube wireframe */}
          <polygon points="210,44 256,66 210,88 164,66" fill="#2B0504" fillOpacity="0.7" stroke="#F4442E" strokeWidth="1.6" />
          <polygon points="164,66 210,88 210,126 164,104" fill="#1B0303" fillOpacity="0.85" stroke="#BC5F04" strokeWidth="1.4" />
          <polygon points="256,66 210,88 210,126 256,104" fill="#2B0504" fillOpacity="0.85" stroke="#F4442E" strokeWidth="1.4" />
          {/* Reticle corners */}
          <path d="M134 40 H148 M134 40 V54 M286 40 H272 M286 40 V54 M134 142 H148 M134 142 V128 M286 142 H272 M286 142 V128" stroke="#F4442E" strokeWidth="1.8" />
          <text x="26" y="34" fill="#BC5F04" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ARCORE // PLANE LOCKED</text>
          <text x="26" y="162" fill="#D4C0B6" fontSize="9" fontFamily="JetBrains Mono, monospace">Compose StateFlow · Hilt DI · Sceneform</text>
        </svg>
      );

    case 'ecommerce':
      return (
        <svg viewBox="0 0 420 185" width="100%" height="185" role="img" aria-label="Offline-first Room cache and REST vendor sync preview">
          <rect x="8" y="10" width="404" height="165" rx="12" fill="#0B0101" stroke="#874000" strokeOpacity="0.45" />
          <rect x="26" y="32" width="142" height="122" rx="10" fill="#1E0403" stroke="#BC5F04" />
          <text x="40" y="54" fill="#F4442E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">LOCAL ROOM DB</text>
          <rect x="40" y="66" width="114" height="22" rx="5" fill="#0B0101" stroke="#874000" />
          <text x="50" y="81" fill="#F8EFEA" fontSize="9" fontFamily="JetBrains Mono, monospace">CartCache [3 items]</text>
          <rect x="40" y="96" width="114" height="22" rx="5" fill="#0B0101" stroke="#874000" />
          <text x="50" y="111" fill="#F8EFEA" fontSize="9" fontFamily="JetBrains Mono, monospace">CatalogSnapshot</text>
          <rect x="40" y="126" width="114" height="18" rx="4" fill="#2B0504" />
          <text x="50" y="139" fill="#BC5F04" fontSize="8.5" fontFamily="JetBrains Mono, monospace">OFFLINE READY</text>

          <path d="M174 74 H244 M244 114 H174" stroke="#F4442E" strokeWidth="1.8" className="signal-flow" />
          <text x="209" y="65" textAnchor="middle" fill="#D4C0B6" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Retrofit</text>
          <text x="209" y="131" textAnchor="middle" fill="#BC5F04" fontSize="8.5" fontFamily="JetBrains Mono, monospace">REST Sync</text>

          <rect x="250" y="32" width="144" height="122" rx="10" fill="#2B0504" stroke="#F4442E" />
          <text x="264" y="54" fill="#F8EFEA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">VENDOR DASHBOARD</text>
          <rect x="264" y="68" width="116" height="32" rx="6" fill="#0B0101" stroke="#874000" />
          <text x="274" y="88" fill="#F4442E" fontSize="10" fontFamily="JetBrains Mono, monospace">LIVE STOCK SYNC</text>
          <rect x="264" y="108" width="116" height="32" rx="6" fill="#0B0101" stroke="#BC5F04" />
          <text x="274" y="128" fill="#D4C0B6" fontSize="9" fontFamily="JetBrains Mono, monospace">MVVM Repository</text>
        </svg>
      );

    case 'fitme':
      return (
        <svg viewBox="0 0 420 185" width="100%" height="185" role="img" aria-label="FitMe ML Kit pose keypoint tracking preview">
          <rect x="8" y="10" width="404" height="165" rx="12" fill="#0B0101" stroke="#874000" strokeOpacity="0.45" />
          {/* Skeleton lines */}
          <g stroke="#BC5F04" strokeWidth="2.2" strokeLinecap="round">
            <line x1="120" y1="52" x2="120" y2="96" />
            <line x1="90" y1="68" x2="152" y2="68" />
            <line x1="90" y1="68" x2="72" y2="98" />
            <line x1="152" y1="68" x2="170" y2="98" />
            <line x1="120" y1="96" x2="96" y2="144" />
            <line x1="120" y1="96" x2="144" y2="144" />
          </g>
          {/* Pose joints */}
          {[
            [120, 42],
            [90, 68],
            [152, 68],
            [72, 98],
            [170, 98],
            [120, 96],
            [96, 144],
            [144, 144],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5" fill="#F4442E" stroke="#F8EFEA" strokeWidth="1.2" />
          ))}
          <rect x="216" y="34" width="176" height="118" rx="10" fill="#2B0504" stroke="#874000" />
          <text x="232" y="58" fill="#F4442E" fontSize="10" fontFamily="JetBrains Mono, monospace">ML KIT POSE ENGINE</text>
          <text x="232" y="84" fill="#F8EFEA" fontSize="12" fontFamily="JetBrains Mono, monospace">ALIGNMENT: 96%</text>
          <text x="232" y="106" fill="#BC5F04" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ON-DEVICE INFERENCE</text>
          <text x="232" y="130" fill="#D4C0B6" fontSize="9" fontFamily="JetBrains Mono, monospace">Firebase Session Log</text>
        </svg>
      );

    case 'gitcontext':
      return (
        <svg viewBox="0 0 420 185" width="100%" height="185" role="img" aria-label="GitContext vector embeddings and line-level citation preview">
          <rect x="8" y="10" width="404" height="165" rx="12" fill="#0B0101" stroke="#874000" strokeOpacity="0.45" />
          <path d="M84 62 L148 112 L106 138 M148 112 L198 56" stroke="#BC5F04" strokeWidth="1.4" className="signal-flow" fill="none" />
          {[
            [84, 62],
            [148, 112],
            [106, 138],
            [198, 56],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="7" fill="#2B0504" stroke="#F4442E" strokeWidth="1.8" />
          ))}
          <rect x="218" y="28" width="176" height="130" rx="8" fill="#1C0303" stroke="#F4442E" />
          <text x="232" y="50" fill="#F4442E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CITATION MATCH 0.94</text>
          <text x="232" y="74" fill="#F8EFEA" fontSize="9" fontFamily="JetBrains Mono, monospace">src/indexer/vector.ts</text>
          <rect x="232" y="86" width="148" height="22" rx="4" fill="#2B0504" />
          <text x="240" y="101" fill="#BC5F04" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Lines 42 — 89 cited</text>
          <text x="232" y="136" fill="#D4C0B6" fontSize="8.5" fontFamily="JetBrains Mono, monospace">High-Dim Repo Embeddings</text>
        </svg>
      );

    case 'binview':
      return (
        <svg viewBox="0 0 420 185" width="100%" height="185" role="img" aria-label="BinView raw hexadecimal binary inspector preview">
          <rect x="8" y="10" width="404" height="165" rx="12" fill="#0B0101" stroke="#874000" strokeOpacity="0.45" />
          <rect x="24" y="28" width="234" height="128" rx="8" fill="#140202" stroke="#874000" />
          <text x="38" y="48" fill="#F4442E" fontSize="9.5" fontFamily="JetBrains Mono, monospace">OFFSET   00 01 02 03 04 05</text>
          <text x="38" y="72" fill="#F8EFEA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0x0000   50 4B 03 04 14 00</text>
          <text x="38" y="94" fill="#D4C0B6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0x0010   08 00 6D 65 74 61</text>
          <text x="38" y="116" fill="#BC5F04" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0x0020   64 65 78 2E 62 69</text>
          <text x="38" y="138" fill="#D4C0B6" fontSize="9.5" fontFamily="JetBrains Mono, monospace">0x0030   6E 00 4A 41 56 41</text>

          <path d="M264 92 H302" stroke="#F4442E" strokeWidth="1.8" className="signal-flow" />
          <rect x="304" y="44" width="90" height="96" rx="8" fill="#2B0504" stroke="#BC5F04" />
          <text x="349" y="78" textAnchor="middle" fill="#F8EFEA" fontSize="10" fontFamily="JetBrains Mono, monospace">EXPORT</text>
          <text x="349" y="98" textAnchor="middle" fill="#F4442E" fontSize="12" fontFamily="JetBrains Mono, monospace">.PDF</text>
          <text x="349" y="118" textAnchor="middle" fill="#D4C0B6" fontSize="8" fontFamily="JetBrains Mono, monospace">Human-Readable</text>
        </svg>
      );
  }
}
