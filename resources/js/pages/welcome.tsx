import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login } from '../routes';
import LeadForm from '../components/lead-form';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage().props;
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#f8fafb]">
            <Head title="Wafa Indonesia" />

            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center">
                            <span className="text-2xl font-bold text-primary">Wafa</span>
                            <span className="text-2xl font-light text-gray-400 ml-1">Indonesia</span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-8 items-center">
                            <a href="#hero" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Beranda</a>
                            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Fitur</a>
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="px-5 py-2 rounded-full bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href={login()}
                                    className="px-5 py-2 rounded-full border border-primary text-primary text-sm font-semibold hover:bg-primary hover:text-white transition-all active:scale-95"
                                >
                                    Login Admin
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="p-2 text-gray-500 hover:text-primary transition-colors"
                            >
                                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Content */}
                <div className={`
                    md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 transition-all duration-300 ease-in-out
                    ${isMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'}
                `}>
                    <div className="px-4 py-6 space-y-4 shadow-xl">
                        <a
                            href="#hero"
                            onClick={() => setIsMenuOpen(false)}
                            className="block text-base font-semibold text-gray-700 hover:text-primary"
                        >
                            Beranda
                        </a>
                        <a
                            href="#features"
                            onClick={() => setIsMenuOpen(false)}
                            className="block text-base font-semibold text-gray-700 hover:text-primary"
                        >
                            Fitur
                        </a>
                        <div className="pt-2 border-t border-gray-50">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="block w-full text-center px-5 py-3 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/20"
                                >
                                    Dashboard Admin
                                </Link>
                            ) : (
                                <Link
                                    href={login()}
                                    className="block w-full text-center px-5 py-3 rounded-xl border-2 border-primary text-primary text-sm font-bold hover:bg-primary hover:text-white transition-all"
                                >
                                    Login Ke Panel Admin
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <main>
                {/* Hero Section */}
                <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-blue-400/5 rounded-full blur-3xl -z-10"></div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8 text-center lg:text-left">
                                <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase">
                                    Solusi Digital Untuk Lembaga
                                </span>
                                <h1 className="text-4xl lg:text-6xl font-extrabold text-[#2a3547] leading-tight">
                                    Tingkatkan Kualitas <br />
                                    <span className="text-primary italic">Pendidikan Qurani</span> <br />
                                    Bersama Wafa
                                </h1>
                                <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                    Memberdayakan lembaga pendidikan dengan sistem yang terintegrasi, modern, dan mudah digunakan. Bergabunglah dengan ribuan lembaga lainnya.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                                    <a href="#pendaftaran" className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                                        Daftar Lembaga
                                    </a>
                                    <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 rounded-full font-bold border border-gray-200 hover:bg-gray-50 transition-colors">
                                        Pelajari Lebih Lanjut
                                    </a>
                                </div>
                                <div className="pt-8 flex items-center justify-center lg:justify-start space-x-6">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200"></div>
                                        ))}
                                    </div>
                                    <p className="text-sm text-gray-500 font-medium">
                                        <span className="text-[#2a3547] font-bold">500+</span> Lembaga Terdaftar
                                    </p>
                                </div>
                            </div>

                            <div id="pendaftaran" className="flex justify-center relative">
                                <div className="absolute inset-0 bg-primary/10 rounded-[2rem] rotate-3 -z-10 transform scale-105"></div>
                                <LeadForm />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Simple Features section to add substance */}
                <section id="features" className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center space-y-4 mb-16">
                            <h2 className="text-3xl font-bold text-[#2a3547]">Mengapa Memilih Wafa?</h2>
                            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                                Kami menyediakan platform yang didesain khusus untuk kebutuhan pendidikan Al-Quran modern.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { title: 'Modern Design', desc: 'Tampilan bersih dan intuitif memudahkan navigasi pengguna.' },
                                { title: 'Fast & Secure', desc: 'Dibangun dengan teknologi terbaru untuk kecepatan dan keamanan optimal.' },
                                { title: 'Mobile Friendly', desc: 'Akses dashboard dan konten dari perangkat apa saja secara lancar.' }
                            ].map((feature, i) => (
                                <div key={i} className="p-8 rounded-3xl bg-[#f8fafb] hover:bg-primary/5 transition-colors group">
                                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <div className="w-6 h-6 bg-primary rounded-full"></div>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#2a3547] mb-3">{feature.title}</h3>
                                    <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-[#f8fafb] py-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <div className="flex items-center justify-center mb-4">
                        <span className="text-xl font-bold text-primary">Wafa</span>
                        <span className="text-xl font-light text-gray-400 ml-1">Indonesia</span>
                    </div>
                    <p className="text-gray-400 text-sm">© 2026 Wafa Indonesia. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
}
