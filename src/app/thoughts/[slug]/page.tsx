import { notFound } from "next/navigation";
import ArticlePreview from "../../components/ArticlePreview";
import { THOUGHTS } from "../../lib/articles";

export function generateStaticParams() {
  return THOUGHTS.map((article) => ({ slug: article.slug }));
}

export default async function ThoughtPreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = THOUGHTS.find((item) => item.slug === slug);
  if (!article) notFound();
  return <ArticlePreview article={article} backHref="/thoughts" backLabel="Thoughts" />;
}
