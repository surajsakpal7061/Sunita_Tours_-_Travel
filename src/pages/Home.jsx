import PageWrapper from '../components/common/PageWrapper.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import HeroSlider from '../components/home/HeroSlider.jsx';
import ImageCrawler from '../components/home/ImageCrawler.jsx';
import ServicesGrid from '../components/home/ServicesGrid.jsx';
import ExploreIndia from '../components/home/ExploreIndia.jsx';
import ExtraordinarySection from '../components/home/ExtraordinarySection.jsx';

export default function Home() {
  return (
    <PageWrapper>
      <HeroSlider />
      <ImageCrawler />
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="What we do"
            title="Our Travel Services"
            text="Everything you need before you fly, handled under one roof."
          />
          <ServicesGrid />
        </div>
      </section>
      <ExploreIndia />
      <ExtraordinarySection />
    </PageWrapper>
  );
}
