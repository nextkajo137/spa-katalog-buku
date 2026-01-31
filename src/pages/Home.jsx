import { useEffect, useState } from "react";
import { fetchBooks } from "../services/api";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchBooks();
      setBooks(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreate = (book) => {
    setBooks(prev => [{ id: Date.now(), title: book.title }, ...prev]);
  };

  const handleUpdate = (updated) => {
    setBooks(prev =>
      prev.map(b => (b.id === updated.id ? updated : b))
    );
    setSelectedBook(null);
  };

  const handleDelete = (id) => {
    if (!confirm("Hapus buku ini?")) return;
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  const filteredBooks = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-4 rounded shadow">
          <p className="text-sm">Total Buku</p>
          <h2 className="text-2xl font-bold">{books.length}</h2>
        </div>
        <div className="bg-green-500 text-white p-4 rounded shadow">
          <p className="text-sm">Status</p>
          <h2 className="text-2xl font-bold">Aktif</h2>
        </div>
        <div className="bg-purple-500 text-white p-4 rounded shadow">
          <p className="text-sm">Kategori</p>
          <h2 className="text-2xl font-bold">Umum</h2>
        </div>
      </div>

      {/* FORM */}
      <BookForm
        onSubmit={selectedBook ? handleUpdate : handleCreate}
        selectedBook={selectedBook}
        onCancel={() => setSelectedBook(null)}
      />

      {/* SEARCH */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">📚 Daftar Buku</h2>
        <input
          className="border rounded px-3 py-2 w-64"
          placeholder="Cari judul..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* TABLE */}
      {loading ? (
        <p className="text-center text-gray-500">⏳ Memuat data...</p>
      ) : (
        <BookTable
          books={filteredBooks}
          onEdit={setSelectedBook}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
