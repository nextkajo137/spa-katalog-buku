export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md transition">
      <h3 className="font-semibold mb-3">
        {book.title}
      </h3>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="bg-yellow-400 px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Hapus
        </button>
      </div>
    </div>
  );
}
