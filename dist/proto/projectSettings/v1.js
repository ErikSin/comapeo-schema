/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { Timestamp } from "../google/protobuf/timestamp.js";
export const protobufPackage = "mapeo";
function createBaseProjectSettings_1() {
    return {
        common: undefined,
        defaultPresets: undefined,
        configMetadata: undefined,
        name: undefined,
        projectDescription: undefined,
        projectColor: undefined,
        sendStats: false,
    };
}
export const ProjectSettings_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.defaultPresets !== undefined) {
            ProjectSettings_1_DefaultPresets.encode(message.defaultPresets, writer.uint32(18).fork()).ldelim();
        }
        if (message.configMetadata !== undefined) {
            ProjectSettings_1_ConfigMetadata.encode(message.configMetadata, writer.uint32(26).fork()).ldelim();
        }
        if (message.name !== undefined) {
            writer.uint32(34).string(message.name);
        }
        if (message.projectDescription !== undefined) {
            writer.uint32(42).string(message.projectDescription);
        }
        if (message.projectColor !== undefined) {
            writer.uint32(50).string(message.projectColor);
        }
        if (message.sendStats === true) {
            writer.uint32(56).bool(message.sendStats);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseProjectSettings_1();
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
                    message.defaultPresets = ProjectSettings_1_DefaultPresets.decode(reader, reader.uint32());
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.configMetadata = ProjectSettings_1_ConfigMetadata.decode(reader, reader.uint32());
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.projectDescription = reader.string();
                    continue;
                case 6:
                    if (tag !== 50) {
                        break;
                    }
                    message.projectColor = reader.string();
                    continue;
                case 7:
                    if (tag !== 56) {
                        break;
                    }
                    message.sendStats = reader.bool();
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
function createBaseProjectSettings_1_DefaultPresets() {
    return { point: [], area: [], vertex: [], line: [], relation: [] };
}
export const ProjectSettings_1_DefaultPresets = {
    encode(message, writer = _m0.Writer.create()) {
        for (const v of message.point) {
            writer.uint32(10).bytes(v);
        }
        for (const v of message.area) {
            writer.uint32(18).bytes(v);
        }
        for (const v of message.vertex) {
            writer.uint32(26).bytes(v);
        }
        for (const v of message.line) {
            writer.uint32(34).bytes(v);
        }
        for (const v of message.relation) {
            writer.uint32(42).bytes(v);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseProjectSettings_1_DefaultPresets();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.point.push(reader.bytes());
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.area.push(reader.bytes());
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.vertex.push(reader.bytes());
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.line.push(reader.bytes());
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.relation.push(reader.bytes());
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
function createBaseProjectSettings_1_ConfigMetadata() {
    return { name: "", buildDate: undefined, importDate: undefined, fileVersion: "" };
}
export const ProjectSettings_1_ConfigMetadata = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.name !== "") {
            writer.uint32(10).string(message.name);
        }
        if (message.buildDate !== undefined) {
            Timestamp.encode(toTimestamp(message.buildDate), writer.uint32(18).fork()).ldelim();
        }
        if (message.importDate !== undefined) {
            Timestamp.encode(toTimestamp(message.importDate), writer.uint32(26).fork()).ldelim();
        }
        if (message.fileVersion !== "") {
            writer.uint32(34).string(message.fileVersion);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseProjectSettings_1_ConfigMetadata();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.buildDate = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.importDate = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.fileVersion = reader.string();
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
function toTimestamp(dateStr) {
    const date = new Date(dateStr);
    const seconds = date.getTime() / 1000;
    const nanos = (date.getTime() % 1000) * 1000000;
    return { seconds, nanos };
}
function fromTimestamp(t) {
    let millis = (t.seconds || 0) * 1000;
    millis += (t.nanos || 0) / 1000000;
    return new Date(millis).toISOString();
}
