import React from 'react';

function App() {
  const packages = [
    {
      name: 'BASIC VALUE',
      speed: '30 Mbps',
      booster: '50 Mbps',
      quota: '10 GB Untuk 2 Member',
      normalPrice: 'Rp 2.988.000',
      promoPrice: 'Rp 2.490.000',
      monthly: 'Rp 207K/Bln',
      normalMonthly: 'Harga Normal Rp 249K/Bln',
      gradient: 'from-purple-900 via-purple-700 to-pink-500'
    },
    {
      name: 'BASIC SMART',
      speed: '50 Mbps',
      booster: '75 Mbps',
      quota: '50 GB Untuk 3 Member',
      normalPrice: 'Rp 3.228.000',
      promoPrice: 'Rp 2.690.000',
      monthly: 'Rp 224K/Bln',
      normalMonthly: 'Harga Normal Rp 269K/Bln',
      gradient: 'from-purple-900 via-purple-600 to-pink-500',
      featured: true
    },
    {
      name: 'BASIC FAMILY',
      speed: '100 Mbps',
      booster: '150 Mbps',
      quota: '50 GB Untuk 3 Member',
      normalPrice: 'Rp 4.428.000',
      promoPrice: 'Rp 3.690.000',
      monthly: 'Rp 307K/Bln',
      normalMonthly: 'Harga Normal Rp 369K/Bln',
      gradient: 'from-purple-900 via-purple-600 to-pink-600'
    }
  ];

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Halo, saya tertarik dengan paket XL Home Unlimited. Mohon informasi lebih lanjut.');
    window.open(`https://wa.me/6283167260775?text=${message}`, '_blank');
  };

  const handleFacebook = () => {
    window.open('https://www.facebook.com/', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">XL HOME UNLIMITED</h1>
              <p className="text-blue-100 mt-1">Internet Cepat & Stabil untuk Keluarga Indonesia</p>
            </div>
            <div className="hidden md:block">
              <div className="text-right">
                <p className="text-lg font-semibold">Saiful Milah</p>
                <p className="text-blue-100">083167260775</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-4 shadow-md">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold">🎉 PROMO: Bayar 10 dapat 12 Bulan – Area XL SATU 🎉</h2>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 ${pkg.featured ? 'ring-4 ring-yellow-400' : ''}`}
            >
              {pkg.featured && (
                <div className="bg-yellow-400 text-center py-2 font-bold text-gray-800">
                  ⭐ PALING POPULER ⭐
                </div>
              )}
              
              {/* Card Header */}
              <div className={`bg-gradient-to-br ${pkg.gradient} text-white p-6`}>
                <h3 className="text-2xl font-bold text-center mb-4 border-b-2 border-white border-dashed pb-3">
                  {pkg.name}
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm opacity-90">Internet Speed {pkg.speed}</p>
                    <p className="text-lg font-semibold">Bonus Speed Booster to <span className="text-3xl font-bold">{pkg.booster}</span></p>
                  </div>
                  
                  <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                    <p className="text-sm font-semibold">Bonus Kuota HP Se-Keluarga {pkg.quota}</p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 bg-gradient-to-b from-white to-gray-50">
                <div className="text-center mb-4">
                  <p className="text-gray-500 line-through text-lg">{pkg.normalPrice}</p>
                  <p className="text-4xl font-bold text-purple-600 mb-2">{pkg.promoPrice}</p>
                  <div className="bg-green-100 text-green-800 rounded-full px-4 py-2 inline-block font-semibold">
                    SETARA → {pkg.monthly}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{pkg.normalMonthly}</p>
                </div>

                <button 
                  onClick={handleWhatsApp}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Pesan Sekarang via WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Hubungi Kami</h2>
          
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
              <div className="text-center mb-4">
                <p className="text-xl font-semibold text-gray-800">Saiful Milah</p>
                <p className="text-2xl font-bold text-blue-600">083167260775</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Chat WhatsApp
              </button>

              <button 
                onClick={handleFacebook}
                className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Kunjungi Facebook
              </button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl p-8 text-white">
          <h2 className="text-3xl font-bold text-center mb-8">Keunggulan XL Home</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="text-xl font-bold mb-2">Internet Super Cepat</h3>
              <p className="text-blue-100">Kecepatan hingga 150 Mbps dengan Speed Booster</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="text-xl font-bold mb-2">Bonus Kuota HP</h3>
              <p className="text-blue-100">Kuota HP gratis untuk seluruh keluarga</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="text-xl font-bold mb-2">Harga Terjangkau</h3>
              <p className="text-blue-100">Bayar 10 bulan dapat 12 bulan</p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">* Harga diatas belum termasuk PPn 11%</p>
          <p className="text-sm">Product Configuration di OWS - System</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">XL Home Unlimited - Internet Untuk Keluarga Indonesia</p>
          <p className="text-gray-400">Hubungi: Saiful Milah - 083167260775</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
