import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
})

export const metadata: Metadata = {
  title: 'Elo Protection - Original Modular Floor Protection System',
  description: 'Original Modular temporary protection system for construction sites. International arm of Protege Piso with 20 Years of Experience.',
  keywords: ['floor protection', 'construction', 'building', 'modular system', 'rental'],
  authors: [{ name: 'Elo Protection' }],
  openGraph: {
    title: 'Elo Protection - Original Modular Floor Protection System',
    description: 'Original Modular temporary protection system for construction sites.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elo Protection - Original Modular Floor Protection System',
    description: 'Original Modular temporary protection system for construction sites.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 'light';
                document.documentElement.setAttribute('data-theme', theme);
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

