import '@fontsource-variable/exo';
import './globals.css';

export const metadata = {
  title: 'FitBegin | Unleash Your Potential',
  description: 'Fitness club home page: facilities, services, trainers, testimonials and blog.',
};
export const viewport = { themeColor: '#1f1e23' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
