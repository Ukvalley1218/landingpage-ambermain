import React from "react";

export default function TermsAndSafety() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800 leading-relaxed">

      {/* Page Title */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-8">
        Terms & Safety
      </h1>

      {/* Organisation Info */}
      <div className="bg-gray-50 border rounded-lg p-6 mb-10 text-sm space-y-2">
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
          </a></p>        <p><strong>Registered Address:</strong> Floor 141, Burj Khalifa, Dubai, P.O. Box No. 191234</p>
        <p><strong>Registered Country:</strong> UAE</p>
      </div>

      {/* Intro */}
      <p className="mb-8">
        Welcome to 1XL Infra (the “Website”). These Terms & Safety guidelines
        govern your access to and use of our website, services, and investment
        opportunities. By accessing or using our services, you agree to comply
        with these terms. If you do not agree, please discontinue use
        immediately.
      </p>

      {/* Acceptance */}
      <h2 className="text-xl font-semibold mb-3">Acceptance of Terms</h2>
      <p className="mb-6">
        By using this Website, you confirm that you have read, understood, and
        agreed to these Terms. These terms apply to individuals, businesses,
        investors, and entities accessing our services.
      </p>

      {/* Eligibility */}
      <h2 className="text-xl font-semibold mb-3">Eligibility</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>You must be at least 18 years old.</li>
        <li>You must be legally permitted to enter contracts under UAE law.</li>
        <li>You must have authority if acting on behalf of an organisation.</li>
        <li>Services are unavailable where prohibited by law.</li>
      </ul>

      {/* Services */}
      <h2 className="text-xl font-semibold mb-3">Services Provided</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>Real estate development and construction</li>
        <li>Investment opportunities (joint ventures, off-plan, redevelopment)</li>
        <li>Ready-to-move and future property management services</li>
      </ul>

      {/* User Responsibilities */}
      <h2 className="text-xl font-semibold mb-3">User Responsibilities</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>Provide accurate and up-to-date information</li>
        <li>Maintain confidentiality of account credentials</li>
        <li>Use services only for lawful and ethical purposes</li>
        <li>Do not disrupt or compromise Website security</li>
      </ul>

      {/* Investment Safety */}
      <h2 className="text-xl font-semibold mb-3">Investment Risk & Safety</h2>
      <p className="mb-6">
        Real estate investments involve financial risk. Market conditions,
        regulatory changes, and project execution can affect returns. 1XL Infra
        does not guarantee profits or returns. We strongly advise consulting
        financial, legal, and property professionals before investing.
      </p>

      {/* Payments */}
      <h2 className="text-xl font-semibold mb-3">Payments & Transactions</h2>
      <p className="mb-6">
        Payment terms, schedules, and conditions will be clearly communicated
        before commitment. Failure to meet payment obligations may result in
        penalties or termination of services as per agreement terms.
      </p>

      {/* IP */}
      <h2 className="text-xl font-semibold mb-3">Intellectual Property</h2>
      <p className="mb-6">
        All website content including text, branding, visuals, and software are
        owned by 1XL Infra. Unauthorised copying, modification, or distribution
        is strictly prohibited.
      </p>

      {/* Privacy */}
      <h2 className="text-xl font-semibold mb-3">Privacy & Data Protection</h2>
      <p className="mb-6">
        Your data is handled according to UAE Federal Decree-Law No. 45 of 2021
        on Personal Data Protection. By using our services, you consent to data
        collection and processing as outlined in our Privacy Policy.
      </p>

      {/* Safety & Security */}
      <h2 className="text-xl font-semibold mb-3">Website Safety & Security</h2>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>Encrypted communication and secure infrastructure</li>
        <li>Restricted access to sensitive data</li>
        <li>Regular monitoring for unauthorised activity</li>
        <li>User responsibility to protect login credentials</li>
      </ul>

      {/* Liability */}
      <h2 className="text-xl font-semibold mb-3">Limitation of Liability</h2>
      <p className="mb-6">
        1XL Infra is not liable for indirect or consequential damages, loss of
        profits, or investment losses. Maximum liability is limited to the
        amount paid directly for services, if any.
      </p>

      {/* Termination */}
      <h2 className="text-xl font-semibold mb-3">Termination</h2>
      <p className="mb-6">
        We reserve the right to suspend or terminate access for violations of
        these terms, security risks, or unlawful activity without prior notice.
      </p>

      {/* Governing Law */}
      <h2 className="text-xl font-semibold mb-3">Governing Law & Disputes</h2>
      <p className="mb-6">
        These terms are governed by the laws of the United Arab Emirates. Any
        disputes shall fall under the exclusive jurisdiction of the courts of
        Dubai, UAE. Arbitration may be used where mutually agreed.
      </p>

      {/* Force Majeure */}
      <h2 className="text-xl font-semibold mb-3">Force Majeure</h2>
      <p className="mb-6">
        We are not responsible for service interruptions caused by events
        beyond our control, including natural disasters, government actions,
        or force majeure events.
      </p>

      {/* Updates */}
      <h2 className="text-xl font-semibold mb-3">Updates to These Terms</h2>
      <p>
        These Terms & Safety guidelines may be updated periodically. Continued
        use of the Website indicates acceptance of revised terms.
      </p>

    </div>
  );
}
