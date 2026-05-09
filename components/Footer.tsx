import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy text-cream-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <span className="font-serif text-2xl font-bold text-cream-50 block mb-4">Logia</span>
            <p className="font-sans text-sm text-cream-200 leading-relaxed max-w-xs">
              Platform market intelligence untuk bisnis kuliner Indonesia. Review jadi insight, insight jadi tindakan.
            </p>
          </div>
          <div>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-terra mb-4">Produk</p>
            <ul className="space-y-3">
              {[
                { label: 'Fitur', href: '/#fitur' },
                { label: 'Harga', href: '/#harga' },
                { label: 'Usaha Rintisan', href: '/for-solopreneur' },
                { label: 'Brand Multi-Cabang', href: '/for-brands' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="font-sans text-sm text-cream-300 hover:text-cream-50 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-sans text-xs font-semibold tracking-widest uppercase text-terra mb-4">Lainnya</p>
            <ul className="space-y-3">
              {[
                { label: 'FAQ', href: '/#faq' },
                { label: 'Kontak', href: 'mailto:halo@logia.id' },
                { label: 'Kebijakan Privasi', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="font-sans text-sm text-cream-300 hover:text-cream-50 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-400 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream-300">
            © 2025 Logia. Dibuat dengan sepenuh hati di Indonesia.
          </p>
          <p className="font-sans text-xs text-cream-300">
            Data tersimpan aman · Tidak dibagikan ke pihak ketiga
          </p>
        </div>
      </div>
    </footer>
  )
}
