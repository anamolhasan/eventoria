import React from 'react';
import { Link } from 'react-router';

const TermsAndConditions = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <h1 className="text-3xl font-bold mb-4 text-center">Terms and Conditions</h1>
      <p className="text-sm text-gray-500 mb-6 text-center">Last updated: May 8, 2025</p>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">1. Acceptance of Terms</h2>
        <p>
          By accessing and using the Eventoria platform, you agree to be bound by these Terms and Conditions.
          If you do not agree with any part, please do not use our services.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">2. Account Responsibility</h2>
        <p>
          You are responsible for maintaining the confidentiality of your account and password and for all
          activities under your account.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">3. Content Ownership</h2>
        <p>
          All content on Eventoria including logos, texts, and media are the property of Eventoria or its licensors.
          You may not copy or reuse them without permission.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">4. Prohibited Activities</h2>
        <ul className="list-disc pl-5">
          <li>Submitting false or misleading information</li>
          <li>Attempting to hack or exploit the system</li>
          <li>Posting offensive or harmful content</li>
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">5. Limitation of Liability</h2>
        <p>
          We are not responsible for any direct or indirect damages arising from the use or inability to use our platform.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">6. Changes to Terms</h2>
        <p>
          We reserve the right to update these terms at any time. Continued use of the service after changes means
          you accept the new terms.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">7. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us at:
          <br />
          📧 <a href="mailto:support@eventoria.com" className="text-blue-600 underline">support@eventoria.com</a>
        </p>
      </section>
      <button className='btn btn-primary mt-5'><Link to={'/'}>go to home pages</Link></button>
    </div>
  );
};

export default TermsAndConditions;
