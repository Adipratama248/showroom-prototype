# Foto unit motor

Satu file per **model** (bukan per varian). Semua varian dalam satu model memakai foto yang sama.

| File             | Dipakai untuk                                    |
| ---------------- | ------------------------------------------------ |
| `stylo-160.jpg`  | Honda Stylo 160 (CBS, ABS, ABS SC)               |
| `beat.jpg`       | Honda BeAT (CBS, ISS/Street, DX)                 |
| `pcx-160.jpg`    | Honda PCX 160 (CBS, ABS, RS)                     |
| `vario.jpg`      | Honda Vario 125 dan Vario EVO                    |
| `scoopy.jpg`     | Honda Scoopy (Fashion, Stylish, Prestige)        |

## Cara mengganti dengan foto asli dari klien

1. Siapkan foto motor (JPG), disarankan rasio mendekati 16:10 atau 4:3, lebar minimal 1200 px, ukuran di bawah 400 KB.
2. Timpa file di folder ini dengan **nama yang sama persis** (huruf kecil, ekstensi `.jpg`).
3. Tidak perlu mengubah kode. Gambar ditampilkan dengan `object-cover` di dalam kotak rasio tetap, sehingga layout tidak berubah. Pastikan motor berada di tengah foto agar tidak terpotong.
4. Jika browser masih menampilkan foto lama, lakukan hard reload (Ctrl + Shift + R).

Daftar path gambar dikelola di satu tempat: `MOTOR_FAMILIES` pada `src/data/motorcycles.ts`.

## Sumber foto sementara

Foto saat ini adalah foto placeholder dari Wikimedia Commons (lisensi CC BY / CC BY-SA). Ganti semuanya dengan foto asli klien sebelum website dipublikasikan.
