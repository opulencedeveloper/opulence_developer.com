import Head from "next/head";
import Link from "next/link";

import NavBar from "@/components/UI/NavBar";
import { site } from "@/lib/site";

export const config = { unstable_runtimeJS: false };

export default function NotFound() {
  return (
    <>
      <Head>
        <title>{`Page not found | ${site.name}`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="bg-secondary-100">
        <NavBar />
        <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center text-accent-300">
          <h1 className="text-title font-bold uppercase leading-none">404</h1>
          <p className="mb-8 mt-4 text-body-1">This page does not exist or has been removed.</p>
          <Link href="/" className="button">Go to the homepage</Link>
        </main>
      </div>
    </>
  );
}
