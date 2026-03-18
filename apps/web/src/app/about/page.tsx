import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Fr. McLaughlin Hospital, our history, mission, and dedicated team of healthcare professionals.',
};

export default function AboutPage() {
  return (
    <div className="container-main section-padding">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">About Us</p>
        <h1 className="mt-2 text-4xl font-bold text-neutral-900">About Fr. McLaughlin Hospital</h1>
        <div className="prose-content mt-8">
          <p>
            Fr. McLaughlin Hospital has been serving our community with compassionate,
            world-class healthcare for over five decades. Founded on the principles of
            care, dignity, and excellence, we continue to grow and evolve to meet the
            changing needs of the patients we serve.
          </p>

          <h2>Our Mission</h2>
          <p>
            To provide exceptional healthcare services with compassion, respect, and
            a commitment to the well-being of every patient and their family.
          </p>

          <h2>Our Vision</h2>
          <p>
            To be the most trusted healthcare provider in the region, recognized for
            clinical excellence, innovation, and patient-centered care.
          </p>

          <h2>Our Values</h2>
          <ul>
            <li><strong>Compassion</strong> – We treat every patient with empathy and kindness.</li>
            <li><strong>Excellence</strong> – We pursue the highest standards of clinical quality.</li>
            <li><strong>Integrity</strong> – We are honest, ethical, and transparent in all we do.</li>
            <li><strong>Innovation</strong> – We embrace new technologies and approaches to improve care.</li>
            <li><strong>Teamwork</strong> – We collaborate across disciplines for the best outcomes.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
