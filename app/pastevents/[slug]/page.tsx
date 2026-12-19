import { notFound } from 'next/navigation';
import { PAST_EVENTS } from '@/data/pastEvents';
import PastEventDetailClient from './PastEventDetailClient';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return PAST_EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = PAST_EVENTS.find((e) => e.slug === slug);
  if (!event) return {};
  return {
    title: `${event.title} | DCG`,
    description: event.overview,
    alternates: { canonical: `https://djsconsulting.app/pastevents/${event.slug}` },
    openGraph: {
      title: `${event.title} | DCG`,
      description: event.overview,
      url: `https://djsconsulting.app/pastevents/${event.slug}`,
      siteName: 'DJSCE Consulting Group',
      type: 'website',
    },
  };
}

export default async function PastEventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = PAST_EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();
  return <PastEventDetailClient event={event} />;
}
