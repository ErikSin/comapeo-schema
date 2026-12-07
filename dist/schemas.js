export const docSchemas = {
    "translation": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/translation/v1.json",
        "description": "A translation is a translated message in a single language for a string property/field of any Mapeo record type",
        "title": "translation",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "translation"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "docRef": {
                "type": "object",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            },
            "docRefType": {
                "description": "type of the element that this translation references",
                "type": "string",
                "enum": [
                    "type_unspecified",
                    "deviceInfo",
                    "preset",
                    "field",
                    "observation",
                    "projectSettings",
                    "role",
                    "track",
                    "UNRECOGNIZED"
                ]
            },
            "propertyRef": {
                "type": "string",
                "description": "identifier for translated field/property in dot-prop notation",
                "minLength": 1
            },
            "languageCode": {
                "type": "string",
                "description": "three-letter ISO 169-3 language code",
                "minLength": 1,
                "maxLength": 3
            },
            "regionCode": {
                "type": "string",
                "description": "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions",
                "minLength": 2,
                "maxLength": 3
            },
            "message": {
                "type": "string",
                "description": "the translated string"
            }
        },
        "required": [
            "schemaName",
            "docRef",
            "docRefType",
            "propertyRef",
            "languageCode",
            "message",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "track": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/track/v1.json",
        "title": "Track",
        "description": "A track is a recording of positions over time, with associated tags, similar to an observation",
        "definitions": {
            "position": {
                "description": "Position details",
                "type": "object",
                "required": [
                    "timestamp",
                    "mocked",
                    "coords"
                ],
                "properties": {
                    "timestamp": {
                        "description": "Timestamp (ISO date string) of when the current position was obtained",
                        "type": "string",
                        "format": "date-time"
                    },
                    "mocked": {
                        "description": "`true` if the position was mocked",
                        "type": "boolean",
                        "default": false
                    },
                    "coords": {
                        "description": "Position details, should be self explanatory. Units in meters",
                        "type": "object",
                        "required": [
                            "latitude",
                            "longitude"
                        ],
                        "properties": {
                            "latitude": {
                                "type": "number"
                            },
                            "longitude": {
                                "type": "number"
                            },
                            "altitude": {
                                "type": "number"
                            },
                            "heading": {
                                "type": "number"
                            },
                            "speed": {
                                "type": "number"
                            },
                            "accuracy": {
                                "type": "number"
                            }
                        }
                    }
                }
            }
        },
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `track`",
                "type": "string",
                "const": "track"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "locations": {
                "type": "array",
                "description": "Array of positions along the track",
                "items": {
                    "$ref": "#/definitions/position"
                },
                "minItems": 2
            },
            "observationRefs": {
                "type": "array",
                "description": "References to any observations that this track is related to.",
                "items": {
                    "type": "object",
                    "properties": {
                        "docId": {
                            "description": "hex-encoded id of the element that this track references",
                            "type": "string",
                            "minLength": 1
                        },
                        "versionId": {
                            "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                            "type": "string",
                            "minLength": 1
                        }
                    },
                    "required": [
                        "docId",
                        "versionId"
                    ]
                }
            },
            "tags": {
                "type": "object",
                "description": "User-defined key-value pairs relevant to this track",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "presetRef": {
                "type": "object",
                "description": "References to the preset that this track is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this track references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            }
        },
        "required": [
            "schemaName",
            "locations",
            "tags",
            "observationRefs",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "todo": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/todo/v1.json",
        "title": "Todo",
        "description": "A to-do item within a project",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `todo`",
                "type": "string",
                "const": "todo"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "title": {
                "type": "string",
                "description": "The to-do item's title",
                "minLength": 1
            },
            "done": {
                "type": "boolean",
                "description": "Whether the to-do item has been completed"
            },
            "notes": {
                "type": "string",
                "description": "Optional free-form notes"
            },
            "dueDate": {
                "type": "string",
                "format": "date-time",
                "description": "Optional due date"
            }
        },
        "required": [
            "schemaName",
            "title",
            "done",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "role": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/role/v1.json",
        "title": "Role",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "role"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "roleId": {
                "type": "string",
                "description": "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record",
                "minLength": 1
            },
            "fromIndex": {
                "type": "integer",
                "minimum": 0,
                "description": "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role."
            },
            "reason": {
                "type": "string",
                "description": "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator"
            }
        },
        "required": [
            "schemaName",
            "roleId",
            "fromIndex",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "remoteDetectionAlert": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/remoteDetectionAlert/v1.json",
        "title": "RemoteDetectionAlert",
        "description": "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `remoteDetectionAlert`",
                "type": "string",
                "const": "remoteDetectionAlert"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "detectionDateStart": {
                "type": "string",
                "format": "date-time",
                "description": "Timestamp of when the detected alert started"
            },
            "detectionDateEnd": {
                "type": "string",
                "format": "date-time",
                "description": "Timestamp of when the detected alert ended"
            },
            "sourceId": {
                "type": "string",
                "description": "unique string identifiying this alert, different from the `docId`"
            },
            "metadata": {
                "type": "object",
                "description": "Additional metadata related to this alert. It is a map from a string to any element (including lists)",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "geometry": {
                "$ref": "http://comapeo.app/schemas/shared/geometry.json"
            }
        },
        "required": [
            "schemaName",
            "detectionDateStart",
            "detectionDateEnd",
            "sourceId",
            "metadata",
            "geometry",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "projectSettings": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/project/v1.json",
        "title": "ProjectSettings",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `project`",
                "type": "string",
                "const": "projectSettings"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "description": "name of the project",
                "type": "string"
            },
            "projectDescription": {
                "description": "description of the project",
                "type": "string"
            },
            "projectColor": {
                "description": "color associated with a project represented in 24 bit (#rrggbb)",
                "type": "string",
                "pattern": "^#[a-fA-F0-9]{6}$"
            },
            "sendStats": {
                "description": "Flag to toggle project stats collection / reporting",
                "type": "boolean"
            },
            "defaultPresets": {
                "type": "object",
                "properties": {
                    "point": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "area": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "vertex": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "line": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "relation": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    }
                },
                "required": [
                    "point",
                    "area",
                    "vertex",
                    "line",
                    "relation"
                ],
                "additionalProperties": false
            },
            "configMetadata": {
                "type": "object",
                "properties": {
                    "name": {
                        "type": "string",
                        "description": "Name of the configuration"
                    },
                    "buildDate": {
                        "type": "string",
                        "format": "date-time",
                        "description": "RFC3339-formatted datetime of when the configuration was built"
                    },
                    "importDate": {
                        "type": "string",
                        "format": "date-time",
                        "description": "RFC3339-formatted datetime of when the configuration was imported to the project"
                    },
                    "fileVersion": {
                        "type": "string",
                        "description": "version of the configuration file format as comver (MAJOR.MINOR)"
                    }
                },
                "additionalProperties": false,
                "required": [
                    "name",
                    "buildDate",
                    "importDate",
                    "fileVersion"
                ]
            }
        },
        "required": [
            "schemaName",
            "sendStats",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "preset": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/preset/v1.json",
        "title": "Preset",
        "description": "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.",
        "definitions": {
            "tags": {
                "type": "object",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            }
        },
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `preset`",
                "type": "string",
                "const": "preset"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "description": "Name for the feature in default language.",
                "type": "string"
            },
            "geometry": {
                "description": "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string",
                    "enum": [
                        "point",
                        "vertex",
                        "line",
                        "area",
                        "relation"
                    ]
                }
            },
            "tags": {
                "description": "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.",
                "$ref": "#/definitions/tags"
            },
            "addTags": {
                "description": "Tags that are added when changing to the preset (default is the same value as 'tags')",
                "$ref": "#/definitions/tags"
            },
            "removeTags": {
                "description": "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')",
                "$ref": "#/definitions/tags"
            },
            "fieldRefs": {
                "type": "array",
                "description": "References to any fields that this preset is related to.",
                "items": {
                    "type": "object",
                    "properties": {
                        "docId": {
                            "description": "hex-encoded id of the element that this observation references",
                            "type": "string",
                            "minLength": 1
                        },
                        "versionId": {
                            "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                            "type": "string",
                            "minLength": 1
                        }
                    },
                    "required": [
                        "docId",
                        "versionId"
                    ]
                }
            },
            "iconRef": {
                "type": "object",
                "description": "References to the icon that this preset is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            },
            "terms": {
                "description": "Synonyms or related terms (used for search)",
                "type": "array",
                "items": {
                    "type": "string"
                }
            },
            "color": {
                "description": "string representation of a color in 24 bit (#rrggbb)",
                "type": "string",
                "pattern": "^#[a-fA-F0-9]{6}$"
            }
        },
        "required": [
            "name",
            "geometry",
            "tags",
            "addTags",
            "removeTags",
            "fieldRefs",
            "schemaName",
            "terms",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "observation": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/observation/v1.json",
        "title": "Observation",
        "description": "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'",
        "definitions": {
            "attachment": {
                "oneOf": [
                    {
                        "type": "object",
                        "properties": {
                            "driveDiscoveryId": {
                                "type": "string",
                                "description": "core discovery id for the drive that the attachment belongs to",
                                "minLength": 1
                            },
                            "name": {
                                "type": "string",
                                "description": "name of the attachment",
                                "minLength": 1
                            },
                            "type": {
                                "type": "string",
                                "description": "string that describes the type of the attachment",
                                "const": "photo"
                            },
                            "hash": {
                                "type": "string",
                                "description": "SHA256 hash of the attachment",
                                "minLength": 1
                            },
                            "photoExif": {
                                "type": "object",
                                "description": "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html",
                                "properties": {
                                    "ApertureValue": {
                                        "type": "number"
                                    },
                                    "ExposureTime": {
                                        "type": "number"
                                    },
                                    "Flash": {
                                        "type": "number"
                                    },
                                    "FNumber": {
                                        "type": "number"
                                    },
                                    "FocalLength": {
                                        "type": "number"
                                    },
                                    "ISOSpeedRatings": {
                                        "type": "number"
                                    },
                                    "ImageLength": {
                                        "type": "number"
                                    },
                                    "ImageWidth": {
                                        "type": "number"
                                    },
                                    "Make": {
                                        "type": "string"
                                    },
                                    "Model": {
                                        "type": "string"
                                    },
                                    "Orientation": {
                                        "type": "number"
                                    },
                                    "ShutterSpeedValue": {
                                        "type": "number"
                                    }
                                }
                            },
                            "createdAt": {
                                "description": "RFC3339-formatted datetime of when the first version of the attachment was created",
                                "type": "string",
                                "format": "date-time"
                            },
                            "position": {
                                "$ref": "#/definitions/position"
                            },
                            "external": {
                                "description": "Indicates whether the associated media was created from a source outside of CoMapeo",
                                "type": "boolean"
                            }
                        },
                        "required": [
                            "driveDiscoveryId",
                            "name",
                            "type",
                            "hash",
                            "external"
                        ]
                    },
                    {
                        "type": "object",
                        "properties": {
                            "driveDiscoveryId": {
                                "type": "string",
                                "description": "core discovery id for the drive that the attachment belongs to",
                                "minLength": 1
                            },
                            "name": {
                                "type": "string",
                                "description": "name of the attachment",
                                "minLength": 1
                            },
                            "type": {
                                "type": "string",
                                "description": "string that describes the type of the attachment",
                                "meta:enum": {
                                    "UNRECOGNIZED": "future attachment type"
                                },
                                "enum": [
                                    "attachment_type_unspecified",
                                    "video",
                                    "audio",
                                    "UNRECOGNIZED"
                                ]
                            },
                            "hash": {
                                "type": "string",
                                "description": "SHA256 hash of the attachment",
                                "minLength": 1
                            },
                            "createdAt": {
                                "description": "RFC3339-formatted datetime of when the first version of the attachment was created",
                                "type": "string",
                                "format": "date-time"
                            },
                            "position": {
                                "$ref": "#/definitions/position"
                            },
                            "external": {
                                "description": "Indicates whether the associated media was created from a source outside of CoMapeo",
                                "type": "boolean"
                            }
                        },
                        "required": [
                            "driveDiscoveryId",
                            "name",
                            "type",
                            "hash",
                            "external"
                        ]
                    }
                ]
            },
            "position": {
                "description": "Position details",
                "type": "object",
                "required": [
                    "timestamp",
                    "coords"
                ],
                "properties": {
                    "timestamp": {
                        "description": "Timestamp of when the current position was obtained",
                        "type": "string",
                        "format": "date-time"
                    },
                    "mocked": {
                        "description": "`true` if the position was mocked",
                        "type": "boolean",
                        "default": false
                    },
                    "coords": {
                        "description": "Position details, should be self explanatory. Units in meters",
                        "type": "object",
                        "required": [
                            "latitude",
                            "longitude"
                        ],
                        "properties": {
                            "latitude": {
                                "type": "number"
                            },
                            "longitude": {
                                "type": "number"
                            },
                            "altitude": {
                                "type": "number"
                            },
                            "altitudeAccuracy": {
                                "type": "number"
                            },
                            "heading": {
                                "type": "number"
                            },
                            "speed": {
                                "type": "number"
                            },
                            "accuracy": {
                                "type": "number"
                            }
                        }
                    }
                }
            }
        },
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `observation`",
                "type": "string",
                "const": "observation"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "lat": {
                "description": "latitude of the observation",
                "type": "number",
                "minimum": -90,
                "maximum": 90
            },
            "lon": {
                "description": "longitude of the observation",
                "type": "number",
                "minimum": -180,
                "maximum": 180
            },
            "attachments": {
                "type": "array",
                "description": "media or other data that are attached to this observation",
                "items": {
                    "$ref": "#/definitions/attachment"
                }
            },
            "tags": {
                "type": "object",
                "description": "User-defined key-value pairs relevant to this observation",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "metadata": {
                "description": "Additional metadata associated with the observation (e.g. location precision, altitude, heading)",
                "type": "object",
                "properties": {
                    "manualLocation": {
                        "description": "Whether location has been set manually",
                        "type": "boolean",
                        "default": false
                    },
                    "position": {
                        "$ref": "#/definitions/position"
                    },
                    "lastSavedPosition": {
                        "$ref": "#/definitions/position"
                    },
                    "positionProvider": {
                        "description": "Details of the location providers that were available on the device when the observation was recorded",
                        "type": "object",
                        "required": [
                            "locationServicesEnabled"
                        ],
                        "properties": {
                            "gpsAvailable": {
                                "description": "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)",
                                "type": "boolean"
                            },
                            "passiveAvailable": {
                                "description": "Whether the device is configured to lookup location based on wifi and bluetooth networks",
                                "type": "boolean"
                            },
                            "locationServicesEnabled": {
                                "description": "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)",
                                "type": "boolean"
                            },
                            "networkAvailable": {
                                "description": "Whether the device can lookup location based on cell phone towers",
                                "type": "boolean"
                            }
                        }
                    }
                },
                "additionalProperties": false
            },
            "presetRef": {
                "type": "object",
                "description": "References to the preset that this observation is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            }
        },
        "required": [
            "schemaName",
            "tags",
            "attachments",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "icon": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/icon/v1.json",
        "title": "Icon",
        "description": "An Icon represents metadata to retrieve an Icon blob",
        "type": "object",
        "definitions": {
            "size": {
                "type": "string",
                "enum": [
                    "size_unspecified",
                    "small",
                    "medium",
                    "large"
                ]
            },
            "blobVersionId": {
                "description": "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "string",
                "minLength": 1
            }
        },
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `icon`",
                "type": "string",
                "const": "icon"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "type": "string",
                "minLength": 1
            },
            "variants": {
                "type": "array",
                "items": {
                    "type": "object",
                    "oneOf": [
                        {
                            "type": "object",
                            "properties": {
                                "mimeType": {
                                    "type": "string",
                                    "const": "image/png"
                                },
                                "size": {
                                    "$ref": "#/definitions/size"
                                },
                                "pixelDensity": {
                                    "type": "number",
                                    "enum": [
                                        1,
                                        2,
                                        3
                                    ]
                                },
                                "blobVersionId": {
                                    "$ref": "#/definitions/blobVersionId"
                                }
                            },
                            "required": [
                                "size",
                                "pixelDensity",
                                "blobVersionId",
                                "mimeType"
                            ]
                        },
                        {
                            "type": "object",
                            "properties": {
                                "size": {
                                    "$ref": "#/definitions/size"
                                },
                                "mimeType": {
                                    "type": "string",
                                    "const": "image/svg+xml"
                                },
                                "blobVersionId": {
                                    "$ref": "#/definitions/blobVersionId"
                                }
                            },
                            "required": [
                                "size",
                                "blobVersionId",
                                "mimeType"
                            ]
                        }
                    ]
                }
            }
        },
        "required": [
            "schemaName",
            "name",
            "variants",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "field": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/field/v1.json",
        "title": "Field",
        "description": "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `field`",
                "type": "string",
                "const": "field"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "tagKey": {
                "description": "They key in a tags object that this field applies to",
                "type": "string",
                "minLength": 1
            },
            "type": {
                "description": "Type of field - defines how the field is displayed to the user.",
                "type": "string",
                "meta:enum": {
                    "type_unspecified": "for backwards compatibility, unspecified type of appearance",
                    "text": "Freeform text field",
                    "number": "Allows only numbers",
                    "selectOne": "Select one item from a list of pre-defined options",
                    "selectMultiple": "Select any number of items from a list of pre-defined options",
                    "date": "Allows Dates encoded as ISO strings"
                },
                "enum": [
                    "type_unspecified",
                    "text",
                    "number",
                    "selectOne",
                    "selectMultiple",
                    "date",
                    "UNRECOGNIZED"
                ]
            },
            "label": {
                "description": "Default language label for the form field label",
                "type": "string",
                "minLength": 1
            },
            "appearance": {
                "description": "For text fields, display as a single-line or multi-line field",
                "type": "string",
                "meta:enum": {
                    "appearance_unspecified": "for backwards compatibility, unspecified type of appearance",
                    "singleline": "Text will be cut-off if more than one line",
                    "multiline": "Text will wrap to multiple lines within text field"
                },
                "enum": [
                    "appearance_unspecified",
                    "singleline",
                    "multiline",
                    "UNRECOGNIZED"
                ],
                "default": "multiline"
            },
            "snakeCase": {
                "description": "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)",
                "type": "boolean",
                "default": false
            },
            "options": {
                "description": "List of options the user can select for single- or multi-select fields",
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {
                            "type": "string",
                            "minLength": 1
                        },
                        "value": {
                            "anyOf": [
                                {
                                    "type": "string"
                                },
                                {
                                    "type": "boolean"
                                },
                                {
                                    "type": "number"
                                },
                                {
                                    "type": "null"
                                }
                            ]
                        }
                    },
                    "required": [
                        "label",
                        "value"
                    ]
                }
            },
            "universal": {
                "description": "If true, this field will appear in the Add Field list for all presets",
                "type": "boolean",
                "default": false
            },
            "placeholder": {
                "description": "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.",
                "type": "string"
            },
            "helperText": {
                "description": "Additional context about the field, e.g. hints about how to answer the question.",
                "type": "string"
            }
        },
        "required": [
            "tagKey",
            "type",
            "label",
            "schemaName",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "deviceInfo": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/deviceInfo/v1.json",
        "title": "DeviceInfo",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "deviceInfo"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "type": "string",
                "description": "Name of the device"
            },
            "deviceType": {
                "type": "string",
                "enum": [
                    "device_type_unspecified",
                    "mobile",
                    "tablet",
                    "desktop",
                    "selfHostedServer",
                    "UNRECOGNIZED"
                ],
                "description": "Type of device"
            },
            "selfHostedServerDetails": {
                "type": "object",
                "properties": {
                    "baseUrl": {
                        "description": "base URL for the server",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "baseUrl"
                ]
            }
        },
        "required": [
            "schemaName",
            "name",
            "deviceType",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "coreOwnership": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/coreOwnership/v1.json",
        "title": "CoreOwnership",
        "description": "Which cores belong to which identity key?",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "coreOwnership"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "authCoreId": {
                "type": "string",
                "description": "Hex-encoded key of auth store writer core",
                "minLength": 1
            },
            "configCoreId": {
                "type": "string",
                "description": "Hex-encoded key of config store writer core",
                "minLength": 1
            },
            "dataCoreId": {
                "type": "string",
                "description": "Hex-encoded key of data store writer core",
                "minLength": 1
            },
            "blobCoreId": {
                "type": "string",
                "description": "Hex-encoded key of blob store writer core",
                "minLength": 1
            },
            "blobIndexCoreId": {
                "type": "string",
                "description": "Hex-encoded key of blobIndex store writer core",
                "minLength": 1
            }
        },
        "required": [
            "schemaName",
            "authCoreId",
            "configCoreId",
            "dataCoreId",
            "blobCoreId",
            "blobIndexCoreId",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ]
    }
};
export const dereferencedDocSchemas = {
    "translation": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/translation/v1.json",
        "description": "A translation is a translated message in a single language for a string property/field of any Mapeo record type",
        "title": "translation",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "translation"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "docRef": {
                "type": "object",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            },
            "docRefType": {
                "description": "type of the element that this translation references",
                "type": "string",
                "enum": [
                    "type_unspecified",
                    "deviceInfo",
                    "preset",
                    "field",
                    "observation",
                    "projectSettings",
                    "role",
                    "track",
                    "UNRECOGNIZED"
                ]
            },
            "propertyRef": {
                "type": "string",
                "description": "identifier for translated field/property in dot-prop notation",
                "minLength": 1
            },
            "languageCode": {
                "type": "string",
                "description": "three-letter ISO 169-3 language code",
                "minLength": 1,
                "maxLength": 3
            },
            "regionCode": {
                "type": "string",
                "description": "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions",
                "minLength": 2,
                "maxLength": 3
            },
            "message": {
                "type": "string",
                "description": "the translated string"
            }
        },
        "required": [
            "schemaName",
            "docRef",
            "docRefType",
            "propertyRef",
            "languageCode",
            "message",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "track": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/track/v1.json",
        "title": "Track",
        "description": "A track is a recording of positions over time, with associated tags, similar to an observation",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `track`",
                "type": "string",
                "const": "track"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "locations": {
                "type": "array",
                "description": "Array of positions along the track",
                "items": {
                    "description": "Position details",
                    "type": "object",
                    "required": [
                        "timestamp",
                        "mocked",
                        "coords"
                    ],
                    "properties": {
                        "timestamp": {
                            "description": "Timestamp (ISO date string) of when the current position was obtained",
                            "type": "string",
                            "format": "date-time"
                        },
                        "mocked": {
                            "description": "`true` if the position was mocked",
                            "type": "boolean",
                            "default": false
                        },
                        "coords": {
                            "description": "Position details, should be self explanatory. Units in meters",
                            "type": "object",
                            "required": [
                                "latitude",
                                "longitude"
                            ],
                            "properties": {
                                "latitude": {
                                    "type": "number"
                                },
                                "longitude": {
                                    "type": "number"
                                },
                                "altitude": {
                                    "type": "number"
                                },
                                "heading": {
                                    "type": "number"
                                },
                                "speed": {
                                    "type": "number"
                                },
                                "accuracy": {
                                    "type": "number"
                                }
                            }
                        }
                    }
                },
                "minItems": 2
            },
            "observationRefs": {
                "type": "array",
                "description": "References to any observations that this track is related to.",
                "items": {
                    "type": "object",
                    "properties": {
                        "docId": {
                            "description": "hex-encoded id of the element that this track references",
                            "type": "string",
                            "minLength": 1
                        },
                        "versionId": {
                            "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                            "type": "string",
                            "minLength": 1
                        }
                    },
                    "required": [
                        "docId",
                        "versionId"
                    ]
                }
            },
            "tags": {
                "type": "object",
                "description": "User-defined key-value pairs relevant to this track",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "presetRef": {
                "type": "object",
                "description": "References to the preset that this track is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this track references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            }
        },
        "required": [
            "schemaName",
            "locations",
            "tags",
            "observationRefs",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "todo": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/todo/v1.json",
        "title": "Todo",
        "description": "A to-do item within a project",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `todo`",
                "type": "string",
                "const": "todo"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "title": {
                "type": "string",
                "description": "The to-do item's title",
                "minLength": 1
            },
            "done": {
                "type": "boolean",
                "description": "Whether the to-do item has been completed"
            },
            "notes": {
                "type": "string",
                "description": "Optional free-form notes"
            },
            "dueDate": {
                "type": "string",
                "format": "date-time",
                "description": "Optional due date"
            }
        },
        "required": [
            "schemaName",
            "title",
            "done",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "role": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/role/v1.json",
        "title": "Role",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "role"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "roleId": {
                "type": "string",
                "description": "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record",
                "minLength": 1
            },
            "fromIndex": {
                "type": "integer",
                "minimum": 0,
                "description": "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role."
            },
            "reason": {
                "type": "string",
                "description": "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator"
            }
        },
        "required": [
            "schemaName",
            "roleId",
            "fromIndex",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "remoteDetectionAlert": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/remoteDetectionAlert/v1.json",
        "title": "RemoteDetectionAlert",
        "description": "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `remoteDetectionAlert`",
                "type": "string",
                "const": "remoteDetectionAlert"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "detectionDateStart": {
                "type": "string",
                "format": "date-time",
                "description": "Timestamp of when the detected alert started"
            },
            "detectionDateEnd": {
                "type": "string",
                "format": "date-time",
                "description": "Timestamp of when the detected alert ended"
            },
            "sourceId": {
                "type": "string",
                "description": "unique string identifiying this alert, different from the `docId`"
            },
            "metadata": {
                "type": "object",
                "description": "Additional metadata related to this alert. It is a map from a string to any element (including lists)",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "geometry": {
                "$schema": "http://json-schema.org/draft-07/schema#",
                "$id": "http://comapeo.app/schemas/shared/geometry.json",
                "title": "Geometry",
                "type": "object",
                "description": "A subset of the GeoJSON geometry object.",
                "oneOf": [
                    {
                        "title": "Point",
                        "type": "object",
                        "required": [
                            "type",
                            "coordinates"
                        ],
                        "properties": {
                            "type": {
                                "type": "string",
                                "enum": [
                                    "Point"
                                ]
                            },
                            "coordinates": {
                                "title": "Position",
                                "type": "array",
                                "minItems": 2,
                                "maxItems": 2,
                                "items": [
                                    {
                                        "type": "number",
                                        "description": "longitude",
                                        "minimum": -180,
                                        "maximum": 180
                                    },
                                    {
                                        "type": "number",
                                        "description": "latitude",
                                        "minimum": -90,
                                        "maximum": 90
                                    }
                                ],
                                "description": "@minItems 2\n@maxItems 2"
                            }
                        },
                        "additionalProperties": false
                    },
                    {
                        "title": "LineString",
                        "type": "object",
                        "required": [
                            "type",
                            "coordinates"
                        ],
                        "properties": {
                            "type": {
                                "type": "string",
                                "enum": [
                                    "LineString"
                                ]
                            },
                            "coordinates": {
                                "type": "array",
                                "items": [
                                    {
                                        "title": "Position",
                                        "type": "array",
                                        "minItems": 2,
                                        "maxItems": 2,
                                        "items": [
                                            {
                                                "type": "number",
                                                "description": "longitude",
                                                "minimum": -180,
                                                "maximum": 180
                                            },
                                            {
                                                "type": "number",
                                                "description": "latitude",
                                                "minimum": -90,
                                                "maximum": 90
                                            }
                                        ],
                                        "description": "@minItems 2\n@maxItems 2"
                                    },
                                    {
                                        "title": "Position",
                                        "type": "array",
                                        "minItems": 2,
                                        "maxItems": 2,
                                        "items": [
                                            {
                                                "type": "number",
                                                "description": "longitude",
                                                "minimum": -180,
                                                "maximum": 180
                                            },
                                            {
                                                "type": "number",
                                                "description": "latitude",
                                                "minimum": -90,
                                                "maximum": 90
                                            }
                                        ],
                                        "description": "@minItems 2\n@maxItems 2"
                                    }
                                ],
                                "minItems": 2,
                                "description": "@minItems 2",
                                "additionalItems": {
                                    "title": "Position",
                                    "type": "array",
                                    "minItems": 2,
                                    "maxItems": 2,
                                    "items": [
                                        {
                                            "type": "number",
                                            "description": "longitude",
                                            "minimum": -180,
                                            "maximum": 180
                                        },
                                        {
                                            "type": "number",
                                            "description": "latitude",
                                            "minimum": -90,
                                            "maximum": 90
                                        }
                                    ],
                                    "description": "@minItems 2\n@maxItems 2"
                                }
                            }
                        },
                        "additionalProperties": false
                    },
                    {
                        "title": "MultiLineString",
                        "type": "object",
                        "required": [
                            "type",
                            "coordinates"
                        ],
                        "properties": {
                            "type": {
                                "type": "string",
                                "enum": [
                                    "MultiLineString"
                                ]
                            },
                            "coordinates": {
                                "type": "array",
                                "items": [
                                    {
                                        "type": "array",
                                        "items": [
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            }
                                        ],
                                        "minItems": 2,
                                        "description": "@minItems 2",
                                        "additionalItems": {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        }
                                    }
                                ],
                                "minItems": 1,
                                "description": "@minItems 1",
                                "additionalItems": {
                                    "type": "array",
                                    "items": [
                                        {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        },
                                        {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        }
                                    ],
                                    "minItems": 2,
                                    "description": "@minItems 2",
                                    "additionalItems": {
                                        "title": "Position",
                                        "type": "array",
                                        "minItems": 2,
                                        "maxItems": 2,
                                        "items": [
                                            {
                                                "type": "number",
                                                "description": "longitude",
                                                "minimum": -180,
                                                "maximum": 180
                                            },
                                            {
                                                "type": "number",
                                                "description": "latitude",
                                                "minimum": -90,
                                                "maximum": 90
                                            }
                                        ],
                                        "description": "@minItems 2\n@maxItems 2"
                                    }
                                }
                            }
                        },
                        "additionalProperties": false
                    },
                    {
                        "title": "Polygon",
                        "type": "object",
                        "required": [
                            "type",
                            "coordinates"
                        ],
                        "properties": {
                            "type": {
                                "type": "string",
                                "enum": [
                                    "Polygon"
                                ]
                            },
                            "coordinates": {
                                "type": "array",
                                "items": [
                                    {
                                        "title": "LinearRing",
                                        "type": "array",
                                        "minItems": 4,
                                        "items": [
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            }
                                        ],
                                        "description": "@minItems 4",
                                        "additionalItems": {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        }
                                    }
                                ],
                                "minItems": 1,
                                "description": "@minItems 1",
                                "additionalItems": {
                                    "title": "LinearRing",
                                    "type": "array",
                                    "minItems": 4,
                                    "items": [
                                        {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        },
                                        {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        },
                                        {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        },
                                        {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        }
                                    ],
                                    "description": "@minItems 4",
                                    "additionalItems": {
                                        "title": "Position",
                                        "type": "array",
                                        "minItems": 2,
                                        "maxItems": 2,
                                        "items": [
                                            {
                                                "type": "number",
                                                "description": "longitude",
                                                "minimum": -180,
                                                "maximum": 180
                                            },
                                            {
                                                "type": "number",
                                                "description": "latitude",
                                                "minimum": -90,
                                                "maximum": 90
                                            }
                                        ],
                                        "description": "@minItems 2\n@maxItems 2"
                                    }
                                }
                            }
                        },
                        "additionalProperties": false
                    },
                    {
                        "title": "MultiPoint",
                        "type": "object",
                        "required": [
                            "type",
                            "coordinates"
                        ],
                        "properties": {
                            "type": {
                                "type": "string",
                                "enum": [
                                    "MultiPoint"
                                ]
                            },
                            "coordinates": {
                                "type": "array",
                                "items": [
                                    {
                                        "title": "Position",
                                        "type": "array",
                                        "minItems": 2,
                                        "maxItems": 2,
                                        "items": [
                                            {
                                                "type": "number",
                                                "description": "longitude",
                                                "minimum": -180,
                                                "maximum": 180
                                            },
                                            {
                                                "type": "number",
                                                "description": "latitude",
                                                "minimum": -90,
                                                "maximum": 90
                                            }
                                        ],
                                        "description": "@minItems 2\n@maxItems 2"
                                    }
                                ],
                                "minItems": 1,
                                "description": "@minItems 1",
                                "additionalItems": {
                                    "title": "Position",
                                    "type": "array",
                                    "minItems": 2,
                                    "maxItems": 2,
                                    "items": [
                                        {
                                            "type": "number",
                                            "description": "longitude",
                                            "minimum": -180,
                                            "maximum": 180
                                        },
                                        {
                                            "type": "number",
                                            "description": "latitude",
                                            "minimum": -90,
                                            "maximum": 90
                                        }
                                    ],
                                    "description": "@minItems 2\n@maxItems 2"
                                }
                            }
                        },
                        "additionalProperties": false
                    },
                    {
                        "title": "MultiPolygon",
                        "type": "object",
                        "required": [
                            "type",
                            "coordinates"
                        ],
                        "properties": {
                            "type": {
                                "type": "string",
                                "enum": [
                                    "MultiPolygon"
                                ]
                            },
                            "coordinates": {
                                "type": "array",
                                "items": [
                                    {
                                        "type": "array",
                                        "items": [
                                            {
                                                "title": "LinearRing",
                                                "type": "array",
                                                "minItems": 4,
                                                "items": [
                                                    {
                                                        "title": "Position",
                                                        "type": "array",
                                                        "minItems": 2,
                                                        "maxItems": 2,
                                                        "items": [
                                                            {
                                                                "type": "number",
                                                                "description": "longitude",
                                                                "minimum": -180,
                                                                "maximum": 180
                                                            },
                                                            {
                                                                "type": "number",
                                                                "description": "latitude",
                                                                "minimum": -90,
                                                                "maximum": 90
                                                            }
                                                        ],
                                                        "description": "@minItems 2\n@maxItems 2"
                                                    },
                                                    {
                                                        "title": "Position",
                                                        "type": "array",
                                                        "minItems": 2,
                                                        "maxItems": 2,
                                                        "items": [
                                                            {
                                                                "type": "number",
                                                                "description": "longitude",
                                                                "minimum": -180,
                                                                "maximum": 180
                                                            },
                                                            {
                                                                "type": "number",
                                                                "description": "latitude",
                                                                "minimum": -90,
                                                                "maximum": 90
                                                            }
                                                        ],
                                                        "description": "@minItems 2\n@maxItems 2"
                                                    },
                                                    {
                                                        "title": "Position",
                                                        "type": "array",
                                                        "minItems": 2,
                                                        "maxItems": 2,
                                                        "items": [
                                                            {
                                                                "type": "number",
                                                                "description": "longitude",
                                                                "minimum": -180,
                                                                "maximum": 180
                                                            },
                                                            {
                                                                "type": "number",
                                                                "description": "latitude",
                                                                "minimum": -90,
                                                                "maximum": 90
                                                            }
                                                        ],
                                                        "description": "@minItems 2\n@maxItems 2"
                                                    },
                                                    {
                                                        "title": "Position",
                                                        "type": "array",
                                                        "minItems": 2,
                                                        "maxItems": 2,
                                                        "items": [
                                                            {
                                                                "type": "number",
                                                                "description": "longitude",
                                                                "minimum": -180,
                                                                "maximum": 180
                                                            },
                                                            {
                                                                "type": "number",
                                                                "description": "latitude",
                                                                "minimum": -90,
                                                                "maximum": 90
                                                            }
                                                        ],
                                                        "description": "@minItems 2\n@maxItems 2"
                                                    }
                                                ],
                                                "description": "@minItems 4",
                                                "additionalItems": {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                }
                                            }
                                        ],
                                        "minItems": 1,
                                        "description": "@minItems 1",
                                        "additionalItems": {
                                            "title": "LinearRing",
                                            "type": "array",
                                            "minItems": 4,
                                            "items": [
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                },
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                },
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                },
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                }
                                            ],
                                            "description": "@minItems 4",
                                            "additionalItems": {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            }
                                        }
                                    }
                                ],
                                "minItems": 1,
                                "description": "@minItems 1",
                                "additionalItems": {
                                    "type": "array",
                                    "items": [
                                        {
                                            "title": "LinearRing",
                                            "type": "array",
                                            "minItems": 4,
                                            "items": [
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                },
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                },
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                },
                                                {
                                                    "title": "Position",
                                                    "type": "array",
                                                    "minItems": 2,
                                                    "maxItems": 2,
                                                    "items": [
                                                        {
                                                            "type": "number",
                                                            "description": "longitude",
                                                            "minimum": -180,
                                                            "maximum": 180
                                                        },
                                                        {
                                                            "type": "number",
                                                            "description": "latitude",
                                                            "minimum": -90,
                                                            "maximum": 90
                                                        }
                                                    ],
                                                    "description": "@minItems 2\n@maxItems 2"
                                                }
                                            ],
                                            "description": "@minItems 4",
                                            "additionalItems": {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            }
                                        }
                                    ],
                                    "minItems": 1,
                                    "description": "@minItems 1",
                                    "additionalItems": {
                                        "title": "LinearRing",
                                        "type": "array",
                                        "minItems": 4,
                                        "items": [
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            },
                                            {
                                                "title": "Position",
                                                "type": "array",
                                                "minItems": 2,
                                                "maxItems": 2,
                                                "items": [
                                                    {
                                                        "type": "number",
                                                        "description": "longitude",
                                                        "minimum": -180,
                                                        "maximum": 180
                                                    },
                                                    {
                                                        "type": "number",
                                                        "description": "latitude",
                                                        "minimum": -90,
                                                        "maximum": 90
                                                    }
                                                ],
                                                "description": "@minItems 2\n@maxItems 2"
                                            }
                                        ],
                                        "description": "@minItems 4",
                                        "additionalItems": {
                                            "title": "Position",
                                            "type": "array",
                                            "minItems": 2,
                                            "maxItems": 2,
                                            "items": [
                                                {
                                                    "type": "number",
                                                    "description": "longitude",
                                                    "minimum": -180,
                                                    "maximum": 180
                                                },
                                                {
                                                    "type": "number",
                                                    "description": "latitude",
                                                    "minimum": -90,
                                                    "maximum": 90
                                                }
                                            ],
                                            "description": "@minItems 2\n@maxItems 2"
                                        }
                                    }
                                }
                            }
                        },
                        "additionalProperties": false
                    }
                ],
                "required": [],
                "additionalProperties": false,
                "$defs": {
                    "position": {
                        "title": "Position",
                        "type": "array",
                        "minItems": 2,
                        "maxItems": 2,
                        "items": [
                            {
                                "type": "number",
                                "description": "longitude",
                                "minimum": -180,
                                "maximum": 180
                            },
                            {
                                "type": "number",
                                "description": "latitude",
                                "minimum": -90,
                                "maximum": 90
                            }
                        ],
                        "description": "@minItems 2\n@maxItems 2"
                    },
                    "linearRing": {
                        "title": "LinearRing",
                        "type": "array",
                        "minItems": 4,
                        "items": [
                            {
                                "title": "Position",
                                "type": "array",
                                "minItems": 2,
                                "maxItems": 2,
                                "items": [
                                    {
                                        "type": "number",
                                        "description": "longitude",
                                        "minimum": -180,
                                        "maximum": 180
                                    },
                                    {
                                        "type": "number",
                                        "description": "latitude",
                                        "minimum": -90,
                                        "maximum": 90
                                    }
                                ],
                                "description": "@minItems 2\n@maxItems 2"
                            },
                            {
                                "title": "Position",
                                "type": "array",
                                "minItems": 2,
                                "maxItems": 2,
                                "items": [
                                    {
                                        "type": "number",
                                        "description": "longitude",
                                        "minimum": -180,
                                        "maximum": 180
                                    },
                                    {
                                        "type": "number",
                                        "description": "latitude",
                                        "minimum": -90,
                                        "maximum": 90
                                    }
                                ],
                                "description": "@minItems 2\n@maxItems 2"
                            },
                            {
                                "title": "Position",
                                "type": "array",
                                "minItems": 2,
                                "maxItems": 2,
                                "items": [
                                    {
                                        "type": "number",
                                        "description": "longitude",
                                        "minimum": -180,
                                        "maximum": 180
                                    },
                                    {
                                        "type": "number",
                                        "description": "latitude",
                                        "minimum": -90,
                                        "maximum": 90
                                    }
                                ],
                                "description": "@minItems 2\n@maxItems 2"
                            },
                            {
                                "title": "Position",
                                "type": "array",
                                "minItems": 2,
                                "maxItems": 2,
                                "items": [
                                    {
                                        "type": "number",
                                        "description": "longitude",
                                        "minimum": -180,
                                        "maximum": 180
                                    },
                                    {
                                        "type": "number",
                                        "description": "latitude",
                                        "minimum": -90,
                                        "maximum": 90
                                    }
                                ],
                                "description": "@minItems 2\n@maxItems 2"
                            }
                        ],
                        "description": "@minItems 4",
                        "additionalItems": {
                            "title": "Position",
                            "type": "array",
                            "minItems": 2,
                            "maxItems": 2,
                            "items": [
                                {
                                    "type": "number",
                                    "description": "longitude",
                                    "minimum": -180,
                                    "maximum": 180
                                },
                                {
                                    "type": "number",
                                    "description": "latitude",
                                    "minimum": -90,
                                    "maximum": 90
                                }
                            ],
                            "description": "@minItems 2\n@maxItems 2"
                        }
                    }
                }
            }
        },
        "required": [
            "schemaName",
            "detectionDateStart",
            "detectionDateEnd",
            "sourceId",
            "metadata",
            "geometry",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "projectSettings": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/project/v1.json",
        "title": "ProjectSettings",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `project`",
                "type": "string",
                "const": "projectSettings"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "description": "name of the project",
                "type": "string"
            },
            "projectDescription": {
                "description": "description of the project",
                "type": "string"
            },
            "projectColor": {
                "description": "color associated with a project represented in 24 bit (#rrggbb)",
                "type": "string",
                "pattern": "^#[a-fA-F0-9]{6}$"
            },
            "sendStats": {
                "description": "Flag to toggle project stats collection / reporting",
                "type": "boolean"
            },
            "defaultPresets": {
                "type": "object",
                "properties": {
                    "point": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "area": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "vertex": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "line": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "relation": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    }
                },
                "required": [
                    "point",
                    "area",
                    "vertex",
                    "line",
                    "relation"
                ],
                "additionalProperties": false
            },
            "configMetadata": {
                "type": "object",
                "properties": {
                    "name": {
                        "type": "string",
                        "description": "Name of the configuration"
                    },
                    "buildDate": {
                        "type": "string",
                        "format": "date-time",
                        "description": "RFC3339-formatted datetime of when the configuration was built"
                    },
                    "importDate": {
                        "type": "string",
                        "format": "date-time",
                        "description": "RFC3339-formatted datetime of when the configuration was imported to the project"
                    },
                    "fileVersion": {
                        "type": "string",
                        "description": "version of the configuration file format as comver (MAJOR.MINOR)"
                    }
                },
                "additionalProperties": false,
                "required": [
                    "name",
                    "buildDate",
                    "importDate",
                    "fileVersion"
                ]
            }
        },
        "required": [
            "schemaName",
            "sendStats",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "preset": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/preset/v1.json",
        "title": "Preset",
        "description": "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `preset`",
                "type": "string",
                "const": "preset"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "description": "Name for the feature in default language.",
                "type": "string"
            },
            "geometry": {
                "description": "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string",
                    "enum": [
                        "point",
                        "vertex",
                        "line",
                        "area",
                        "relation"
                    ]
                }
            },
            "tags": {
                "type": "object",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                },
                "description": "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees."
            },
            "addTags": {
                "type": "object",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                },
                "description": "Tags that are added when changing to the preset (default is the same value as 'tags')"
            },
            "removeTags": {
                "type": "object",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                },
                "description": "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')"
            },
            "fieldRefs": {
                "type": "array",
                "description": "References to any fields that this preset is related to.",
                "items": {
                    "type": "object",
                    "properties": {
                        "docId": {
                            "description": "hex-encoded id of the element that this observation references",
                            "type": "string",
                            "minLength": 1
                        },
                        "versionId": {
                            "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                            "type": "string",
                            "minLength": 1
                        }
                    },
                    "required": [
                        "docId",
                        "versionId"
                    ]
                }
            },
            "iconRef": {
                "type": "object",
                "description": "References to the icon that this preset is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            },
            "terms": {
                "description": "Synonyms or related terms (used for search)",
                "type": "array",
                "items": {
                    "type": "string"
                }
            },
            "color": {
                "description": "string representation of a color in 24 bit (#rrggbb)",
                "type": "string",
                "pattern": "^#[a-fA-F0-9]{6}$"
            }
        },
        "required": [
            "name",
            "geometry",
            "tags",
            "addTags",
            "removeTags",
            "fieldRefs",
            "schemaName",
            "terms",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "observation": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/observation/v1.json",
        "title": "Observation",
        "description": "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `observation`",
                "type": "string",
                "const": "observation"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "lat": {
                "description": "latitude of the observation",
                "type": "number",
                "minimum": -90,
                "maximum": 90
            },
            "lon": {
                "description": "longitude of the observation",
                "type": "number",
                "minimum": -180,
                "maximum": 180
            },
            "attachments": {
                "type": "array",
                "description": "media or other data that are attached to this observation",
                "items": {
                    "oneOf": [
                        {
                            "type": "object",
                            "properties": {
                                "driveDiscoveryId": {
                                    "type": "string",
                                    "description": "core discovery id for the drive that the attachment belongs to",
                                    "minLength": 1
                                },
                                "name": {
                                    "type": "string",
                                    "description": "name of the attachment",
                                    "minLength": 1
                                },
                                "type": {
                                    "type": "string",
                                    "description": "string that describes the type of the attachment",
                                    "const": "photo"
                                },
                                "hash": {
                                    "type": "string",
                                    "description": "SHA256 hash of the attachment",
                                    "minLength": 1
                                },
                                "photoExif": {
                                    "type": "object",
                                    "description": "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html",
                                    "properties": {
                                        "ApertureValue": {
                                            "type": "number"
                                        },
                                        "ExposureTime": {
                                            "type": "number"
                                        },
                                        "Flash": {
                                            "type": "number"
                                        },
                                        "FNumber": {
                                            "type": "number"
                                        },
                                        "FocalLength": {
                                            "type": "number"
                                        },
                                        "ISOSpeedRatings": {
                                            "type": "number"
                                        },
                                        "ImageLength": {
                                            "type": "number"
                                        },
                                        "ImageWidth": {
                                            "type": "number"
                                        },
                                        "Make": {
                                            "type": "string"
                                        },
                                        "Model": {
                                            "type": "string"
                                        },
                                        "Orientation": {
                                            "type": "number"
                                        },
                                        "ShutterSpeedValue": {
                                            "type": "number"
                                        }
                                    }
                                },
                                "createdAt": {
                                    "description": "RFC3339-formatted datetime of when the first version of the attachment was created",
                                    "type": "string",
                                    "format": "date-time"
                                },
                                "position": {
                                    "description": "Position details",
                                    "type": "object",
                                    "required": [
                                        "timestamp",
                                        "coords"
                                    ],
                                    "properties": {
                                        "timestamp": {
                                            "description": "Timestamp of when the current position was obtained",
                                            "type": "string",
                                            "format": "date-time"
                                        },
                                        "mocked": {
                                            "description": "`true` if the position was mocked",
                                            "type": "boolean",
                                            "default": false
                                        },
                                        "coords": {
                                            "description": "Position details, should be self explanatory. Units in meters",
                                            "type": "object",
                                            "required": [
                                                "latitude",
                                                "longitude"
                                            ],
                                            "properties": {
                                                "latitude": {
                                                    "type": "number"
                                                },
                                                "longitude": {
                                                    "type": "number"
                                                },
                                                "altitude": {
                                                    "type": "number"
                                                },
                                                "altitudeAccuracy": {
                                                    "type": "number"
                                                },
                                                "heading": {
                                                    "type": "number"
                                                },
                                                "speed": {
                                                    "type": "number"
                                                },
                                                "accuracy": {
                                                    "type": "number"
                                                }
                                            }
                                        }
                                    }
                                },
                                "external": {
                                    "description": "Indicates whether the associated media was created from a source outside of CoMapeo",
                                    "type": "boolean"
                                }
                            },
                            "required": [
                                "driveDiscoveryId",
                                "name",
                                "type",
                                "hash",
                                "external"
                            ]
                        },
                        {
                            "type": "object",
                            "properties": {
                                "driveDiscoveryId": {
                                    "type": "string",
                                    "description": "core discovery id for the drive that the attachment belongs to",
                                    "minLength": 1
                                },
                                "name": {
                                    "type": "string",
                                    "description": "name of the attachment",
                                    "minLength": 1
                                },
                                "type": {
                                    "type": "string",
                                    "description": "string that describes the type of the attachment",
                                    "meta:enum": {
                                        "UNRECOGNIZED": "future attachment type"
                                    },
                                    "enum": [
                                        "attachment_type_unspecified",
                                        "video",
                                        "audio",
                                        "UNRECOGNIZED"
                                    ]
                                },
                                "hash": {
                                    "type": "string",
                                    "description": "SHA256 hash of the attachment",
                                    "minLength": 1
                                },
                                "createdAt": {
                                    "description": "RFC3339-formatted datetime of when the first version of the attachment was created",
                                    "type": "string",
                                    "format": "date-time"
                                },
                                "position": {
                                    "description": "Position details",
                                    "type": "object",
                                    "required": [
                                        "timestamp",
                                        "coords"
                                    ],
                                    "properties": {
                                        "timestamp": {
                                            "description": "Timestamp of when the current position was obtained",
                                            "type": "string",
                                            "format": "date-time"
                                        },
                                        "mocked": {
                                            "description": "`true` if the position was mocked",
                                            "type": "boolean",
                                            "default": false
                                        },
                                        "coords": {
                                            "description": "Position details, should be self explanatory. Units in meters",
                                            "type": "object",
                                            "required": [
                                                "latitude",
                                                "longitude"
                                            ],
                                            "properties": {
                                                "latitude": {
                                                    "type": "number"
                                                },
                                                "longitude": {
                                                    "type": "number"
                                                },
                                                "altitude": {
                                                    "type": "number"
                                                },
                                                "altitudeAccuracy": {
                                                    "type": "number"
                                                },
                                                "heading": {
                                                    "type": "number"
                                                },
                                                "speed": {
                                                    "type": "number"
                                                },
                                                "accuracy": {
                                                    "type": "number"
                                                }
                                            }
                                        }
                                    }
                                },
                                "external": {
                                    "description": "Indicates whether the associated media was created from a source outside of CoMapeo",
                                    "type": "boolean"
                                }
                            },
                            "required": [
                                "driveDiscoveryId",
                                "name",
                                "type",
                                "hash",
                                "external"
                            ]
                        }
                    ]
                }
            },
            "tags": {
                "type": "object",
                "description": "User-defined key-value pairs relevant to this observation",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "metadata": {
                "description": "Additional metadata associated with the observation (e.g. location precision, altitude, heading)",
                "type": "object",
                "properties": {
                    "manualLocation": {
                        "description": "Whether location has been set manually",
                        "type": "boolean",
                        "default": false
                    },
                    "position": {
                        "description": "Position details",
                        "type": "object",
                        "required": [
                            "timestamp",
                            "coords"
                        ],
                        "properties": {
                            "timestamp": {
                                "description": "Timestamp of when the current position was obtained",
                                "type": "string",
                                "format": "date-time"
                            },
                            "mocked": {
                                "description": "`true` if the position was mocked",
                                "type": "boolean",
                                "default": false
                            },
                            "coords": {
                                "description": "Position details, should be self explanatory. Units in meters",
                                "type": "object",
                                "required": [
                                    "latitude",
                                    "longitude"
                                ],
                                "properties": {
                                    "latitude": {
                                        "type": "number"
                                    },
                                    "longitude": {
                                        "type": "number"
                                    },
                                    "altitude": {
                                        "type": "number"
                                    },
                                    "altitudeAccuracy": {
                                        "type": "number"
                                    },
                                    "heading": {
                                        "type": "number"
                                    },
                                    "speed": {
                                        "type": "number"
                                    },
                                    "accuracy": {
                                        "type": "number"
                                    }
                                }
                            }
                        }
                    },
                    "lastSavedPosition": {
                        "description": "Position details",
                        "type": "object",
                        "required": [
                            "timestamp",
                            "coords"
                        ],
                        "properties": {
                            "timestamp": {
                                "description": "Timestamp of when the current position was obtained",
                                "type": "string",
                                "format": "date-time"
                            },
                            "mocked": {
                                "description": "`true` if the position was mocked",
                                "type": "boolean",
                                "default": false
                            },
                            "coords": {
                                "description": "Position details, should be self explanatory. Units in meters",
                                "type": "object",
                                "required": [
                                    "latitude",
                                    "longitude"
                                ],
                                "properties": {
                                    "latitude": {
                                        "type": "number"
                                    },
                                    "longitude": {
                                        "type": "number"
                                    },
                                    "altitude": {
                                        "type": "number"
                                    },
                                    "altitudeAccuracy": {
                                        "type": "number"
                                    },
                                    "heading": {
                                        "type": "number"
                                    },
                                    "speed": {
                                        "type": "number"
                                    },
                                    "accuracy": {
                                        "type": "number"
                                    }
                                }
                            }
                        }
                    },
                    "positionProvider": {
                        "description": "Details of the location providers that were available on the device when the observation was recorded",
                        "type": "object",
                        "required": [
                            "locationServicesEnabled"
                        ],
                        "properties": {
                            "gpsAvailable": {
                                "description": "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)",
                                "type": "boolean"
                            },
                            "passiveAvailable": {
                                "description": "Whether the device is configured to lookup location based on wifi and bluetooth networks",
                                "type": "boolean"
                            },
                            "locationServicesEnabled": {
                                "description": "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)",
                                "type": "boolean"
                            },
                            "networkAvailable": {
                                "description": "Whether the device can lookup location based on cell phone towers",
                                "type": "boolean"
                            }
                        }
                    }
                },
                "additionalProperties": false
            },
            "presetRef": {
                "type": "object",
                "description": "References to the preset that this observation is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            }
        },
        "required": [
            "schemaName",
            "tags",
            "attachments",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "icon": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/icon/v1.json",
        "title": "Icon",
        "description": "An Icon represents metadata to retrieve an Icon blob",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `icon`",
                "type": "string",
                "const": "icon"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "type": "string",
                "minLength": 1
            },
            "variants": {
                "type": "array",
                "items": {
                    "type": "object",
                    "oneOf": [
                        {
                            "type": "object",
                            "properties": {
                                "mimeType": {
                                    "type": "string",
                                    "const": "image/png"
                                },
                                "size": {
                                    "type": "string",
                                    "enum": [
                                        "size_unspecified",
                                        "small",
                                        "medium",
                                        "large"
                                    ]
                                },
                                "pixelDensity": {
                                    "type": "number",
                                    "enum": [
                                        1,
                                        2,
                                        3
                                    ]
                                },
                                "blobVersionId": {
                                    "description": "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                                    "type": "string",
                                    "minLength": 1
                                }
                            },
                            "required": [
                                "size",
                                "pixelDensity",
                                "blobVersionId",
                                "mimeType"
                            ]
                        },
                        {
                            "type": "object",
                            "properties": {
                                "size": {
                                    "type": "string",
                                    "enum": [
                                        "size_unspecified",
                                        "small",
                                        "medium",
                                        "large"
                                    ]
                                },
                                "mimeType": {
                                    "type": "string",
                                    "const": "image/svg+xml"
                                },
                                "blobVersionId": {
                                    "description": "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                                    "type": "string",
                                    "minLength": 1
                                }
                            },
                            "required": [
                                "size",
                                "blobVersionId",
                                "mimeType"
                            ]
                        }
                    ]
                }
            }
        },
        "required": [
            "schemaName",
            "name",
            "variants",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "field": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/field/v1.json",
        "title": "Field",
        "description": "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "description": "Must be `field`",
                "type": "string",
                "const": "field"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "tagKey": {
                "description": "They key in a tags object that this field applies to",
                "type": "string",
                "minLength": 1
            },
            "type": {
                "description": "Type of field - defines how the field is displayed to the user.",
                "type": "string",
                "meta:enum": {
                    "type_unspecified": "for backwards compatibility, unspecified type of appearance",
                    "text": "Freeform text field",
                    "number": "Allows only numbers",
                    "selectOne": "Select one item from a list of pre-defined options",
                    "selectMultiple": "Select any number of items from a list of pre-defined options",
                    "date": "Allows Dates encoded as ISO strings"
                },
                "enum": [
                    "type_unspecified",
                    "text",
                    "number",
                    "selectOne",
                    "selectMultiple",
                    "date",
                    "UNRECOGNIZED"
                ]
            },
            "label": {
                "description": "Default language label for the form field label",
                "type": "string",
                "minLength": 1
            },
            "appearance": {
                "description": "For text fields, display as a single-line or multi-line field",
                "type": "string",
                "meta:enum": {
                    "appearance_unspecified": "for backwards compatibility, unspecified type of appearance",
                    "singleline": "Text will be cut-off if more than one line",
                    "multiline": "Text will wrap to multiple lines within text field"
                },
                "enum": [
                    "appearance_unspecified",
                    "singleline",
                    "multiline",
                    "UNRECOGNIZED"
                ],
                "default": "multiline"
            },
            "snakeCase": {
                "description": "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)",
                "type": "boolean",
                "default": false
            },
            "options": {
                "description": "List of options the user can select for single- or multi-select fields",
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {
                            "type": "string",
                            "minLength": 1
                        },
                        "value": {
                            "anyOf": [
                                {
                                    "type": "string"
                                },
                                {
                                    "type": "boolean"
                                },
                                {
                                    "type": "number"
                                },
                                {
                                    "type": "null"
                                }
                            ]
                        }
                    },
                    "required": [
                        "label",
                        "value"
                    ]
                }
            },
            "universal": {
                "description": "If true, this field will appear in the Add Field list for all presets",
                "type": "boolean",
                "default": false
            },
            "placeholder": {
                "description": "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.",
                "type": "string"
            },
            "helperText": {
                "description": "Additional context about the field, e.g. hints about how to answer the question.",
                "type": "string"
            }
        },
        "required": [
            "tagKey",
            "type",
            "label",
            "schemaName",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "deviceInfo": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/deviceInfo/v1.json",
        "title": "DeviceInfo",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "deviceInfo"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "name": {
                "type": "string",
                "description": "Name of the device"
            },
            "deviceType": {
                "type": "string",
                "enum": [
                    "device_type_unspecified",
                    "mobile",
                    "tablet",
                    "desktop",
                    "selfHostedServer",
                    "UNRECOGNIZED"
                ],
                "description": "Type of device"
            },
            "selfHostedServerDetails": {
                "type": "object",
                "properties": {
                    "baseUrl": {
                        "description": "base URL for the server",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "baseUrl"
                ]
            }
        },
        "required": [
            "schemaName",
            "name",
            "deviceType",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ],
        "additionalProperties": false
    },
    "coreOwnership": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/coreOwnership/v1.json",
        "title": "CoreOwnership",
        "description": "Which cores belong to which identity key?",
        "type": "object",
        "properties": {
            "docId": {
                "description": "Hex-encoded 32-byte buffer",
                "type": "string",
                "minLength": 1
            },
            "versionId": {
                "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                "type": "string",
                "minLength": 1
            },
            "originalVersionId": {
                "description": "Version ID of the original version of this document. For the original version, matches `versionId`.",
                "type": "string",
                "minLength": 1
            },
            "schemaName": {
                "type": "string",
                "const": "coreOwnership"
            },
            "createdAt": {
                "description": "RFC3339-formatted datetime of when the first version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "updatedAt": {
                "description": "RFC3339-formatted datetime of when this version of the element was created",
                "type": "string",
                "format": "date-time"
            },
            "links": {
                "description": "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string"
                }
            },
            "deleted": {
                "description": "Indicates whether the document has been deleted",
                "type": "boolean"
            },
            "authCoreId": {
                "type": "string",
                "description": "Hex-encoded key of auth store writer core",
                "minLength": 1
            },
            "configCoreId": {
                "type": "string",
                "description": "Hex-encoded key of config store writer core",
                "minLength": 1
            },
            "dataCoreId": {
                "type": "string",
                "description": "Hex-encoded key of data store writer core",
                "minLength": 1
            },
            "blobCoreId": {
                "type": "string",
                "description": "Hex-encoded key of blob store writer core",
                "minLength": 1
            },
            "blobIndexCoreId": {
                "type": "string",
                "description": "Hex-encoded key of blobIndex store writer core",
                "minLength": 1
            }
        },
        "required": [
            "schemaName",
            "authCoreId",
            "configCoreId",
            "dataCoreId",
            "blobCoreId",
            "blobIndexCoreId",
            "docId",
            "createdAt",
            "updatedAt",
            "links",
            "versionId",
            "originalVersionId",
            "deleted"
        ]
    }
};
export const valueSchemas = {
    "translation": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/translation/v1.json",
        "description": "A translation is a translated message in a single language for a string property/field of any Mapeo record type",
        "title": "translation",
        "type": "object",
        "properties": {
            "schemaName": {
                "type": "string",
                "const": "translation"
            },
            "docRef": {
                "type": "object",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            },
            "docRefType": {
                "description": "type of the element that this translation references",
                "type": "string",
                "enum": [
                    "type_unspecified",
                    "deviceInfo",
                    "preset",
                    "field",
                    "observation",
                    "projectSettings",
                    "role",
                    "track",
                    "UNRECOGNIZED"
                ]
            },
            "propertyRef": {
                "type": "string",
                "description": "identifier for translated field/property in dot-prop notation",
                "minLength": 1
            },
            "languageCode": {
                "type": "string",
                "description": "three-letter ISO 169-3 language code",
                "minLength": 1,
                "maxLength": 3
            },
            "regionCode": {
                "type": "string",
                "description": "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions",
                "minLength": 2,
                "maxLength": 3
            },
            "message": {
                "type": "string",
                "description": "the translated string"
            }
        },
        "required": [
            "schemaName",
            "docRef",
            "docRefType",
            "propertyRef",
            "languageCode",
            "message"
        ],
        "additionalProperties": false
    },
    "track": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/track/v1.json",
        "title": "Track",
        "description": "A track is a recording of positions over time, with associated tags, similar to an observation",
        "definitions": {
            "position": {
                "description": "Position details",
                "type": "object",
                "required": [
                    "timestamp",
                    "mocked",
                    "coords"
                ],
                "properties": {
                    "timestamp": {
                        "description": "Timestamp (ISO date string) of when the current position was obtained",
                        "type": "string",
                        "format": "date-time"
                    },
                    "mocked": {
                        "description": "`true` if the position was mocked",
                        "type": "boolean",
                        "default": false
                    },
                    "coords": {
                        "description": "Position details, should be self explanatory. Units in meters",
                        "type": "object",
                        "required": [
                            "latitude",
                            "longitude"
                        ],
                        "properties": {
                            "latitude": {
                                "type": "number"
                            },
                            "longitude": {
                                "type": "number"
                            },
                            "altitude": {
                                "type": "number"
                            },
                            "heading": {
                                "type": "number"
                            },
                            "speed": {
                                "type": "number"
                            },
                            "accuracy": {
                                "type": "number"
                            }
                        }
                    }
                }
            }
        },
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `track`",
                "type": "string",
                "const": "track"
            },
            "locations": {
                "type": "array",
                "description": "Array of positions along the track",
                "items": {
                    "$ref": "#/definitions/position"
                },
                "minItems": 2
            },
            "observationRefs": {
                "type": "array",
                "description": "References to any observations that this track is related to.",
                "items": {
                    "type": "object",
                    "properties": {
                        "docId": {
                            "description": "hex-encoded id of the element that this track references",
                            "type": "string",
                            "minLength": 1
                        },
                        "versionId": {
                            "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                            "type": "string",
                            "minLength": 1
                        }
                    },
                    "required": [
                        "docId",
                        "versionId"
                    ]
                }
            },
            "tags": {
                "type": "object",
                "description": "User-defined key-value pairs relevant to this track",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "presetRef": {
                "type": "object",
                "description": "References to the preset that this track is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this track references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            }
        },
        "required": [
            "schemaName",
            "locations",
            "tags",
            "observationRefs"
        ],
        "additionalProperties": false
    },
    "todo": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/todo/v1.json",
        "title": "Todo",
        "description": "A to-do item within a project",
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `todo`",
                "type": "string",
                "const": "todo"
            },
            "title": {
                "type": "string",
                "description": "The to-do item's title",
                "minLength": 1
            },
            "done": {
                "type": "boolean",
                "description": "Whether the to-do item has been completed"
            },
            "notes": {
                "type": "string",
                "description": "Optional free-form notes"
            },
            "dueDate": {
                "type": "string",
                "format": "date-time",
                "description": "Optional due date"
            }
        },
        "required": [
            "schemaName",
            "title",
            "done"
        ],
        "additionalProperties": false
    },
    "role": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/role/v1.json",
        "title": "Role",
        "type": "object",
        "properties": {
            "schemaName": {
                "type": "string",
                "const": "role"
            },
            "roleId": {
                "type": "string",
                "description": "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record",
                "minLength": 1
            },
            "fromIndex": {
                "type": "integer",
                "minimum": 0,
                "description": "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role."
            },
            "reason": {
                "type": "string",
                "description": "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator"
            }
        },
        "required": [
            "schemaName",
            "roleId",
            "fromIndex"
        ],
        "additionalProperties": false
    },
    "remoteDetectionAlert": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/remoteDetectionAlert/v1.json",
        "title": "RemoteDetectionAlert",
        "description": "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)",
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `remoteDetectionAlert`",
                "type": "string",
                "const": "remoteDetectionAlert"
            },
            "detectionDateStart": {
                "type": "string",
                "format": "date-time",
                "description": "Timestamp of when the detected alert started"
            },
            "detectionDateEnd": {
                "type": "string",
                "format": "date-time",
                "description": "Timestamp of when the detected alert ended"
            },
            "sourceId": {
                "type": "string",
                "description": "unique string identifiying this alert, different from the `docId`"
            },
            "metadata": {
                "type": "object",
                "description": "Additional metadata related to this alert. It is a map from a string to any element (including lists)",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "geometry": {
                "$ref": "http://comapeo.app/schemas/shared/geometry.json"
            }
        },
        "required": [
            "schemaName",
            "detectionDateStart",
            "detectionDateEnd",
            "sourceId",
            "metadata",
            "geometry"
        ],
        "additionalProperties": false
    },
    "projectSettings": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/project/v1.json",
        "title": "ProjectSettings",
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `project`",
                "type": "string",
                "const": "projectSettings"
            },
            "name": {
                "description": "name of the project",
                "type": "string"
            },
            "projectDescription": {
                "description": "description of the project",
                "type": "string"
            },
            "projectColor": {
                "description": "color associated with a project represented in 24 bit (#rrggbb)",
                "type": "string",
                "pattern": "^#[a-fA-F0-9]{6}$"
            },
            "sendStats": {
                "description": "Flag to toggle project stats collection / reporting",
                "type": "boolean"
            },
            "defaultPresets": {
                "type": "object",
                "properties": {
                    "point": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "area": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "vertex": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "line": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    },
                    "relation": {
                        "type": "array",
                        "items": {
                            "type": "string"
                        }
                    }
                },
                "required": [
                    "point",
                    "area",
                    "vertex",
                    "line",
                    "relation"
                ],
                "additionalProperties": false
            },
            "configMetadata": {
                "type": "object",
                "properties": {
                    "name": {
                        "type": "string",
                        "description": "Name of the configuration"
                    },
                    "buildDate": {
                        "type": "string",
                        "format": "date-time",
                        "description": "RFC3339-formatted datetime of when the configuration was built"
                    },
                    "importDate": {
                        "type": "string",
                        "format": "date-time",
                        "description": "RFC3339-formatted datetime of when the configuration was imported to the project"
                    },
                    "fileVersion": {
                        "type": "string",
                        "description": "version of the configuration file format as comver (MAJOR.MINOR)"
                    }
                },
                "additionalProperties": false,
                "required": [
                    "name",
                    "buildDate",
                    "importDate",
                    "fileVersion"
                ]
            }
        },
        "required": [
            "schemaName",
            "sendStats"
        ],
        "additionalProperties": false
    },
    "preset": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/preset/v1.json",
        "title": "Preset",
        "description": "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.",
        "definitions": {
            "tags": {
                "type": "object",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            }
        },
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `preset`",
                "type": "string",
                "const": "preset"
            },
            "name": {
                "description": "Name for the feature in default language.",
                "type": "string"
            },
            "geometry": {
                "description": "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`",
                "type": "array",
                "uniqueItems": true,
                "items": {
                    "type": "string",
                    "enum": [
                        "point",
                        "vertex",
                        "line",
                        "area",
                        "relation"
                    ]
                }
            },
            "tags": {
                "description": "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.",
                "$ref": "#/definitions/tags"
            },
            "addTags": {
                "description": "Tags that are added when changing to the preset (default is the same value as 'tags')",
                "$ref": "#/definitions/tags"
            },
            "removeTags": {
                "description": "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')",
                "$ref": "#/definitions/tags"
            },
            "fieldRefs": {
                "type": "array",
                "description": "References to any fields that this preset is related to.",
                "items": {
                    "type": "object",
                    "properties": {
                        "docId": {
                            "description": "hex-encoded id of the element that this observation references",
                            "type": "string",
                            "minLength": 1
                        },
                        "versionId": {
                            "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                            "type": "string",
                            "minLength": 1
                        }
                    },
                    "required": [
                        "docId",
                        "versionId"
                    ]
                }
            },
            "iconRef": {
                "type": "object",
                "description": "References to the icon that this preset is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            },
            "terms": {
                "description": "Synonyms or related terms (used for search)",
                "type": "array",
                "items": {
                    "type": "string"
                }
            },
            "color": {
                "description": "string representation of a color in 24 bit (#rrggbb)",
                "type": "string",
                "pattern": "^#[a-fA-F0-9]{6}$"
            }
        },
        "required": [
            "name",
            "geometry",
            "tags",
            "addTags",
            "removeTags",
            "fieldRefs",
            "schemaName",
            "terms"
        ],
        "additionalProperties": false
    },
    "observation": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/observation/v1.json",
        "title": "Observation",
        "description": "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'",
        "definitions": {
            "attachment": {
                "oneOf": [
                    {
                        "type": "object",
                        "properties": {
                            "driveDiscoveryId": {
                                "type": "string",
                                "description": "core discovery id for the drive that the attachment belongs to",
                                "minLength": 1
                            },
                            "name": {
                                "type": "string",
                                "description": "name of the attachment",
                                "minLength": 1
                            },
                            "type": {
                                "type": "string",
                                "description": "string that describes the type of the attachment",
                                "const": "photo"
                            },
                            "hash": {
                                "type": "string",
                                "description": "SHA256 hash of the attachment",
                                "minLength": 1
                            },
                            "photoExif": {
                                "type": "object",
                                "description": "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html",
                                "properties": {
                                    "ApertureValue": {
                                        "type": "number"
                                    },
                                    "ExposureTime": {
                                        "type": "number"
                                    },
                                    "Flash": {
                                        "type": "number"
                                    },
                                    "FNumber": {
                                        "type": "number"
                                    },
                                    "FocalLength": {
                                        "type": "number"
                                    },
                                    "ISOSpeedRatings": {
                                        "type": "number"
                                    },
                                    "ImageLength": {
                                        "type": "number"
                                    },
                                    "ImageWidth": {
                                        "type": "number"
                                    },
                                    "Make": {
                                        "type": "string"
                                    },
                                    "Model": {
                                        "type": "string"
                                    },
                                    "Orientation": {
                                        "type": "number"
                                    },
                                    "ShutterSpeedValue": {
                                        "type": "number"
                                    }
                                }
                            },
                            "createdAt": {
                                "description": "RFC3339-formatted datetime of when the first version of the attachment was created",
                                "type": "string",
                                "format": "date-time"
                            },
                            "position": {
                                "$ref": "#/definitions/position"
                            },
                            "external": {
                                "description": "Indicates whether the associated media was created from a source outside of CoMapeo",
                                "type": "boolean"
                            }
                        },
                        "required": [
                            "driveDiscoveryId",
                            "name",
                            "type",
                            "hash",
                            "external"
                        ]
                    },
                    {
                        "type": "object",
                        "properties": {
                            "driveDiscoveryId": {
                                "type": "string",
                                "description": "core discovery id for the drive that the attachment belongs to",
                                "minLength": 1
                            },
                            "name": {
                                "type": "string",
                                "description": "name of the attachment",
                                "minLength": 1
                            },
                            "type": {
                                "type": "string",
                                "description": "string that describes the type of the attachment",
                                "meta:enum": {
                                    "UNRECOGNIZED": "future attachment type"
                                },
                                "enum": [
                                    "attachment_type_unspecified",
                                    "video",
                                    "audio",
                                    "UNRECOGNIZED"
                                ]
                            },
                            "hash": {
                                "type": "string",
                                "description": "SHA256 hash of the attachment",
                                "minLength": 1
                            },
                            "createdAt": {
                                "description": "RFC3339-formatted datetime of when the first version of the attachment was created",
                                "type": "string",
                                "format": "date-time"
                            },
                            "position": {
                                "$ref": "#/definitions/position"
                            },
                            "external": {
                                "description": "Indicates whether the associated media was created from a source outside of CoMapeo",
                                "type": "boolean"
                            }
                        },
                        "required": [
                            "driveDiscoveryId",
                            "name",
                            "type",
                            "hash",
                            "external"
                        ]
                    }
                ]
            },
            "position": {
                "description": "Position details",
                "type": "object",
                "required": [
                    "timestamp",
                    "coords"
                ],
                "properties": {
                    "timestamp": {
                        "description": "Timestamp of when the current position was obtained",
                        "type": "string",
                        "format": "date-time"
                    },
                    "mocked": {
                        "description": "`true` if the position was mocked",
                        "type": "boolean",
                        "default": false
                    },
                    "coords": {
                        "description": "Position details, should be self explanatory. Units in meters",
                        "type": "object",
                        "required": [
                            "latitude",
                            "longitude"
                        ],
                        "properties": {
                            "latitude": {
                                "type": "number"
                            },
                            "longitude": {
                                "type": "number"
                            },
                            "altitude": {
                                "type": "number"
                            },
                            "altitudeAccuracy": {
                                "type": "number"
                            },
                            "heading": {
                                "type": "number"
                            },
                            "speed": {
                                "type": "number"
                            },
                            "accuracy": {
                                "type": "number"
                            }
                        }
                    }
                }
            }
        },
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `observation`",
                "type": "string",
                "const": "observation"
            },
            "lat": {
                "description": "latitude of the observation",
                "type": "number",
                "minimum": -90,
                "maximum": 90
            },
            "lon": {
                "description": "longitude of the observation",
                "type": "number",
                "minimum": -180,
                "maximum": 180
            },
            "attachments": {
                "type": "array",
                "description": "media or other data that are attached to this observation",
                "items": {
                    "$ref": "#/definitions/attachment"
                }
            },
            "tags": {
                "type": "object",
                "description": "User-defined key-value pairs relevant to this observation",
                "properties": {},
                "additionalProperties": {
                    "anyOf": [
                        {
                            "type": "boolean"
                        },
                        {
                            "type": "number"
                        },
                        {
                            "type": "string"
                        },
                        {
                            "type": "null"
                        },
                        {
                            "type": "array",
                            "items": {
                                "anyOf": [
                                    {
                                        "type": "boolean"
                                    },
                                    {
                                        "type": "number"
                                    },
                                    {
                                        "type": "string"
                                    },
                                    {
                                        "type": "null"
                                    }
                                ]
                            }
                        }
                    ]
                }
            },
            "metadata": {
                "description": "Additional metadata associated with the observation (e.g. location precision, altitude, heading)",
                "type": "object",
                "properties": {
                    "manualLocation": {
                        "description": "Whether location has been set manually",
                        "type": "boolean",
                        "default": false
                    },
                    "position": {
                        "$ref": "#/definitions/position"
                    },
                    "lastSavedPosition": {
                        "$ref": "#/definitions/position"
                    },
                    "positionProvider": {
                        "description": "Details of the location providers that were available on the device when the observation was recorded",
                        "type": "object",
                        "required": [
                            "locationServicesEnabled"
                        ],
                        "properties": {
                            "gpsAvailable": {
                                "description": "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)",
                                "type": "boolean"
                            },
                            "passiveAvailable": {
                                "description": "Whether the device is configured to lookup location based on wifi and bluetooth networks",
                                "type": "boolean"
                            },
                            "locationServicesEnabled": {
                                "description": "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)",
                                "type": "boolean"
                            },
                            "networkAvailable": {
                                "description": "Whether the device can lookup location based on cell phone towers",
                                "type": "boolean"
                            }
                        }
                    }
                },
                "additionalProperties": false
            },
            "presetRef": {
                "type": "object",
                "description": "References to the preset that this observation is related to.",
                "properties": {
                    "docId": {
                        "description": "hex-encoded id of the element that this observation references",
                        "type": "string",
                        "minLength": 1
                    },
                    "versionId": {
                        "description": "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "docId",
                    "versionId"
                ]
            }
        },
        "required": [
            "schemaName",
            "tags",
            "attachments"
        ],
        "additionalProperties": false
    },
    "icon": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/icon/v1.json",
        "title": "Icon",
        "description": "An Icon represents metadata to retrieve an Icon blob",
        "type": "object",
        "definitions": {
            "size": {
                "type": "string",
                "enum": [
                    "size_unspecified",
                    "small",
                    "medium",
                    "large"
                ]
            },
            "blobVersionId": {
                "description": "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'",
                "type": "string",
                "minLength": 1
            }
        },
        "properties": {
            "schemaName": {
                "description": "Must be `icon`",
                "type": "string",
                "const": "icon"
            },
            "name": {
                "type": "string",
                "minLength": 1
            },
            "variants": {
                "type": "array",
                "items": {
                    "type": "object",
                    "oneOf": [
                        {
                            "type": "object",
                            "properties": {
                                "mimeType": {
                                    "type": "string",
                                    "const": "image/png"
                                },
                                "size": {
                                    "$ref": "#/definitions/size"
                                },
                                "pixelDensity": {
                                    "type": "number",
                                    "enum": [
                                        1,
                                        2,
                                        3
                                    ]
                                },
                                "blobVersionId": {
                                    "$ref": "#/definitions/blobVersionId"
                                }
                            },
                            "required": [
                                "size",
                                "pixelDensity",
                                "blobVersionId",
                                "mimeType"
                            ]
                        },
                        {
                            "type": "object",
                            "properties": {
                                "size": {
                                    "$ref": "#/definitions/size"
                                },
                                "mimeType": {
                                    "type": "string",
                                    "const": "image/svg+xml"
                                },
                                "blobVersionId": {
                                    "$ref": "#/definitions/blobVersionId"
                                }
                            },
                            "required": [
                                "size",
                                "blobVersionId",
                                "mimeType"
                            ]
                        }
                    ]
                }
            }
        },
        "required": [
            "schemaName",
            "name",
            "variants"
        ],
        "additionalProperties": false
    },
    "field": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/field/v1.json",
        "title": "Field",
        "description": "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.",
        "type": "object",
        "properties": {
            "schemaName": {
                "description": "Must be `field`",
                "type": "string",
                "const": "field"
            },
            "tagKey": {
                "description": "They key in a tags object that this field applies to",
                "type": "string",
                "minLength": 1
            },
            "type": {
                "description": "Type of field - defines how the field is displayed to the user.",
                "type": "string",
                "meta:enum": {
                    "type_unspecified": "for backwards compatibility, unspecified type of appearance",
                    "text": "Freeform text field",
                    "number": "Allows only numbers",
                    "selectOne": "Select one item from a list of pre-defined options",
                    "selectMultiple": "Select any number of items from a list of pre-defined options",
                    "date": "Allows Dates encoded as ISO strings"
                },
                "enum": [
                    "type_unspecified",
                    "text",
                    "number",
                    "selectOne",
                    "selectMultiple",
                    "date",
                    "UNRECOGNIZED"
                ]
            },
            "label": {
                "description": "Default language label for the form field label",
                "type": "string",
                "minLength": 1
            },
            "appearance": {
                "description": "For text fields, display as a single-line or multi-line field",
                "type": "string",
                "meta:enum": {
                    "appearance_unspecified": "for backwards compatibility, unspecified type of appearance",
                    "singleline": "Text will be cut-off if more than one line",
                    "multiline": "Text will wrap to multiple lines within text field"
                },
                "enum": [
                    "appearance_unspecified",
                    "singleline",
                    "multiline",
                    "UNRECOGNIZED"
                ],
                "default": "multiline"
            },
            "snakeCase": {
                "description": "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)",
                "type": "boolean",
                "default": false
            },
            "options": {
                "description": "List of options the user can select for single- or multi-select fields",
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "label": {
                            "type": "string",
                            "minLength": 1
                        },
                        "value": {
                            "anyOf": [
                                {
                                    "type": "string"
                                },
                                {
                                    "type": "boolean"
                                },
                                {
                                    "type": "number"
                                },
                                {
                                    "type": "null"
                                }
                            ]
                        }
                    },
                    "required": [
                        "label",
                        "value"
                    ]
                }
            },
            "universal": {
                "description": "If true, this field will appear in the Add Field list for all presets",
                "type": "boolean",
                "default": false
            },
            "placeholder": {
                "description": "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.",
                "type": "string"
            },
            "helperText": {
                "description": "Additional context about the field, e.g. hints about how to answer the question.",
                "type": "string"
            }
        },
        "required": [
            "tagKey",
            "type",
            "label",
            "schemaName"
        ],
        "additionalProperties": false
    },
    "deviceInfo": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/deviceInfo/v1.json",
        "title": "DeviceInfo",
        "type": "object",
        "properties": {
            "schemaName": {
                "type": "string",
                "const": "deviceInfo"
            },
            "name": {
                "type": "string",
                "description": "Name of the device"
            },
            "deviceType": {
                "type": "string",
                "enum": [
                    "device_type_unspecified",
                    "mobile",
                    "tablet",
                    "desktop",
                    "selfHostedServer",
                    "UNRECOGNIZED"
                ],
                "description": "Type of device"
            },
            "selfHostedServerDetails": {
                "type": "object",
                "properties": {
                    "baseUrl": {
                        "description": "base URL for the server",
                        "type": "string",
                        "minLength": 1
                    }
                },
                "required": [
                    "baseUrl"
                ]
            }
        },
        "required": [
            "schemaName",
            "name",
            "deviceType"
        ],
        "additionalProperties": false
    },
    "coreOwnership": {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "$id": "http://mapeo.world/schemas/coreOwnership/v1.json",
        "title": "CoreOwnership",
        "description": "Which cores belong to which identity key?",
        "type": "object",
        "properties": {
            "schemaName": {
                "type": "string",
                "const": "coreOwnership"
            },
            "authCoreId": {
                "type": "string",
                "description": "Hex-encoded key of auth store writer core",
                "minLength": 1
            },
            "configCoreId": {
                "type": "string",
                "description": "Hex-encoded key of config store writer core",
                "minLength": 1
            },
            "dataCoreId": {
                "type": "string",
                "description": "Hex-encoded key of data store writer core",
                "minLength": 1
            },
            "blobCoreId": {
                "type": "string",
                "description": "Hex-encoded key of blob store writer core",
                "minLength": 1
            },
            "blobIndexCoreId": {
                "type": "string",
                "description": "Hex-encoded key of blobIndex store writer core",
                "minLength": 1
            }
        },
        "required": [
            "schemaName",
            "authCoreId",
            "configCoreId",
            "dataCoreId",
            "blobCoreId",
            "blobIndexCoreId"
        ]
    }
};
