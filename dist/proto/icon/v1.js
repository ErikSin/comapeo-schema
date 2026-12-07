/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export const protobufPackage = "mapeo";
export const Icon_1_IconVariantPng_PixelDensity = {
    pixel_density_unspecified: "pixel_density_unspecified",
    x1: "x1",
    x2: "x2",
    x3: "x3",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function icon_1_IconVariantPng_PixelDensityFromJSON(object) {
    switch (object) {
        case 0:
        case "pixel_density_unspecified":
            return Icon_1_IconVariantPng_PixelDensity.pixel_density_unspecified;
        case 1:
        case "x1":
            return Icon_1_IconVariantPng_PixelDensity.x1;
        case 2:
        case "x2":
            return Icon_1_IconVariantPng_PixelDensity.x2;
        case 3:
        case "x3":
            return Icon_1_IconVariantPng_PixelDensity.x3;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Icon_1_IconVariantPng_PixelDensity.UNRECOGNIZED;
    }
}
export function icon_1_IconVariantPng_PixelDensityToNumber(object) {
    switch (object) {
        case Icon_1_IconVariantPng_PixelDensity.pixel_density_unspecified:
            return 0;
        case Icon_1_IconVariantPng_PixelDensity.x1:
            return 1;
        case Icon_1_IconVariantPng_PixelDensity.x2:
            return 2;
        case Icon_1_IconVariantPng_PixelDensity.x3:
            return 3;
        case Icon_1_IconVariantPng_PixelDensity.UNRECOGNIZED:
        default:
            return -1;
    }
}
export const Icon_1_IconVariant_Size = {
    size_unspecified: "size_unspecified",
    small: "small",
    medium: "medium",
    large: "large",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function icon_1_IconVariant_SizeFromJSON(object) {
    switch (object) {
        case 0:
        case "size_unspecified":
            return Icon_1_IconVariant_Size.size_unspecified;
        case 1:
        case "small":
            return Icon_1_IconVariant_Size.small;
        case 2:
        case "medium":
            return Icon_1_IconVariant_Size.medium;
        case 3:
        case "large":
            return Icon_1_IconVariant_Size.large;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Icon_1_IconVariant_Size.UNRECOGNIZED;
    }
}
export function icon_1_IconVariant_SizeToNumber(object) {
    switch (object) {
        case Icon_1_IconVariant_Size.size_unspecified:
            return 0;
        case Icon_1_IconVariant_Size.small:
            return 1;
        case Icon_1_IconVariant_Size.medium:
            return 2;
        case Icon_1_IconVariant_Size.large:
            return 3;
        case Icon_1_IconVariant_Size.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBaseIcon_1() {
    return { common: undefined, name: "", variants: [] };
}
export const Icon_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.name !== "") {
            writer.uint32(18).string(message.name);
        }
        for (const v of message.variants) {
            Icon_1_IconVariant.encode(v, writer.uint32(26).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseIcon_1();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.common = Common_1.decode(reader, reader.uint32());
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.variants.push(Icon_1_IconVariant.decode(reader, reader.uint32()));
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseIcon_1_IconVariantSvg() {
    return {};
}
export const Icon_1_IconVariantSvg = {
    encode(_, writer = _m0.Writer.create()) {
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseIcon_1_IconVariantSvg();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseIcon_1_IconVariantPng() {
    return { pixelDensity: Icon_1_IconVariantPng_PixelDensity.pixel_density_unspecified };
}
export const Icon_1_IconVariantPng = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.pixelDensity !== Icon_1_IconVariantPng_PixelDensity.pixel_density_unspecified) {
            writer.uint32(8).int32(icon_1_IconVariantPng_PixelDensityToNumber(message.pixelDensity));
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseIcon_1_IconVariantPng();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 8) {
                        break;
                    }
                    message.pixelDensity = icon_1_IconVariantPng_PixelDensityFromJSON(reader.int32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseIcon_1_IconVariant() {
    return { variant: undefined, size: Icon_1_IconVariant_Size.size_unspecified, blobVersionId: undefined };
}
export const Icon_1_IconVariant = {
    encode(message, writer = _m0.Writer.create()) {
        var _a;
        switch ((_a = message.variant) === null || _a === void 0 ? void 0 : _a.$case) {
            case "svgIcon":
                Icon_1_IconVariantSvg.encode(message.variant.svgIcon, writer.uint32(10).fork()).ldelim();
                break;
            case "pngIcon":
                Icon_1_IconVariantPng.encode(message.variant.pngIcon, writer.uint32(18).fork()).ldelim();
                break;
        }
        if (message.size !== Icon_1_IconVariant_Size.size_unspecified) {
            writer.uint32(24).int32(icon_1_IconVariant_SizeToNumber(message.size));
        }
        if (message.blobVersionId !== undefined) {
            Icon_1_IconVariant_BlobVersionId.encode(message.blobVersionId, writer.uint32(34).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseIcon_1_IconVariant();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.variant = { $case: "svgIcon", svgIcon: Icon_1_IconVariantSvg.decode(reader, reader.uint32()) };
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.variant = { $case: "pngIcon", pngIcon: Icon_1_IconVariantPng.decode(reader, reader.uint32()) };
                    continue;
                case 3:
                    if (tag !== 24) {
                        break;
                    }
                    message.size = icon_1_IconVariant_SizeFromJSON(reader.int32());
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.blobVersionId = Icon_1_IconVariant_BlobVersionId.decode(reader, reader.uint32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseIcon_1_IconVariant_BlobVersionId() {
    return { coreDiscoveryKey: Buffer.alloc(0), index: 0 };
}
export const Icon_1_IconVariant_BlobVersionId = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.coreDiscoveryKey.length !== 0) {
            writer.uint32(10).bytes(message.coreDiscoveryKey);
        }
        if (message.index !== 0) {
            writer.uint32(16).int32(message.index);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseIcon_1_IconVariant_BlobVersionId();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.coreDiscoveryKey = reader.bytes();
                    continue;
                case 2:
                    if (tag !== 16) {
                        break;
                    }
                    message.index = reader.int32();
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
