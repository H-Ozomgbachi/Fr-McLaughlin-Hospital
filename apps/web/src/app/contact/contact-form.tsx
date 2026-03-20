'use client';

import { type FormEvent, useState } from 'react';

import { Send } from 'lucide-react';

import { siteConfig } from '@fmh/config';
import { Button, Card, CardContent, Input, Textarea } from '@fmh/ui';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const firstName = (data.get('firstName') as string).trim();
    const lastName = (data.get('lastName') as string).trim();
    const email = (data.get('email') as string).trim();
    const phone = (data.get('phone') as string).trim();
    const subject = (data.get('subject') as string).trim();
    const message = (data.get('message') as string).trim();

    const body = [
      `Name: ${firstName} ${lastName}`,
      email ? `Email: ${email}` : '',
      phone ? `Phone: ${phone}` : '',
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const mailto = `mailto:${encodeURIComponent(siteConfig.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <Card className="shadow-lg">
        <CardContent className="p-6 sm:p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
            <Send className="h-6 w-6 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-neutral-900">Opening Your Email</h2>
          <p className="mt-2 text-neutral-600">
            Your email client should open with the message pre-filled.
            Just hit send!
          </p>
          <p className="mt-4 text-sm text-neutral-500">
            If your email client didn&apos;t open, you can email us directly at{' '}
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-medium text-primary-600 hover:text-primary-700"
            >
              {siteConfig.contact.email}
            </a>
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-6 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
          >
            Send another message
          </button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardContent className="p-6 sm:p-8">
        <h2 className="mb-6 text-2xl font-semibold text-neutral-900">Send a Message</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="firstName" label="First Name" placeholder="John" required />
            <Input name="lastName" label="Last Name" placeholder="Doe" required />
          </div>
          <Input name="email" label="Email Address" type="email" placeholder="john@example.com" required />
          <Input name="phone" label="Phone Number" type="tel" placeholder="+234 800 000 0000" />
          <Input name="subject" label="Subject" placeholder="General Inquiry" required />
          <Textarea
            name="message"
            label="Message"
            placeholder="How can we help you?"
            rows={5}
            required
          />
          <Button type="submit" variant="primary" className="w-full h-12 text-base">
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
