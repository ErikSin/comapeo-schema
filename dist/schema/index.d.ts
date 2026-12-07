import { type Common as _Common } from './common.js';
import { type Translation as _Translation } from './translation.js';
import { type Track as _Track } from './track.js';
import { type Todo as _Todo } from './todo.js';
import { type Role as _Role } from './role.js';
import { type RemoteDetectionAlert as _RemoteDetectionAlert } from './remoteDetectionAlert.js';
import { type ProjectSettings as _ProjectSettings } from './projectSettings.js';
import { type Preset as _Preset } from './preset.js';
import { type Observation as _Observation } from './observation.js';
import { type Icon as _Icon } from './icon.js';
import { type Field as _Field } from './field.js';
import { type DeviceInfo as _DeviceInfo } from './deviceInfo.js';
import { type CoreOwnership as _CoreOwnership } from './coreOwnership.js';
/** Common properties for all Comapeo docs */
export type ComapeoCommon = Simplify<_Common>;
/** @deprecated Use ComapeoCommon instead */
export type MapeoCommon = ComapeoCommon;
type Simplify<T> = {
    [KeyType in keyof T]: T[KeyType];
} & {};
/** A translation is a translated message in a single language for a string property/field of any Mapeo record type */
export type Translation = Simplify<_Translation & _Common>;
/** A translation is a translated message in a single language for a string property/field of any Mapeo record type */
export type TranslationValue = Simplify<_Translation>;
/** A track is a recording of positions over time, with associated tags, similar to an observation */
export type Track = Simplify<_Track & _Common>;
/** A track is a recording of positions over time, with associated tags, similar to an observation */
export type TrackValue = Simplify<_Track>;
/** A to-do item within a project */
export type Todo = Simplify<_Todo & _Common>;
/** A to-do item within a project */
export type TodoValue = Simplify<_Todo>;
export type Role = Simplify<_Role & _Common>;
export type RoleValue = Simplify<_Role>;
/** A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory) */
export type RemoteDetectionAlert = Simplify<_RemoteDetectionAlert & _Common>;
/** A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory) */
export type RemoteDetectionAlertValue = Simplify<_RemoteDetectionAlert>;
export type ProjectSettings = Simplify<_ProjectSettings & _Common>;
export type ProjectSettingsValue = Simplify<_ProjectSettings>;
/** Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used. */
export type Preset = Simplify<_Preset & _Common>;
/** Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used. */
export type PresetValue = Simplify<_Preset>;
/** An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here' */
export type Observation = Simplify<_Observation & _Common>;
/** An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here' */
export type ObservationValue = Simplify<_Observation>;
/** An Icon represents metadata to retrieve an Icon blob */
export type Icon = Simplify<_Icon & _Common>;
/** An Icon represents metadata to retrieve an Icon blob */
export type IconValue = Simplify<_Icon>;
/** A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered. */
export type Field = Simplify<_Field & _Common>;
/** A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered. */
export type FieldValue = Simplify<_Field>;
export type DeviceInfo = Simplify<_DeviceInfo & _Common>;
export type DeviceInfoValue = Simplify<_DeviceInfo>;
/** Which cores belong to which identity key? */
export type CoreOwnership = Simplify<_CoreOwnership & _Common>;
/** Which cores belong to which identity key? */
export type CoreOwnershipValue = Simplify<_CoreOwnership>;
/** @deprecated Use ComapeoDoc instead */
export type MapeoDoc = ComapeoDoc;
type AllComapeoDocs = Translation | Track | Todo | Role | RemoteDetectionAlert | ProjectSettings | Preset | Observation | Icon | Field | DeviceInfo | CoreOwnership;
/** All Comapeo doc types (schema names) */
export type ComapeoDocType = AllComapeoDocs["schemaName"];
/** Output CoMapeo doc types. Union of all types, or pass a TDocType to filter a specific doc type */
export type ComapeoDoc<TDocType extends ComapeoDocType = ComapeoDocType> = Extract<AllComapeoDocs, {
    schemaName: TDocType;
}>;
/** @deprecated Use ComapeoValue instead */
export type MapeoValue = ComapeoValue;
type AllComapeoValues = TranslationValue | TrackValue | TodoValue | RoleValue | RemoteDetectionAlertValue | ProjectSettingsValue | PresetValue | ObservationValue | IconValue | FieldValue | DeviceInfoValue | CoreOwnershipValue;
/** Input CoMapeo doc types. Union of all types, or pass a TDocType to filter a specific doc type */
export type ComapeoValue<TDocType extends ComapeoDocType = ComapeoDocType> = Extract<AllComapeoValues, {
    schemaName: TDocType;
}>;
export {};
