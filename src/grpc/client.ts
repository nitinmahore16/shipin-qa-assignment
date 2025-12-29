import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';

const PROTO_PATH = __dirname + '/sample.proto';

const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const proto: any = grpc.loadPackageDefinition(packageDefinition);

export function createClient() {
  return new proto.grpcbin.GRPCBin('grpcb.in:9000', grpc.credentials.createInsecure());
}

// Example CRUD-style calls can be built similarly depending on proto definitions.
