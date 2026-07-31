import type { ReactElement } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const NotFoundPage = () => {
  return (
    <>
      <Head>
        <title>Page Not Found - Paradox Foundry</title>
        <meta name="description" content="The requested Paradox Foundry page could not be found." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <section className="min-h-screen bg-[#0a0a0b] text-brand-heading flex items-center justify-center px-6 py-24">
        <div className="max-w-2xl text-center space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-link/70">404</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-brand-heading">The fold is empty.</h1>
          <p className="text-lg text-brand-text">
            This page has not resolved into the current Paradox Foundry constellation.
          </p>
          <Link
            href="/"
            className="inline-block rounded-full border border-brand-action bg-brand-action px-6 py-3 font-semibold text-brand-action-text transition hover:bg-brand-action"
          >
            Return to Paradox Foundry
          </Link>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;

NotFoundPage.getLayout = function getLayout(page: ReactElement) {
  return page;
};
