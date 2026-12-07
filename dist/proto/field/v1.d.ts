import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { TagValue_1_PrimitiveValue } from "../tags/v1.js";
export declare const protobufPackage = "mapeo";
export interface Field_1 {
    common: Common_1 | undefined;
    tagKey: string;
    type: Field_1_Type;
    label: string;
    appearance?: Field_1_Appearance | undefined;
    snakeCase?: boolean | undefined;
    options: Field_1_Option[];
    universal: boolean;
    placeholder?: string | undefined;
    helperText?: string | undefined;
}
export declare const Field_1_Type: {
    readonly type_unspecified: "type_unspecified";
    readonly text: "text";
    readonly number: "number";
    readonly selectOne: "selectOne";
    readonly selectMultiple: "selectMultiple";
    readonly date: "date";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Field_1_Type = typeof Field_1_Type[keyof typeof Field_1_Type];
export declare function field_1_TypeFromJSON(object: any): Field_1_Type;
export declare function field_1_TypeToNumber(object: Field_1_Type): number;
export declare const Field_1_Appearance: {
    readonly appearance_unspecified: "appearance_unspecified";
    readonly multiline: "multiline";
    readonly singleline: "singleline";
    readonly UNRECOGNIZED: "UNRECOGNIZED";
};
export type Field_1_Appearance = typeof Field_1_Appearance[keyof typeof Field_1_Appearance];
export declare function field_1_AppearanceFromJSON(object: any): Field_1_Appearance;
export declare function field_1_AppearanceToNumber(object: Field_1_Appearance): number;
export interface Field_1_Option {
    label: string;
    value: TagValue_1_PrimitiveValue | undefined;
}
export declare const Field_1: {
    encode(message: Field_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Field_1;
};
export declare const Field_1_Option: {
    encode(message: Field_1_Option, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Field_1_Option;
};
