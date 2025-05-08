import React from 'react';
import { Link } from 'react-router';

const PrivacyPolicy = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <h1 className="text-3xl font-bold mb-4 text-center">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-6 text-center">Last updated: May 8, 2025</p>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
        <p>
          At Eventoria, your privacy is very important to us. This Privacy Policy explains how we collect, use,
          disclose, and safeguard your information when you use our website or services.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
        <ul className="list-disc pl-5">
          <li>Personal identification information (name, email address, etc.)</li>
          <li>Usage data (pages visited, time spent, etc.)</li>
          <li>Device and browser information</li>
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">3. How We Use Your Information</h2>
        <ul className="list-disc pl-5">
          <li>To provide and maintain our services</li>
          <li>To personalize your experience</li>
          <li>To send you updates and promotional messages (if opted in)</li>
          <li>To improve website performance</li>
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">4. How We Share Information</h2>
        <p>
          We do not sell or rent your personal information. We may share your information with service providers
          or if legally required to do so.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">5. Cookies and Tracking</h2>
        <p>
          We use cookies and similar tracking technologies to enhance your experience. You can control cookie
          settings through your browser.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">6. Data Security</h2>
        <p>
          We implement appropriate security measures to protect your data, but no system is 100% secure. Use
          caution when sharing personal data online.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">7. Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your personal information at any time by contacting us.
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold mb-2">8. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We encourage users to check this page regularly
          for changes.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
        <p>
          If you have any questions or concerns about this Privacy Policy, please contact us at:
          <br />
          📧 <a href="mailto:support@eventoria.com" className="text-blue-600 underline">support@eventoria.com</a>
        </p>
      </section>
       <button className='btn btn-primary mt-5'><Link to={'/'}>go to home pages</Link></button>
    </div>
  );
};

export default PrivacyPolicy;
