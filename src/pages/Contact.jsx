import PageWrapper from '../components/common/PageWrapper.jsx';
import PageBanner from '../components/common/PageBanner.jsx';
import ContactInfo from '../components/contact/ContactInfo.jsx';
import EnquiryForm from '../components/contact/EnquiryForm.jsx';

export default function Contact() {
  return (
    <PageWrapper>
      <PageBanner title="Contact Us" text="Call, message or visit. We reply quickly." />
      <section className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 md:grid-cols-2">
          <ContactInfo />
          <EnquiryForm />
        </div>
      </section>
    </PageWrapper>
  );
}
