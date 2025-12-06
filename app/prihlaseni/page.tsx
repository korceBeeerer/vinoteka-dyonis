"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await login(email, password);
      // Po úspěšném přihlášení přesměrovat na domovskou stránku
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Přihlášení selhalo");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Hero sekce s pozadím */}
      <div className="relative h-[200px] bg-gradient-to-r from-red-900 to-red-800">
        <Image
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80"
          alt="Wine"
          fill
          className="object-cover opacity-30"
        />
        <div className="relative z-10 flex items-center justify-center h-full">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Přihlášení</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-xl p-8">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition"
                placeholder="vase@email.cz"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Heslo
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-800 focus:border-transparent outline-none transition"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-red-800 focus:ring-red-800 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Zapamatovat si mě
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-red-800 hover:text-red-900">
                  Zapomenuté heslo?
                </a>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-800 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-900 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? "Přihlašuji..." : "Přihlásit se"}
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Nemáte účet?</span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/registrace"
                className="w-full flex justify-center py-3 px-4 border border-red-800 rounded-lg font-semibold text-red-800 hover:bg-red-50 transition-colors"
              >
                Vytvořit nový účet
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-gray-600">
          Přihlášením souhlasíte s našimi{" "}
          <a href="#" className="text-red-800 hover:text-red-900">
            podmínkami použití
          </a>
        </p>
      </div>
    </div>
  );
}
