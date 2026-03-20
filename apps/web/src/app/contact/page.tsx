import type { Metadata } from 'next';

import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

import { siteConfig } from '@fmh/config';
import { Card, CardContent } from '@fmh/ui';

import { ContactForm } from './contact-form';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Fr. McLaughlin Hospital at 6, Efon Alaye Street, Somolu, Lagos. Call +2348188449758. Open 24 hours.',
};

export default function ContactPage() {
  return (
    <div className="container-main section-padding">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">Get In Touch</p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900">Contact Us</h1>
        <p className="mt-4 text-lg text-neutral-600">
          We&apos;re here to help. Reach out to us with any questions or to schedule a visit.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-neutral-900">Get in Touch</h2>

          <div className="space-y-4">
            <Card>
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-xl bg-primary-50 p-3">
                  <Phone className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Phone</p>
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-xl bg-primary-50 p-3">
                  <Mail className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Email</p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-xl bg-primary-50 p-3">
                  <MapPin className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Address</p>
                  <p className="text-sm text-neutral-600">{siteConfig.contact.address}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-5">
                <div className="rounded-xl bg-green-50 p-3">
                  <Clock className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">Hours</p>
                  <p className="text-sm font-medium text-green-600">
                    Open 24 Hours, 7 Days a Week
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hospital image */}
          <div className="overflow-hidden rounded-2xl">
            <Image
              src="/images/hospital/outside-view.jpeg"
              alt="Fr. McLaughlin Hospital"
              width={600}
              height={300}
              className="w-full h-48 object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMGE5N2E3Ii8+PC9zdmc+"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
