import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

import { siteConfig } from '@fmh/config';
import { Card, CardContent, Button, Input, Textarea } from '@fmh/ui';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Fr. McLaughlin Hospital. Find our address, phone number, email, and hours of operation.',
};

export default function ContactPage() {
  return (
    <div className="container-main section-padding">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">Get In Touch</p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900">Contact Us</h1>
        <p className="mt-4 text-lg text-neutral-600">
          We&apos;re here to help. Reach out to us with any questions or concerns.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-neutral-900">Get in Touch</h2>

          <div className="space-y-4">
            <Card>
              <CardContent className="flex items-start gap-4 p-4">
                <div className="rounded-lg bg-primary-50 p-2.5">
                  <Phone className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">Phone</p>
                  <p className="text-sm text-neutral-600">{siteConfig.contact.phone}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-4">
                <div className="rounded-lg bg-primary-50 p-2.5">
                  <Mail className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">Email</p>
                  <p className="text-sm text-neutral-600">{siteConfig.contact.email}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-4">
                <div className="rounded-lg bg-primary-50 p-2.5">
                  <MapPin className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">Address</p>
                  <p className="text-sm text-neutral-600">{siteConfig.contact.address}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-4">
                <div className="rounded-lg bg-primary-50 p-2.5">
                  <Clock className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">Hours</p>
                  <p className="text-sm text-neutral-600">
                    Emergency Department: 24/7
                    <br />
                    Main Reception: Mon–Fri 7 AM – 8 PM
                    <br />
                    Weekends & Holidays: 8 AM – 5 PM
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <Card>
            <CardContent className="p-6">
              <h2 className="mb-6 text-2xl font-semibold text-neutral-900">Send a Message</h2>
              <form className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="First Name" placeholder="John" required />
                  <Input label="Last Name" placeholder="Doe" required />
                </div>
                <Input label="Email Address" type="email" placeholder="john@example.com" required />
                <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" />
                <Input label="Subject" placeholder="General Inquiry" required />
                <Textarea
                  label="Message"
                  placeholder="How can we help you?"
                  rows={5}
                  required
                />
                <Button type="submit" variant="primary" className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
