import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { useState } from "react";

export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: string;
  date: string;
}

function App() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Công nghệ AI đang thay đổi thế giới",
      author: "Nguyễn Văn A",
      thumbnail: "https://picsum.photos/400/200?random=1",
      content:
        "Trí tuệ nhân tạo (AI) đang ngày càng đóng vai trò quan trọng trong đời sống hiện đại...",
      category: "Công nghệ",
      date: "2025-10-20",
    },
    {
      id: 2,
      title: "Du lịch Đà Lạt mùa thu",
      author: "Trần Thị B",
      thumbnail: "https://picsum.photos/400/200?random=2",
      content:
        "Đà Lạt luôn là điểm đến yêu thích của du khách trong và ngoài nước...",
      category: "Du lịch",
      date: "2025-10-18",
    },
    {
      id: 3,
      title: "Ẩm thực đường phố Sài Gòn",
      author: "Phạm Văn C",
      thumbnail: "https://picsum.photos/400/200?random=3",
      content:
        "Ẩm thực đường phố Sài Gòn là một phần không thể thiếu trong văn hóa Việt Nam...",
      category: "Ẩm thực",
      date: "2025-10-17",
    },
  ]);

  return (
    <Router>
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={<PostList posts={posts} setPosts={setPosts} />}
          />
          <Route
            path="/posts"
            element={<PostList posts={posts} setPosts={setPosts} />}
          />
          <Route
            path="/create"
            element={<PostForm posts={posts} setPosts={setPosts} />}
          />
          <Route
            path="/posts/:id"
            element={<PostDetail posts={posts} setPosts={setPosts} />}
          />
          <Route
            path="/posts/edit/:id"
            element={<PostForm posts={posts} setPosts={setPosts} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
