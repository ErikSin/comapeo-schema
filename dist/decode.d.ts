import { type ValidSchemaDef, type ComapeoDocDecode } from './types.js';
import { VersionIdObject } from './lib/utils.js';
/**
 * Decode a Buffer as an object validated against the corresponding schema
 *
 * @param buf Buffer to be decoded
 * @param versionObj public key (coreKey) of the core where this block is stored, and the index of the block in the core.
 * */
export declare function decode(buf: Buffer, versionObj: VersionIdObject): ComapeoDocDecode;
/**
 * Given a buffer, return a (valid) schemaVersion and schemaName
 * Will throw if dataTypeId is unknown
 */
export declare function decodeBlockPrefix(buf: Buffer): ValidSchemaDef;
