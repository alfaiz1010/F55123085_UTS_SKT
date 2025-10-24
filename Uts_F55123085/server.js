import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load proto
const PROTO_PATH = path.join(__dirname, 'proto', 'luas.proto');
const packageDef = protoLoader.loadSync(PROTO_PATH, {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const luasPackage = grpcObject.luas;

// Implementasi fungsi
const server = new grpc.Server();

server.addService(luasPackage.HitungLuas.service, {
  Persegi: (call, callback) => {
    const { sisi } = call.request;
    const hasil = sisi * sisi;
    callback(null, { hasil });
  },
  PersegiPanjang: (call, callback) => {
    const { panjang, lebar } = call.request;
    const hasil = panjang * lebar;
    callback(null, { hasil });
  },
  Segitiga: (call, callback) => {
    const { alas, tinggi } = call.request;
    const hasil = 0.5 * alas * tinggi;
    callback(null, { hasil });
  },
  Lingkaran: (call, callback) => {
    const { jariJari } = call.request;
    const hasil = Math.PI * jariJari * jariJari;
    callback(null, { hasil });
  }
});

// Jalankan server
const PORT = 50051;
server.bindAsync(
  `0.0.0.0:${PORT}`,
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log(`🚀 gRPC server berjalan di port ${PORT}`);
    server.start();
  }
);
