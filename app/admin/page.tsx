"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";

interface PriceData {
  [key: string]: {
    usd: number;
  };
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const isLoggedIn = () => {
  if (typeof document === 'undefined') return false;
  return document.cookie.includes("admin=loggedin");
};

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [priceData, setPriceData] = useState<any>({});
  const [lastUpdate, setLastUpdate] = useState<string>("");

  // Fetch prices from CoinGecko
  const { data, error } = useSWR(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,cardano,ripple,polkadot&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true",
    fetcher,
    { refreshInterval: 5000 } // Auto-refresh every 5 seconds
  );

  useEffect(() => {
    if (!isLoggedIn()) {
      window.location.href = "/admin/login";
      return;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (data) {
      setPriceData(data);
      setLastUpdate(new Date().toLocaleTimeString());
    }
  }, [data]);

  const handleLogout = () => {
    document.cookie = "admin=; path=/; max-age=0";
    window.location.href = "/admin/login";
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⏳</div>
          <div>Po ngarkohet...</div>
        </div>
      </div>
    );
  }

  const cryptoData = [
    { symbol: "BTC", name: "Bitcoin", key: "bitcoin", icon: "₿" },
    { symbol: "ETH", name: "Ethereum", key: "ethereum", icon: "Ξ" },
    { symbol: "SOL", name: "Solana", key: "solana", icon: "◎" },
    { symbol: "ADA", name: "Cardano", key: "cardano", icon: "₳" },
    { symbol: "XRP", name: "Ripple", key: "ripple", icon: "✕" },
    { symbol: "DOT", name: "Polkadot", key: "polkadot", icon: "●" }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6' }}>
      {/* Header */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '1.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', margin: 0 }}>
              📊 Admin Dashboard
            </h1>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1.5rem',
                background: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#b91c1c';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#dc2626';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              🚪 Dilni
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 1rem' }}>
        {/* Status Info */}
        <div style={{
          background: 'white',
          padding: '1rem 1.5rem',
          borderRadius: '0.75rem',
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>Përditësim i fundit: </span>
            <span style={{ fontWeight: '600' }}>{lastUpdate || 'Po ngarkohet...'}</span>
          </div>
          <div style={{ color: '#10b981', fontWeight: '600' }}>🟢 Live</div>
        </div>

        {/* Live Signals */}
        <div style={{
          background: 'white',
          padding: '1.5rem',
          borderRadius: '1rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', margin: 0 }}>
            📡 Qimet Real-Time
          </h2>
          
          {error && (
            <div style={{
              background: '#fee2e2',
              color: '#dc2626',
              padding: '1rem',
              borderRadius: '0.5rem',
              marginBottom: '1rem'
            }}>
              ⚠️ Gabim në ngarkimin e të dhënave
            </div>
          )}
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1rem'
          }}>
            {cryptoData.map((crypto) => {
              const data = priceData[crypto.key];
              const change = data?.usd_24h_change || 0;
              const isPositive = change >= 0;
              
              return (
                <CryptoCard
                  key={crypto.key}
                  symbol={crypto.symbol}
                  name={crypto.name}
                  icon={crypto.icon}
                  price={data?.usd ? `$${data.usd.toLocaleString('en-US', { maximumFractionDigits: 2 })}` : 'Po ngarkohet...'}
                  change={data?.usd_24h_change ? `${isPositive ? '+' : ''}${data.usd_24h_change.toFixed(2)}%` : '-'}
                  isPositive={isPositive}
                />
              );
            })}
          </div>
        </div>

        {/* Footer Info */}
        <div style={{
          marginTop: '2rem',
          textAlign: 'center',
          color: '#6b7280',
          fontSize: '0.875rem'
        }}>
          <p>🔄 Të dhënat përditësohen automatikisht çdo 5 sekonda</p>
          <p>Nga CoinGecko API</p>
        </div>
      </div>
    </div>
  );
}

function CryptoCard({ symbol, name, icon, price, change, isPositive }: any) {
  return (
    <div style={{
      padding: '1.25rem',
      border: '1px solid #e5e7eb',
      borderRadius: '0.75rem',
      background: '#fafafa',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      borderLeft: isPositive ? '4px solid #10b981' : '4px solid #dc2626'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = 'white';
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
      e.currentTarget.style.borderColor = '#d1d5db';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = '#fafafa';
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.borderColor = '#e5e7eb';
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{icon}</div>
          <div style={{ fontWeight: '600' }}>{symbol}</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{name}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937' }}>
            {price}
          </div>
          <div style={{
            fontSize: '1rem',
            fontWeight: '600',
            color: isPositive ? '#10b981' : '#dc2626',
            marginTop: '0.5rem'
          }}>
            {isPositive ? '↗️' : '↘️'} {change}
          </div>
        </div>
      </div>
    </div>
  );
}
