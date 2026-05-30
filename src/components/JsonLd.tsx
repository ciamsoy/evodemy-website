export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": "https://evodemy.com/#organization",
        name: "Evodemy",
        url: "https://evodemy.com",
        logo: "https://evodemy.com/images/logo-white.png",
        description:
          "Digital advertising agency based in Surabaya, Indonesia. Specializing in Meta Ads, TikTok Ads, Google Ads, and Marketplace Ads for Indonesian entrepreneurs.",
        foundingDate: "2018-01-01",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Imam Bonjol No.27, DR. Soetomo, Kec. Tegalsari",
          addressLocality: "Surabaya",
          addressRegion: "East Java",
          postalCode: "60264",
          addressCountry: "ID",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: "+62-821-2221-1935",
          availableLanguage: ["Indonesian", "English"],
        },
        sameAs: [
          "https://instagram.com/evodemy",
          "https://wa.me/6282122211935",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://evodemy.com/#website",
        url: "https://evodemy.com",
        name: "Evodemy",
        publisher: { "@id": "https://evodemy.com/#organization" },
        inLanguage: ["en", "id"],
      },
      {
        "@type": "Service",
        name: "Meta Ads",
        provider: { "@id": "https://evodemy.com/#organization" },
        description:
          "Targeted campaigns across Instagram and Facebook including carousel ads, Stories, Lead Ads, and Direct Message campaigns.",
        areaServed: "ID",
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          price: "3500000",
          description: "Starting from Rp 3,500,000/month per city",
        },
      },
      {
        "@type": "Service",
        name: "TikTok Ads",
        provider: { "@id": "https://evodemy.com/#organization" },
        description:
          "Community Interaction ads, TikTok Shop ads, keyword research, content strategy, and SEO optimization within TikTok.",
        areaServed: "ID",
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          price: "6000000",
          description: "Starting from Rp 6,000,000/month",
        },
      },
      {
        "@type": "Service",
        name: "Google Ads",
        provider: { "@id": "https://evodemy.com/#organization" },
        description:
          "Google Search Ads for high-intent traffic and Google Maps ads for driving foot traffic to physical locations.",
        areaServed: "ID",
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          price: "4500000",
          description: "Starting from Rp 4,500,000/month",
        },
      },
      {
        "@type": "Service",
        name: "Marketplace Ads",
        provider: { "@id": "https://evodemy.com/#organization" },
        description:
          "Store and product ad optimization on Tokopedia and Shopee to improve search visibility.",
        areaServed: "ID",
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          price: "3000000",
          description: "Starting from Rp 3,000,000/month per platform",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
