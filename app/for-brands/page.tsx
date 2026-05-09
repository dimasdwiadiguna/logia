import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WaitingListForm from '@/components/WaitingListForm'

export const metadata: Metadata = {
  title: 'Untuk Brand Multi-Cabang — Logia',
  description:
    'Satu dashboard untuk semua cabang. Logia adalah sistem early warning untuk brand kuliner yang serius tumbuh.',
}

const painPoints = [
  {
    icon: '📋',
    text: 'Tim operasional baru tahu ada masalah setelah cabang minta meeting darurat',
  },
  {
    icon: '📊',
    text: 'Laporan dari tiap cabang formatnya beda-beda, susah dibandingkan',
  },
  {
    icon: '🔄',
    text: 'Ada keluhan yang konsisten di semua cabang — tapi tidak ada yang pernah compile',
  },
  {
    icon: '⏳',
    text: 'Waktu management tersita untuk cek review satu per satu',
  },
]

const brandFeatures = [
  {
    icon: '📊',
    title: 'Laporan Konsolidasi',
    desc: 'Satu PDF ringkasan brand-level + breakdown per outlet. Bisa langsung dipresentasikan ke manajemen.',
  },
  {
    icon: '🔍',
    title: 'Cross-Outlet Comparison',
    desc: 'Ranking performa outlet per dimensi. Siapa yang terbaik di RASA? Siapa yang perlu coaching di PELAYANAN?',
  },
  {
    icon: '⚡',
    title: 'Alert Cabang Spesifik',
    desc: 'Notifikasi masuk ke email berdasarkan outlet yang bermasalah — bukan semua alert dicampur jadi satu.',
  },
  {
    icon: '📁',
    title: 'Export Data',
    desc: 'Semua data bisa diexport CSV untuk dimasukkan ke sistem internal atau diolah lebih lanjut oleh tim analis.',
  },
]

const trustSignals = [
  'Laporan bisa dikustomisasi sesuai format internal brand-mu',
  'Data setiap outlet terisolasi — tim cabang tidak bisa lihat data cabang lain tanpa izin',
  'SLA tersedia untuk paket Enterprise',
  'Support prioritas via WhatsApp dengan response time < 4 jam di hari kerja',
]

