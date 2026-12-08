import LandingPage from "@/feature/landing/landing-page";
import Head from "expo-router/head";

const DESCRIPTION =
  "SubWatch is a mobile app that tracks your subscriptions, monitors recurring expenses and keeps you ahead of upcoming payments, all from one simple dashboard.";

export default function Website() {
  return (
    <>
      <Head>
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <LandingPage />
    </>
  );
}
