import React from 'react';
import HeroSection from './HeroSection';
import TableOfContents from './TableOfContents';
import ContentSection from './ContentSection';

const Article = () => {
  const tocItems = [
    { href: '#introduction', text: 'Introduction' },
    { href: '#what-to-look-for', text: 'What to Look For in an Online Pharmacy' },
    { href: '#top-pharmacies', text: 'Top Pharmacy Delivery Services in Kenya' },
    { href: '#conclusion', text: 'Conclusion' },
  ];

  return (
    <article>
      <HeroSection
        title="Top-rated Online Pharmacy Delivery Services in Kenya — Skip the Hassle with Pharma O'cklock Africa"
        subtitle="A comprehensive guide to reliable, safe, and convenient service providers"
        backgroundImage="/assets/images/header.jpg"
      />

      <div className="container mt-5">
        <TableOfContents items={tocItems} />

        <ContentSection id="introduction" heading="Introduction">
          <p>
            Welcome to Pharma O'cklock Africa — your reliable partner for convenient medication delivery across Kenya. We understand that access to timely, safe, and affordable medicine is essential. Our online pharmacy service connects verified pharmacists and licensed suppliers with patients and caregivers, enabling orders for prescription and over-the-counter medicines, health supplies, and personal care items. Orders can be placed through the website and delivered to your home, workplace, or a pick-up point in most urban areas.
          </p>
          <p>
            Key benefits include fast same-day delivery (where available), discreet packaging, verification of prescription medicines by a qualified pharmacist, and a clear returns/refund policy for damaged or incorrect items. We also surface product information, active ingredients, dosing guidance, and storage instructions so customers can make informed choices.
          </p>
        </ContentSection>

        <ContentSection id="what-to-look-for" heading="What to Look For in an Online Pharmacy">
          <p>
            When evaluating online pharmacies, prioritize: 1) licensing and verification — check for a displayed pharmacy license and pharmacist contact, 2) clear prescription policies — how prescriptions are submitted and validated, 3) medicine authenticity — product sourcing and batch information, 4) delivery times and geographic coverage, and 5) privacy and packaging practices. Also look for helpful features like medication reminders, clinical support channels, and secure payment options (card, mobile money). Always consult a clinician for prescription changes or serious conditions.
          </p>
        </ContentSection>

        <ContentSection id="top-pharmacies" heading="Top Pharmacy Delivery Services in Kenya">
          <p>
            Several reputable players operate in the Kenyan market. When comparing services look for nationwide presence, partnerships with local clinics, and transparent pricing. Common categories of providers include: national online chains with integrated warehouses, local pharmacy networks offering last-mile delivery, and telepharmacy platforms that combine online doctor consultations with same-day dispensing. Examples of features to compare: consultation availability, insurance/billing support, and emergency/express delivery options.
          </p>
        </ContentSection>

        <ContentSection id="conclusion" heading="Conclusion">
          <p>
            Online pharmacy delivery can significantly simplify medication access while improving adherence and privacy. For the best experience, choose providers that verify prescriptions, show clear sourcing and licensing, offer secure payments, and disclose delivery times and fees up front.
          </p>
        </ContentSection>

      </div>
    </article>
  );
};

export default Article;
