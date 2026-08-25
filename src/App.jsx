import { useState, useEffect } from 'react';
import Header from './components/Header';
import Services from './components/Services';
import Technology from './components/Technology';
import AiVisuals from './components/AiVisuals';
import Partners from './components/Partners';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import InteractiveEffects from './components/InteractiveEffects';
import ScrollProgress from './components/ScrollProgress';
import FloatingActionButton from './components/FloatingActionButton';
import ParallaxSection from './components/ParallaxSection';
import AnimatedCounter from './components/AnimatedCounter';
import LoadingSpinner from './components/LoadingSpinner';
import Tooltip from './components/Tooltip';
import { heroImage, services, technologies, aiImages, partners, testimonials } from './data/content';


function App() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const animatedItems = document.querySelectorAll('.animate');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleNavClick = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Unable to send message');
      }

      setStatus('Thank you! Your message has been sent.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus('Unable to send message. Please try again later.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ScrollProgress />
      <InteractiveEffects />
      <Header onNavigate={handleNavClick} heroImage={heroImage} theme={theme} setTheme={setTheme} />
      <div className="content-wrapper">
        <div className="container">
          <Services services={services} />
          <Technology technologies={technologies} />
          <Partners partners={partners} />
          <WhyChoose />
          <Testimonials testimonials={testimonials} />
          <AiVisuals aiImages={aiImages} />
          <About />
          <ContactForm form={form} loading={loading} status={status} onChange={handleChange} onSubmit={handleSubmit} />
        </div>
      </div>
      <Footer />
      <FloatingActionButton />
    </>
  );
}

export default App;

