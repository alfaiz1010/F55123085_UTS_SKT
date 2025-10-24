import { parentPort, workerData } from "worker_threads";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROTO_PATH = path.join(__dirname, "proto", "luas.proto");
const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObject = grpc.loadPackageDefinition(packageDef);
const luasPackage = grpcObject.luas;

const client = new luasPackage.HitungLuas(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

const { shape, data } = workerData;

function hitungLuas(shape, data) {
  return new Promise((resolve, reject) => {
    switch (shape) {
      case "persegi":
        client.Persegi({ sisi: data.sisi }, (err, res) => {
          if (err) return reject(err);
          resolve(res.hasil);
        });
        break;

      case "persegi panjang":
        client.PersegiPanjang(
          { panjang: data.panjang, lebar: data.lebar },
          (err, res) => {
            if (err) return reject(err);
            resolve(res.hasil);
          }
        );
        break;

      case "segitiga":
        client.Segitiga(
          { alas: data.alas, tinggi: data.tinggi },
          (err, res) => {
            if (err) return reject(err);
            resolve(res.hasil);
          }
        );
        break;

      case "lingkaran":
        client.Lingkaran({ jariJari: data.jariJari }, (err, res) => {
          if (err) return reject(err);
          resolve(res.hasil);
        });
        break;

      default:
        reject(new Error(`Bentuk ${shape} tidak dikenali`));
    }
  });
}

(async () => {
  try {
    const luas = await hitungLuas(shape, data);
    parentPort.postMessage({ shape, luas });
  } catch (err) {
    parentPort.postMessage({ shape, error: err.message });
  }
})();
