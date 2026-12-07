import { ExhaustivenessError, parseVersionId } from './utils.js';
import { valueSchemas, } from '../index.js';
export const convertProjectSettings = (mapeoDoc) => {
    const { defaultPresets } = mapeoDoc;
    const colorRegex = RegExp(valueSchemas.projectSettings.properties.projectColor.pattern);
    if (mapeoDoc.projectColor && !colorRegex.test(mapeoDoc.projectColor)) {
        throw new Error(`invalid color string ${mapeoDoc.projectColor}`);
    }
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        defaultPresets: defaultPresets
            ? {
                point: defaultPresets.point.map((p) => Buffer.from(p, 'hex')),
                area: defaultPresets.area.map((a) => Buffer.from(a, 'hex')),
                vertex: defaultPresets.vertex.map((v) => Buffer.from(v, 'hex')),
                line: defaultPresets.line.map((l) => Buffer.from(l, 'hex')),
                relation: defaultPresets.relation.map((r) => Buffer.from(r, 'hex')),
            }
            : undefined,
    };
};
export const convertField = (mapeoDoc) => {
    return {
        common: convertCommon(mapeoDoc),
        // Spread to ensure that we do not miss any fields (otherwise optional
        // fields on the protoObj that exist on mapeoDoc will be missed)
        ...mapeoDoc,
        // Set defaults for optional fields
        options: mapeoDoc.options
            ? mapeoDoc.options.map((opt) => {
                return {
                    label: opt.label,
                    value: convertTagPrimitive(opt.value),
                };
            })
            : [],
        universal: Boolean(mapeoDoc.universal),
    };
};
export const convertPreset = (mapeoDoc) => {
    const colorRegex = RegExp(valueSchemas.preset.properties.color.pattern);
    if (mapeoDoc.color && !colorRegex.test(mapeoDoc.color)) {
        throw new Error(`invalid color string ${mapeoDoc.color}`);
    }
    let iconRef;
    if (mapeoDoc.iconRef) {
        iconRef = {
            docId: Buffer.from(mapeoDoc.iconRef.docId, 'hex'),
            versionId: parseVersionId(mapeoDoc.iconRef.versionId),
        };
    }
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        tags: convertTags(mapeoDoc.tags),
        addTags: convertTags(mapeoDoc.addTags),
        removeTags: convertTags(mapeoDoc.removeTags),
        fieldRefs: mapeoDoc.fieldRefs.map(({ docId, versionId }) => ({
            docId: Buffer.from(docId, 'hex'),
            versionId: parseVersionId(versionId),
        })),
        iconRef,
    };
};
export const convertObservation = (mapeoDoc) => {
    const attachments = mapeoDoc.attachments.map(convertAttachment);
    let presetRef;
    if (mapeoDoc.presetRef) {
        presetRef = {
            docId: Buffer.from(mapeoDoc.presetRef.docId, 'hex'),
            versionId: parseVersionId(mapeoDoc.presetRef.versionId),
        };
    }
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        attachments,
        tags: convertTags(mapeoDoc.tags),
        presetRef,
    };
};
export const convertRole = (mapeoDoc) => {
    const roleId = Buffer.from(mapeoDoc.roleId, 'hex');
    if (roleId.length === 0) {
        throw new Error('Invalid roleId');
    }
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        roleId: Buffer.from(mapeoDoc.roleId, 'hex'),
    };
};
export const convertDeviceInfo = (mapeoDoc) => {
    const { selfHostedServerDetails } = mapeoDoc;
    if (selfHostedServerDetails) {
        try {
            new URL(selfHostedServerDetails.baseUrl || '');
        }
        catch (_err) {
            throw new Error('deviceInfo.selfHostedServerDetails.baseUrl is not a valid URL');
        }
    }
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
    };
};
export const convertTodo = (mapeoDoc) => {
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        dueDate: mapeoDoc.dueDate,
    };
};
export const convertCoreOwnership = (mapeoDoc) => {
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        authCoreId: Buffer.from(mapeoDoc.authCoreId, 'hex'),
        configCoreId: Buffer.from(mapeoDoc.configCoreId, 'hex'),
        dataCoreId: Buffer.from(mapeoDoc.dataCoreId, 'hex'),
        blobCoreId: Buffer.from(mapeoDoc.blobCoreId, 'hex'),
        blobIndexCoreId: Buffer.from(mapeoDoc.blobIndexCoreId, 'hex'),
    };
};
export const convertIcon = (mapeoDoc) => {
    const { variants, ...rest } = mapeoDoc;
    return {
        common: convertCommon(mapeoDoc),
        ...rest,
        variants: convertIconVariants(variants),
    };
};
function convertIconVariants(variants) {
    return variants.map((variant) => {
        const { size, blobVersionId } = variant;
        switch (variant.mimeType) {
            case 'image/png':
                return {
                    variant: {
                        $case: 'pngIcon',
                        pngIcon: {
                            pixelDensity: convertIconPixelDensity(variant.pixelDensity),
                        },
                    },
                    size,
                    blobVersionId: parseVersionId(blobVersionId),
                };
            case 'image/svg+xml':
                return {
                    variant: {
                        $case: 'svgIcon',
                        svgIcon: {},
                    },
                    size,
                    blobVersionId: parseVersionId(blobVersionId),
                };
            default:
                throw new ExhaustivenessError(variant);
        }
    });
}
function convertIconPixelDensity(pixelDensity) {
    switch (pixelDensity) {
        case 1:
            return 'x1';
        case 2:
            return 'x2';
        case 3:
            return 'x3';
    }
}
export const convertTranslation = (mapeoDoc) => {
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        docRef: {
            docId: Buffer.from(mapeoDoc.docRef.docId, 'hex'),
            versionId: parseVersionId(mapeoDoc.docRef.versionId),
        },
    };
};
export const convertTrack = (mapeoDoc) => {
    if (mapeoDoc.locations.length < 2) {
        throw new Error('Track must have at least 2 locations');
    }
    const observationRefs = mapeoDoc.observationRefs.map(({ docId, versionId }) => {
        return {
            docId: Buffer.from(docId, 'hex'),
            versionId: parseVersionId(versionId),
        };
    });
    let presetRef;
    if (mapeoDoc.presetRef) {
        presetRef = {
            docId: Buffer.from(mapeoDoc.presetRef.docId, 'hex'),
            versionId: parseVersionId(mapeoDoc.presetRef.versionId),
        };
    }
    const track = {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        observationRefs,
        presetRef,
        tags: convertTags(mapeoDoc.tags),
        locations: mapeoDoc.locations,
    };
    return track;
};
export const convertRemoteDetectionAlert = (mapeoDoc) => {
    // TODO: should we add a check for sourceId? (so that it complies with the id format we expect?)
    return {
        common: convertCommon(mapeoDoc),
        ...mapeoDoc,
        metadata: convertTags(mapeoDoc.metadata),
    };
};
function convertCommon(common) {
    return {
        docId: Buffer.from(common.docId, 'hex'),
        originalVersionId: common.originalVersionId
            ? parseVersionId(common.originalVersionId)
            : undefined,
        createdAt: common.createdAt,
        updatedAt: common.updatedAt,
        links: common.links.map((link) => parseVersionId(link)),
        deleted: common.deleted,
    };
}
function convertTags(tags) {
    return Object.keys(tags).reduce((acc, k) => {
        acc[k] = convertTagValue(tags[k]);
        return acc;
    }, {});
}
function convertTagValue(tagValue) {
    let kind;
    if (Array.isArray(tagValue)) {
        kind = {
            $case: 'list_value',
            list_value: {
                list_value: tagValue
                    .filter((v) => typeof v !== 'undefined')
                    .map((v) => convertTagPrimitive(v)),
            },
        };
    }
    else {
        kind = {
            $case: 'primitive_value',
            primitive_value: convertTagPrimitive(tagValue),
        };
    }
    return { kind };
}
function convertTagPrimitive(tagPrimitive) {
    let kind;
    switch (typeof tagPrimitive) {
        case 'boolean':
            kind = {
                $case: 'boolean_value',
                boolean_value: tagPrimitive,
            };
            break;
        case 'string':
            kind = {
                $case: 'string_value',
                string_value: tagPrimitive,
            };
            break;
        case 'number':
            kind = {
                $case: 'number_value',
                number_value: tagPrimitive,
            };
            break;
        case 'undefined':
            kind = undefined;
            break;
        case 'object': // null
            kind = {
                $case: 'null_value',
                null_value: 'NULL_VALUE',
            };
            break;
        default:
            throw new ExhaustivenessError(tagPrimitive);
    }
    return { kind };
}
function convertAttachment(attachment) {
    if (attachment.type === 'photo') {
        return {
            driveDiscoveryId: Buffer.from(attachment.driveDiscoveryId, 'hex'),
            name: attachment.name,
            type: attachment.type,
            hash: Buffer.from(attachment.hash, 'hex'),
            photoExif: attachment.photoExif,
            createdAt: attachment.createdAt,
            position: attachment.position,
            external: attachment.external,
        };
    }
    else
        return {
            driveDiscoveryId: Buffer.from(attachment.driveDiscoveryId, 'hex'),
            name: attachment.name,
            type: attachment.type,
            hash: Buffer.from(attachment.hash, 'hex'),
            createdAt: attachment.createdAt,
            position: attachment.position,
            external: attachment.external,
        };
}
