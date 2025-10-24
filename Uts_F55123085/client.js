import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const PROTO_PATH = path.join(__dirname, 'proto', 'luas.proto');
const packageDef = protoLoader.loadSync(PROTO_PATH, {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const luasPackage = grpcObject.luas;

const client = new luasPackage.HitungLuas(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

// Tes panggilan fungsi
client.Persegi({ sisi: 5 }, (err, res) => {
  console.log("Luas Persegi:", res.hasil);
});

client.PersegiPanjang({ panjang: 6, lebar: 3 }, (err, res) => {
  console.log("Luas Persegi Panjang:", res.hasil);
});

client.Segitiga({ alas: 4, tinggi: 6 }, (err, res) => {
  console.log("Luas Segitiga:", res.hasil);
});

client.Lingkaran({ jariJari: 7 }, (err, res) => {
  console.log("Luas Lingkaran:", res.hasil);
});
