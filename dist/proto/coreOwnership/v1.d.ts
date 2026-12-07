import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export declare const protobufPackage = "mapeo";
export interface CoreOwnership_1 {
    common: Common_1 | undefined;
    authCoreId: Buffer;
    configCoreId: Buffer;
    dataCoreId: Buffer;
    blobCoreId: Buffer;
    blobIndexCoreId: Buffer;
    coreSignatures: CoreOwnership_1_CoreSignatures | undefined;
    identitySignature: Buffer;
}
export interface CoreOwnership_1_CoreSignatures {
    auth: Buffer;
    config: Buffer;
    data: Buffer;
    blob: Buffer;
    blobIndex: Buffer;
}
export declare const CoreOwnership_1: {
    encode(message: CoreOwnership_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): CoreOwnership_1;
};
export declare const CoreOwnership_1_CoreSignatures: {
    encode(message: CoreOwnership_1_CoreSignatures, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): CoreOwnership_1_CoreSignatures;
};
