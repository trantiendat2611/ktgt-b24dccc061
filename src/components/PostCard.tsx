import { Link } from "react-router-dom";
import type { Post } from "../App";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<Props> = ({ post, onDelete }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <img src={post.thumbnail} alt={post.title} style={{ width: "100%" }} />
      <div style={{ padding: "10px" }}>
        <h3>{post.title}</h3>
        <p>
          <b>Tác giả:</b> {post.author}
        </p>
        <p>
          <i>{post.date}</i>
        </p>
        <p>{post.content.substring(0, 100)}...</p>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Link to={`/posts/${post.id}`}>
            <button>Đọc thêm</button>
          </Link>
          <button onClick={() => onDelete(post.id)}>Xóa</button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
