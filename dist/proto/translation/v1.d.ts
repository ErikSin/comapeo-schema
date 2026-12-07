import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export declare const protobufPackage = "mapeo";
export interface Translation_1 {
    common: Common_1 | undefined;
    docRef: Translation_1_DocRef | undefined;
    propertyRef: string;
    languageCode: string;
    regionCode?: string | undefined;
    message: string;
    docRefType: Translation_1_DocRefType;
}
export declare const Translation_1_DocRefType: {
    readonly type_unspecified: "type_unspecified";
    readonly deviceInfo: "deviceInfo";
    readonly preset: "preset";
    readonly field: "field";
    readonly observation: "observation";
    readonly projectSettings: "projectSettings";
    readonly role: "role";
    readonly track: "track";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Translation_1_DocRefType = typeof Translation_1_DocRefType[keyof typeof Translation_1_DocRefType];
export declare function translation_1_DocRefTypeFromJSON(object: any): Translation_1_DocRefType;
export declare function translation_1_DocRefTypeToNumber(object: Translation_1_DocRefType): number;
export interface Translation_1_DocRef {
    docId: Buffer;
    versionId: VersionId_1 | undefined;
}
export declare const Translation_1: {
    encode(message: Translation_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Translation_1;
};
export declare const Translation_1_DocRef: {
    encode(message: Translation_1_DocRef, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Translation_1_DocRef;
};
