export const metadata = {
  title: "Celestial Insight | اختربینی هوشمند",
  description: "AI-powered astrology charts - Natal, Transit, Solar Return, Lunar Return, Progression, Synastry, Composite, Draconic, Heliocentric, D9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
