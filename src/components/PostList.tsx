import { Link } from "react-router-dom";
import type { Post } from "../App";
import PostCard from "./PostCard";
import { useState } from "react";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostList: React.FC<Props> = ({ posts, setPosts }) => {
  const [search, setSearch] = useState("");

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tổng số bài viết: {filteredPosts.length}</h2>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Tìm theo tiêu đề..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />
        <Link to="/create">
          <button>✍️ Viết bài mới</button>
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {filteredPosts.map((p) => (
          <PostCard key={p.id} post={p} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default PostList;
