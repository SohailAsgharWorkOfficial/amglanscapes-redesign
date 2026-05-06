import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  ShieldCheck,
  Sprout,
  X
} from 'lucide-react';

import logo from './assets/logo.png';
import heroImage from './assets/hero.jpg';
import beforeImage from './assets/before.jpg';
import afterImage from './assets/after.jpg';
import landscapeImage from './assets/service-landscape.jpg';
import drivewayImage from './assets/service-driveway.jpg';
import patioImage from './assets/service-patio.jpg';
import fencingImage from './assets/service-fencing.jpg';
import turfingImage from './assets/service-turfing.jpg';
import restorationImage from './assets/service-restoration.jpg';

const phone = '0800 654 6036';
const navLinks = ['Home', 'Services', 'About', 'Gallery', 'Contact'];

const services = [
  {
    title: 'Landscape gardening',
    image: landscapeImage,
    text: 'Practical garden planning, tidy preparation and finishes shaped around how the space will be used.'
  },
  {
    title: 'Driveways',
    image: drivewayImage,
    text: 'Vehicle use, levels, drainage, excavation depth and access are checked before the quote is agreed.'
  },
  {
    title: 'Paving/patios',
    image: patioImage,
    text: 'Patio installation planned around levels, falls, drainage, edging and jointing for a clean outdoor finish.'
  },
  {
    title: 'Fencing',
    image: fencingImage,
    text: 'Posts, panels, gravel boards and boundary conditions checked before replacement or repair.'
  },
  {
    title: 'Turfing/artificial grass',
    image: turfingImage,
    text: 'Ground preparation, drainage, edging and joins handled properly for natural or artificial lawn installs.'
  },
  {
    title: 'Restoration work',
    image: restorationImage,
    text: 'Careful repair for tired paving, paths, walls and garden features that need bringing back to life.'
  }
];

const areas = ['Spelthorne', 'Staines', 'Stanwell', 'Stanwell Moor', 'Ashford', 'Sunbury', 'Shepperton', 'nearby areas'];

