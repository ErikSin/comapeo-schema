declare module 'json-schema' {
    interface JSONSchema7 {
        'meta:enum'?: Record<string, string> | undefined;
    }
}
export declare const docSchemas: {
    readonly translation: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/translation/v1.json";
        readonly description: "A translation is a translated message in a single language for a string property/field of any Mapeo record type";
        readonly title: "translation";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "translation";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly docRef: {
                readonly type: "object";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly docRefType: {
                readonly description: "type of the element that this translation references";
                readonly type: "string";
                readonly enum: readonly ["type_unspecified", "deviceInfo", "preset", "field", "observation", "projectSettings", "role", "track", "UNRECOGNIZED"];
            };
            readonly propertyRef: {
                readonly type: "string";
                readonly description: "identifier for translated field/property in dot-prop notation";
                readonly minLength: 1;
            };
            readonly languageCode: {
                readonly type: "string";
                readonly description: "three-letter ISO 169-3 language code";
                readonly minLength: 1;
                readonly maxLength: 3;
            };
            readonly regionCode: {
                readonly type: "string";
                readonly description: "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions";
                readonly minLength: 2;
                readonly maxLength: 3;
            };
            readonly message: {
                readonly type: "string";
                readonly description: "the translated string";
            };
        };
        readonly required: readonly ["schemaName", "docRef", "docRefType", "propertyRef", "languageCode", "message", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly track: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/track/v1.json";
        readonly title: "Track";
        readonly description: "A track is a recording of positions over time, with associated tags, similar to an observation";
        readonly definitions: {
            readonly position: {
                readonly description: "Position details";
                readonly type: "object";
                readonly required: readonly ["timestamp", "mocked", "coords"];
                readonly properties: {
                    readonly timestamp: {
                        readonly description: "Timestamp (ISO date string) of when the current position was obtained";
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly mocked: {
                        readonly description: "`true` if the position was mocked";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly coords: {
                        readonly description: "Position details, should be self explanatory. Units in meters";
                        readonly type: "object";
                        readonly required: readonly ["latitude", "longitude"];
                        readonly properties: {
                            readonly latitude: {
                                readonly type: "number";
                            };
                            readonly longitude: {
                                readonly type: "number";
                            };
                            readonly altitude: {
                                readonly type: "number";
                            };
                            readonly heading: {
                                readonly type: "number";
                            };
                            readonly speed: {
                                readonly type: "number";
                            };
                            readonly accuracy: {
                                readonly type: "number";
                            };
                        };
                    };
                };
            };
        };
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `track`";
                readonly type: "string";
                readonly const: "track";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly locations: {
                readonly type: "array";
                readonly description: "Array of positions along the track";
                readonly items: {
                    readonly $ref: "#/definitions/position";
                };
                readonly minItems: 2;
            };
            readonly observationRefs: {
                readonly type: "array";
                readonly description: "References to any observations that this track is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this track references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this track";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this track is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this track references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "locations", "tags", "observationRefs", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly todo: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/todo/v1.json";
        readonly title: "Todo";
        readonly description: "A to-do item within a project";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `todo`";
                readonly type: "string";
                readonly const: "todo";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly title: {
                readonly type: "string";
                readonly description: "The to-do item's title";
                readonly minLength: 1;
            };
            readonly done: {
                readonly type: "boolean";
                readonly description: "Whether the to-do item has been completed";
            };
            readonly notes: {
                readonly type: "string";
                readonly description: "Optional free-form notes";
            };
            readonly dueDate: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Optional due date";
            };
        };
        readonly required: readonly ["schemaName", "title", "done", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly role: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/role/v1.json";
        readonly title: "Role";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "role";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly roleId: {
                readonly type: "string";
                readonly description: "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record";
                readonly minLength: 1;
            };
            readonly fromIndex: {
                readonly type: "integer";
                readonly minimum: 0;
                readonly description: "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role.";
            };
            readonly reason: {
                readonly type: "string";
                readonly description: "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator";
            };
        };
        readonly required: readonly ["schemaName", "roleId", "fromIndex", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly remoteDetectionAlert: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/remoteDetectionAlert/v1.json";
        readonly title: "RemoteDetectionAlert";
        readonly description: "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `remoteDetectionAlert`";
                readonly type: "string";
                readonly const: "remoteDetectionAlert";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly detectionDateStart: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert started";
            };
            readonly detectionDateEnd: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert ended";
            };
            readonly sourceId: {
                readonly type: "string";
                readonly description: "unique string identifiying this alert, different from the `docId`";
            };
            readonly metadata: {
                readonly type: "object";
                readonly description: "Additional metadata related to this alert. It is a map from a string to any element (including lists)";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly geometry: {
                readonly $ref: "http://comapeo.app/schemas/shared/geometry.json";
            };
        };
        readonly required: readonly ["schemaName", "detectionDateStart", "detectionDateEnd", "sourceId", "metadata", "geometry", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly projectSettings: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/project/v1.json";
        readonly title: "ProjectSettings";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `project`";
                readonly type: "string";
                readonly const: "projectSettings";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly description: "name of the project";
                readonly type: "string";
            };
            readonly projectDescription: {
                readonly description: "description of the project";
                readonly type: "string";
            };
            readonly projectColor: {
                readonly description: "color associated with a project represented in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
            readonly sendStats: {
                readonly description: "Flag to toggle project stats collection / reporting";
                readonly type: "boolean";
            };
            readonly defaultPresets: {
                readonly type: "object";
                readonly properties: {
                    readonly point: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly area: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly vertex: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly line: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly relation: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                };
                readonly required: readonly ["point", "area", "vertex", "line", "relation"];
                readonly additionalProperties: false;
            };
            readonly configMetadata: {
                readonly type: "object";
                readonly properties: {
                    readonly name: {
                        readonly type: "string";
                        readonly description: "Name of the configuration";
                    };
                    readonly buildDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly description: "RFC3339-formatted datetime of when the configuration was built";
                    };
                    readonly importDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly description: "RFC3339-formatted datetime of when the configuration was imported to the project";
                    };
                    readonly fileVersion: {
                        readonly type: "string";
                        readonly description: "version of the configuration file format as comver (MAJOR.MINOR)";
                    };
                };
                readonly additionalProperties: false;
                readonly required: readonly ["name", "buildDate", "importDate", "fileVersion"];
            };
        };
        readonly required: readonly ["schemaName", "sendStats", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly preset: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/preset/v1.json";
        readonly title: "Preset";
        readonly description: "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.";
        readonly definitions: {
            readonly tags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
        };
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `preset`";
                readonly type: "string";
                readonly const: "preset";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly description: "Name for the feature in default language.";
                readonly type: "string";
            };
            readonly geometry: {
                readonly description: "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                    readonly enum: readonly ["point", "vertex", "line", "area", "relation"];
                };
            };
            readonly tags: {
                readonly description: "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.";
                readonly $ref: "#/definitions/tags";
            };
            readonly addTags: {
                readonly description: "Tags that are added when changing to the preset (default is the same value as 'tags')";
                readonly $ref: "#/definitions/tags";
            };
            readonly removeTags: {
                readonly description: "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')";
                readonly $ref: "#/definitions/tags";
            };
            readonly fieldRefs: {
                readonly type: "array";
                readonly description: "References to any fields that this preset is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly iconRef: {
                readonly type: "object";
                readonly description: "References to the icon that this preset is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly terms: {
                readonly description: "Synonyms or related terms (used for search)";
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly color: {
                readonly description: "string representation of a color in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
        };
        readonly required: readonly ["name", "geometry", "tags", "addTags", "removeTags", "fieldRefs", "schemaName", "terms", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly observation: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/observation/v1.json";
        readonly title: "Observation";
        readonly description: "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'";
        readonly definitions: {
            readonly attachment: {
                readonly oneOf: readonly [{
                    readonly type: "object";
                    readonly properties: {
                        readonly driveDiscoveryId: {
                            readonly type: "string";
                            readonly description: "core discovery id for the drive that the attachment belongs to";
                            readonly minLength: 1;
                        };
                        readonly name: {
                            readonly type: "string";
                            readonly description: "name of the attachment";
                            readonly minLength: 1;
                        };
                        readonly type: {
                            readonly type: "string";
                            readonly description: "string that describes the type of the attachment";
                            readonly const: "photo";
                        };
                        readonly hash: {
                            readonly type: "string";
                            readonly description: "SHA256 hash of the attachment";
                            readonly minLength: 1;
                        };
                        readonly photoExif: {
                            readonly type: "object";
                            readonly description: "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html";
                            readonly properties: {
                                readonly ApertureValue: {
                                    readonly type: "number";
                                };
                                readonly ExposureTime: {
                                    readonly type: "number";
                                };
                                readonly Flash: {
                                    readonly type: "number";
                                };
                                readonly FNumber: {
                                    readonly type: "number";
                                };
                                readonly FocalLength: {
                                    readonly type: "number";
                                };
                                readonly ISOSpeedRatings: {
                                    readonly type: "number";
                                };
                                readonly ImageLength: {
                                    readonly type: "number";
                                };
                                readonly ImageWidth: {
                                    readonly type: "number";
                                };
                                readonly Make: {
                                    readonly type: "string";
                                };
                                readonly Model: {
                                    readonly type: "string";
                                };
                                readonly Orientation: {
                                    readonly type: "number";
                                };
                                readonly ShutterSpeedValue: {
                                    readonly type: "number";
                                };
                            };
                        };
                        readonly createdAt: {
                            readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                            readonly type: "string";
                            readonly format: "date-time";
                        };
                        readonly position: {
                            readonly $ref: "#/definitions/position";
                        };
                        readonly external: {
                            readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                            readonly type: "boolean";
                        };
                    };
                    readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly driveDiscoveryId: {
                            readonly type: "string";
                            readonly description: "core discovery id for the drive that the attachment belongs to";
                            readonly minLength: 1;
                        };
                        readonly name: {
                            readonly type: "string";
                            readonly description: "name of the attachment";
                            readonly minLength: 1;
                        };
                        readonly type: {
                            readonly type: "string";
                            readonly description: "string that describes the type of the attachment";
                            readonly "meta:enum": {
                                readonly UNRECOGNIZED: "future attachment type";
                            };
                            readonly enum: readonly ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"];
                        };
                        readonly hash: {
                            readonly type: "string";
                            readonly description: "SHA256 hash of the attachment";
                            readonly minLength: 1;
                        };
                        readonly createdAt: {
                            readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                            readonly type: "string";
                            readonly format: "date-time";
                        };
                        readonly position: {
                            readonly $ref: "#/definitions/position";
                        };
                        readonly external: {
                            readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                            readonly type: "boolean";
                        };
                    };
                    readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                }];
            };
            readonly position: {
                readonly description: "Position details";
                readonly type: "object";
                readonly required: readonly ["timestamp", "coords"];
                readonly properties: {
                    readonly timestamp: {
                        readonly description: "Timestamp of when the current position was obtained";
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly mocked: {
                        readonly description: "`true` if the position was mocked";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly coords: {
                        readonly description: "Position details, should be self explanatory. Units in meters";
                        readonly type: "object";
                        readonly required: readonly ["latitude", "longitude"];
                        readonly properties: {
                            readonly latitude: {
                                readonly type: "number";
                            };
                            readonly longitude: {
                                readonly type: "number";
                            };
                            readonly altitude: {
                                readonly type: "number";
                            };
                            readonly altitudeAccuracy: {
                                readonly type: "number";
                            };
                            readonly heading: {
                                readonly type: "number";
                            };
                            readonly speed: {
                                readonly type: "number";
                            };
                            readonly accuracy: {
                                readonly type: "number";
                            };
                        };
                    };
                };
            };
        };
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `observation`";
                readonly type: "string";
                readonly const: "observation";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly lat: {
                readonly description: "latitude of the observation";
                readonly type: "number";
                readonly minimum: -90;
                readonly maximum: 90;
            };
            readonly lon: {
                readonly description: "longitude of the observation";
                readonly type: "number";
                readonly minimum: -180;
                readonly maximum: 180;
            };
            readonly attachments: {
                readonly type: "array";
                readonly description: "media or other data that are attached to this observation";
                readonly items: {
                    readonly $ref: "#/definitions/attachment";
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this observation";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly metadata: {
                readonly description: "Additional metadata associated with the observation (e.g. location precision, altitude, heading)";
                readonly type: "object";
                readonly properties: {
                    readonly manualLocation: {
                        readonly description: "Whether location has been set manually";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly position: {
                        readonly $ref: "#/definitions/position";
                    };
                    readonly lastSavedPosition: {
                        readonly $ref: "#/definitions/position";
                    };
                    readonly positionProvider: {
                        readonly description: "Details of the location providers that were available on the device when the observation was recorded";
                        readonly type: "object";
                        readonly required: readonly ["locationServicesEnabled"];
                        readonly properties: {
                            readonly gpsAvailable: {
                                readonly description: "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)";
                                readonly type: "boolean";
                            };
                            readonly passiveAvailable: {
                                readonly description: "Whether the device is configured to lookup location based on wifi and bluetooth networks";
                                readonly type: "boolean";
                            };
                            readonly locationServicesEnabled: {
                                readonly description: "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)";
                                readonly type: "boolean";
                            };
                            readonly networkAvailable: {
                                readonly description: "Whether the device can lookup location based on cell phone towers";
                                readonly type: "boolean";
                            };
                        };
                    };
                };
                readonly additionalProperties: false;
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this observation is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "tags", "attachments", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly icon: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/icon/v1.json";
        readonly title: "Icon";
        readonly description: "An Icon represents metadata to retrieve an Icon blob";
        readonly type: "object";
        readonly definitions: {
            readonly size: {
                readonly type: "string";
                readonly enum: readonly ["size_unspecified", "small", "medium", "large"];
            };
            readonly blobVersionId: {
                readonly description: "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
        };
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `icon`";
                readonly type: "string";
                readonly const: "icon";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly variants: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly oneOf: readonly [{
                        readonly type: "object";
                        readonly properties: {
                            readonly mimeType: {
                                readonly type: "string";
                                readonly const: "image/png";
                            };
                            readonly size: {
                                readonly $ref: "#/definitions/size";
                            };
                            readonly pixelDensity: {
                                readonly type: "number";
                                readonly enum: readonly [1, 2, 3];
                            };
                            readonly blobVersionId: {
                                readonly $ref: "#/definitions/blobVersionId";
                            };
                        };
                        readonly required: readonly ["size", "pixelDensity", "blobVersionId", "mimeType"];
                    }, {
                        readonly type: "object";
                        readonly properties: {
                            readonly size: {
                                readonly $ref: "#/definitions/size";
                            };
                            readonly mimeType: {
                                readonly type: "string";
                                readonly const: "image/svg+xml";
                            };
                            readonly blobVersionId: {
                                readonly $ref: "#/definitions/blobVersionId";
                            };
                        };
                        readonly required: readonly ["size", "blobVersionId", "mimeType"];
                    }];
                };
            };
        };
        readonly required: readonly ["schemaName", "name", "variants", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly field: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/field/v1.json";
        readonly title: "Field";
        readonly description: "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `field`";
                readonly type: "string";
                readonly const: "field";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly tagKey: {
                readonly description: "They key in a tags object that this field applies to";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly type: {
                readonly description: "Type of field - defines how the field is displayed to the user.";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly type_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly text: "Freeform text field";
                    readonly number: "Allows only numbers";
                    readonly selectOne: "Select one item from a list of pre-defined options";
                    readonly selectMultiple: "Select any number of items from a list of pre-defined options";
                    readonly date: "Allows Dates encoded as ISO strings";
                };
                readonly enum: readonly ["type_unspecified", "text", "number", "selectOne", "selectMultiple", "date", "UNRECOGNIZED"];
            };
            readonly label: {
                readonly description: "Default language label for the form field label";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly appearance: {
                readonly description: "For text fields, display as a single-line or multi-line field";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly appearance_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly singleline: "Text will be cut-off if more than one line";
                    readonly multiline: "Text will wrap to multiple lines within text field";
                };
                readonly enum: readonly ["appearance_unspecified", "singleline", "multiline", "UNRECOGNIZED"];
                readonly default: "multiline";
            };
            readonly snakeCase: {
                readonly description: "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly options: {
                readonly description: "List of options the user can select for single- or multi-select fields";
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly label: {
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly value: {
                            readonly anyOf: readonly [{
                                readonly type: "string";
                            }, {
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    };
                    readonly required: readonly ["label", "value"];
                };
            };
            readonly universal: {
                readonly description: "If true, this field will appear in the Add Field list for all presets";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly placeholder: {
                readonly description: "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.";
                readonly type: "string";
            };
            readonly helperText: {
                readonly description: "Additional context about the field, e.g. hints about how to answer the question.";
                readonly type: "string";
            };
        };
        readonly required: readonly ["tagKey", "type", "label", "schemaName", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly deviceInfo: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/deviceInfo/v1.json";
        readonly title: "DeviceInfo";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "deviceInfo";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly type: "string";
                readonly description: "Name of the device";
            };
            readonly deviceType: {
                readonly type: "string";
                readonly enum: readonly ["device_type_unspecified", "mobile", "tablet", "desktop", "selfHostedServer", "UNRECOGNIZED"];
                readonly description: "Type of device";
            };
            readonly selfHostedServerDetails: {
                readonly type: "object";
                readonly properties: {
                    readonly baseUrl: {
                        readonly description: "base URL for the server";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["baseUrl"];
            };
        };
        readonly required: readonly ["schemaName", "name", "deviceType", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly coreOwnership: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/coreOwnership/v1.json";
        readonly title: "CoreOwnership";
        readonly description: "Which cores belong to which identity key?";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "coreOwnership";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly authCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of auth store writer core";
                readonly minLength: 1;
            };
            readonly configCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of config store writer core";
                readonly minLength: 1;
            };
            readonly dataCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of data store writer core";
                readonly minLength: 1;
            };
            readonly blobCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of blob store writer core";
                readonly minLength: 1;
            };
            readonly blobIndexCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of blobIndex store writer core";
                readonly minLength: 1;
            };
        };
        readonly required: readonly ["schemaName", "authCoreId", "configCoreId", "dataCoreId", "blobCoreId", "blobIndexCoreId", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
    };
};
export declare const dereferencedDocSchemas: {
    readonly translation: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/translation/v1.json";
        readonly description: "A translation is a translated message in a single language for a string property/field of any Mapeo record type";
        readonly title: "translation";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "translation";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly docRef: {
                readonly type: "object";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly docRefType: {
                readonly description: "type of the element that this translation references";
                readonly type: "string";
                readonly enum: readonly ["type_unspecified", "deviceInfo", "preset", "field", "observation", "projectSettings", "role", "track", "UNRECOGNIZED"];
            };
            readonly propertyRef: {
                readonly type: "string";
                readonly description: "identifier for translated field/property in dot-prop notation";
                readonly minLength: 1;
            };
            readonly languageCode: {
                readonly type: "string";
                readonly description: "three-letter ISO 169-3 language code";
                readonly minLength: 1;
                readonly maxLength: 3;
            };
            readonly regionCode: {
                readonly type: "string";
                readonly description: "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions";
                readonly minLength: 2;
                readonly maxLength: 3;
            };
            readonly message: {
                readonly type: "string";
                readonly description: "the translated string";
            };
        };
        readonly required: readonly ["schemaName", "docRef", "docRefType", "propertyRef", "languageCode", "message", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly track: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/track/v1.json";
        readonly title: "Track";
        readonly description: "A track is a recording of positions over time, with associated tags, similar to an observation";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `track`";
                readonly type: "string";
                readonly const: "track";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly locations: {
                readonly type: "array";
                readonly description: "Array of positions along the track";
                readonly items: {
                    readonly description: "Position details";
                    readonly type: "object";
                    readonly required: readonly ["timestamp", "mocked", "coords"];
                    readonly properties: {
                        readonly timestamp: {
                            readonly description: "Timestamp (ISO date string) of when the current position was obtained";
                            readonly type: "string";
                            readonly format: "date-time";
                        };
                        readonly mocked: {
                            readonly description: "`true` if the position was mocked";
                            readonly type: "boolean";
                            readonly default: false;
                        };
                        readonly coords: {
                            readonly description: "Position details, should be self explanatory. Units in meters";
                            readonly type: "object";
                            readonly required: readonly ["latitude", "longitude"];
                            readonly properties: {
                                readonly latitude: {
                                    readonly type: "number";
                                };
                                readonly longitude: {
                                    readonly type: "number";
                                };
                                readonly altitude: {
                                    readonly type: "number";
                                };
                                readonly heading: {
                                    readonly type: "number";
                                };
                                readonly speed: {
                                    readonly type: "number";
                                };
                                readonly accuracy: {
                                    readonly type: "number";
                                };
                            };
                        };
                    };
                };
                readonly minItems: 2;
            };
            readonly observationRefs: {
                readonly type: "array";
                readonly description: "References to any observations that this track is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this track references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this track";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this track is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this track references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "locations", "tags", "observationRefs", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly todo: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/todo/v1.json";
        readonly title: "Todo";
        readonly description: "A to-do item within a project";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `todo`";
                readonly type: "string";
                readonly const: "todo";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly title: {
                readonly type: "string";
                readonly description: "The to-do item's title";
                readonly minLength: 1;
            };
            readonly done: {
                readonly type: "boolean";
                readonly description: "Whether the to-do item has been completed";
            };
            readonly notes: {
                readonly type: "string";
                readonly description: "Optional free-form notes";
            };
            readonly dueDate: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Optional due date";
            };
        };
        readonly required: readonly ["schemaName", "title", "done", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly role: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/role/v1.json";
        readonly title: "Role";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "role";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly roleId: {
                readonly type: "string";
                readonly description: "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record";
                readonly minLength: 1;
            };
            readonly fromIndex: {
                readonly type: "integer";
                readonly minimum: 0;
                readonly description: "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role.";
            };
            readonly reason: {
                readonly type: "string";
                readonly description: "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator";
            };
        };
        readonly required: readonly ["schemaName", "roleId", "fromIndex", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly remoteDetectionAlert: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/remoteDetectionAlert/v1.json";
        readonly title: "RemoteDetectionAlert";
        readonly description: "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `remoteDetectionAlert`";
                readonly type: "string";
                readonly const: "remoteDetectionAlert";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly detectionDateStart: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert started";
            };
            readonly detectionDateEnd: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert ended";
            };
            readonly sourceId: {
                readonly type: "string";
                readonly description: "unique string identifiying this alert, different from the `docId`";
            };
            readonly metadata: {
                readonly type: "object";
                readonly description: "Additional metadata related to this alert. It is a map from a string to any element (including lists)";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly geometry: {
                readonly $schema: "http://json-schema.org/draft-07/schema#";
                readonly $id: "http://comapeo.app/schemas/shared/geometry.json";
                readonly title: "Geometry";
                readonly type: "object";
                readonly description: "A subset of the GeoJSON geometry object.";
                readonly oneOf: readonly [{
                    readonly title: "Point";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["Point"];
                        };
                        readonly coordinates: {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "LineString";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["LineString"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }, {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }];
                            readonly minItems: 2;
                            readonly description: "@minItems 2";
                            readonly additionalItems: {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "MultiLineString";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["MultiLineString"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly minItems: 2;
                                readonly description: "@minItems 2";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly minItems: 2;
                                readonly description: "@minItems 2";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "Polygon";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["Polygon"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly title: "LinearRing";
                                readonly type: "array";
                                readonly minItems: 4;
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly description: "@minItems 4";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly title: "LinearRing";
                                readonly type: "array";
                                readonly minItems: 4;
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly description: "@minItems 4";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "MultiPoint";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["MultiPoint"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "MultiPolygon";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["MultiPolygon"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                };
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }];
                readonly required: readonly [];
                readonly additionalProperties: false;
                readonly $defs: {
                    readonly position: {
                        readonly title: "Position";
                        readonly type: "array";
                        readonly minItems: 2;
                        readonly maxItems: 2;
                        readonly items: readonly [{
                            readonly type: "number";
                            readonly description: "longitude";
                            readonly minimum: -180;
                            readonly maximum: 180;
                        }, {
                            readonly type: "number";
                            readonly description: "latitude";
                            readonly minimum: -90;
                            readonly maximum: 90;
                        }];
                        readonly description: "@minItems 2\n@maxItems 2";
                    };
                    readonly linearRing: {
                        readonly title: "LinearRing";
                        readonly type: "array";
                        readonly minItems: 4;
                        readonly items: readonly [{
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }, {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }, {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }, {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }];
                        readonly description: "@minItems 4";
                        readonly additionalItems: {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        };
                    };
                };
            };
        };
        readonly required: readonly ["schemaName", "detectionDateStart", "detectionDateEnd", "sourceId", "metadata", "geometry", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly projectSettings: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/project/v1.json";
        readonly title: "ProjectSettings";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `project`";
                readonly type: "string";
                readonly const: "projectSettings";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly description: "name of the project";
                readonly type: "string";
            };
            readonly projectDescription: {
                readonly description: "description of the project";
                readonly type: "string";
            };
            readonly projectColor: {
                readonly description: "color associated with a project represented in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
            readonly sendStats: {
                readonly description: "Flag to toggle project stats collection / reporting";
                readonly type: "boolean";
            };
            readonly defaultPresets: {
                readonly type: "object";
                readonly properties: {
                    readonly point: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly area: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly vertex: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly line: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly relation: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                };
                readonly required: readonly ["point", "area", "vertex", "line", "relation"];
                readonly additionalProperties: false;
            };
            readonly configMetadata: {
                readonly type: "object";
                readonly properties: {
                    readonly name: {
                        readonly type: "string";
                        readonly description: "Name of the configuration";
                    };
                    readonly buildDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly description: "RFC3339-formatted datetime of when the configuration was built";
                    };
                    readonly importDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly description: "RFC3339-formatted datetime of when the configuration was imported to the project";
                    };
                    readonly fileVersion: {
                        readonly type: "string";
                        readonly description: "version of the configuration file format as comver (MAJOR.MINOR)";
                    };
                };
                readonly additionalProperties: false;
                readonly required: readonly ["name", "buildDate", "importDate", "fileVersion"];
            };
        };
        readonly required: readonly ["schemaName", "sendStats", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly preset: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/preset/v1.json";
        readonly title: "Preset";
        readonly description: "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `preset`";
                readonly type: "string";
                readonly const: "preset";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly description: "Name for the feature in default language.";
                readonly type: "string";
            };
            readonly geometry: {
                readonly description: "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                    readonly enum: readonly ["point", "vertex", "line", "area", "relation"];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
                readonly description: "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.";
            };
            readonly addTags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
                readonly description: "Tags that are added when changing to the preset (default is the same value as 'tags')";
            };
            readonly removeTags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
                readonly description: "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')";
            };
            readonly fieldRefs: {
                readonly type: "array";
                readonly description: "References to any fields that this preset is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly iconRef: {
                readonly type: "object";
                readonly description: "References to the icon that this preset is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly terms: {
                readonly description: "Synonyms or related terms (used for search)";
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly color: {
                readonly description: "string representation of a color in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
        };
        readonly required: readonly ["name", "geometry", "tags", "addTags", "removeTags", "fieldRefs", "schemaName", "terms", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly observation: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/observation/v1.json";
        readonly title: "Observation";
        readonly description: "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `observation`";
                readonly type: "string";
                readonly const: "observation";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly lat: {
                readonly description: "latitude of the observation";
                readonly type: "number";
                readonly minimum: -90;
                readonly maximum: 90;
            };
            readonly lon: {
                readonly description: "longitude of the observation";
                readonly type: "number";
                readonly minimum: -180;
                readonly maximum: 180;
            };
            readonly attachments: {
                readonly type: "array";
                readonly description: "media or other data that are attached to this observation";
                readonly items: {
                    readonly oneOf: readonly [{
                        readonly type: "object";
                        readonly properties: {
                            readonly driveDiscoveryId: {
                                readonly type: "string";
                                readonly description: "core discovery id for the drive that the attachment belongs to";
                                readonly minLength: 1;
                            };
                            readonly name: {
                                readonly type: "string";
                                readonly description: "name of the attachment";
                                readonly minLength: 1;
                            };
                            readonly type: {
                                readonly type: "string";
                                readonly description: "string that describes the type of the attachment";
                                readonly const: "photo";
                            };
                            readonly hash: {
                                readonly type: "string";
                                readonly description: "SHA256 hash of the attachment";
                                readonly minLength: 1;
                            };
                            readonly photoExif: {
                                readonly type: "object";
                                readonly description: "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html";
                                readonly properties: {
                                    readonly ApertureValue: {
                                        readonly type: "number";
                                    };
                                    readonly ExposureTime: {
                                        readonly type: "number";
                                    };
                                    readonly Flash: {
                                        readonly type: "number";
                                    };
                                    readonly FNumber: {
                                        readonly type: "number";
                                    };
                                    readonly FocalLength: {
                                        readonly type: "number";
                                    };
                                    readonly ISOSpeedRatings: {
                                        readonly type: "number";
                                    };
                                    readonly ImageLength: {
                                        readonly type: "number";
                                    };
                                    readonly ImageWidth: {
                                        readonly type: "number";
                                    };
                                    readonly Make: {
                                        readonly type: "string";
                                    };
                                    readonly Model: {
                                        readonly type: "string";
                                    };
                                    readonly Orientation: {
                                        readonly type: "number";
                                    };
                                    readonly ShutterSpeedValue: {
                                        readonly type: "number";
                                    };
                                };
                            };
                            readonly createdAt: {
                                readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly position: {
                                readonly description: "Position details";
                                readonly type: "object";
                                readonly required: readonly ["timestamp", "coords"];
                                readonly properties: {
                                    readonly timestamp: {
                                        readonly description: "Timestamp of when the current position was obtained";
                                        readonly type: "string";
                                        readonly format: "date-time";
                                    };
                                    readonly mocked: {
                                        readonly description: "`true` if the position was mocked";
                                        readonly type: "boolean";
                                        readonly default: false;
                                    };
                                    readonly coords: {
                                        readonly description: "Position details, should be self explanatory. Units in meters";
                                        readonly type: "object";
                                        readonly required: readonly ["latitude", "longitude"];
                                        readonly properties: {
                                            readonly latitude: {
                                                readonly type: "number";
                                            };
                                            readonly longitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitudeAccuracy: {
                                                readonly type: "number";
                                            };
                                            readonly heading: {
                                                readonly type: "number";
                                            };
                                            readonly speed: {
                                                readonly type: "number";
                                            };
                                            readonly accuracy: {
                                                readonly type: "number";
                                            };
                                        };
                                    };
                                };
                            };
                            readonly external: {
                                readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                                readonly type: "boolean";
                            };
                        };
                        readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                    }, {
                        readonly type: "object";
                        readonly properties: {
                            readonly driveDiscoveryId: {
                                readonly type: "string";
                                readonly description: "core discovery id for the drive that the attachment belongs to";
                                readonly minLength: 1;
                            };
                            readonly name: {
                                readonly type: "string";
                                readonly description: "name of the attachment";
                                readonly minLength: 1;
                            };
                            readonly type: {
                                readonly type: "string";
                                readonly description: "string that describes the type of the attachment";
                                readonly "meta:enum": {
                                    readonly UNRECOGNIZED: "future attachment type";
                                };
                                readonly enum: readonly ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"];
                            };
                            readonly hash: {
                                readonly type: "string";
                                readonly description: "SHA256 hash of the attachment";
                                readonly minLength: 1;
                            };
                            readonly createdAt: {
                                readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly position: {
                                readonly description: "Position details";
                                readonly type: "object";
                                readonly required: readonly ["timestamp", "coords"];
                                readonly properties: {
                                    readonly timestamp: {
                                        readonly description: "Timestamp of when the current position was obtained";
                                        readonly type: "string";
                                        readonly format: "date-time";
                                    };
                                    readonly mocked: {
                                        readonly description: "`true` if the position was mocked";
                                        readonly type: "boolean";
                                        readonly default: false;
                                    };
                                    readonly coords: {
                                        readonly description: "Position details, should be self explanatory. Units in meters";
                                        readonly type: "object";
                                        readonly required: readonly ["latitude", "longitude"];
                                        readonly properties: {
                                            readonly latitude: {
                                                readonly type: "number";
                                            };
                                            readonly longitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitudeAccuracy: {
                                                readonly type: "number";
                                            };
                                            readonly heading: {
                                                readonly type: "number";
                                            };
                                            readonly speed: {
                                                readonly type: "number";
                                            };
                                            readonly accuracy: {
                                                readonly type: "number";
                                            };
                                        };
                                    };
                                };
                            };
                            readonly external: {
                                readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                                readonly type: "boolean";
                            };
                        };
                        readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                    }];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this observation";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly metadata: {
                readonly description: "Additional metadata associated with the observation (e.g. location precision, altitude, heading)";
                readonly type: "object";
                readonly properties: {
                    readonly manualLocation: {
                        readonly description: "Whether location has been set manually";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly position: {
                        readonly description: "Position details";
                        readonly type: "object";
                        readonly required: readonly ["timestamp", "coords"];
                        readonly properties: {
                            readonly timestamp: {
                                readonly description: "Timestamp of when the current position was obtained";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly mocked: {
                                readonly description: "`true` if the position was mocked";
                                readonly type: "boolean";
                                readonly default: false;
                            };
                            readonly coords: {
                                readonly description: "Position details, should be self explanatory. Units in meters";
                                readonly type: "object";
                                readonly required: readonly ["latitude", "longitude"];
                                readonly properties: {
                                    readonly latitude: {
                                        readonly type: "number";
                                    };
                                    readonly longitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitudeAccuracy: {
                                        readonly type: "number";
                                    };
                                    readonly heading: {
                                        readonly type: "number";
                                    };
                                    readonly speed: {
                                        readonly type: "number";
                                    };
                                    readonly accuracy: {
                                        readonly type: "number";
                                    };
                                };
                            };
                        };
                    };
                    readonly lastSavedPosition: {
                        readonly description: "Position details";
                        readonly type: "object";
                        readonly required: readonly ["timestamp", "coords"];
                        readonly properties: {
                            readonly timestamp: {
                                readonly description: "Timestamp of when the current position was obtained";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly mocked: {
                                readonly description: "`true` if the position was mocked";
                                readonly type: "boolean";
                                readonly default: false;
                            };
                            readonly coords: {
                                readonly description: "Position details, should be self explanatory. Units in meters";
                                readonly type: "object";
                                readonly required: readonly ["latitude", "longitude"];
                                readonly properties: {
                                    readonly latitude: {
                                        readonly type: "number";
                                    };
                                    readonly longitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitudeAccuracy: {
                                        readonly type: "number";
                                    };
                                    readonly heading: {
                                        readonly type: "number";
                                    };
                                    readonly speed: {
                                        readonly type: "number";
                                    };
                                    readonly accuracy: {
                                        readonly type: "number";
                                    };
                                };
                            };
                        };
                    };
                    readonly positionProvider: {
                        readonly description: "Details of the location providers that were available on the device when the observation was recorded";
                        readonly type: "object";
                        readonly required: readonly ["locationServicesEnabled"];
                        readonly properties: {
                            readonly gpsAvailable: {
                                readonly description: "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)";
                                readonly type: "boolean";
                            };
                            readonly passiveAvailable: {
                                readonly description: "Whether the device is configured to lookup location based on wifi and bluetooth networks";
                                readonly type: "boolean";
                            };
                            readonly locationServicesEnabled: {
                                readonly description: "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)";
                                readonly type: "boolean";
                            };
                            readonly networkAvailable: {
                                readonly description: "Whether the device can lookup location based on cell phone towers";
                                readonly type: "boolean";
                            };
                        };
                    };
                };
                readonly additionalProperties: false;
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this observation is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "tags", "attachments", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly icon: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/icon/v1.json";
        readonly title: "Icon";
        readonly description: "An Icon represents metadata to retrieve an Icon blob";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `icon`";
                readonly type: "string";
                readonly const: "icon";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly variants: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly oneOf: readonly [{
                        readonly type: "object";
                        readonly properties: {
                            readonly mimeType: {
                                readonly type: "string";
                                readonly const: "image/png";
                            };
                            readonly size: {
                                readonly type: "string";
                                readonly enum: readonly ["size_unspecified", "small", "medium", "large"];
                            };
                            readonly pixelDensity: {
                                readonly type: "number";
                                readonly enum: readonly [1, 2, 3];
                            };
                            readonly blobVersionId: {
                                readonly description: "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                        };
                        readonly required: readonly ["size", "pixelDensity", "blobVersionId", "mimeType"];
                    }, {
                        readonly type: "object";
                        readonly properties: {
                            readonly size: {
                                readonly type: "string";
                                readonly enum: readonly ["size_unspecified", "small", "medium", "large"];
                            };
                            readonly mimeType: {
                                readonly type: "string";
                                readonly const: "image/svg+xml";
                            };
                            readonly blobVersionId: {
                                readonly description: "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                        };
                        readonly required: readonly ["size", "blobVersionId", "mimeType"];
                    }];
                };
            };
        };
        readonly required: readonly ["schemaName", "name", "variants", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly field: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/field/v1.json";
        readonly title: "Field";
        readonly description: "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `field`";
                readonly type: "string";
                readonly const: "field";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly tagKey: {
                readonly description: "They key in a tags object that this field applies to";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly type: {
                readonly description: "Type of field - defines how the field is displayed to the user.";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly type_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly text: "Freeform text field";
                    readonly number: "Allows only numbers";
                    readonly selectOne: "Select one item from a list of pre-defined options";
                    readonly selectMultiple: "Select any number of items from a list of pre-defined options";
                    readonly date: "Allows Dates encoded as ISO strings";
                };
                readonly enum: readonly ["type_unspecified", "text", "number", "selectOne", "selectMultiple", "date", "UNRECOGNIZED"];
            };
            readonly label: {
                readonly description: "Default language label for the form field label";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly appearance: {
                readonly description: "For text fields, display as a single-line or multi-line field";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly appearance_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly singleline: "Text will be cut-off if more than one line";
                    readonly multiline: "Text will wrap to multiple lines within text field";
                };
                readonly enum: readonly ["appearance_unspecified", "singleline", "multiline", "UNRECOGNIZED"];
                readonly default: "multiline";
            };
            readonly snakeCase: {
                readonly description: "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly options: {
                readonly description: "List of options the user can select for single- or multi-select fields";
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly label: {
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly value: {
                            readonly anyOf: readonly [{
                                readonly type: "string";
                            }, {
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    };
                    readonly required: readonly ["label", "value"];
                };
            };
            readonly universal: {
                readonly description: "If true, this field will appear in the Add Field list for all presets";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly placeholder: {
                readonly description: "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.";
                readonly type: "string";
            };
            readonly helperText: {
                readonly description: "Additional context about the field, e.g. hints about how to answer the question.";
                readonly type: "string";
            };
        };
        readonly required: readonly ["tagKey", "type", "label", "schemaName", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly deviceInfo: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/deviceInfo/v1.json";
        readonly title: "DeviceInfo";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "deviceInfo";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly type: "string";
                readonly description: "Name of the device";
            };
            readonly deviceType: {
                readonly type: "string";
                readonly enum: readonly ["device_type_unspecified", "mobile", "tablet", "desktop", "selfHostedServer", "UNRECOGNIZED"];
                readonly description: "Type of device";
            };
            readonly selfHostedServerDetails: {
                readonly type: "object";
                readonly properties: {
                    readonly baseUrl: {
                        readonly description: "base URL for the server";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["baseUrl"];
            };
        };
        readonly required: readonly ["schemaName", "name", "deviceType", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    };
    readonly coreOwnership: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/coreOwnership/v1.json";
        readonly title: "CoreOwnership";
        readonly description: "Which cores belong to which identity key?";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly type: "string";
                readonly const: "coreOwnership";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly authCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of auth store writer core";
                readonly minLength: 1;
            };
            readonly configCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of config store writer core";
                readonly minLength: 1;
            };
            readonly dataCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of data store writer core";
                readonly minLength: 1;
            };
            readonly blobCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of blob store writer core";
                readonly minLength: 1;
            };
            readonly blobIndexCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of blobIndex store writer core";
                readonly minLength: 1;
            };
        };
        readonly required: readonly ["schemaName", "authCoreId", "configCoreId", "dataCoreId", "blobCoreId", "blobIndexCoreId", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
    };
};
export declare const valueSchemas: {
    readonly translation: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/translation/v1.json";
        readonly description: "A translation is a translated message in a single language for a string property/field of any Mapeo record type";
        readonly title: "translation";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly type: "string";
                readonly const: "translation";
            };
            readonly docRef: {
                readonly type: "object";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly docRefType: {
                readonly description: "type of the element that this translation references";
                readonly type: "string";
                readonly enum: readonly ["type_unspecified", "deviceInfo", "preset", "field", "observation", "projectSettings", "role", "track", "UNRECOGNIZED"];
            };
            readonly propertyRef: {
                readonly type: "string";
                readonly description: "identifier for translated field/property in dot-prop notation";
                readonly minLength: 1;
            };
            readonly languageCode: {
                readonly type: "string";
                readonly description: "three-letter ISO 169-3 language code";
                readonly minLength: 1;
                readonly maxLength: 3;
            };
            readonly regionCode: {
                readonly type: "string";
                readonly description: "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions";
                readonly minLength: 2;
                readonly maxLength: 3;
            };
            readonly message: {
                readonly type: "string";
                readonly description: "the translated string";
            };
        };
        readonly required: readonly ["schemaName", "docRef", "docRefType", "propertyRef", "languageCode", "message"];
        readonly additionalProperties: false;
    };
    readonly track: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/track/v1.json";
        readonly title: "Track";
        readonly description: "A track is a recording of positions over time, with associated tags, similar to an observation";
        readonly definitions: {
            readonly position: {
                readonly description: "Position details";
                readonly type: "object";
                readonly required: readonly ["timestamp", "mocked", "coords"];
                readonly properties: {
                    readonly timestamp: {
                        readonly description: "Timestamp (ISO date string) of when the current position was obtained";
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly mocked: {
                        readonly description: "`true` if the position was mocked";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly coords: {
                        readonly description: "Position details, should be self explanatory. Units in meters";
                        readonly type: "object";
                        readonly required: readonly ["latitude", "longitude"];
                        readonly properties: {
                            readonly latitude: {
                                readonly type: "number";
                            };
                            readonly longitude: {
                                readonly type: "number";
                            };
                            readonly altitude: {
                                readonly type: "number";
                            };
                            readonly heading: {
                                readonly type: "number";
                            };
                            readonly speed: {
                                readonly type: "number";
                            };
                            readonly accuracy: {
                                readonly type: "number";
                            };
                        };
                    };
                };
            };
        };
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `track`";
                readonly type: "string";
                readonly const: "track";
            };
            readonly locations: {
                readonly type: "array";
                readonly description: "Array of positions along the track";
                readonly items: {
                    readonly $ref: "#/definitions/position";
                };
                readonly minItems: 2;
            };
            readonly observationRefs: {
                readonly type: "array";
                readonly description: "References to any observations that this track is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this track references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this track";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this track is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this track references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "locations", "tags", "observationRefs"];
        readonly additionalProperties: false;
    };
    readonly todo: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/todo/v1.json";
        readonly title: "Todo";
        readonly description: "A to-do item within a project";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `todo`";
                readonly type: "string";
                readonly const: "todo";
            };
            readonly title: {
                readonly type: "string";
                readonly description: "The to-do item's title";
                readonly minLength: 1;
            };
            readonly done: {
                readonly type: "boolean";
                readonly description: "Whether the to-do item has been completed";
            };
            readonly notes: {
                readonly type: "string";
                readonly description: "Optional free-form notes";
            };
            readonly dueDate: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Optional due date";
            };
        };
        readonly required: readonly ["schemaName", "title", "done"];
        readonly additionalProperties: false;
    };
    readonly role: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/role/v1.json";
        readonly title: "Role";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly type: "string";
                readonly const: "role";
            };
            readonly roleId: {
                readonly type: "string";
                readonly description: "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record";
                readonly minLength: 1;
            };
            readonly fromIndex: {
                readonly type: "integer";
                readonly minimum: 0;
                readonly description: "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role.";
            };
            readonly reason: {
                readonly type: "string";
                readonly description: "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator";
            };
        };
        readonly required: readonly ["schemaName", "roleId", "fromIndex"];
        readonly additionalProperties: false;
    };
    readonly remoteDetectionAlert: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/remoteDetectionAlert/v1.json";
        readonly title: "RemoteDetectionAlert";
        readonly description: "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `remoteDetectionAlert`";
                readonly type: "string";
                readonly const: "remoteDetectionAlert";
            };
            readonly detectionDateStart: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert started";
            };
            readonly detectionDateEnd: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert ended";
            };
            readonly sourceId: {
                readonly type: "string";
                readonly description: "unique string identifiying this alert, different from the `docId`";
            };
            readonly metadata: {
                readonly type: "object";
                readonly description: "Additional metadata related to this alert. It is a map from a string to any element (including lists)";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly geometry: {
                readonly $ref: "http://comapeo.app/schemas/shared/geometry.json";
            };
        };
        readonly required: readonly ["schemaName", "detectionDateStart", "detectionDateEnd", "sourceId", "metadata", "geometry"];
        readonly additionalProperties: false;
    };
    readonly projectSettings: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/project/v1.json";
        readonly title: "ProjectSettings";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `project`";
                readonly type: "string";
                readonly const: "projectSettings";
            };
            readonly name: {
                readonly description: "name of the project";
                readonly type: "string";
            };
            readonly projectDescription: {
                readonly description: "description of the project";
                readonly type: "string";
            };
            readonly projectColor: {
                readonly description: "color associated with a project represented in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
            readonly sendStats: {
                readonly description: "Flag to toggle project stats collection / reporting";
                readonly type: "boolean";
            };
            readonly defaultPresets: {
                readonly type: "object";
                readonly properties: {
                    readonly point: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly area: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly vertex: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly line: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                    readonly relation: {
                        readonly type: "array";
                        readonly items: {
                            readonly type: "string";
                        };
                    };
                };
                readonly required: readonly ["point", "area", "vertex", "line", "relation"];
                readonly additionalProperties: false;
            };
            readonly configMetadata: {
                readonly type: "object";
                readonly properties: {
                    readonly name: {
                        readonly type: "string";
                        readonly description: "Name of the configuration";
                    };
                    readonly buildDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly description: "RFC3339-formatted datetime of when the configuration was built";
                    };
                    readonly importDate: {
                        readonly type: "string";
                        readonly format: "date-time";
                        readonly description: "RFC3339-formatted datetime of when the configuration was imported to the project";
                    };
                    readonly fileVersion: {
                        readonly type: "string";
                        readonly description: "version of the configuration file format as comver (MAJOR.MINOR)";
                    };
                };
                readonly additionalProperties: false;
                readonly required: readonly ["name", "buildDate", "importDate", "fileVersion"];
            };
        };
        readonly required: readonly ["schemaName", "sendStats"];
        readonly additionalProperties: false;
    };
    readonly preset: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/preset/v1.json";
        readonly title: "Preset";
        readonly description: "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.";
        readonly definitions: {
            readonly tags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
        };
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `preset`";
                readonly type: "string";
                readonly const: "preset";
            };
            readonly name: {
                readonly description: "Name for the feature in default language.";
                readonly type: "string";
            };
            readonly geometry: {
                readonly description: "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                    readonly enum: readonly ["point", "vertex", "line", "area", "relation"];
                };
            };
            readonly tags: {
                readonly description: "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.";
                readonly $ref: "#/definitions/tags";
            };
            readonly addTags: {
                readonly description: "Tags that are added when changing to the preset (default is the same value as 'tags')";
                readonly $ref: "#/definitions/tags";
            };
            readonly removeTags: {
                readonly description: "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')";
                readonly $ref: "#/definitions/tags";
            };
            readonly fieldRefs: {
                readonly type: "array";
                readonly description: "References to any fields that this preset is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly iconRef: {
                readonly type: "object";
                readonly description: "References to the icon that this preset is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly terms: {
                readonly description: "Synonyms or related terms (used for search)";
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly color: {
                readonly description: "string representation of a color in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
        };
        readonly required: readonly ["name", "geometry", "tags", "addTags", "removeTags", "fieldRefs", "schemaName", "terms"];
        readonly additionalProperties: false;
    };
    readonly observation: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/observation/v1.json";
        readonly title: "Observation";
        readonly description: "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'";
        readonly definitions: {
            readonly attachment: {
                readonly oneOf: readonly [{
                    readonly type: "object";
                    readonly properties: {
                        readonly driveDiscoveryId: {
                            readonly type: "string";
                            readonly description: "core discovery id for the drive that the attachment belongs to";
                            readonly minLength: 1;
                        };
                        readonly name: {
                            readonly type: "string";
                            readonly description: "name of the attachment";
                            readonly minLength: 1;
                        };
                        readonly type: {
                            readonly type: "string";
                            readonly description: "string that describes the type of the attachment";
                            readonly const: "photo";
                        };
                        readonly hash: {
                            readonly type: "string";
                            readonly description: "SHA256 hash of the attachment";
                            readonly minLength: 1;
                        };
                        readonly photoExif: {
                            readonly type: "object";
                            readonly description: "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html";
                            readonly properties: {
                                readonly ApertureValue: {
                                    readonly type: "number";
                                };
                                readonly ExposureTime: {
                                    readonly type: "number";
                                };
                                readonly Flash: {
                                    readonly type: "number";
                                };
                                readonly FNumber: {
                                    readonly type: "number";
                                };
                                readonly FocalLength: {
                                    readonly type: "number";
                                };
                                readonly ISOSpeedRatings: {
                                    readonly type: "number";
                                };
                                readonly ImageLength: {
                                    readonly type: "number";
                                };
                                readonly ImageWidth: {
                                    readonly type: "number";
                                };
                                readonly Make: {
                                    readonly type: "string";
                                };
                                readonly Model: {
                                    readonly type: "string";
                                };
                                readonly Orientation: {
                                    readonly type: "number";
                                };
                                readonly ShutterSpeedValue: {
                                    readonly type: "number";
                                };
                            };
                        };
                        readonly createdAt: {
                            readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                            readonly type: "string";
                            readonly format: "date-time";
                        };
                        readonly position: {
                            readonly $ref: "#/definitions/position";
                        };
                        readonly external: {
                            readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                            readonly type: "boolean";
                        };
                    };
                    readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                }, {
                    readonly type: "object";
                    readonly properties: {
                        readonly driveDiscoveryId: {
                            readonly type: "string";
                            readonly description: "core discovery id for the drive that the attachment belongs to";
                            readonly minLength: 1;
                        };
                        readonly name: {
                            readonly type: "string";
                            readonly description: "name of the attachment";
                            readonly minLength: 1;
                        };
                        readonly type: {
                            readonly type: "string";
                            readonly description: "string that describes the type of the attachment";
                            readonly "meta:enum": {
                                readonly UNRECOGNIZED: "future attachment type";
                            };
                            readonly enum: readonly ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"];
                        };
                        readonly hash: {
                            readonly type: "string";
                            readonly description: "SHA256 hash of the attachment";
                            readonly minLength: 1;
                        };
                        readonly createdAt: {
                            readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                            readonly type: "string";
                            readonly format: "date-time";
                        };
                        readonly position: {
                            readonly $ref: "#/definitions/position";
                        };
                        readonly external: {
                            readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                            readonly type: "boolean";
                        };
                    };
                    readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                }];
            };
            readonly position: {
                readonly description: "Position details";
                readonly type: "object";
                readonly required: readonly ["timestamp", "coords"];
                readonly properties: {
                    readonly timestamp: {
                        readonly description: "Timestamp of when the current position was obtained";
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly mocked: {
                        readonly description: "`true` if the position was mocked";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly coords: {
                        readonly description: "Position details, should be self explanatory. Units in meters";
                        readonly type: "object";
                        readonly required: readonly ["latitude", "longitude"];
                        readonly properties: {
                            readonly latitude: {
                                readonly type: "number";
                            };
                            readonly longitude: {
                                readonly type: "number";
                            };
                            readonly altitude: {
                                readonly type: "number";
                            };
                            readonly altitudeAccuracy: {
                                readonly type: "number";
                            };
                            readonly heading: {
                                readonly type: "number";
                            };
                            readonly speed: {
                                readonly type: "number";
                            };
                            readonly accuracy: {
                                readonly type: "number";
                            };
                        };
                    };
                };
            };
        };
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `observation`";
                readonly type: "string";
                readonly const: "observation";
            };
            readonly lat: {
                readonly description: "latitude of the observation";
                readonly type: "number";
                readonly minimum: -90;
                readonly maximum: 90;
            };
            readonly lon: {
                readonly description: "longitude of the observation";
                readonly type: "number";
                readonly minimum: -180;
                readonly maximum: 180;
            };
            readonly attachments: {
                readonly type: "array";
                readonly description: "media or other data that are attached to this observation";
                readonly items: {
                    readonly $ref: "#/definitions/attachment";
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this observation";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly metadata: {
                readonly description: "Additional metadata associated with the observation (e.g. location precision, altitude, heading)";
                readonly type: "object";
                readonly properties: {
                    readonly manualLocation: {
                        readonly description: "Whether location has been set manually";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly position: {
                        readonly $ref: "#/definitions/position";
                    };
                    readonly lastSavedPosition: {
                        readonly $ref: "#/definitions/position";
                    };
                    readonly positionProvider: {
                        readonly description: "Details of the location providers that were available on the device when the observation was recorded";
                        readonly type: "object";
                        readonly required: readonly ["locationServicesEnabled"];
                        readonly properties: {
                            readonly gpsAvailable: {
                                readonly description: "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)";
                                readonly type: "boolean";
                            };
                            readonly passiveAvailable: {
                                readonly description: "Whether the device is configured to lookup location based on wifi and bluetooth networks";
                                readonly type: "boolean";
                            };
                            readonly locationServicesEnabled: {
                                readonly description: "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)";
                                readonly type: "boolean";
                            };
                            readonly networkAvailable: {
                                readonly description: "Whether the device can lookup location based on cell phone towers";
                                readonly type: "boolean";
                            };
                        };
                    };
                };
                readonly additionalProperties: false;
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this observation is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "tags", "attachments"];
        readonly additionalProperties: false;
    };
    readonly icon: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/icon/v1.json";
        readonly title: "Icon";
        readonly description: "An Icon represents metadata to retrieve an Icon blob";
        readonly type: "object";
        readonly definitions: {
            readonly size: {
                readonly type: "string";
                readonly enum: readonly ["size_unspecified", "small", "medium", "large"];
            };
            readonly blobVersionId: {
                readonly description: "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
        };
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `icon`";
                readonly type: "string";
                readonly const: "icon";
            };
            readonly name: {
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly variants: {
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly oneOf: readonly [{
                        readonly type: "object";
                        readonly properties: {
                            readonly mimeType: {
                                readonly type: "string";
                                readonly const: "image/png";
                            };
                            readonly size: {
                                readonly $ref: "#/definitions/size";
                            };
                            readonly pixelDensity: {
                                readonly type: "number";
                                readonly enum: readonly [1, 2, 3];
                            };
                            readonly blobVersionId: {
                                readonly $ref: "#/definitions/blobVersionId";
                            };
                        };
                        readonly required: readonly ["size", "pixelDensity", "blobVersionId", "mimeType"];
                    }, {
                        readonly type: "object";
                        readonly properties: {
                            readonly size: {
                                readonly $ref: "#/definitions/size";
                            };
                            readonly mimeType: {
                                readonly type: "string";
                                readonly const: "image/svg+xml";
                            };
                            readonly blobVersionId: {
                                readonly $ref: "#/definitions/blobVersionId";
                            };
                        };
                        readonly required: readonly ["size", "blobVersionId", "mimeType"];
                    }];
                };
            };
        };
        readonly required: readonly ["schemaName", "name", "variants"];
        readonly additionalProperties: false;
    };
    readonly field: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/field/v1.json";
        readonly title: "Field";
        readonly description: "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly description: "Must be `field`";
                readonly type: "string";
                readonly const: "field";
            };
            readonly tagKey: {
                readonly description: "They key in a tags object that this field applies to";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly type: {
                readonly description: "Type of field - defines how the field is displayed to the user.";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly type_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly text: "Freeform text field";
                    readonly number: "Allows only numbers";
                    readonly selectOne: "Select one item from a list of pre-defined options";
                    readonly selectMultiple: "Select any number of items from a list of pre-defined options";
                    readonly date: "Allows Dates encoded as ISO strings";
                };
                readonly enum: readonly ["type_unspecified", "text", "number", "selectOne", "selectMultiple", "date", "UNRECOGNIZED"];
            };
            readonly label: {
                readonly description: "Default language label for the form field label";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly appearance: {
                readonly description: "For text fields, display as a single-line or multi-line field";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly appearance_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly singleline: "Text will be cut-off if more than one line";
                    readonly multiline: "Text will wrap to multiple lines within text field";
                };
                readonly enum: readonly ["appearance_unspecified", "singleline", "multiline", "UNRECOGNIZED"];
                readonly default: "multiline";
            };
            readonly snakeCase: {
                readonly description: "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly options: {
                readonly description: "List of options the user can select for single- or multi-select fields";
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly label: {
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly value: {
                            readonly anyOf: readonly [{
                                readonly type: "string";
                            }, {
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    };
                    readonly required: readonly ["label", "value"];
                };
            };
            readonly universal: {
                readonly description: "If true, this field will appear in the Add Field list for all presets";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly placeholder: {
                readonly description: "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.";
                readonly type: "string";
            };
            readonly helperText: {
                readonly description: "Additional context about the field, e.g. hints about how to answer the question.";
                readonly type: "string";
            };
        };
        readonly required: readonly ["tagKey", "type", "label", "schemaName"];
        readonly additionalProperties: false;
    };
    readonly deviceInfo: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/deviceInfo/v1.json";
        readonly title: "DeviceInfo";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly type: "string";
                readonly const: "deviceInfo";
            };
            readonly name: {
                readonly type: "string";
                readonly description: "Name of the device";
            };
            readonly deviceType: {
                readonly type: "string";
                readonly enum: readonly ["device_type_unspecified", "mobile", "tablet", "desktop", "selfHostedServer", "UNRECOGNIZED"];
                readonly description: "Type of device";
            };
            readonly selfHostedServerDetails: {
                readonly type: "object";
                readonly properties: {
                    readonly baseUrl: {
                        readonly description: "base URL for the server";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["baseUrl"];
            };
        };
        readonly required: readonly ["schemaName", "name", "deviceType"];
        readonly additionalProperties: false;
    };
    readonly coreOwnership: {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/coreOwnership/v1.json";
        readonly title: "CoreOwnership";
        readonly description: "Which cores belong to which identity key?";
        readonly type: "object";
        readonly properties: {
            readonly schemaName: {
                readonly type: "string";
                readonly const: "coreOwnership";
            };
            readonly authCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of auth store writer core";
                readonly minLength: 1;
            };
            readonly configCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of config store writer core";
                readonly minLength: 1;
            };
            readonly dataCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of data store writer core";
                readonly minLength: 1;
            };
            readonly blobCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of blob store writer core";
                readonly minLength: 1;
            };
            readonly blobIndexCoreId: {
                readonly type: "string";
                readonly description: "Hex-encoded key of blobIndex store writer core";
                readonly minLength: 1;
            };
        };
        readonly required: readonly ["schemaName", "authCoreId", "configCoreId", "dataCoreId", "blobCoreId", "blobIndexCoreId"];
    };
};
