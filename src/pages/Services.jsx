import PageWrapper from '../components/common/PageWrapper.jsx';
import PageBanner from '../components/common/PageBanner.jsx';
import ServicesGrid from '../components/home/ServicesGrid.jsx';
import ExtraordinarySection from '../components/home/ExtraordinarySection.jsx';

export default function Services() {
  return (
    <PageWrapper>
      <PageBanner title="Our Services" text="Eight ways we make your trip easier." />
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <ServicesGrid />
        </div>
      </section>
      <ExtraordinarySection
        title="Not sure what you need?"
        text="Describe your trip and we will tell you the steps."
        showStats={false}
      />
    </PageWrapper>
  );
}