const faqs = [
  {
    question: 'How much does landscaping cost across Spelthorne and surrounding areas?',
    answer:
      'Costs depend on access, ground conditions, drainage, levels, materials and the finish you want. AMG Landscapes gives a clear quote after discussing the space and checking the practical details.'
  },
  {
    question: 'Can you help with urgent landscaper enquiries?',
    answer:
      'Yes. Call the office or send the form and we will respond as quickly as possible, usually within the hour during working times.'
  },
  {
    question: 'What proof should I check before booking?',
    answer:
      'Check recent project photos, reviews, experience, a written scope and whether the quote explains preparation, drainage and materials clearly.'
  }
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-forest-900/95 text-white shadow-lg backdrop-blur">
      <div className="hidden bg-forest-700 text-sm md:block">
        <div className="container-page flex items-center justify-between px-6 py-2">
          <div className="flex items-center gap-2">
            <Clock size={16} aria-hidden="true" />
            <span>Monday - Saturday 7am - 6pm</span>
          </div>
          <div className="flex items-center gap-6">
            <a className="flex items-center gap-2 transition hover:text-earth-100" href={`tel:${phone.replaceAll(' ', '')}`}>
              <Phone size={16} aria-hidden="true" />
              {phone}
            </a>
            <button className="rounded-full bg-earth-300 px-4 py-1.5 font-bold text-forest-900 transition hover:bg-earth-100" onClick={() => scrollToId('contact')}>
              Get a Free Quote
            </button>
          </div>
        </div>
      </div>

      <nav className="container-page flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <button className="flex items-center gap-3 focus-ring rounded-md" onClick={() => scrollToId('home')} aria-label="AMG Landscapes home">
          <img className="h-12 w-12 rounded-full object-cover ring-2 ring-earth-300/70" src={logo} alt="AMG Landscapes logo" />
          <span className="text-xl font-black tracking-wide">AMG Landscapes</span>
        </button>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <button key={link} className="text-sm font-semibold transition hover:text-earth-100" onClick={() => scrollToId(link.toLowerCase())}>
              {link}
            </button>
          ))}
        </div>

        <button
          className="focus-ring rounded-full border border-white/20 p-2 transition hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-forest-900 px-4 pb-5 lg:hidden">
          <div className="container-page grid gap-2">
            {navLinks.map((link) => (
              <button
                key={link}
                className="rounded-md px-3 py-3 text-left font-semibold transition hover:bg-white/10"
                onClick={() => {
                  setOpen(false);
                  scrollToId(link.toLowerCase());
                }}
              >
                {link}
              </button>
            ))}
            <a className="mt-2 rounded-full bg-earth-300 px-4 py-3 text-center font-bold text-forest-900" href={`tel:${phone.replaceAll(' ', '')}`}>
              Call {phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-forest-900 text-white">
      <div className="absolute inset-0">
        <img className="h-full w-full object-cover opacity-45" src={heroImage} alt="Premium landscaped garden with patio and planting" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/86 to-forest-700/35" />
      </div>
      <div className="container-page relative grid min-h-[760px] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5 text-earth-300">Driveways and patios in Spelthorne</p>
          <h1 className="font-serif text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Outdoor spaces built properly across Spelthorne
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-forest-50 sm:text-xl">
            AMG Landscapes plans each job around access, levels, drainage and how the space will be used. Monty covers Spelthorne and nearby towns for driveways, patios, fencing, turfing and garden work, backed by 15 years experience.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-earth-300 px-7 py-4 font-black text-forest-900 shadow-soft transition hover:-translate-y-1 hover:bg-earth-100" onClick={() => scrollToId('contact')}>
              Get a Free Quote <ArrowRight size={20} aria-hidden="true" />
            </button>
            <a className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 font-bold transition hover:-translate-y-1 hover:bg-white/10" href={`tel:${phone.replaceAll(' ', '')}`}>
              <Phone size={20} aria-hidden="true" /> Call {phone}
            </a>
          </div>
          <div className="mt-10 grid gap-4 text-forest-50 sm:grid-cols-3">
            {['15 years experience', '15+ local areas covered', '5/5 Google reviews'].map((stat) => (
              <div key={stat} className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur">
                <Check className="mb-2 text-earth-300" size={20} aria-hidden="true" />
                <p className="font-bold">{stat}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="ml-auto max-w-md rounded-lg border border-white/15 bg-white/12 p-6 shadow-soft backdrop-blur">
            <ShieldCheck className="mb-5 text-earth-300" size={42} aria-hidden="true" />
            <p className="text-3xl font-black">15 years experience</p>
            <p className="mt-2 text-forest-50">Verified credential, local reviews and practical site planning before every quote.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="container-page">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow">Before & After</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-forest-900 sm:text-5xl">See the finished difference</h2>
          <p className="mt-4 text-lg leading-8 text-stone-600">Real project photos help customers see the preparation, finish and detail before they ask for a quote.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <ProjectImage label="Before" src={beforeImage} />
          <ProjectImage label="After" src={afterImage} />
        </div>
      </div>
    </section>
  );
}

function ProjectImage({ label, src }) {
  return (
    <figure className="group overflow-hidden rounded-lg bg-stone-100 shadow-soft">
      <img className="h-[360px] w-full object-cover transition duration-500 group-hover:scale-105" src={src} alt={`AMG Landscapes project ${label.toLowerCase()}`} />
      <figcaption className="flex items-center justify-between px-5 py-4 font-black text-forest-900">
        <span>{label}</span>
        <Leaf className="text-forest-500" size={20} aria-hidden="true" />
      </figcaption>
    </figure>
  );
}

function Areas() {
  return (
    <section id="about" className="section-pad bg-earth-50">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">Areas we serve</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-forest-900 sm:text-5xl">Landscaper services across Spelthorne and surrounding areas</h2>
          <p className="mt-4 text-lg leading-8 text-stone-600">Including Staines, Stanwell, Stanwell Moor, Ashford, Sunbury and Shepperton, plus nearby towns.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {areas.map((area) => (
            <span key={area} className="rounded-full border border-forest-100 bg-white px-5 py-3 font-bold text-forest-700 shadow-sm">
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-pad bg-forest-900 text-white">
      <div className="container-page">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-earth-300">Our Services</p>
            <h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Explore what we offer</h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-forest-50">Driveways, patios, fencing, turfing and restoration across Spelthorne and surrounding areas.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.title} className="group overflow-hidden rounded-lg bg-white text-forest-900 shadow-soft transition duration-300 hover:-translate-y-2">
              <img className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" src={service.image} alt={service.title} />
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-black text-earth-500">{String(index + 1).padStart(2, '0')}</span>
                  <Sprout className="text-forest-500" size={22} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black">{service.title}</h3>
                <p className="mt-3 leading-7 text-stone-600">{service.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  const stats = [
    ['15+', 'Years experience'],
    ['9+', 'Reviews'],
    ['5', 'Rating'],
    ['16+', 'Areas covered']
  ];

  return (
    <section className="bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="container-page grid gap-4 rounded-lg bg-forest-700 p-5 text-white shadow-soft sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-md border border-white/10 bg-white/10 p-6 text-center">
            <p className="font-serif text-5xl font-bold text-earth-300">{value}</p>
            <p className="mt-2 font-bold">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="section-pad bg-earth-50">
      <div className="container-page rounded-lg bg-forest-900 px-6 py-12 text-center text-white shadow-soft sm:px-10">
        <p className="eyebrow text-earth-300">Ready to get started?</p>
        <h2 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Get a free, no-obligation quote.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-forest-50">We respond within the hour.</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a className="rounded-full border border-white/25 px-7 py-4 font-bold transition hover:bg-white/10" href={`tel:${phone.replaceAll(' ', '')}`}>
            Call {phone}
          </a>
          <button className="rounded-full bg-earth-300 px-7 py-4 font-black text-forest-900 transition hover:bg-earth-100" onClick={() => scrollToId('contact')}>
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ['Get in Touch', "Call us or fill in the form. We'll get back to you fast."],
    ['We Discuss Your Needs', "We'll understand what you need and give you a clear quote."],
    ['We Deliver', 'Work completed to the highest standard. Guaranteed.']
  ];

  return (
    <section className="section-pad bg-white">
      <div className="container-page">
        <div className="mb-10 text-center">
          <p className="eyebrow">How It Works</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-forest-900 sm:text-5xl">Simple, straightforward process</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(([title, text], index) => (
            <article key={title} className="rounded-lg border border-stone-300 bg-earth-50 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-forest-700 text-2xl font-black text-white">{index + 1}</div>
              <h3 className="text-2xl font-black text-forest-900">{title}</h3>
              <p className="mt-3 leading-7 text-stone-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-pad bg-earth-50">
      <div className="container-page max-w-4xl">
        <div className="mb-8 text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-forest-900 sm:text-5xl">Common questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const active = open === index;
            return (
              <div key={faq.question} className="rounded-lg border border-stone-300 bg-white shadow-sm">
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-lg font-black text-forest-900"
                  aria-expanded={active}
                  onClick={() => setOpen(active ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`shrink-0 transition ${active ? 'rotate-180' : ''}`} size={22} aria-hidden="true" />
                </button>
                {active && <p className="px-5 pb-5 leading-7 text-stone-600">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-forest-900 sm:text-5xl">Get a Free Quote</h2>
          <p className="mt-4 text-lg leading-8 text-stone-600">Fill in the form and we'll get back to you today.</p>
          <div className="mt-8 space-y-4 text-forest-900">
            <a className="flex items-center gap-3 font-bold transition hover:text-forest-500" href={`tel:${phone.replaceAll(' ', '')}`}>
              <Phone className="text-earth-500" size={22} aria-hidden="true" /> {phone}
            </a>
            <a className="flex items-center gap-3 font-bold transition hover:text-forest-500" href="mailto:info@amglandscapes.com">
              <Mail className="text-earth-500" size={22} aria-hidden="true" /> info@amglandscapes.com
            </a>
            <p className="flex items-center gap-3 font-bold">
              <MapPin className="text-earth-500" size={22} aria-hidden="true" /> Spelthorne and surrounding areas
            </p>
          </div>
        </div>

        <form className="rounded-lg bg-earth-50 p-5 shadow-soft sm:p-8" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="name" label="Name" required />
            <FormField id="phone" label="Phone" type="tel" required />
            <FormField id="email" label="Email" type="email" />
            <label className="grid gap-2 text-sm font-bold text-forest-900" htmlFor="service">
              Service
              <select id="service" name="service" className="focus-ring rounded-md border border-stone-300 bg-white px-4 py-3 text-stone-800">
                <option>Select a service</option>
                {services.map((service) => (
                  <option key={service.title}>{service.title}</option>
                ))}
                <option>Other</option>
              </select>
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-bold text-forest-900" htmlFor="message">
            Message
            <textarea id="message" name="message" rows="5" required className="focus-ring resize-y rounded-md border border-stone-300 bg-white px-4 py-3 text-stone-800" />
          </label>
          <button className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-700 px-7 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-forest-900 sm:w-auto" type="submit">
            Send Message <Send size={18} aria-hidden="true" />
          </button>
          {sent && <p className="mt-4 rounded-md bg-forest-100 px-4 py-3 font-bold text-forest-700">Thanks. Your message has been received.</p>}
        </form>
      </div>
    </section>
  );
}

function FormField({ id, label, type = 'text', required = false }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-forest-900" htmlFor={id}>
      {label}
      <input id={id} name={id} type={type} required={required} className="focus-ring rounded-md border border-stone-300 bg-white px-4 py-3 text-stone-800" />
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-forest-900 px-4 pb-24 pt-14 text-white sm:px-6 lg:px-8 lg:pb-8">
      <div className="container-page grid gap-10 md:grid-cols-4">
        <div>
          <h2 className="text-2xl font-black">AMG Landscapes</h2>
          <p className="mt-3 leading-7 text-forest-50">Landscaper across Spelthorne and surrounding areas.</p>
        </div>
        <FooterLinks title="Services" links={services.slice(0, 5).map((service) => service.title)} target="services" />
        <FooterLinks title="Company" links={['Services', 'About', 'Contact']} />
        <div>
          <h3 className="font-black">Contact</h3>
          <div className="mt-4 space-y-2 text-forest-50">
            <p>{phone}</p>
            <p>Mobile: 07846511954</p>
            <p>info@amglandscapes.com</p>
            <p>Monday - Saturday 7am - 6pm</p>
          </div>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-sm text-forest-50">
        © 2026 AMG Landscapes. All rights reserved.
      </div>
    </footer>
  );
}

function FooterLinks({ title, links, target }) {
  return (
    <div>
      <h3 className="font-black">{title}</h3>
      <div className="mt-4 grid gap-2">
        {links.map((link) => (
          <button key={link} className="w-fit text-left text-forest-50 transition hover:text-earth-300" onClick={() => scrollToId(target || link.toLowerCase())}>
            {link}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BeforeAfter />
        <Areas />
        <Services />
        <Numbers />
        <Cta />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <a
        className="fixed bottom-4 left-4 right-4 z-50 inline-flex items-center justify-center gap-2 rounded-full bg-earth-300 px-5 py-4 text-center font-black text-forest-900 shadow-soft lg:hidden"
        href={`tel:${phone.replaceAll(' ', '')}`}
        aria-label={`Call now ${phone}`}
      >
        <Phone size={20} aria-hidden="true" /> Call Now — {phone}
      </a>
    </>
  );
}
