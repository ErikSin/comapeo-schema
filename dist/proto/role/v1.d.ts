import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export declare const protobufPackage = "mapeo";
export interface Role_1 {
    common: Common_1 | undefined;
    roleId: Buffer;
    fromIndex?: number | undefined;
    reason?: string | undefined;
}
export declare const Role_1: {
    encode(message: Role_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Role_1;
};
