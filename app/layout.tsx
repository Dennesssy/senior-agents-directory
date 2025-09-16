
import type { Metadata } from "next";
import { Inter, Playfair_Display } from 'next/font/google';
import { Toaster } from "sonner";
import PerformanceMonitor from "@/components/performance-monitor";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: "Senior Agents Directory - The #1 Luxury Senior Living Platform",
  description: "Discover luxury senior living properties and connect with specialized agents who understand your unique needs. Find your perfect retirement home today.",
  keywords: "luxury senior living, retirement communities, senior real estate agents, luxury properties, senior housing, retirement homes",
  authors: [{ name: "Senior Agents Directory" }],
  creator: "Senior Agents Directory",
  publisher: "Senior Agents Directory",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://senioragentsdirectory.com',
    title: 'Senior Agents Directory - The #1 Luxury Senior Living Platform',
    description: 'Discover luxury senior living properties and connect with specialized agents who understand your unique needs.',
    siteName: 'Senior Agents Directory',
    images: [{
      url: 'https://media.architecturaldigest.com/photos/6647ba72a9507adf51f3b8f8/16:9/w_4992,h_2808,c_limit/Clive%20Lonstein.jpg',
      width: 1200,
      height: 630,
      alt: 'Luxury Senior Living Community',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Senior Agents Directory - The #1 Luxury Senior Living Platform',
    description: 'Discover luxury senior living properties and connect with specialized agents who understand your unique needs.',
    images: ['https://media.architecturaldigest.com/photos/6647ba72a9507adf51f3b8f8/16:9/w_4992,h_2808,c_limit/Clive%20Lonstein.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <PerformanceMonitor />
        {children}
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'hsl(var(--luxury-charcoal))',
              color: 'white',
              border: '1px solid hsl(var(--luxury-gold) / 0.3)',
            },
          }}
        />
      </body>
    </html>
  );
}
