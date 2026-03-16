const FP = "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif";

interface Props {
  num: number;
  title: string;
  subtitle: string;
  accent: string;
  category: string;
  description: string;
  sections: string[];
}

export function PresPlaceholderSlide({ num, title, subtitle, accent, category, description, sections }: Props) {
  return (
    <div style={{ width: '100%', height: '100%', background: '#fff', display: 'flex', fontFamily: FP }}>
      {/* Left panel */}
      <div style={{ width: 300, background: '#0d1117', display: 'flex', flexDirection: 'column', padding: '48px 32px', flexShrink: 0 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: '0.1em', marginBottom: 8 }}>{category?.toUpperCase()}</div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.4)', marginBottom: 32 }}>Slide {String(num).padStart(2, '0')}</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: '#fff', lineHeight: 1.3, marginBottom: 12 }}>{title}</div>
        <div style={{ fontSize: 14, fontWeight: 400, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{subtitle}</div>
        <div style={{ flex: 1 }} />
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20 }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em', marginBottom: 12 }}>SECTIONS</div>
          {sections.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: accent, flexShrink: 0 }} />
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', lineHeight: 1.4 }}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Center panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '60px 56px', background: '#f8fafc' }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'inline-block', background: `${accent}18`, border: `1px solid ${accent}44`, borderRadius: 6, padding: '4px 12px', fontSize: 11, fontWeight: 600, color: accent, marginBottom: 16 }}>{category}</div>
          <div style={{ fontSize: 42, fontWeight: 800, color: '#0f172a', lineHeight: 1.2, marginBottom: 12 }}>{title}</div>
          <div style={{ fontSize: 16, color: '#475569', lineHeight: 1.7, maxWidth: 640 }}>{description}</div>
        </div>
        <div style={{ flex: 1, background: 'rgba(255,255,255,0.7)', borderRadius: 12, border: '1px dashed #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', color: '#94a3b8' }}>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>콘텐츠 영역</div>
            <div style={{ fontSize: 11 }}>실제 내용이 여기에 배치됩니다</div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ width: 280, background: '#fff', borderLeft: '1px solid #e2e8f0', padding: '48px 28px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', marginBottom: 20 }}>INDEX</div>
        {sections.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'flex-start' }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: `${accent}18`, border: `1px solid ${accent}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: accent, flexShrink: 0, marginTop: 1 }}>{i+1}</div>
            <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.5 }}>{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
