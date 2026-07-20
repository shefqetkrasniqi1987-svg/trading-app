export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      flexDirection: 'column',
      fontFamily: 'sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        textAlign: 'center',
        color: 'white',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0 0 1rem 0' }}>
          🚀 Trading Signals Pro
        </h1>
        <p style={{ fontSize: '1.2rem', margin: '1rem 0', opacity: 0.9 }}>
          Serveri po punon!
        </p>
        <p style={{ fontSize: '1rem', margin: '1rem 0 2rem 0', opacity: 0.8 }}>
          Platform e avancuar për sinjalet e tregtimit të kriptovalutave
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/admin" style={{ 
            padding: '0.75rem 1.5rem', 
            background: '#2563eb', 
            color: 'white', 
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            display: 'inline-block'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#1d4ed8';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#2563eb';
            e.currentTarget.style.transform = 'translateY(0)';
          }}>
            📊 Admin Dashboard
          </a>
          <a href="/admin/login" style={{ 
            padding: '0.75rem 1.5rem', 
            background: 'rgba(255, 255, 255, 0.2)', 
            color: 'white', 
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: '600',
            border: '2px solid white',
            transition: 'all 0.3s ease',
            display: 'inline-block'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}>
            🔐 Login
          </a>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '2rem',
        color: 'white',
        opacity: 0.8,
        fontSize: '0.875rem',
        textAlign: 'center'
      }}>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>156</div>
          <div>Total Signals</div>
        </div>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>94%</div>
          <div>Win Rate</div>
        </div>
        <div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>24/7</div>
          <div>Monitoring</div>
        </div>
      </div>
    </div>
  );
}
