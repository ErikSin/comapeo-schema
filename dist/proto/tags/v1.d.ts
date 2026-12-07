import _m0 from "protobufjs/minimal.js";
import { NullValue } from "../google/protobuf/struct.js";
export declare const protobufPackage = "mapeo";
export interface TagValue_1 {
    kind?: {
        $case: "primitive_value";
        primitive_value: TagValue_1_PrimitiveValue;
    } | {
        $case: "list_value";
        list_value: TagValue_1_ListValue;
    } | undefined;
}
export interface TagValue_1_PrimitiveValue {
    kind?: {
        $case: "null_value";
        null_value: NullValue;
    } | {
        $case: "number_value";
        number_value: number;
    } | {
        $case: "string_value";
        string_value: string;
    } | {
        $case: "boolean_value";
        boolean_value: boolean;
    } | undefined;
}
export interface TagValue_1_ListValue {
    list_value: TagValue_1_PrimitiveValue[];
}
export declare const TagValue_1: {
    encode(message: TagValue_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): TagValue_1;
};
export declare const TagValue_1_PrimitiveValue: {
    encode(message: TagValue_1_PrimitiveValue, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): TagValue_1_PrimitiveValue;
};
export declare const TagValue_1_ListValue: {
    encode(message: TagValue_1_ListValue, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): TagValue_1_ListValue;
};
