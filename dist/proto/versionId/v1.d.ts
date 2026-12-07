import _m0 from "protobufjs/minimal.js";
export declare const protobufPackage = "mapeo";
export interface VersionId_1 {
    coreDiscoveryKey: Buffer;
    index: number;
}
export declare const VersionId_1: {
    encode(message: VersionId_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): VersionId_1;
};
