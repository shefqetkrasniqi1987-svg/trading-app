import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trading Signals Pro',
  description: 'Advanced trading signals application with real-time cryptocurrency prices',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sq">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
