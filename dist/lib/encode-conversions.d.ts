import { CurrentProtoTypes } from '../proto/types.js';
import { SchemaName, CoreOwnershipSignatures, ComapeoDocEncode } from '../types.js';
import { CoreOwnership } from '../index.js';
/** Function type for converting a protobuf type of any version for a particular
 * schema name, and returning the most recent JSONSchema type */
type ConvertFunction<TSchemaName extends SchemaName> = (mapeoDoc: ComapeoDocEncode<TSchemaName>) => CurrentProtoTypes[TSchemaName];
export declare const convertProjectSettings: ConvertFunction<'projectSettings'>;
export declare const convertField: ConvertFunction<'field'>;
export declare const convertPreset: ConvertFunction<'preset'>;
export declare const convertObservation: ConvertFunction<'observation'>;
export declare const convertRole: ConvertFunction<'role'>;
export declare const convertDeviceInfo: ConvertFunction<'deviceInfo'>;
export declare const convertTodo: ConvertFunction<'todo'>;
export declare const convertCoreOwnership: (mapeoDoc: Omit<CoreOwnership, "versionId" | "originalVersionId"> & CoreOwnershipSignatures) => CurrentProtoTypes["coreOwnership"];
export declare const convertIcon: ConvertFunction<'icon'>;
export declare const convertTranslation: ConvertFunction<'translation'>;
export declare const convertTrack: ConvertFunction<'track'>;
export declare const convertRemoteDetectionAlert: ConvertFunction<'remoteDetectionAlert'>;
export {};
