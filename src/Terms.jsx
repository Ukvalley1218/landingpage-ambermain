import React from "react";

export default function Terms() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-800">

      {/* Page Title */}
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">
        Terms of Service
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
        Welcome to 1XL Infra (the "Website"). These Terms and Conditions ("Agreement")
        govern your use of the Website and services offered by 1XL Infra. By using
        this Website, you agree to be bound by these Terms. If you do not agree,
        please discontinue use immediately.
      </p>

      {/* Acceptance */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Acceptance of Terms
        </h2>
        <p className="leading-relaxed">
          By accessing or using the Website, you confirm that you have read,
          understood, and agreed to these Terms. These Terms apply to individuals
          and entities alike.
        </p>
      </section>

      {/* Eligibility */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Eligibility
        </h2>
        <p className="leading-relaxed">
          You must be at least 18 years old and legally capable of entering into
          binding contracts under UAE law. If acting on behalf of an organisation,
          you confirm that you have the authority to bind it.
        </p>
      </section>

      {/* Services */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Services Provided
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li>Residential and commercial real estate development</li>
          <li>Investment opportunities including joint ventures and off-plan properties</li>
          <li>Future property management services</li>
        </ul>
      </section>

      {/* Responsibilities */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          User Responsibilities
        </h2>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li>Provide accurate and up-to-date information</li>
          <li>Maintain confidentiality of account credentials</li>
          <li>Use the Website only for lawful purposes</li>
          <li>Refrain from activities that disrupt or harm the Website</li>
        </ul>
      </section>

      {/* Investments */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Investment Opportunities
        </h2>
        <p className="leading-relaxed">
          Real estate investments involve risk, including potential loss of
          capital. Returns are market-dependent and not guaranteed. You are
          encouraged to seek professional advice before investing.
        </p>
      </section>

      {/* Account */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Account Registration
        </h2>
        <p className="leading-relaxed">
          Certain services require account creation. You are responsible for
          maintaining account security and notifying us of any unauthorised use.
        </p>
      </section>

      {/* Payments */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Payment Terms
        </h2>
        <p className="leading-relaxed">
          Payment schedules and terms will be clearly communicated for each
          investment opportunity. Failure to comply may result in penalties.
        </p>
      </section>

      {/* IP */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Intellectual Property
        </h2>
        <p className="leading-relaxed">
          All Website content is owned by 1XL Infra. Unauthorised reproduction,
          modification, or distribution is prohibited.
        </p>
      </section>

      {/* Privacy */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Privacy & Data Protection
        </h2>
        <p className="leading-relaxed">
          Your use of this Website is subject to our Privacy Policy and UAE data
          protection laws, including Federal Decree-Law No. 45 of 2021.
        </p>
      </section>

      {/* Liability */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Limitation of Liability
        </h2>
        <p className="leading-relaxed">
          1XL Infra shall not be liable for indirect or consequential damages.
          Maximum liability shall not exceed the amount paid for services.
        </p>
      </section>

      {/* Termination */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Termination
        </h2>
        <p className="leading-relaxed">
          We reserve the right to suspend or terminate access for violations of
          these Terms without notice.
        </p>
      </section>

      {/* Force Majeure */}
      <section className="mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Force Majeure
        </h2>
        <p className="leading-relaxed">
          We are not responsible for failures due to events beyond reasonable
          control such as natural disasters or government actions.
        </p>
      </section>

      {/* Governing Law */}
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          Governing Law & Dispute Resolution
        </h2>
        <p className="leading-relaxed">
          These Terms are governed by UAE law. Disputes fall under the exclusive
          jurisdiction of Dubai courts or applicable arbitration bodies.
        </p>
      </section>

    </div>
  );
}
