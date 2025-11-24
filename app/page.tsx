import HeroSection from '@/components/HeroSection';
import ServicesTeaser from '@/components/ServicesTeaser';
import ClientLayout from '@/components/ClientLayout';

export default function Home() {
  return (
    <ClientLayout>
      <HeroSection />
      <ServicesTeaser />
    </ClientLayout>
  );
}
