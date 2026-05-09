import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WaitingListForm from '@/components/WaitingListForm'

export const metadata: Metadata = {
  title: 'Untuk Usaha Rintisan — Logia',
  description:
    'Logia jadi "tim riset" pertamamu — tanpa harus gaji orang. Pantau semua review GoFood dan Google Maps restoranmu secara otomatis.',
}

const painPoints = [
  {
    icon: '🍳',
    text: 'Buka sendiri, masak sendiri, handle order sendiri — tidak ada waktu baca semua review',
  },
  {
    icon: '📉',
    text: 'Rating GoFood turun dari 4.4 ke 4.1 tapi kamu tidak tahu kenapa',
  },
  {
    icon: '🤔',
    text: 'Ada yang komplain soal porsi tapi kamu tidak yakin itu keluhan umum atau cuma satu orang',
  },
  {
    icon: '🔍',
    text: 'Ingin improve tapi tidak tahu harus mulai dari mana',
  },
]

const weeklyBenefits = [
  'Dimensi apa yang paling banyak dikeluhkan pelanggan',
  'Menu mana yang performanya bagus dan mana yang bermasalah',
  '5 langkah konkret yang bisa langsung dikerjakan minggu ini',
  'Alert segera untuk isu kritis yang tidak bisa menunggu',
]

