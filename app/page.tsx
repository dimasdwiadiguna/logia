import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WaitingListForm from '@/components/WaitingListForm'

const features = [
  {
    number: '01',
    title: 'Klasifikasi 6 Dimensi',
    desc: 'Setiap review otomatis dipetakan ke Rasa, Porsi, Harga, Kemasan, Pelayanan, dan Kebersihan — karena pelanggan tidak selalu menulis review yang rapi.',
  },
  {
    number: '02',
    title: 'Laporan Mingguan Otomatis',
    desc: 'Setiap Senin pagi, laporan masuk ke email dan dashboard-mu. Apa yang berjalan baik, apa yang bermasalah, dan 5 tindakan konkret untuk minggu ini.',
  },
  {
    number: '03',
    title: 'Analisis Kontradiksi',
    desc: 'Review yang saling bertentangan tidak diabaikan. Logia menginvestigasi — apakah beda menu, beda waktu, atau beda platform?',
  },
  {
    number: '04',
    title: 'Temporal Analysis',
    desc: 'Tahu kapan masalah muncul sama pentingnya dengan tahu masalah apa yang muncul. Logia membaca tren 7 hari, 30 hari, dan lebih dari sebulan.',
  },
  {
    number: '05',
    title: 'Menu Performance',
    desc: 'Untuk setiap menu yang mendapat minimal 3 review, Logia menyajikan status: OK, Perlu Perhatian, atau KRITIS.',
  },
  {
    number: '06',
    title: 'Critical Alerts',
    desc: 'Beberapa isu tidak bisa menunggu laporan mingguan. Alert segera untuk food safety, keluhan masif, dan potensi viral negatif.',
  },
]

const pricingPlans = [
  {
    badge: 'Mulai',
    color: 'bg-warm-100',
    badgeColor: 'text-[#2A7A4A] bg-[#E8F5EE]',
    price: 'Rp 149.000',
    period: '/ bulan',
    desc: 'Untuk usaha rintisan dan single outlet',
    features: [
      '1 outlet',
      'Hingga 200 review / bulan',
      'Laporan mingguan otomatis (PDF)',
      '6 dimensi analisis',
      'Alert isu kritis',
    ],
    notIncluded: ['Analisis multi-outlet', 'Perbandingan antar cabang'],
    cta: 'Mulai Trial Gratis',
    highlight: false,
  },
  {
    badge: 'Tumbuh',
    color: 'bg-navy',
    badgeColor: 'text-cream-50 bg-navy-400',
    price: 'Rp 399.000',
    period: '/ bulan',
    desc: 'Untuk 2–3 outlet yang sudah ramai',
    features: [
      'Hingga 3 outlet',
      'Review tidak terbatas',
      'Semua fitur paket Mulai',
      'Analisis kontradiksi & temporal penuh',
      'Menu performance analysis',
      'Dashboard web + export CSV',
    ],
    notIncluded: [],
    cta: 'Mulai Trial Gratis',
    highlight: true,
  },
  {
    badge: 'Brand',
    color: 'bg-warm-100',
    badgeColor: 'text-navy bg-navy-100',
    price: 'Rp 999.000',
    period: '/ bulan',
    desc: 'Untuk brand dengan 4–15 outlet',
    features: [
      'Hingga 15 outlet',
      'Review tidak terbatas',
      'Semua fitur paket Tumbuh',
      'Perbandingan performa antar cabang',
      'Laporan konsolidasi brand-level',
      'Onboarding 1-on-1',
    ],
    notIncluded: [],
    cta: 'Hubungi Kami',
    highlight: false,
  },
]

