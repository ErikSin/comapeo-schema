import { type ProtoTypeNames } from '../proto/types.js';
import { type ComapeoDoc, type ComapeoValue } from '../schema/index.js';
export declare function getOwn<T extends object, K extends keyof T>(obj: T, key: K): undefined | T[K];
export declare function assert(condition: unknown, message: string): asserts condition;
export declare class ExhaustivenessError extends Error {
    constructor(value: never);
}
/**
 * Get the name of the type, e.g. `Observation_5` for schemaName `observation`
 * and schemaVersion `5`
 */
export declare function getProtoTypeName(schemaName: string, schemaVersion: number): ProtoTypeNames;
export type VersionIdObject = {
    coreDiscoveryKey: Buffer;
    index: number;
};
/**
 * Get a string versionId from a core key and index in that core. A versionId
 * uniquely identifies a record in the underlying Hypercore storage used by
 * Mapeo
 * @param versionIdObject
 * @returns versionId string
 */
export declare function getVersionId({ coreDiscoveryKey, index }: VersionIdObject): string;
/**
 * Parse a versionId string to get the core key and index in that core. A
 * versionId uniquely identifies a record in the underlying Hypercore storage
 * used by Mapeo
 * @param versionId hex-encoded 32-byte core key and index in the core, separated with `/`
 * @returns coreKey as a Buffer and index in the core
 */
export declare function parseVersionId(versionId: string): VersionIdObject;
export declare function valueOf<TDoc extends ComapeoDoc>(doc: TDoc & {
    forks?: string[];
}): ComapeoValue<TDoc['schemaName']>;
