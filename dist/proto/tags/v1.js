/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { nullValueFromJSON, nullValueToNumber } from "../google/protobuf/struct.js";
export const protobufPackage = "mapeo";
function createBaseTagValue_1() {
    return { kind: undefined };
}
export const TagValue_1 = {
    encode(message, writer = _m0.Writer.create()) {
        var _a;
        switch ((_a = message.kind) === null || _a === void 0 ? void 0 : _a.$case) {
            case "primitive_value":
                TagValue_1_PrimitiveValue.encode(message.kind.primitive_value, writer.uint32(10).fork()).ldelim();
                break;
            case "list_value":
                TagValue_1_ListValue.encode(message.kind.list_value, writer.uint32(18).fork()).ldelim();
                break;
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseTagValue_1();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.kind = {
                        $case: "primitive_value",
                        primitive_value: TagValue_1_PrimitiveValue.decode(reader, reader.uint32()),
                    };
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.kind = { $case: "list_value", list_value: TagValue_1_ListValue.decode(reader, reader.uint32()) };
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
function createBaseTagValue_1_PrimitiveValue() {
    return { kind: undefined };
}
export const TagValue_1_PrimitiveValue = {
    encode(message, writer = _m0.Writer.create()) {
        var _a;
        switch ((_a = message.kind) === null || _a === void 0 ? void 0 : _a.$case) {
            case "null_value":
                writer.uint32(8).int32(nullValueToNumber(message.kind.null_value));
                break;
            case "number_value":
                writer.uint32(17).double(message.kind.number_value);
                break;
            case "string_value":
                writer.uint32(26).string(message.kind.string_value);
                break;
            case "boolean_value":
                writer.uint32(32).bool(message.kind.boolean_value);
                break;
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseTagValue_1_PrimitiveValue();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 8) {
                        break;
                    }
                    message.kind = { $case: "null_value", null_value: nullValueFromJSON(reader.int32()) };
                    continue;
                case 2:
                    if (tag !== 17) {
                        break;
                    }
                    message.kind = { $case: "number_value", number_value: reader.double() };
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.kind = { $case: "string_value", string_value: reader.string() };
                    continue;
                case 4:
                    if (tag !== 32) {
                        break;
                    }
                    message.kind = { $case: "boolean_value", boolean_value: reader.bool() };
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
function createBaseTagValue_1_ListValue() {
    return { list_value: [] };
}
export const TagValue_1_ListValue = {
    encode(message, writer = _m0.Writer.create()) {
        for (const v of message.list_value) {
            TagValue_1_PrimitiveValue.encode(v, writer.uint32(42).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseTagValue_1_ListValue();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.list_value.push(TagValue_1_PrimitiveValue.decode(reader, reader.uint32()));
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
