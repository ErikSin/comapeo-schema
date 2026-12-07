import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export declare const protobufPackage = "mapeo";
export interface Icon_1 {
    common: Common_1 | undefined;
    name: string;
    variants: Icon_1_IconVariant[];
}
export interface Icon_1_IconVariantSvg {
}
export interface Icon_1_IconVariantPng {
    pixelDensity: Icon_1_IconVariantPng_PixelDensity;
}
export declare const Icon_1_IconVariantPng_PixelDensity: {
    readonly pixel_density_unspecified: "pixel_density_unspecified";
    readonly x1: "x1";
    readonly x2: "x2";
    readonly x3: "x3";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Icon_1_IconVariantPng_PixelDensity = typeof Icon_1_IconVariantPng_PixelDensity[keyof typeof Icon_1_IconVariantPng_PixelDensity];
export declare function icon_1_IconVariantPng_PixelDensityFromJSON(object: any): Icon_1_IconVariantPng_PixelDensity;
export declare function icon_1_IconVariantPng_PixelDensityToNumber(object: Icon_1_IconVariantPng_PixelDensity): number;
export interface Icon_1_IconVariant {
    variant?: {
        $case: "svgIcon";
        svgIcon: Icon_1_IconVariantSvg;
    } | {
        $case: "pngIcon";
        pngIcon: Icon_1_IconVariantPng;
    } | undefined;
    size: Icon_1_IconVariant_Size;
    blobVersionId: Icon_1_IconVariant_BlobVersionId | undefined;
}
export declare const Icon_1_IconVariant_Size: {
    readonly size_unspecified: "size_unspecified";
    readonly small: "small";
    readonly medium: "medium";
    readonly large: "large";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Icon_1_IconVariant_Size = typeof Icon_1_IconVariant_Size[keyof typeof Icon_1_IconVariant_Size];
export declare function icon_1_IconVariant_SizeFromJSON(object: any): Icon_1_IconVariant_Size;
export declare function icon_1_IconVariant_SizeToNumber(object: Icon_1_IconVariant_Size): number;
export interface Icon_1_IconVariant_BlobVersionId {
    coreDiscoveryKey: Buffer;
    index: number;
}
export declare const Icon_1: {
    encode(message: Icon_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Icon_1;
};
export declare const Icon_1_IconVariantSvg: {
    encode(_: Icon_1_IconVariantSvg, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Icon_1_IconVariantSvg;
};
export declare const Icon_1_IconVariantPng: {
    encode(message: Icon_1_IconVariantPng, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Icon_1_IconVariantPng;
};
export declare const Icon_1_IconVariant: {
    encode(message: Icon_1_IconVariant, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Icon_1_IconVariant;
};
export declare const Icon_1_IconVariant_BlobVersionId: {
    encode(message: Icon_1_IconVariant_BlobVersionId, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Icon_1_IconVariant_BlobVersionId;
};
