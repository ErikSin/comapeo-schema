import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export declare const protobufPackage = "mapeo";
export interface Todo_1 {
    common: Common_1 | undefined;
    title: string;
    done: boolean;
    notes?: string | undefined;
    dueDate: string | undefined;
}
export declare const Todo_1: {
    encode(message: Todo_1, writer?: _m0.Writer): _m0.Writer;
    decode(input: _m0.Reader | Uint8Array, length?: number): Todo_1;
};