export default function ForBrandsPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden bg-navy">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle at 70% 50%, #E8815D 0%, transparent 60%)',
        }} />

        <div className="max-w-5xl mx-auto relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-sans text-xs font-semibold tracking-widest uppercase text-terra bg-terra/20 px-4 py-1.5 rounded-full inline-block mb-6">
                Untuk Brand Multi-Cabang
              </span>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-cream-50 leading-tight mb-6">
                Cabang yang bermasalah —{' '}
                <em className="text-terra not-italic">kamu biasanya tahu setelah terlambat.</em>
              </h1>
              <p className="font-sans text-cream-200 leading-relaxed mb-4">
                Rating cabang Bekasi turun? Keluhan kemasan dari Surabaya meledak?
              </p>
              <p className="font-sans text-cream-100 font-semibold leading-relaxed mb-10">
                Kalau kamu punya 5 cabang lebih, tidak mungkin memantau semuanya manual. Logia adalah sistem early warning untuk brand kuliner yang serius tumbuh.
              </p>
              <WaitingListForm dark />
              <p className="font-sans text-xs text-cream-300 mt-3">
                Trial 14 hari gratis · Tidak perlu kartu kredit
              </p>
            </div>

            {/* Multi-outlet dashboard illustration */}
            <div className="bg-navy-600 rounded-4xl p-6">
              <div className="flex items-center justify-between mb-6">
                <span className="font-sans text-xs text-cream-300 font-semibold">Performa Cabang — Minggu Ini</span>
                <span className="font-sans text-xs text-terra bg-terra/20 px-2 py-1 rounded-full">Live</span>
              </div>

              {[
                { name: 'Cabang Sudirman', rasa: 92, pelayanan: 88, kemasan: 95, status: 'ok' },
                { name: 'Cabang Bekasi', rasa: 85, pelayanan: 62, kemasan: 70, status: 'warn' },
                { name: 'Cabang Depok', rasa: 88, pelayanan: 55, kemasan: 68, status: 'warn' },
                { name: 'Cabang BSD', rasa: 91, pelayanan: 90, kemasan: 87, status: 'ok' },
              ].map((outlet) => (
                <div key={outlet.name} className="bg-navy-700 rounded-2xl p-4 mb-3 last:mb-0">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-sans text-sm font-semibold text-cream-50">{outlet.name}</p>
                    <span className={`w-2 h-2 rounded-full ${outlet.status === 'ok' ? 'bg-green-400' : 'bg-yellow-400'}`} />
                  </div>
                  <div className="flex gap-3">
                    {[
                      { label: 'Rasa', val: outlet.rasa },
                      { label: 'Pelayanan', val: outlet.pelayanan },
                      { label: 'Kemasan', val: outlet.kemasan },
                    ].map((m) => (
                      <div key={m.label} className="flex-1">
                        <div className="h-1.5 bg-navy rounded-full overflow-hidden mb-1">
                          <div
                            className={`h-full rounded-full ${m.val >= 85 ? 'bg-green-400' : m.val >= 70 ? 'bg-yellow-400' : 'bg-red-400'}`}
                            style={{ width: `${m.val}%` }}
                          />
                        </div>
                        <p className="font-sans text-xs text-cream-300">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <div className="mt-4 bg-red-900/40 border border-red-500/30 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                  <p className="font-sans text-xs font-bold text-red-400 uppercase tracking-wider">Alert Kritis</p>
                </div>
                <p className="font-sans text-xs text-cream-200">
                  Bekasi & Depok: 5 review menyebut antri lama dalam 1 minggu
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="section-tag">Yang terjadi di lapangan</span>
          <h2 className="font-serif text-4xl font-bold text-navy mb-12 max-w-2xl">
            Ini yang sering terjadi di brand dengan banyak cabang.
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {painPoints.map((p) => (
              <div key={p.text} className="bg-warm-100 rounded-3xl p-6 flex items-start gap-4">
                <span className="text-2xl flex-shrink-0">{p.icon}</span>
                <p className="font-sans text-[#4A4A5A] text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section className="py-24 px-6 bg-warm-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-tag">Solusi</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
              Satu dashboard. Semua cabang. Setiap minggu.
            </h2>
            <p className="font-sans text-[#4A4A5A] max-w-xl mx-auto leading-relaxed">
              Data langsung, tidak perlu meeting dulu.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: 'Konsolidasi Brand-Level',
                desc: 'Lihat performa keseluruhan brand dalam satu laporan — sekaligus breakdown per cabang.',
                bg: 'bg-warm-100',
                dark: false,
              },
              {
                title: 'Perbandingan Antar Cabang',
                desc: 'Cabang mana yang pelayanannya paling dipuji? Cabang mana yang dimensi KEMASANnya bermasalah?',
                bg: 'bg-navy',
                dark: true,
              },
              {
                title: 'Deteksi Sistemik vs Lokal',
                desc: 'Keluhan di 4 dari 5 cabang → masalah supplier. Keluhan hanya di 1 cabang → masalah SDM lokal.',
                bg: 'bg-warm-100',
                dark: false,
              },
            ].map((s) => (
              <div key={s.title} className={`${s.bg} rounded-4xl p-8`}>
                <h3 className={`font-serif text-xl font-bold mb-3 ${s.dark ? 'text-cream-50' : 'text-navy'}`}>
                  {s.title}
                </h3>
                <p className={`font-sans text-sm leading-relaxed ${s.dark ? 'text-cream-200' : 'text-[#4A4A5A]'}`}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASE ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <span className="section-tag">Studi kasus</span>
          <h2 className="font-serif text-4xl font-bold text-navy mb-12">Skenario yang sering terjadi.</h2>

          <div className="bg-warm-100 rounded-3xl p-5 mb-6">
            <div className="bg-white rounded-2xl p-5">
              <p className="font-sans text-xs font-semibold text-[#6B6B7B] uppercase tracking-wider mb-2">Situasi</p>
              <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">
                Brand mie ayam, 8 outlet di Jabodetabek. Sudah setahun beroperasi.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-warm-100 rounded-3xl p-7">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-xs">✗</span>
                <p className="font-sans text-sm font-bold text-navy">Tanpa Logia</p>
              </div>
              <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">
                Brand manager hanya tahu overall rating brand di GoFood. Tidak bisa tahu cabang mana yang menyeret rating. Kunjungan lapangan mahal dan tidak rutin.
              </p>
            </div>

            <div className="bg-navy rounded-3xl p-7">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 bg-terra/20 rounded-full flex items-center justify-center text-xs text-terra">✓</span>
                <p className="font-sans text-sm font-bold text-cream-50">Dengan Logia</p>
              </div>
              <div className="flex flex-col gap-3 mb-4">
                <div className="bg-navy-600 rounded-2xl p-3">
                  <p className="font-sans text-xs text-cream-200 leading-relaxed">
                    3 cabang konsisten dapat pujian di dimensi <strong className="text-cream-50">RASA</strong>
                  </p>
                </div>
                <div className="bg-navy-600 rounded-2xl p-3">
                  <p className="font-sans text-xs text-cream-200 leading-relaxed">
                    2 cabang dapat banyak keluhan <strong className="text-cream-50">PELAYANAN</strong> — keduanya ada di wilayah yang sama
                  </p>
                </div>
                <div className="bg-red-900/40 border border-red-500/30 rounded-2xl p-3">
                  <p className="font-sans text-xs text-red-300 leading-relaxed">
                    1 cabang alert KRITIS: 5 review menyebut &ldquo;antri lama banget, sampai 45 menit&rdquo;
                  </p>
                </div>
              </div>
              <p className="font-sans text-xs text-cream-300">
                Tim ops langsung fokus ke 3 cabang itu. Masalah selesai dalam 2 minggu tanpa survei lapangan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRAND FEATURES ── */}
      <section className="py-24 px-6 bg-warm-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-tag">Fitur khusus brand</span>
            <h2 className="font-serif text-4xl font-bold text-navy">
              Yang membuat Logia berbeda untuk skala brand.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {brandFeatures.map((f) => (
              <div key={f.title} className="bg-white rounded-3xl p-8 border border-warm-200 hover:border-navy/20 hover:shadow-md transition-all duration-200">
                <span className="text-3xl block mb-5">{f.icon}</span>
                <h3 className="font-serif text-xl font-bold text-navy mb-3">{f.title}</h3>
                <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">Harga</span>
            <h2 className="font-serif text-4xl font-bold text-navy mb-4">
              Paket yang dirancang untuk skala brand.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Brand plan */}
            <div className="bg-navy rounded-4xl p-10">
              <span className="font-sans text-xs font-bold tracking-widest uppercase text-terra bg-terra/20 px-3 py-1.5 rounded-full">
                Paket Brand
              </span>
              <div className="mt-6 mb-2">
                <span className="font-serif text-5xl font-bold text-cream-50">Rp 999.000</span>
                <span className="font-sans text-sm text-cream-300"> / bulan</span>
              </div>
              <p className="font-sans text-xs text-cream-300 italic mb-6">
                setara Rp 100.000-an per outlet untuk brand dengan 10 cabang
              </p>

              <ul className="flex flex-col gap-3 mb-8">
                {[
                  'Hingga 15 outlet',
                  'Review tidak terbatas',
                  'Semua fitur analisis penuh',
                  'Laporan konsolidasi brand',
                  'Perbandingan antar cabang',
                  'Prioritas support via WhatsApp',
                  'Onboarding 1-on-1',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-terra-light mt-0.5 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="font-sans text-sm text-cream-100">{f}</span>
                  </li>
                ))}
              </ul>

              <a href="#waiting-list" className="block text-center bg-terra text-white py-4 rounded-full font-sans font-medium text-sm hover:bg-terra-dark transition-colors">
                Jadwalkan Demo Gratis →
              </a>
            </div>

            {/* Enterprise plan */}
            <div className="bg-warm-100 rounded-4xl p-10 flex flex-col">
              <span className="font-sans text-xs font-bold tracking-widest uppercase text-[#6B6B7B] bg-warm-200 px-3 py-1.5 rounded-full self-start">
                Enterprise
              </span>
              <div className="mt-6 mb-6">
                <span className="font-serif text-4xl font-bold text-navy">Harga Custom</span>
              </div>
              <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed mb-8 flex-1">
                Untuk jaringan 15+ outlet, franchisor, atau holding F&B yang butuh integrasi API dan white-label.
              </p>

              <ul className="flex flex-col gap-3 mb-8">
                {[
                  'Outlet tidak terbatas',
                  'Integrasi API custom',
                  'White-label laporan',
                  'Dedicated analyst support',
                  'SLA & data privacy agreement',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-terra mt-0.5 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="font-sans text-sm text-[#4A4A5A]">{f}</span>
                  </li>
                ))}
              </ul>

              <a href="mailto:halo@logia.id" className="block text-center border-2 border-navy text-navy py-4 rounded-full font-sans font-medium text-sm hover:bg-navy hover:text-cream-50 transition-all">
                Hubungi untuk Penawaran Khusus →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST SIGNALS ── */}
      <section className="py-24 px-6 bg-warm-50">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag">Kepercayaan</span>
          <h2 className="font-serif text-4xl font-bold text-navy mb-12">
            Kami memahami skala brand berbeda dari UMKM biasa.
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {trustSignals.map((s) => (
              <div key={s} className="bg-white rounded-3xl p-6 border border-warm-200 text-left flex items-start gap-4">
                <div className="w-8 h-8 bg-terra/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-terra" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6 bg-navy" id="waiting-list">
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-sans text-xs font-semibold tracking-widest uppercase text-terra bg-terra/20 px-4 py-1.5 rounded-full inline-block mb-6">
            Mulai sekarang
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream-50 leading-tight mb-6">
            Brand yang tumbuh butuh sistem yang tumbuh bersama mereka.
          </h2>
          <p className="font-sans text-cream-200 leading-relaxed mb-10 max-w-xl mx-auto">
            Manual sudah tidak cukup di skala ini. Jadwalkan demo dan kami akan tunjukkan bagaimana Logia bekerja untuk outlet pertama dan kesepuluhmu — dalam satu dashboard yang sama.
          </p>
          <div className="flex flex-col items-center gap-4">
            <WaitingListForm dark />
            <p className="font-sans text-xs text-cream-300">
              Gratis · Tidak ada komitmen · Demo tersedia untuk brand dengan 4+ outlet
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
