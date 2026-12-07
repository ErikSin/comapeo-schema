/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
export const protobufPackage = "google.protobuf";
/**
 * `NullValue` is a singleton enumeration to represent the null value for the
 * `Value` type union.
 *
 *  The JSON representation for `NullValue` is JSON `null`.
 */
export const NullValue = {
    /** NULL_VALUE - Null value. */
    NULL_VALUE: "NULL_VALUE",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function nullValueFromJSON(object) {
    switch (object) {
        case 0:
        case "NULL_VALUE":
            return NullValue.NULL_VALUE;
        case -1:
        case "UNRECOGNIZED":
        default:
            return NullValue.UNRECOGNIZED;
    }
}
export function nullValueToNumber(object) {
    switch (object) {
        case NullValue.NULL_VALUE:
            return 0;
        case NullValue.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBaseStruct() {
    return { fields: {} };
}
export const Struct = {
    encode(message, writer = _m0.Writer.create()) {
        Object.entries(message.fields).forEach(([key, value]) => {
            if (value !== undefined) {
                Struct_FieldsEntry.encode({ key: key, value }, writer.uint32(10).fork()).ldelim();
            }
        });
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseStruct();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    const entry1 = Struct_FieldsEntry.decode(reader, reader.uint32());
                    if (entry1.value !== undefined) {
                        message.fields[entry1.key] = entry1.value;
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
    wrap(object) {
        const struct = createBaseStruct();
        if (object !== undefined) {
            Object.keys(object).forEach((key) => {
                struct.fields[key] = object[key];
            });
        }
        return struct;
    },
    unwrap(message) {
        const object = {};
        if (message.fields) {
            Object.keys(message.fields).forEach((key) => {
                object[key] = message.fields[key];
            });
        }
        return object;
    },
};
function createBaseStruct_FieldsEntry() {
    return { key: "", value: undefined };
}
export const Struct_FieldsEntry = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.key !== "") {
            writer.uint32(10).string(message.key);
        }
        if (message.value !== undefined) {
            Value.encode(Value.wrap(message.value), writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseStruct_FieldsEntry();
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
                    message.value = Value.unwrap(Value.decode(reader, reader.uint32()));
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
function createBaseValue() {
    return { kind: undefined };
}
export const Value = {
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
            case "bool_value":
                writer.uint32(32).bool(message.kind.bool_value);
                break;
            case "struct_value":
                Struct.encode(Struct.wrap(message.kind.struct_value), writer.uint32(42).fork()).ldelim();
                break;
            case "list_value":
                ListValue.encode(ListValue.wrap(message.kind.list_value), writer.uint32(50).fork()).ldelim();
                break;
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseValue();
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
                    message.kind = { $case: "bool_value", bool_value: reader.bool() };
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.kind = { $case: "struct_value", struct_value: Struct.unwrap(Struct.decode(reader, reader.uint32())) };
                    continue;
                case 6:
                    if (tag !== 50) {
                        break;
                    }
                    message.kind = {
                        $case: "list_value",
                        list_value: ListValue.unwrap(ListValue.decode(reader, reader.uint32())),
                    };
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
    wrap(value) {
        const result = createBaseValue();
        if (value === null) {
            result.kind = { $case: "null_value", null_value: NullValue.NULL_VALUE };
        }
        else if (typeof value === "boolean") {
            result.kind = { $case: "bool_value", bool_value: value };
        }
        else if (typeof value === "number") {
            result.kind = { $case: "number_value", number_value: value };
        }
        else if (typeof value === "string") {
            result.kind = { $case: "string_value", string_value: value };
        }
        else if (Array.isArray(value)) {
            result.kind = { $case: "list_value", list_value: value };
        }
        else if (typeof value === "object") {
            result.kind = { $case: "struct_value", struct_value: value };
        }
        else if (typeof value !== "undefined") {
            throw new Error("Unsupported any value type: " + typeof value);
        }
        return result;
    },
    unwrap(message) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        if (((_a = message.kind) === null || _a === void 0 ? void 0 : _a.$case) === "null_value") {
            return null;
        }
        else if (((_b = message.kind) === null || _b === void 0 ? void 0 : _b.$case) === "number_value") {
            return (_c = message.kind) === null || _c === void 0 ? void 0 : _c.number_value;
        }
        else if (((_d = message.kind) === null || _d === void 0 ? void 0 : _d.$case) === "string_value") {
            return (_e = message.kind) === null || _e === void 0 ? void 0 : _e.string_value;
        }
        else if (((_f = message.kind) === null || _f === void 0 ? void 0 : _f.$case) === "bool_value") {
            return (_g = message.kind) === null || _g === void 0 ? void 0 : _g.bool_value;
        }
        else if (((_h = message.kind) === null || _h === void 0 ? void 0 : _h.$case) === "struct_value") {
            return (_j = message.kind) === null || _j === void 0 ? void 0 : _j.struct_value;
        }
        else if (((_k = message.kind) === null || _k === void 0 ? void 0 : _k.$case) === "list_value") {
            return (_l = message.kind) === null || _l === void 0 ? void 0 : _l.list_value;
        }
        else {
            return undefined;
        }
    },
};
function createBaseListValue() {
    return { values: [] };
}
export const ListValue = {
    encode(message, writer = _m0.Writer.create()) {
        for (const v of message.values) {
            Value.encode(Value.wrap(v), writer.uint32(10).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseListValue();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.values.push(Value.unwrap(Value.decode(reader, reader.uint32())));
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
    wrap(array) {
        const result = createBaseListValue();
        result.values = array !== null && array !== void 0 ? array : [];
        return result;
    },
    unwrap(message) {
        if ((message === null || message === void 0 ? void 0 : message.hasOwnProperty("values")) && Array.isArray(message.values)) {
            return message.values;
        }
        else {
            return message;
        }
    },
};
