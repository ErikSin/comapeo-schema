/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1_PrimitiveValue } from "../tags/v1.js";
export const protobufPackage = "mapeo";
export const Field_1_Type = {
    type_unspecified: "type_unspecified",
    text: "text",
    number: "number",
    selectOne: "selectOne",
    selectMultiple: "selectMultiple",
    date: "date",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function field_1_TypeFromJSON(object) {
    switch (object) {
        case 0:
        case "type_unspecified":
            return Field_1_Type.type_unspecified;
        case 1:
        case "text":
            return Field_1_Type.text;
        case 2:
        case "number":
            return Field_1_Type.number;
        case 3:
        case "selectOne":
            return Field_1_Type.selectOne;
        case 4:
        case "selectMultiple":
            return Field_1_Type.selectMultiple;
        case 5:
        case "date":
            return Field_1_Type.date;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Field_1_Type.UNRECOGNIZED;
    }
}
export function field_1_TypeToNumber(object) {
    switch (object) {
        case Field_1_Type.type_unspecified:
            return 0;
        case Field_1_Type.text:
            return 1;
        case Field_1_Type.number:
            return 2;
        case Field_1_Type.selectOne:
            return 3;
        case Field_1_Type.selectMultiple:
            return 4;
        case Field_1_Type.date:
            return 5;
        case Field_1_Type.UNRECOGNIZED:
        default:
            return -1;
    }
}
export const Field_1_Appearance = {
    appearance_unspecified: "appearance_unspecified",
    multiline: "multiline",
    singleline: "singleline",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function field_1_AppearanceFromJSON(object) {
    switch (object) {
        case 0:
        case "appearance_unspecified":
            return Field_1_Appearance.appearance_unspecified;
        case 1:
        case "multiline":
            return Field_1_Appearance.multiline;
        case 2:
        case "singleline":
            return Field_1_Appearance.singleline;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Field_1_Appearance.UNRECOGNIZED;
    }
}
export function field_1_AppearanceToNumber(object) {
    switch (object) {
        case Field_1_Appearance.appearance_unspecified:
            return 0;
        case Field_1_Appearance.multiline:
            return 1;
        case Field_1_Appearance.singleline:
            return 2;
        case Field_1_Appearance.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBaseField_1() {
    return {
        common: undefined,
        tagKey: "",
        type: Field_1_Type.type_unspecified,
        label: "",
        appearance: undefined,
        snakeCase: undefined,
        options: [],
        universal: false,
        placeholder: undefined,
        helperText: undefined,
    };
}
export const Field_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.tagKey !== "") {
            writer.uint32(42).string(message.tagKey);
        }
        if (message.type !== Field_1_Type.type_unspecified) {
            writer.uint32(48).int32(field_1_TypeToNumber(message.type));
        }
        if (message.label !== "") {
            writer.uint32(58).string(message.label);
        }
        if (message.appearance !== undefined) {
            writer.uint32(64).int32(field_1_AppearanceToNumber(message.appearance));
        }
        if (message.snakeCase !== undefined) {
            writer.uint32(72).bool(message.snakeCase);
        }
        for (const v of message.options) {
            Field_1_Option.encode(v, writer.uint32(82).fork()).ldelim();
        }
        if (message.universal === true) {
            writer.uint32(88).bool(message.universal);
        }
        if (message.placeholder !== undefined) {
            writer.uint32(98).string(message.placeholder);
        }
        if (message.helperText !== undefined) {
            writer.uint32(106).string(message.helperText);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseField_1();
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
                    message.tagKey = reader.string();
                    continue;
                case 6:
                    if (tag !== 48) {
                        break;
                    }
                    message.type = field_1_TypeFromJSON(reader.int32());
                    continue;
                case 7:
                    if (tag !== 58) {
                        break;
                    }
                    message.label = reader.string();
                    continue;
                case 8:
                    if (tag !== 64) {
                        break;
                    }
                    message.appearance = field_1_AppearanceFromJSON(reader.int32());
                    continue;
                case 9:
                    if (tag !== 72) {
                        break;
                    }
                    message.snakeCase = reader.bool();
                    continue;
                case 10:
                    if (tag !== 82) {
                        break;
                    }
                    message.options.push(Field_1_Option.decode(reader, reader.uint32()));
                    continue;
                case 11:
                    if (tag !== 88) {
                        break;
                    }
                    message.universal = reader.bool();
                    continue;
                case 12:
                    if (tag !== 98) {
                        break;
                    }
                    message.placeholder = reader.string();
                    continue;
                case 13:
                    if (tag !== 106) {
                        break;
                    }
                    message.helperText = reader.string();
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
function createBaseField_1_Option() {
    return { label: "", value: undefined };
}
export const Field_1_Option = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.label !== "") {
            writer.uint32(10).string(message.label);
        }
        if (message.value !== undefined) {
            TagValue_1_PrimitiveValue.encode(message.value, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseField_1_Option();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.label = reader.string();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.value = TagValue_1_PrimitiveValue.decode(reader, reader.uint32());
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
