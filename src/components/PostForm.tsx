import { useNavigate, useParams } from "react-router-dom";
import type { Post } from "../App";
import { useEffect, useState } from "react";

interface Props {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

const PostForm: React.FC<Props> = ({ posts, setPosts }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const existingPost = posts.find((p) => p.id === Number(id));

  const [title, setTitle] = useState(existingPost?.title || "");
  const [author, setAuthor] = useState(existingPost?.author || "");
  const [thumbnail, setThumbnail] = useState(existingPost?.thumbnail || "");
  const [content, setContent] = useState(existingPost?.content || "");
  const [category, setCategory] = useState(existingPost?.category || "Khác");

  useEffect(() => {
    if (isEdit && !existingPost) {
      alert("Bài viết không tồn tại!");
      navigate("/");
    }
  }, [isEdit, existingPost, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (title.trim().length < 10)
      return alert("Tiêu đề phải ít nhất 10 ký tự!");
    if (author.trim().length < 3)
      return alert("Tác giả phải ít nhất 3 ký tự!");
    if (content.trim().length < 50)
      return alert("Nội dung phải ít nhất 50 ký tự!");

    if (isEdit) {
      const updatedPosts = posts.map((p) =>
        p.id === Number(id)
          ? { ...p, title, author, thumbnail, content, category }
          : p
      );
      setPosts(updatedPosts);
      alert("✅ Cập nhật thành công!");
      navigate(`/posts/${id}`);
    } else {
      const newPost: Post = {
        id: Date.now(),
        title,
        author,
        thumbnail,
        content,
        category,
        date: new Date().toISOString().slice(0, 10),
      };
      setPosts([...posts, newPost]);
      alert("✅ Đăng bài thành công!");
      navigate("/");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{isEdit ? "✏️ Chỉnh sửa bài viết" : "🆕 Tạo bài viết mới"}</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", width: "600px" }}>
        <label>Tiêu đề:</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Tác giả:</label>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />

        <label>URL Ảnh Thumbnail:</label>
        <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />

        <label>Nội dung:</label>
        <textarea
          rows={10}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <label>Thể loại:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Công nghệ">Công nghệ</option>
          <option value="Du lịch">Du lịch</option>
          <option value="Ẩm thực">Ẩm thực</option>
          <option value="Đời sống">Đời sống</option>
          <option value="Khác">Khác</option>
        </select>

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">{isEdit ? "Cập nhật" : "Đăng bài"}</button>
          <button type="button" onClick={() => navigate(isEdit ? `/posts/${id}` : "/")}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
