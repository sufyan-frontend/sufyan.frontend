import Image from "next/image";
import Link from "next/link";
import { amazonApps, amazonAppGroups, amazonUrl, type AmazonApp } from "@/lib/amazon-apps";
import { amazonAppDetails } from "@/lib/amazon-app-details";
import { siteUrl } from "@/lib/data";

const schemaCategory = {
  tv: "MultimediaApplication",
  kids: "EducationalApplication",
  games: "GameApplication",
  tools: "UtilitiesApplication",
};

/** Page of one Amazon app: /apps/<slug>. All of its text comes from the data files. */
export default function AmazonAppPage({ app }: { app: AmazonApp }) {
  const details = amazonAppDetails[app.slug];
  const url = `${siteUrl}/apps/${app.slug}`;
  const group = amazonAppGroups.find((g) => g.id === app.group);

  // The next six apps of the same group, so every page is linked from other pages.
  const sameGroup = amazonApps.filter((a) => a.group === app.group);
  const at = sameGroup.findIndex((a) => a.slug === app.slug);
  const related = [...sameGroup.slice(at + 1), ...sameGroup.slice(0, at)].slice(0, 6);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${url}#app`,
      name: app.name,
      alternateName: `${app.name}: ${app.tagline}`,
      description: details.summary,
      operatingSystem: "Android, Fire OS",
      applicationCategory: schemaCategory[app.group],
      image: `${siteUrl}/apps/icons/${app.slug}.webp`,
      ...(details.features.length > 0 && { featureList: details.features }),
      author: { "@id": `${siteUrl}/#person` },
      offers: { "@type": "Offer", price: app.price, priceCurrency: "USD", url: amazonUrl(app) },
      installUrl: amazonUrl(app),
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Apps", item: `${siteUrl}/apps` },
        { "@type": "ListItem", position: 3, name: app.name, item: url },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-dark text-surface">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/40 to-dark" />
        <div className="relative mx-auto max-w-4xl px-5 pt-28 pb-12 sm:pt-32">
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-sm text-surface/60 transition-colors hover:text-primary"
          >
            <span aria-hidden>←</span> All apps
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Image
              src={`/apps/icons/${app.slug}.webp`}
              alt={`${app.name} app icon`}
              width={96}
              height={96}
              unoptimized
              priority
              className="h-24 w-24 shrink-0 rounded-2xl shadow-xl"
            />
            <div className="min-w-0">
              <h1 className="text-3xl font-bold sm:text-4xl">{app.name}</h1>
              <p className="mt-2 text-base text-surface/70">{app.tagline}</p>
            </div>
          </div>

          <a
            href={amazonUrl(app)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-dark transition-transform duration-200 hover:scale-[1.03]"
          >
            Get it on Amazon · ${app.price}
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 pb-24">
        <h2 className="mb-4 text-lg font-semibold">
          <span className="gradient-text">About {app.name}</span>
        </h2>
        <p className="text-base leading-relaxed text-surface/80">{details.summary}</p>

        {details.features.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-lg font-semibold">
              <span className="gradient-text">What it does</span>
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {details.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-surface/80">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="min-w-0">{f}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-xs leading-relaxed text-surface/50">
          Sold by Sufyan Frontend on the Amazon Appstore. The price is in US dollars and can change.
          {details.privacy && (
            <>
              {" "}
              <Link href={`/privacy/${details.privacy}`} className="underline hover:text-primary">
                {app.name} privacy policy
              </Link>
            </>
          )}
        </p>

        <section className="mt-12">
          <h2 className="mb-5 text-lg font-semibold">
            <span className="gradient-text">More: {group?.title}</span>
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {related.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/apps/${a.slug}`}
                  className="flex h-full items-center gap-3 rounded-xl border border-white/8 bg-card p-3 transition-colors hover:border-primary/40"
                >
                  <Image
                    src={`/apps/icons/${a.slug}.webp`}
                    alt=""
                    width={48}
                    height={48}
                    unoptimized
                    className="h-12 w-12 shrink-0 rounded-lg"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-surface">{a.name}</span>
                    <span className="block text-xs leading-snug text-surface/60">{a.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
