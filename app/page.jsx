'use client';

import FormOrder from '@/components/FormOrder';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [activeTab, setActiveTab] = useState('package');
  const [catalogues, setCatalogues] = useState([]);
  const [showFormOrder, setShowFormOrder] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [settings, setSettings] = useState({
    website_name: 'JeWePe Wedding Organizer',
    phone_number1: '+62 812-3456-7890',
    phone_number2: '',
    email1: 'info@jewepewo.com',
    email2: '',
    address: '',
    maps: '',
    facebook_url: '',
    instagram_url: 'https://instagram.com/jewepewo',
    youtube_url: '',
  });
  const packageRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const fetchCatalogues = async () => {
    const res = await fetch('/api/catalog');
    const data = await res.json();
    setCatalogues(data);
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings((prevSettings) => ({
          ...prevSettings,
          ...data,
        }));
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    let ref = null;
    if (tab === 'package') ref = packageRef;
    if (tab === 'about') ref = aboutRef;
    if (tab === 'contact') ref = contactRef;
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    fetchCatalogues();
    fetchSettings();
  }, []);

  const handleOrderClick = (pkg) => {
    setSelectedPackage(pkg);
    setShowFormOrder(true);
  };

  const handleCloseFormOrder = () => {
    setShowFormOrder(false);
    setSelectedPackage(null);
  };

  return (
    <div className="relative w-full h-full">
      {/* Hero Section */}
      <div className="relative min-h-screen bg-[url('/images/hero.jpg')] bg-no-repeat bg-cover">
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10"></div>

        {/* Navbar */}
        <div className="relative z-20 w-full flex justify-center pt-12">
          <div className="border border-white/20 rounded-2xl bg-white/10 backdrop-blur-md shadow-lg p-3 flex gap-4 justify-center items-center">
            <button
              className={`px-4 py-2 rounded-lg transition text-white cursor-pointer font-semibold ${
                activeTab === 'package'
                  ? 'bg-white/30 text-[#69774a] shadow-lg'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              onClick={() => handleTabClick('package')}
              type="button"
            >
              Package
            </button>
            <button
              className={`px-4 py-2 rounded-lg transition text-white cursor-pointer font-semibold ${
                activeTab === 'about'
                  ? 'bg-white/30 text-[#69774a] shadow-lg'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              onClick={() => handleTabClick('about')}
              type="button"
            >
              About Us
            </button>
            <button
              className={`px-4 py-2 rounded-lg transition text-white cursor-pointer font-semibold ${
                activeTab === 'contact'
                  ? 'bg-white/30 text-[#69774a] shadow-lg'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              onClick={() => handleTabClick('contact')}
              type="button"
            >
              Contact
            </button>
            {/* Tombol Login */}
            <Link
              href="/admin"
              className="px-4 py-2 rounded-lg transition text-white cursor-pointer font-semibold bg-white/10 hover:bg-white/20 border border-white/20"
              style={{ textDecoration: 'none' }}
            >
              Login
            </Link>
          </div>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center z-15 text-center px-4">
          <h1 className="text-6xl font-bold text-white drop-shadow-lg">{settings.website_name}</h1>
          <p className="font-greatvibes text-3xl text-white/80 mt-4">
            Mengabadikan momen indah dalam sebuah cerita cinta
          </p>
        </div>
      </div>

      {/* Section Kedua */}
      <div ref={packageRef} className="relative min-h-screen bg-[#69774a] pb-24">
        <div className="flex items-center justify-center pt-24">
          <h1 className="text-4xl font-bold text-white">Our Packages</h1>
        </div>
        <div className="flex flex-wrap justify-center gap-8 mt-24 px-4">
          {catalogues.map((pkg) => (
            <div
              key={pkg.catalogue_id}
              className="bg-white/90 rounded-2xl shadow-lg w-full max-w-lg flex flex-col items-center p-6 transition-all duration-300 hover:scale-105"
            >
              <img
                src={`/uploads/${pkg.image}`}
                alt={pkg.package_name}
                className="w-40 h-40 object-cover rounded-xl mb-4 border-4 border-[#69774a]/30"
              />
              <h2 className="text-2xl font-bold mb-2 text-[#69774a]">{pkg.package_name}</h2>
              <p className="text-gray-700 text-center mb-4">{pkg.description}</p>
              <div className="text-xl font-semibold text-[#69774a] mb-4">
                {pkg.price?.toLocaleString('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                  minimumFractionDigits: 0,
                })}
              </div>
              <button
                className="bg-[#69774a] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#55603a] transition cursor-pointer inline-block text-center"
                type="button"
                onClick={() => handleOrderClick(pkg)}
              >
                Pesan Sekarang
              </button>
            </div>
          ))}
        </div>
        {/* form order */}
        {showFormOrder && selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg w-full relative">
              <button
                className="transition absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl hover:bg-red-200 px-2 rounded-full"
                onClick={handleCloseFormOrder}
                type="button"
              >
                &times;
              </button>
              <FormOrder packageData={selectedPackage} onClose={handleCloseFormOrder} />
            </div>
          </div>
        )}
      </div>

      {/* about us*/}
      <div
        ref={aboutRef}
        className="relative min-h-[60vh] bg-white py-24 flex flex-col items-center justify-center"
      >
        <h1 className="text-4xl font-bold text-[#69774a] mb-6">Tentang Kami</h1>
        <div className="max-w-2xl text-center text-gray-700 text-lg px-4">
          <p>
            JeWePe Wedding Organizer adalah partner terbaik Anda dalam mewujudkan pernikahan impian.
            Dengan pengalaman lebih dari 10 tahun, kami telah membantu ratusan pasangan mengabadikan
            momen bahagia mereka. Kami percaya setiap kisah cinta itu unik, dan kami siap memberikan
            layanan terbaik mulai dari perencanaan, dekorasi, dokumentasi, hingga hari H.
          </p>
          <p className="mt-4">
            Tim kami terdiri dari profesional yang berdedikasi, kreatif, dan ramah. Kami selalu
            mengutamakan kepuasan klien dan siap menyesuaikan setiap detail sesuai keinginan Anda.
          </p>
        </div>
      </div>

      {/* contact*/}
      <div
        ref={contactRef}
        className="relative min-h-[60vh] bg-[#f5f5f5] py-24 flex flex-col items-center justify-center"
      >
        <h1 className="text-4xl font-bold text-[#69774a] mb-6">Hubungi Kami</h1>
        <div className="max-w-xl w-full flex flex-col items-center gap-6">
          <div className="text-lg text-gray-700 text-center">
            <p>Siap mewujudkan pernikahan impian Anda? Hubungi kami melalui kontak di bawah ini</p>
            {settings.address && (
              <div className="mt-4 p-4 bg-white rounded-lg shadow-sm">
                <h3 className="font-semibold text-[#69774a] mb-2">Alamat Kami:</h3>
                <p className="text-gray-700">{settings.address}</p>
                {settings.maps && (
                  <a
                    href={settings.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-blue-600 hover:underline"
                  >
                    Lihat di Google Maps
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
            {settings.phone_number1 && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">WhatsApp</span>
                <a
                  href={`https://wa.me/${settings.phone_number1.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {settings.phone_number1}
                </a>
              </div>
            )}
            {settings.phone_number2 && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">Telepon</span>
                <a href={`tel:${settings.phone_number2}`} className="text-blue-600 hover:underline">
                  {settings.phone_number2}
                </a>
              </div>
            )}
            {settings.email1 && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">Email</span>
                <a href={`mailto:${settings.email1}`} className="text-blue-600 hover:underline">
                  {settings.email1}
                </a>
              </div>
            )}
            {settings.email2 && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">Email Alternatif</span>
                <a href={`mailto:${settings.email2}`} className="text-blue-600 hover:underline">
                  {settings.email2}
                </a>
              </div>
            )}
            {settings.instagram_url && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">Instagram</span>
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {settings.instagram_url.includes('instagram.com/')
                    ? `@${settings.instagram_url.split('instagram.com/')[1]}`
                    : settings.instagram_url}
                </a>
              </div>
            )}
            {settings.facebook_url && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">Facebook</span>
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Facebook
                </a>
              </div>
            )}
            {settings.youtube_url && (
              <div className="flex flex-col items-center">
                <span className="font-semibold text-[#69774a]">YouTube</span>
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  YouTube
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
