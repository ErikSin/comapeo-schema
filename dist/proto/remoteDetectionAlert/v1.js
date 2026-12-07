/* eslint-disable */
import { Geometry } from "@comapeo/geometry";
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { Timestamp } from "../google/protobuf/timestamp.js";
import { TagValue_1 } from "../tags/v1.js";
export const protobufPackage = "mapeo";
function createBaseRemoteDetectionAlert_1() {
    return {
        common: undefined,
        detectionDateStart: undefined,
        detectionDateEnd: undefined,
        sourceId: "",
        geometry: undefined,
        metadata: {},
    };
}
export const RemoteDetectionAlert_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.detectionDateStart !== undefined) {
            Timestamp.encode(toTimestamp(message.detectionDateStart), writer.uint32(18).fork()).ldelim();
        }
        if (message.detectionDateEnd !== undefined) {
            Timestamp.encode(toTimestamp(message.detectionDateEnd), writer.uint32(26).fork()).ldelim();
        }
        if (message.sourceId !== "") {
            writer.uint32(34).string(message.sourceId);
        }
        if (message.geometry !== undefined) {
            Geometry.encode(message.geometry, writer.uint32(42).fork()).ldelim();
        }
        Object.entries(message.metadata).forEach(([key, value]) => {
            RemoteDetectionAlert_1_MetadataEntry.encode({ key: key, value }, writer.uint32(50).fork()).ldelim();
        });
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseRemoteDetectionAlert_1();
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
                    message.detectionDateStart = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.detectionDateEnd = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.sourceId = reader.string();
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.geometry = Geometry.decode(reader, reader.uint32());
                    continue;
                case 6:
                    if (tag !== 50) {
                        break;
                    }
                    const entry6 = RemoteDetectionAlert_1_MetadataEntry.decode(reader, reader.uint32());
                    if (entry6.value !== undefined) {
                        message.metadata[entry6.key] = entry6.value;
                    }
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
function createBaseRemoteDetectionAlert_1_MetadataEntry() {
    return { key: "", value: undefined };
}
export const RemoteDetectionAlert_1_MetadataEntry = {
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
        const message = createBaseRemoteDetectionAlert_1_MetadataEntry();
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
