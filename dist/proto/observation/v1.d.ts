import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1 } from "../tags/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export declare const protobufPackage = "mapeo";
export interface Observation_1 {
    common: Common_1 | undefined;
    lat?: number | undefined;
    lon?: number | undefined;
    attachments: Observation_1_Attachment[];
    /** TAGS */
    tags: {
        [key: string]: TagValue_1;
    };
    metadata?: Observation_1_Metadata | undefined;
    presetRef?: Observation_1_PresetRef | undefined;
}
/** ATTACHMENT */
export declare const Observation_1_AttachmentType: {
    readonly attachment_type_unspecified: "attachment_type_unspecified";
    readonly photo: "photo";
    readonly video: "video";
    readonly audio: "audio";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Observation_1_AttachmentType = typeof Observation_1_AttachmentType[keyof typeof Observation_1_AttachmentType];
export declare function observation_1_AttachmentTypeFromJSON(object: any): Observation_1_AttachmentType;
export declare function observation_1_AttachmentTypeToNumber(object: Observation_1_AttachmentType): number;
export interface Observation_1_PhotoExif {
    ApertureValue?: number | undefined;
    ExposureTime?: number | undefined;
    Flash?: number | undefined;
    FocalLength?: number | undefined;
    ISOSpeedRatings?: number | undefined;
    ImageLength?: number | undefined;
    ImageWidth?: number | undefined;
    Make?: string | undefined;
    Model?: string | undefined;
    Orientation?: number | undefined;
    ShutterSpeedValue?: number | undefined;
    FNumber?: number | undefined;
}
export interface Observation_1_Attachment {
    driveDiscoveryId: Buffer;
    name: string;
    type: Observation_1_AttachmentType;
    hash: Buffer;
    photoExif?: Observation_1_PhotoExif | undefined;
    createdAt?: string | undefined;
    position?: Observation_1_Position | undefined;
    external: boolean;
}
export interface Observation_1_TagsEntry {
    key: string;
    value: TagValue_1 | undefined;
}
/** METADATA */
export interface Observation_1_Metadata {
    manualLocation?: boolean | undefined;
    position?: Observation_1_Position | undefined;
    lastSavedPosition?: Observation_1_Position | undefined;
    positionProvider?: Observation_1_Metadata_PositionProvider | undefined;
}
export interface Observation_1_Metadata_PositionProvider {
    gpsAvailable?: boolean | undefined;
    passiveAvailable?: boolean | undefined;
    locationServicesEnabled: boolean;
    networkAvailable?: boolean | undefined;
}
export interface Observation_1_PresetRef {
    docId: Buffer;
    versionId: VersionId_1 | undefined;
}
export interface Observation_1_Position {
    timestamp: string | undefined;
    mocked?: boolean | undefined;
    coords?: Observation_1_Position_Coords | undefined;
}
export interface Observation_1_Position_Coords {
    latitude: number;
    longitude: number;
    altitude?: number | undefined;
    heading?: number | undefined;
    speed?: number | undefined;
    accuracy?: number | undefined;
    altitudeAccuracy?: number | undefined;
}
export declare const Observation_1: {
    encode(message: Observation_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1;
};
export declare const Observation_1_PhotoExif: {
    encode(message: Observation_1_PhotoExif, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_PhotoExif;
};
export declare const Observation_1_Attachment: {
    encode(message: Observation_1_Attachment, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_Attachment;
};
export declare const Observation_1_TagsEntry: {
    encode(message: Observation_1_TagsEntry, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_TagsEntry;
};
export declare const Observation_1_Metadata: {
    encode(message: Observation_1_Metadata, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_Metadata;
};
export declare const Observation_1_Metadata_PositionProvider: {
    encode(message: Observation_1_Metadata_PositionProvider, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_Metadata_PositionProvider;
};
export declare const Observation_1_PresetRef: {
    encode(message: Observation_1_PresetRef, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_PresetRef;
};
export declare const Observation_1_Position: {
    encode(message: Observation_1_Position, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_Position;
};
export declare const Observation_1_Position_Coords: {
    encode(message: Observation_1_Position_Coords, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Observation_1_Position_Coords;
};
