import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero sekce s pozadím */}
      <section className="relative h-[600px] bg-gradient-to-r from-red-900 to-red-800 text-white">
        <Image
          src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1600&q=80"
          alt="Wine cellar"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-center w-full">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 drop-shadow-lg">
              Vinotéka DIONYS
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl mb-8 text-red-100 drop-shadow">
              Kvalitní vína z Moravy, Černé Hory a Toskánska
            </p>
            <p className="text-lg sm:text-xl mb-8 text-red-50">
              V srdci Českého Krumlova
            </p>
            <Link
              href="/kontakt"
              className="inline-block bg-white text-red-900 px-10 py-4 rounded-lg font-semibold text-lg hover:bg-red-50 transition-colors shadow-lg hover:shadow-xl"
            >
              Navštivte nás
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Co nabízíme
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Objevte svět kvalitních vín z nejlepších vinařských oblastí
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group text-center p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80"
                  alt="Moravian wine"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Moravská vína</h3>
              <p className="text-gray-600 leading-relaxed">
                Pečlivě vybraná vína od předních moravských vinařů s bohatou tradicí.
              </p>
            </div>
            <div className="group text-center p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400&q=80"
                  alt="International wine"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Zahraniční vína</h3>
              <p className="text-gray-600 leading-relaxed">
                Výběrová vína z Černé Hory a Toskánska pro náročné milovníky vína.
              </p>
            </div>
            <div className="group text-center p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <Image
                  src="https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&q=80"
                  alt="Wine tasting"
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-gray-900">Degustace</h3>
              <p className="text-gray-600 leading-relaxed">
                Setkání s vinaři a degustace na míru dle vašich přání.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Speciální nabídka sekce */}
      <section className="py-20 bg-gradient-to-r from-red-900 to-red-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1474722883778-792e7990302f?w=1600&q=80"
            alt="Wine background"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Navštivte nás v Českém Krumlově
            </h2>
            <p className="text-xl md:text-2xl mb-4 text-red-100">
              Najdete nás v oblasti Tavírna, u školy sv. Anežky
            </p>
            <div className="bg-white text-red-900 inline-block px-8 py-4 rounded-lg my-6">
              <p className="text-2xl font-bold">🎁 Speciální nabídka</p>
              <p className="text-lg">10% sleva při nákupu nad 300 Kč</p>
            </div>
            <div className="mt-8">
              <Link
                href="/kontakt"
                className="inline-block bg-white text-red-900 px-10 py-4 rounded-lg font-semibold text-lg hover:bg-red-50 transition-colors shadow-lg"
              >
                Kontaktujte nás
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
