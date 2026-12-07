import { assert, ExhaustivenessError, getVersionId, } from './utils.js';
function ensure(condition, objectName, propertyName) {
    assert(condition, `${objectName} missing required property ${propertyName}`);
}
export const convertProjectSettings = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, defaultPresets, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    let configMetadata;
    if (rest.configMetadata) {
        configMetadata = convertConfigMetadata(rest.configMetadata);
    }
    return {
        ...jsonSchemaCommon,
        ...rest,
        defaultPresets: defaultPresets
            ? {
                point: defaultPresets.point.map((p) => p.toString('hex')),
                area: defaultPresets.area.map((a) => a.toString('hex')),
                vertex: defaultPresets.vertex.map((v) => v.toString('hex')),
                line: defaultPresets.line.map((l) => l.toString('hex')),
                relation: defaultPresets.relation.map((r) => r.toString('hex')),
            }
            : undefined,
        configMetadata,
    };
};
function convertConfigMetadata(configMetadata) {
    // TODO: Consider moving this default to the frontend.
    const defaultDate = new Date(0).toISOString();
    const { name, importDate = defaultDate, buildDate = defaultDate, fileVersion, } = configMetadata;
    return { name, importDate, buildDate, fileVersion };
}
export const convertObservation = (message, versionObj) => {
    const { common, metadata, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    let presetRef;
    if (rest.presetRef) {
        ensure(rest.presetRef.versionId, 'observation.presetRef', 'versionId');
        presetRef = {
            docId: rest.presetRef.docId.toString('hex'),
            versionId: getVersionId(rest.presetRef.versionId),
        };
    }
    const attachments = [];
    for (const attachment of message.attachments) {
        try {
            const converted = convertAttachment(attachment);
            attachments.push(converted);
        }
        catch (_err) {
            // TODO: Log something here.
        }
    }
    const obs = {
        ...jsonSchemaCommon,
        ...rest,
        attachments,
        tags: convertTags(message.tags),
        metadata: metadata ? removeInvalidPositionMetadata(metadata) : {},
        presetRef,
    };
    return obs;
};
export const convertField = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, tagKey, type, label, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    ensure(tagKey, 'field', 'tagKey');
    return {
        ...jsonSchemaCommon,
        ...rest,
        tagKey: tagKey,
        label: label || tagKey,
        type,
        options: message.options.length > 0
            ? message.options.reduce((acc, { label, value }) => {
                // Filter out any options where value is undefined (this would still be valid protobuf, but not valid for our code)
                if (!value)
                    return acc;
                const convertedValue = convertTagPrimitive(value);
                if (typeof convertedValue === 'undefined')
                    return acc;
                acc.push({ label, value: convertedValue });
                return acc;
            }, [])
            : undefined,
    };
};
export const convertPreset = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    const geometry = rest.geometry.filter((geomType) => geomType !== 'UNRECOGNIZED');
    let iconRef;
    if (rest.iconRef) {
        ensure(rest.iconRef.versionId, 'preset.iconRef', 'versionId');
        iconRef = {
            docId: rest.iconRef.docId.toString('hex'),
            versionId: getVersionId(rest.iconRef.versionId),
        };
    }
    return {
        ...jsonSchemaCommon,
        ...rest,
        geometry,
        tags: convertTags(rest.tags),
        addTags: convertTags(rest.addTags),
        removeTags: convertTags(rest.removeTags),
        fieldRefs: rest.fieldRefs.map(({ docId, versionId }) => {
            if (!versionId)
                throw new Error('missing fieldRef.versionId for preset');
            return {
                docId: docId.toString('hex'),
                versionId: getVersionId(versionId),
            };
        }),
        iconRef,
    };
};
export const convertRole = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, fromIndex, roleId, ...rest } = message;
    ensure(roleId.length, 'role', 'roleId');
    ensure(typeof fromIndex === 'number', 'role', 'fromIndex');
    const jsonSchemaCommon = convertCommon(common, versionObj);
    return {
        ...jsonSchemaCommon,
        ...rest,
        roleId: roleId.toString('hex'),
        fromIndex,
    };
};
export const convertDeviceInfo = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    return {
        ...jsonSchemaCommon,
        ...rest,
    };
};
export const convertCoreOwnership = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, authCoreId, configCoreId, dataCoreId, blobCoreId, blobIndexCoreId, coreSignatures, ...rest } = message;
    ensure(coreSignatures, 'coreOwnership', 'coreSignatures');
    ensure(authCoreId.byteLength, 'coreOwnership', 'authCoreId');
    ensure(configCoreId.byteLength, 'coreOwnership', 'configCoreId');
    ensure(dataCoreId.byteLength, 'coreOwnership', 'dataCoreId');
    ensure(blobCoreId.byteLength, 'coreOwnership', 'blobCoreId');
    ensure(blobIndexCoreId.byteLength, 'coreOwnership', 'blobIndexCoreId');
    const jsonSchemaCommon = convertCommon(common, versionObj);
    return {
        ...jsonSchemaCommon,
        ...rest,
        authCoreId: authCoreId.toString('hex'),
        configCoreId: configCoreId.toString('hex'),
        dataCoreId: dataCoreId.toString('hex'),
        blobCoreId: blobCoreId.toString('hex'),
        blobIndexCoreId: blobIndexCoreId.toString('hex'),
        coreSignatures,
    };
};
export const convertIcon = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    const variants = [];
    for (const variant of message.variants) {
        try {
            const converted = convertIconVariant(variant);
            variants.push(converted);
        }
        catch (_err) {
            // TODO: Log something here.
        }
    }
    return { ...jsonSchemaCommon, ...rest, variants };
};
export const convertTranslation = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, propertyRef, languageCode, regionCode, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    ensure(message.docRef, 'translation', 'docRef');
    ensure(message.docRef.versionId, 'translation.docRef', 'versionId');
    ensure(propertyRef, 'translation', 'propertyRef');
    ensure(languageCode, 'translation', 'languageCode');
    return {
        ...jsonSchemaCommon,
        ...rest,
        propertyRef,
        languageCode,
        regionCode,
        docRef: {
            docId: message.docRef.docId.toString('hex'),
            versionId: getVersionId(message.docRef.versionId),
        },
    };
};
function assertTrackLocationsLength(locations) {
    if (locations.length < 2) {
        throw new Error('Track must have at least 2 items');
    }
}
export const convertTrack = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion: _schemaVersion, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    const locations = message.locations.map(convertTrackPosition);
    assertTrackLocationsLength(locations);
    const observationRefs = [];
    for (const { docId, versionId } of message.observationRefs) {
        try {
            ensure(versionId, 'track.observationRefs[]', 'versionId');
            observationRefs.push({
                docId: docId.toString('hex'),
                versionId: getVersionId(versionId),
            });
        }
        catch (_err) {
            // TODO: Log something here.
        }
    }
    let presetRef;
    if (rest.presetRef) {
        ensure(rest.presetRef.versionId, 'track.presetRef', 'versionId');
        presetRef = {
            docId: rest.presetRef.docId.toString('hex'),
            versionId: getVersionId(rest.presetRef.versionId),
        };
    }
    return {
        ...jsonSchemaCommon,
        ...rest,
        observationRefs,
        presetRef,
        locations,
        tags: convertTags(message.tags),
    };
};
export const convertTodo = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, title, done, ...rest } = message;
    ensure(title.length, 'todo', 'title');
    ensure(typeof done === 'boolean', 'todo', 'done');
    const jsonSchemaCommon = convertCommon(common, versionObj);
    return {
        ...jsonSchemaCommon,
        ...rest,
        title,
        done,
    };
};
export const convertRemoteDetectionAlert = (message, versionObj) => {
    const { common, 
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    schemaVersion, ...rest } = message;
    const jsonSchemaCommon = convertCommon(common, versionObj);
    if (!rest.detectionDateStart) {
        throw new Error('missing required detectionDateStart');
    }
    if (!rest.detectionDateEnd) {
        throw new Error('missing required detectionDateEnd');
    }
    if (!rest.geometry) {
        throw new Error('missing required geometry');
    }
    return {
        ...jsonSchemaCommon,
        ...rest,
        detectionDateStart: rest.detectionDateStart,
        detectionDateEnd: rest.detectionDateEnd,
        metadata: convertTags(rest.metadata),
        geometry: rest.geometry,
    };
};
function convertIconVariant(variant) {
    var _a;
    switch ((_a = variant.variant) === null || _a === void 0 ? void 0 : _a.$case) {
        case 'pngIcon': {
            const { pixelDensity } = variant.variant.pngIcon;
            ensure(pixelDensity !== 'pixel_density_unspecified', 'icon.variants[].pngIcon', 'pixelDensity');
            return convertIconVariantPng({ ...variant, pixelDensity });
        }
        case 'svgIcon':
            return convertIconVariantSvg(variant);
        case undefined:
            throw new Error('Cannot decode this icon variant');
        default:
            throw new ExhaustivenessError(variant.variant);
    }
}
function convertIconVariantPng(variant) {
    const { blobVersionId, size, pixelDensity } = variant;
    ensure(blobVersionId, 'icon.variants[]', 'blobVersionId');
    return {
        blobVersionId: getVersionId(blobVersionId),
        mimeType: 'image/png',
        size: size === 'UNRECOGNIZED' ? 'medium' : size,
        pixelDensity: convertIconPixelDensity(pixelDensity),
    };
}
function convertIconVariantSvg(variant) {
    const { blobVersionId, size } = variant;
    ensure(blobVersionId, 'icon.variants[]', 'blobVersionId');
    return {
        blobVersionId: getVersionId(blobVersionId),
        mimeType: 'image/svg+xml',
        size: size === 'UNRECOGNIZED' ? 'medium' : size,
    };
}
function convertIconPixelDensity(pixelDensity) {
    switch (pixelDensity) {
        case 'x1':
            return 1;
        case 'x2':
            return 2;
        case 'x3':
            return 3;
        default:
            return 1;
    }
}
function convertTags(tags) {
    if (!tags)
        return {};
    return Object.keys(tags).reduce((acc, key) => {
        // Ignore (filter out) undefined entries in an array
        const convertedValue = tags[key] && convertTagValue(tags[key]);
        if (typeof convertedValue !== 'undefined') {
            acc[key] = convertedValue;
        }
        return acc;
    }, {});
}
function convertTagValue({ kind }) {
    switch (kind === null || kind === void 0 ? void 0 : kind.$case) {
        case 'list_value':
            return kind.list_value.list_value.reduce((acc, value) => {
                const convertedValue = convertTagPrimitive(value);
                if (typeof convertedValue !== 'undefined') {
                    acc.push(convertedValue);
                }
                return acc;
            }, []);
        case 'primitive_value':
            return convertTagPrimitive(kind.primitive_value);
        case undefined:
            return undefined;
        default:
            throw new ExhaustivenessError(kind);
    }
}
function convertTagPrimitive({ kind, }) {
    switch (kind === null || kind === void 0 ? void 0 : kind.$case) {
        case 'null_value':
            return null;
        case 'boolean_value':
            return kind.boolean_value;
        case 'number_value':
            return kind.number_value;
        case 'string_value':
            return kind.string_value;
        case undefined:
            return undefined;
        default:
            throw new ExhaustivenessError(kind);
    }
}
function convertCommon(common, versionObj) {
    if (!common ||
        !common.docId.byteLength ||
        !common.createdAt ||
        !common.updatedAt) {
        throw new Error('Missing required common properties');
    }
    const versionId = getVersionId(versionObj);
    /** @type {string} */ let originalVersionId;
    if (common.originalVersionId) {
        originalVersionId = getVersionId(common.originalVersionId);
    }
    else if (common.links.length === 0) {
        originalVersionId = versionId;
    }
    else {
        throw new Error('Cannot determine original version ID; data is malformed');
    }
    return {
        docId: common.docId.toString('hex'),
        versionId,
        originalVersionId,
        links: common.links.map((link) => getVersionId(link)),
        createdAt: common.createdAt,
        updatedAt: common.updatedAt,
        deleted: common.deleted,
    };
}
function convertAttachment({ driveDiscoveryId, name, type, hash, ...otherProps }) {
    ensure(driveDiscoveryId.byteLength, 'observation.attachments[]', 'driveDiscoveryId');
    ensure(name, 'observation.attachments[]', 'name');
    if (type === 'photo') {
        return {
            driveDiscoveryId: driveDiscoveryId.toString('hex'),
            name,
            type,
            hash: hash.toString('hex'),
            photoExif: otherProps.photoExif,
            createdAt: otherProps.createdAt,
            position: otherProps.position
                ? removeInvalidPosition(otherProps.position)
                : undefined,
            external: otherProps.external,
        };
    }
    return {
        driveDiscoveryId: driveDiscoveryId.toString('hex'),
        name,
        type,
        hash: hash.toString('hex'),
        createdAt: otherProps.createdAt,
        position: otherProps.position
            ? removeInvalidPosition(otherProps.position)
            : undefined,
        external: otherProps.external,
    };
}
function convertTrackPosition(position) {
    const { timestamp, coords, ...rest } = position;
    ensure(timestamp, 'track.locations.position[]', 'timestamp');
    ensure(coords, 'track.locations.position[]', 'coords');
    return { coords, timestamp, ...rest };
}
/**
 * Because of the way protobuf works, it's possible that a protobuf message is
 * missing required fields. In this case `timestamp` and the `latitude` and
 * `longitude` fields on `coords`. We shouldn't have any observations with these
 * fields missing, but if we do, rather than throwing (and not indexing the
 * observation at all), we remove the position metadata, since it is not useful
 * without this metadata.
 */
function removeInvalidPositionMetadata(metadata) {
    const { position, lastSavedPosition, ...rest } = metadata;
    return {
        ...rest,
        position: position && removeInvalidPosition(position),
        lastSavedPosition: lastSavedPosition && removeInvalidPosition(lastSavedPosition),
    };
}
function removeInvalidPosition(position) {
    if (position.coords === undefined || position.timestamp === undefined) {
        return undefined;
    }
    return position;
}
