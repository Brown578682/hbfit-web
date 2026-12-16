import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CORE_VALUES } from '@/lib/coreValues'

export const metadata: Metadata = {
  title: 'About Us | Honor Bound FIT',
  description:
    'Founded by U.S. Marine Corps combat veterans, Honor Bound FIT forges capable, mission-ready individuals—physically, mentally, and morally.',
}

export default function AboutPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[480px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/Rich-Keith-Square.jpg"
          alt="Rich and Keith — Honor Bound FIT founders"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="font-montserrat text-sm tracking-[0.25em] uppercase text-zinc-400 mb-3">
            Honor Bound FIT
          </p>
          <h1 className="font-montserrat font-black text-5xl md:text-7xl uppercase tracking-tight mb-6">
            About Us
          </h1>
          <p className="font-lora text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl mx-auto italic">
            Founded by U.S. Marine Corps combat veterans, our mission is to forge capable,
            mission-ready individuals—physically, mentally, and morally.
          </p>
        </div>
      </section>

      {/* Mission + Address */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-1 bg-white mx-auto mb-8" />
          <h2 className="font-montserrat font-black text-3xl md:text-4xl uppercase tracking-wide mb-6">
            Our Mission
          </h2>
          <p className="font-lora text-lg md:text-xl text-zinc-300 leading-relaxed mb-10 max-w-3xl mx-auto">
            Founded by U.S. Marine Corps combat veterans, our mission is to forge capable,
            mission-ready individuals—physically, mentally, and morally.
          </p>
          <p className="font-montserrat text-sm tracking-widest uppercase text-zinc-500">
            📍 45 Centreport Parkway, Suite 137 · Fredericksburg, VA
          </p>
        </div>
      </section>



      {/* Core Values */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-montserrat text-xs tracking-[0.25em] uppercase text-zinc-500 mb-3">
              What We Stand For
            </p>
            <h2 className="font-montserrat font-black text-3xl md:text-4xl uppercase tracking-wide">
              Our 14 Core Values
            </h2>
            <div className="w-16 h-1 bg-white mx-auto mt-6" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CORE_VALUES.map((value, i) => (
              <div
                key={i}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-600 transition-colors duration-200"
              >
                <span className="font-montserrat font-black text-4xl text-zinc-700 leading-none block mb-3">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-lora text-zinc-300 text-sm leading-relaxed">{value.title}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/core-values"
              className="font-montserrat uppercase tracking-widest text-sm border border-white text-white px-8 py-3 inline-block hover:bg-white hover:text-black transition-colors duration-200"
            >
              Explore Core Values in Depth →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
