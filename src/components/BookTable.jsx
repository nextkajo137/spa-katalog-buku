export default function BookTable({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="bg-white p-6 rounded shadow text-center text-gray-400">
        📭 Data buku tidak ditemukan
      </div>
    );
  }

  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-4 py-3 text-center w-16">No</th>
            <th className="px-4 py-3 text-left">Judul Buku</th>
            <th className="px-4 py-3 text-center w-40">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book, index) => (
            <tr
              key={book.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3 text-center">
                {index + 1}
              </td>

              <td className="px-4 py-3 font-medium">
                {book.title}
              </td>

              <td className="px-4 py-3 text-center space-x-2">
                <button
                  onClick={() => onEdit(book)}
                  className="bg-yellow-400 hover:bg-yellow-500 px-3 py-1 rounded text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(book.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
