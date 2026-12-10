import { ImageResponse } from 'next/og';
import { fetchPublicMetadata } from '@/lib/supabase/queries';
import { formatPhoneDisplay, formatWhatsappNumber } from '@/lib/whatsapp';

export const alt = 'Promo Motor Honda Blitar Resmi - Harga OTR, Tunai & Kredit';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

function getSalesInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'HB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default async function OpenGraphImage() {
  const { salesProfile, promo } = await fetchPublicMetadata();
  const whatsappClean = formatWhatsappNumber(salesProfile.whatsappRaw);
  const phoneDisplay = whatsappClean ? formatPhoneDisplay(whatsappClean) : '';
  const initials = getSalesInitials(salesProfile.salesName);
  const highlights = promo.points.filter(Boolean).slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #171717 55%, #2b070a 100%)',
          color: '#ffffff',
          padding: '48px 56px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top Honda Red Accent Strip */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            background: 'linear-gradient(90deg, #dc2626 0%, #ef4444 65%, #f59e0b 100%)',
            display: 'flex',
          }}
        />

        {/* Subtle Red Decorative Circle */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -120,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(220,38,38,0.28) 0%, rgba(220,38,38,0) 70%)',
            display: 'flex',
          }}
        />

        {/* Header Row: Brand Monogram + Dealer Name + Official Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
                fontWeight: 900,
                color: '#ffffff',
                border: '2px solid rgba(255,255,255,0.2)',
              }}
            >
              H
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  display: 'flex',
                }}
              >
                {salesProfile.dealerName}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#d4d4d8',
                  display: 'flex',
                }}
              >
                Dealer Resmi Sepeda Motor Honda • Blitar &amp; Sekitarnya
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(220, 38, 38, 0.2)',
              border: '1.5px solid rgba(239, 68, 68, 0.55)',
              color: '#fecaca',
              borderRadius: 9999,
              padding: '10px 20px',
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.06em',
            }}
          >
            DEALER RESMI 3S
          </div>
        </div>

        {/* Center Hero Block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            marginTop: 12,
            marginBottom: 12,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div
              style={{
                background: '#dc2626',
                color: '#ffffff',
                fontSize: 16,
                fontWeight: 800,
                padding: '6px 16px',
                borderRadius: 8,
                letterSpacing: '0.05em',
                display: 'flex',
              }}
            >
              PROMO RESMI HONDA BLITAR
            </div>
            <div
              style={{
                color: '#fbbf24',
                fontSize: 16,
                fontWeight: 700,
                display: 'flex',
              }}
            >
              OTR Resmi Jawa Timur • Cash &amp; Kredit DP Ringan
            </div>
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              display: 'flex',
              maxWidth: 1020,
            }}
          >
            {promo.title}
          </div>

          {/* 3 Compact Benefit Chips */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {highlights.map((point, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 12,
                  padding: '10px 16px',
                  fontSize: 17,
                  fontWeight: 600,
                  color: '#f4f4f5',
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 9999,
                    background: '#ef4444',
                    display: 'flex',
                  }}
                />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom High-Contrast White Sales Card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#ffffff',
            color: '#0f172a',
            borderRadius: 22,
            padding: '20px 28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 9999,
                background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              {initials}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#dc2626', display: 'flex' }}>
                {salesProfile.salesRole.toUpperCase()} RESMI
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', display: 'flex' }}>
                {salesProfile.salesName}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#475569', display: 'flex' }}>
                BeAT • Scoopy • Vario • Stylo 160 • PCX 160
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: 6,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#16a34a',
                color: '#ffffff',
                padding: '10px 20px',
                borderRadius: 12,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              <span>WhatsApp: {phoneDisplay || 'Hubungi Sales'}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#64748b', display: 'flex' }}>
              {salesProfile.operationalHours}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
