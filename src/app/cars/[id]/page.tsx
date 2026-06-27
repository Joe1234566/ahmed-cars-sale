import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCarById, getSimilarCars, cars } from '@/data/cars';
import CarDetailClient from './CarDetailClient';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return cars.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) return {};
  return {
    title: `${car.year} ${car.make} ${car.model} | معرض أحمد الصبحي للسيارات`,
    description: car.descriptionAr,
    openGraph: {
      title: `${car.year} ${car.make} ${car.model}`,
      description: car.descriptionAr,
      images: car.images[0] ? [car.images[0]] : [],
    },
  };
}

export default async function CarDetailPage({ params }: Props) {
  const { id } = await params;
  const car = getCarById(id);
  if (!car) notFound();
  const similar = getSimilarCars(car);
  return <CarDetailClient car={car} similar={similar} />;
}
