import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import { ThemeProvider } from './components/ThemeProvider';
import Cursor from './components/Cursor';
import Lamp from './components/Lamp';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Shivani Chourasiya | Portfolio',
  description: 'SDE-2 | React & TypeScript | Frontend Architecture',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Cursor />
          <Lamp />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}