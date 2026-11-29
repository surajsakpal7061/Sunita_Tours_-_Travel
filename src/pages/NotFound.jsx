import PageWrapper from '../components/common/PageWrapper.jsx';
import Button from '../components/common/Button.jsx';

export default function NotFound() {
  return (
    <PageWrapper>
      <section className="px-5 py-32 text-center">
        <h1 className="mb-3 text-6xl font-extrabold text-navy">Page not found</h1>
        <p className="mb-8 text-mute">The page you are looking for does not exist.</p>
        <Button to="/">Back to home</Button>
      </section>
    </PageWrapper>
  );
}
