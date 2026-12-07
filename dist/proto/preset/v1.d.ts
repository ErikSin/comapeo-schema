import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1 } from "../tags/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export declare const protobufPackage = "mapeo";
export interface Preset_1 {
    common: Common_1 | undefined;
    name: string;
    geometry: Preset_1_Geometry[];
    tags: {
        [key: string]: TagValue_1;
    };
    addTags: {
        [key: string]: TagValue_1;
    };
    removeTags: {
        [key: string]: TagValue_1;
    };
    fieldRefs: Preset_1_FieldRef[];
    iconRef?: Preset_1_IconRef | undefined;
    terms: string[];
    color?: string | undefined;
}
export declare const Preset_1_Geometry: {
    readonly geometry_unspecified: "geometry_unspecified";
    readonly point: "point";
    readonly vertex: "vertex";
    readonly line: "line";
    readonly area: "area";
    readonly relation: "relation";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Preset_1_Geometry = typeof Preset_1_Geometry[keyof typeof Preset_1_Geometry];
export declare function preset_1_GeometryFromJSON(object: any): Preset_1_Geometry;
export declare function preset_1_GeometryToNumber(object: Preset_1_Geometry): number;
export interface Preset_1_TagsEntry {
    key: string;
    value: TagValue_1 | undefined;
}
export interface Preset_1_AddTagsEntry {
    key: string;
    value: TagValue_1 | undefined;
}
export interface Preset_1_RemoveTagsEntry {
    key: string;
    value: TagValue_1 | undefined;
}
export interface Preset_1_FieldRef {
    docId: Buffer;
    versionId: VersionId_1 | undefined;
}
export interface Preset_1_IconRef {
    docId: Buffer;
    versionId: VersionId_1 | undefined;
}
export declare const Preset_1: {
    encode(message: Preset_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Preset_1;
};
export declare const Preset_1_TagsEntry: {
    encode(message: Preset_1_TagsEntry, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Preset_1_TagsEntry;
};
export declare const Preset_1_AddTagsEntry: {
    encode(message: Preset_1_AddTagsEntry, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Preset_1_AddTagsEntry;
};
export declare const Preset_1_RemoveTagsEntry: {
    encode(message: Preset_1_RemoveTagsEntry, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Preset_1_RemoveTagsEntry;
};
export declare const Preset_1_FieldRef: {
    encode(message: Preset_1_FieldRef, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Preset_1_FieldRef;
};
export declare const Preset_1_IconRef: {
    encode(message: Preset_1_IconRef, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Preset_1_IconRef;
};
