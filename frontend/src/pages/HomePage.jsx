import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import InstagramFeed from '../components/InstagramFeed';
import NewsSection from '../components/NewsSection';
import PlayersSection from '../components/PlayersSection';
import EventsSection from '../components/EventsSection';
import VideosSection from '../components/VideosSection';
import MembershipSection from '../components/MembershipSection';
import PartnersSection from '../components/PartnersSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <InstagramFeed />
      <NewsSection />
      <PlayersSection />
      <EventsSection />
      <VideosSection />
      <MembershipSection />
      <PartnersSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
