import { SchemaName } from './types.js';
import { type ComapeoValue } from './schema/index.js';
import * as validations from './validations.js';
import { type DefinedError } from 'ajv';
interface ValidateFunction {
    <TSchemaName extends Extract<keyof typeof validations, SchemaName>>(schemaName: TSchemaName, obj: unknown): obj is ComapeoValue<TSchemaName>;
    errors: null | DefinedError[];
}
declare const validate: ValidateFunction;
export { validate };
