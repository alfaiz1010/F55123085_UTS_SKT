import express from "express";

const app = express();
const PORT = 3000;

// Middleware agar bisa membaca JSON body
app.use(express.json());

// Endpoint POST /geometry
app.post("/geometry", (req, res) => {
  const data = req.body;

  if (!Array.isArray(data)) {
    return res.status(400).json({
      error: "Request body harus berupa array of object seperti [{}]",
    });
  }

  // Proses setiap objek dan hitung luas sesuai bentuk
  const hasil = data.map((item) => {
    const shape = item.shape?.toLowerCase();
    let luas = 0;

    switch (shape) {
      case "persegi":
        luas = item.sisi * item.sisi;
        break;
      case "persegi panjang":
        luas = item.panjang * item.lebar;
        break;
      case "segitiga":
        luas = 0.5 * item.alas * item.tinggi;
        break;
      case "lingkaran":
        luas = Math.PI * Math.pow(item.jariJari, 2);
        break;
      default:
        return { error: `Bentuk '${item.shape}' tidak dikenali` };
    }

    return { shape: item.shape, luas };
  });

  res.json({ hasil });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
