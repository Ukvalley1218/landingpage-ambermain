import React from "react";

export default function Privacy() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800">
      
      {/* Page Title */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">
        Privacy Policy
      </h1>

      {/* Organisation Info */}
      <div className="bg-gray-50 border rounded-lg p-6 mb-10 space-y-2 text-sm">
        <p><strong>Organisation Name:</strong> 1XL Infra & Real Estate Development LLC</p>
        <p><strong>Email:</strong> <a
            href="mailto:infra@1xl.com"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            infra@1XL.com
          </a></p>
        <p><strong>Website:</strong> <a
            href="https://infra.1xl.com"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            Infra.1XL.com
          </a></p>
        <p><strong>Registered Address:</strong> Floor 141, Burj Khalifa, Dubai, P.O. Box No. 191234</p>
        <p><strong>Country:</strong> UAE</p>
      </div>

      {/* Intro */}
      <p className="mb-10 leading-relaxed">
        1XL Infra ("we", "our", or "us") is committed to protecting your privacy
        and ensuring that your personal information is handled in a safe and
        responsible manner. This Privacy Policy explains how we collect, use,
        and protect your personal data when you use our website and services.
        By accessing our website, you consent to the practices described in this
        policy.
      </p>

      {/* Information We Collect */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Information We Collect
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li><strong>Personal Identification Information:</strong> Name, email, contact number, address, and other details voluntarily provided.</li>
          <li><strong>Investment Information:</strong> Financial and transaction data required to manage investments and services.</li>
          <li><strong>Device & Usage Information:</strong> IP address, browser, operating system, and website usage behaviour.</li>
          <li><strong>Cookies & Tracking:</strong> Used to enhance functionality, analytics, and personalisation.</li>
          <li><strong>Third-Party Data:</strong> Information from social media, advertising platforms, or external integrations.</li>
        </ul>
      </section>

      {/* How We Use */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          How We Use Your Information
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li>To provide and manage real estate and investment services.</li>
          <li>To communicate updates, transactions, and marketing (opt-in).</li>
          <li>To improve website performance and user experience.</li>
          <li>To comply with UAE legal and regulatory obligations.</li>
        </ul>
      </section>

      {/* Sharing */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          How We Share Your Information
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li><strong>Service Providers:</strong> Trusted vendors assisting with hosting, payments, analytics, and support.</li>
          <li><strong>Legal Requirements:</strong> Disclosure required by law or to prevent misuse.</li>
          <li><strong>Business Transfers:</strong> Mergers, acquisitions, or asset sales.</li>
        </ul>
      </section>

      {/* Data Security */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Data Security
        </h2>
        <p className="leading-relaxed">
          We use encryption, secure storage, and access controls to protect your
          data. However, no electronic transmission is 100% secure.
        </p>
      </section>

      {/* Data Retention */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Data Retention
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li>Contact information: 2–3 years</li>
          <li>Investment & financial data: 7 years</li>
          <li>Device & usage data: Up to 1 year</li>
          <li>Marketing data: 12 months</li>
          <li>Legal data: As required by UAE law</li>
        </ul>
      </section>

      {/* Rights */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Your Data Protection Rights
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li>Access</li>
          <li>Correction</li>
          <li>Erasure (subject to law)</li>
          <li>Restriction of processing</li>
          <li>Data portability</li>
          <li>Withdrawal of consent</li>
        </ul>
      </section>

      {/* Cookies */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Cookies & Tracking Technologies
        </h2>
        <p className="leading-relaxed">
          Cookies help personalise experience and analyse traffic. Disabling
          cookies may affect functionality.
        </p>
      </section>

      {/* Third Party */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Third-Party Websites
        </h2>
        <p className="leading-relaxed">
          We are not responsible for the privacy practices of third-party sites.
        </p>
      </section>

      {/* Children */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Children’s Privacy
        </h2>
        <p className="leading-relaxed">
          Our services are not intended for users under 18.
        </p>
      </section>

      {/* Changes */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Changes to This Policy
        </h2>
        <p className="leading-relaxed">
          We may update this policy periodically. Updates will be posted here.
        </p>
      </section>

      {/* Compliance */}
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Legal Compliance & International Transfers
        </h2>
        <p className="leading-relaxed">
          This policy complies with UAE Federal Decree-Law No. 45 of 2021.
          Appropriate safeguards are used for international data transfers.
        </p>
      </section>

    </div>
  );
}
