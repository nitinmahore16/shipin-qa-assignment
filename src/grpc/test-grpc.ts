import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";

const PROTO_PATH = __dirname + "/sample.proto";

const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj: any = grpc.loadPackageDefinition(packageDef);

const client = new grpcObj.grpcbin.GRPCBin(
  "grpcb.in:9000",
  grpc.credentials.createInsecure()
);

client.DummyUnary(
  { message: "Hello from Nitin QA 🚀" },
  (err: any, response: any) => {
    if (err) {
      console.error("❌ Error", err);
    } else {
      console.log("✅ Response:", response);
    }
  }
);
