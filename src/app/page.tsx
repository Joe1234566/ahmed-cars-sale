import Hero from '@/components/home/Hero';
import LatestCars from '@/components/home/LatestCars';
import TrustSection from '@/components/home/TrustSection';
import SellBand from '@/components/home/SellBand';

export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestCars />
      <TrustSection />
      <SellBand />
    </>
  );
}
