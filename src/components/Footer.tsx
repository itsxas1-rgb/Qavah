import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import SafeImage from './SafeImage';

const LOGO_URL = 'https://drive.google.com/file/d/166RdvCaIGjU0aXr2kx1tr0OBMoeYuvEa/view?usp=share_link';

const quickLinks = [
  { to: '/about', label: 'About' },
  { to: '/what-we-do', label: 'What We Do' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/impact-stories', label: 'Impact Stories' },
  { to: '/whats-new', label: "What's New" },
  { to: '/partner', label: 'Partner With Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
            <SafeImage
              src={LOGO_URL}
              alt="Qavah Institute logo"
              className="w-12 h-12 rounded-xl object-contain bg-white/10 p-1"
              loading="eager"
            />
            <span className="text-xl font-bold tracking-tight">Qavah Institute</span>
          </Link>
            <p className="text-primary-300 text-sm leading-relaxed mb-6">
              Equipping young people, women, farmers and communities with practical skills in
              agroecology, climate-smart agriculture, green enterprise and agribusiness innovation.
            </p>
            <p className="text-primary-500 text-xs font-mono">Reg. 80030850056179</p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5 text-primary-400">
              Navigate
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5 text-primary-400">
              Focus Areas
            </h3>
            <ul className="space-y-3 text-sm text-primary-300">
              <li>Agroecology & Regenerative Farming</li>
              <li>Climate Innovation & Green Enterprise</li>
              <li>Youth Agribusiness Incubation</li>
              <li>Community Resilience & Food Security</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-5 text-primary-400">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-300">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>West Nile, Uganda, Nebbi Municipality
Pawong Pida 
Jukia hill</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-300">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <a href="mailto:qavahinstitute@gmail.com
" className="hover:text-white transition-colors">qavahinstitute@gmail.com
</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-300">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <span>+256 783 031 112</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-500">
            &copy; {new Date().getFullYear()} Qavah Institute. All rights reserved.
          </p>
          <p className="text-xs text-primary-500 font-medium tracking-wide">
            Learn. Innovate. Invest.
          </p>
        </div>
      </div>
    </footer>
  );
}
