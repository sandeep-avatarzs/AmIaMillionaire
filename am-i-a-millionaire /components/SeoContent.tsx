import React from 'react';

const SeoContent: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto mt-16 animate-fadeIn">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm p-6 md:p-10 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-6 text-center">
          Understanding Your Global Financial Standing
        </h2>
        <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
          <p>
            This tool helps you explore the fascinating concept of{' '}
            <strong>purchasing power parity (PPP)</strong>. Simply put, it shows how the
            value of your money changes depending on where you are in the world. Being a
            "millionaire" is relative—a million in one currency might be a fortune, while in
            another, it might be just enough to get by.
          </p>
          
          <h3 className="text-xl font-bold">What Does "Millionaire" Really Mean?</h3>
          <p>
            When we calculate where you're a millionaire, we're converting your entered
            amount into local currencies. For example, $40,000 USD is over one billion
            Vietnamese Dong (VND). While this makes you a "billionaire" on paper in Vietnam,
            it doesn't mean you can buy a private jet. Instead, it reflects the vast
            difference in the numerical value of currencies.
          </p>
          
          <h3 className="text-xl font-bold">Purchasing Power: The True Measure of Wealth</h3>
          <p>
            The real insight comes from looking at what your money can actually{' '}
            <em>buy</em>. Our detailed breakdown of costs—like a cup of coffee, a Big Mac,
            or a month's rent—gives you a clearer picture of your true economic power in
            different countries. This is why we show you how many luxury nights, iPhones, or
            even years of the average local salary your money is worth. It's a more tangible
            way to understand wealth beyond just a number.
          </p>
          
          <p>
            Use this calculator to dream about your next vacation, understand global
            economics in a fun way, or simply satisfy your curiosity about your financial
            standing on a global scale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SeoContent;
