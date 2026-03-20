import type { Metadata } from 'next';

import { Heart, Target, Eye, CheckCircle } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Fr. McLaughlin Hospital in Somolu, Lagos – our mission, values, and commitment to providing compassionate healthcare to our community.',
};

export default function AboutPage() {
  return (
    <div className="container-main section-padding">
      {/* Hero */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">About Us</p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900 sm:text-5xl">About Fr. McLaughlin Hospital</h1>
        <p className="mt-4 text-lg text-neutral-600">
          Providing compassionate, world-class healthcare to the Somolu community and beyond.
        </p>
      </div>

      {/* Image section */}
      <div className="mt-12 overflow-hidden rounded-2xl">
        <Image
          src="/images/hospital/outside-view.jpeg"
          alt="Fr. McLaughlin Hospital building"
          width={1200}
          height={500}
          className="w-full h-64 sm:h-80 md:h-96 object-cover"
          priority
          sizes="(max-width: 1280px) 100vw, 1200px"
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI1MDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzBhOTdhNyIvPjwvc3ZnPg=="
        />
      </div>

      {/* Content */}
      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <div>
          <div className="prose-content">
            <p className="text-lg leading-relaxed">
              Fr. McLaughlin Hospital is dedicated to serving our community with
              compassionate, high-quality healthcare. Located at 6, Efon Alaye Street,
              Somolu, Lagos, we provide round-the-clock medical care with a focus on
              accessibility, affordability, and excellence.
            </p>
            <p>
              Our hospital is equipped with modern medical facilities and staffed by
              experienced healthcare professionals who are committed to the well-being
              of every patient. From general consultations to surgical procedures, our
              comprehensive services are designed to meet the diverse healthcare needs of our community.
            </p>
          </div>

          {/* Values */}
          <div className="mt-10 space-y-4">
            {[
              { icon: Heart, text: 'Compassion – We treat every patient with empathy and kindness.' },
              { icon: CheckCircle, text: 'Excellence – We pursue the highest standards of clinical quality.' },
              { icon: CheckCircle, text: 'Integrity – We are honest, ethical, and transparent in all we do.' },
              { icon: CheckCircle, text: 'Affordability – Quality healthcare accessible to everyone.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-start gap-3">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-primary-500" />
                  <p className="text-neutral-700">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mission & Vision cards */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-primary-50 p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900">Our Mission</h2>
            </div>
            <p className="text-neutral-700 leading-relaxed">
              To provide exceptional healthcare services with compassion, respect, and
              a commitment to the well-being of every patient and their family. We strive
              to make quality healthcare accessible and affordable to all.
            </p>
          </div>

          <div className="rounded-2xl bg-secondary-50 p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary-500 text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900">Our Vision</h2>
            </div>
            <p className="text-neutral-700 leading-relaxed">
              To be the most trusted healthcare provider in our community, recognized for
              clinical excellence, innovation, and patient-centered care that transforms lives.
            </p>
          </div>

          {/* Image grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/hospital/pharmacy.jpeg"
                alt="Hospital pharmacy"
                width={300}
                height={200}
                className="h-40 w-full object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
                placeholder="blur"
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
              />
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src="/images/hospital/equipment-store.jpeg"
                alt="Medical equipment"
                width={300}
                height={200}
                className="h-40 w-full object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
                placeholder="blur"
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
