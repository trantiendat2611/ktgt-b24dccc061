import { useNavigate, useParams, Link } from "react-router-dom";
import type { Post } from "../App";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostDetail: React.FC<Props> = ({ posts, setPosts }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return <div style={{ padding: "20px" }}>❌ Bài viết không tồn tại!</div>;
  }

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== Number(id)));
      alert("🗑️ Đã xóa bài viết!");
      navigate("/");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><i>Ngày đăng: {post.date}</i></p>
      <p><b>Thể loại:</b> {post.category}</p>
      <img src={post.thumbnail} alt={post.title} style={{ width: "600px", margin: "10px 0" }} />
      <p style={{ whiteSpace: "pre-line" }}>{post.content}</p>

      <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/")}>⬅️ Quay lại</button>
        <Link to={`/posts/edit/${post.id}`}>
          <button>✏️ Chỉnh sửa</button>
        </Link>
        <button onClick={handleDelete}>🗑️ Xóa bài viết</button>
      </div>
    </div>
  );
};

export default PostDetail;