export default function ForSolopreneurPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-terra/6 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-tag">Untuk Usaha Rintisan</span>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-navy leading-tight mb-6">
                Kamu baru mulai.{' '}
                <em className="text-terra not-italic">Setiap review itu penting banget.</em>
              </h1>
              <p className="font-sans text-[#4A4A5A] leading-relaxed mb-4">
                Satu bintang yang turun bisa mempengaruhi puluhan order hari itu.
              </p>
              <p className="font-sans text-[#4A4A5A] leading-relaxed mb-10">
                Satu komplain kemasan bocor yang tidak tertangani bisa jadi 10 review serupa minggu depan.
              </p>
              <p className="font-sans text-navy font-semibold mb-8">
                Logia memastikan kamu tidak melewatkan satu pun sinyal penting.
              </p>
              <WaitingListForm />
              <p className="font-sans text-xs text-[#9A9AAA] mt-3">
                Trial 14 hari gratis · Tidak perlu kartu kredit
              </p>
            </div>

            {/* Illustration card */}
            <div className="relative">
              <div className="bg-warm-100 rounded-4xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <span className="font-sans text-xs text-[#9A9AAA] ml-2">Laporan Minggu Ini — Warung Kopi Bening</span>
                </div>

                <div className="bg-white rounded-2xl p-5 mb-4">
                  <p className="font-sans text-xs font-semibold text-[#6B6B7B] uppercase tracking-wider mb-3">Ringkasan Eksekutif</p>
                  <p className="font-sans text-sm text-navy leading-relaxed">
                    Minggu ini menunjukkan peningkatan signifikan di dimensi <strong>RASA</strong>. Namun ada lonjakan keluhan pada <strong>KEMASAN</strong> — 8 dari 12 review menyebut kuah tumpah.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  {[
                    { label: 'Positif', value: '68%', color: 'text-[#2A7A4A]', bg: 'bg-[#E8F5EE]' },
                    { label: 'Perlu Perhatian', value: '24%', color: 'text-[#B8750A]', bg: 'bg-[#FEF3E0]' },
                  ].map((s) => (
                    <div key={s.label} className={`${s.bg} rounded-2xl p-4`}>
                      <p className={`font-serif text-2xl font-bold ${s.color}`}>{s.value}</p>
                      <p className="font-sans text-xs text-[#6B6B7B]">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <p className="font-sans text-xs font-bold text-red-600 uppercase tracking-wider">Alert Kritis</p>
                  </div>
                  <p className="font-sans text-xs text-red-700">
                    Menu <strong>Soto Ayam</strong> — 5 keluhan kemasan dalam 7 hari. Status: <strong>KRITIS</strong>
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-navy text-cream-50 rounded-2xl px-4 py-3 shadow-lg">
                <p className="font-sans text-xs text-cream-300">Laporan masuk</p>
                <p className="font-sans text-sm font-semibold">Setiap Senin pagi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="py-24 px-6 bg-navy">
        <div className="max-w-4xl mx-auto">
          <span className="section-tag">Yang kamu rasakan</span>
          <h2 className="font-serif text-4xl font-bold text-cream-50 mb-12 max-w-2xl">
            Kalau kamu baru mulai usaha kuliner, kamu pasti kenal situasi ini.
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {painPoints.map((p) => (
              <div key={p.text} className="bg-navy-600 rounded-3xl p-6 flex items-start gap-4">
                <span className="text-2xl flex-shrink-0">{p.icon}</span>
                <p className="font-sans text-cream-200 text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-tag">Solusi</span>
              <h2 className="font-serif text-4xl font-bold text-navy mb-6">
                Logia jadi &ldquo;tim riset&rdquo; pertamamu — tanpa harus gaji orang.
              </h2>
              <p className="font-sans text-[#4A4A5A] leading-relaxed mb-8">
                Bukan sekedar angka — tapi panduan nyata yang bisa langsung kamu jalankan.
              </p>

              <div className="flex flex-col gap-4">
                <div className="bg-warm-100 rounded-3xl p-6">
                  <p className="font-sans text-xs font-bold uppercase tracking-wider text-terra mb-2">Minggu pertama</p>
                  <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">
                    Logia langsung baca semua review-mu dari GoFood dan Google Maps. Laporan pertama muncul 7 hari setelah onboarding.
                  </p>
                </div>
                <div className="bg-warm-100 rounded-3xl p-6">
                  <p className="font-sans text-xs font-bold uppercase tracking-wider text-terra mb-3">Yang kamu dapatkan setiap minggu</p>
                  <ul className="flex flex-col gap-2">
                    {weeklyBenefits.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <svg className="w-4 h-4 text-terra mt-0.5 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span className="font-sans text-sm text-[#4A4A5A]">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Quote callout */}
            <div className="flex flex-col gap-6">
              <div className="bg-navy rounded-4xl p-10">
                <svg className="w-8 h-8 text-terra mb-6" viewBox="0 0 32 32" fill="currentColor">
                  <path d="M10 8C6.686 8 4 10.686 4 14s2.686 6 6 6v6l8-8v-4c0-3.314-2.686-6-6-6zm16 0c-3.314 0-6 2.686-6 6s2.686 6 6 6v6l8-8v-4c0-3.314-2.686-6-6-6z"/>
                </svg>
                <p className="font-serif text-xl text-cream-50 italic leading-relaxed mb-6">
                  Saya baru sadar kemasan es krim saya sering bocor setelah Logia kasih alert. Sudah 3 minggu tidak ada komplain kemasan lagi.
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                    <span className="font-serif font-bold text-cream-50">E</span>
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-cream-50">Pemilik Es Krim Artisan</p>
                    <p className="font-sans text-xs text-cream-300">Bandung · Early Tester</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── USE CASE ── */}
      <section className="py-24 px-6 bg-warm-50">
        <div className="max-w-4xl mx-auto">
          <span className="section-tag">Studi kasus</span>
          <h2 className="font-serif text-4xl font-bold text-navy mb-12">Skenario yang sering terjadi.</h2>

          <div className="bg-warm-100 rounded-3xl p-4 mb-6">
            <div className="bg-white rounded-2xl p-4 mb-4">
              <p className="font-sans text-xs font-semibold text-[#6B6B7B] uppercase tracking-wider">Situasi</p>
            </div>
            <div className="bg-white rounded-2xl p-5">
              <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">
                Warung ghost kitchen baru, 2 bulan beroperasi. Rating 4.0 di GoFood.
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
                Owner tahu ada yang tidak beres tapi tidak tahu dari mana. Coba ganti menu secara acak. Rating tidak naik.
              </p>
            </div>

            <div className="bg-navy rounded-3xl p-7">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-6 h-6 bg-terra/20 rounded-full flex items-center justify-center text-xs text-terra">✓</span>
                <p className="font-sans text-sm font-bold text-cream-50">Dengan Logia</p>
              </div>
              <p className="font-sans text-sm text-cream-200 leading-relaxed mb-4">
                Laporan minggu ke-2 menunjukkan: 60% keluhan negatif ada di dimensi KEMASAN — bukan rasa. 8 dari 12 keluhan menyebut &ldquo;kuah tumpah&rdquo; atau &ldquo;nasi basah&rdquo;. Status: Soto Ayam → KRITIS.
              </p>
              <div className="bg-terra/20 rounded-2xl p-4">
                <p className="font-sans text-xs text-terra-light font-semibold">Hasilnya:</p>
                <p className="font-sans text-sm text-cream-100 mt-1">
                  Owner ganti packaging kuah jadi sealed cup. Dalam 3 minggu, keluhan kemasan turun 80%.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="section-tag">Harga</span>
          <h2 className="font-serif text-4xl font-bold text-navy mb-4">
            Mulai dengan paket yang masuk akal untuk skalamu.
          </h2>
          <p className="font-sans text-[#4A4A5A] mb-12 leading-relaxed">
            Lebih murah dari satu kali biaya endorse micro influencer. Tapi hasilnya bisa kamu rasakan setiap minggu.
          </p>

          <div className="bg-warm-100 rounded-4xl p-10 text-left">
            <span className="font-sans text-xs font-bold tracking-widest uppercase text-[#2A7A4A] bg-[#E8F5EE] px-3 py-1.5 rounded-full">
              Paket Mulai
            </span>
            <div className="mt-6 mb-2">
              <span className="font-serif text-5xl font-bold text-navy">Rp 149.000</span>
              <span className="font-sans text-sm text-[#6B6B7B]"> / bulan</span>
            </div>
            <p className="font-sans text-sm text-[#4A4A5A] mb-8">Untuk usaha rintisan dan single outlet</p>

            <ul className="flex flex-col gap-3 mb-10">
              {[
                '1 outlet',
                'Hingga 200 review / bulan yang dianalisis',
                'Laporan mingguan otomatis (PDF + ringkasan singkat)',
                '6 dimensi analisis lengkap',
                'Alert otomatis untuk isu kritis',
                'Trial 14 hari gratis',
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <svg className="w-4 h-4 text-terra mt-0.5 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span className="font-sans text-sm text-[#4A4A5A]">{f}</span>
                </li>
              ))}
            </ul>

            <WaitingListForm />
            <p className="font-sans text-xs text-[#9A9AAA] mt-3">
              Tanpa kartu kredit · Bisa upgrade / downgrade kapan saja
            </p>
          </div>
        </div>
      </section>

      {/* ── REASSURANCE ── */}
      <section className="py-24 px-6 bg-navy">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag">Tidak perlu jago data</span>
          <h2 className="font-serif text-4xl font-bold text-cream-50 mb-6">
            Tidak perlu jadi ahli data untuk pakai Logia.
          </h2>
          <p className="font-sans text-cream-200 leading-relaxed mb-4">
            Laporan Logia ditulis dalam bahasa Indonesia yang lugas — bukan jargon analitik. Tidak ada grafik yang membingungkan. Tidak ada angka yang harus kamu interpretasikan sendiri.
          </p>
          <p className="font-sans text-cream-100 font-semibold text-lg mb-10">
            Kamu cukup baca, ambil keputusan, dan jalankan.
          </p>
          <a href="/" className="btn-terra">
            Lihat Semua Fitur →
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
