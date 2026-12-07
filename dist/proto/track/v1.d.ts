import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1 } from "../tags/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export declare const protobufPackage = "mapeo";
export interface Track_1 {
    common: Common_1 | undefined;
    locations: Track_1_Position[];
    observationRefs: Track_1_ObservationRef[];
    tags: {
        [key: string]: TagValue_1;
    };
    presetRef?: Track_1_PresetRef | undefined;
}
export interface Track_1_TagsEntry {
    key: string;
    value: TagValue_1 | undefined;
}
export interface Track_1_PresetRef {
    docId: Buffer;
    versionId: VersionId_1 | undefined;
}
export interface Track_1_ObservationRef {
    docId: Buffer;
    versionId: VersionId_1 | undefined;
}
export interface Track_1_Position {
    timestamp: string | undefined;
    mocked: boolean;
    coords: Track_1_Position_Coords | undefined;
}
export interface Track_1_Position_Coords {
    latitude: number;
    longitude: number;
    altitude?: number | undefined;
    heading?: number | undefined;
    speed?: number | undefined;
    accuracy?: number | undefined;
}
export declare const Track_1: {
    encode(message: Track_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Track_1;
};
export declare const Track_1_TagsEntry: {
    encode(message: Track_1_TagsEntry, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Track_1_TagsEntry;
};
export declare const Track_1_PresetRef: {
    encode(message: Track_1_PresetRef, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Track_1_PresetRef;
};
export declare const Track_1_ObservationRef: {
    encode(message: Track_1_ObservationRef, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Track_1_ObservationRef;
};
export declare const Track_1_Position: {
    encode(message: Track_1_Position, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Track_1_Position;
};
export declare const Track_1_Position_Coords: {
    encode(message: Track_1_Position_Coords, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Track_1_Position_Coords;
};
