import { omit } from './omit.js';
export function getOwn(obj, key) {
    return Object.hasOwn(obj, key) ? obj[key] : undefined;
}
export function assert(condition, message) {
    if (!condition)
        throw new Error(message);
}
export class ExhaustivenessError extends Error {
    constructor(value) {
        super(`Exhaustiveness check failed. ${value} should be impossible`);
    }
}
/**
 * Get the name of the type, e.g. `Observation_5` for schemaName `observation`
 * and schemaVersion `5`
 */
export function getProtoTypeName(schemaName, schemaVersion) {
    return (capitalize(schemaName) + '_' + schemaVersion);
}
function capitalize(str) {
    return (str.charAt(0).toUpperCase() + str.slice(1));
}
/**
 * Get a string versionId from a core key and index in that core. A versionId
 * uniquely identifies a record in the underlying Hypercore storage used by
 * Mapeo
 * @param versionIdObject
 * @returns versionId string
 */
export function getVersionId({ coreDiscoveryKey, index }) {
    assert(coreDiscoveryKey.byteLength >= 32, 'version ID core discovery key must be have at least 32 bytes');
    assert(Number.isSafeInteger(index) && index >= 0, 'version ID index must be a non-negative integer');
    return coreDiscoveryKey.toString('hex') + '/' + index;
}
/**
 * Parse a versionId string to get the core key and index in that core. A
 * versionId uniquely identifies a record in the underlying Hypercore storage
 * used by Mapeo
 * @param versionId hex-encoded 32-byte core key and index in the core, separated with `/`
 * @returns coreKey as a Buffer and index in the core
 */
export function parseVersionId(versionId) {
    const items = versionId.split('/');
    if (!items[0] || !items[1])
        throw new Error('Invalid versionId');
    const coreDiscoveryKey = Buffer.from(items[0], 'hex');
    if (coreDiscoveryKey.length !== 32)
        throw new Error('Invalid versionId');
    const index = Number.parseInt(items[1]);
    if (isNaN(index))
        throw new Error('Invalid versionId');
    return { coreDiscoveryKey, index };
}
export function valueOf(doc) {
    return omit(doc, [
        'docId',
        'versionId',
        'originalVersionId',
        'links',
        'forks',
        'createdAt',
        'updatedAt',
        'deleted',
    ]);
}