const faqs = [
  {
    q: 'Apakah saya perlu install software?',
    a: 'Tidak. Logia sepenuhnya berbasis web. Cukup browser, langsung bisa dipakai.',
  },
  {
    q: 'Apakah Logia legal untuk mengumpulkan review?',
    a: 'Logia memproses data publik sesuai dengan kebijakan penggunaan platform. Kami tidak menyimpan data pribadi reviewer.',
  },
  {
    q: 'Berapa lama setup pertama?',
    a: 'Rata-rata 10 menit. Kamu cukup daftarkan nama resto dan outlet-mu, kami yang urus sisanya.',
  },
  {
    q: 'Bagaimana kalau review saya sedikit?',
    a: 'Logia tetap bekerja. Kami catat keterbatasan data dan analisis dilakukan pada data yang tersedia.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-navy/5 rounded-full blur-3xl -translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-terra/8 rounded-full blur-3xl translate-x-[-30%] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative">
          <div className="inline-block mb-6">
            <span className="section-tag">Coming Soon · Batch Pertama</span>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-navy leading-tight mb-8 max-w-4xl">
            Tahu persis apa yang pelanggan bicarakan.{' '}
            <em className="text-terra not-italic">Sebelum terlambat.</em>
          </h1>

          <p className="font-sans text-lg md:text-xl text-[#4A4A5A] leading-relaxed mb-10 max-w-2xl">
            Logia mengumpulkan ribuan review GoFood dan Google Maps restoranmu — lalu mengubahnya jadi laporan mingguan yang langsung bisa ditindaklanjuti. Tanpa ribet. Tanpa nebak-nebak.
          </p>

          <div id="waiting-list" className="flex flex-col gap-4 mb-16">
            <WaitingListForm />
            <p className="font-sans text-xs text-[#9A9AAA]">
              Gratis · Tidak perlu kartu kredit · Slot terbatas untuk batch pertama
            </p>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-8 md:gap-16">
            {[
              { num: '14 hari', label: 'Trial gratis' },
              { num: '10 menit', label: 'Setup awal' },
              { num: '6 dimensi', label: 'Analisis review' },
              { num: '5 tindakan', label: 'Konkret tiap minggu' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-serif text-2xl font-bold text-navy">{s.num}</p>
                <p className="font-sans text-sm text-[#6B6B7B]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="py-24 px-6 bg-navy">
        <div className="max-w-5xl mx-auto">
          <span className="section-tag">Kenapa ini penting</span>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream-50 leading-tight mb-6">
                Kamu buka restoran untuk masak, bukan untuk baca 300 review.
              </h2>
              <p className="font-sans text-cream-200 leading-relaxed mb-4">
                Tapi review itu ada. Setiap hari. Di GoFood. Di Google Maps.
              </p>
              <p className="font-sans text-cream-200 leading-relaxed mb-4">
                Ada yang memuji nasinya. Ada yang komplain kemasannya bocor. Ada yang bilang mahal, ada yang bilang worth it.
              </p>
              <p className="font-sans text-cream-100 leading-relaxed font-medium">
                Masalahnya — kamu tidak punya waktu membacanya semua. Dan kalau kamu tidak membacanya, kamu tidak tahu apa yang harus diperbaiki.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { icon: '📱', text: 'Review masuk tiap hari dari dua platform berbeda' },
                { icon: '⏰', text: 'Tidak ada waktu untuk membaca semuanya manual' },
                { icon: '📉', text: 'Rating turun tapi kamu tidak tahu kenapa' },
                { icon: '🔄', text: 'Komplain yang sama terus berulang tanpa disadari' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-4 bg-navy-600 rounded-2xl p-5">
                  <span className="text-2xl">{item.icon}</span>
                  <p className="font-sans text-cream-200 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-tag">Cara kerja</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy">Simpel, bukan berarti sederhana.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Hubungkan outlet-mu',
                desc: 'Daftarkan nama resto dan outlet-mu. Logia mulai memantau GoFood dan Google Maps secara otomatis.',
                bg: 'bg-warm-100',
              },
              {
                step: '2',
                title: 'AI kami membaca semua review',
                desc: 'Setiap review diklasifikasikan — rasa, porsi, harga, kemasan, pelayanan, kebersihan. Tidak ada yang terlewat.',
                bg: 'bg-navy',
                dark: true,
              },
              {
                step: '3',
                title: 'Terima laporan tiap Senin pagi',
                desc: 'Apa yang berjalan baik, apa yang perlu diperbaiki, dan 5 tindakan konkret untuk 7 hari ke depan.',
                bg: 'bg-warm-100',
              },
            ].map((s) => (
              <div key={s.step} className={`${s.bg} rounded-4xl p-8 flex flex-col`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-6 font-serif font-bold text-lg ${s.dark ? 'bg-terra text-white' : 'bg-navy text-cream-50'}`}>
                  {s.step}
                </div>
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

      {/* ── FEATURES ── */}
      <section id="fitur" className="py-24 px-6 bg-warm-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-tag">Fitur</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
              Bukan sekadar rekapitulasi bintang.
            </h2>
            <p className="font-sans text-[#4A4A5A] max-w-xl mx-auto leading-relaxed">
              Analisis mendalam yang benar-benar berguna untuk operasional harianmu.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.number} className="bg-white rounded-3xl p-7 border border-warm-200 hover:border-navy/20 hover:shadow-md transition-all duration-200">
                <p className="font-serif text-4xl font-bold text-warm-200 mb-4">{f.number}</p>
                <h3 className="font-serif text-lg font-bold text-navy mb-3">{f.title}</h3>
                <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-tag">Kata mereka</span>
            <h2 className="font-serif text-4xl font-bold text-navy">Early tester bicara.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-warm-100 rounded-4xl p-10">
              <p className="font-serif text-xl text-navy leading-relaxed mb-8 italic">
                &ldquo;Saya baru sadar kemasan es krim saya sering bocor setelah Logia kasih alert. Sudah 3 minggu tidak ada komplain kemasan lagi.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center">
                  <span className="font-serif font-bold text-navy text-lg">E</span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-navy text-sm">Pemilik Es Krim Artisan</p>
                  <p className="font-sans text-xs text-[#6B6B7B]">Bandung · Early Tester</p>
                </div>
              </div>
            </div>

            <div className="bg-navy rounded-4xl p-10">
              <p className="font-serif text-xl text-cream-50 leading-relaxed mb-8 italic">
                &ldquo;Laporan Logia lebih berguna dari meeting bulanan tim saya. To the point, ada datanya.&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cream/10 rounded-full flex items-center justify-center">
                  <span className="font-serif font-bold text-cream-50 text-lg">B</span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-cream-50 text-sm">Brand Manager, Jaringan Warung Mie</p>
                  <p className="font-sans text-xs text-cream-300">Jakarta · Early Tester</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="harga" className="py-24 px-6 bg-warm-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6">
            <span className="section-tag">Harga</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">
              Harga yang adil untuk semua skala usaha.
            </h2>
            <p className="font-sans text-[#4A4A5A] max-w-lg mx-auto leading-relaxed">
              UMKM dan brand besar punya kebutuhan berbeda. Kami tidak ingin memaksa warung kecil bayar harga enterprise.
            </p>
          </div>

          {/* All plans include */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['Trial 14 hari gratis', 'Tanpa kartu kredit', 'Upgrade / downgrade kapan saja', 'Data tersimpan aman'].map((item) => (
              <span key={item} className="font-sans text-xs text-navy bg-navy/8 px-4 py-2 rounded-full">
                ✓ {item}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {pricingPlans.map((plan) => (
              <div
                key={plan.badge}
                className={`${plan.color} rounded-4xl p-8 flex flex-col ${plan.highlight ? 'ring-2 ring-terra/30 shadow-xl' : ''}`}
              >
                {plan.highlight && (
                  <div className="text-center mb-4">
                    <span className="font-sans text-xs font-bold tracking-wider uppercase text-terra bg-terra/10 px-3 py-1 rounded-full">
                      Paling Populer
                    </span>
                  </div>
                )}
                <span className={`font-sans text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full self-start mb-6 ${plan.badgeColor}`}>
                  {plan.badge}
                </span>
                <div className="mb-2">
                  <span className={`font-serif text-4xl font-bold ${plan.highlight ? 'text-cream-50' : 'text-navy'}`}>
                    {plan.price}
                  </span>
                  <span className={`font-sans text-sm ${plan.highlight ? 'text-cream-300' : 'text-[#6B6B7B]'}`}>
                    {plan.period}
                  </span>
                </div>
                <p className={`font-sans text-sm mb-8 ${plan.highlight ? 'text-cream-200' : 'text-[#4A4A5A]'}`}>
                  {plan.desc}
                </p>
                <ul className="flex flex-col gap-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-terra-light' : 'text-terra'}`} viewBox="0 0 16 16" fill="none">
                        <path d="M3 8l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className={`font-sans text-sm ${plan.highlight ? 'text-cream-100' : 'text-[#4A4A5A]'}`}>{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-3 opacity-40">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#9A9AAA]" viewBox="0 0 16 16" fill="none">
                        <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      <span className={`font-sans text-sm ${plan.highlight ? 'text-cream-200' : 'text-[#6B6B7B]'}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#waiting-list"
                  className={`text-center py-4 rounded-full font-sans font-medium text-sm transition-all duration-200 ${
                    plan.highlight
                      ? 'bg-terra text-white hover:bg-terra-dark'
                      : 'bg-navy text-cream-50 hover:bg-navy-600'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>

          {/* Enterprise */}
          <div className="bg-warm-100 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-sans text-xs font-bold tracking-widest uppercase text-[#6B6B7B]">Enterprise</span>
              <h3 className="font-serif text-2xl font-bold text-navy mt-1 mb-2">Harga Custom</h3>
              <p className="font-sans text-sm text-[#4A4A5A]">
                Untuk jaringan 15+ outlet, franchisor, atau holding F&B — integrasi API, white-label, dedicated analyst.
              </p>
            </div>
            <a href="mailto:halo@logia.id" className="btn-outline whitespace-nowrap text-sm">
              Hubungi untuk Demo →
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="section-tag">FAQ</span>
            <h2 className="font-serif text-4xl font-bold text-navy">Pertanyaan yang sering muncul.</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-warm-100 rounded-3xl p-7">
                <h3 className="font-serif text-lg font-bold text-navy mb-3">{faq.q}</h3>
                <p className="font-sans text-sm text-[#4A4A5A] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-6 bg-navy">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-tag">Mulai sekarang</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream-50 leading-tight mb-6">
            Jangan tunggu ada keluhan yang viral dulu.
          </h2>
          <p className="font-sans text-cream-200 leading-relaxed mb-10 max-w-xl mx-auto">
            Review pelangganmu hari ini bisa jadi masalah besarmu minggu depan — kalau kamu tidak tahu ada apa.
          </p>
          <div className="flex flex-col items-center gap-4">
            <WaitingListForm dark />
            <p className="font-sans text-xs text-cream-300">
              Gratis · Tidak ada komitmen · Laporan pertama dalam 7 hari
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
