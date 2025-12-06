import Image from "next/image";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero sekce */}
      <div className="relative h-[300px] bg-gradient-to-r from-red-900 to-red-800">
        <Image
          src="https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=1200&q=80"
          alt="Wine glasses"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Kontakt</h1>
            <p className="text-xl md:text-2xl">Navštivte nás v centru Českého Krumlova</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Navštivte nás
          </h2>
          <div className="space-y-6 text-gray-700">
            <div className="flex items-start">
              <span className="text-2xl mr-3">📍</span>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Adresa</h3>
                <p>Po Vodě 283</p>
                <p>381 01 Český Krumlov 1</p>
              </div>
            </div>

            <div className="flex items-start">
              <span className="text-2xl mr-3">📞</span>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Telefon</h3>
                <p>
                  <a href="tel:+420778094339" className="hover:text-red-800 transition-colors font-medium">
                    +420 778 094 339
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <span className="text-2xl mr-3">✉️</span>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Email</h3>
                <p>
                  <a href="mailto:dionys-krumlov@seznam.cz" className="hover:text-red-800 transition-colors font-medium">
                    dionys-krumlov@seznam.cz
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <span className="text-2xl mr-3">👍</span>
              <div>
                <h3 className="font-semibold text-lg text-gray-900">Facebook</h3>
                <p>
                  <a
                    href="https://www.facebook.com/VinoKrumlov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-800 transition-colors font-medium"
                  >
                    facebook.com/VinoKrumlov
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-red-800 text-white rounded-lg p-4 mt-6">
              <h3 className="font-semibold text-lg mb-2">🎁 Speciální nabídka</h3>
              <p className="text-sm">
                10% sleva při nákupu a konzumaci nad 300 Kč, včetně čepovaných vín.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Kde nás najdete
          </h2>
          <div className="h-96 rounded-lg overflow-hidden shadow-xl border-4 border-red-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2630.7!2d14.3145!3d48.8127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4774412d7f7c7f7f%3A0x7f7f7f7f7f7f7f7f!2sPo%20Vod%C4%9B%20283%2C%20381%2001%20%C4%8Cesk%C3%BD%20Krumlov!5e0!3m2!1scs!2scz!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa - Vinotéka DIONYS Český Krumlov"
            ></iframe>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 mt-4">
            <p className="text-gray-700 leading-relaxed">
              📌 Vinotéka se nachází v blízkosti centra Českého Krumlova v oblasti Tavírna u školy sv. Anežky.
            </p>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
