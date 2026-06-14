import { Inter, Playfair_Display, Dancing_Script } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });
const dancingScript = Dancing_Script({ subsets: ['latin'], variable: '--font-script' });

export const metadata = {
  title: 'A Film For Sayang',
  description: 'A private cinema experience — just for you.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${dancingScript.variable} h-full`}>
      <body className="h-full w-full m-0 p-0 overflow-hidden bg-black font-sans">
        {children}
      </body>
    </html>
  );
}
