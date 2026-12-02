import type { Metadata } from "next";

import Prose from "components/prose";
import { getPage } from "lib/firebase";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateMetadata(props: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = await getPage(params.page);

  if (!page) return notFound();

  return {
    title: page.seo?.title || page.title,
    description: page.seo?.description || page.bodySummary,
    openGraph: {
      publishedTime: page.createdAt,
      modifiedTime: page.updatedAt,
      type: "article",
    },
  };
}

export default function Page(props: {
  params: Promise<{ page: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={props.params} />
    </Suspense>
  );
}

async function PageContent({
  params: paramsPromise,
}: {
  params: Promise<{ page: string }>;
}) {
  const params = await paramsPromise;
  const page = await getPage(params.page);

  if (!page) return notFound();

  return (
    <>
      <h1 className="mb-8 text-5xl font-bold">{page.title}</h1>
      <Prose className="mb-8" html={page.body} />
      <p className="text-sm italic">
        {`This document was last updated on ${new Intl.DateTimeFormat(
          undefined,
          {
            year: "numeric",
            month: "long",
            day: "numeric",
          },
        ).format(new Date(page.updatedAt))}.`}
      </p>
    </>
  );
}

function PageSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="h-12 w-2/3 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-4 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="h-4 w-4/6 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}
