/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export const protobufPackage = "mapeo";
export const Translation_1_DocRefType = {
    type_unspecified: "type_unspecified",
    deviceInfo: "deviceInfo",
    preset: "preset",
    field: "field",
    observation: "observation",
    projectSettings: "projectSettings",
    role: "role",
    track: "track",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function translation_1_DocRefTypeFromJSON(object) {
    switch (object) {
        case 0:
        case "type_unspecified":
            return Translation_1_DocRefType.type_unspecified;
        case 1:
        case "deviceInfo":
            return Translation_1_DocRefType.deviceInfo;
        case 2:
        case "preset":
            return Translation_1_DocRefType.preset;
        case 3:
        case "field":
            return Translation_1_DocRefType.field;
        case 4:
        case "observation":
            return Translation_1_DocRefType.observation;
        case 5:
        case "projectSettings":
            return Translation_1_DocRefType.projectSettings;
        case 6:
        case "role":
            return Translation_1_DocRefType.role;
        case 7:
        case "track":
            return Translation_1_DocRefType.track;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Translation_1_DocRefType.UNRECOGNIZED;
    }
}
export function translation_1_DocRefTypeToNumber(object) {
    switch (object) {
        case Translation_1_DocRefType.type_unspecified:
            return 0;
        case Translation_1_DocRefType.deviceInfo:
            return 1;
        case Translation_1_DocRefType.preset:
            return 2;
        case Translation_1_DocRefType.field:
            return 3;
        case Translation_1_DocRefType.observation:
            return 4;
        case Translation_1_DocRefType.projectSettings:
            return 5;
        case Translation_1_DocRefType.role:
            return 6;
        case Translation_1_DocRefType.track:
            return 7;
        case Translation_1_DocRefType.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBaseTranslation_1() {
    return {
        common: undefined,
        docRef: undefined,
        propertyRef: "",
        languageCode: "",
        regionCode: undefined,
        message: "",
        docRefType: Translation_1_DocRefType.type_unspecified,
    };
}
export const Translation_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.docRef !== undefined) {
            Translation_1_DocRef.encode(message.docRef, writer.uint32(18).fork()).ldelim();
        }
        if (message.propertyRef !== "") {
            writer.uint32(26).string(message.propertyRef);
        }
        if (message.languageCode !== "") {
            writer.uint32(34).string(message.languageCode);
        }
        if (message.regionCode !== undefined) {
            writer.uint32(42).string(message.regionCode);
        }
        if (message.message !== "") {
            writer.uint32(50).string(message.message);
        }
        if (message.docRefType !== Translation_1_DocRefType.type_unspecified) {
            writer.uint32(56).int32(translation_1_DocRefTypeToNumber(message.docRefType));
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseTranslation_1();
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
                    message.docRef = Translation_1_DocRef.decode(reader, reader.uint32());
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.propertyRef = reader.string();
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.languageCode = reader.string();
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.regionCode = reader.string();
                    continue;
                case 6:
                    if (tag !== 50) {
                        break;
                    }
                    message.message = reader.string();
                    continue;
                case 7:
                    if (tag !== 56) {
                        break;
                    }
                    message.docRefType = translation_1_DocRefTypeFromJSON(reader.int32());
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
function createBaseTranslation_1_DocRef() {
    return { docId: Buffer.alloc(0), versionId: undefined };
}
export const Translation_1_DocRef = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.docId.length !== 0) {
            writer.uint32(10).bytes(message.docId);
        }
        if (message.versionId !== undefined) {
            VersionId_1.encode(message.versionId, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseTranslation_1_DocRef();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.docId = reader.bytes();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.versionId = VersionId_1.decode(reader, reader.uint32());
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
