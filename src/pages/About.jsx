import PageWrapper from '../components/common/PageWrapper.jsx';
import PageBanner from '../components/common/PageBanner.jsx';
import OwnerCard from '../components/about/OwnerCard.jsx';
import StorySection from '../components/about/StorySection.jsx';
import ValuesGrid from '../components/about/ValuesGrid.jsx';

export default function About() {
  return (
    <PageWrapper>
      <PageBanner title="About Us" text="Meet the person behind Sunita Tours and Travel." />
      <section className="px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <OwnerCard />
        </div>
      </section>
      <section className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <StorySection />
          <ValuesGrid />
        </div>
      </section>
    </PageWrapper>
  );
}
