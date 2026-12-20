import { notFound } from "next/navigation";
import ArticlePreview from "../../components/ArticlePreview";
import { MEDIUM_ARTICLES } from "../../lib/medium";

export function generateStaticParams() {
  return MEDIUM_ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function MediumPreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = MEDIUM_ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();
  return <ArticlePreview article={article} backHref="/thoughts" backLabel="Thoughts" />;
}
export const dynamic = "force-static";
