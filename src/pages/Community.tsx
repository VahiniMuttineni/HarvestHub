import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { ArrowLeft, Heart, MessageCircle, Send, User, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: Array<{ author: string; content: string; timestamp: string }>;
  liked: boolean;
}

const Community = () => {
  const { farmer } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      author: "Ravi Kumar",
      content: "Great harvest this season! Rice yield was 4.2 tons per hectare. Thanks to the soil preparation tips from this community.",
      timestamp: "2 hours ago",
      likes: 12,
      comments: [
        { author: "Priya Singh", content: "Congratulations! Which fertilizer did you use?", timestamp: "1 hour ago" }
      ],
      liked: false
    },
    {
      id: "2", 
      author: "Lakshmi Devi",
      content: "Looking for advice on cotton farming in sandy soil. Any recommendations for pest control?",
      timestamp: "5 hours ago",
      likes: 8,
      comments: [],
      liked: false
    }
  ]);
  const [newPost, setNewPost] = useState("");
  const [commentInputs, setCommentInputs] = useState<{[key: string]: string}>({});

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.liked ? post.likes - 1 : post.likes + 1, liked: !post.liked }
        : post
    ));
  };

  const handleComment = (postId: string) => {
    const comment = commentInputs[postId];
    if (!comment.trim()) return;
    
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, comments: [...post.comments, { author: farmer?.name || "You", content: comment, timestamp: "now" }] }
        : post
    ));
    setCommentInputs({ ...commentInputs, [postId]: "" });
  };

  const handleDeleteComment = (postId: string, commentIndex: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, comments: post.comments.filter((_, idx) => idx !== commentIndex) }
        : post
    ));
  };

  const handleNewPost = () => {
    if (!newPost.trim()) return;
    
    const post: Post = {
      id: Date.now().toString(),
      author: farmer?.name || "You",
      content: newPost,
      timestamp: "now",
      likes: 0,
      comments: [],
      liked: false
    };
    setPosts([post, ...posts]);
    setNewPost("");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="flex items-center gap-4 mb-6">
          <Button onClick={() => navigate("/")} variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Farmer Community</h1>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Share with Community</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Share your farming experience, ask questions, or give advice..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="mb-3"
            />
            <Button onClick={handleNewPost} className="w-full">
              <Send className="w-4 h-4 mr-2" />
              Post
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {posts.map((post) => (
            <Card key={post.id}>
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <User className="w-8 h-8 p-1 bg-green-100 rounded-full text-green-600" />
                  <div>
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-sm text-gray-500">{post.timestamp}</p>
                  </div>
                </div>
                
                <p className="mb-4">{post.content}</p>
                
                <div className="flex items-center gap-4 mb-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(post.id)}
                    className={post.liked ? "text-red-500" : ""}
                  >
                    <Heart className={`w-4 h-4 mr-1 ${post.liked ? "fill-current" : ""}`} />
                    {post.likes}
                  </Button>
                  <Badge variant="secondary">
                    <MessageCircle className="w-3 h-3 mr-1" />
                    {post.comments.length}
                  </Badge>
                </div>

                {post.comments.length > 0 && (
                  <div className="space-y-2 mb-4 pl-4 border-l-2 border-gray-100">
                    {post.comments.map((comment, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{comment.author}</p>
                          <p className="text-sm">{comment.content}</p>
                          <p className="text-xs text-gray-500">{comment.timestamp}</p>
                        </div>
                        {(comment.author === farmer?.name || comment.author === "You") && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteComment(post.id, idx)}
                            className="text-red-500 hover:text-red-700 p-1 h-auto"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2">
                  <Input
                    placeholder="Add a comment..."
                    value={commentInputs[post.id] || ""}
                    onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                    onKeyPress={(e) => e.key === 'Enter' && handleComment(post.id)}
                  />
                  <Button size="sm" onClick={() => handleComment(post.id)}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;