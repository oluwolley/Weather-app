import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { getCityBySlug } from "../lib/savedCities";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function RedirectToCityId({ params }: PageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) {
    notFound();
  }

  redirect(`/city/${city.id}`);
  return null;
}

export default function LegacyCityPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="max-w-xl mx-auto py-24 px-6">
          <p className="text-sm text-muted-foreground text-shadow-sm">
            Loading weather...
          </p>
        </div>
      }
    >
      <RedirectToCityId params={params} />
    </Suspense>
  );
}
