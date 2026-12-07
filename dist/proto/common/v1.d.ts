import _m0 from "protobufjs/minimal.js";
import { VersionId_1 } from "../versionId/v1.js";
export declare const protobufPackage = "mapeo";
export interface Common_1 {
    /** 32-byte random generated number */
    docId: Buffer;
    links: VersionId_1[];
    createdAt: string | undefined;
    updatedAt: string | undefined;
    originalVersionId: VersionId_1 | undefined;
    deleted: boolean;
}
export declare const Common_1: {
    encode(message: Common_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Common_1;
};
