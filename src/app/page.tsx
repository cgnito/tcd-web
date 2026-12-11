import { ArticleBody } from "@/components/article/article-body";
import { ArticleHeader } from "@/components/article/article-header";
import { Walkthrough } from "@/components/walkthrough";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <ArticleHeader />
      <Walkthrough />
      <ArticleBody />
    </main>
  );
}
