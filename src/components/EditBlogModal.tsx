import { useState } from "react";
import { updateBlog } from "../data/blogService";

export default function EditBlogModal({ data, onClose, onSuccess }: any) {
  const [form, setForm] = useState(data);

  const handleSubmit = async () => {
    await updateBlog(data.id, form);
    onSuccess();
    onClose();
  };

  return (
    <div className="modal">
      <div className="bg-white p-6 rounded-xl w-[600px]">
        <h2>Edit Blog</h2>

        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <button onClick={handleSubmit}>Update</button>
      </div>
    </div>
  );
}