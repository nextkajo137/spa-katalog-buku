import { useEffect, useState } from "react";

export default function BookForm({ onSubmit, selectedBook, onCancel }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    setTitle(selectedBook ? selectedBook.title : "");
  }, [selectedBook]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit(
      selectedBook ? { ...selectedBook, title } : { title }
    );

    setTitle("");
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3 flex items-center gap-2">
        ➕ {selectedBook ? "Edit Buku" : "Tambah Buku"}
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          className="border px-3 py-2 rounded w-full focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="Masukkan judul buku"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded">
          {selectedBook ? "Update" : "Tambah"}
        </button>

        {selectedBook && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 hover:bg-gray-400 px-5 rounded"
          >
            Batal
          </button>
        )}
      </form>
    </div>
  );
}
