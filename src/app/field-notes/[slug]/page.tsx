import { notFound } from "next/navigation";
import ArticlePreview from "../../components/ArticlePreview";
import { FIELD_NOTES } from "../../lib/articles";

export function generateStaticParams() {
  return FIELD_NOTES.map((article) => ({ slug: article.slug }));
}

export default async function FieldNotePreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = FIELD_NOTES.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <ArticlePreview article={article} backHref="/field-notes" backLabel="Field Notes" />
  );
}
