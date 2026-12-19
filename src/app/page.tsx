import { ArticleBody } from "@/components/article/article-body";
import { ArticleHeader } from "@/components/article/article-header";
import { ExplainerVideo } from "@/components/explainer-video";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <ArticleHeader />
      <ExplainerVideo />
      <ArticleBody />
    </main>
  );
}
