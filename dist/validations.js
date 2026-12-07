// @ts-nocheck
import ucs2length from './lib/ucs2length.js';
"use strict";
export const common = validate10;
const schema11 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/common/v1.json", "title": "Common", "description": "These properties are shared by all objects in the Mapeo database.", "type": "object", "properties": { "docId": { "description": "Hex-encoded 32-byte buffer", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 }, "originalVersionId": { "description": "Version ID of the original version of this document. For the original version, matches `versionId`.", "type": "string", "minLength": 1 }, "schemaName": { "description": "Name of Mapeo data type / schema", "type": "string", "minLength": 1, "enum": ["translation", "track", "todo", "role", "remoteDetectionAlert", "projectSettings", "preset", "observation", "icon", "field", "deviceInfo", "coreOwnership"] }, "createdAt": { "description": "RFC3339-formatted datetime of when the first version of the element was created", "type": "string", "format": "date-time" }, "updatedAt": { "description": "RFC3339-formatted datetime of when this version of the element was created", "type": "string", "format": "date-time" }, "links": { "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'", "type": "array", "uniqueItems": true, "items": { "type": "string" } }, "deleted": { "description": "Indicates whether the document has been deleted", "type": "boolean" } }, "required": ["docId", "createdAt", "schemaName", "updatedAt", "links", "versionId", "originalVersionId", "deleted"] };
const func2 = ucs2length;
function validate10(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/common/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((((((data.docId === undefined) && (missing0 = "docId")) || ((data.createdAt === undefined) && (missing0 = "createdAt"))) || ((data.schemaName === undefined) && (missing0 = "schemaName"))) || ((data.updatedAt === undefined) && (missing0 = "updatedAt"))) || ((data.links === undefined) && (missing0 = "links"))) || ((data.versionId === undefined) && (missing0 = "versionId"))) || ((data.originalVersionId === undefined) && (missing0 = "originalVersionId"))) || ((data.deleted === undefined) && (missing0 = "deleted"))) {
            validate10.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            if (data.docId !== undefined) {
                let data0 = data.docId;
                const _errs1 = errors;
                if (errors === _errs1) {
                    if (typeof data0 === "string") {
                        if (func2(data0) < 1) {
                            validate10.errors = [{ instancePath: instancePath + "/docId", schemaPath: "#/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                            return false;
                        }
                    }
                    else {
                        validate10.errors = [{ instancePath: instancePath + "/docId", schemaPath: "#/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                }
                var valid0 = _errs1 === errors;
            }
            else {
                var valid0 = true;
            }
            if (valid0) {
                if (data.versionId !== undefined) {
                    let data1 = data.versionId;
                    const _errs3 = errors;
                    if (errors === _errs3) {
                        if (typeof data1 === "string") {
                            if (func2(data1) < 1) {
                                validate10.errors = [{ instancePath: instancePath + "/versionId", schemaPath: "#/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                return false;
                            }
                        }
                        else {
                            validate10.errors = [{ instancePath: instancePath + "/versionId", schemaPath: "#/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                        }
                    }
                    var valid0 = _errs3 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.originalVersionId !== undefined) {
                        let data2 = data.originalVersionId;
                        const _errs5 = errors;
                        if (errors === _errs5) {
                            if (typeof data2 === "string") {
                                if (func2(data2) < 1) {
                                    validate10.errors = [{ instancePath: instancePath + "/originalVersionId", schemaPath: "#/properties/originalVersionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                    return false;
                                }
                            }
                            else {
                                validate10.errors = [{ instancePath: instancePath + "/originalVersionId", schemaPath: "#/properties/originalVersionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                        }
                        var valid0 = _errs5 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.schemaName !== undefined) {
                            let data3 = data.schemaName;
                            const _errs7 = errors;
                            if (!((((((((((((data3 === "translation") || (data3 === "track")) || (data3 === "todo")) || (data3 === "role")) || (data3 === "remoteDetectionAlert")) || (data3 === "projectSettings")) || (data3 === "preset")) || (data3 === "observation")) || (data3 === "icon")) || (data3 === "field")) || (data3 === "deviceInfo")) || (data3 === "coreOwnership"))) {
                                validate10.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/enum", keyword: "enum", params: { allowedValues: schema11.properties.schemaName.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                            }
                            if (errors === _errs7) {
                                if (typeof data3 === "string") {
                                    if (func2(data3) < 1) {
                                        validate10.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                        return false;
                                    }
                                }
                                else {
                                    validate10.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                }
                            }
                            var valid0 = _errs7 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.createdAt !== undefined) {
                                const _errs9 = errors;
                                if (errors === _errs9) {
                                    if (errors === _errs9) {
                                        if (!(typeof data.createdAt === "string")) {
                                            validate10.errors = [{ instancePath: instancePath + "/createdAt", schemaPath: "#/properties/createdAt/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                        }
                                    }
                                }
                                var valid0 = _errs9 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.updatedAt !== undefined) {
                                    const _errs11 = errors;
                                    if (errors === _errs11) {
                                        if (errors === _errs11) {
                                            if (!(typeof data.updatedAt === "string")) {
                                                validate10.errors = [{ instancePath: instancePath + "/updatedAt", schemaPath: "#/properties/updatedAt/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                            }
                                        }
                                    }
                                    var valid0 = _errs11 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.links !== undefined) {
                                        let data6 = data.links;
                                        const _errs13 = errors;
                                        if (errors === _errs13) {
                                            if (Array.isArray(data6)) {
                                                var valid1 = true;
                                                const len0 = data6.length;
                                                for (let i0 = 0; i0 < len0; i0++) {
                                                    const _errs15 = errors;
                                                    if (typeof data6[i0] !== "string") {
                                                        validate10.errors = [{ instancePath: instancePath + "/links/" + i0, schemaPath: "#/properties/links/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                    }
                                                    var valid1 = _errs15 === errors;
                                                    if (!valid1) {
                                                        break;
                                                    }
                                                }
                                                if (valid1) {
                                                    let i1 = data6.length;
                                                    let j0;
                                                    if (i1 > 1) {
                                                        const indices0 = {};
                                                        for (; i1--;) {
                                                            let item0 = data6[i1];
                                                            if (typeof item0 !== "string") {
                                                                continue;
                                                            }
                                                            if (typeof indices0[item0] == "number") {
                                                                j0 = indices0[item0];
                                                                validate10.errors = [{ instancePath: instancePath + "/links", schemaPath: "#/properties/links/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                                                return false;
                                                                break;
                                                            }
                                                            indices0[item0] = i1;
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                validate10.errors = [{ instancePath: instancePath + "/links", schemaPath: "#/properties/links/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                return false;
                                            }
                                        }
                                        var valid0 = _errs13 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                    if (valid0) {
                                        if (data.deleted !== undefined) {
                                            const _errs17 = errors;
                                            if (typeof data.deleted !== "boolean") {
                                                validate10.errors = [{ instancePath: instancePath + "/deleted", schemaPath: "#/properties/deleted/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                return false;
                                            }
                                            var valid0 = _errs17 === errors;
                                        }
                                        else {
                                            var valid0 = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate10.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate10.errors = vErrors; return errors === 0; }
export const translation = validate11;
const schema12 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/translation/v1.json", "description": "A translation is a translated message in a single language for a string property/field of any Mapeo record type", "title": "translation", "type": "object", "properties": { "schemaName": { "type": "string", "const": "translation" }, "docRef": { "type": "object", "properties": { "docId": { "description": "hex-encoded id of the element that this observation references", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 } }, "required": ["docId", "versionId"] }, "docRefType": { "description": "type of the element that this translation references", "type": "string", "enum": ["type_unspecified", "deviceInfo", "preset", "field", "observation", "projectSettings", "role", "track", "UNRECOGNIZED"] }, "propertyRef": { "type": "string", "description": "identifier for translated field/property in dot-prop notation", "minLength": 1 }, "languageCode": { "type": "string", "description": "three-letter ISO 169-3 language code", "minLength": 1, "maxLength": 3 }, "regionCode": { "type": "string", "description": "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions", "minLength": 2, "maxLength": 3 }, "message": { "type": "string", "description": "the translated string" } }, "required": ["schemaName", "docRef", "docRefType", "propertyRef", "languageCode", "message"], "additionalProperties": false };
function validate11(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/translation/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.docRef === undefined) && (missing0 = "docRef"))) || ((data.docRefType === undefined) && (missing0 = "docRefType"))) || ((data.propertyRef === undefined) && (missing0 = "propertyRef"))) || ((data.languageCode === undefined) && (missing0 = "languageCode"))) || ((data.message === undefined) && (missing0 = "message"))) {
            validate11.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(((((((key0 === "schemaName") || (key0 === "docRef")) || (key0 === "docRefType")) || (key0 === "propertyRef")) || (key0 === "languageCode")) || (key0 === "regionCode")) || (key0 === "message"))) {
                    validate11.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate11.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("translation" !== data0) {
                        validate11.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "translation" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.docRef !== undefined) {
                        let data1 = data.docRef;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
                                let missing1;
                                if (((data1.docId === undefined) && (missing1 = "docId")) || ((data1.versionId === undefined) && (missing1 = "versionId"))) {
                                    validate11.errors = [{ instancePath: instancePath + "/docRef", schemaPath: "#/properties/docRef/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                    return false;
                                }
                                else {
                                    if (data1.docId !== undefined) {
                                        let data2 = data1.docId;
                                        const _errs6 = errors;
                                        if (errors === _errs6) {
                                            if (typeof data2 === "string") {
                                                if (func2(data2) < 1) {
                                                    validate11.errors = [{ instancePath: instancePath + "/docRef/docId", schemaPath: "#/properties/docRef/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                    return false;
                                                }
                                            }
                                            else {
                                                validate11.errors = [{ instancePath: instancePath + "/docRef/docId", schemaPath: "#/properties/docRef/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                            }
                                        }
                                        var valid1 = _errs6 === errors;
                                    }
                                    else {
                                        var valid1 = true;
                                    }
                                    if (valid1) {
                                        if (data1.versionId !== undefined) {
                                            let data3 = data1.versionId;
                                            const _errs8 = errors;
                                            if (errors === _errs8) {
                                                if (typeof data3 === "string") {
                                                    if (func2(data3) < 1) {
                                                        validate11.errors = [{ instancePath: instancePath + "/docRef/versionId", schemaPath: "#/properties/docRef/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                        return false;
                                                    }
                                                }
                                                else {
                                                    validate11.errors = [{ instancePath: instancePath + "/docRef/versionId", schemaPath: "#/properties/docRef/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                    return false;
                                                }
                                            }
                                            var valid1 = _errs8 === errors;
                                        }
                                        else {
                                            var valid1 = true;
                                        }
                                    }
                                }
                            }
                            else {
                                validate11.errors = [{ instancePath: instancePath + "/docRef", schemaPath: "#/properties/docRef/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.docRefType !== undefined) {
                            let data4 = data.docRefType;
                            const _errs10 = errors;
                            if (typeof data4 !== "string") {
                                validate11.errors = [{ instancePath: instancePath + "/docRefType", schemaPath: "#/properties/docRefType/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                            if (!(((((((((data4 === "type_unspecified") || (data4 === "deviceInfo")) || (data4 === "preset")) || (data4 === "field")) || (data4 === "observation")) || (data4 === "projectSettings")) || (data4 === "role")) || (data4 === "track")) || (data4 === "UNRECOGNIZED"))) {
                                validate11.errors = [{ instancePath: instancePath + "/docRefType", schemaPath: "#/properties/docRefType/enum", keyword: "enum", params: { allowedValues: schema12.properties.docRefType.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                            }
                            var valid0 = _errs10 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.propertyRef !== undefined) {
                                let data5 = data.propertyRef;
                                const _errs12 = errors;
                                if (errors === _errs12) {
                                    if (typeof data5 === "string") {
                                        if (func2(data5) < 1) {
                                            validate11.errors = [{ instancePath: instancePath + "/propertyRef", schemaPath: "#/properties/propertyRef/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                            return false;
                                        }
                                    }
                                    else {
                                        validate11.errors = [{ instancePath: instancePath + "/propertyRef", schemaPath: "#/properties/propertyRef/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs12 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.languageCode !== undefined) {
                                    let data6 = data.languageCode;
                                    const _errs14 = errors;
                                    if (errors === _errs14) {
                                        if (typeof data6 === "string") {
                                            if (func2(data6) > 3) {
                                                validate11.errors = [{ instancePath: instancePath + "/languageCode", schemaPath: "#/properties/languageCode/maxLength", keyword: "maxLength", params: { limit: 3 }, message: "must NOT have more than 3 characters" }];
                                                return false;
                                            }
                                            else {
                                                if (func2(data6) < 1) {
                                                    validate11.errors = [{ instancePath: instancePath + "/languageCode", schemaPath: "#/properties/languageCode/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                    return false;
                                                }
                                            }
                                        }
                                        else {
                                            validate11.errors = [{ instancePath: instancePath + "/languageCode", schemaPath: "#/properties/languageCode/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                        }
                                    }
                                    var valid0 = _errs14 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.regionCode !== undefined) {
                                        let data7 = data.regionCode;
                                        const _errs16 = errors;
                                        if (errors === _errs16) {
                                            if (typeof data7 === "string") {
                                                if (func2(data7) > 3) {
                                                    validate11.errors = [{ instancePath: instancePath + "/regionCode", schemaPath: "#/properties/regionCode/maxLength", keyword: "maxLength", params: { limit: 3 }, message: "must NOT have more than 3 characters" }];
                                                    return false;
                                                }
                                                else {
                                                    if (func2(data7) < 2) {
                                                        validate11.errors = [{ instancePath: instancePath + "/regionCode", schemaPath: "#/properties/regionCode/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }];
                                                        return false;
                                                    }
                                                }
                                            }
                                            else {
                                                validate11.errors = [{ instancePath: instancePath + "/regionCode", schemaPath: "#/properties/regionCode/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                            }
                                        }
                                        var valid0 = _errs16 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                    if (valid0) {
                                        if (data.message !== undefined) {
                                            const _errs18 = errors;
                                            if (typeof data.message !== "string") {
                                                validate11.errors = [{ instancePath: instancePath + "/message", schemaPath: "#/properties/message/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                            }
                                            var valid0 = _errs18 === errors;
                                        }
                                        else {
                                            var valid0 = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate11.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate11.errors = vErrors; return errors === 0; }
export const track = validate12;
const schema13 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/track/v1.json", "title": "Track", "description": "A track is a recording of positions over time, with associated tags, similar to an observation", "definitions": { "position": { "description": "Position details", "type": "object", "required": ["timestamp", "mocked", "coords"], "properties": { "timestamp": { "description": "Timestamp (ISO date string) of when the current position was obtained", "type": "string", "format": "date-time" }, "mocked": { "description": "`true` if the position was mocked", "type": "boolean", "default": false }, "coords": { "description": "Position details, should be self explanatory. Units in meters", "type": "object", "required": ["latitude", "longitude"], "properties": { "latitude": { "type": "number" }, "longitude": { "type": "number" }, "altitude": { "type": "number" }, "heading": { "type": "number" }, "speed": { "type": "number" }, "accuracy": { "type": "number" } } } } } }, "type": "object", "properties": { "schemaName": { "description": "Must be `track`", "type": "string", "const": "track" }, "locations": { "type": "array", "description": "Array of positions along the track", "items": { "$ref": "#/definitions/position" }, "minItems": 2 }, "observationRefs": { "type": "array", "description": "References to any observations that this track is related to.", "items": { "type": "object", "properties": { "docId": { "description": "hex-encoded id of the element that this track references", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 } }, "required": ["docId", "versionId"] } }, "tags": { "type": "object", "description": "User-defined key-value pairs relevant to this track", "properties": {}, "additionalProperties": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }, { "type": "array", "items": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }] } }] } }, "presetRef": { "type": "object", "description": "References to the preset that this track is related to.", "properties": { "docId": { "description": "hex-encoded id of the element that this track references", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 } }, "required": ["docId", "versionId"] } }, "required": ["schemaName", "locations", "tags", "observationRefs"], "additionalProperties": false };
const schema14 = { "description": "Position details", "type": "object", "required": ["timestamp", "mocked", "coords"], "properties": { "timestamp": { "description": "Timestamp (ISO date string) of when the current position was obtained", "type": "string", "format": "date-time" }, "mocked": { "description": "`true` if the position was mocked", "type": "boolean", "default": false }, "coords": { "description": "Position details, should be self explanatory. Units in meters", "type": "object", "required": ["latitude", "longitude"], "properties": { "latitude": { "type": "number" }, "longitude": { "type": "number" }, "altitude": { "type": "number" }, "heading": { "type": "number" }, "speed": { "type": "number" }, "accuracy": { "type": "number" } } } } };
function validate12(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/track/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.locations === undefined) && (missing0 = "locations"))) || ((data.tags === undefined) && (missing0 = "tags"))) || ((data.observationRefs === undefined) && (missing0 = "observationRefs"))) {
            validate12.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(((((key0 === "schemaName") || (key0 === "locations")) || (key0 === "observationRefs")) || (key0 === "tags")) || (key0 === "presetRef"))) {
                    validate12.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate12.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("track" !== data0) {
                        validate12.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "track" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.locations !== undefined) {
                        let data1 = data.locations;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (Array.isArray(data1)) {
                                if (data1.length < 2) {
                                    validate12.errors = [{ instancePath: instancePath + "/locations", schemaPath: "#/properties/locations/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" }];
                                    return false;
                                }
                                else {
                                    var valid1 = true;
                                    const len0 = data1.length;
                                    for (let i0 = 0; i0 < len0; i0++) {
                                        let data2 = data1[i0];
                                        const _errs6 = errors;
                                        const _errs7 = errors;
                                        if (errors === _errs7) {
                                            if (data2 && typeof data2 == "object" && !Array.isArray(data2)) {
                                                let missing1;
                                                if ((((data2.timestamp === undefined) && (missing1 = "timestamp")) || ((data2.mocked === undefined) && (missing1 = "mocked"))) || ((data2.coords === undefined) && (missing1 = "coords"))) {
                                                    validate12.errors = [{ instancePath: instancePath + "/locations/" + i0, schemaPath: "#/definitions/position/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                                    return false;
                                                }
                                                else {
                                                    if (data2.timestamp !== undefined) {
                                                        const _errs9 = errors;
                                                        if (errors === _errs9) {
                                                            if (errors === _errs9) {
                                                                if (!(typeof data2.timestamp === "string")) {
                                                                    validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/timestamp", schemaPath: "#/definitions/position/properties/timestamp/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                }
                                                            }
                                                        }
                                                        var valid3 = _errs9 === errors;
                                                    }
                                                    else {
                                                        var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                        if (data2.mocked !== undefined) {
                                                            const _errs11 = errors;
                                                            if (typeof data2.mocked !== "boolean") {
                                                                validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/mocked", schemaPath: "#/definitions/position/properties/mocked/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                return false;
                                                            }
                                                            var valid3 = _errs11 === errors;
                                                        }
                                                        else {
                                                            var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                            if (data2.coords !== undefined) {
                                                                let data5 = data2.coords;
                                                                const _errs13 = errors;
                                                                if (errors === _errs13) {
                                                                    if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
                                                                        let missing2;
                                                                        if (((data5.latitude === undefined) && (missing2 = "latitude")) || ((data5.longitude === undefined) && (missing2 = "longitude"))) {
                                                                            validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords", schemaPath: "#/definitions/position/properties/coords/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                                                            return false;
                                                                        }
                                                                        else {
                                                                            if (data5.latitude !== undefined) {
                                                                                let data6 = data5.latitude;
                                                                                const _errs15 = errors;
                                                                                if (!((typeof data6 == "number") && (isFinite(data6)))) {
                                                                                    validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords/latitude", schemaPath: "#/definitions/position/properties/coords/properties/latitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                    return false;
                                                                                }
                                                                                var valid4 = _errs15 === errors;
                                                                            }
                                                                            else {
                                                                                var valid4 = true;
                                                                            }
                                                                            if (valid4) {
                                                                                if (data5.longitude !== undefined) {
                                                                                    let data7 = data5.longitude;
                                                                                    const _errs17 = errors;
                                                                                    if (!((typeof data7 == "number") && (isFinite(data7)))) {
                                                                                        validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords/longitude", schemaPath: "#/definitions/position/properties/coords/properties/longitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                        return false;
                                                                                    }
                                                                                    var valid4 = _errs17 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid4 = true;
                                                                                }
                                                                                if (valid4) {
                                                                                    if (data5.altitude !== undefined) {
                                                                                        let data8 = data5.altitude;
                                                                                        const _errs19 = errors;
                                                                                        if (!((typeof data8 == "number") && (isFinite(data8)))) {
                                                                                            validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords/altitude", schemaPath: "#/definitions/position/properties/coords/properties/altitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                            return false;
                                                                                        }
                                                                                        var valid4 = _errs19 === errors;
                                                                                    }
                                                                                    else {
                                                                                        var valid4 = true;
                                                                                    }
                                                                                    if (valid4) {
                                                                                        if (data5.heading !== undefined) {
                                                                                            let data9 = data5.heading;
                                                                                            const _errs21 = errors;
                                                                                            if (!((typeof data9 == "number") && (isFinite(data9)))) {
                                                                                                validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords/heading", schemaPath: "#/definitions/position/properties/coords/properties/heading/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                return false;
                                                                                            }
                                                                                            var valid4 = _errs21 === errors;
                                                                                        }
                                                                                        else {
                                                                                            var valid4 = true;
                                                                                        }
                                                                                        if (valid4) {
                                                                                            if (data5.speed !== undefined) {
                                                                                                let data10 = data5.speed;
                                                                                                const _errs23 = errors;
                                                                                                if (!((typeof data10 == "number") && (isFinite(data10)))) {
                                                                                                    validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords/speed", schemaPath: "#/definitions/position/properties/coords/properties/speed/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                    return false;
                                                                                                }
                                                                                                var valid4 = _errs23 === errors;
                                                                                            }
                                                                                            else {
                                                                                                var valid4 = true;
                                                                                            }
                                                                                            if (valid4) {
                                                                                                if (data5.accuracy !== undefined) {
                                                                                                    let data11 = data5.accuracy;
                                                                                                    const _errs25 = errors;
                                                                                                    if (!((typeof data11 == "number") && (isFinite(data11)))) {
                                                                                                        validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords/accuracy", schemaPath: "#/definitions/position/properties/coords/properties/accuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                        return false;
                                                                                                    }
                                                                                                    var valid4 = _errs25 === errors;
                                                                                                }
                                                                                                else {
                                                                                                    var valid4 = true;
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        validate12.errors = [{ instancePath: instancePath + "/locations/" + i0 + "/coords", schemaPath: "#/definitions/position/properties/coords/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                var valid3 = _errs13 === errors;
                                                            }
                                                            else {
                                                                var valid3 = true;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                validate12.errors = [{ instancePath: instancePath + "/locations/" + i0, schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                            }
                                        }
                                        var valid1 = _errs6 === errors;
                                        if (!valid1) {
                                            break;
                                        }
                                    }
                                }
                            }
                            else {
                                validate12.errors = [{ instancePath: instancePath + "/locations", schemaPath: "#/properties/locations/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.observationRefs !== undefined) {
                            let data12 = data.observationRefs;
                            const _errs27 = errors;
                            if (errors === _errs27) {
                                if (Array.isArray(data12)) {
                                    var valid5 = true;
                                    const len1 = data12.length;
                                    for (let i1 = 0; i1 < len1; i1++) {
                                        let data13 = data12[i1];
                                        const _errs29 = errors;
                                        if (errors === _errs29) {
                                            if (data13 && typeof data13 == "object" && !Array.isArray(data13)) {
                                                let missing3;
                                                if (((data13.docId === undefined) && (missing3 = "docId")) || ((data13.versionId === undefined) && (missing3 = "versionId"))) {
                                                    validate12.errors = [{ instancePath: instancePath + "/observationRefs/" + i1, schemaPath: "#/properties/observationRefs/items/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                                    return false;
                                                }
                                                else {
                                                    if (data13.docId !== undefined) {
                                                        let data14 = data13.docId;
                                                        const _errs31 = errors;
                                                        if (errors === _errs31) {
                                                            if (typeof data14 === "string") {
                                                                if (func2(data14) < 1) {
                                                                    validate12.errors = [{ instancePath: instancePath + "/observationRefs/" + i1 + "/docId", schemaPath: "#/properties/observationRefs/items/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                    return false;
                                                                }
                                                            }
                                                            else {
                                                                validate12.errors = [{ instancePath: instancePath + "/observationRefs/" + i1 + "/docId", schemaPath: "#/properties/observationRefs/items/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                            }
                                                        }
                                                        var valid6 = _errs31 === errors;
                                                    }
                                                    else {
                                                        var valid6 = true;
                                                    }
                                                    if (valid6) {
                                                        if (data13.versionId !== undefined) {
                                                            let data15 = data13.versionId;
                                                            const _errs33 = errors;
                                                            if (errors === _errs33) {
                                                                if (typeof data15 === "string") {
                                                                    if (func2(data15) < 1) {
                                                                        validate12.errors = [{ instancePath: instancePath + "/observationRefs/" + i1 + "/versionId", schemaPath: "#/properties/observationRefs/items/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                else {
                                                                    validate12.errors = [{ instancePath: instancePath + "/observationRefs/" + i1 + "/versionId", schemaPath: "#/properties/observationRefs/items/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                }
                                                            }
                                                            var valid6 = _errs33 === errors;
                                                        }
                                                        else {
                                                            var valid6 = true;
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                validate12.errors = [{ instancePath: instancePath + "/observationRefs/" + i1, schemaPath: "#/properties/observationRefs/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                            }
                                        }
                                        var valid5 = _errs29 === errors;
                                        if (!valid5) {
                                            break;
                                        }
                                    }
                                }
                                else {
                                    validate12.errors = [{ instancePath: instancePath + "/observationRefs", schemaPath: "#/properties/observationRefs/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                    return false;
                                }
                            }
                            var valid0 = _errs27 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.tags !== undefined) {
                                let data16 = data.tags;
                                const _errs35 = errors;
                                if (errors === _errs35) {
                                    if (data16 && typeof data16 == "object" && !Array.isArray(data16)) {
                                        for (const key1 in data16) {
                                            let data17 = data16[key1];
                                            const _errs38 = errors;
                                            const _errs39 = errors;
                                            let valid8 = false;
                                            const _errs40 = errors;
                                            if (typeof data17 !== "boolean") {
                                                const err0 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                if (vErrors === null) {
                                                    vErrors = [err0];
                                                }
                                                else {
                                                    vErrors.push(err0);
                                                }
                                                errors++;
                                            }
                                            var _valid0 = _errs40 === errors;
                                            valid8 = valid8 || _valid0;
                                            if (!valid8) {
                                                const _errs42 = errors;
                                                if (!((typeof data17 == "number") && (isFinite(data17)))) {
                                                    const err1 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                    if (vErrors === null) {
                                                        vErrors = [err1];
                                                    }
                                                    else {
                                                        vErrors.push(err1);
                                                    }
                                                    errors++;
                                                }
                                                var _valid0 = _errs42 === errors;
                                                valid8 = valid8 || _valid0;
                                                if (!valid8) {
                                                    const _errs44 = errors;
                                                    if (typeof data17 !== "string") {
                                                        const err2 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                        if (vErrors === null) {
                                                            vErrors = [err2];
                                                        }
                                                        else {
                                                            vErrors.push(err2);
                                                        }
                                                        errors++;
                                                    }
                                                    var _valid0 = _errs44 === errors;
                                                    valid8 = valid8 || _valid0;
                                                    if (!valid8) {
                                                        const _errs46 = errors;
                                                        if (data17 !== null) {
                                                            const err3 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                            if (vErrors === null) {
                                                                vErrors = [err3];
                                                            }
                                                            else {
                                                                vErrors.push(err3);
                                                            }
                                                            errors++;
                                                        }
                                                        var _valid0 = _errs46 === errors;
                                                        valid8 = valid8 || _valid0;
                                                        if (!valid8) {
                                                            const _errs48 = errors;
                                                            if (errors === _errs48) {
                                                                if (Array.isArray(data17)) {
                                                                    var valid9 = true;
                                                                    const len2 = data17.length;
                                                                    for (let i2 = 0; i2 < len2; i2++) {
                                                                        let data18 = data17[i2];
                                                                        const _errs50 = errors;
                                                                        const _errs51 = errors;
                                                                        let valid10 = false;
                                                                        const _errs52 = errors;
                                                                        if (typeof data18 !== "boolean") {
                                                                            const err4 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err4];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err4);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        var _valid1 = _errs52 === errors;
                                                                        valid10 = valid10 || _valid1;
                                                                        if (!valid10) {
                                                                            const _errs54 = errors;
                                                                            if (!((typeof data18 == "number") && (isFinite(data18)))) {
                                                                                const err5 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err5];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err5);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var _valid1 = _errs54 === errors;
                                                                            valid10 = valid10 || _valid1;
                                                                            if (!valid10) {
                                                                                const _errs56 = errors;
                                                                                if (typeof data18 !== "string") {
                                                                                    const err6 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err6];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err6);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid1 = _errs56 === errors;
                                                                                valid10 = valid10 || _valid1;
                                                                                if (!valid10) {
                                                                                    const _errs58 = errors;
                                                                                    if (data18 !== null) {
                                                                                        const err7 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err7];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err7);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid1 = _errs58 === errors;
                                                                                    valid10 = valid10 || _valid1;
                                                                                }
                                                                            }
                                                                        }
                                                                        if (!valid10) {
                                                                            const err8 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err8];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err8);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        else {
                                                                            errors = _errs51;
                                                                            if (vErrors !== null) {
                                                                                if (_errs51) {
                                                                                    vErrors.length = _errs51;
                                                                                }
                                                                                else {
                                                                                    vErrors = null;
                                                                                }
                                                                            }
                                                                        }
                                                                        var valid9 = _errs50 === errors;
                                                                        if (!valid9) {
                                                                            break;
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    const err9 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err9];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err9);
                                                                    }
                                                                    errors++;
                                                                }
                                                            }
                                                            var _valid0 = _errs48 === errors;
                                                            valid8 = valid8 || _valid0;
                                                        }
                                                    }
                                                }
                                            }
                                            if (!valid8) {
                                                const err10 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                if (vErrors === null) {
                                                    vErrors = [err10];
                                                }
                                                else {
                                                    vErrors.push(err10);
                                                }
                                                errors++;
                                                validate12.errors = vErrors;
                                                return false;
                                            }
                                            else {
                                                errors = _errs39;
                                                if (vErrors !== null) {
                                                    if (_errs39) {
                                                        vErrors.length = _errs39;
                                                    }
                                                    else {
                                                        vErrors = null;
                                                    }
                                                }
                                            }
                                            var valid7 = _errs38 === errors;
                                            if (!valid7) {
                                                break;
                                            }
                                        }
                                    }
                                    else {
                                        validate12.errors = [{ instancePath: instancePath + "/tags", schemaPath: "#/properties/tags/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs35 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.presetRef !== undefined) {
                                    let data19 = data.presetRef;
                                    const _errs60 = errors;
                                    if (errors === _errs60) {
                                        if (data19 && typeof data19 == "object" && !Array.isArray(data19)) {
                                            let missing4;
                                            if (((data19.docId === undefined) && (missing4 = "docId")) || ((data19.versionId === undefined) && (missing4 = "versionId"))) {
                                                validate12.errors = [{ instancePath: instancePath + "/presetRef", schemaPath: "#/properties/presetRef/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                return false;
                                            }
                                            else {
                                                if (data19.docId !== undefined) {
                                                    let data20 = data19.docId;
                                                    const _errs62 = errors;
                                                    if (errors === _errs62) {
                                                        if (typeof data20 === "string") {
                                                            if (func2(data20) < 1) {
                                                                validate12.errors = [{ instancePath: instancePath + "/presetRef/docId", schemaPath: "#/properties/presetRef/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                return false;
                                                            }
                                                        }
                                                        else {
                                                            validate12.errors = [{ instancePath: instancePath + "/presetRef/docId", schemaPath: "#/properties/presetRef/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                        }
                                                    }
                                                    var valid11 = _errs62 === errors;
                                                }
                                                else {
                                                    var valid11 = true;
                                                }
                                                if (valid11) {
                                                    if (data19.versionId !== undefined) {
                                                        let data21 = data19.versionId;
                                                        const _errs64 = errors;
                                                        if (errors === _errs64) {
                                                            if (typeof data21 === "string") {
                                                                if (func2(data21) < 1) {
                                                                    validate12.errors = [{ instancePath: instancePath + "/presetRef/versionId", schemaPath: "#/properties/presetRef/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                    return false;
                                                                }
                                                            }
                                                            else {
                                                                validate12.errors = [{ instancePath: instancePath + "/presetRef/versionId", schemaPath: "#/properties/presetRef/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                            }
                                                        }
                                                        var valid11 = _errs64 === errors;
                                                    }
                                                    else {
                                                        var valid11 = true;
                                                    }
                                                }
                                            }
                                        }
                                        else {
                                            validate12.errors = [{ instancePath: instancePath + "/presetRef", schemaPath: "#/properties/presetRef/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                        }
                                    }
                                    var valid0 = _errs60 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate12.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate12.errors = vErrors; return errors === 0; }
export const todo = validate13;
const schema15 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/todo/v1.json", "title": "Todo", "description": "A to-do item within a project", "type": "object", "properties": { "schemaName": { "description": "Must be `todo`", "type": "string", "const": "todo" }, "title": { "type": "string", "description": "The to-do item's title", "minLength": 1 }, "done": { "type": "boolean", "description": "Whether the to-do item has been completed" }, "notes": { "type": "string", "description": "Optional free-form notes" }, "dueDate": { "type": "string", "format": "date-time", "description": "Optional due date" } }, "required": ["schemaName", "title", "done"], "additionalProperties": false };
function validate13(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/todo/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if ((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.title === undefined) && (missing0 = "title"))) || ((data.done === undefined) && (missing0 = "done"))) {
            validate13.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(((((key0 === "schemaName") || (key0 === "title")) || (key0 === "done")) || (key0 === "notes")) || (key0 === "dueDate"))) {
                    validate13.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate13.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("todo" !== data0) {
                        validate13.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "todo" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.title !== undefined) {
                        let data1 = data.title;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (typeof data1 === "string") {
                                if (func2(data1) < 1) {
                                    validate13.errors = [{ instancePath: instancePath + "/title", schemaPath: "#/properties/title/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                    return false;
                                }
                            }
                            else {
                                validate13.errors = [{ instancePath: instancePath + "/title", schemaPath: "#/properties/title/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.done !== undefined) {
                            const _errs6 = errors;
                            if (typeof data.done !== "boolean") {
                                validate13.errors = [{ instancePath: instancePath + "/done", schemaPath: "#/properties/done/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                return false;
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.notes !== undefined) {
                                const _errs8 = errors;
                                if (typeof data.notes !== "string") {
                                    validate13.errors = [{ instancePath: instancePath + "/notes", schemaPath: "#/properties/notes/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.dueDate !== undefined) {
                                    const _errs10 = errors;
                                    if (errors === _errs10) {
                                        if (errors === _errs10) {
                                            if (!(typeof data.dueDate === "string")) {
                                                validate13.errors = [{ instancePath: instancePath + "/dueDate", schemaPath: "#/properties/dueDate/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                return false;
                                            }
                                        }
                                    }
                                    var valid0 = _errs10 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate13.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate13.errors = vErrors; return errors === 0; }
export const role = validate14;
const schema16 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/role/v1.json", "title": "Role", "type": "object", "properties": { "schemaName": { "type": "string", "const": "role" }, "roleId": { "type": "string", "description": "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record", "minLength": 1 }, "fromIndex": { "type": "integer", "minimum": 0, "description": "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role." }, "reason": { "type": "string", "description": "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator" } }, "required": ["schemaName", "roleId", "fromIndex"], "additionalProperties": false };
function validate14(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/role/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if ((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.roleId === undefined) && (missing0 = "roleId"))) || ((data.fromIndex === undefined) && (missing0 = "fromIndex"))) {
            validate14.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!((((key0 === "schemaName") || (key0 === "roleId")) || (key0 === "fromIndex")) || (key0 === "reason"))) {
                    validate14.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate14.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("role" !== data0) {
                        validate14.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "role" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.roleId !== undefined) {
                        let data1 = data.roleId;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (typeof data1 === "string") {
                                if (func2(data1) < 1) {
                                    validate14.errors = [{ instancePath: instancePath + "/roleId", schemaPath: "#/properties/roleId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                    return false;
                                }
                            }
                            else {
                                validate14.errors = [{ instancePath: instancePath + "/roleId", schemaPath: "#/properties/roleId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.fromIndex !== undefined) {
                            let data2 = data.fromIndex;
                            const _errs6 = errors;
                            if (!(((typeof data2 == "number") && (!(data2 % 1) && !isNaN(data2))) && (isFinite(data2)))) {
                                validate14.errors = [{ instancePath: instancePath + "/fromIndex", schemaPath: "#/properties/fromIndex/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }];
                                return false;
                            }
                            if (errors === _errs6) {
                                if ((typeof data2 == "number") && (isFinite(data2))) {
                                    if (data2 < 0 || isNaN(data2)) {
                                        validate14.errors = [{ instancePath: instancePath + "/fromIndex", schemaPath: "#/properties/fromIndex/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }];
                                        return false;
                                    }
                                }
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.reason !== undefined) {
                                const _errs8 = errors;
                                if (typeof data.reason !== "string") {
                                    validate14.errors = [{ instancePath: instancePath + "/reason", schemaPath: "#/properties/reason/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate14.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate14.errors = vErrors; return errors === 0; }
export const remoteDetectionAlert = validate15;
const schema17 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/remoteDetectionAlert/v1.json", "title": "RemoteDetectionAlert", "description": "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)", "type": "object", "properties": { "schemaName": { "description": "Must be `remoteDetectionAlert`", "type": "string", "const": "remoteDetectionAlert" }, "detectionDateStart": { "type": "string", "format": "date-time", "description": "Timestamp of when the detected alert started" }, "detectionDateEnd": { "type": "string", "format": "date-time", "description": "Timestamp of when the detected alert ended" }, "sourceId": { "type": "string", "description": "unique string identifiying this alert, different from the `docId`" }, "metadata": { "type": "object", "description": "Additional metadata related to this alert. It is a map from a string to any element (including lists)", "properties": {}, "additionalProperties": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }, { "type": "array", "items": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }] } }] } }, "geometry": { "$ref": "http://comapeo.app/schemas/shared/geometry.json" } }, "required": ["schemaName", "detectionDateStart", "detectionDateEnd", "sourceId", "metadata", "geometry"], "additionalProperties": false };
const schema18 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://comapeo.app/schemas/shared/geometry.json", "title": "Geometry", "type": "object", "description": "A subset of the GeoJSON geometry object.", "definitions": { "position": { "title": "Position", "type": "array", "minItems": 2, "maxItems": 2, "items": [{ "type": "number", "description": "longitude", "minimum": -180, "maximum": 180 }, { "type": "number", "description": "latitude", "minimum": -90, "maximum": 90 }] }, "linearRing": { "title": "LinearRing", "type": "array", "minItems": 4, "items": { "$ref": "#/definitions/position" } } }, "oneOf": [{ "title": "Point", "type": "object", "required": ["type", "coordinates"], "properties": { "type": { "type": "string", "const": "Point" }, "coordinates": { "$ref": "#/definitions/position" } }, "additionalProperties": false }, { "title": "LineString", "type": "object", "required": ["type", "coordinates"], "properties": { "type": { "type": "string", "const": "LineString" }, "coordinates": { "type": "array", "items": { "$ref": "#/definitions/position" }, "minItems": 2 } }, "additionalProperties": false }, { "title": "MultiLineString", "type": "object", "required": ["type", "coordinates"], "properties": { "type": { "type": "string", "const": "MultiLineString" }, "coordinates": { "type": "array", "items": { "type": "array", "items": { "$ref": "#/definitions/position" }, "minItems": 2 }, "minItems": 1 } }, "additionalProperties": false }, { "title": "Polygon", "type": "object", "required": ["type", "coordinates"], "properties": { "type": { "type": "string", "const": "Polygon" }, "coordinates": { "type": "array", "items": { "$ref": "#/definitions/linearRing" }, "minItems": 1 } }, "additionalProperties": false }, { "title": "MultiPoint", "type": "object", "required": ["type", "coordinates"], "properties": { "type": { "type": "string", "const": "MultiPoint" }, "coordinates": { "type": "array", "items": { "$ref": "#/definitions/position" }, "minItems": 1 } }, "additionalProperties": false }, { "title": "MultiPolygon", "type": "object", "required": ["type", "coordinates"], "properties": { "type": { "type": "string", "const": "MultiPolygon" }, "coordinates": { "type": "array", "items": { "type": "array", "items": { "$ref": "#/definitions/linearRing" }, "minItems": 1 }, "minItems": 1 } }, "additionalProperties": false }] };
const schema19 = { "title": "Position", "type": "array", "minItems": 2, "maxItems": 2, "items": [{ "type": "number", "description": "longitude", "minimum": -180, "maximum": 180 }, { "type": "number", "description": "latitude", "minimum": -90, "maximum": 90 }] };
const schema22 = { "title": "LinearRing", "type": "array", "minItems": 4, "items": { "$ref": "#/definitions/position" } };
function validate17(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { let vErrors = null; let errors = 0; if (errors === 0) {
    if (Array.isArray(data)) {
        if (data.length < 4) {
            validate17.errors = [{ instancePath, schemaPath: "#/minItems", keyword: "minItems", params: { limit: 4 }, message: "must NOT have fewer than 4 items" }];
            return false;
        }
        else {
            var valid0 = true;
            const len0 = data.length;
            for (let i0 = 0; i0 < len0; i0++) {
                let data0 = data[i0];
                const _errs1 = errors;
                const _errs2 = errors;
                if (errors === _errs2) {
                    if (Array.isArray(data0)) {
                        if (data0.length > 2) {
                            validate17.errors = [{ instancePath: instancePath + "/" + i0, schemaPath: "#/definitions/position/maxItems", keyword: "maxItems", params: { limit: 2 }, message: "must NOT have more than 2 items" }];
                            return false;
                        }
                        else {
                            if (data0.length < 2) {
                                validate17.errors = [{ instancePath: instancePath + "/" + i0, schemaPath: "#/definitions/position/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" }];
                                return false;
                            }
                            else {
                                const len1 = data0.length;
                                if (len1 > 0) {
                                    let data1 = data0[0];
                                    const _errs4 = errors;
                                    if (errors === _errs4) {
                                        if ((typeof data1 == "number") && (isFinite(data1))) {
                                            if (data1 > 180 || isNaN(data1)) {
                                                validate17.errors = [{ instancePath: instancePath + "/" + i0 + "/0", schemaPath: "#/definitions/position/items/0/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" }];
                                                return false;
                                            }
                                            else {
                                                if (data1 < -180 || isNaN(data1)) {
                                                    validate17.errors = [{ instancePath: instancePath + "/" + i0 + "/0", schemaPath: "#/definitions/position/items/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: -180 }, message: "must be >= -180" }];
                                                    return false;
                                                }
                                            }
                                        }
                                        else {
                                            validate17.errors = [{ instancePath: instancePath + "/" + i0 + "/0", schemaPath: "#/definitions/position/items/0/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                            return false;
                                        }
                                    }
                                    var valid2 = _errs4 === errors;
                                }
                                if (valid2) {
                                    if (len1 > 1) {
                                        let data2 = data0[1];
                                        const _errs6 = errors;
                                        if (errors === _errs6) {
                                            if ((typeof data2 == "number") && (isFinite(data2))) {
                                                if (data2 > 90 || isNaN(data2)) {
                                                    validate17.errors = [{ instancePath: instancePath + "/" + i0 + "/1", schemaPath: "#/definitions/position/items/1/maximum", keyword: "maximum", params: { comparison: "<=", limit: 90 }, message: "must be <= 90" }];
                                                    return false;
                                                }
                                                else {
                                                    if (data2 < -90 || isNaN(data2)) {
                                                        validate17.errors = [{ instancePath: instancePath + "/" + i0 + "/1", schemaPath: "#/definitions/position/items/1/minimum", keyword: "minimum", params: { comparison: ">=", limit: -90 }, message: "must be >= -90" }];
                                                        return false;
                                                    }
                                                }
                                            }
                                            else {
                                                validate17.errors = [{ instancePath: instancePath + "/" + i0 + "/1", schemaPath: "#/definitions/position/items/1/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                return false;
                                            }
                                        }
                                        var valid2 = _errs6 === errors;
                                    }
                                }
                            }
                        }
                    }
                    else {
                        validate17.errors = [{ instancePath: instancePath + "/" + i0, schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                        return false;
                    }
                }
                var valid0 = _errs1 === errors;
                if (!valid0) {
                    break;
                }
            }
        }
    }
    else {
        validate17.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
        return false;
    }
} validate17.errors = vErrors; return errors === 0; }
function validate16(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://comapeo.app/schemas/shared/geometry.json" */ ; let vErrors = null; let errors = 0; if (!(data && typeof data == "object" && !Array.isArray(data))) {
    validate16.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
    return false;
} const _errs1 = errors; let valid0 = false; let passing0 = null; const _errs2 = errors; if (errors === _errs2) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((data.type === undefined) && (missing0 = "type")) || ((data.coordinates === undefined) && (missing0 = "coordinates"))) {
            const err0 = { instancePath, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" };
            if (vErrors === null) {
                vErrors = [err0];
            }
            else {
                vErrors.push(err0);
            }
            errors++;
        }
        else {
            const _errs4 = errors;
            for (const key0 in data) {
                if (!((key0 === "type") || (key0 === "coordinates"))) {
                    const err1 = { instancePath, schemaPath: "#/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
                    if (vErrors === null) {
                        vErrors = [err1];
                    }
                    else {
                        vErrors.push(err1);
                    }
                    errors++;
                    break;
                }
            }
            if (_errs4 === errors) {
                if (data.type !== undefined) {
                    let data0 = data.type;
                    const _errs5 = errors;
                    if (typeof data0 !== "string") {
                        const err2 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                            vErrors = [err2];
                        }
                        else {
                            vErrors.push(err2);
                        }
                        errors++;
                    }
                    if ("Point" !== data0) {
                        const err3 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/0/properties/type/const", keyword: "const", params: { allowedValue: "Point" }, message: "must be equal to constant" };
                        if (vErrors === null) {
                            vErrors = [err3];
                        }
                        else {
                            vErrors.push(err3);
                        }
                        errors++;
                    }
                    var valid1 = _errs5 === errors;
                }
                else {
                    var valid1 = true;
                }
                if (valid1) {
                    if (data.coordinates !== undefined) {
                        let data1 = data.coordinates;
                        const _errs7 = errors;
                        const _errs8 = errors;
                        if (errors === _errs8) {
                            if (Array.isArray(data1)) {
                                if (data1.length > 2) {
                                    const err4 = { instancePath: instancePath + "/coordinates", schemaPath: "#/definitions/position/maxItems", keyword: "maxItems", params: { limit: 2 }, message: "must NOT have more than 2 items" };
                                    if (vErrors === null) {
                                        vErrors = [err4];
                                    }
                                    else {
                                        vErrors.push(err4);
                                    }
                                    errors++;
                                }
                                else {
                                    if (data1.length < 2) {
                                        const err5 = { instancePath: instancePath + "/coordinates", schemaPath: "#/definitions/position/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" };
                                        if (vErrors === null) {
                                            vErrors = [err5];
                                        }
                                        else {
                                            vErrors.push(err5);
                                        }
                                        errors++;
                                    }
                                    else {
                                        const len0 = data1.length;
                                        if (len0 > 0) {
                                            let data2 = data1[0];
                                            const _errs10 = errors;
                                            if (errors === _errs10) {
                                                if ((typeof data2 == "number") && (isFinite(data2))) {
                                                    if (data2 > 180 || isNaN(data2)) {
                                                        const err6 = { instancePath: instancePath + "/coordinates/0", schemaPath: "#/definitions/position/items/0/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" };
                                                        if (vErrors === null) {
                                                            vErrors = [err6];
                                                        }
                                                        else {
                                                            vErrors.push(err6);
                                                        }
                                                        errors++;
                                                    }
                                                    else {
                                                        if (data2 < -180 || isNaN(data2)) {
                                                            const err7 = { instancePath: instancePath + "/coordinates/0", schemaPath: "#/definitions/position/items/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: -180 }, message: "must be >= -180" };
                                                            if (vErrors === null) {
                                                                vErrors = [err7];
                                                            }
                                                            else {
                                                                vErrors.push(err7);
                                                            }
                                                            errors++;
                                                        }
                                                    }
                                                }
                                                else {
                                                    const err8 = { instancePath: instancePath + "/coordinates/0", schemaPath: "#/definitions/position/items/0/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                    if (vErrors === null) {
                                                        vErrors = [err8];
                                                    }
                                                    else {
                                                        vErrors.push(err8);
                                                    }
                                                    errors++;
                                                }
                                            }
                                            var valid3 = _errs10 === errors;
                                        }
                                        if (valid3) {
                                            if (len0 > 1) {
                                                let data3 = data1[1];
                                                const _errs12 = errors;
                                                if (errors === _errs12) {
                                                    if ((typeof data3 == "number") && (isFinite(data3))) {
                                                        if (data3 > 90 || isNaN(data3)) {
                                                            const err9 = { instancePath: instancePath + "/coordinates/1", schemaPath: "#/definitions/position/items/1/maximum", keyword: "maximum", params: { comparison: "<=", limit: 90 }, message: "must be <= 90" };
                                                            if (vErrors === null) {
                                                                vErrors = [err9];
                                                            }
                                                            else {
                                                                vErrors.push(err9);
                                                            }
                                                            errors++;
                                                        }
                                                        else {
                                                            if (data3 < -90 || isNaN(data3)) {
                                                                const err10 = { instancePath: instancePath + "/coordinates/1", schemaPath: "#/definitions/position/items/1/minimum", keyword: "minimum", params: { comparison: ">=", limit: -90 }, message: "must be >= -90" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err10];
                                                                }
                                                                else {
                                                                    vErrors.push(err10);
                                                                }
                                                                errors++;
                                                            }
                                                        }
                                                    }
                                                    else {
                                                        const err11 = { instancePath: instancePath + "/coordinates/1", schemaPath: "#/definitions/position/items/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                        if (vErrors === null) {
                                                            vErrors = [err11];
                                                        }
                                                        else {
                                                            vErrors.push(err11);
                                                        }
                                                        errors++;
                                                    }
                                                }
                                                var valid3 = _errs12 === errors;
                                            }
                                        }
                                    }
                                }
                            }
                            else {
                                const err12 = { instancePath: instancePath + "/coordinates", schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                if (vErrors === null) {
                                    vErrors = [err12];
                                }
                                else {
                                    vErrors.push(err12);
                                }
                                errors++;
                            }
                        }
                        var valid1 = _errs7 === errors;
                    }
                    else {
                        var valid1 = true;
                    }
                }
            }
        }
    }
    else {
        const err13 = { instancePath, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
            vErrors = [err13];
        }
        else {
            vErrors.push(err13);
        }
        errors++;
    }
} var _valid0 = _errs2 === errors; if (_valid0) {
    valid0 = true;
    passing0 = 0;
} const _errs14 = errors; if (errors === _errs14) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing1;
        if (((data.type === undefined) && (missing1 = "type")) || ((data.coordinates === undefined) && (missing1 = "coordinates"))) {
            const err14 = { instancePath, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" };
            if (vErrors === null) {
                vErrors = [err14];
            }
            else {
                vErrors.push(err14);
            }
            errors++;
        }
        else {
            const _errs16 = errors;
            for (const key1 in data) {
                if (!((key1 === "type") || (key1 === "coordinates"))) {
                    const err15 = { instancePath, schemaPath: "#/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
                    if (vErrors === null) {
                        vErrors = [err15];
                    }
                    else {
                        vErrors.push(err15);
                    }
                    errors++;
                    break;
                }
            }
            if (_errs16 === errors) {
                if (data.type !== undefined) {
                    let data4 = data.type;
                    const _errs17 = errors;
                    if (typeof data4 !== "string") {
                        const err16 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                            vErrors = [err16];
                        }
                        else {
                            vErrors.push(err16);
                        }
                        errors++;
                    }
                    if ("LineString" !== data4) {
                        const err17 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/1/properties/type/const", keyword: "const", params: { allowedValue: "LineString" }, message: "must be equal to constant" };
                        if (vErrors === null) {
                            vErrors = [err17];
                        }
                        else {
                            vErrors.push(err17);
                        }
                        errors++;
                    }
                    var valid4 = _errs17 === errors;
                }
                else {
                    var valid4 = true;
                }
                if (valid4) {
                    if (data.coordinates !== undefined) {
                        let data5 = data.coordinates;
                        const _errs19 = errors;
                        if (errors === _errs19) {
                            if (Array.isArray(data5)) {
                                if (data5.length < 2) {
                                    const err18 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/1/properties/coordinates/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" };
                                    if (vErrors === null) {
                                        vErrors = [err18];
                                    }
                                    else {
                                        vErrors.push(err18);
                                    }
                                    errors++;
                                }
                                else {
                                    var valid5 = true;
                                    const len1 = data5.length;
                                    for (let i0 = 0; i0 < len1; i0++) {
                                        let data6 = data5[i0];
                                        const _errs21 = errors;
                                        const _errs22 = errors;
                                        if (errors === _errs22) {
                                            if (Array.isArray(data6)) {
                                                if (data6.length > 2) {
                                                    const err19 = { instancePath: instancePath + "/coordinates/" + i0, schemaPath: "#/definitions/position/maxItems", keyword: "maxItems", params: { limit: 2 }, message: "must NOT have more than 2 items" };
                                                    if (vErrors === null) {
                                                        vErrors = [err19];
                                                    }
                                                    else {
                                                        vErrors.push(err19);
                                                    }
                                                    errors++;
                                                }
                                                else {
                                                    if (data6.length < 2) {
                                                        const err20 = { instancePath: instancePath + "/coordinates/" + i0, schemaPath: "#/definitions/position/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" };
                                                        if (vErrors === null) {
                                                            vErrors = [err20];
                                                        }
                                                        else {
                                                            vErrors.push(err20);
                                                        }
                                                        errors++;
                                                    }
                                                    else {
                                                        const len2 = data6.length;
                                                        if (len2 > 0) {
                                                            let data7 = data6[0];
                                                            const _errs24 = errors;
                                                            if (errors === _errs24) {
                                                                if ((typeof data7 == "number") && (isFinite(data7))) {
                                                                    if (data7 > 180 || isNaN(data7)) {
                                                                        const err21 = { instancePath: instancePath + "/coordinates/" + i0 + "/0", schemaPath: "#/definitions/position/items/0/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err21];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err21);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                    else {
                                                                        if (data7 < -180 || isNaN(data7)) {
                                                                            const err22 = { instancePath: instancePath + "/coordinates/" + i0 + "/0", schemaPath: "#/definitions/position/items/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: -180 }, message: "must be >= -180" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err22];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err22);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    const err23 = { instancePath: instancePath + "/coordinates/" + i0 + "/0", schemaPath: "#/definitions/position/items/0/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err23];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err23);
                                                                    }
                                                                    errors++;
                                                                }
                                                            }
                                                            var valid7 = _errs24 === errors;
                                                        }
                                                        if (valid7) {
                                                            if (len2 > 1) {
                                                                let data8 = data6[1];
                                                                const _errs26 = errors;
                                                                if (errors === _errs26) {
                                                                    if ((typeof data8 == "number") && (isFinite(data8))) {
                                                                        if (data8 > 90 || isNaN(data8)) {
                                                                            const err24 = { instancePath: instancePath + "/coordinates/" + i0 + "/1", schemaPath: "#/definitions/position/items/1/maximum", keyword: "maximum", params: { comparison: "<=", limit: 90 }, message: "must be <= 90" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err24];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err24);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        else {
                                                                            if (data8 < -90 || isNaN(data8)) {
                                                                                const err25 = { instancePath: instancePath + "/coordinates/" + i0 + "/1", schemaPath: "#/definitions/position/items/1/minimum", keyword: "minimum", params: { comparison: ">=", limit: -90 }, message: "must be >= -90" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err25];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err25);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        const err26 = { instancePath: instancePath + "/coordinates/" + i0 + "/1", schemaPath: "#/definitions/position/items/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err26];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err26);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                }
                                                                var valid7 = _errs26 === errors;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                const err27 = { instancePath: instancePath + "/coordinates/" + i0, schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                if (vErrors === null) {
                                                    vErrors = [err27];
                                                }
                                                else {
                                                    vErrors.push(err27);
                                                }
                                                errors++;
                                            }
                                        }
                                        var valid5 = _errs21 === errors;
                                        if (!valid5) {
                                            break;
                                        }
                                    }
                                }
                            }
                            else {
                                const err28 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/1/properties/coordinates/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                if (vErrors === null) {
                                    vErrors = [err28];
                                }
                                else {
                                    vErrors.push(err28);
                                }
                                errors++;
                            }
                        }
                        var valid4 = _errs19 === errors;
                    }
                    else {
                        var valid4 = true;
                    }
                }
            }
        }
    }
    else {
        const err29 = { instancePath, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
            vErrors = [err29];
        }
        else {
            vErrors.push(err29);
        }
        errors++;
    }
} var _valid0 = _errs14 === errors; if (_valid0 && valid0) {
    valid0 = false;
    passing0 = [passing0, 1];
}
else {
    if (_valid0) {
        valid0 = true;
        passing0 = 1;
    }
    const _errs28 = errors;
    if (errors === _errs28) {
        if (data && typeof data == "object" && !Array.isArray(data)) {
            let missing2;
            if (((data.type === undefined) && (missing2 = "type")) || ((data.coordinates === undefined) && (missing2 = "coordinates"))) {
                const err30 = { instancePath, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" };
                if (vErrors === null) {
                    vErrors = [err30];
                }
                else {
                    vErrors.push(err30);
                }
                errors++;
            }
            else {
                const _errs30 = errors;
                for (const key2 in data) {
                    if (!((key2 === "type") || (key2 === "coordinates"))) {
                        const err31 = { instancePath, schemaPath: "#/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
                        if (vErrors === null) {
                            vErrors = [err31];
                        }
                        else {
                            vErrors.push(err31);
                        }
                        errors++;
                        break;
                    }
                }
                if (_errs30 === errors) {
                    if (data.type !== undefined) {
                        let data9 = data.type;
                        const _errs31 = errors;
                        if (typeof data9 !== "string") {
                            const err32 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/2/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            if (vErrors === null) {
                                vErrors = [err32];
                            }
                            else {
                                vErrors.push(err32);
                            }
                            errors++;
                        }
                        if ("MultiLineString" !== data9) {
                            const err33 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/2/properties/type/const", keyword: "const", params: { allowedValue: "MultiLineString" }, message: "must be equal to constant" };
                            if (vErrors === null) {
                                vErrors = [err33];
                            }
                            else {
                                vErrors.push(err33);
                            }
                            errors++;
                        }
                        var valid8 = _errs31 === errors;
                    }
                    else {
                        var valid8 = true;
                    }
                    if (valid8) {
                        if (data.coordinates !== undefined) {
                            let data10 = data.coordinates;
                            const _errs33 = errors;
                            if (errors === _errs33) {
                                if (Array.isArray(data10)) {
                                    if (data10.length < 1) {
                                        const err34 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/2/properties/coordinates/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                                        if (vErrors === null) {
                                            vErrors = [err34];
                                        }
                                        else {
                                            vErrors.push(err34);
                                        }
                                        errors++;
                                    }
                                    else {
                                        var valid9 = true;
                                        const len3 = data10.length;
                                        for (let i1 = 0; i1 < len3; i1++) {
                                            let data11 = data10[i1];
                                            const _errs35 = errors;
                                            if (errors === _errs35) {
                                                if (Array.isArray(data11)) {
                                                    if (data11.length < 2) {
                                                        const err35 = { instancePath: instancePath + "/coordinates/" + i1, schemaPath: "#/oneOf/2/properties/coordinates/items/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" };
                                                        if (vErrors === null) {
                                                            vErrors = [err35];
                                                        }
                                                        else {
                                                            vErrors.push(err35);
                                                        }
                                                        errors++;
                                                    }
                                                    else {
                                                        var valid10 = true;
                                                        const len4 = data11.length;
                                                        for (let i2 = 0; i2 < len4; i2++) {
                                                            let data12 = data11[i2];
                                                            const _errs37 = errors;
                                                            const _errs38 = errors;
                                                            if (errors === _errs38) {
                                                                if (Array.isArray(data12)) {
                                                                    if (data12.length > 2) {
                                                                        const err36 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2, schemaPath: "#/definitions/position/maxItems", keyword: "maxItems", params: { limit: 2 }, message: "must NOT have more than 2 items" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err36];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err36);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                    else {
                                                                        if (data12.length < 2) {
                                                                            const err37 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2, schemaPath: "#/definitions/position/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err37];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err37);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        else {
                                                                            const len5 = data12.length;
                                                                            if (len5 > 0) {
                                                                                let data13 = data12[0];
                                                                                const _errs40 = errors;
                                                                                if (errors === _errs40) {
                                                                                    if ((typeof data13 == "number") && (isFinite(data13))) {
                                                                                        if (data13 > 180 || isNaN(data13)) {
                                                                                            const err38 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2 + "/0", schemaPath: "#/definitions/position/items/0/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err38];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err38);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        else {
                                                                                            if (data13 < -180 || isNaN(data13)) {
                                                                                                const err39 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2 + "/0", schemaPath: "#/definitions/position/items/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: -180 }, message: "must be >= -180" };
                                                                                                if (vErrors === null) {
                                                                                                    vErrors = [err39];
                                                                                                }
                                                                                                else {
                                                                                                    vErrors.push(err39);
                                                                                                }
                                                                                                errors++;
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                    else {
                                                                                        const err40 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2 + "/0", schemaPath: "#/definitions/position/items/0/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err40];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err40);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                }
                                                                                var valid12 = _errs40 === errors;
                                                                            }
                                                                            if (valid12) {
                                                                                if (len5 > 1) {
                                                                                    let data14 = data12[1];
                                                                                    const _errs42 = errors;
                                                                                    if (errors === _errs42) {
                                                                                        if ((typeof data14 == "number") && (isFinite(data14))) {
                                                                                            if (data14 > 90 || isNaN(data14)) {
                                                                                                const err41 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2 + "/1", schemaPath: "#/definitions/position/items/1/maximum", keyword: "maximum", params: { comparison: "<=", limit: 90 }, message: "must be <= 90" };
                                                                                                if (vErrors === null) {
                                                                                                    vErrors = [err41];
                                                                                                }
                                                                                                else {
                                                                                                    vErrors.push(err41);
                                                                                                }
                                                                                                errors++;
                                                                                            }
                                                                                            else {
                                                                                                if (data14 < -90 || isNaN(data14)) {
                                                                                                    const err42 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2 + "/1", schemaPath: "#/definitions/position/items/1/minimum", keyword: "minimum", params: { comparison: ">=", limit: -90 }, message: "must be >= -90" };
                                                                                                    if (vErrors === null) {
                                                                                                        vErrors = [err42];
                                                                                                    }
                                                                                                    else {
                                                                                                        vErrors.push(err42);
                                                                                                    }
                                                                                                    errors++;
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                        else {
                                                                                            const err43 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2 + "/1", schemaPath: "#/definitions/position/items/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err43];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err43);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                    }
                                                                                    var valid12 = _errs42 === errors;
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    const err44 = { instancePath: instancePath + "/coordinates/" + i1 + "/" + i2, schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err44];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err44);
                                                                    }
                                                                    errors++;
                                                                }
                                                            }
                                                            var valid10 = _errs37 === errors;
                                                            if (!valid10) {
                                                                break;
                                                            }
                                                        }
                                                    }
                                                }
                                                else {
                                                    const err45 = { instancePath: instancePath + "/coordinates/" + i1, schemaPath: "#/oneOf/2/properties/coordinates/items/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                    if (vErrors === null) {
                                                        vErrors = [err45];
                                                    }
                                                    else {
                                                        vErrors.push(err45);
                                                    }
                                                    errors++;
                                                }
                                            }
                                            var valid9 = _errs35 === errors;
                                            if (!valid9) {
                                                break;
                                            }
                                        }
                                    }
                                }
                                else {
                                    const err46 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/2/properties/coordinates/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                    if (vErrors === null) {
                                        vErrors = [err46];
                                    }
                                    else {
                                        vErrors.push(err46);
                                    }
                                    errors++;
                                }
                            }
                            var valid8 = _errs33 === errors;
                        }
                        else {
                            var valid8 = true;
                        }
                    }
                }
            }
        }
        else {
            const err47 = { instancePath, schemaPath: "#/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
                vErrors = [err47];
            }
            else {
                vErrors.push(err47);
            }
            errors++;
        }
    }
    var _valid0 = _errs28 === errors;
    if (_valid0 && valid0) {
        valid0 = false;
        passing0 = [passing0, 2];
    }
    else {
        if (_valid0) {
            valid0 = true;
            passing0 = 2;
        }
        const _errs44 = errors;
        if (errors === _errs44) {
            if (data && typeof data == "object" && !Array.isArray(data)) {
                let missing3;
                if (((data.type === undefined) && (missing3 = "type")) || ((data.coordinates === undefined) && (missing3 = "coordinates"))) {
                    const err48 = { instancePath, schemaPath: "#/oneOf/3/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" };
                    if (vErrors === null) {
                        vErrors = [err48];
                    }
                    else {
                        vErrors.push(err48);
                    }
                    errors++;
                }
                else {
                    const _errs46 = errors;
                    for (const key3 in data) {
                        if (!((key3 === "type") || (key3 === "coordinates"))) {
                            const err49 = { instancePath, schemaPath: "#/oneOf/3/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" };
                            if (vErrors === null) {
                                vErrors = [err49];
                            }
                            else {
                                vErrors.push(err49);
                            }
                            errors++;
                            break;
                        }
                    }
                    if (_errs46 === errors) {
                        if (data.type !== undefined) {
                            let data15 = data.type;
                            const _errs47 = errors;
                            if (typeof data15 !== "string") {
                                const err50 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/3/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                if (vErrors === null) {
                                    vErrors = [err50];
                                }
                                else {
                                    vErrors.push(err50);
                                }
                                errors++;
                            }
                            if ("Polygon" !== data15) {
                                const err51 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/3/properties/type/const", keyword: "const", params: { allowedValue: "Polygon" }, message: "must be equal to constant" };
                                if (vErrors === null) {
                                    vErrors = [err51];
                                }
                                else {
                                    vErrors.push(err51);
                                }
                                errors++;
                            }
                            var valid13 = _errs47 === errors;
                        }
                        else {
                            var valid13 = true;
                        }
                        if (valid13) {
                            if (data.coordinates !== undefined) {
                                let data16 = data.coordinates;
                                const _errs49 = errors;
                                if (errors === _errs49) {
                                    if (Array.isArray(data16)) {
                                        if (data16.length < 1) {
                                            const err52 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/3/properties/coordinates/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                                            if (vErrors === null) {
                                                vErrors = [err52];
                                            }
                                            else {
                                                vErrors.push(err52);
                                            }
                                            errors++;
                                        }
                                        else {
                                            var valid14 = true;
                                            const len6 = data16.length;
                                            for (let i3 = 0; i3 < len6; i3++) {
                                                const _errs51 = errors;
                                                if (!(validate17(data16[i3], { instancePath: instancePath + "/coordinates/" + i3, parentData: data16, parentDataProperty: i3, rootData }))) {
                                                    vErrors = vErrors === null ? validate17.errors : vErrors.concat(validate17.errors);
                                                    errors = vErrors.length;
                                                }
                                                var valid14 = _errs51 === errors;
                                                if (!valid14) {
                                                    break;
                                                }
                                            }
                                        }
                                    }
                                    else {
                                        const err53 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/3/properties/coordinates/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                        if (vErrors === null) {
                                            vErrors = [err53];
                                        }
                                        else {
                                            vErrors.push(err53);
                                        }
                                        errors++;
                                    }
                                }
                                var valid13 = _errs49 === errors;
                            }
                            else {
                                var valid13 = true;
                            }
                        }
                    }
                }
            }
            else {
                const err54 = { instancePath, schemaPath: "#/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                    vErrors = [err54];
                }
                else {
                    vErrors.push(err54);
                }
                errors++;
            }
        }
        var _valid0 = _errs44 === errors;
        if (_valid0 && valid0) {
            valid0 = false;
            passing0 = [passing0, 3];
        }
        else {
            if (_valid0) {
                valid0 = true;
                passing0 = 3;
            }
            const _errs52 = errors;
            if (errors === _errs52) {
                if (data && typeof data == "object" && !Array.isArray(data)) {
                    let missing4;
                    if (((data.type === undefined) && (missing4 = "type")) || ((data.coordinates === undefined) && (missing4 = "coordinates"))) {
                        const err55 = { instancePath, schemaPath: "#/oneOf/4/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" };
                        if (vErrors === null) {
                            vErrors = [err55];
                        }
                        else {
                            vErrors.push(err55);
                        }
                        errors++;
                    }
                    else {
                        const _errs54 = errors;
                        for (const key4 in data) {
                            if (!((key4 === "type") || (key4 === "coordinates"))) {
                                const err56 = { instancePath, schemaPath: "#/oneOf/4/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key4 }, message: "must NOT have additional properties" };
                                if (vErrors === null) {
                                    vErrors = [err56];
                                }
                                else {
                                    vErrors.push(err56);
                                }
                                errors++;
                                break;
                            }
                        }
                        if (_errs54 === errors) {
                            if (data.type !== undefined) {
                                let data18 = data.type;
                                const _errs55 = errors;
                                if (typeof data18 !== "string") {
                                    const err57 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/4/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    if (vErrors === null) {
                                        vErrors = [err57];
                                    }
                                    else {
                                        vErrors.push(err57);
                                    }
                                    errors++;
                                }
                                if ("MultiPoint" !== data18) {
                                    const err58 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/4/properties/type/const", keyword: "const", params: { allowedValue: "MultiPoint" }, message: "must be equal to constant" };
                                    if (vErrors === null) {
                                        vErrors = [err58];
                                    }
                                    else {
                                        vErrors.push(err58);
                                    }
                                    errors++;
                                }
                                var valid15 = _errs55 === errors;
                            }
                            else {
                                var valid15 = true;
                            }
                            if (valid15) {
                                if (data.coordinates !== undefined) {
                                    let data19 = data.coordinates;
                                    const _errs57 = errors;
                                    if (errors === _errs57) {
                                        if (Array.isArray(data19)) {
                                            if (data19.length < 1) {
                                                const err59 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/4/properties/coordinates/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                                                if (vErrors === null) {
                                                    vErrors = [err59];
                                                }
                                                else {
                                                    vErrors.push(err59);
                                                }
                                                errors++;
                                            }
                                            else {
                                                var valid16 = true;
                                                const len7 = data19.length;
                                                for (let i4 = 0; i4 < len7; i4++) {
                                                    let data20 = data19[i4];
                                                    const _errs59 = errors;
                                                    const _errs60 = errors;
                                                    if (errors === _errs60) {
                                                        if (Array.isArray(data20)) {
                                                            if (data20.length > 2) {
                                                                const err60 = { instancePath: instancePath + "/coordinates/" + i4, schemaPath: "#/definitions/position/maxItems", keyword: "maxItems", params: { limit: 2 }, message: "must NOT have more than 2 items" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err60];
                                                                }
                                                                else {
                                                                    vErrors.push(err60);
                                                                }
                                                                errors++;
                                                            }
                                                            else {
                                                                if (data20.length < 2) {
                                                                    const err61 = { instancePath: instancePath + "/coordinates/" + i4, schemaPath: "#/definitions/position/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err61];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err61);
                                                                    }
                                                                    errors++;
                                                                }
                                                                else {
                                                                    const len8 = data20.length;
                                                                    if (len8 > 0) {
                                                                        let data21 = data20[0];
                                                                        const _errs62 = errors;
                                                                        if (errors === _errs62) {
                                                                            if ((typeof data21 == "number") && (isFinite(data21))) {
                                                                                if (data21 > 180 || isNaN(data21)) {
                                                                                    const err62 = { instancePath: instancePath + "/coordinates/" + i4 + "/0", schemaPath: "#/definitions/position/items/0/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err62];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err62);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                else {
                                                                                    if (data21 < -180 || isNaN(data21)) {
                                                                                        const err63 = { instancePath: instancePath + "/coordinates/" + i4 + "/0", schemaPath: "#/definitions/position/items/0/minimum", keyword: "minimum", params: { comparison: ">=", limit: -180 }, message: "must be >= -180" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err63];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err63);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                }
                                                                            }
                                                                            else {
                                                                                const err64 = { instancePath: instancePath + "/coordinates/" + i4 + "/0", schemaPath: "#/definitions/position/items/0/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err64];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err64);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                        }
                                                                        var valid18 = _errs62 === errors;
                                                                    }
                                                                    if (valid18) {
                                                                        if (len8 > 1) {
                                                                            let data22 = data20[1];
                                                                            const _errs64 = errors;
                                                                            if (errors === _errs64) {
                                                                                if ((typeof data22 == "number") && (isFinite(data22))) {
                                                                                    if (data22 > 90 || isNaN(data22)) {
                                                                                        const err65 = { instancePath: instancePath + "/coordinates/" + i4 + "/1", schemaPath: "#/definitions/position/items/1/maximum", keyword: "maximum", params: { comparison: "<=", limit: 90 }, message: "must be <= 90" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err65];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err65);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    else {
                                                                                        if (data22 < -90 || isNaN(data22)) {
                                                                                            const err66 = { instancePath: instancePath + "/coordinates/" + i4 + "/1", schemaPath: "#/definitions/position/items/1/minimum", keyword: "minimum", params: { comparison: ">=", limit: -90 }, message: "must be >= -90" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err66];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err66);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                    }
                                                                                }
                                                                                else {
                                                                                    const err67 = { instancePath: instancePath + "/coordinates/" + i4 + "/1", schemaPath: "#/definitions/position/items/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err67];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err67);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                            }
                                                                            var valid18 = _errs64 === errors;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                        else {
                                                            const err68 = { instancePath: instancePath + "/coordinates/" + i4, schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                            if (vErrors === null) {
                                                                vErrors = [err68];
                                                            }
                                                            else {
                                                                vErrors.push(err68);
                                                            }
                                                            errors++;
                                                        }
                                                    }
                                                    var valid16 = _errs59 === errors;
                                                    if (!valid16) {
                                                        break;
                                                    }
                                                }
                                            }
                                        }
                                        else {
                                            const err69 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/4/properties/coordinates/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                            if (vErrors === null) {
                                                vErrors = [err69];
                                            }
                                            else {
                                                vErrors.push(err69);
                                            }
                                            errors++;
                                        }
                                    }
                                    var valid15 = _errs57 === errors;
                                }
                                else {
                                    var valid15 = true;
                                }
                            }
                        }
                    }
                }
                else {
                    const err70 = { instancePath, schemaPath: "#/oneOf/4/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                    if (vErrors === null) {
                        vErrors = [err70];
                    }
                    else {
                        vErrors.push(err70);
                    }
                    errors++;
                }
            }
            var _valid0 = _errs52 === errors;
            if (_valid0 && valid0) {
                valid0 = false;
                passing0 = [passing0, 4];
            }
            else {
                if (_valid0) {
                    valid0 = true;
                    passing0 = 4;
                }
                const _errs66 = errors;
                if (errors === _errs66) {
                    if (data && typeof data == "object" && !Array.isArray(data)) {
                        let missing5;
                        if (((data.type === undefined) && (missing5 = "type")) || ((data.coordinates === undefined) && (missing5 = "coordinates"))) {
                            const err71 = { instancePath, schemaPath: "#/oneOf/5/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" };
                            if (vErrors === null) {
                                vErrors = [err71];
                            }
                            else {
                                vErrors.push(err71);
                            }
                            errors++;
                        }
                        else {
                            const _errs68 = errors;
                            for (const key5 in data) {
                                if (!((key5 === "type") || (key5 === "coordinates"))) {
                                    const err72 = { instancePath, schemaPath: "#/oneOf/5/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key5 }, message: "must NOT have additional properties" };
                                    if (vErrors === null) {
                                        vErrors = [err72];
                                    }
                                    else {
                                        vErrors.push(err72);
                                    }
                                    errors++;
                                    break;
                                }
                            }
                            if (_errs68 === errors) {
                                if (data.type !== undefined) {
                                    let data23 = data.type;
                                    const _errs69 = errors;
                                    if (typeof data23 !== "string") {
                                        const err73 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/5/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                        if (vErrors === null) {
                                            vErrors = [err73];
                                        }
                                        else {
                                            vErrors.push(err73);
                                        }
                                        errors++;
                                    }
                                    if ("MultiPolygon" !== data23) {
                                        const err74 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/5/properties/type/const", keyword: "const", params: { allowedValue: "MultiPolygon" }, message: "must be equal to constant" };
                                        if (vErrors === null) {
                                            vErrors = [err74];
                                        }
                                        else {
                                            vErrors.push(err74);
                                        }
                                        errors++;
                                    }
                                    var valid19 = _errs69 === errors;
                                }
                                else {
                                    var valid19 = true;
                                }
                                if (valid19) {
                                    if (data.coordinates !== undefined) {
                                        let data24 = data.coordinates;
                                        const _errs71 = errors;
                                        if (errors === _errs71) {
                                            if (Array.isArray(data24)) {
                                                if (data24.length < 1) {
                                                    const err75 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/5/properties/coordinates/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                                                    if (vErrors === null) {
                                                        vErrors = [err75];
                                                    }
                                                    else {
                                                        vErrors.push(err75);
                                                    }
                                                    errors++;
                                                }
                                                else {
                                                    var valid20 = true;
                                                    const len9 = data24.length;
                                                    for (let i5 = 0; i5 < len9; i5++) {
                                                        let data25 = data24[i5];
                                                        const _errs73 = errors;
                                                        if (errors === _errs73) {
                                                            if (Array.isArray(data25)) {
                                                                if (data25.length < 1) {
                                                                    const err76 = { instancePath: instancePath + "/coordinates/" + i5, schemaPath: "#/oneOf/5/properties/coordinates/items/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err76];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err76);
                                                                    }
                                                                    errors++;
                                                                }
                                                                else {
                                                                    var valid21 = true;
                                                                    const len10 = data25.length;
                                                                    for (let i6 = 0; i6 < len10; i6++) {
                                                                        const _errs75 = errors;
                                                                        if (!(validate17(data25[i6], { instancePath: instancePath + "/coordinates/" + i5 + "/" + i6, parentData: data25, parentDataProperty: i6, rootData }))) {
                                                                            vErrors = vErrors === null ? validate17.errors : vErrors.concat(validate17.errors);
                                                                            errors = vErrors.length;
                                                                        }
                                                                        var valid21 = _errs75 === errors;
                                                                        if (!valid21) {
                                                                            break;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                            else {
                                                                const err77 = { instancePath: instancePath + "/coordinates/" + i5, schemaPath: "#/oneOf/5/properties/coordinates/items/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err77];
                                                                }
                                                                else {
                                                                    vErrors.push(err77);
                                                                }
                                                                errors++;
                                                            }
                                                        }
                                                        var valid20 = _errs73 === errors;
                                                        if (!valid20) {
                                                            break;
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                const err78 = { instancePath: instancePath + "/coordinates", schemaPath: "#/oneOf/5/properties/coordinates/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                if (vErrors === null) {
                                                    vErrors = [err78];
                                                }
                                                else {
                                                    vErrors.push(err78);
                                                }
                                                errors++;
                                            }
                                        }
                                        var valid19 = _errs71 === errors;
                                    }
                                    else {
                                        var valid19 = true;
                                    }
                                }
                            }
                        }
                    }
                    else {
                        const err79 = { instancePath, schemaPath: "#/oneOf/5/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                        if (vErrors === null) {
                            vErrors = [err79];
                        }
                        else {
                            vErrors.push(err79);
                        }
                        errors++;
                    }
                }
                var _valid0 = _errs66 === errors;
                if (_valid0 && valid0) {
                    valid0 = false;
                    passing0 = [passing0, 5];
                }
                else {
                    if (_valid0) {
                        valid0 = true;
                        passing0 = 5;
                    }
                }
            }
        }
    }
} if (!valid0) {
    const err80 = { instancePath, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: passing0 }, message: "must match exactly one schema in oneOf" };
    if (vErrors === null) {
        vErrors = [err80];
    }
    else {
        vErrors.push(err80);
    }
    errors++;
    validate16.errors = vErrors;
    return false;
}
else {
    errors = _errs1;
    if (vErrors !== null) {
        if (_errs1) {
            vErrors.length = _errs1;
        }
        else {
            vErrors = null;
        }
    }
} validate16.errors = vErrors; return errors === 0; }
function validate15(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/remoteDetectionAlert/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.detectionDateStart === undefined) && (missing0 = "detectionDateStart"))) || ((data.detectionDateEnd === undefined) && (missing0 = "detectionDateEnd"))) || ((data.sourceId === undefined) && (missing0 = "sourceId"))) || ((data.metadata === undefined) && (missing0 = "metadata"))) || ((data.geometry === undefined) && (missing0 = "geometry"))) {
            validate15.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!((((((key0 === "schemaName") || (key0 === "detectionDateStart")) || (key0 === "detectionDateEnd")) || (key0 === "sourceId")) || (key0 === "metadata")) || (key0 === "geometry"))) {
                    validate15.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate15.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("remoteDetectionAlert" !== data0) {
                        validate15.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "remoteDetectionAlert" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.detectionDateStart !== undefined) {
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (errors === _errs4) {
                                if (!(typeof data.detectionDateStart === "string")) {
                                    validate15.errors = [{ instancePath: instancePath + "/detectionDateStart", schemaPath: "#/properties/detectionDateStart/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                }
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.detectionDateEnd !== undefined) {
                            const _errs6 = errors;
                            if (errors === _errs6) {
                                if (errors === _errs6) {
                                    if (!(typeof data.detectionDateEnd === "string")) {
                                        validate15.errors = [{ instancePath: instancePath + "/detectionDateEnd", schemaPath: "#/properties/detectionDateEnd/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                    }
                                }
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.sourceId !== undefined) {
                                const _errs8 = errors;
                                if (typeof data.sourceId !== "string") {
                                    validate15.errors = [{ instancePath: instancePath + "/sourceId", schemaPath: "#/properties/sourceId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.metadata !== undefined) {
                                    let data4 = data.metadata;
                                    const _errs10 = errors;
                                    if (errors === _errs10) {
                                        if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                                            for (const key1 in data4) {
                                                let data5 = data4[key1];
                                                const _errs13 = errors;
                                                const _errs14 = errors;
                                                let valid2 = false;
                                                const _errs15 = errors;
                                                if (typeof data5 !== "boolean") {
                                                    const err0 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/metadata/additionalProperties/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                    if (vErrors === null) {
                                                        vErrors = [err0];
                                                    }
                                                    else {
                                                        vErrors.push(err0);
                                                    }
                                                    errors++;
                                                }
                                                var _valid0 = _errs15 === errors;
                                                valid2 = valid2 || _valid0;
                                                if (!valid2) {
                                                    const _errs17 = errors;
                                                    if (!((typeof data5 == "number") && (isFinite(data5)))) {
                                                        const err1 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/metadata/additionalProperties/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                        if (vErrors === null) {
                                                            vErrors = [err1];
                                                        }
                                                        else {
                                                            vErrors.push(err1);
                                                        }
                                                        errors++;
                                                    }
                                                    var _valid0 = _errs17 === errors;
                                                    valid2 = valid2 || _valid0;
                                                    if (!valid2) {
                                                        const _errs19 = errors;
                                                        if (typeof data5 !== "string") {
                                                            const err2 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/metadata/additionalProperties/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                            if (vErrors === null) {
                                                                vErrors = [err2];
                                                            }
                                                            else {
                                                                vErrors.push(err2);
                                                            }
                                                            errors++;
                                                        }
                                                        var _valid0 = _errs19 === errors;
                                                        valid2 = valid2 || _valid0;
                                                        if (!valid2) {
                                                            const _errs21 = errors;
                                                            if (data5 !== null) {
                                                                const err3 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/metadata/additionalProperties/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err3];
                                                                }
                                                                else {
                                                                    vErrors.push(err3);
                                                                }
                                                                errors++;
                                                            }
                                                            var _valid0 = _errs21 === errors;
                                                            valid2 = valid2 || _valid0;
                                                            if (!valid2) {
                                                                const _errs23 = errors;
                                                                if (errors === _errs23) {
                                                                    if (Array.isArray(data5)) {
                                                                        var valid3 = true;
                                                                        const len0 = data5.length;
                                                                        for (let i0 = 0; i0 < len0; i0++) {
                                                                            let data6 = data5[i0];
                                                                            const _errs25 = errors;
                                                                            const _errs26 = errors;
                                                                            let valid4 = false;
                                                                            const _errs27 = errors;
                                                                            if (typeof data6 !== "boolean") {
                                                                                const err4 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i0, schemaPath: "#/properties/metadata/additionalProperties/anyOf/4/items/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err4];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err4);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var _valid1 = _errs27 === errors;
                                                                            valid4 = valid4 || _valid1;
                                                                            if (!valid4) {
                                                                                const _errs29 = errors;
                                                                                if (!((typeof data6 == "number") && (isFinite(data6)))) {
                                                                                    const err5 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i0, schemaPath: "#/properties/metadata/additionalProperties/anyOf/4/items/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err5];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err5);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid1 = _errs29 === errors;
                                                                                valid4 = valid4 || _valid1;
                                                                                if (!valid4) {
                                                                                    const _errs31 = errors;
                                                                                    if (typeof data6 !== "string") {
                                                                                        const err6 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i0, schemaPath: "#/properties/metadata/additionalProperties/anyOf/4/items/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err6];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err6);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid1 = _errs31 === errors;
                                                                                    valid4 = valid4 || _valid1;
                                                                                    if (!valid4) {
                                                                                        const _errs33 = errors;
                                                                                        if (data6 !== null) {
                                                                                            const err7 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i0, schemaPath: "#/properties/metadata/additionalProperties/anyOf/4/items/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err7];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err7);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var _valid1 = _errs33 === errors;
                                                                                        valid4 = valid4 || _valid1;
                                                                                    }
                                                                                }
                                                                            }
                                                                            if (!valid4) {
                                                                                const err8 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i0, schemaPath: "#/properties/metadata/additionalProperties/anyOf/4/items/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err8];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err8);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            else {
                                                                                errors = _errs26;
                                                                                if (vErrors !== null) {
                                                                                    if (_errs26) {
                                                                                        vErrors.length = _errs26;
                                                                                    }
                                                                                    else {
                                                                                        vErrors = null;
                                                                                    }
                                                                                }
                                                                            }
                                                                            var valid3 = _errs25 === errors;
                                                                            if (!valid3) {
                                                                                break;
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        const err9 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/metadata/additionalProperties/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err9];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err9);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                }
                                                                var _valid0 = _errs23 === errors;
                                                                valid2 = valid2 || _valid0;
                                                            }
                                                        }
                                                    }
                                                }
                                                if (!valid2) {
                                                    const err10 = { instancePath: instancePath + "/metadata/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/metadata/additionalProperties/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                    if (vErrors === null) {
                                                        vErrors = [err10];
                                                    }
                                                    else {
                                                        vErrors.push(err10);
                                                    }
                                                    errors++;
                                                    validate15.errors = vErrors;
                                                    return false;
                                                }
                                                else {
                                                    errors = _errs14;
                                                    if (vErrors !== null) {
                                                        if (_errs14) {
                                                            vErrors.length = _errs14;
                                                        }
                                                        else {
                                                            vErrors = null;
                                                        }
                                                    }
                                                }
                                                var valid1 = _errs13 === errors;
                                                if (!valid1) {
                                                    break;
                                                }
                                            }
                                        }
                                        else {
                                            validate15.errors = [{ instancePath: instancePath + "/metadata", schemaPath: "#/properties/metadata/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                        }
                                    }
                                    var valid0 = _errs10 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.geometry !== undefined) {
                                        const _errs35 = errors;
                                        if (!(validate16(data.geometry, { instancePath: instancePath + "/geometry", parentData: data, parentDataProperty: "geometry", rootData }))) {
                                            vErrors = vErrors === null ? validate16.errors : vErrors.concat(validate16.errors);
                                            errors = vErrors.length;
                                        }
                                        var valid0 = _errs35 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate15.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate15.errors = vErrors; return errors === 0; }
export const projectSettings = validate21;
const schema25 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/project/v1.json", "title": "ProjectSettings", "type": "object", "properties": { "schemaName": { "description": "Must be `project`", "type": "string", "const": "projectSettings" }, "name": { "description": "name of the project", "type": "string" }, "projectDescription": { "description": "description of the project", "type": "string" }, "projectColor": { "description": "color associated with a project represented in 24 bit (#rrggbb)", "type": "string", "pattern": "^#[a-fA-F0-9]{6}$" }, "sendStats": { "description": "Flag to toggle project stats collection / reporting", "type": "boolean" }, "defaultPresets": { "type": "object", "properties": { "point": { "type": "array", "items": { "type": "string" } }, "area": { "type": "array", "items": { "type": "string" } }, "vertex": { "type": "array", "items": { "type": "string" } }, "line": { "type": "array", "items": { "type": "string" } }, "relation": { "type": "array", "items": { "type": "string" } } }, "required": ["point", "area", "vertex", "line", "relation"], "additionalProperties": false }, "configMetadata": { "type": "object", "properties": { "name": { "type": "string", "description": "Name of the configuration" }, "buildDate": { "type": "string", "format": "date-time", "description": "RFC3339-formatted datetime of when the configuration was built" }, "importDate": { "type": "string", "format": "date-time", "description": "RFC3339-formatted datetime of when the configuration was imported to the project" }, "fileVersion": { "type": "string", "description": "version of the configuration file format as comver (MAJOR.MINOR)" } }, "additionalProperties": false, "required": ["name", "buildDate", "importDate", "fileVersion"] } }, "required": ["schemaName", "sendStats"], "additionalProperties": false };
const pattern0 = new RegExp("^#[a-fA-F0-9]{6}$", "u");
function validate21(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/project/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.sendStats === undefined) && (missing0 = "sendStats"))) {
            validate21.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(((((((key0 === "schemaName") || (key0 === "name")) || (key0 === "projectDescription")) || (key0 === "projectColor")) || (key0 === "sendStats")) || (key0 === "defaultPresets")) || (key0 === "configMetadata"))) {
                    validate21.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate21.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("projectSettings" !== data0) {
                        validate21.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "projectSettings" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.name !== undefined) {
                        const _errs4 = errors;
                        if (typeof data.name !== "string") {
                            validate21.errors = [{ instancePath: instancePath + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.projectDescription !== undefined) {
                            const _errs6 = errors;
                            if (typeof data.projectDescription !== "string") {
                                validate21.errors = [{ instancePath: instancePath + "/projectDescription", schemaPath: "#/properties/projectDescription/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.projectColor !== undefined) {
                                let data3 = data.projectColor;
                                const _errs8 = errors;
                                if (errors === _errs8) {
                                    if (typeof data3 === "string") {
                                        if (!pattern0.test(data3)) {
                                            validate21.errors = [{ instancePath: instancePath + "/projectColor", schemaPath: "#/properties/projectColor/pattern", keyword: "pattern", params: { pattern: "^#[a-fA-F0-9]{6}$" }, message: "must match pattern \"" + "^#[a-fA-F0-9]{6}$" + "\"" }];
                                            return false;
                                        }
                                    }
                                    else {
                                        validate21.errors = [{ instancePath: instancePath + "/projectColor", schemaPath: "#/properties/projectColor/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.sendStats !== undefined) {
                                    const _errs10 = errors;
                                    if (typeof data.sendStats !== "boolean") {
                                        validate21.errors = [{ instancePath: instancePath + "/sendStats", schemaPath: "#/properties/sendStats/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                        return false;
                                    }
                                    var valid0 = _errs10 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.defaultPresets !== undefined) {
                                        let data5 = data.defaultPresets;
                                        const _errs12 = errors;
                                        if (errors === _errs12) {
                                            if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
                                                let missing1;
                                                if ((((((data5.point === undefined) && (missing1 = "point")) || ((data5.area === undefined) && (missing1 = "area"))) || ((data5.vertex === undefined) && (missing1 = "vertex"))) || ((data5.line === undefined) && (missing1 = "line"))) || ((data5.relation === undefined) && (missing1 = "relation"))) {
                                                    validate21.errors = [{ instancePath: instancePath + "/defaultPresets", schemaPath: "#/properties/defaultPresets/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                                    return false;
                                                }
                                                else {
                                                    const _errs14 = errors;
                                                    for (const key1 in data5) {
                                                        if (!(((((key1 === "point") || (key1 === "area")) || (key1 === "vertex")) || (key1 === "line")) || (key1 === "relation"))) {
                                                            validate21.errors = [{ instancePath: instancePath + "/defaultPresets", schemaPath: "#/properties/defaultPresets/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" }];
                                                            return false;
                                                            break;
                                                        }
                                                    }
                                                    if (_errs14 === errors) {
                                                        if (data5.point !== undefined) {
                                                            let data6 = data5.point;
                                                            const _errs15 = errors;
                                                            if (errors === _errs15) {
                                                                if (Array.isArray(data6)) {
                                                                    var valid2 = true;
                                                                    const len0 = data6.length;
                                                                    for (let i0 = 0; i0 < len0; i0++) {
                                                                        const _errs17 = errors;
                                                                        if (typeof data6[i0] !== "string") {
                                                                            validate21.errors = [{ instancePath: instancePath + "/defaultPresets/point/" + i0, schemaPath: "#/properties/defaultPresets/properties/point/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                            return false;
                                                                        }
                                                                        var valid2 = _errs17 === errors;
                                                                        if (!valid2) {
                                                                            break;
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    validate21.errors = [{ instancePath: instancePath + "/defaultPresets/point", schemaPath: "#/properties/defaultPresets/properties/point/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                    return false;
                                                                }
                                                            }
                                                            var valid1 = _errs15 === errors;
                                                        }
                                                        else {
                                                            var valid1 = true;
                                                        }
                                                        if (valid1) {
                                                            if (data5.area !== undefined) {
                                                                let data8 = data5.area;
                                                                const _errs19 = errors;
                                                                if (errors === _errs19) {
                                                                    if (Array.isArray(data8)) {
                                                                        var valid3 = true;
                                                                        const len1 = data8.length;
                                                                        for (let i1 = 0; i1 < len1; i1++) {
                                                                            const _errs21 = errors;
                                                                            if (typeof data8[i1] !== "string") {
                                                                                validate21.errors = [{ instancePath: instancePath + "/defaultPresets/area/" + i1, schemaPath: "#/properties/defaultPresets/properties/area/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                            }
                                                                            var valid3 = _errs21 === errors;
                                                                            if (!valid3) {
                                                                                break;
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        validate21.errors = [{ instancePath: instancePath + "/defaultPresets/area", schemaPath: "#/properties/defaultPresets/properties/area/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                var valid1 = _errs19 === errors;
                                                            }
                                                            else {
                                                                var valid1 = true;
                                                            }
                                                            if (valid1) {
                                                                if (data5.vertex !== undefined) {
                                                                    let data10 = data5.vertex;
                                                                    const _errs23 = errors;
                                                                    if (errors === _errs23) {
                                                                        if (Array.isArray(data10)) {
                                                                            var valid4 = true;
                                                                            const len2 = data10.length;
                                                                            for (let i2 = 0; i2 < len2; i2++) {
                                                                                const _errs25 = errors;
                                                                                if (typeof data10[i2] !== "string") {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/defaultPresets/vertex/" + i2, schemaPath: "#/properties/defaultPresets/properties/vertex/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                    return false;
                                                                                }
                                                                                var valid4 = _errs25 === errors;
                                                                                if (!valid4) {
                                                                                    break;
                                                                                }
                                                                            }
                                                                        }
                                                                        else {
                                                                            validate21.errors = [{ instancePath: instancePath + "/defaultPresets/vertex", schemaPath: "#/properties/defaultPresets/properties/vertex/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                            return false;
                                                                        }
                                                                    }
                                                                    var valid1 = _errs23 === errors;
                                                                }
                                                                else {
                                                                    var valid1 = true;
                                                                }
                                                                if (valid1) {
                                                                    if (data5.line !== undefined) {
                                                                        let data12 = data5.line;
                                                                        const _errs27 = errors;
                                                                        if (errors === _errs27) {
                                                                            if (Array.isArray(data12)) {
                                                                                var valid5 = true;
                                                                                const len3 = data12.length;
                                                                                for (let i3 = 0; i3 < len3; i3++) {
                                                                                    const _errs29 = errors;
                                                                                    if (typeof data12[i3] !== "string") {
                                                                                        validate21.errors = [{ instancePath: instancePath + "/defaultPresets/line/" + i3, schemaPath: "#/properties/defaultPresets/properties/line/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                        return false;
                                                                                    }
                                                                                    var valid5 = _errs29 === errors;
                                                                                    if (!valid5) {
                                                                                        break;
                                                                                    }
                                                                                }
                                                                            }
                                                                            else {
                                                                                validate21.errors = [{ instancePath: instancePath + "/defaultPresets/line", schemaPath: "#/properties/defaultPresets/properties/line/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                                return false;
                                                                            }
                                                                        }
                                                                        var valid1 = _errs27 === errors;
                                                                    }
                                                                    else {
                                                                        var valid1 = true;
                                                                    }
                                                                    if (valid1) {
                                                                        if (data5.relation !== undefined) {
                                                                            let data14 = data5.relation;
                                                                            const _errs31 = errors;
                                                                            if (errors === _errs31) {
                                                                                if (Array.isArray(data14)) {
                                                                                    var valid6 = true;
                                                                                    const len4 = data14.length;
                                                                                    for (let i4 = 0; i4 < len4; i4++) {
                                                                                        const _errs33 = errors;
                                                                                        if (typeof data14[i4] !== "string") {
                                                                                            validate21.errors = [{ instancePath: instancePath + "/defaultPresets/relation/" + i4, schemaPath: "#/properties/defaultPresets/properties/relation/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                            return false;
                                                                                        }
                                                                                        var valid6 = _errs33 === errors;
                                                                                        if (!valid6) {
                                                                                            break;
                                                                                        }
                                                                                    }
                                                                                }
                                                                                else {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/defaultPresets/relation", schemaPath: "#/properties/defaultPresets/properties/relation/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                                                    return false;
                                                                                }
                                                                            }
                                                                            var valid1 = _errs31 === errors;
                                                                        }
                                                                        else {
                                                                            var valid1 = true;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                validate21.errors = [{ instancePath: instancePath + "/defaultPresets", schemaPath: "#/properties/defaultPresets/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                            }
                                        }
                                        var valid0 = _errs12 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                    if (valid0) {
                                        if (data.configMetadata !== undefined) {
                                            let data16 = data.configMetadata;
                                            const _errs35 = errors;
                                            if (errors === _errs35) {
                                                if (data16 && typeof data16 == "object" && !Array.isArray(data16)) {
                                                    let missing2;
                                                    if (((((data16.name === undefined) && (missing2 = "name")) || ((data16.buildDate === undefined) && (missing2 = "buildDate"))) || ((data16.importDate === undefined) && (missing2 = "importDate"))) || ((data16.fileVersion === undefined) && (missing2 = "fileVersion"))) {
                                                        validate21.errors = [{ instancePath: instancePath + "/configMetadata", schemaPath: "#/properties/configMetadata/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                                        return false;
                                                    }
                                                    else {
                                                        const _errs37 = errors;
                                                        for (const key2 in data16) {
                                                            if (!((((key2 === "name") || (key2 === "buildDate")) || (key2 === "importDate")) || (key2 === "fileVersion"))) {
                                                                validate21.errors = [{ instancePath: instancePath + "/configMetadata", schemaPath: "#/properties/configMetadata/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                                                return false;
                                                                break;
                                                            }
                                                        }
                                                        if (_errs37 === errors) {
                                                            if (data16.name !== undefined) {
                                                                const _errs38 = errors;
                                                                if (typeof data16.name !== "string") {
                                                                    validate21.errors = [{ instancePath: instancePath + "/configMetadata/name", schemaPath: "#/properties/configMetadata/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                }
                                                                var valid7 = _errs38 === errors;
                                                            }
                                                            else {
                                                                var valid7 = true;
                                                            }
                                                            if (valid7) {
                                                                if (data16.buildDate !== undefined) {
                                                                    const _errs40 = errors;
                                                                    if (errors === _errs40) {
                                                                        if (errors === _errs40) {
                                                                            if (!(typeof data16.buildDate === "string")) {
                                                                                validate21.errors = [{ instancePath: instancePath + "/configMetadata/buildDate", schemaPath: "#/properties/configMetadata/properties/buildDate/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                            }
                                                                        }
                                                                    }
                                                                    var valid7 = _errs40 === errors;
                                                                }
                                                                else {
                                                                    var valid7 = true;
                                                                }
                                                                if (valid7) {
                                                                    if (data16.importDate !== undefined) {
                                                                        const _errs42 = errors;
                                                                        if (errors === _errs42) {
                                                                            if (errors === _errs42) {
                                                                                if (!(typeof data16.importDate === "string")) {
                                                                                    validate21.errors = [{ instancePath: instancePath + "/configMetadata/importDate", schemaPath: "#/properties/configMetadata/properties/importDate/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                    return false;
                                                                                }
                                                                            }
                                                                        }
                                                                        var valid7 = _errs42 === errors;
                                                                    }
                                                                    else {
                                                                        var valid7 = true;
                                                                    }
                                                                    if (valid7) {
                                                                        if (data16.fileVersion !== undefined) {
                                                                            const _errs44 = errors;
                                                                            if (typeof data16.fileVersion !== "string") {
                                                                                validate21.errors = [{ instancePath: instancePath + "/configMetadata/fileVersion", schemaPath: "#/properties/configMetadata/properties/fileVersion/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                            }
                                                                            var valid7 = _errs44 === errors;
                                                                        }
                                                                        else {
                                                                            var valid7 = true;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                                else {
                                                    validate21.errors = [{ instancePath: instancePath + "/configMetadata", schemaPath: "#/properties/configMetadata/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                    return false;
                                                }
                                            }
                                            var valid0 = _errs35 === errors;
                                        }
                                        else {
                                            var valid0 = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate21.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate21.errors = vErrors; return errors === 0; }
export const preset = validate22;
const schema26 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/preset/v1.json", "title": "Preset", "description": "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.", "definitions": { "tags": { "type": "object", "properties": {}, "additionalProperties": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }, { "type": "array", "items": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }] } }] } } }, "type": "object", "properties": { "schemaName": { "description": "Must be `preset`", "type": "string", "const": "preset" }, "name": { "description": "Name for the feature in default language.", "type": "string" }, "geometry": { "description": "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`", "type": "array", "uniqueItems": true, "items": { "type": "string", "enum": ["point", "vertex", "line", "area", "relation"] } }, "tags": { "description": "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.", "$ref": "#/definitions/tags" }, "addTags": { "description": "Tags that are added when changing to the preset (default is the same value as 'tags')", "$ref": "#/definitions/tags" }, "removeTags": { "description": "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')", "$ref": "#/definitions/tags" }, "fieldRefs": { "type": "array", "description": "References to any fields that this preset is related to.", "items": { "type": "object", "properties": { "docId": { "description": "hex-encoded id of the element that this observation references", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 } }, "required": ["docId", "versionId"] } }, "iconRef": { "type": "object", "description": "References to the icon that this preset is related to.", "properties": { "docId": { "description": "hex-encoded id of the element that this observation references", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 } }, "required": ["docId", "versionId"] }, "terms": { "description": "Synonyms or related terms (used for search)", "type": "array", "items": { "type": "string" } }, "color": { "description": "string representation of a color in 24 bit (#rrggbb)", "type": "string", "pattern": "^#[a-fA-F0-9]{6}$" } }, "required": ["name", "geometry", "tags", "addTags", "removeTags", "fieldRefs", "schemaName", "terms"], "additionalProperties": false };
const schema27 = { "type": "object", "properties": {}, "additionalProperties": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }, { "type": "array", "items": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }] } }] } };
const func19 = Object.prototype.hasOwnProperty;
function validate22(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/preset/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((((((data.name === undefined) && (missing0 = "name")) || ((data.geometry === undefined) && (missing0 = "geometry"))) || ((data.tags === undefined) && (missing0 = "tags"))) || ((data.addTags === undefined) && (missing0 = "addTags"))) || ((data.removeTags === undefined) && (missing0 = "removeTags"))) || ((data.fieldRefs === undefined) && (missing0 = "fieldRefs"))) || ((data.schemaName === undefined) && (missing0 = "schemaName"))) || ((data.terms === undefined) && (missing0 = "terms"))) {
            validate22.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(func19.call(schema26.properties, key0))) {
                    validate22.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate22.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("preset" !== data0) {
                        validate22.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "preset" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.name !== undefined) {
                        const _errs4 = errors;
                        if (typeof data.name !== "string") {
                            validate22.errors = [{ instancePath: instancePath + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.geometry !== undefined) {
                            let data2 = data.geometry;
                            const _errs6 = errors;
                            if (errors === _errs6) {
                                if (Array.isArray(data2)) {
                                    var valid1 = true;
                                    const len0 = data2.length;
                                    for (let i0 = 0; i0 < len0; i0++) {
                                        let data3 = data2[i0];
                                        const _errs8 = errors;
                                        if (typeof data3 !== "string") {
                                            validate22.errors = [{ instancePath: instancePath + "/geometry/" + i0, schemaPath: "#/properties/geometry/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                        }
                                        if (!(((((data3 === "point") || (data3 === "vertex")) || (data3 === "line")) || (data3 === "area")) || (data3 === "relation"))) {
                                            validate22.errors = [{ instancePath: instancePath + "/geometry/" + i0, schemaPath: "#/properties/geometry/items/enum", keyword: "enum", params: { allowedValues: schema26.properties.geometry.items.enum }, message: "must be equal to one of the allowed values" }];
                                            return false;
                                        }
                                        var valid1 = _errs8 === errors;
                                        if (!valid1) {
                                            break;
                                        }
                                    }
                                    if (valid1) {
                                        let i1 = data2.length;
                                        let j0;
                                        if (i1 > 1) {
                                            const indices0 = {};
                                            for (; i1--;) {
                                                let item0 = data2[i1];
                                                if (typeof item0 !== "string") {
                                                    continue;
                                                }
                                                if (typeof indices0[item0] == "number") {
                                                    j0 = indices0[item0];
                                                    validate22.errors = [{ instancePath: instancePath + "/geometry", schemaPath: "#/properties/geometry/uniqueItems", keyword: "uniqueItems", params: { i: i1, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i1 + " are identical)" }];
                                                    return false;
                                                    break;
                                                }
                                                indices0[item0] = i1;
                                            }
                                        }
                                    }
                                }
                                else {
                                    validate22.errors = [{ instancePath: instancePath + "/geometry", schemaPath: "#/properties/geometry/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                    return false;
                                }
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.tags !== undefined) {
                                let data4 = data.tags;
                                const _errs10 = errors;
                                const _errs11 = errors;
                                if (errors === _errs11) {
                                    if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                                        for (const key1 in data4) {
                                            let data5 = data4[key1];
                                            const _errs14 = errors;
                                            const _errs15 = errors;
                                            let valid5 = false;
                                            const _errs16 = errors;
                                            if (typeof data5 !== "boolean") {
                                                const err0 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                if (vErrors === null) {
                                                    vErrors = [err0];
                                                }
                                                else {
                                                    vErrors.push(err0);
                                                }
                                                errors++;
                                            }
                                            var _valid0 = _errs16 === errors;
                                            valid5 = valid5 || _valid0;
                                            if (!valid5) {
                                                const _errs18 = errors;
                                                if (!((typeof data5 == "number") && (isFinite(data5)))) {
                                                    const err1 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                    if (vErrors === null) {
                                                        vErrors = [err1];
                                                    }
                                                    else {
                                                        vErrors.push(err1);
                                                    }
                                                    errors++;
                                                }
                                                var _valid0 = _errs18 === errors;
                                                valid5 = valid5 || _valid0;
                                                if (!valid5) {
                                                    const _errs20 = errors;
                                                    if (typeof data5 !== "string") {
                                                        const err2 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                        if (vErrors === null) {
                                                            vErrors = [err2];
                                                        }
                                                        else {
                                                            vErrors.push(err2);
                                                        }
                                                        errors++;
                                                    }
                                                    var _valid0 = _errs20 === errors;
                                                    valid5 = valid5 || _valid0;
                                                    if (!valid5) {
                                                        const _errs22 = errors;
                                                        if (data5 !== null) {
                                                            const err3 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                            if (vErrors === null) {
                                                                vErrors = [err3];
                                                            }
                                                            else {
                                                                vErrors.push(err3);
                                                            }
                                                            errors++;
                                                        }
                                                        var _valid0 = _errs22 === errors;
                                                        valid5 = valid5 || _valid0;
                                                        if (!valid5) {
                                                            const _errs24 = errors;
                                                            if (errors === _errs24) {
                                                                if (Array.isArray(data5)) {
                                                                    var valid6 = true;
                                                                    const len1 = data5.length;
                                                                    for (let i2 = 0; i2 < len1; i2++) {
                                                                        let data6 = data5[i2];
                                                                        const _errs26 = errors;
                                                                        const _errs27 = errors;
                                                                        let valid7 = false;
                                                                        const _errs28 = errors;
                                                                        if (typeof data6 !== "boolean") {
                                                                            const err4 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err4];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err4);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        var _valid1 = _errs28 === errors;
                                                                        valid7 = valid7 || _valid1;
                                                                        if (!valid7) {
                                                                            const _errs30 = errors;
                                                                            if (!((typeof data6 == "number") && (isFinite(data6)))) {
                                                                                const err5 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err5];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err5);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var _valid1 = _errs30 === errors;
                                                                            valid7 = valid7 || _valid1;
                                                                            if (!valid7) {
                                                                                const _errs32 = errors;
                                                                                if (typeof data6 !== "string") {
                                                                                    const err6 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err6];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err6);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid1 = _errs32 === errors;
                                                                                valid7 = valid7 || _valid1;
                                                                                if (!valid7) {
                                                                                    const _errs34 = errors;
                                                                                    if (data6 !== null) {
                                                                                        const err7 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err7];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err7);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid1 = _errs34 === errors;
                                                                                    valid7 = valid7 || _valid1;
                                                                                }
                                                                            }
                                                                        }
                                                                        if (!valid7) {
                                                                            const err8 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i2, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err8];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err8);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        else {
                                                                            errors = _errs27;
                                                                            if (vErrors !== null) {
                                                                                if (_errs27) {
                                                                                    vErrors.length = _errs27;
                                                                                }
                                                                                else {
                                                                                    vErrors = null;
                                                                                }
                                                                            }
                                                                        }
                                                                        var valid6 = _errs26 === errors;
                                                                        if (!valid6) {
                                                                            break;
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    const err9 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err9];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err9);
                                                                    }
                                                                    errors++;
                                                                }
                                                            }
                                                            var _valid0 = _errs24 === errors;
                                                            valid5 = valid5 || _valid0;
                                                        }
                                                    }
                                                }
                                            }
                                            if (!valid5) {
                                                const err10 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                if (vErrors === null) {
                                                    vErrors = [err10];
                                                }
                                                else {
                                                    vErrors.push(err10);
                                                }
                                                errors++;
                                                validate22.errors = vErrors;
                                                return false;
                                            }
                                            else {
                                                errors = _errs15;
                                                if (vErrors !== null) {
                                                    if (_errs15) {
                                                        vErrors.length = _errs15;
                                                    }
                                                    else {
                                                        vErrors = null;
                                                    }
                                                }
                                            }
                                            var valid4 = _errs14 === errors;
                                            if (!valid4) {
                                                break;
                                            }
                                        }
                                    }
                                    else {
                                        validate22.errors = [{ instancePath: instancePath + "/tags", schemaPath: "#/definitions/tags/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs10 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.addTags !== undefined) {
                                    let data7 = data.addTags;
                                    const _errs36 = errors;
                                    const _errs37 = errors;
                                    if (errors === _errs37) {
                                        if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
                                            for (const key2 in data7) {
                                                let data8 = data7[key2];
                                                const _errs40 = errors;
                                                const _errs41 = errors;
                                                let valid10 = false;
                                                const _errs42 = errors;
                                                if (typeof data8 !== "boolean") {
                                                    const err11 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                    if (vErrors === null) {
                                                        vErrors = [err11];
                                                    }
                                                    else {
                                                        vErrors.push(err11);
                                                    }
                                                    errors++;
                                                }
                                                var _valid2 = _errs42 === errors;
                                                valid10 = valid10 || _valid2;
                                                if (!valid10) {
                                                    const _errs44 = errors;
                                                    if (!((typeof data8 == "number") && (isFinite(data8)))) {
                                                        const err12 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                        if (vErrors === null) {
                                                            vErrors = [err12];
                                                        }
                                                        else {
                                                            vErrors.push(err12);
                                                        }
                                                        errors++;
                                                    }
                                                    var _valid2 = _errs44 === errors;
                                                    valid10 = valid10 || _valid2;
                                                    if (!valid10) {
                                                        const _errs46 = errors;
                                                        if (typeof data8 !== "string") {
                                                            const err13 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                            if (vErrors === null) {
                                                                vErrors = [err13];
                                                            }
                                                            else {
                                                                vErrors.push(err13);
                                                            }
                                                            errors++;
                                                        }
                                                        var _valid2 = _errs46 === errors;
                                                        valid10 = valid10 || _valid2;
                                                        if (!valid10) {
                                                            const _errs48 = errors;
                                                            if (data8 !== null) {
                                                                const err14 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err14];
                                                                }
                                                                else {
                                                                    vErrors.push(err14);
                                                                }
                                                                errors++;
                                                            }
                                                            var _valid2 = _errs48 === errors;
                                                            valid10 = valid10 || _valid2;
                                                            if (!valid10) {
                                                                const _errs50 = errors;
                                                                if (errors === _errs50) {
                                                                    if (Array.isArray(data8)) {
                                                                        var valid11 = true;
                                                                        const len2 = data8.length;
                                                                        for (let i3 = 0; i3 < len2; i3++) {
                                                                            let data9 = data8[i3];
                                                                            const _errs52 = errors;
                                                                            const _errs53 = errors;
                                                                            let valid12 = false;
                                                                            const _errs54 = errors;
                                                                            if (typeof data9 !== "boolean") {
                                                                                const err15 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i3, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err15];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err15);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var _valid3 = _errs54 === errors;
                                                                            valid12 = valid12 || _valid3;
                                                                            if (!valid12) {
                                                                                const _errs56 = errors;
                                                                                if (!((typeof data9 == "number") && (isFinite(data9)))) {
                                                                                    const err16 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i3, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err16];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err16);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid3 = _errs56 === errors;
                                                                                valid12 = valid12 || _valid3;
                                                                                if (!valid12) {
                                                                                    const _errs58 = errors;
                                                                                    if (typeof data9 !== "string") {
                                                                                        const err17 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i3, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err17];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err17);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid3 = _errs58 === errors;
                                                                                    valid12 = valid12 || _valid3;
                                                                                    if (!valid12) {
                                                                                        const _errs60 = errors;
                                                                                        if (data9 !== null) {
                                                                                            const err18 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i3, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err18];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err18);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var _valid3 = _errs60 === errors;
                                                                                        valid12 = valid12 || _valid3;
                                                                                    }
                                                                                }
                                                                            }
                                                                            if (!valid12) {
                                                                                const err19 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i3, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err19];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err19);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            else {
                                                                                errors = _errs53;
                                                                                if (vErrors !== null) {
                                                                                    if (_errs53) {
                                                                                        vErrors.length = _errs53;
                                                                                    }
                                                                                    else {
                                                                                        vErrors = null;
                                                                                    }
                                                                                }
                                                                            }
                                                                            var valid11 = _errs52 === errors;
                                                                            if (!valid11) {
                                                                                break;
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        const err20 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err20];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err20);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                }
                                                                var _valid2 = _errs50 === errors;
                                                                valid10 = valid10 || _valid2;
                                                            }
                                                        }
                                                    }
                                                }
                                                if (!valid10) {
                                                    const err21 = { instancePath: instancePath + "/addTags/" + key2.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                    if (vErrors === null) {
                                                        vErrors = [err21];
                                                    }
                                                    else {
                                                        vErrors.push(err21);
                                                    }
                                                    errors++;
                                                    validate22.errors = vErrors;
                                                    return false;
                                                }
                                                else {
                                                    errors = _errs41;
                                                    if (vErrors !== null) {
                                                        if (_errs41) {
                                                            vErrors.length = _errs41;
                                                        }
                                                        else {
                                                            vErrors = null;
                                                        }
                                                    }
                                                }
                                                var valid9 = _errs40 === errors;
                                                if (!valid9) {
                                                    break;
                                                }
                                            }
                                        }
                                        else {
                                            validate22.errors = [{ instancePath: instancePath + "/addTags", schemaPath: "#/definitions/tags/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                        }
                                    }
                                    var valid0 = _errs36 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.removeTags !== undefined) {
                                        let data10 = data.removeTags;
                                        const _errs62 = errors;
                                        const _errs63 = errors;
                                        if (errors === _errs63) {
                                            if (data10 && typeof data10 == "object" && !Array.isArray(data10)) {
                                                for (const key3 in data10) {
                                                    let data11 = data10[key3];
                                                    const _errs66 = errors;
                                                    const _errs67 = errors;
                                                    let valid15 = false;
                                                    const _errs68 = errors;
                                                    if (typeof data11 !== "boolean") {
                                                        const err22 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                        if (vErrors === null) {
                                                            vErrors = [err22];
                                                        }
                                                        else {
                                                            vErrors.push(err22);
                                                        }
                                                        errors++;
                                                    }
                                                    var _valid4 = _errs68 === errors;
                                                    valid15 = valid15 || _valid4;
                                                    if (!valid15) {
                                                        const _errs70 = errors;
                                                        if (!((typeof data11 == "number") && (isFinite(data11)))) {
                                                            const err23 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                            if (vErrors === null) {
                                                                vErrors = [err23];
                                                            }
                                                            else {
                                                                vErrors.push(err23);
                                                            }
                                                            errors++;
                                                        }
                                                        var _valid4 = _errs70 === errors;
                                                        valid15 = valid15 || _valid4;
                                                        if (!valid15) {
                                                            const _errs72 = errors;
                                                            if (typeof data11 !== "string") {
                                                                const err24 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err24];
                                                                }
                                                                else {
                                                                    vErrors.push(err24);
                                                                }
                                                                errors++;
                                                            }
                                                            var _valid4 = _errs72 === errors;
                                                            valid15 = valid15 || _valid4;
                                                            if (!valid15) {
                                                                const _errs74 = errors;
                                                                if (data11 !== null) {
                                                                    const err25 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err25];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err25);
                                                                    }
                                                                    errors++;
                                                                }
                                                                var _valid4 = _errs74 === errors;
                                                                valid15 = valid15 || _valid4;
                                                                if (!valid15) {
                                                                    const _errs76 = errors;
                                                                    if (errors === _errs76) {
                                                                        if (Array.isArray(data11)) {
                                                                            var valid16 = true;
                                                                            const len3 = data11.length;
                                                                            for (let i4 = 0; i4 < len3; i4++) {
                                                                                let data12 = data11[i4];
                                                                                const _errs78 = errors;
                                                                                const _errs79 = errors;
                                                                                let valid17 = false;
                                                                                const _errs80 = errors;
                                                                                if (typeof data12 !== "boolean") {
                                                                                    const err26 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i4, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err26];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err26);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid5 = _errs80 === errors;
                                                                                valid17 = valid17 || _valid5;
                                                                                if (!valid17) {
                                                                                    const _errs82 = errors;
                                                                                    if (!((typeof data12 == "number") && (isFinite(data12)))) {
                                                                                        const err27 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i4, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err27];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err27);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid5 = _errs82 === errors;
                                                                                    valid17 = valid17 || _valid5;
                                                                                    if (!valid17) {
                                                                                        const _errs84 = errors;
                                                                                        if (typeof data12 !== "string") {
                                                                                            const err28 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i4, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err28];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err28);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var _valid5 = _errs84 === errors;
                                                                                        valid17 = valid17 || _valid5;
                                                                                        if (!valid17) {
                                                                                            const _errs86 = errors;
                                                                                            if (data12 !== null) {
                                                                                                const err29 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i4, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                                if (vErrors === null) {
                                                                                                    vErrors = [err29];
                                                                                                }
                                                                                                else {
                                                                                                    vErrors.push(err29);
                                                                                                }
                                                                                                errors++;
                                                                                            }
                                                                                            var _valid5 = _errs86 === errors;
                                                                                            valid17 = valid17 || _valid5;
                                                                                        }
                                                                                    }
                                                                                }
                                                                                if (!valid17) {
                                                                                    const err30 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i4, schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/items/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err30];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err30);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                else {
                                                                                    errors = _errs79;
                                                                                    if (vErrors !== null) {
                                                                                        if (_errs79) {
                                                                                            vErrors.length = _errs79;
                                                                                        }
                                                                                        else {
                                                                                            vErrors = null;
                                                                                        }
                                                                                    }
                                                                                }
                                                                                var valid16 = _errs78 === errors;
                                                                                if (!valid16) {
                                                                                    break;
                                                                                }
                                                                            }
                                                                        }
                                                                        else {
                                                                            const err31 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err31];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err31);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                    }
                                                                    var _valid4 = _errs76 === errors;
                                                                    valid15 = valid15 || _valid4;
                                                                }
                                                            }
                                                        }
                                                    }
                                                    if (!valid15) {
                                                        const err32 = { instancePath: instancePath + "/removeTags/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/definitions/tags/additionalProperties/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                        if (vErrors === null) {
                                                            vErrors = [err32];
                                                        }
                                                        else {
                                                            vErrors.push(err32);
                                                        }
                                                        errors++;
                                                        validate22.errors = vErrors;
                                                        return false;
                                                    }
                                                    else {
                                                        errors = _errs67;
                                                        if (vErrors !== null) {
                                                            if (_errs67) {
                                                                vErrors.length = _errs67;
                                                            }
                                                            else {
                                                                vErrors = null;
                                                            }
                                                        }
                                                    }
                                                    var valid14 = _errs66 === errors;
                                                    if (!valid14) {
                                                        break;
                                                    }
                                                }
                                            }
                                            else {
                                                validate22.errors = [{ instancePath: instancePath + "/removeTags", schemaPath: "#/definitions/tags/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                            }
                                        }
                                        var valid0 = _errs62 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                    if (valid0) {
                                        if (data.fieldRefs !== undefined) {
                                            let data13 = data.fieldRefs;
                                            const _errs88 = errors;
                                            if (errors === _errs88) {
                                                if (Array.isArray(data13)) {
                                                    var valid18 = true;
                                                    const len4 = data13.length;
                                                    for (let i5 = 0; i5 < len4; i5++) {
                                                        let data14 = data13[i5];
                                                        const _errs90 = errors;
                                                        if (errors === _errs90) {
                                                            if (data14 && typeof data14 == "object" && !Array.isArray(data14)) {
                                                                let missing1;
                                                                if (((data14.docId === undefined) && (missing1 = "docId")) || ((data14.versionId === undefined) && (missing1 = "versionId"))) {
                                                                    validate22.errors = [{ instancePath: instancePath + "/fieldRefs/" + i5, schemaPath: "#/properties/fieldRefs/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                                                    return false;
                                                                }
                                                                else {
                                                                    if (data14.docId !== undefined) {
                                                                        let data15 = data14.docId;
                                                                        const _errs92 = errors;
                                                                        if (errors === _errs92) {
                                                                            if (typeof data15 === "string") {
                                                                                if (func2(data15) < 1) {
                                                                                    validate22.errors = [{ instancePath: instancePath + "/fieldRefs/" + i5 + "/docId", schemaPath: "#/properties/fieldRefs/items/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                    return false;
                                                                                }
                                                                            }
                                                                            else {
                                                                                validate22.errors = [{ instancePath: instancePath + "/fieldRefs/" + i5 + "/docId", schemaPath: "#/properties/fieldRefs/items/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                            }
                                                                        }
                                                                        var valid19 = _errs92 === errors;
                                                                    }
                                                                    else {
                                                                        var valid19 = true;
                                                                    }
                                                                    if (valid19) {
                                                                        if (data14.versionId !== undefined) {
                                                                            let data16 = data14.versionId;
                                                                            const _errs94 = errors;
                                                                            if (errors === _errs94) {
                                                                                if (typeof data16 === "string") {
                                                                                    if (func2(data16) < 1) {
                                                                                        validate22.errors = [{ instancePath: instancePath + "/fieldRefs/" + i5 + "/versionId", schemaPath: "#/properties/fieldRefs/items/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                        return false;
                                                                                    }
                                                                                }
                                                                                else {
                                                                                    validate22.errors = [{ instancePath: instancePath + "/fieldRefs/" + i5 + "/versionId", schemaPath: "#/properties/fieldRefs/items/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                    return false;
                                                                                }
                                                                            }
                                                                            var valid19 = _errs94 === errors;
                                                                        }
                                                                        else {
                                                                            var valid19 = true;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                            else {
                                                                validate22.errors = [{ instancePath: instancePath + "/fieldRefs/" + i5, schemaPath: "#/properties/fieldRefs/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                return false;
                                                            }
                                                        }
                                                        var valid18 = _errs90 === errors;
                                                        if (!valid18) {
                                                            break;
                                                        }
                                                    }
                                                }
                                                else {
                                                    validate22.errors = [{ instancePath: instancePath + "/fieldRefs", schemaPath: "#/properties/fieldRefs/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                    return false;
                                                }
                                            }
                                            var valid0 = _errs88 === errors;
                                        }
                                        else {
                                            var valid0 = true;
                                        }
                                        if (valid0) {
                                            if (data.iconRef !== undefined) {
                                                let data17 = data.iconRef;
                                                const _errs96 = errors;
                                                if (errors === _errs96) {
                                                    if (data17 && typeof data17 == "object" && !Array.isArray(data17)) {
                                                        let missing2;
                                                        if (((data17.docId === undefined) && (missing2 = "docId")) || ((data17.versionId === undefined) && (missing2 = "versionId"))) {
                                                            validate22.errors = [{ instancePath: instancePath + "/iconRef", schemaPath: "#/properties/iconRef/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                                            return false;
                                                        }
                                                        else {
                                                            if (data17.docId !== undefined) {
                                                                let data18 = data17.docId;
                                                                const _errs98 = errors;
                                                                if (errors === _errs98) {
                                                                    if (typeof data18 === "string") {
                                                                        if (func2(data18) < 1) {
                                                                            validate22.errors = [{ instancePath: instancePath + "/iconRef/docId", schemaPath: "#/properties/iconRef/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                            return false;
                                                                        }
                                                                    }
                                                                    else {
                                                                        validate22.errors = [{ instancePath: instancePath + "/iconRef/docId", schemaPath: "#/properties/iconRef/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                var valid20 = _errs98 === errors;
                                                            }
                                                            else {
                                                                var valid20 = true;
                                                            }
                                                            if (valid20) {
                                                                if (data17.versionId !== undefined) {
                                                                    let data19 = data17.versionId;
                                                                    const _errs100 = errors;
                                                                    if (errors === _errs100) {
                                                                        if (typeof data19 === "string") {
                                                                            if (func2(data19) < 1) {
                                                                                validate22.errors = [{ instancePath: instancePath + "/iconRef/versionId", schemaPath: "#/properties/iconRef/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                return false;
                                                                            }
                                                                        }
                                                                        else {
                                                                            validate22.errors = [{ instancePath: instancePath + "/iconRef/versionId", schemaPath: "#/properties/iconRef/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                            return false;
                                                                        }
                                                                    }
                                                                    var valid20 = _errs100 === errors;
                                                                }
                                                                else {
                                                                    var valid20 = true;
                                                                }
                                                            }
                                                        }
                                                    }
                                                    else {
                                                        validate22.errors = [{ instancePath: instancePath + "/iconRef", schemaPath: "#/properties/iconRef/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                        return false;
                                                    }
                                                }
                                                var valid0 = _errs96 === errors;
                                            }
                                            else {
                                                var valid0 = true;
                                            }
                                            if (valid0) {
                                                if (data.terms !== undefined) {
                                                    let data20 = data.terms;
                                                    const _errs102 = errors;
                                                    if (errors === _errs102) {
                                                        if (Array.isArray(data20)) {
                                                            var valid21 = true;
                                                            const len5 = data20.length;
                                                            for (let i6 = 0; i6 < len5; i6++) {
                                                                const _errs104 = errors;
                                                                if (typeof data20[i6] !== "string") {
                                                                    validate22.errors = [{ instancePath: instancePath + "/terms/" + i6, schemaPath: "#/properties/terms/items/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                }
                                                                var valid21 = _errs104 === errors;
                                                                if (!valid21) {
                                                                    break;
                                                                }
                                                            }
                                                        }
                                                        else {
                                                            validate22.errors = [{ instancePath: instancePath + "/terms", schemaPath: "#/properties/terms/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                            return false;
                                                        }
                                                    }
                                                    var valid0 = _errs102 === errors;
                                                }
                                                else {
                                                    var valid0 = true;
                                                }
                                                if (valid0) {
                                                    if (data.color !== undefined) {
                                                        let data22 = data.color;
                                                        const _errs106 = errors;
                                                        if (errors === _errs106) {
                                                            if (typeof data22 === "string") {
                                                                if (!pattern0.test(data22)) {
                                                                    validate22.errors = [{ instancePath: instancePath + "/color", schemaPath: "#/properties/color/pattern", keyword: "pattern", params: { pattern: "^#[a-fA-F0-9]{6}$" }, message: "must match pattern \"" + "^#[a-fA-F0-9]{6}$" + "\"" }];
                                                                    return false;
                                                                }
                                                            }
                                                            else {
                                                                validate22.errors = [{ instancePath: instancePath + "/color", schemaPath: "#/properties/color/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                return false;
                                                            }
                                                        }
                                                        var valid0 = _errs106 === errors;
                                                    }
                                                    else {
                                                        var valid0 = true;
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate22.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate22.errors = vErrors; return errors === 0; }
export const observation = validate23;
const schema30 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/observation/v1.json", "title": "Observation", "description": "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'", "definitions": { "attachment": { "oneOf": [{ "type": "object", "properties": { "driveDiscoveryId": { "type": "string", "description": "core discovery id for the drive that the attachment belongs to", "minLength": 1 }, "name": { "type": "string", "description": "name of the attachment", "minLength": 1 }, "type": { "type": "string", "description": "string that describes the type of the attachment", "const": "photo" }, "hash": { "type": "string", "description": "SHA256 hash of the attachment", "minLength": 1 }, "photoExif": { "type": "object", "description": "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html", "properties": { "ApertureValue": { "type": "number" }, "ExposureTime": { "type": "number" }, "Flash": { "type": "number" }, "FNumber": { "type": "number" }, "FocalLength": { "type": "number" }, "ISOSpeedRatings": { "type": "number" }, "ImageLength": { "type": "number" }, "ImageWidth": { "type": "number" }, "Make": { "type": "string" }, "Model": { "type": "string" }, "Orientation": { "type": "number" }, "ShutterSpeedValue": { "type": "number" } } }, "createdAt": { "description": "RFC3339-formatted datetime of when the first version of the attachment was created", "type": "string", "format": "date-time" }, "position": { "$ref": "#/definitions/position" }, "external": { "description": "Indicates whether the associated media was created from a source outside of CoMapeo", "type": "boolean" } }, "required": ["driveDiscoveryId", "name", "type", "hash", "external"] }, { "type": "object", "properties": { "driveDiscoveryId": { "type": "string", "description": "core discovery id for the drive that the attachment belongs to", "minLength": 1 }, "name": { "type": "string", "description": "name of the attachment", "minLength": 1 }, "type": { "type": "string", "description": "string that describes the type of the attachment", "meta:enum": { "UNRECOGNIZED": "future attachment type" }, "enum": ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"] }, "hash": { "type": "string", "description": "SHA256 hash of the attachment", "minLength": 1 }, "createdAt": { "description": "RFC3339-formatted datetime of when the first version of the attachment was created", "type": "string", "format": "date-time" }, "position": { "$ref": "#/definitions/position" }, "external": { "description": "Indicates whether the associated media was created from a source outside of CoMapeo", "type": "boolean" } }, "required": ["driveDiscoveryId", "name", "type", "hash", "external"] }] }, "position": { "description": "Position details", "type": "object", "required": ["timestamp", "coords"], "properties": { "timestamp": { "description": "Timestamp of when the current position was obtained", "type": "string", "format": "date-time" }, "mocked": { "description": "`true` if the position was mocked", "type": "boolean", "default": false }, "coords": { "description": "Position details, should be self explanatory. Units in meters", "type": "object", "required": ["latitude", "longitude"], "properties": { "latitude": { "type": "number" }, "longitude": { "type": "number" }, "altitude": { "type": "number" }, "altitudeAccuracy": { "type": "number" }, "heading": { "type": "number" }, "speed": { "type": "number" }, "accuracy": { "type": "number" } } } } } }, "type": "object", "properties": { "schemaName": { "description": "Must be `observation`", "type": "string", "const": "observation" }, "lat": { "description": "latitude of the observation", "type": "number", "minimum": -90, "maximum": 90 }, "lon": { "description": "longitude of the observation", "type": "number", "minimum": -180, "maximum": 180 }, "attachments": { "type": "array", "description": "media or other data that are attached to this observation", "items": { "$ref": "#/definitions/attachment" } }, "tags": { "type": "object", "description": "User-defined key-value pairs relevant to this observation", "properties": {}, "additionalProperties": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }, { "type": "array", "items": { "anyOf": [{ "type": "boolean" }, { "type": "number" }, { "type": "string" }, { "type": "null" }] } }] } }, "metadata": { "description": "Additional metadata associated with the observation (e.g. location precision, altitude, heading)", "type": "object", "properties": { "manualLocation": { "description": "Whether location has been set manually", "type": "boolean", "default": false }, "position": { "$ref": "#/definitions/position" }, "lastSavedPosition": { "$ref": "#/definitions/position" }, "positionProvider": { "description": "Details of the location providers that were available on the device when the observation was recorded", "type": "object", "required": ["locationServicesEnabled"], "properties": { "gpsAvailable": { "description": "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)", "type": "boolean" }, "passiveAvailable": { "description": "Whether the device is configured to lookup location based on wifi and bluetooth networks", "type": "boolean" }, "locationServicesEnabled": { "description": "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)", "type": "boolean" }, "networkAvailable": { "description": "Whether the device can lookup location based on cell phone towers", "type": "boolean" } } } }, "additionalProperties": false }, "presetRef": { "type": "object", "description": "References to the preset that this observation is related to.", "properties": { "docId": { "description": "hex-encoded id of the element that this observation references", "type": "string", "minLength": 1 }, "versionId": { "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'", "type": "string", "minLength": 1 } }, "required": ["docId", "versionId"] } }, "required": ["schemaName", "tags", "attachments"], "additionalProperties": false };
const schema32 = { "description": "Position details", "type": "object", "required": ["timestamp", "coords"], "properties": { "timestamp": { "description": "Timestamp of when the current position was obtained", "type": "string", "format": "date-time" }, "mocked": { "description": "`true` if the position was mocked", "type": "boolean", "default": false }, "coords": { "description": "Position details, should be self explanatory. Units in meters", "type": "object", "required": ["latitude", "longitude"], "properties": { "latitude": { "type": "number" }, "longitude": { "type": "number" }, "altitude": { "type": "number" }, "altitudeAccuracy": { "type": "number" }, "heading": { "type": "number" }, "speed": { "type": "number" }, "accuracy": { "type": "number" } } } } };
const schema31 = { "oneOf": [{ "type": "object", "properties": { "driveDiscoveryId": { "type": "string", "description": "core discovery id for the drive that the attachment belongs to", "minLength": 1 }, "name": { "type": "string", "description": "name of the attachment", "minLength": 1 }, "type": { "type": "string", "description": "string that describes the type of the attachment", "const": "photo" }, "hash": { "type": "string", "description": "SHA256 hash of the attachment", "minLength": 1 }, "photoExif": { "type": "object", "description": "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html", "properties": { "ApertureValue": { "type": "number" }, "ExposureTime": { "type": "number" }, "Flash": { "type": "number" }, "FNumber": { "type": "number" }, "FocalLength": { "type": "number" }, "ISOSpeedRatings": { "type": "number" }, "ImageLength": { "type": "number" }, "ImageWidth": { "type": "number" }, "Make": { "type": "string" }, "Model": { "type": "string" }, "Orientation": { "type": "number" }, "ShutterSpeedValue": { "type": "number" } } }, "createdAt": { "description": "RFC3339-formatted datetime of when the first version of the attachment was created", "type": "string", "format": "date-time" }, "position": { "$ref": "#/definitions/position" }, "external": { "description": "Indicates whether the associated media was created from a source outside of CoMapeo", "type": "boolean" } }, "required": ["driveDiscoveryId", "name", "type", "hash", "external"] }, { "type": "object", "properties": { "driveDiscoveryId": { "type": "string", "description": "core discovery id for the drive that the attachment belongs to", "minLength": 1 }, "name": { "type": "string", "description": "name of the attachment", "minLength": 1 }, "type": { "type": "string", "description": "string that describes the type of the attachment", "meta:enum": { "UNRECOGNIZED": "future attachment type" }, "enum": ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"] }, "hash": { "type": "string", "description": "SHA256 hash of the attachment", "minLength": 1 }, "createdAt": { "description": "RFC3339-formatted datetime of when the first version of the attachment was created", "type": "string", "format": "date-time" }, "position": { "$ref": "#/definitions/position" }, "external": { "description": "Indicates whether the associated media was created from a source outside of CoMapeo", "type": "boolean" } }, "required": ["driveDiscoveryId", "name", "type", "hash", "external"] }] };
function validate24(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { let vErrors = null; let errors = 0; const _errs0 = errors; let valid0 = false; let passing0 = null; const _errs1 = errors; if (errors === _errs1) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if ((((((data.driveDiscoveryId === undefined) && (missing0 = "driveDiscoveryId")) || ((data.name === undefined) && (missing0 = "name"))) || ((data.type === undefined) && (missing0 = "type"))) || ((data.hash === undefined) && (missing0 = "hash"))) || ((data.external === undefined) && (missing0 = "external"))) {
            const err0 = { instancePath, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" };
            if (vErrors === null) {
                vErrors = [err0];
            }
            else {
                vErrors.push(err0);
            }
            errors++;
        }
        else {
            if (data.driveDiscoveryId !== undefined) {
                let data0 = data.driveDiscoveryId;
                const _errs3 = errors;
                if (errors === _errs3) {
                    if (typeof data0 === "string") {
                        if (func2(data0) < 1) {
                            const err1 = { instancePath: instancePath + "/driveDiscoveryId", schemaPath: "#/oneOf/0/properties/driveDiscoveryId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                            if (vErrors === null) {
                                vErrors = [err1];
                            }
                            else {
                                vErrors.push(err1);
                            }
                            errors++;
                        }
                    }
                    else {
                        const err2 = { instancePath: instancePath + "/driveDiscoveryId", schemaPath: "#/oneOf/0/properties/driveDiscoveryId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                            vErrors = [err2];
                        }
                        else {
                            vErrors.push(err2);
                        }
                        errors++;
                    }
                }
                var valid1 = _errs3 === errors;
            }
            else {
                var valid1 = true;
            }
            if (valid1) {
                if (data.name !== undefined) {
                    let data1 = data.name;
                    const _errs5 = errors;
                    if (errors === _errs5) {
                        if (typeof data1 === "string") {
                            if (func2(data1) < 1) {
                                const err3 = { instancePath: instancePath + "/name", schemaPath: "#/oneOf/0/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                if (vErrors === null) {
                                    vErrors = [err3];
                                }
                                else {
                                    vErrors.push(err3);
                                }
                                errors++;
                            }
                        }
                        else {
                            const err4 = { instancePath: instancePath + "/name", schemaPath: "#/oneOf/0/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            if (vErrors === null) {
                                vErrors = [err4];
                            }
                            else {
                                vErrors.push(err4);
                            }
                            errors++;
                        }
                    }
                    var valid1 = _errs5 === errors;
                }
                else {
                    var valid1 = true;
                }
                if (valid1) {
                    if (data.type !== undefined) {
                        let data2 = data.type;
                        const _errs7 = errors;
                        if (typeof data2 !== "string") {
                            const err5 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/0/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            if (vErrors === null) {
                                vErrors = [err5];
                            }
                            else {
                                vErrors.push(err5);
                            }
                            errors++;
                        }
                        if ("photo" !== data2) {
                            const err6 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/0/properties/type/const", keyword: "const", params: { allowedValue: "photo" }, message: "must be equal to constant" };
                            if (vErrors === null) {
                                vErrors = [err6];
                            }
                            else {
                                vErrors.push(err6);
                            }
                            errors++;
                        }
                        var valid1 = _errs7 === errors;
                    }
                    else {
                        var valid1 = true;
                    }
                    if (valid1) {
                        if (data.hash !== undefined) {
                            let data3 = data.hash;
                            const _errs9 = errors;
                            if (errors === _errs9) {
                                if (typeof data3 === "string") {
                                    if (func2(data3) < 1) {
                                        const err7 = { instancePath: instancePath + "/hash", schemaPath: "#/oneOf/0/properties/hash/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        if (vErrors === null) {
                                            vErrors = [err7];
                                        }
                                        else {
                                            vErrors.push(err7);
                                        }
                                        errors++;
                                    }
                                }
                                else {
                                    const err8 = { instancePath: instancePath + "/hash", schemaPath: "#/oneOf/0/properties/hash/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    if (vErrors === null) {
                                        vErrors = [err8];
                                    }
                                    else {
                                        vErrors.push(err8);
                                    }
                                    errors++;
                                }
                            }
                            var valid1 = _errs9 === errors;
                        }
                        else {
                            var valid1 = true;
                        }
                        if (valid1) {
                            if (data.photoExif !== undefined) {
                                let data4 = data.photoExif;
                                const _errs11 = errors;
                                if (errors === _errs11) {
                                    if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
                                        if (data4.ApertureValue !== undefined) {
                                            let data5 = data4.ApertureValue;
                                            const _errs13 = errors;
                                            if (!((typeof data5 == "number") && (isFinite(data5)))) {
                                                const err9 = { instancePath: instancePath + "/photoExif/ApertureValue", schemaPath: "#/oneOf/0/properties/photoExif/properties/ApertureValue/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                if (vErrors === null) {
                                                    vErrors = [err9];
                                                }
                                                else {
                                                    vErrors.push(err9);
                                                }
                                                errors++;
                                            }
                                            var valid2 = _errs13 === errors;
                                        }
                                        else {
                                            var valid2 = true;
                                        }
                                        if (valid2) {
                                            if (data4.ExposureTime !== undefined) {
                                                let data6 = data4.ExposureTime;
                                                const _errs15 = errors;
                                                if (!((typeof data6 == "number") && (isFinite(data6)))) {
                                                    const err10 = { instancePath: instancePath + "/photoExif/ExposureTime", schemaPath: "#/oneOf/0/properties/photoExif/properties/ExposureTime/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                    if (vErrors === null) {
                                                        vErrors = [err10];
                                                    }
                                                    else {
                                                        vErrors.push(err10);
                                                    }
                                                    errors++;
                                                }
                                                var valid2 = _errs15 === errors;
                                            }
                                            else {
                                                var valid2 = true;
                                            }
                                            if (valid2) {
                                                if (data4.Flash !== undefined) {
                                                    let data7 = data4.Flash;
                                                    const _errs17 = errors;
                                                    if (!((typeof data7 == "number") && (isFinite(data7)))) {
                                                        const err11 = { instancePath: instancePath + "/photoExif/Flash", schemaPath: "#/oneOf/0/properties/photoExif/properties/Flash/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                        if (vErrors === null) {
                                                            vErrors = [err11];
                                                        }
                                                        else {
                                                            vErrors.push(err11);
                                                        }
                                                        errors++;
                                                    }
                                                    var valid2 = _errs17 === errors;
                                                }
                                                else {
                                                    var valid2 = true;
                                                }
                                                if (valid2) {
                                                    if (data4.FNumber !== undefined) {
                                                        let data8 = data4.FNumber;
                                                        const _errs19 = errors;
                                                        if (!((typeof data8 == "number") && (isFinite(data8)))) {
                                                            const err12 = { instancePath: instancePath + "/photoExif/FNumber", schemaPath: "#/oneOf/0/properties/photoExif/properties/FNumber/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                            if (vErrors === null) {
                                                                vErrors = [err12];
                                                            }
                                                            else {
                                                                vErrors.push(err12);
                                                            }
                                                            errors++;
                                                        }
                                                        var valid2 = _errs19 === errors;
                                                    }
                                                    else {
                                                        var valid2 = true;
                                                    }
                                                    if (valid2) {
                                                        if (data4.FocalLength !== undefined) {
                                                            let data9 = data4.FocalLength;
                                                            const _errs21 = errors;
                                                            if (!((typeof data9 == "number") && (isFinite(data9)))) {
                                                                const err13 = { instancePath: instancePath + "/photoExif/FocalLength", schemaPath: "#/oneOf/0/properties/photoExif/properties/FocalLength/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err13];
                                                                }
                                                                else {
                                                                    vErrors.push(err13);
                                                                }
                                                                errors++;
                                                            }
                                                            var valid2 = _errs21 === errors;
                                                        }
                                                        else {
                                                            var valid2 = true;
                                                        }
                                                        if (valid2) {
                                                            if (data4.ISOSpeedRatings !== undefined) {
                                                                let data10 = data4.ISOSpeedRatings;
                                                                const _errs23 = errors;
                                                                if (!((typeof data10 == "number") && (isFinite(data10)))) {
                                                                    const err14 = { instancePath: instancePath + "/photoExif/ISOSpeedRatings", schemaPath: "#/oneOf/0/properties/photoExif/properties/ISOSpeedRatings/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err14];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err14);
                                                                    }
                                                                    errors++;
                                                                }
                                                                var valid2 = _errs23 === errors;
                                                            }
                                                            else {
                                                                var valid2 = true;
                                                            }
                                                            if (valid2) {
                                                                if (data4.ImageLength !== undefined) {
                                                                    let data11 = data4.ImageLength;
                                                                    const _errs25 = errors;
                                                                    if (!((typeof data11 == "number") && (isFinite(data11)))) {
                                                                        const err15 = { instancePath: instancePath + "/photoExif/ImageLength", schemaPath: "#/oneOf/0/properties/photoExif/properties/ImageLength/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err15];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err15);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                    var valid2 = _errs25 === errors;
                                                                }
                                                                else {
                                                                    var valid2 = true;
                                                                }
                                                                if (valid2) {
                                                                    if (data4.ImageWidth !== undefined) {
                                                                        let data12 = data4.ImageWidth;
                                                                        const _errs27 = errors;
                                                                        if (!((typeof data12 == "number") && (isFinite(data12)))) {
                                                                            const err16 = { instancePath: instancePath + "/photoExif/ImageWidth", schemaPath: "#/oneOf/0/properties/photoExif/properties/ImageWidth/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err16];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err16);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        var valid2 = _errs27 === errors;
                                                                    }
                                                                    else {
                                                                        var valid2 = true;
                                                                    }
                                                                    if (valid2) {
                                                                        if (data4.Make !== undefined) {
                                                                            const _errs29 = errors;
                                                                            if (typeof data4.Make !== "string") {
                                                                                const err17 = { instancePath: instancePath + "/photoExif/Make", schemaPath: "#/oneOf/0/properties/photoExif/properties/Make/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err17];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err17);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var valid2 = _errs29 === errors;
                                                                        }
                                                                        else {
                                                                            var valid2 = true;
                                                                        }
                                                                        if (valid2) {
                                                                            if (data4.Model !== undefined) {
                                                                                const _errs31 = errors;
                                                                                if (typeof data4.Model !== "string") {
                                                                                    const err18 = { instancePath: instancePath + "/photoExif/Model", schemaPath: "#/oneOf/0/properties/photoExif/properties/Model/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err18];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err18);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var valid2 = _errs31 === errors;
                                                                            }
                                                                            else {
                                                                                var valid2 = true;
                                                                            }
                                                                            if (valid2) {
                                                                                if (data4.Orientation !== undefined) {
                                                                                    let data15 = data4.Orientation;
                                                                                    const _errs33 = errors;
                                                                                    if (!((typeof data15 == "number") && (isFinite(data15)))) {
                                                                                        const err19 = { instancePath: instancePath + "/photoExif/Orientation", schemaPath: "#/oneOf/0/properties/photoExif/properties/Orientation/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err19];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err19);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var valid2 = _errs33 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid2 = true;
                                                                                }
                                                                                if (valid2) {
                                                                                    if (data4.ShutterSpeedValue !== undefined) {
                                                                                        let data16 = data4.ShutterSpeedValue;
                                                                                        const _errs35 = errors;
                                                                                        if (!((typeof data16 == "number") && (isFinite(data16)))) {
                                                                                            const err20 = { instancePath: instancePath + "/photoExif/ShutterSpeedValue", schemaPath: "#/oneOf/0/properties/photoExif/properties/ShutterSpeedValue/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err20];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err20);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var valid2 = _errs35 === errors;
                                                                                    }
                                                                                    else {
                                                                                        var valid2 = true;
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    else {
                                        const err21 = { instancePath: instancePath + "/photoExif", schemaPath: "#/oneOf/0/properties/photoExif/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                        if (vErrors === null) {
                                            vErrors = [err21];
                                        }
                                        else {
                                            vErrors.push(err21);
                                        }
                                        errors++;
                                    }
                                }
                                var valid1 = _errs11 === errors;
                            }
                            else {
                                var valid1 = true;
                            }
                            if (valid1) {
                                if (data.createdAt !== undefined) {
                                    const _errs37 = errors;
                                    if (errors === _errs37) {
                                        if (errors === _errs37) {
                                            if (!(typeof data.createdAt === "string")) {
                                                const err22 = { instancePath: instancePath + "/createdAt", schemaPath: "#/oneOf/0/properties/createdAt/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                if (vErrors === null) {
                                                    vErrors = [err22];
                                                }
                                                else {
                                                    vErrors.push(err22);
                                                }
                                                errors++;
                                            }
                                        }
                                    }
                                    var valid1 = _errs37 === errors;
                                }
                                else {
                                    var valid1 = true;
                                }
                                if (valid1) {
                                    if (data.position !== undefined) {
                                        let data18 = data.position;
                                        const _errs39 = errors;
                                        const _errs40 = errors;
                                        if (errors === _errs40) {
                                            if (data18 && typeof data18 == "object" && !Array.isArray(data18)) {
                                                let missing1;
                                                if (((data18.timestamp === undefined) && (missing1 = "timestamp")) || ((data18.coords === undefined) && (missing1 = "coords"))) {
                                                    const err23 = { instancePath: instancePath + "/position", schemaPath: "#/definitions/position/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" };
                                                    if (vErrors === null) {
                                                        vErrors = [err23];
                                                    }
                                                    else {
                                                        vErrors.push(err23);
                                                    }
                                                    errors++;
                                                }
                                                else {
                                                    if (data18.timestamp !== undefined) {
                                                        const _errs42 = errors;
                                                        if (errors === _errs42) {
                                                            if (errors === _errs42) {
                                                                if (!(typeof data18.timestamp === "string")) {
                                                                    const err24 = { instancePath: instancePath + "/position/timestamp", schemaPath: "#/definitions/position/properties/timestamp/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err24];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err24);
                                                                    }
                                                                    errors++;
                                                                }
                                                            }
                                                        }
                                                        var valid4 = _errs42 === errors;
                                                    }
                                                    else {
                                                        var valid4 = true;
                                                    }
                                                    if (valid4) {
                                                        if (data18.mocked !== undefined) {
                                                            const _errs44 = errors;
                                                            if (typeof data18.mocked !== "boolean") {
                                                                const err25 = { instancePath: instancePath + "/position/mocked", schemaPath: "#/definitions/position/properties/mocked/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err25];
                                                                }
                                                                else {
                                                                    vErrors.push(err25);
                                                                }
                                                                errors++;
                                                            }
                                                            var valid4 = _errs44 === errors;
                                                        }
                                                        else {
                                                            var valid4 = true;
                                                        }
                                                        if (valid4) {
                                                            if (data18.coords !== undefined) {
                                                                let data21 = data18.coords;
                                                                const _errs46 = errors;
                                                                if (errors === _errs46) {
                                                                    if (data21 && typeof data21 == "object" && !Array.isArray(data21)) {
                                                                        let missing2;
                                                                        if (((data21.latitude === undefined) && (missing2 = "latitude")) || ((data21.longitude === undefined) && (missing2 = "longitude"))) {
                                                                            const err26 = { instancePath: instancePath + "/position/coords", schemaPath: "#/definitions/position/properties/coords/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err26];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err26);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                        else {
                                                                            if (data21.latitude !== undefined) {
                                                                                let data22 = data21.latitude;
                                                                                const _errs48 = errors;
                                                                                if (!((typeof data22 == "number") && (isFinite(data22)))) {
                                                                                    const err27 = { instancePath: instancePath + "/position/coords/latitude", schemaPath: "#/definitions/position/properties/coords/properties/latitude/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err27];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err27);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var valid5 = _errs48 === errors;
                                                                            }
                                                                            else {
                                                                                var valid5 = true;
                                                                            }
                                                                            if (valid5) {
                                                                                if (data21.longitude !== undefined) {
                                                                                    let data23 = data21.longitude;
                                                                                    const _errs50 = errors;
                                                                                    if (!((typeof data23 == "number") && (isFinite(data23)))) {
                                                                                        const err28 = { instancePath: instancePath + "/position/coords/longitude", schemaPath: "#/definitions/position/properties/coords/properties/longitude/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err28];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err28);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var valid5 = _errs50 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid5 = true;
                                                                                }
                                                                                if (valid5) {
                                                                                    if (data21.altitude !== undefined) {
                                                                                        let data24 = data21.altitude;
                                                                                        const _errs52 = errors;
                                                                                        if (!((typeof data24 == "number") && (isFinite(data24)))) {
                                                                                            const err29 = { instancePath: instancePath + "/position/coords/altitude", schemaPath: "#/definitions/position/properties/coords/properties/altitude/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err29];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err29);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var valid5 = _errs52 === errors;
                                                                                    }
                                                                                    else {
                                                                                        var valid5 = true;
                                                                                    }
                                                                                    if (valid5) {
                                                                                        if (data21.altitudeAccuracy !== undefined) {
                                                                                            let data25 = data21.altitudeAccuracy;
                                                                                            const _errs54 = errors;
                                                                                            if (!((typeof data25 == "number") && (isFinite(data25)))) {
                                                                                                const err30 = { instancePath: instancePath + "/position/coords/altitudeAccuracy", schemaPath: "#/definitions/position/properties/coords/properties/altitudeAccuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                if (vErrors === null) {
                                                                                                    vErrors = [err30];
                                                                                                }
                                                                                                else {
                                                                                                    vErrors.push(err30);
                                                                                                }
                                                                                                errors++;
                                                                                            }
                                                                                            var valid5 = _errs54 === errors;
                                                                                        }
                                                                                        else {
                                                                                            var valid5 = true;
                                                                                        }
                                                                                        if (valid5) {
                                                                                            if (data21.heading !== undefined) {
                                                                                                let data26 = data21.heading;
                                                                                                const _errs56 = errors;
                                                                                                if (!((typeof data26 == "number") && (isFinite(data26)))) {
                                                                                                    const err31 = { instancePath: instancePath + "/position/coords/heading", schemaPath: "#/definitions/position/properties/coords/properties/heading/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                    if (vErrors === null) {
                                                                                                        vErrors = [err31];
                                                                                                    }
                                                                                                    else {
                                                                                                        vErrors.push(err31);
                                                                                                    }
                                                                                                    errors++;
                                                                                                }
                                                                                                var valid5 = _errs56 === errors;
                                                                                            }
                                                                                            else {
                                                                                                var valid5 = true;
                                                                                            }
                                                                                            if (valid5) {
                                                                                                if (data21.speed !== undefined) {
                                                                                                    let data27 = data21.speed;
                                                                                                    const _errs58 = errors;
                                                                                                    if (!((typeof data27 == "number") && (isFinite(data27)))) {
                                                                                                        const err32 = { instancePath: instancePath + "/position/coords/speed", schemaPath: "#/definitions/position/properties/coords/properties/speed/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                        if (vErrors === null) {
                                                                                                            vErrors = [err32];
                                                                                                        }
                                                                                                        else {
                                                                                                            vErrors.push(err32);
                                                                                                        }
                                                                                                        errors++;
                                                                                                    }
                                                                                                    var valid5 = _errs58 === errors;
                                                                                                }
                                                                                                else {
                                                                                                    var valid5 = true;
                                                                                                }
                                                                                                if (valid5) {
                                                                                                    if (data21.accuracy !== undefined) {
                                                                                                        let data28 = data21.accuracy;
                                                                                                        const _errs60 = errors;
                                                                                                        if (!((typeof data28 == "number") && (isFinite(data28)))) {
                                                                                                            const err33 = { instancePath: instancePath + "/position/coords/accuracy", schemaPath: "#/definitions/position/properties/coords/properties/accuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                            if (vErrors === null) {
                                                                                                                vErrors = [err33];
                                                                                                            }
                                                                                                            else {
                                                                                                                vErrors.push(err33);
                                                                                                            }
                                                                                                            errors++;
                                                                                                        }
                                                                                                        var valid5 = _errs60 === errors;
                                                                                                    }
                                                                                                    else {
                                                                                                        var valid5 = true;
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        const err34 = { instancePath: instancePath + "/position/coords", schemaPath: "#/definitions/position/properties/coords/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err34];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err34);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                }
                                                                var valid4 = _errs46 === errors;
                                                            }
                                                            else {
                                                                var valid4 = true;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                const err35 = { instancePath: instancePath + "/position", schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                                if (vErrors === null) {
                                                    vErrors = [err35];
                                                }
                                                else {
                                                    vErrors.push(err35);
                                                }
                                                errors++;
                                            }
                                        }
                                        var valid1 = _errs39 === errors;
                                    }
                                    else {
                                        var valid1 = true;
                                    }
                                    if (valid1) {
                                        if (data.external !== undefined) {
                                            const _errs62 = errors;
                                            if (typeof data.external !== "boolean") {
                                                const err36 = { instancePath: instancePath + "/external", schemaPath: "#/oneOf/0/properties/external/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                if (vErrors === null) {
                                                    vErrors = [err36];
                                                }
                                                else {
                                                    vErrors.push(err36);
                                                }
                                                errors++;
                                            }
                                            var valid1 = _errs62 === errors;
                                        }
                                        else {
                                            var valid1 = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        const err37 = { instancePath, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
            vErrors = [err37];
        }
        else {
            vErrors.push(err37);
        }
        errors++;
    }
} var _valid0 = _errs1 === errors; if (_valid0) {
    valid0 = true;
    passing0 = 0;
} const _errs64 = errors; if (errors === _errs64) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing3;
        if ((((((data.driveDiscoveryId === undefined) && (missing3 = "driveDiscoveryId")) || ((data.name === undefined) && (missing3 = "name"))) || ((data.type === undefined) && (missing3 = "type"))) || ((data.hash === undefined) && (missing3 = "hash"))) || ((data.external === undefined) && (missing3 = "external"))) {
            const err38 = { instancePath, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" };
            if (vErrors === null) {
                vErrors = [err38];
            }
            else {
                vErrors.push(err38);
            }
            errors++;
        }
        else {
            if (data.driveDiscoveryId !== undefined) {
                let data30 = data.driveDiscoveryId;
                const _errs66 = errors;
                if (errors === _errs66) {
                    if (typeof data30 === "string") {
                        if (func2(data30) < 1) {
                            const err39 = { instancePath: instancePath + "/driveDiscoveryId", schemaPath: "#/oneOf/1/properties/driveDiscoveryId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                            if (vErrors === null) {
                                vErrors = [err39];
                            }
                            else {
                                vErrors.push(err39);
                            }
                            errors++;
                        }
                    }
                    else {
                        const err40 = { instancePath: instancePath + "/driveDiscoveryId", schemaPath: "#/oneOf/1/properties/driveDiscoveryId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                            vErrors = [err40];
                        }
                        else {
                            vErrors.push(err40);
                        }
                        errors++;
                    }
                }
                var valid6 = _errs66 === errors;
            }
            else {
                var valid6 = true;
            }
            if (valid6) {
                if (data.name !== undefined) {
                    let data31 = data.name;
                    const _errs68 = errors;
                    if (errors === _errs68) {
                        if (typeof data31 === "string") {
                            if (func2(data31) < 1) {
                                const err41 = { instancePath: instancePath + "/name", schemaPath: "#/oneOf/1/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                if (vErrors === null) {
                                    vErrors = [err41];
                                }
                                else {
                                    vErrors.push(err41);
                                }
                                errors++;
                            }
                        }
                        else {
                            const err42 = { instancePath: instancePath + "/name", schemaPath: "#/oneOf/1/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            if (vErrors === null) {
                                vErrors = [err42];
                            }
                            else {
                                vErrors.push(err42);
                            }
                            errors++;
                        }
                    }
                    var valid6 = _errs68 === errors;
                }
                else {
                    var valid6 = true;
                }
                if (valid6) {
                    if (data.type !== undefined) {
                        let data32 = data.type;
                        const _errs70 = errors;
                        if (typeof data32 !== "string") {
                            const err43 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/1/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                            if (vErrors === null) {
                                vErrors = [err43];
                            }
                            else {
                                vErrors.push(err43);
                            }
                            errors++;
                        }
                        if (!((((data32 === "attachment_type_unspecified") || (data32 === "video")) || (data32 === "audio")) || (data32 === "UNRECOGNIZED"))) {
                            const err44 = { instancePath: instancePath + "/type", schemaPath: "#/oneOf/1/properties/type/enum", keyword: "enum", params: { allowedValues: schema31.oneOf[1].properties.type.enum }, message: "must be equal to one of the allowed values" };
                            if (vErrors === null) {
                                vErrors = [err44];
                            }
                            else {
                                vErrors.push(err44);
                            }
                            errors++;
                        }
                        var valid6 = _errs70 === errors;
                    }
                    else {
                        var valid6 = true;
                    }
                    if (valid6) {
                        if (data.hash !== undefined) {
                            let data33 = data.hash;
                            const _errs72 = errors;
                            if (errors === _errs72) {
                                if (typeof data33 === "string") {
                                    if (func2(data33) < 1) {
                                        const err45 = { instancePath: instancePath + "/hash", schemaPath: "#/oneOf/1/properties/hash/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                        if (vErrors === null) {
                                            vErrors = [err45];
                                        }
                                        else {
                                            vErrors.push(err45);
                                        }
                                        errors++;
                                    }
                                }
                                else {
                                    const err46 = { instancePath: instancePath + "/hash", schemaPath: "#/oneOf/1/properties/hash/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                    if (vErrors === null) {
                                        vErrors = [err46];
                                    }
                                    else {
                                        vErrors.push(err46);
                                    }
                                    errors++;
                                }
                            }
                            var valid6 = _errs72 === errors;
                        }
                        else {
                            var valid6 = true;
                        }
                        if (valid6) {
                            if (data.createdAt !== undefined) {
                                const _errs74 = errors;
                                if (errors === _errs74) {
                                    if (errors === _errs74) {
                                        if (!(typeof data.createdAt === "string")) {
                                            const err47 = { instancePath: instancePath + "/createdAt", schemaPath: "#/oneOf/1/properties/createdAt/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                            if (vErrors === null) {
                                                vErrors = [err47];
                                            }
                                            else {
                                                vErrors.push(err47);
                                            }
                                            errors++;
                                        }
                                    }
                                }
                                var valid6 = _errs74 === errors;
                            }
                            else {
                                var valid6 = true;
                            }
                            if (valid6) {
                                if (data.position !== undefined) {
                                    let data35 = data.position;
                                    const _errs76 = errors;
                                    const _errs77 = errors;
                                    if (errors === _errs77) {
                                        if (data35 && typeof data35 == "object" && !Array.isArray(data35)) {
                                            let missing4;
                                            if (((data35.timestamp === undefined) && (missing4 = "timestamp")) || ((data35.coords === undefined) && (missing4 = "coords"))) {
                                                const err48 = { instancePath: instancePath + "/position", schemaPath: "#/definitions/position/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" };
                                                if (vErrors === null) {
                                                    vErrors = [err48];
                                                }
                                                else {
                                                    vErrors.push(err48);
                                                }
                                                errors++;
                                            }
                                            else {
                                                if (data35.timestamp !== undefined) {
                                                    const _errs79 = errors;
                                                    if (errors === _errs79) {
                                                        if (errors === _errs79) {
                                                            if (!(typeof data35.timestamp === "string")) {
                                                                const err49 = { instancePath: instancePath + "/position/timestamp", schemaPath: "#/definitions/position/properties/timestamp/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err49];
                                                                }
                                                                else {
                                                                    vErrors.push(err49);
                                                                }
                                                                errors++;
                                                            }
                                                        }
                                                    }
                                                    var valid8 = _errs79 === errors;
                                                }
                                                else {
                                                    var valid8 = true;
                                                }
                                                if (valid8) {
                                                    if (data35.mocked !== undefined) {
                                                        const _errs81 = errors;
                                                        if (typeof data35.mocked !== "boolean") {
                                                            const err50 = { instancePath: instancePath + "/position/mocked", schemaPath: "#/definitions/position/properties/mocked/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                            if (vErrors === null) {
                                                                vErrors = [err50];
                                                            }
                                                            else {
                                                                vErrors.push(err50);
                                                            }
                                                            errors++;
                                                        }
                                                        var valid8 = _errs81 === errors;
                                                    }
                                                    else {
                                                        var valid8 = true;
                                                    }
                                                    if (valid8) {
                                                        if (data35.coords !== undefined) {
                                                            let data38 = data35.coords;
                                                            const _errs83 = errors;
                                                            if (errors === _errs83) {
                                                                if (data38 && typeof data38 == "object" && !Array.isArray(data38)) {
                                                                    let missing5;
                                                                    if (((data38.latitude === undefined) && (missing5 = "latitude")) || ((data38.longitude === undefined) && (missing5 = "longitude"))) {
                                                                        const err51 = { instancePath: instancePath + "/position/coords", schemaPath: "#/definitions/position/properties/coords/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err51];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err51);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                    else {
                                                                        if (data38.latitude !== undefined) {
                                                                            let data39 = data38.latitude;
                                                                            const _errs85 = errors;
                                                                            if (!((typeof data39 == "number") && (isFinite(data39)))) {
                                                                                const err52 = { instancePath: instancePath + "/position/coords/latitude", schemaPath: "#/definitions/position/properties/coords/properties/latitude/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err52];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err52);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var valid9 = _errs85 === errors;
                                                                        }
                                                                        else {
                                                                            var valid9 = true;
                                                                        }
                                                                        if (valid9) {
                                                                            if (data38.longitude !== undefined) {
                                                                                let data40 = data38.longitude;
                                                                                const _errs87 = errors;
                                                                                if (!((typeof data40 == "number") && (isFinite(data40)))) {
                                                                                    const err53 = { instancePath: instancePath + "/position/coords/longitude", schemaPath: "#/definitions/position/properties/coords/properties/longitude/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err53];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err53);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var valid9 = _errs87 === errors;
                                                                            }
                                                                            else {
                                                                                var valid9 = true;
                                                                            }
                                                                            if (valid9) {
                                                                                if (data38.altitude !== undefined) {
                                                                                    let data41 = data38.altitude;
                                                                                    const _errs89 = errors;
                                                                                    if (!((typeof data41 == "number") && (isFinite(data41)))) {
                                                                                        const err54 = { instancePath: instancePath + "/position/coords/altitude", schemaPath: "#/definitions/position/properties/coords/properties/altitude/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err54];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err54);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var valid9 = _errs89 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid9 = true;
                                                                                }
                                                                                if (valid9) {
                                                                                    if (data38.altitudeAccuracy !== undefined) {
                                                                                        let data42 = data38.altitudeAccuracy;
                                                                                        const _errs91 = errors;
                                                                                        if (!((typeof data42 == "number") && (isFinite(data42)))) {
                                                                                            const err55 = { instancePath: instancePath + "/position/coords/altitudeAccuracy", schemaPath: "#/definitions/position/properties/coords/properties/altitudeAccuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err55];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err55);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var valid9 = _errs91 === errors;
                                                                                    }
                                                                                    else {
                                                                                        var valid9 = true;
                                                                                    }
                                                                                    if (valid9) {
                                                                                        if (data38.heading !== undefined) {
                                                                                            let data43 = data38.heading;
                                                                                            const _errs93 = errors;
                                                                                            if (!((typeof data43 == "number") && (isFinite(data43)))) {
                                                                                                const err56 = { instancePath: instancePath + "/position/coords/heading", schemaPath: "#/definitions/position/properties/coords/properties/heading/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                if (vErrors === null) {
                                                                                                    vErrors = [err56];
                                                                                                }
                                                                                                else {
                                                                                                    vErrors.push(err56);
                                                                                                }
                                                                                                errors++;
                                                                                            }
                                                                                            var valid9 = _errs93 === errors;
                                                                                        }
                                                                                        else {
                                                                                            var valid9 = true;
                                                                                        }
                                                                                        if (valid9) {
                                                                                            if (data38.speed !== undefined) {
                                                                                                let data44 = data38.speed;
                                                                                                const _errs95 = errors;
                                                                                                if (!((typeof data44 == "number") && (isFinite(data44)))) {
                                                                                                    const err57 = { instancePath: instancePath + "/position/coords/speed", schemaPath: "#/definitions/position/properties/coords/properties/speed/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                    if (vErrors === null) {
                                                                                                        vErrors = [err57];
                                                                                                    }
                                                                                                    else {
                                                                                                        vErrors.push(err57);
                                                                                                    }
                                                                                                    errors++;
                                                                                                }
                                                                                                var valid9 = _errs95 === errors;
                                                                                            }
                                                                                            else {
                                                                                                var valid9 = true;
                                                                                            }
                                                                                            if (valid9) {
                                                                                                if (data38.accuracy !== undefined) {
                                                                                                    let data45 = data38.accuracy;
                                                                                                    const _errs97 = errors;
                                                                                                    if (!((typeof data45 == "number") && (isFinite(data45)))) {
                                                                                                        const err58 = { instancePath: instancePath + "/position/coords/accuracy", schemaPath: "#/definitions/position/properties/coords/properties/accuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                                        if (vErrors === null) {
                                                                                                            vErrors = [err58];
                                                                                                        }
                                                                                                        else {
                                                                                                            vErrors.push(err58);
                                                                                                        }
                                                                                                        errors++;
                                                                                                    }
                                                                                                    var valid9 = _errs97 === errors;
                                                                                                }
                                                                                                else {
                                                                                                    var valid9 = true;
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    const err59 = { instancePath: instancePath + "/position/coords", schemaPath: "#/definitions/position/properties/coords/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err59];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err59);
                                                                    }
                                                                    errors++;
                                                                }
                                                            }
                                                            var valid8 = _errs83 === errors;
                                                        }
                                                        else {
                                                            var valid8 = true;
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                        else {
                                            const err60 = { instancePath: instancePath + "/position", schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                            if (vErrors === null) {
                                                vErrors = [err60];
                                            }
                                            else {
                                                vErrors.push(err60);
                                            }
                                            errors++;
                                        }
                                    }
                                    var valid6 = _errs76 === errors;
                                }
                                else {
                                    var valid6 = true;
                                }
                                if (valid6) {
                                    if (data.external !== undefined) {
                                        const _errs99 = errors;
                                        if (typeof data.external !== "boolean") {
                                            const err61 = { instancePath: instancePath + "/external", schemaPath: "#/oneOf/1/properties/external/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                            if (vErrors === null) {
                                                vErrors = [err61];
                                            }
                                            else {
                                                vErrors.push(err61);
                                            }
                                            errors++;
                                        }
                                        var valid6 = _errs99 === errors;
                                    }
                                    else {
                                        var valid6 = true;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        const err62 = { instancePath, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
            vErrors = [err62];
        }
        else {
            vErrors.push(err62);
        }
        errors++;
    }
} var _valid0 = _errs64 === errors; if (_valid0 && valid0) {
    valid0 = false;
    passing0 = [passing0, 1];
}
else {
    if (_valid0) {
        valid0 = true;
        passing0 = 1;
    }
} if (!valid0) {
    const err63 = { instancePath, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: passing0 }, message: "must match exactly one schema in oneOf" };
    if (vErrors === null) {
        vErrors = [err63];
    }
    else {
        vErrors.push(err63);
    }
    errors++;
    validate24.errors = vErrors;
    return false;
}
else {
    errors = _errs0;
    if (vErrors !== null) {
        if (_errs0) {
            vErrors.length = _errs0;
        }
        else {
            vErrors = null;
        }
    }
} validate24.errors = vErrors; return errors === 0; }
function validate23(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/observation/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if ((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.tags === undefined) && (missing0 = "tags"))) || ((data.attachments === undefined) && (missing0 = "attachments"))) {
            validate23.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(((((((key0 === "schemaName") || (key0 === "lat")) || (key0 === "lon")) || (key0 === "attachments")) || (key0 === "tags")) || (key0 === "metadata")) || (key0 === "presetRef"))) {
                    validate23.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate23.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("observation" !== data0) {
                        validate23.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "observation" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.lat !== undefined) {
                        let data1 = data.lat;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if ((typeof data1 == "number") && (isFinite(data1))) {
                                if (data1 > 90 || isNaN(data1)) {
                                    validate23.errors = [{ instancePath: instancePath + "/lat", schemaPath: "#/properties/lat/maximum", keyword: "maximum", params: { comparison: "<=", limit: 90 }, message: "must be <= 90" }];
                                    return false;
                                }
                                else {
                                    if (data1 < -90 || isNaN(data1)) {
                                        validate23.errors = [{ instancePath: instancePath + "/lat", schemaPath: "#/properties/lat/minimum", keyword: "minimum", params: { comparison: ">=", limit: -90 }, message: "must be >= -90" }];
                                        return false;
                                    }
                                }
                            }
                            else {
                                validate23.errors = [{ instancePath: instancePath + "/lat", schemaPath: "#/properties/lat/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.lon !== undefined) {
                            let data2 = data.lon;
                            const _errs6 = errors;
                            if (errors === _errs6) {
                                if ((typeof data2 == "number") && (isFinite(data2))) {
                                    if (data2 > 180 || isNaN(data2)) {
                                        validate23.errors = [{ instancePath: instancePath + "/lon", schemaPath: "#/properties/lon/maximum", keyword: "maximum", params: { comparison: "<=", limit: 180 }, message: "must be <= 180" }];
                                        return false;
                                    }
                                    else {
                                        if (data2 < -180 || isNaN(data2)) {
                                            validate23.errors = [{ instancePath: instancePath + "/lon", schemaPath: "#/properties/lon/minimum", keyword: "minimum", params: { comparison: ">=", limit: -180 }, message: "must be >= -180" }];
                                            return false;
                                        }
                                    }
                                }
                                else {
                                    validate23.errors = [{ instancePath: instancePath + "/lon", schemaPath: "#/properties/lon/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                    return false;
                                }
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.attachments !== undefined) {
                                let data3 = data.attachments;
                                const _errs8 = errors;
                                if (errors === _errs8) {
                                    if (Array.isArray(data3)) {
                                        var valid1 = true;
                                        const len0 = data3.length;
                                        for (let i0 = 0; i0 < len0; i0++) {
                                            const _errs10 = errors;
                                            if (!(validate24(data3[i0], { instancePath: instancePath + "/attachments/" + i0, parentData: data3, parentDataProperty: i0, rootData }))) {
                                                vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                                                errors = vErrors.length;
                                            }
                                            var valid1 = _errs10 === errors;
                                            if (!valid1) {
                                                break;
                                            }
                                        }
                                    }
                                    else {
                                        validate23.errors = [{ instancePath: instancePath + "/attachments", schemaPath: "#/properties/attachments/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.tags !== undefined) {
                                    let data5 = data.tags;
                                    const _errs11 = errors;
                                    if (errors === _errs11) {
                                        if (data5 && typeof data5 == "object" && !Array.isArray(data5)) {
                                            for (const key1 in data5) {
                                                let data6 = data5[key1];
                                                const _errs14 = errors;
                                                const _errs15 = errors;
                                                let valid3 = false;
                                                const _errs16 = errors;
                                                if (typeof data6 !== "boolean") {
                                                    const err0 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                    if (vErrors === null) {
                                                        vErrors = [err0];
                                                    }
                                                    else {
                                                        vErrors.push(err0);
                                                    }
                                                    errors++;
                                                }
                                                var _valid0 = _errs16 === errors;
                                                valid3 = valid3 || _valid0;
                                                if (!valid3) {
                                                    const _errs18 = errors;
                                                    if (!((typeof data6 == "number") && (isFinite(data6)))) {
                                                        const err1 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                        if (vErrors === null) {
                                                            vErrors = [err1];
                                                        }
                                                        else {
                                                            vErrors.push(err1);
                                                        }
                                                        errors++;
                                                    }
                                                    var _valid0 = _errs18 === errors;
                                                    valid3 = valid3 || _valid0;
                                                    if (!valid3) {
                                                        const _errs20 = errors;
                                                        if (typeof data6 !== "string") {
                                                            const err2 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                            if (vErrors === null) {
                                                                vErrors = [err2];
                                                            }
                                                            else {
                                                                vErrors.push(err2);
                                                            }
                                                            errors++;
                                                        }
                                                        var _valid0 = _errs20 === errors;
                                                        valid3 = valid3 || _valid0;
                                                        if (!valid3) {
                                                            const _errs22 = errors;
                                                            if (data6 !== null) {
                                                                const err3 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err3];
                                                                }
                                                                else {
                                                                    vErrors.push(err3);
                                                                }
                                                                errors++;
                                                            }
                                                            var _valid0 = _errs22 === errors;
                                                            valid3 = valid3 || _valid0;
                                                            if (!valid3) {
                                                                const _errs24 = errors;
                                                                if (errors === _errs24) {
                                                                    if (Array.isArray(data6)) {
                                                                        var valid4 = true;
                                                                        const len1 = data6.length;
                                                                        for (let i1 = 0; i1 < len1; i1++) {
                                                                            let data7 = data6[i1];
                                                                            const _errs26 = errors;
                                                                            const _errs27 = errors;
                                                                            let valid5 = false;
                                                                            const _errs28 = errors;
                                                                            if (typeof data7 !== "boolean") {
                                                                                const err4 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i1, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/0/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err4];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err4);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var _valid1 = _errs28 === errors;
                                                                            valid5 = valid5 || _valid1;
                                                                            if (!valid5) {
                                                                                const _errs30 = errors;
                                                                                if (!((typeof data7 == "number") && (isFinite(data7)))) {
                                                                                    const err5 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i1, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/1/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err5];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err5);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid1 = _errs30 === errors;
                                                                                valid5 = valid5 || _valid1;
                                                                                if (!valid5) {
                                                                                    const _errs32 = errors;
                                                                                    if (typeof data7 !== "string") {
                                                                                        const err6 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i1, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/2/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err6];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err6);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid1 = _errs32 === errors;
                                                                                    valid5 = valid5 || _valid1;
                                                                                    if (!valid5) {
                                                                                        const _errs34 = errors;
                                                                                        if (data7 !== null) {
                                                                                            const err7 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i1, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err7];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err7);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var _valid1 = _errs34 === errors;
                                                                                        valid5 = valid5 || _valid1;
                                                                                    }
                                                                                }
                                                                            }
                                                                            if (!valid5) {
                                                                                const err8 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1") + "/" + i1, schemaPath: "#/properties/tags/additionalProperties/anyOf/4/items/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err8];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err8);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            else {
                                                                                errors = _errs27;
                                                                                if (vErrors !== null) {
                                                                                    if (_errs27) {
                                                                                        vErrors.length = _errs27;
                                                                                    }
                                                                                    else {
                                                                                        vErrors = null;
                                                                                    }
                                                                                }
                                                                            }
                                                                            var valid4 = _errs26 === errors;
                                                                            if (!valid4) {
                                                                                break;
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        const err9 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf/4/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err9];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err9);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                }
                                                                var _valid0 = _errs24 === errors;
                                                                valid3 = valid3 || _valid0;
                                                            }
                                                        }
                                                    }
                                                }
                                                if (!valid3) {
                                                    const err10 = { instancePath: instancePath + "/tags/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tags/additionalProperties/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                    if (vErrors === null) {
                                                        vErrors = [err10];
                                                    }
                                                    else {
                                                        vErrors.push(err10);
                                                    }
                                                    errors++;
                                                    validate23.errors = vErrors;
                                                    return false;
                                                }
                                                else {
                                                    errors = _errs15;
                                                    if (vErrors !== null) {
                                                        if (_errs15) {
                                                            vErrors.length = _errs15;
                                                        }
                                                        else {
                                                            vErrors = null;
                                                        }
                                                    }
                                                }
                                                var valid2 = _errs14 === errors;
                                                if (!valid2) {
                                                    break;
                                                }
                                            }
                                        }
                                        else {
                                            validate23.errors = [{ instancePath: instancePath + "/tags", schemaPath: "#/properties/tags/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                        }
                                    }
                                    var valid0 = _errs11 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.metadata !== undefined) {
                                        let data8 = data.metadata;
                                        const _errs36 = errors;
                                        if (errors === _errs36) {
                                            if (data8 && typeof data8 == "object" && !Array.isArray(data8)) {
                                                const _errs38 = errors;
                                                for (const key2 in data8) {
                                                    if (!((((key2 === "manualLocation") || (key2 === "position")) || (key2 === "lastSavedPosition")) || (key2 === "positionProvider"))) {
                                                        validate23.errors = [{ instancePath: instancePath + "/metadata", schemaPath: "#/properties/metadata/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" }];
                                                        return false;
                                                        break;
                                                    }
                                                }
                                                if (_errs38 === errors) {
                                                    if (data8.manualLocation !== undefined) {
                                                        const _errs39 = errors;
                                                        if (typeof data8.manualLocation !== "boolean") {
                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/manualLocation", schemaPath: "#/properties/metadata/properties/manualLocation/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                            return false;
                                                        }
                                                        var valid6 = _errs39 === errors;
                                                    }
                                                    else {
                                                        var valid6 = true;
                                                    }
                                                    if (valid6) {
                                                        if (data8.position !== undefined) {
                                                            let data10 = data8.position;
                                                            const _errs41 = errors;
                                                            const _errs42 = errors;
                                                            if (errors === _errs42) {
                                                                if (data10 && typeof data10 == "object" && !Array.isArray(data10)) {
                                                                    let missing1;
                                                                    if (((data10.timestamp === undefined) && (missing1 = "timestamp")) || ((data10.coords === undefined) && (missing1 = "coords"))) {
                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/position", schemaPath: "#/definitions/position/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                                                        return false;
                                                                    }
                                                                    else {
                                                                        if (data10.timestamp !== undefined) {
                                                                            const _errs44 = errors;
                                                                            if (errors === _errs44) {
                                                                                if (errors === _errs44) {
                                                                                    if (!(typeof data10.timestamp === "string")) {
                                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/position/timestamp", schemaPath: "#/definitions/position/properties/timestamp/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                        return false;
                                                                                    }
                                                                                }
                                                                            }
                                                                            var valid8 = _errs44 === errors;
                                                                        }
                                                                        else {
                                                                            var valid8 = true;
                                                                        }
                                                                        if (valid8) {
                                                                            if (data10.mocked !== undefined) {
                                                                                const _errs46 = errors;
                                                                                if (typeof data10.mocked !== "boolean") {
                                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/position/mocked", schemaPath: "#/definitions/position/properties/mocked/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                    return false;
                                                                                }
                                                                                var valid8 = _errs46 === errors;
                                                                            }
                                                                            else {
                                                                                var valid8 = true;
                                                                            }
                                                                            if (valid8) {
                                                                                if (data10.coords !== undefined) {
                                                                                    let data13 = data10.coords;
                                                                                    const _errs48 = errors;
                                                                                    if (errors === _errs48) {
                                                                                        if (data13 && typeof data13 == "object" && !Array.isArray(data13)) {
                                                                                            let missing2;
                                                                                            if (((data13.latitude === undefined) && (missing2 = "latitude")) || ((data13.longitude === undefined) && (missing2 = "longitude"))) {
                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords", schemaPath: "#/definitions/position/properties/coords/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" }];
                                                                                                return false;
                                                                                            }
                                                                                            else {
                                                                                                if (data13.latitude !== undefined) {
                                                                                                    let data14 = data13.latitude;
                                                                                                    const _errs50 = errors;
                                                                                                    if (!((typeof data14 == "number") && (isFinite(data14)))) {
                                                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/latitude", schemaPath: "#/definitions/position/properties/coords/properties/latitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                        return false;
                                                                                                    }
                                                                                                    var valid9 = _errs50 === errors;
                                                                                                }
                                                                                                else {
                                                                                                    var valid9 = true;
                                                                                                }
                                                                                                if (valid9) {
                                                                                                    if (data13.longitude !== undefined) {
                                                                                                        let data15 = data13.longitude;
                                                                                                        const _errs52 = errors;
                                                                                                        if (!((typeof data15 == "number") && (isFinite(data15)))) {
                                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/longitude", schemaPath: "#/definitions/position/properties/coords/properties/longitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                            return false;
                                                                                                        }
                                                                                                        var valid9 = _errs52 === errors;
                                                                                                    }
                                                                                                    else {
                                                                                                        var valid9 = true;
                                                                                                    }
                                                                                                    if (valid9) {
                                                                                                        if (data13.altitude !== undefined) {
                                                                                                            let data16 = data13.altitude;
                                                                                                            const _errs54 = errors;
                                                                                                            if (!((typeof data16 == "number") && (isFinite(data16)))) {
                                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/altitude", schemaPath: "#/definitions/position/properties/coords/properties/altitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                return false;
                                                                                                            }
                                                                                                            var valid9 = _errs54 === errors;
                                                                                                        }
                                                                                                        else {
                                                                                                            var valid9 = true;
                                                                                                        }
                                                                                                        if (valid9) {
                                                                                                            if (data13.altitudeAccuracy !== undefined) {
                                                                                                                let data17 = data13.altitudeAccuracy;
                                                                                                                const _errs56 = errors;
                                                                                                                if (!((typeof data17 == "number") && (isFinite(data17)))) {
                                                                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/altitudeAccuracy", schemaPath: "#/definitions/position/properties/coords/properties/altitudeAccuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                    return false;
                                                                                                                }
                                                                                                                var valid9 = _errs56 === errors;
                                                                                                            }
                                                                                                            else {
                                                                                                                var valid9 = true;
                                                                                                            }
                                                                                                            if (valid9) {
                                                                                                                if (data13.heading !== undefined) {
                                                                                                                    let data18 = data13.heading;
                                                                                                                    const _errs58 = errors;
                                                                                                                    if (!((typeof data18 == "number") && (isFinite(data18)))) {
                                                                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/heading", schemaPath: "#/definitions/position/properties/coords/properties/heading/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                        return false;
                                                                                                                    }
                                                                                                                    var valid9 = _errs58 === errors;
                                                                                                                }
                                                                                                                else {
                                                                                                                    var valid9 = true;
                                                                                                                }
                                                                                                                if (valid9) {
                                                                                                                    if (data13.speed !== undefined) {
                                                                                                                        let data19 = data13.speed;
                                                                                                                        const _errs60 = errors;
                                                                                                                        if (!((typeof data19 == "number") && (isFinite(data19)))) {
                                                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/speed", schemaPath: "#/definitions/position/properties/coords/properties/speed/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                            return false;
                                                                                                                        }
                                                                                                                        var valid9 = _errs60 === errors;
                                                                                                                    }
                                                                                                                    else {
                                                                                                                        var valid9 = true;
                                                                                                                    }
                                                                                                                    if (valid9) {
                                                                                                                        if (data13.accuracy !== undefined) {
                                                                                                                            let data20 = data13.accuracy;
                                                                                                                            const _errs62 = errors;
                                                                                                                            if (!((typeof data20 == "number") && (isFinite(data20)))) {
                                                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords/accuracy", schemaPath: "#/definitions/position/properties/coords/properties/accuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                                return false;
                                                                                                                            }
                                                                                                                            var valid9 = _errs62 === errors;
                                                                                                                        }
                                                                                                                        else {
                                                                                                                            var valid9 = true;
                                                                                                                        }
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                        else {
                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/position/coords", schemaPath: "#/definitions/position/properties/coords/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                                            return false;
                                                                                        }
                                                                                    }
                                                                                    var valid8 = _errs48 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid8 = true;
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/position", schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                    return false;
                                                                }
                                                            }
                                                            var valid6 = _errs41 === errors;
                                                        }
                                                        else {
                                                            var valid6 = true;
                                                        }
                                                        if (valid6) {
                                                            if (data8.lastSavedPosition !== undefined) {
                                                                let data21 = data8.lastSavedPosition;
                                                                const _errs64 = errors;
                                                                const _errs65 = errors;
                                                                if (errors === _errs65) {
                                                                    if (data21 && typeof data21 == "object" && !Array.isArray(data21)) {
                                                                        let missing3;
                                                                        if (((data21.timestamp === undefined) && (missing3 = "timestamp")) || ((data21.coords === undefined) && (missing3 = "coords"))) {
                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition", schemaPath: "#/definitions/position/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" }];
                                                                            return false;
                                                                        }
                                                                        else {
                                                                            if (data21.timestamp !== undefined) {
                                                                                const _errs67 = errors;
                                                                                if (errors === _errs67) {
                                                                                    if (errors === _errs67) {
                                                                                        if (!(typeof data21.timestamp === "string")) {
                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/timestamp", schemaPath: "#/definitions/position/properties/timestamp/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                            return false;
                                                                                        }
                                                                                    }
                                                                                }
                                                                                var valid11 = _errs67 === errors;
                                                                            }
                                                                            else {
                                                                                var valid11 = true;
                                                                            }
                                                                            if (valid11) {
                                                                                if (data21.mocked !== undefined) {
                                                                                    const _errs69 = errors;
                                                                                    if (typeof data21.mocked !== "boolean") {
                                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/mocked", schemaPath: "#/definitions/position/properties/mocked/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                        return false;
                                                                                    }
                                                                                    var valid11 = _errs69 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid11 = true;
                                                                                }
                                                                                if (valid11) {
                                                                                    if (data21.coords !== undefined) {
                                                                                        let data24 = data21.coords;
                                                                                        const _errs71 = errors;
                                                                                        if (errors === _errs71) {
                                                                                            if (data24 && typeof data24 == "object" && !Array.isArray(data24)) {
                                                                                                let missing4;
                                                                                                if (((data24.latitude === undefined) && (missing4 = "latitude")) || ((data24.longitude === undefined) && (missing4 = "longitude"))) {
                                                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords", schemaPath: "#/definitions/position/properties/coords/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" }];
                                                                                                    return false;
                                                                                                }
                                                                                                else {
                                                                                                    if (data24.latitude !== undefined) {
                                                                                                        let data25 = data24.latitude;
                                                                                                        const _errs73 = errors;
                                                                                                        if (!((typeof data25 == "number") && (isFinite(data25)))) {
                                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/latitude", schemaPath: "#/definitions/position/properties/coords/properties/latitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                            return false;
                                                                                                        }
                                                                                                        var valid12 = _errs73 === errors;
                                                                                                    }
                                                                                                    else {
                                                                                                        var valid12 = true;
                                                                                                    }
                                                                                                    if (valid12) {
                                                                                                        if (data24.longitude !== undefined) {
                                                                                                            let data26 = data24.longitude;
                                                                                                            const _errs75 = errors;
                                                                                                            if (!((typeof data26 == "number") && (isFinite(data26)))) {
                                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/longitude", schemaPath: "#/definitions/position/properties/coords/properties/longitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                return false;
                                                                                                            }
                                                                                                            var valid12 = _errs75 === errors;
                                                                                                        }
                                                                                                        else {
                                                                                                            var valid12 = true;
                                                                                                        }
                                                                                                        if (valid12) {
                                                                                                            if (data24.altitude !== undefined) {
                                                                                                                let data27 = data24.altitude;
                                                                                                                const _errs77 = errors;
                                                                                                                if (!((typeof data27 == "number") && (isFinite(data27)))) {
                                                                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/altitude", schemaPath: "#/definitions/position/properties/coords/properties/altitude/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                    return false;
                                                                                                                }
                                                                                                                var valid12 = _errs77 === errors;
                                                                                                            }
                                                                                                            else {
                                                                                                                var valid12 = true;
                                                                                                            }
                                                                                                            if (valid12) {
                                                                                                                if (data24.altitudeAccuracy !== undefined) {
                                                                                                                    let data28 = data24.altitudeAccuracy;
                                                                                                                    const _errs79 = errors;
                                                                                                                    if (!((typeof data28 == "number") && (isFinite(data28)))) {
                                                                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/altitudeAccuracy", schemaPath: "#/definitions/position/properties/coords/properties/altitudeAccuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                        return false;
                                                                                                                    }
                                                                                                                    var valid12 = _errs79 === errors;
                                                                                                                }
                                                                                                                else {
                                                                                                                    var valid12 = true;
                                                                                                                }
                                                                                                                if (valid12) {
                                                                                                                    if (data24.heading !== undefined) {
                                                                                                                        let data29 = data24.heading;
                                                                                                                        const _errs81 = errors;
                                                                                                                        if (!((typeof data29 == "number") && (isFinite(data29)))) {
                                                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/heading", schemaPath: "#/definitions/position/properties/coords/properties/heading/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                            return false;
                                                                                                                        }
                                                                                                                        var valid12 = _errs81 === errors;
                                                                                                                    }
                                                                                                                    else {
                                                                                                                        var valid12 = true;
                                                                                                                    }
                                                                                                                    if (valid12) {
                                                                                                                        if (data24.speed !== undefined) {
                                                                                                                            let data30 = data24.speed;
                                                                                                                            const _errs83 = errors;
                                                                                                                            if (!((typeof data30 == "number") && (isFinite(data30)))) {
                                                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/speed", schemaPath: "#/definitions/position/properties/coords/properties/speed/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                                return false;
                                                                                                                            }
                                                                                                                            var valid12 = _errs83 === errors;
                                                                                                                        }
                                                                                                                        else {
                                                                                                                            var valid12 = true;
                                                                                                                        }
                                                                                                                        if (valid12) {
                                                                                                                            if (data24.accuracy !== undefined) {
                                                                                                                                let data31 = data24.accuracy;
                                                                                                                                const _errs85 = errors;
                                                                                                                                if (!((typeof data31 == "number") && (isFinite(data31)))) {
                                                                                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords/accuracy", schemaPath: "#/definitions/position/properties/coords/properties/accuracy/type", keyword: "type", params: { type: "number" }, message: "must be number" }];
                                                                                                                                    return false;
                                                                                                                                }
                                                                                                                                var valid12 = _errs85 === errors;
                                                                                                                            }
                                                                                                                            else {
                                                                                                                                var valid12 = true;
                                                                                                                            }
                                                                                                                        }
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                            else {
                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition/coords", schemaPath: "#/definitions/position/properties/coords/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                                                return false;
                                                                                            }
                                                                                        }
                                                                                        var valid11 = _errs71 === errors;
                                                                                    }
                                                                                    else {
                                                                                        var valid11 = true;
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                    else {
                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/lastSavedPosition", schemaPath: "#/definitions/position/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                var valid6 = _errs64 === errors;
                                                            }
                                                            else {
                                                                var valid6 = true;
                                                            }
                                                            if (valid6) {
                                                                if (data8.positionProvider !== undefined) {
                                                                    let data32 = data8.positionProvider;
                                                                    const _errs87 = errors;
                                                                    if (errors === _errs87) {
                                                                        if (data32 && typeof data32 == "object" && !Array.isArray(data32)) {
                                                                            let missing5;
                                                                            if ((data32.locationServicesEnabled === undefined) && (missing5 = "locationServicesEnabled")) {
                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/positionProvider", schemaPath: "#/properties/metadata/properties/positionProvider/required", keyword: "required", params: { missingProperty: missing5 }, message: "must have required property '" + missing5 + "'" }];
                                                                                return false;
                                                                            }
                                                                            else {
                                                                                if (data32.gpsAvailable !== undefined) {
                                                                                    const _errs89 = errors;
                                                                                    if (typeof data32.gpsAvailable !== "boolean") {
                                                                                        validate23.errors = [{ instancePath: instancePath + "/metadata/positionProvider/gpsAvailable", schemaPath: "#/properties/metadata/properties/positionProvider/properties/gpsAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                        return false;
                                                                                    }
                                                                                    var valid13 = _errs89 === errors;
                                                                                }
                                                                                else {
                                                                                    var valid13 = true;
                                                                                }
                                                                                if (valid13) {
                                                                                    if (data32.passiveAvailable !== undefined) {
                                                                                        const _errs91 = errors;
                                                                                        if (typeof data32.passiveAvailable !== "boolean") {
                                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/positionProvider/passiveAvailable", schemaPath: "#/properties/metadata/properties/positionProvider/properties/passiveAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                            return false;
                                                                                        }
                                                                                        var valid13 = _errs91 === errors;
                                                                                    }
                                                                                    else {
                                                                                        var valid13 = true;
                                                                                    }
                                                                                    if (valid13) {
                                                                                        if (data32.locationServicesEnabled !== undefined) {
                                                                                            const _errs93 = errors;
                                                                                            if (typeof data32.locationServicesEnabled !== "boolean") {
                                                                                                validate23.errors = [{ instancePath: instancePath + "/metadata/positionProvider/locationServicesEnabled", schemaPath: "#/properties/metadata/properties/positionProvider/properties/locationServicesEnabled/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                                return false;
                                                                                            }
                                                                                            var valid13 = _errs93 === errors;
                                                                                        }
                                                                                        else {
                                                                                            var valid13 = true;
                                                                                        }
                                                                                        if (valid13) {
                                                                                            if (data32.networkAvailable !== undefined) {
                                                                                                const _errs95 = errors;
                                                                                                if (typeof data32.networkAvailable !== "boolean") {
                                                                                                    validate23.errors = [{ instancePath: instancePath + "/metadata/positionProvider/networkAvailable", schemaPath: "#/properties/metadata/properties/positionProvider/properties/networkAvailable/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                                                                    return false;
                                                                                                }
                                                                                                var valid13 = _errs95 === errors;
                                                                                            }
                                                                                            else {
                                                                                                var valid13 = true;
                                                                                            }
                                                                                        }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                        else {
                                                                            validate23.errors = [{ instancePath: instancePath + "/metadata/positionProvider", schemaPath: "#/properties/metadata/properties/positionProvider/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                            return false;
                                                                        }
                                                                    }
                                                                    var valid6 = _errs87 === errors;
                                                                }
                                                                else {
                                                                    var valid6 = true;
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                validate23.errors = [{ instancePath: instancePath + "/metadata", schemaPath: "#/properties/metadata/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                return false;
                                            }
                                        }
                                        var valid0 = _errs36 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                    if (valid0) {
                                        if (data.presetRef !== undefined) {
                                            let data37 = data.presetRef;
                                            const _errs97 = errors;
                                            if (errors === _errs97) {
                                                if (data37 && typeof data37 == "object" && !Array.isArray(data37)) {
                                                    let missing6;
                                                    if (((data37.docId === undefined) && (missing6 = "docId")) || ((data37.versionId === undefined) && (missing6 = "versionId"))) {
                                                        validate23.errors = [{ instancePath: instancePath + "/presetRef", schemaPath: "#/properties/presetRef/required", keyword: "required", params: { missingProperty: missing6 }, message: "must have required property '" + missing6 + "'" }];
                                                        return false;
                                                    }
                                                    else {
                                                        if (data37.docId !== undefined) {
                                                            let data38 = data37.docId;
                                                            const _errs99 = errors;
                                                            if (errors === _errs99) {
                                                                if (typeof data38 === "string") {
                                                                    if (func2(data38) < 1) {
                                                                        validate23.errors = [{ instancePath: instancePath + "/presetRef/docId", schemaPath: "#/properties/presetRef/properties/docId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                else {
                                                                    validate23.errors = [{ instancePath: instancePath + "/presetRef/docId", schemaPath: "#/properties/presetRef/properties/docId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                    return false;
                                                                }
                                                            }
                                                            var valid14 = _errs99 === errors;
                                                        }
                                                        else {
                                                            var valid14 = true;
                                                        }
                                                        if (valid14) {
                                                            if (data37.versionId !== undefined) {
                                                                let data39 = data37.versionId;
                                                                const _errs101 = errors;
                                                                if (errors === _errs101) {
                                                                    if (typeof data39 === "string") {
                                                                        if (func2(data39) < 1) {
                                                                            validate23.errors = [{ instancePath: instancePath + "/presetRef/versionId", schemaPath: "#/properties/presetRef/properties/versionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                            return false;
                                                                        }
                                                                    }
                                                                    else {
                                                                        validate23.errors = [{ instancePath: instancePath + "/presetRef/versionId", schemaPath: "#/properties/presetRef/properties/versionId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                        return false;
                                                                    }
                                                                }
                                                                var valid14 = _errs101 === errors;
                                                            }
                                                            else {
                                                                var valid14 = true;
                                                            }
                                                        }
                                                    }
                                                }
                                                else {
                                                    validate23.errors = [{ instancePath: instancePath + "/presetRef", schemaPath: "#/properties/presetRef/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                    return false;
                                                }
                                            }
                                            var valid0 = _errs97 === errors;
                                        }
                                        else {
                                            var valid0 = true;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate23.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate23.errors = vErrors; return errors === 0; }
export const icon = validate26;
const schema36 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/icon/v1.json", "title": "Icon", "description": "An Icon represents metadata to retrieve an Icon blob", "type": "object", "definitions": { "size": { "type": "string", "enum": ["size_unspecified", "small", "medium", "large"] }, "blobVersionId": { "description": "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'", "type": "string", "minLength": 1 } }, "properties": { "schemaName": { "description": "Must be `icon`", "type": "string", "const": "icon" }, "name": { "type": "string", "minLength": 1 }, "variants": { "type": "array", "items": { "type": "object", "oneOf": [{ "type": "object", "properties": { "mimeType": { "type": "string", "const": "image/png" }, "size": { "$ref": "#/definitions/size" }, "pixelDensity": { "type": "number", "enum": [1, 2, 3] }, "blobVersionId": { "$ref": "#/definitions/blobVersionId" } }, "required": ["size", "pixelDensity", "blobVersionId", "mimeType"] }, { "type": "object", "properties": { "size": { "$ref": "#/definitions/size" }, "mimeType": { "type": "string", "const": "image/svg+xml" }, "blobVersionId": { "$ref": "#/definitions/blobVersionId" } }, "required": ["size", "blobVersionId", "mimeType"] }] } } }, "required": ["schemaName", "name", "variants"], "additionalProperties": false };
const schema37 = { "type": "string", "enum": ["size_unspecified", "small", "medium", "large"] };
const schema38 = { "description": "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'", "type": "string", "minLength": 1 };
function validate26(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/icon/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if ((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.name === undefined) && (missing0 = "name"))) || ((data.variants === undefined) && (missing0 = "variants"))) {
            validate26.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(((key0 === "schemaName") || (key0 === "name")) || (key0 === "variants"))) {
                    validate26.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate26.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("icon" !== data0) {
                        validate26.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "icon" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.name !== undefined) {
                        let data1 = data.name;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (typeof data1 === "string") {
                                if (func2(data1) < 1) {
                                    validate26.errors = [{ instancePath: instancePath + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                    return false;
                                }
                            }
                            else {
                                validate26.errors = [{ instancePath: instancePath + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.variants !== undefined) {
                            let data2 = data.variants;
                            const _errs6 = errors;
                            if (errors === _errs6) {
                                if (Array.isArray(data2)) {
                                    var valid1 = true;
                                    const len0 = data2.length;
                                    for (let i0 = 0; i0 < len0; i0++) {
                                        let data3 = data2[i0];
                                        const _errs8 = errors;
                                        if (!(data3 && typeof data3 == "object" && !Array.isArray(data3))) {
                                            validate26.errors = [{ instancePath: instancePath + "/variants/" + i0, schemaPath: "#/properties/variants/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                            return false;
                                        }
                                        const _errs10 = errors;
                                        let valid2 = false;
                                        let passing0 = null;
                                        const _errs11 = errors;
                                        if (errors === _errs11) {
                                            if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
                                                let missing1;
                                                if (((((data3.size === undefined) && (missing1 = "size")) || ((data3.pixelDensity === undefined) && (missing1 = "pixelDensity"))) || ((data3.blobVersionId === undefined) && (missing1 = "blobVersionId"))) || ((data3.mimeType === undefined) && (missing1 = "mimeType"))) {
                                                    const err0 = { instancePath: instancePath + "/variants/" + i0, schemaPath: "#/properties/variants/items/oneOf/0/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" };
                                                    if (vErrors === null) {
                                                        vErrors = [err0];
                                                    }
                                                    else {
                                                        vErrors.push(err0);
                                                    }
                                                    errors++;
                                                }
                                                else {
                                                    if (data3.mimeType !== undefined) {
                                                        let data4 = data3.mimeType;
                                                        const _errs13 = errors;
                                                        if (typeof data4 !== "string") {
                                                            const err1 = { instancePath: instancePath + "/variants/" + i0 + "/mimeType", schemaPath: "#/properties/variants/items/oneOf/0/properties/mimeType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                            if (vErrors === null) {
                                                                vErrors = [err1];
                                                            }
                                                            else {
                                                                vErrors.push(err1);
                                                            }
                                                            errors++;
                                                        }
                                                        if ("image/png" !== data4) {
                                                            const err2 = { instancePath: instancePath + "/variants/" + i0 + "/mimeType", schemaPath: "#/properties/variants/items/oneOf/0/properties/mimeType/const", keyword: "const", params: { allowedValue: "image/png" }, message: "must be equal to constant" };
                                                            if (vErrors === null) {
                                                                vErrors = [err2];
                                                            }
                                                            else {
                                                                vErrors.push(err2);
                                                            }
                                                            errors++;
                                                        }
                                                        var valid3 = _errs13 === errors;
                                                    }
                                                    else {
                                                        var valid3 = true;
                                                    }
                                                    if (valid3) {
                                                        if (data3.size !== undefined) {
                                                            let data5 = data3.size;
                                                            const _errs15 = errors;
                                                            if (typeof data5 !== "string") {
                                                                const err3 = { instancePath: instancePath + "/variants/" + i0 + "/size", schemaPath: "#/definitions/size/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err3];
                                                                }
                                                                else {
                                                                    vErrors.push(err3);
                                                                }
                                                                errors++;
                                                            }
                                                            if (!((((data5 === "size_unspecified") || (data5 === "small")) || (data5 === "medium")) || (data5 === "large"))) {
                                                                const err4 = { instancePath: instancePath + "/variants/" + i0 + "/size", schemaPath: "#/definitions/size/enum", keyword: "enum", params: { allowedValues: schema37.enum }, message: "must be equal to one of the allowed values" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err4];
                                                                }
                                                                else {
                                                                    vErrors.push(err4);
                                                                }
                                                                errors++;
                                                            }
                                                            var valid3 = _errs15 === errors;
                                                        }
                                                        else {
                                                            var valid3 = true;
                                                        }
                                                        if (valid3) {
                                                            if (data3.pixelDensity !== undefined) {
                                                                let data6 = data3.pixelDensity;
                                                                const _errs18 = errors;
                                                                if (!((typeof data6 == "number") && (isFinite(data6)))) {
                                                                    const err5 = { instancePath: instancePath + "/variants/" + i0 + "/pixelDensity", schemaPath: "#/properties/variants/items/oneOf/0/properties/pixelDensity/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err5];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err5);
                                                                    }
                                                                    errors++;
                                                                }
                                                                if (!(((data6 === 1) || (data6 === 2)) || (data6 === 3))) {
                                                                    const err6 = { instancePath: instancePath + "/variants/" + i0 + "/pixelDensity", schemaPath: "#/properties/variants/items/oneOf/0/properties/pixelDensity/enum", keyword: "enum", params: { allowedValues: schema36.properties.variants.items.oneOf[0].properties.pixelDensity.enum }, message: "must be equal to one of the allowed values" };
                                                                    if (vErrors === null) {
                                                                        vErrors = [err6];
                                                                    }
                                                                    else {
                                                                        vErrors.push(err6);
                                                                    }
                                                                    errors++;
                                                                }
                                                                var valid3 = _errs18 === errors;
                                                            }
                                                            else {
                                                                var valid3 = true;
                                                            }
                                                            if (valid3) {
                                                                if (data3.blobVersionId !== undefined) {
                                                                    let data7 = data3.blobVersionId;
                                                                    const _errs20 = errors;
                                                                    const _errs21 = errors;
                                                                    if (errors === _errs21) {
                                                                        if (typeof data7 === "string") {
                                                                            if (func2(data7) < 1) {
                                                                                const err7 = { instancePath: instancePath + "/variants/" + i0 + "/blobVersionId", schemaPath: "#/definitions/blobVersionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err7];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err7);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                        }
                                                                        else {
                                                                            const err8 = { instancePath: instancePath + "/variants/" + i0 + "/blobVersionId", schemaPath: "#/definitions/blobVersionId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err8];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err8);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                    }
                                                                    var valid3 = _errs20 === errors;
                                                                }
                                                                else {
                                                                    var valid3 = true;
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                const err9 = { instancePath: instancePath + "/variants/" + i0, schemaPath: "#/properties/variants/items/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                                if (vErrors === null) {
                                                    vErrors = [err9];
                                                }
                                                else {
                                                    vErrors.push(err9);
                                                }
                                                errors++;
                                            }
                                        }
                                        var _valid0 = _errs11 === errors;
                                        if (_valid0) {
                                            valid2 = true;
                                            passing0 = 0;
                                        }
                                        const _errs23 = errors;
                                        if (errors === _errs23) {
                                            if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
                                                let missing2;
                                                if ((((data3.size === undefined) && (missing2 = "size")) || ((data3.blobVersionId === undefined) && (missing2 = "blobVersionId"))) || ((data3.mimeType === undefined) && (missing2 = "mimeType"))) {
                                                    const err10 = { instancePath: instancePath + "/variants/" + i0, schemaPath: "#/properties/variants/items/oneOf/1/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" };
                                                    if (vErrors === null) {
                                                        vErrors = [err10];
                                                    }
                                                    else {
                                                        vErrors.push(err10);
                                                    }
                                                    errors++;
                                                }
                                                else {
                                                    if (data3.size !== undefined) {
                                                        let data8 = data3.size;
                                                        const _errs25 = errors;
                                                        if (typeof data8 !== "string") {
                                                            const err11 = { instancePath: instancePath + "/variants/" + i0 + "/size", schemaPath: "#/definitions/size/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                            if (vErrors === null) {
                                                                vErrors = [err11];
                                                            }
                                                            else {
                                                                vErrors.push(err11);
                                                            }
                                                            errors++;
                                                        }
                                                        if (!((((data8 === "size_unspecified") || (data8 === "small")) || (data8 === "medium")) || (data8 === "large"))) {
                                                            const err12 = { instancePath: instancePath + "/variants/" + i0 + "/size", schemaPath: "#/definitions/size/enum", keyword: "enum", params: { allowedValues: schema37.enum }, message: "must be equal to one of the allowed values" };
                                                            if (vErrors === null) {
                                                                vErrors = [err12];
                                                            }
                                                            else {
                                                                vErrors.push(err12);
                                                            }
                                                            errors++;
                                                        }
                                                        var valid6 = _errs25 === errors;
                                                    }
                                                    else {
                                                        var valid6 = true;
                                                    }
                                                    if (valid6) {
                                                        if (data3.mimeType !== undefined) {
                                                            let data9 = data3.mimeType;
                                                            const _errs28 = errors;
                                                            if (typeof data9 !== "string") {
                                                                const err13 = { instancePath: instancePath + "/variants/" + i0 + "/mimeType", schemaPath: "#/properties/variants/items/oneOf/1/properties/mimeType/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err13];
                                                                }
                                                                else {
                                                                    vErrors.push(err13);
                                                                }
                                                                errors++;
                                                            }
                                                            if ("image/svg+xml" !== data9) {
                                                                const err14 = { instancePath: instancePath + "/variants/" + i0 + "/mimeType", schemaPath: "#/properties/variants/items/oneOf/1/properties/mimeType/const", keyword: "const", params: { allowedValue: "image/svg+xml" }, message: "must be equal to constant" };
                                                                if (vErrors === null) {
                                                                    vErrors = [err14];
                                                                }
                                                                else {
                                                                    vErrors.push(err14);
                                                                }
                                                                errors++;
                                                            }
                                                            var valid6 = _errs28 === errors;
                                                        }
                                                        else {
                                                            var valid6 = true;
                                                        }
                                                        if (valid6) {
                                                            if (data3.blobVersionId !== undefined) {
                                                                let data10 = data3.blobVersionId;
                                                                const _errs30 = errors;
                                                                const _errs31 = errors;
                                                                if (errors === _errs31) {
                                                                    if (typeof data10 === "string") {
                                                                        if (func2(data10) < 1) {
                                                                            const err15 = { instancePath: instancePath + "/variants/" + i0 + "/blobVersionId", schemaPath: "#/definitions/blobVersionId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                                                                            if (vErrors === null) {
                                                                                vErrors = [err15];
                                                                            }
                                                                            else {
                                                                                vErrors.push(err15);
                                                                            }
                                                                            errors++;
                                                                        }
                                                                    }
                                                                    else {
                                                                        const err16 = { instancePath: instancePath + "/variants/" + i0 + "/blobVersionId", schemaPath: "#/definitions/blobVersionId/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                        if (vErrors === null) {
                                                                            vErrors = [err16];
                                                                        }
                                                                        else {
                                                                            vErrors.push(err16);
                                                                        }
                                                                        errors++;
                                                                    }
                                                                }
                                                                var valid6 = _errs30 === errors;
                                                            }
                                                            else {
                                                                var valid6 = true;
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            else {
                                                const err17 = { instancePath: instancePath + "/variants/" + i0, schemaPath: "#/properties/variants/items/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                                                if (vErrors === null) {
                                                    vErrors = [err17];
                                                }
                                                else {
                                                    vErrors.push(err17);
                                                }
                                                errors++;
                                            }
                                        }
                                        var _valid0 = _errs23 === errors;
                                        if (_valid0 && valid2) {
                                            valid2 = false;
                                            passing0 = [passing0, 1];
                                        }
                                        else {
                                            if (_valid0) {
                                                valid2 = true;
                                                passing0 = 1;
                                            }
                                        }
                                        if (!valid2) {
                                            const err18 = { instancePath: instancePath + "/variants/" + i0, schemaPath: "#/properties/variants/items/oneOf", keyword: "oneOf", params: { passingSchemas: passing0 }, message: "must match exactly one schema in oneOf" };
                                            if (vErrors === null) {
                                                vErrors = [err18];
                                            }
                                            else {
                                                vErrors.push(err18);
                                            }
                                            errors++;
                                            validate26.errors = vErrors;
                                            return false;
                                        }
                                        else {
                                            errors = _errs10;
                                            if (vErrors !== null) {
                                                if (_errs10) {
                                                    vErrors.length = _errs10;
                                                }
                                                else {
                                                    vErrors = null;
                                                }
                                            }
                                        }
                                        var valid1 = _errs8 === errors;
                                        if (!valid1) {
                                            break;
                                        }
                                    }
                                }
                                else {
                                    validate26.errors = [{ instancePath: instancePath + "/variants", schemaPath: "#/properties/variants/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                    return false;
                                }
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                    }
                }
            }
        }
    }
    else {
        validate26.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate26.errors = vErrors; return errors === 0; }
export const field = validate27;
const schema41 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/field/v1.json", "title": "Field", "description": "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.", "type": "object", "properties": { "schemaName": { "description": "Must be `field`", "type": "string", "const": "field" }, "tagKey": { "description": "They key in a tags object that this field applies to", "type": "string", "minLength": 1 }, "type": { "description": "Type of field - defines how the field is displayed to the user.", "type": "string", "meta:enum": { "type_unspecified": "for backwards compatibility, unspecified type of appearance", "text": "Freeform text field", "number": "Allows only numbers", "selectOne": "Select one item from a list of pre-defined options", "selectMultiple": "Select any number of items from a list of pre-defined options", "date": "Allows Dates encoded as ISO strings" }, "enum": ["type_unspecified", "text", "number", "selectOne", "selectMultiple", "date", "UNRECOGNIZED"] }, "label": { "description": "Default language label for the form field label", "type": "string", "minLength": 1 }, "appearance": { "description": "For text fields, display as a single-line or multi-line field", "type": "string", "meta:enum": { "appearance_unspecified": "for backwards compatibility, unspecified type of appearance", "singleline": "Text will be cut-off if more than one line", "multiline": "Text will wrap to multiple lines within text field" }, "enum": ["appearance_unspecified", "singleline", "multiline", "UNRECOGNIZED"], "default": "multiline" }, "snakeCase": { "description": "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)", "type": "boolean", "default": false }, "options": { "description": "List of options the user can select for single- or multi-select fields", "type": "array", "items": { "type": "object", "properties": { "label": { "type": "string", "minLength": 1 }, "value": { "anyOf": [{ "type": "string" }, { "type": "boolean" }, { "type": "number" }, { "type": "null" }] } }, "required": ["label", "value"] } }, "universal": { "description": "If true, this field will appear in the Add Field list for all presets", "type": "boolean", "default": false }, "placeholder": { "description": "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.", "type": "string" }, "helperText": { "description": "Additional context about the field, e.g. hints about how to answer the question.", "type": "string" } }, "required": ["tagKey", "type", "label", "schemaName"], "additionalProperties": false };
function validate27(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/field/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((data.tagKey === undefined) && (missing0 = "tagKey")) || ((data.type === undefined) && (missing0 = "type"))) || ((data.label === undefined) && (missing0 = "label"))) || ((data.schemaName === undefined) && (missing0 = "schemaName"))) {
            validate27.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!(func19.call(schema41.properties, key0))) {
                    validate27.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate27.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("field" !== data0) {
                        validate27.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "field" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.tagKey !== undefined) {
                        let data1 = data.tagKey;
                        const _errs4 = errors;
                        if (errors === _errs4) {
                            if (typeof data1 === "string") {
                                if (func2(data1) < 1) {
                                    validate27.errors = [{ instancePath: instancePath + "/tagKey", schemaPath: "#/properties/tagKey/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                    return false;
                                }
                            }
                            else {
                                validate27.errors = [{ instancePath: instancePath + "/tagKey", schemaPath: "#/properties/tagKey/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.type !== undefined) {
                            let data2 = data.type;
                            const _errs6 = errors;
                            if (typeof data2 !== "string") {
                                validate27.errors = [{ instancePath: instancePath + "/type", schemaPath: "#/properties/type/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                            if (!(((((((data2 === "type_unspecified") || (data2 === "text")) || (data2 === "number")) || (data2 === "selectOne")) || (data2 === "selectMultiple")) || (data2 === "date")) || (data2 === "UNRECOGNIZED"))) {
                                validate27.errors = [{ instancePath: instancePath + "/type", schemaPath: "#/properties/type/enum", keyword: "enum", params: { allowedValues: schema41.properties.type.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.label !== undefined) {
                                let data3 = data.label;
                                const _errs8 = errors;
                                if (errors === _errs8) {
                                    if (typeof data3 === "string") {
                                        if (func2(data3) < 1) {
                                            validate27.errors = [{ instancePath: instancePath + "/label", schemaPath: "#/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                            return false;
                                        }
                                    }
                                    else {
                                        validate27.errors = [{ instancePath: instancePath + "/label", schemaPath: "#/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.appearance !== undefined) {
                                    let data4 = data.appearance;
                                    const _errs10 = errors;
                                    if (typeof data4 !== "string") {
                                        validate27.errors = [{ instancePath: instancePath + "/appearance", schemaPath: "#/properties/appearance/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                    }
                                    if (!((((data4 === "appearance_unspecified") || (data4 === "singleline")) || (data4 === "multiline")) || (data4 === "UNRECOGNIZED"))) {
                                        validate27.errors = [{ instancePath: instancePath + "/appearance", schemaPath: "#/properties/appearance/enum", keyword: "enum", params: { allowedValues: schema41.properties.appearance.enum }, message: "must be equal to one of the allowed values" }];
                                        return false;
                                    }
                                    var valid0 = _errs10 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                                if (valid0) {
                                    if (data.snakeCase !== undefined) {
                                        const _errs12 = errors;
                                        if (typeof data.snakeCase !== "boolean") {
                                            validate27.errors = [{ instancePath: instancePath + "/snakeCase", schemaPath: "#/properties/snakeCase/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                            return false;
                                        }
                                        var valid0 = _errs12 === errors;
                                    }
                                    else {
                                        var valid0 = true;
                                    }
                                    if (valid0) {
                                        if (data.options !== undefined) {
                                            let data6 = data.options;
                                            const _errs14 = errors;
                                            if (errors === _errs14) {
                                                if (Array.isArray(data6)) {
                                                    var valid1 = true;
                                                    const len0 = data6.length;
                                                    for (let i0 = 0; i0 < len0; i0++) {
                                                        let data7 = data6[i0];
                                                        const _errs16 = errors;
                                                        if (errors === _errs16) {
                                                            if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
                                                                let missing1;
                                                                if (((data7.label === undefined) && (missing1 = "label")) || ((data7.value === undefined) && (missing1 = "value"))) {
                                                                    validate27.errors = [{ instancePath: instancePath + "/options/" + i0, schemaPath: "#/properties/options/items/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                                                    return false;
                                                                }
                                                                else {
                                                                    if (data7.label !== undefined) {
                                                                        let data8 = data7.label;
                                                                        const _errs18 = errors;
                                                                        if (errors === _errs18) {
                                                                            if (typeof data8 === "string") {
                                                                                if (func2(data8) < 1) {
                                                                                    validate27.errors = [{ instancePath: instancePath + "/options/" + i0 + "/label", schemaPath: "#/properties/options/items/properties/label/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                                                    return false;
                                                                                }
                                                                            }
                                                                            else {
                                                                                validate27.errors = [{ instancePath: instancePath + "/options/" + i0 + "/label", schemaPath: "#/properties/options/items/properties/label/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                                                return false;
                                                                            }
                                                                        }
                                                                        var valid2 = _errs18 === errors;
                                                                    }
                                                                    else {
                                                                        var valid2 = true;
                                                                    }
                                                                    if (valid2) {
                                                                        if (data7.value !== undefined) {
                                                                            let data9 = data7.value;
                                                                            const _errs20 = errors;
                                                                            const _errs21 = errors;
                                                                            let valid3 = false;
                                                                            const _errs22 = errors;
                                                                            if (typeof data9 !== "string") {
                                                                                const err0 = { instancePath: instancePath + "/options/" + i0 + "/value", schemaPath: "#/properties/options/items/properties/value/anyOf/0/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err0];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err0);
                                                                                }
                                                                                errors++;
                                                                            }
                                                                            var _valid0 = _errs22 === errors;
                                                                            valid3 = valid3 || _valid0;
                                                                            if (!valid3) {
                                                                                const _errs24 = errors;
                                                                                if (typeof data9 !== "boolean") {
                                                                                    const err1 = { instancePath: instancePath + "/options/" + i0 + "/value", schemaPath: "#/properties/options/items/properties/value/anyOf/1/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                                                                                    if (vErrors === null) {
                                                                                        vErrors = [err1];
                                                                                    }
                                                                                    else {
                                                                                        vErrors.push(err1);
                                                                                    }
                                                                                    errors++;
                                                                                }
                                                                                var _valid0 = _errs24 === errors;
                                                                                valid3 = valid3 || _valid0;
                                                                                if (!valid3) {
                                                                                    const _errs26 = errors;
                                                                                    if (!((typeof data9 == "number") && (isFinite(data9)))) {
                                                                                        const err2 = { instancePath: instancePath + "/options/" + i0 + "/value", schemaPath: "#/properties/options/items/properties/value/anyOf/2/type", keyword: "type", params: { type: "number" }, message: "must be number" };
                                                                                        if (vErrors === null) {
                                                                                            vErrors = [err2];
                                                                                        }
                                                                                        else {
                                                                                            vErrors.push(err2);
                                                                                        }
                                                                                        errors++;
                                                                                    }
                                                                                    var _valid0 = _errs26 === errors;
                                                                                    valid3 = valid3 || _valid0;
                                                                                    if (!valid3) {
                                                                                        const _errs28 = errors;
                                                                                        if (data9 !== null) {
                                                                                            const err3 = { instancePath: instancePath + "/options/" + i0 + "/value", schemaPath: "#/properties/options/items/properties/value/anyOf/3/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                                                                            if (vErrors === null) {
                                                                                                vErrors = [err3];
                                                                                            }
                                                                                            else {
                                                                                                vErrors.push(err3);
                                                                                            }
                                                                                            errors++;
                                                                                        }
                                                                                        var _valid0 = _errs28 === errors;
                                                                                        valid3 = valid3 || _valid0;
                                                                                    }
                                                                                }
                                                                            }
                                                                            if (!valid3) {
                                                                                const err4 = { instancePath: instancePath + "/options/" + i0 + "/value", schemaPath: "#/properties/options/items/properties/value/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                                                                if (vErrors === null) {
                                                                                    vErrors = [err4];
                                                                                }
                                                                                else {
                                                                                    vErrors.push(err4);
                                                                                }
                                                                                errors++;
                                                                                validate27.errors = vErrors;
                                                                                return false;
                                                                            }
                                                                            else {
                                                                                errors = _errs21;
                                                                                if (vErrors !== null) {
                                                                                    if (_errs21) {
                                                                                        vErrors.length = _errs21;
                                                                                    }
                                                                                    else {
                                                                                        vErrors = null;
                                                                                    }
                                                                                }
                                                                            }
                                                                            var valid2 = _errs20 === errors;
                                                                        }
                                                                        else {
                                                                            var valid2 = true;
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                            else {
                                                                validate27.errors = [{ instancePath: instancePath + "/options/" + i0, schemaPath: "#/properties/options/items/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                                                return false;
                                                            }
                                                        }
                                                        var valid1 = _errs16 === errors;
                                                        if (!valid1) {
                                                            break;
                                                        }
                                                    }
                                                }
                                                else {
                                                    validate27.errors = [{ instancePath: instancePath + "/options", schemaPath: "#/properties/options/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
                                                    return false;
                                                }
                                            }
                                            var valid0 = _errs14 === errors;
                                        }
                                        else {
                                            var valid0 = true;
                                        }
                                        if (valid0) {
                                            if (data.universal !== undefined) {
                                                const _errs30 = errors;
                                                if (typeof data.universal !== "boolean") {
                                                    validate27.errors = [{ instancePath: instancePath + "/universal", schemaPath: "#/properties/universal/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }];
                                                    return false;
                                                }
                                                var valid0 = _errs30 === errors;
                                            }
                                            else {
                                                var valid0 = true;
                                            }
                                            if (valid0) {
                                                if (data.placeholder !== undefined) {
                                                    const _errs32 = errors;
                                                    if (typeof data.placeholder !== "string") {
                                                        validate27.errors = [{ instancePath: instancePath + "/placeholder", schemaPath: "#/properties/placeholder/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                    }
                                                    var valid0 = _errs32 === errors;
                                                }
                                                else {
                                                    var valid0 = true;
                                                }
                                                if (valid0) {
                                                    if (data.helperText !== undefined) {
                                                        const _errs34 = errors;
                                                        if (typeof data.helperText !== "string") {
                                                            validate27.errors = [{ instancePath: instancePath + "/helperText", schemaPath: "#/properties/helperText/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                            return false;
                                                        }
                                                        var valid0 = _errs34 === errors;
                                                    }
                                                    else {
                                                        var valid0 = true;
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate27.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate27.errors = vErrors; return errors === 0; }
export const deviceInfo = validate28;
const schema42 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/deviceInfo/v1.json", "title": "DeviceInfo", "type": "object", "properties": { "schemaName": { "type": "string", "const": "deviceInfo" }, "name": { "type": "string", "description": "Name of the device" }, "deviceType": { "type": "string", "enum": ["device_type_unspecified", "mobile", "tablet", "desktop", "selfHostedServer", "UNRECOGNIZED"], "description": "Type of device" }, "selfHostedServerDetails": { "type": "object", "properties": { "baseUrl": { "description": "base URL for the server", "type": "string", "minLength": 1 } }, "required": ["baseUrl"] } }, "required": ["schemaName", "name", "deviceType"], "additionalProperties": false };
function validate28(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/deviceInfo/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if ((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.name === undefined) && (missing0 = "name"))) || ((data.deviceType === undefined) && (missing0 = "deviceType"))) {
            validate28.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            const _errs1 = errors;
            for (const key0 in data) {
                if (!((((key0 === "schemaName") || (key0 === "name")) || (key0 === "deviceType")) || (key0 === "selfHostedServerDetails"))) {
                    validate28.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
                    return false;
                    break;
                }
            }
            if (_errs1 === errors) {
                if (data.schemaName !== undefined) {
                    let data0 = data.schemaName;
                    const _errs2 = errors;
                    if (typeof data0 !== "string") {
                        validate28.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                        return false;
                    }
                    if ("deviceInfo" !== data0) {
                        validate28.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "deviceInfo" }, message: "must be equal to constant" }];
                        return false;
                    }
                    var valid0 = _errs2 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.name !== undefined) {
                        const _errs4 = errors;
                        if (typeof data.name !== "string") {
                            validate28.errors = [{ instancePath: instancePath + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                        }
                        var valid0 = _errs4 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.deviceType !== undefined) {
                            let data2 = data.deviceType;
                            const _errs6 = errors;
                            if (typeof data2 !== "string") {
                                validate28.errors = [{ instancePath: instancePath + "/deviceType", schemaPath: "#/properties/deviceType/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                            if (!((((((data2 === "device_type_unspecified") || (data2 === "mobile")) || (data2 === "tablet")) || (data2 === "desktop")) || (data2 === "selfHostedServer")) || (data2 === "UNRECOGNIZED"))) {
                                validate28.errors = [{ instancePath: instancePath + "/deviceType", schemaPath: "#/properties/deviceType/enum", keyword: "enum", params: { allowedValues: schema42.properties.deviceType.enum }, message: "must be equal to one of the allowed values" }];
                                return false;
                            }
                            var valid0 = _errs6 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.selfHostedServerDetails !== undefined) {
                                let data3 = data.selfHostedServerDetails;
                                const _errs8 = errors;
                                if (errors === _errs8) {
                                    if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
                                        let missing1;
                                        if ((data3.baseUrl === undefined) && (missing1 = "baseUrl")) {
                                            validate28.errors = [{ instancePath: instancePath + "/selfHostedServerDetails", schemaPath: "#/properties/selfHostedServerDetails/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" }];
                                            return false;
                                        }
                                        else {
                                            if (data3.baseUrl !== undefined) {
                                                let data4 = data3.baseUrl;
                                                const _errs10 = errors;
                                                if (errors === _errs10) {
                                                    if (typeof data4 === "string") {
                                                        if (func2(data4) < 1) {
                                                            validate28.errors = [{ instancePath: instancePath + "/selfHostedServerDetails/baseUrl", schemaPath: "#/properties/selfHostedServerDetails/properties/baseUrl/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                            return false;
                                                        }
                                                    }
                                                    else {
                                                        validate28.errors = [{ instancePath: instancePath + "/selfHostedServerDetails/baseUrl", schemaPath: "#/properties/selfHostedServerDetails/properties/baseUrl/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                                        return false;
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    else {
                                        validate28.errors = [{ instancePath: instancePath + "/selfHostedServerDetails", schemaPath: "#/properties/selfHostedServerDetails/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs8 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate28.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate28.errors = vErrors; return errors === 0; }
export const coreOwnership = validate29;
const schema43 = { "$schema": "http://json-schema.org/draft-07/schema#", "$id": "http://mapeo.world/schemas/coreOwnership/v1.json", "title": "CoreOwnership", "description": "Which cores belong to which identity key?", "type": "object", "properties": { "schemaName": { "type": "string", "const": "coreOwnership" }, "authCoreId": { "type": "string", "description": "Hex-encoded key of auth store writer core", "minLength": 1 }, "configCoreId": { "type": "string", "description": "Hex-encoded key of config store writer core", "minLength": 1 }, "dataCoreId": { "type": "string", "description": "Hex-encoded key of data store writer core", "minLength": 1 }, "blobCoreId": { "type": "string", "description": "Hex-encoded key of blob store writer core", "minLength": 1 }, "blobIndexCoreId": { "type": "string", "description": "Hex-encoded key of blobIndex store writer core", "minLength": 1 } }, "required": ["schemaName", "authCoreId", "configCoreId", "dataCoreId", "blobCoreId", "blobIndexCoreId"] };
function validate29(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) { /*# sourceURL="http://mapeo.world/schemas/coreOwnership/v1.json" */ ; let vErrors = null; let errors = 0; if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing0;
        if (((((((data.schemaName === undefined) && (missing0 = "schemaName")) || ((data.authCoreId === undefined) && (missing0 = "authCoreId"))) || ((data.configCoreId === undefined) && (missing0 = "configCoreId"))) || ((data.dataCoreId === undefined) && (missing0 = "dataCoreId"))) || ((data.blobCoreId === undefined) && (missing0 = "blobCoreId"))) || ((data.blobIndexCoreId === undefined) && (missing0 = "blobIndexCoreId"))) {
            validate29.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
            return false;
        }
        else {
            if (data.schemaName !== undefined) {
                let data0 = data.schemaName;
                const _errs1 = errors;
                if (typeof data0 !== "string") {
                    validate29.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                    return false;
                }
                if ("coreOwnership" !== data0) {
                    validate29.errors = [{ instancePath: instancePath + "/schemaName", schemaPath: "#/properties/schemaName/const", keyword: "const", params: { allowedValue: "coreOwnership" }, message: "must be equal to constant" }];
                    return false;
                }
                var valid0 = _errs1 === errors;
            }
            else {
                var valid0 = true;
            }
            if (valid0) {
                if (data.authCoreId !== undefined) {
                    let data1 = data.authCoreId;
                    const _errs3 = errors;
                    if (errors === _errs3) {
                        if (typeof data1 === "string") {
                            if (func2(data1) < 1) {
                                validate29.errors = [{ instancePath: instancePath + "/authCoreId", schemaPath: "#/properties/authCoreId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                return false;
                            }
                        }
                        else {
                            validate29.errors = [{ instancePath: instancePath + "/authCoreId", schemaPath: "#/properties/authCoreId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                            return false;
                        }
                    }
                    var valid0 = _errs3 === errors;
                }
                else {
                    var valid0 = true;
                }
                if (valid0) {
                    if (data.configCoreId !== undefined) {
                        let data2 = data.configCoreId;
                        const _errs5 = errors;
                        if (errors === _errs5) {
                            if (typeof data2 === "string") {
                                if (func2(data2) < 1) {
                                    validate29.errors = [{ instancePath: instancePath + "/configCoreId", schemaPath: "#/properties/configCoreId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                    return false;
                                }
                            }
                            else {
                                validate29.errors = [{ instancePath: instancePath + "/configCoreId", schemaPath: "#/properties/configCoreId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                return false;
                            }
                        }
                        var valid0 = _errs5 === errors;
                    }
                    else {
                        var valid0 = true;
                    }
                    if (valid0) {
                        if (data.dataCoreId !== undefined) {
                            let data3 = data.dataCoreId;
                            const _errs7 = errors;
                            if (errors === _errs7) {
                                if (typeof data3 === "string") {
                                    if (func2(data3) < 1) {
                                        validate29.errors = [{ instancePath: instancePath + "/dataCoreId", schemaPath: "#/properties/dataCoreId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                        return false;
                                    }
                                }
                                else {
                                    validate29.errors = [{ instancePath: instancePath + "/dataCoreId", schemaPath: "#/properties/dataCoreId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                    return false;
                                }
                            }
                            var valid0 = _errs7 === errors;
                        }
                        else {
                            var valid0 = true;
                        }
                        if (valid0) {
                            if (data.blobCoreId !== undefined) {
                                let data4 = data.blobCoreId;
                                const _errs9 = errors;
                                if (errors === _errs9) {
                                    if (typeof data4 === "string") {
                                        if (func2(data4) < 1) {
                                            validate29.errors = [{ instancePath: instancePath + "/blobCoreId", schemaPath: "#/properties/blobCoreId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                            return false;
                                        }
                                    }
                                    else {
                                        validate29.errors = [{ instancePath: instancePath + "/blobCoreId", schemaPath: "#/properties/blobCoreId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                        return false;
                                    }
                                }
                                var valid0 = _errs9 === errors;
                            }
                            else {
                                var valid0 = true;
                            }
                            if (valid0) {
                                if (data.blobIndexCoreId !== undefined) {
                                    let data5 = data.blobIndexCoreId;
                                    const _errs11 = errors;
                                    if (errors === _errs11) {
                                        if (typeof data5 === "string") {
                                            if (func2(data5) < 1) {
                                                validate29.errors = [{ instancePath: instancePath + "/blobIndexCoreId", schemaPath: "#/properties/blobIndexCoreId/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" }];
                                                return false;
                                            }
                                        }
                                        else {
                                            validate29.errors = [{ instancePath: instancePath + "/blobIndexCoreId", schemaPath: "#/properties/blobIndexCoreId/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                                            return false;
                                        }
                                    }
                                    var valid0 = _errs11 === errors;
                                }
                                else {
                                    var valid0 = true;
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else {
        validate29.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
        return false;
    }
} validate29.errors = vErrors; return errors === 0; }
