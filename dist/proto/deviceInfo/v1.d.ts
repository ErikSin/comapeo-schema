import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export declare const protobufPackage = "mapeo";
export interface DeviceInfo_1 {
    common: Common_1 | undefined;
    name: string;
    deviceType: DeviceInfo_1_DeviceType;
    selfHostedServerDetails?: DeviceInfo_1_SelfHostedServerDetails | undefined;
}
export declare const DeviceInfo_1_DeviceType: {
    readonly device_type_unspecified: "device_type_unspecified";
    readonly mobile: "mobile";
    readonly tablet: "tablet";
    readonly desktop: "desktop";
    readonly selfHostedServer: "selfHostedServer";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type DeviceInfo_1_DeviceType = typeof DeviceInfo_1_DeviceType[keyof typeof DeviceInfo_1_DeviceType];
export declare function deviceInfo_1_DeviceTypeFromJSON(object: any): DeviceInfo_1_DeviceType;
export declare function deviceInfo_1_DeviceTypeToNumber(object: DeviceInfo_1_DeviceType): number;
export interface DeviceInfo_1_SelfHostedServerDetails {
    baseUrl: string;
}
export declare const DeviceInfo_1: {
    encode(message: DeviceInfo_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): DeviceInfo_1;
};
export declare const DeviceInfo_1_SelfHostedServerDetails: {
    encode(message: DeviceInfo_1_SelfHostedServerDetails, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): DeviceInfo_1_SelfHostedServerDetails;
};
