import { notFound } from 'next/navigation';
import { ARTICLES, articleById } from '@/data/articles';
import ArticleView from '@/components/ArticleView';

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.id }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!articleById(slug)) notFound();
  return <ArticleView id={slug} />;
}
