export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f5f5f0',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '800px', width: '100%' }}>
        <svg
          viewBox="0 0 600 300"
          style={{ width: '100%', height: 'auto', marginBottom: '40px' }}
        >
          {/* Background elegant frame */}
          <rect x="10" y="10" width="580" height="280" fill="none" stroke="#2d2d2d" strokeWidth="2" opacity="0.3"/>
          <rect x="15" y="15" width="570" height="270" fill="none" stroke="#2d2d2d" strokeWidth="1" opacity="0.2"/>

          {/* Decorative corner elements */}
          <circle cx="30" cy="30" r="3" fill="#8B0000"/>
          <circle cx="570" cy="30" r="3" fill="#2d2d2d"/>
          <circle cx="30" cy="270" r="3" fill="#2d2d2d"/>
          <circle cx="570" cy="270" r="3" fill="#8B0000"/>

          {/* Rouge text */}
          <text
            x="300"
            y="140"
            textAnchor="middle"
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '72px',
              fontWeight: 'bold',
              fill: '#8B0000',
              letterSpacing: '3px'
            }}
          >
            Rouge
          </text>

          {/* Ampersand with decorative circle */}
          <circle cx="300" cy="160" r="25" fill="none" stroke="#2d2d2d" strokeWidth="2" opacity="0.3"/>
          <text
            x="300"
            y="175"
            textAnchor="middle"
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '28px',
              fontStyle: 'italic',
              fill: '#5d5d5d'
            }}
          >
            &
          </text>

          {/* Noire text */}
          <text
            x="300"
            y="230"
            textAnchor="middle"
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '72px',
              fontWeight: 'bold',
              fill: '#2d2d2d',
              letterSpacing: '3px'
            }}
          >
            Noire
          </text>

          {/* Decorative line elements */}
          <line x1="120" y1="150" x2="180" y2="150" stroke="#8B0000" strokeWidth="2" opacity="0.5"/>
          <line x1="420" y1="150" x2="480" y2="150" stroke="#8B0000" strokeWidth="2" opacity="0.5"/>
          <line x1="120" y1="220" x2="180" y2="220" stroke="#2d2d2d" strokeWidth="2" opacity="0.5"/>
          <line x1="420" y1="220" x2="480" y2="220" stroke="#2d2d2d" strokeWidth="2" opacity="0.5"/>
        </svg>

        <h2 style={{
          textAlign: 'center',
          color: '#2d2d2d',
          fontFamily: 'Georgia, serif',
          fontSize: '24px',
          marginBottom: '30px'
        }}>
          Logo Variations
        </h2>

        {/* Variation 2: Minimal */}
        <div style={{ marginBottom: '40px', padding: '30px', backgroundColor: 'white', borderRadius: '8px' }}>
          <h3 style={{
            textAlign: 'center',
            color: '#5d5d5d',
            fontFamily: 'Georgia, serif',
            fontSize: '18px',
            marginBottom: '20px'
          }}>
            Minimal Version
          </h3>
          <svg viewBox="0 0 600 200" style={{ width: '100%', height: 'auto' }}>
            <text
              x="300"
              y="100"
              textAnchor="middle"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '68px',
                fontWeight: 'bold',
                fill: '#8B0000'
              }}
            >
              R
            </text>
            <text
              x="340"
              y="100"
              textAnchor="middle"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '68px',
                fontWeight: 'bold',
                fill: '#2d2d2d'
              }}
            >
              N
            </text>
            <line x1="250" y1="120" x2="350" y2="120" stroke="#5d5d5d" strokeWidth="2"/>
            <text
              x="300"
              y="155"
              textAnchor="middle"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '20px',
                fill: '#5d5d5d',
                letterSpacing: '8px'
              }}
            >
              ROUGE & NOIRE
            </text>
          </svg>
        </div>

        {/* Variation 3: Circular emblem */}
        <div style={{ marginBottom: '40px', padding: '30px', backgroundColor: '#2d2d2d', borderRadius: '8px' }}>
          <h3 style={{
            textAlign: 'center',
            color: '#f5f5f0',
            fontFamily: 'Georgia, serif',
            fontSize: '18px',
            marginBottom: '20px'
          }}>
            Emblem Version (Dark)
          </h3>
          <svg viewBox="0 0 600 300" style={{ width: '100%', height: 'auto' }}>
            <circle cx="300" cy="150" r="120" fill="none" stroke="#8B0000" strokeWidth="3"/>
            <circle cx="300" cy="150" r="110" fill="none" stroke="#f5f5f0" strokeWidth="1" opacity="0.3"/>
            <text
              x="300"
              y="140"
              textAnchor="middle"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '48px',
                fontWeight: 'bold',
                fill: '#8B0000',
                letterSpacing: '2px'
              }}
            >
              ROUGE
            </text>
            <line x1="220" y1="155" x2="380" y2="155" stroke="#f5f5f0" strokeWidth="1"/>
            <text
              x="300"
              y="185"
              textAnchor="middle"
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: '48px',
                fontWeight: 'bold',
                fill: '#f5f5f0',
                letterSpacing: '2px'
              }}
            >
              NOIRE
            </text>
          </svg>
        </div>

        {/* Download instructions */}
        <div style={{
          textAlign: 'center',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '8px',
          color: '#5d5d5d',
          fontFamily: 'Arial, sans-serif',
          fontSize: '14px'
        }}>
          <p>Right-click on any logo to save as image, or use browser tools to export as SVG</p>
        </div>
      </div>
    </div>
  );
}
