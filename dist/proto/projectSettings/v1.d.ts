import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export declare const protobufPackage = "mapeo";
export interface ProjectSettings_1 {
    common: Common_1 | undefined;
    defaultPresets?: ProjectSettings_1_DefaultPresets | undefined;
    configMetadata?: ProjectSettings_1_ConfigMetadata | undefined;
    name?: string | undefined;
    projectDescription?: string | undefined;
    projectColor?: string | undefined;
    sendStats: boolean;
}
export interface ProjectSettings_1_DefaultPresets {
    point: Buffer[];
    area: Buffer[];
    vertex: Buffer[];
    line: Buffer[];
    relation: Buffer[];
}
export interface ProjectSettings_1_ConfigMetadata {
    name: string;
    buildDate: string | undefined;
    importDate: string | undefined;
    fileVersion: string;
}
export declare const ProjectSettings_1: {
    encode(message: ProjectSettings_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): ProjectSettings_1;
};
export declare const ProjectSettings_1_DefaultPresets: {
    encode(message: ProjectSettings_1_DefaultPresets, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): ProjectSettings_1_DefaultPresets;
};
export declare const ProjectSettings_1_ConfigMetadata: {
    encode(message: ProjectSettings_1_ConfigMetadata, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): ProjectSettings_1_ConfigMetadata;
};
