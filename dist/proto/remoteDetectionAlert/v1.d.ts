import { Geometry } from "@comapeo/geometry";
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1 } from "../tags/v1.js";
export declare const protobufPackage = "mapeo";
export interface RemoteDetectionAlert_1 {
    common: Common_1 | undefined;
    detectionDateStart: string | undefined;
    detectionDateEnd: string | undefined;
    sourceId: string;
    geometry: Geometry | undefined;
    metadata: {
        [key: string]: TagValue_1;
    };
}
export interface RemoteDetectionAlert_1_MetadataEntry {
    key: string;
    value: TagValue_1 | undefined;
}
export declare const RemoteDetectionAlert_1: {
    encode(message: RemoteDetectionAlert_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): RemoteDetectionAlert_1;
};
export declare const RemoteDetectionAlert_1_MetadataEntry: {
    encode(message: RemoteDetectionAlert_1_MetadataEntry, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): RemoteDetectionAlert_1_MetadataEntry;
};
