import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar, BookOpen } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  publishedAt: string; // ISO string
  content: string;
};

function escapeHtml(unsafe: string) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceEmphasis(text: string) {
  // Convert **bold**, *bold*, __bold__, _bold_ into strong tags
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<strong>$1</strong>");
}

function formatBlog(content: string) {
  if (!content) return "";
  const escaped = escapeHtml(content);
  const lines = escaped.split(/\r?\n/);
  let html = "";
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      continue;
    }

    // Headings: lines starting with #
    const headingMatch = raw.match(/^#{1,6}\s+(.*)$/);
    if (headingMatch) {
      if (inList) {
        html += "</ul>";
        inList = false;
      }
      const headingText = replaceEmphasis(headingMatch[1]);
      html += `<p class="font-bold text-lg mb-2">${headingText}</p>`;
      continue;
    }

    // List items: lines starting with * or -
    const listMatch = raw.match(/^([*\-])\s+(.*)$/);
    if (listMatch) {
      if (!inList) {
        inList = true;
        html += '<ul class="list-disc pl-5 mb-3">';
      }
      html += `<li>${replaceEmphasis(listMatch[2])}</li>`;
      continue;
    }

    // Regular paragraph line
    if (inList) {
      html += "</ul>";
      inList = false;
    }
    html += `<p class="mb-2">${replaceEmphasis(raw)}</p>`;
  }

  if (inList) html += "</ul>";
  return html;
}

export default function Blogs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [displayedQuery, setDisplayedQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const {
    data: posts,
    isLoading,
    error,
  } = useQuery<BlogPost[]>({
    queryKey: ["api", "blogs"],
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setDisplayedQuery(searchQuery);
  };

  const filteredPosts = posts?.filter((post) => {
    if (!displayedQuery) return true;
    const query = displayedQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-5xl mx-auto pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <section className="mb-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold uet-navy mb-4">
            IDEAL Labs Blog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Read updates, research highlights, and stories from IDEAL Labs.
          </p>
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Search blogs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit">Search</Button>
            </div>
          </form>
        </section>

        {isLoading && (
          <p className="text-center text-gray-500">Loading blogs…</p>
        )}

        {error && (
          <div className="text-center">
            <p className="text-red-500 font-semibold mb-2">
              Failed to load blogs
            </p>
            <p className="text-sm text-gray-600">
              {error instanceof Error ? error.message : "Please make sure the server is running and try again."}
            </p>
          </div>
        )}

        {!isLoading && !error && (!posts || posts.length === 0) && (
          <p className="text-center text-gray-500">
            No blog posts yet. Please check back soon.
          </p>
        )}

        {!isLoading && !error && filteredPosts && filteredPosts.length === 0 && posts && posts.length > 0 && (
          <p className="text-center text-gray-500">
            No blog posts match your search. Try a different query.
          </p>
        )}

        {!isLoading && !error && filteredPosts && filteredPosts.length > 0 && (
          <div className="space-y-6">
            {filteredPosts
              .slice()
              .sort(
                (a, b) =>
                  new Date(b.publishedAt).getTime() -
                  new Date(a.publishedAt).getTime(),
              )
              .map((post) => {
                const truncatedContent = post.content.length > 200
                  ? post.content.slice(0, 200) + '...'
                  : post.content;

                return (
                  <Card key={post.id} className="bg-white shadow-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between gap-4 mb-2">
                        <CardTitle className="text-2xl font-semibold uet-navy text-left">
                          {post.title}
                        </CardTitle>
                        <div className="flex items-center text-sm text-gray-500 whitespace-nowrap">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="prose max-w-none text-left">
                      <div
                        className="prose max-w-none text-left text-gray-700"
                        dangerouslySetInnerHTML={{ __html: formatBlog(truncatedContent) }}
                      />
                      {post.content.length > 200 && (
                        <Button
                          variant="ghost"
                          onClick={() => setSelectedPost(post)}
                          className="mt-4 text-[var(--uet-navy)] hover:text-[var(--uet-navy)] hover:bg-gray-100 p-0 h-auto font-semibold"
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          <span>Read More</span>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        )}
      </main>

      {/* Blog Post Dialog */}
      <Dialog open={!!selectedPost} onOpenChange={(open) => !open && setSelectedPost(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          {selectedPost && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold uet-navy">
                  {selectedPost.title}
                </DialogTitle>
                <DialogDescription className="flex items-center text-sm text-gray-500 mt-2">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{new Date(selectedPost.publishedAt).toLocaleDateString()}</span>
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <div className="prose max-w-none">
                  <div
                    className="prose max-w-none text-left text-gray-700"
                    dangerouslySetInnerHTML={{ __html: formatBlog(selectedPost.content) }}
                  />
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
