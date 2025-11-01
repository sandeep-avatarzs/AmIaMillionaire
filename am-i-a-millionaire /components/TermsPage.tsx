import React from 'react';
import ArrowLeftIcon from './icons/ArrowLeftIcon';

interface TermsPageProps {
  onBack: () => void;
}

const TermsPage: React.FC<TermsPageProps> = ({ onBack }) => {
  return (
    <div className="relative z-10 flex-grow flex flex-col animate-fadeIn">
      <header className="fixed top-0 left-0 w-full z-30 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto flex justify-start items-center py-4 px-4 md:px-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-200/50 dark:bg-slate-700/50 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <ArrowLeftIcon />
            Back to Home
          </button>
        </div>
      </header>
      <main className="container mx-auto px-4 pt-24 pb-8 md:pt-28 md:pb-12 flex-grow">
        <div className="max-w-4xl mx-auto bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm p-6 md:p-10 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">Terms and Conditions</h1>
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
            <p><strong>Last updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <p>Please read these Terms and Conditions carefully before using the "AM I A MILLIONAIRE" application (the "Service") operated by AVATARZS, LLC ("us", "we", or "our").</p>
            
            <h2 className="text-xl font-bold">1. Acceptance of Terms</h2>
            <p>By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.</p>

            <h2 className="text-xl font-bold">2. Description of Service</h2>
            <p>The Service is an interactive web application for informational and entertainment purposes only. It allows users to visualize their purchasing power across different countries based on a self-entered monetary amount and currency. The results, including whether a user is a "millionaire" in a local currency, are based on exchange rates and cost-of-living data which are subject to change and may not be accurate.</p>

            <h2 className="text-xl font-bold">3. No Financial Advice</h2>
            <p>The information provided by the Service is not intended to be financial, investment, legal, or tax advice. All content is for general informational purposes only. You should not make any financial decisions based on the information provided by this Service without undertaking independent due diligence and consultation with a professional financial advisor.</p>

            <h2 className="text-xl font-bold">4. Data Accuracy and Disclaimer of Warranties</h2>
            <p>The Service is provided on an "AS IS" and "AS AVAILABLE" basis. While we strive to provide accurate data, we make no representation or warranty of any kind, express or implied, as to the accuracy, completeness, currency, or reliability of any information contained in the Service. This includes, but is not limited to, exchange rates, cost-of-living metrics, and other economic data. All data is for illustrative purposes only.</p>

            <h2 className="text-xl font-bold">5. Limitation of Liability</h2>
            <p>In no event shall AVATARZS, LLC, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
            
            <h2 className="text-xl font-bold">6. Intellectual Property</h2>
            <p>The Service and its original content (excluding content provided by third parties), features, and functionality are and will remain the exclusive property of AVATARZS, LLC. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>

            <h2 className="text-xl font-bold">7. Third-Party Content and Links</h2>
            <p>Our Service may utilize third-party services and display content from third-party sources, such as background imagery from Unsplash and flag icons from FlagCDN. We do not warrant the offerings of any of these entities/individuals or their websites.</p>

            <h2 className="text-xl font-bold">8. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.</p>
            
            <h2 className="text-xl font-bold">9. Changes to Terms</h2>
            <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms and Conditions on this page.</p>

            <h2 className="text-xl font-bold">10. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us through the official <a href="https://avatarzs.com" target="_blank" rel="noopener noreferrer" className="text-cyan-600 dark:text-cyan-400 hover:underline">AVATARZS, LLC</a> website.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsPage;