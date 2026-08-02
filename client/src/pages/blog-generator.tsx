import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Pencil, Trash2, Calendar } from "lucide-react";
import type { BlogPost } from "./blogs";

export default function BlogGenerator() {
  const [prompt, setPrompt] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const {
    data: posts,
    isLoading,
  } = useQuery<BlogPost[]>({
    queryKey: ["api", "blogs"],
  });

  const handleEdit = (post: BlogPost) => {
    setEditingPostId(post.id);
    setTitle(post.title);
    setContent(post.content);
    setPrompt(""); // Clear prompt when editing
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGenerateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      setMessage({ type: "error", text: "Please enter a prompt to generate a blog post." });
      return;
    }

    setIsGenerating(true);
    setMessage(null);

    try {
      console.log("Sending prompt to n8n webhook via backend proxy:", prompt);
      
      const response = await fetch("/api/generate-blog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
        }),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", Object.fromEntries(response.headers.entries()));
      
      // Get response text first to check if it's empty
      const responseText = await response.text();
      console.log("Response text snippet:", responseText.substring(0, 300));

      // Content-type check (defensive) to avoid parsing HTML as JSON
      const contentType = (response.headers.get("content-type") || "").toLowerCase();

      if (!response.ok) {
        console.error("Error response status:", response.status, "Text:", responseText);
        // If upstream returned non-JSON, provide an actionable message
        if (contentType.includes("text/html")) {
          throw new Error(`n8n returned HTML (content-type: ${contentType}). Check the webhook URL and that the workflow is running.`);
        }
        throw new Error(`Failed to generate blog post (Status: ${response.status}). ${responseText || "Please check if n8n workflow is active."}`);
      }

      if (!responseText || responseText.trim() === "") {
        console.error("Empty response from n8n webhook");
        throw new Error("Received empty response from n8n. Please check if the workflow is configured correctly.");
      }

      // Only try to parse JSON when content-type indicates JSON
      let result: any;
      if (contentType.includes("application/json") || contentType.includes("text/json")) {
        try {
          result = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Failed to parse JSON:", parseError, "Response text:", responseText);
          throw new Error(`Invalid JSON response from n8n. Response snippet: ${responseText.substring(0, 200)}`);
        }
      } else {
        console.error("Upstream returned non-JSON response:", contentType);
        throw new Error(`Invalid response format from n8n. Response content-type: ${contentType}. Snippet: ${responseText.substring(0,200)}`);
      }
      
      console.log("Blog generation result:", result);

      if (result.success) {
        // Refresh the blog list to show the newly generated blog
        await queryClient.invalidateQueries({ queryKey: ["api", "blogs"] });
        
        setMessage({ 
          type: "success", 
          text: `Blog generated successfully! Title: "${result.data?.title || "Generated Blog"}"`
        });
        setPrompt("");
        
        setTimeout(() => setMessage(null), 5000);
      } else {
        throw new Error(result.message || "Failed to generate blog post");
      }
    } catch (error) {
      console.error("Error generating blog:", error);
      
      // Provide more specific error messages
      let errorMessage = "Failed to generate blog post. Please try again.";
      if (error instanceof Error) {
        errorMessage = error.message;
        // Check for network errors
        if (error.message.includes("fetch")) {
          errorMessage = "Failed to connect to n8n webhook. Please ensure n8n is running and the workflow is active.";
        }
      }
      
      setMessage({ 
        type: "error", 
        text: errorMessage
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = async (postId: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) {
      return;
    }

    try {
      const response = await fetch(`/api/blogs/${postId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete blog post");
      }

      await queryClient.invalidateQueries({ queryKey: ["api", "blogs"] });
      setMessage({ type: "success", text: "Blog post deleted successfully!" });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({
        type: "error",
        text: "Failed to delete blog post. Please try again."
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      setMessage({ type: "error", text: "Please fill in both title and content." });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const blogData = {
        title: title.trim(),
        content: content.trim(),
      };
      console.log(editingPostId ? "Updating blog post:" : "Creating blog post:", blogData);
      
      const url = editingPostId ? `/api/blogs/${editingPostId}` : "/api/blogs";
      const method = editingPostId ? "PUT" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(blogData),
      });

      console.log("Response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);
        throw new Error(editingPostId ? "Failed to update blog post" : "Failed to create blog post");
      }
      
      const result = await response.json();
      console.log(editingPostId ? "Updated blog post:" : "Created blog post:", result);

      await queryClient.invalidateQueries({ queryKey: ["api", "blogs"] });
      
      setMessage({ 
        type: "success", 
        text: editingPostId ? "Blog post updated successfully!" : "Blog post created successfully!"
      });
      setTitle("");
      setContent("");
      setEditingPostId(null);
      
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      setMessage({ 
        type: "error", 
        text: error instanceof Error ? error.message : "Failed to save blog post. Please try again." 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingPostId(null);
    setTitle("");
    setContent("");
    setPrompt("");
    setMessage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-3xl mx-auto pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <section className="mb-10 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold uet-navy mb-4">
            Blog Generator
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Generate and publish new blog posts for IDEAL Labs using AI.
          </p>
        </section>

        <Card className="bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold uet-navy">
              {editingPostId ? "Edit Blog Post" : "Generate Blog Post"}
            </CardTitle>
            <CardDescription>
              {editingPostId 
                ? "Update the blog post details below." 
                : "Enter a prompt to generate a blog post using AI. The blog will be automatically created and saved."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {editingPostId ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                    Title
                  </label>
                  <Input
                    id="title"
                    type="text"
                    placeholder="Enter blog title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                    Content
                  </label>
                  <Textarea
                    id="content"
                    placeholder="Enter blog content..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full min-h-[200px]"
                    disabled={isSubmitting}
                  />
                </div>

                {message && (
                  <div
                    className={`p-4 rounded-md ${
                      message.type === "success"
                        ? "bg-green-50 text-green-800 border border-green-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button 
                    type="submit" 
                    className="flex-1"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Updating..." : "Update Blog Post"}
                  </Button>
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleGenerateBlog} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">
                    Prompt
                  </label>
                  <Textarea
                    id="prompt"
                    placeholder="e.g., Write a blog about AI in healthcare"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full min-h-[120px]"
                    disabled={isGenerating}
                  />
                  <p className="text-sm text-gray-500">
                    Describe what you want the blog post to be about. AI will generate the full blog post for you.
                  </p>
                </div>

                {message && (
                  <div
                    className={`p-4 rounded-md ${
                      message.type === "success"
                        ? "bg-green-50 text-green-800 border border-green-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={isGenerating}
                >
                  {isGenerating ? "Generating..." : "Generate Blog"}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Existing Blog Posts */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold uet-navy mb-6">All Blog Posts</h2>
          
          {isLoading && (
            <p className="text-center text-gray-500">Loading blog posts...</p>
          )}

          {!isLoading && (!posts || posts.length === 0) && (
            <p className="text-center text-gray-500">
              No blog posts yet. Create your first one above!
            </p>
          )}

          {!isLoading && posts && posts.length > 0 && (
            <div className="space-y-4">
              {posts
                .slice()
                .sort(
                  (a, b) =>
                    new Date(b.publishedAt).getTime() -
                    new Date(a.publishedAt).getTime(),
                )
                .map((post) => (
                  <Card key={post.id} className="bg-white shadow-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-xl font-semibold uet-navy text-left mb-2">
                            {post.title}
                          </CardTitle>
                          <div className="flex items-center text-sm text-gray-500 mb-2">
                            <Calendar className="w-4 h-4 mr-1" />
                            <span>
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleEdit(post)}
                            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleDelete(post.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="text-left">
                      <p className="text-gray-700 line-clamp-3">
                        {post.content}
                      </p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
