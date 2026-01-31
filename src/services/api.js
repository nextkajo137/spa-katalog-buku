export async function fetchBooks() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=6"
  );
  const data = await res.json();

  // daftar judul buku nyata
  const bookTitles = [
    "Pemrograman Web Modern",
    "Dasar-Dasar React JS",
    "Manajemen Basis Data",
    "Algoritma dan Struktur Data",
    "Rekayasa Perangkat Lunak",
    "Sistem Informasi Perpustakaan",
  ];

  return data.map((item, index) => ({
    id: item.id,
    title: bookTitles[index] || `Buku ${item.id}`,
  }));
}
