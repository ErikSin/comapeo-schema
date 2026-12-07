/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1 } from "../tags/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export const protobufPackage = "mapeo";
export const Preset_1_Geometry = {
    geometry_unspecified: "geometry_unspecified",
    point: "point",
    vertex: "vertex",
    line: "line",
    area: "area",
    relation: "relation",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function preset_1_GeometryFromJSON(object) {
    switch (object) {
        case 0:
        case "geometry_unspecified":
            return Preset_1_Geometry.geometry_unspecified;
        case 1:
        case "point":
            return Preset_1_Geometry.point;
        case 2:
        case "vertex":
            return Preset_1_Geometry.vertex;
        case 3:
        case "line":
            return Preset_1_Geometry.line;
        case 4:
        case "area":
            return Preset_1_Geometry.area;
        case 5:
        case "relation":
            return Preset_1_Geometry.relation;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Preset_1_Geometry.UNRECOGNIZED;
    }
}
export function preset_1_GeometryToNumber(object) {
    switch (object) {
        case Preset_1_Geometry.geometry_unspecified:
            return 0;
        case Preset_1_Geometry.point:
            return 1;
        case Preset_1_Geometry.vertex:
            return 2;
        case Preset_1_Geometry.line:
            return 3;
        case Preset_1_Geometry.area:
            return 4;
        case Preset_1_Geometry.relation:
            return 5;
        case Preset_1_Geometry.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBasePreset_1() {
    return {
        common: undefined,
        name: "",
        geometry: [],
        tags: {},
        addTags: {},
        removeTags: {},
        fieldRefs: [],
        iconRef: undefined,
        terms: [],
        color: undefined,
    };
}
export const Preset_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.name !== "") {
            writer.uint32(42).string(message.name);
        }
        writer.uint32(50).fork();
        for (const v of message.geometry) {
            writer.int32(preset_1_GeometryToNumber(v));
        }
        writer.ldelim();
        Object.entries(message.tags).forEach(([key, value]) => {
            Preset_1_TagsEntry.encode({ key: key, value }, writer.uint32(58).fork()).ldelim();
        });
        Object.entries(message.addTags).forEach(([key, value]) => {
            Preset_1_AddTagsEntry.encode({ key: key, value }, writer.uint32(66).fork()).ldelim();
        });
        Object.entries(message.removeTags).forEach(([key, value]) => {
            Preset_1_RemoveTagsEntry.encode({ key: key, value }, writer.uint32(74).fork()).ldelim();
        });
        for (const v of message.fieldRefs) {
            Preset_1_FieldRef.encode(v, writer.uint32(82).fork()).ldelim();
        }
        if (message.iconRef !== undefined) {
            Preset_1_IconRef.encode(message.iconRef, writer.uint32(90).fork()).ldelim();
        }
        for (const v of message.terms) {
            writer.uint32(98).string(v);
        }
        if (message.color !== undefined) {
            writer.uint32(106).string(message.color);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBasePreset_1();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.common = Common_1.decode(reader, reader.uint32());
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                case 6:
                    if (tag === 48) {
                        message.geometry.push(preset_1_GeometryFromJSON(reader.int32()));
                        continue;
                    }
                    if (tag === 50) {
                        const end2 = reader.uint32() + reader.pos;
                        while (reader.pos < end2) {
                            message.geometry.push(preset_1_GeometryFromJSON(reader.int32()));
                        }
                        continue;
                    }
                    break;
                case 7:
                    if (tag !== 58) {
                        break;
                    }
                    const entry7 = Preset_1_TagsEntry.decode(reader, reader.uint32());
                    if (entry7.value !== undefined) {
                        message.tags[entry7.key] = entry7.value;
                    }
                    continue;
                case 8:
                    if (tag !== 66) {
                        break;
                    }
                    const entry8 = Preset_1_AddTagsEntry.decode(reader, reader.uint32());
                    if (entry8.value !== undefined) {
                        message.addTags[entry8.key] = entry8.value;
                    }
                    continue;
                case 9:
                    if (tag !== 74) {
                        break;
                    }
                    const entry9 = Preset_1_RemoveTagsEntry.decode(reader, reader.uint32());
                    if (entry9.value !== undefined) {
                        message.removeTags[entry9.key] = entry9.value;
                    }
                    continue;
                case 10:
                    if (tag !== 82) {
                        break;
                    }
                    message.fieldRefs.push(Preset_1_FieldRef.decode(reader, reader.uint32()));
                    continue;
                case 11:
                    if (tag !== 90) {
                        break;
                    }
                    message.iconRef = Preset_1_IconRef.decode(reader, reader.uint32());
                    continue;
                case 12:
                    if (tag !== 98) {
                        break;
                    }
                    message.terms.push(reader.string());
                    continue;
                case 13:
                    if (tag !== 106) {
                        break;
                    }
                    message.color = reader.string();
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
function createBasePreset_1_TagsEntry() {
    return { key: "", value: undefined };
}
export const Preset_1_TagsEntry = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.key !== "") {
            writer.uint32(10).string(message.key);
        }
        if (message.value !== undefined) {
            TagValue_1.encode(message.value, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBasePreset_1_TagsEntry();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.key = reader.string();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.value = TagValue_1.decode(reader, reader.uint32());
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
function createBasePreset_1_AddTagsEntry() {
    return { key: "", value: undefined };
}
export const Preset_1_AddTagsEntry = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.key !== "") {
            writer.uint32(10).string(message.key);
        }
        if (message.value !== undefined) {
            TagValue_1.encode(message.value, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBasePreset_1_AddTagsEntry();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.key = reader.string();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.value = TagValue_1.decode(reader, reader.uint32());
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
function createBasePreset_1_RemoveTagsEntry() {
    return { key: "", value: undefined };
}
export const Preset_1_RemoveTagsEntry = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.key !== "") {
            writer.uint32(10).string(message.key);
        }
        if (message.value !== undefined) {
            TagValue_1.encode(message.value, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBasePreset_1_RemoveTagsEntry();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.key = reader.string();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.value = TagValue_1.decode(reader, reader.uint32());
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
function createBasePreset_1_FieldRef() {
    return { docId: Buffer.alloc(0), versionId: undefined };
}
export const Preset_1_FieldRef = {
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
        const message = createBasePreset_1_FieldRef();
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
function createBasePreset_1_IconRef() {
    return { docId: Buffer.alloc(0), versionId: undefined };
}
export const Preset_1_IconRef = {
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
        const message = createBasePreset_1_IconRef();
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
