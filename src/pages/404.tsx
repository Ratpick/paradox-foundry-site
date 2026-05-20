import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const NotFoundPage: React.FC = () => {
  return (
    <>
      <Head>
        <title>Page Not Found - Paradox Foundry</title>
        <meta name="description" content="The requested Paradox Foundry page could not be found." />
      </Head>

      <section className="min-h-[60vh] bg-neutral-950 text-amber-400 flex items-center justify-center px-6 py-24">
        <div className="max-w-2xl text-center space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-500/70">404</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-300">The fold is empty.</h1>
          <p className="text-lg text-neutral-200">
            This page has not resolved into the current Paradox Foundry constellation.
          </p>
          <Link
            href="/"
            className="inline-block rounded-full border border-amber-400 bg-amber-500 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-amber-400"
          >
            Return to Paradox Foundry
          </Link>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;
