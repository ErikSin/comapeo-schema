/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
import { Timestamp } from "../google/protobuf/timestamp.js";
import { TagValue_1 } from "../tags/v1.js";
import { VersionId_1 } from "../versionId/v1.js";
export const protobufPackage = "mapeo";
/** ATTACHMENT */
export const Observation_1_AttachmentType = {
    attachment_type_unspecified: "attachment_type_unspecified",
    photo: "photo",
    video: "video",
    audio: "audio",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function observation_1_AttachmentTypeFromJSON(object) {
    switch (object) {
        case 0:
        case "attachment_type_unspecified":
            return Observation_1_AttachmentType.attachment_type_unspecified;
        case 1:
        case "photo":
            return Observation_1_AttachmentType.photo;
        case 2:
        case "video":
            return Observation_1_AttachmentType.video;
        case 3:
        case "audio":
            return Observation_1_AttachmentType.audio;
        case -1:
        case "UNRECOGNIZED":
        default:
            return Observation_1_AttachmentType.UNRECOGNIZED;
    }
}
export function observation_1_AttachmentTypeToNumber(object) {
    switch (object) {
        case Observation_1_AttachmentType.attachment_type_unspecified:
            return 0;
        case Observation_1_AttachmentType.photo:
            return 1;
        case Observation_1_AttachmentType.video:
            return 2;
        case Observation_1_AttachmentType.audio:
            return 3;
        case Observation_1_AttachmentType.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBaseObservation_1() {
    return {
        common: undefined,
        lat: undefined,
        lon: undefined,
        attachments: [],
        tags: {},
        metadata: undefined,
        presetRef: undefined,
    };
}
export const Observation_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.lat !== undefined) {
            writer.uint32(41).double(message.lat);
        }
        if (message.lon !== undefined) {
            writer.uint32(49).double(message.lon);
        }
        for (const v of message.attachments) {
            Observation_1_Attachment.encode(v, writer.uint32(58).fork()).ldelim();
        }
        Object.entries(message.tags).forEach(([key, value]) => {
            Observation_1_TagsEntry.encode({ key: key, value }, writer.uint32(66).fork()).ldelim();
        });
        if (message.metadata !== undefined) {
            Observation_1_Metadata.encode(message.metadata, writer.uint32(74).fork()).ldelim();
        }
        if (message.presetRef !== undefined) {
            Observation_1_PresetRef.encode(message.presetRef, writer.uint32(82).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.common = Common_1.decode(reader, reader.uint32());
                    continue;
                case 5:
                    if (tag !== 41) {
                        break;
                    }
                    message.lat = reader.double();
                    continue;
                case 6:
                    if (tag !== 49) {
                        break;
                    }
                    message.lon = reader.double();
                    continue;
                case 7:
                    if (tag !== 58) {
                        break;
                    }
                    message.attachments.push(Observation_1_Attachment.decode(reader, reader.uint32()));
                    continue;
                case 8:
                    if (tag !== 66) {
                        break;
                    }
                    const entry8 = Observation_1_TagsEntry.decode(reader, reader.uint32());
                    if (entry8.value !== undefined) {
                        message.tags[entry8.key] = entry8.value;
                    }
                    continue;
                case 9:
                    if (tag !== 74) {
                        break;
                    }
                    message.metadata = Observation_1_Metadata.decode(reader, reader.uint32());
                    continue;
                case 10:
                    if (tag !== 82) {
                        break;
                    }
                    message.presetRef = Observation_1_PresetRef.decode(reader, reader.uint32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_PhotoExif() {
    return {
        ApertureValue: undefined,
        ExposureTime: undefined,
        Flash: undefined,
        FocalLength: undefined,
        ISOSpeedRatings: undefined,
        ImageLength: undefined,
        ImageWidth: undefined,
        Make: undefined,
        Model: undefined,
        Orientation: undefined,
        ShutterSpeedValue: undefined,
        FNumber: undefined,
    };
}
export const Observation_1_PhotoExif = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.ApertureValue !== undefined) {
            writer.uint32(9).double(message.ApertureValue);
        }
        if (message.ExposureTime !== undefined) {
            writer.uint32(25).double(message.ExposureTime);
        }
        if (message.Flash !== undefined) {
            writer.uint32(33).double(message.Flash);
        }
        if (message.FocalLength !== undefined) {
            writer.uint32(41).double(message.FocalLength);
        }
        if (message.ISOSpeedRatings !== undefined) {
            writer.uint32(113).double(message.ISOSpeedRatings);
        }
        if (message.ImageLength !== undefined) {
            writer.uint32(121).double(message.ImageLength);
        }
        if (message.ImageWidth !== undefined) {
            writer.uint32(129).double(message.ImageWidth);
        }
        if (message.Make !== undefined) {
            writer.uint32(138).string(message.Make);
        }
        if (message.Model !== undefined) {
            writer.uint32(146).string(message.Model);
        }
        if (message.Orientation !== undefined) {
            writer.uint32(153).double(message.Orientation);
        }
        if (message.ShutterSpeedValue !== undefined) {
            writer.uint32(161).double(message.ShutterSpeedValue);
        }
        if (message.FNumber !== undefined) {
            writer.uint32(169).double(message.FNumber);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_PhotoExif();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 9) {
                        break;
                    }
                    message.ApertureValue = reader.double();
                    continue;
                case 3:
                    if (tag !== 25) {
                        break;
                    }
                    message.ExposureTime = reader.double();
                    continue;
                case 4:
                    if (tag !== 33) {
                        break;
                    }
                    message.Flash = reader.double();
                    continue;
                case 5:
                    if (tag !== 41) {
                        break;
                    }
                    message.FocalLength = reader.double();
                    continue;
                case 14:
                    if (tag !== 113) {
                        break;
                    }
                    message.ISOSpeedRatings = reader.double();
                    continue;
                case 15:
                    if (tag !== 121) {
                        break;
                    }
                    message.ImageLength = reader.double();
                    continue;
                case 16:
                    if (tag !== 129) {
                        break;
                    }
                    message.ImageWidth = reader.double();
                    continue;
                case 17:
                    if (tag !== 138) {
                        break;
                    }
                    message.Make = reader.string();
                    continue;
                case 18:
                    if (tag !== 146) {
                        break;
                    }
                    message.Model = reader.string();
                    continue;
                case 19:
                    if (tag !== 153) {
                        break;
                    }
                    message.Orientation = reader.double();
                    continue;
                case 20:
                    if (tag !== 161) {
                        break;
                    }
                    message.ShutterSpeedValue = reader.double();
                    continue;
                case 21:
                    if (tag !== 169) {
                        break;
                    }
                    message.FNumber = reader.double();
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_Attachment() {
    return {
        driveDiscoveryId: Buffer.alloc(0),
        name: "",
        type: Observation_1_AttachmentType.attachment_type_unspecified,
        hash: Buffer.alloc(0),
        photoExif: undefined,
        createdAt: undefined,
        position: undefined,
        external: false,
    };
}
export const Observation_1_Attachment = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.driveDiscoveryId.length !== 0) {
            writer.uint32(10).bytes(message.driveDiscoveryId);
        }
        if (message.name !== "") {
            writer.uint32(18).string(message.name);
        }
        if (message.type !== Observation_1_AttachmentType.attachment_type_unspecified) {
            writer.uint32(24).int32(observation_1_AttachmentTypeToNumber(message.type));
        }
        if (message.hash.length !== 0) {
            writer.uint32(34).bytes(message.hash);
        }
        if (message.photoExif !== undefined) {
            Observation_1_PhotoExif.encode(message.photoExif, writer.uint32(42).fork()).ldelim();
        }
        if (message.createdAt !== undefined) {
            Timestamp.encode(toTimestamp(message.createdAt), writer.uint32(50).fork()).ldelim();
        }
        if (message.position !== undefined) {
            Observation_1_Position.encode(message.position, writer.uint32(58).fork()).ldelim();
        }
        if (message.external === true) {
            writer.uint32(64).bool(message.external);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_Attachment();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.driveDiscoveryId = reader.bytes();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                case 3:
                    if (tag !== 24) {
                        break;
                    }
                    message.type = observation_1_AttachmentTypeFromJSON(reader.int32());
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.hash = reader.bytes();
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.photoExif = Observation_1_PhotoExif.decode(reader, reader.uint32());
                    continue;
                case 6:
                    if (tag !== 50) {
                        break;
                    }
                    message.createdAt = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
                    continue;
                case 7:
                    if (tag !== 58) {
                        break;
                    }
                    message.position = Observation_1_Position.decode(reader, reader.uint32());
                    continue;
                case 8:
                    if (tag !== 64) {
                        break;
                    }
                    message.external = reader.bool();
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_TagsEntry() {
    return { key: "", value: undefined };
}
export const Observation_1_TagsEntry = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.key !== "") {
            writer.uint32(10).string(message.key);
        }
        if (message.value !== undefined) {
            TagValue_1.encode(message.value, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_TagsEntry();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.key = reader.string();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.value = TagValue_1.decode(reader, reader.uint32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_Metadata() {
    return { manualLocation: undefined, position: undefined, lastSavedPosition: undefined, positionProvider: undefined };
}
export const Observation_1_Metadata = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.manualLocation !== undefined) {
            writer.uint32(8).bool(message.manualLocation);
        }
        if (message.position !== undefined) {
            Observation_1_Position.encode(message.position, writer.uint32(26).fork()).ldelim();
        }
        if (message.lastSavedPosition !== undefined) {
            Observation_1_Position.encode(message.lastSavedPosition, writer.uint32(34).fork()).ldelim();
        }
        if (message.positionProvider !== undefined) {
            Observation_1_Metadata_PositionProvider.encode(message.positionProvider, writer.uint32(42).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_Metadata();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 8) {
                        break;
                    }
                    message.manualLocation = reader.bool();
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.position = Observation_1_Position.decode(reader, reader.uint32());
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.lastSavedPosition = Observation_1_Position.decode(reader, reader.uint32());
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.positionProvider = Observation_1_Metadata_PositionProvider.decode(reader, reader.uint32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_Metadata_PositionProvider() {
    return {
        gpsAvailable: undefined,
        passiveAvailable: undefined,
        locationServicesEnabled: false,
        networkAvailable: undefined,
    };
}
export const Observation_1_Metadata_PositionProvider = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.gpsAvailable !== undefined) {
            writer.uint32(8).bool(message.gpsAvailable);
        }
        if (message.passiveAvailable !== undefined) {
            writer.uint32(16).bool(message.passiveAvailable);
        }
        if (message.locationServicesEnabled === true) {
            writer.uint32(24).bool(message.locationServicesEnabled);
        }
        if (message.networkAvailable !== undefined) {
            writer.uint32(32).bool(message.networkAvailable);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_Metadata_PositionProvider();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 8) {
                        break;
                    }
                    message.gpsAvailable = reader.bool();
                    continue;
                case 2:
                    if (tag !== 16) {
                        break;
                    }
                    message.passiveAvailable = reader.bool();
                    continue;
                case 3:
                    if (tag !== 24) {
                        break;
                    }
                    message.locationServicesEnabled = reader.bool();
                    continue;
                case 4:
                    if (tag !== 32) {
                        break;
                    }
                    message.networkAvailable = reader.bool();
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_PresetRef() {
    return { docId: Buffer.alloc(0), versionId: undefined };
}
export const Observation_1_PresetRef = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.docId.length !== 0) {
            writer.uint32(10).bytes(message.docId);
        }
        if (message.versionId !== undefined) {
            VersionId_1.encode(message.versionId, writer.uint32(18).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_PresetRef();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.docId = reader.bytes();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.versionId = VersionId_1.decode(reader, reader.uint32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_Position() {
    return { timestamp: undefined, mocked: undefined, coords: undefined };
}
export const Observation_1_Position = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.timestamp !== undefined) {
            Timestamp.encode(toTimestamp(message.timestamp), writer.uint32(10).fork()).ldelim();
        }
        if (message.mocked !== undefined) {
            writer.uint32(16).bool(message.mocked);
        }
        if (message.coords !== undefined) {
            Observation_1_Position_Coords.encode(message.coords, writer.uint32(26).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_Position();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.timestamp = fromTimestamp(Timestamp.decode(reader, reader.uint32()));
                    continue;
                case 2:
                    if (tag !== 16) {
                        break;
                    }
                    message.mocked = reader.bool();
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.coords = Observation_1_Position_Coords.decode(reader, reader.uint32());
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function createBaseObservation_1_Position_Coords() {
    return {
        latitude: 0,
        longitude: 0,
        altitude: undefined,
        heading: undefined,
        speed: undefined,
        accuracy: undefined,
        altitudeAccuracy: undefined,
    };
}
export const Observation_1_Position_Coords = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.latitude !== 0) {
            writer.uint32(9).double(message.latitude);
        }
        if (message.longitude !== 0) {
            writer.uint32(17).double(message.longitude);
        }
        if (message.altitude !== undefined) {
            writer.uint32(25).double(message.altitude);
        }
        if (message.heading !== undefined) {
            writer.uint32(33).double(message.heading);
        }
        if (message.speed !== undefined) {
            writer.uint32(41).double(message.speed);
        }
        if (message.accuracy !== undefined) {
            writer.uint32(49).double(message.accuracy);
        }
        if (message.altitudeAccuracy !== undefined) {
            writer.uint32(57).double(message.altitudeAccuracy);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseObservation_1_Position_Coords();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 9) {
                        break;
                    }
                    message.latitude = reader.double();
                    continue;
                case 2:
                    if (tag !== 17) {
                        break;
                    }
                    message.longitude = reader.double();
                    continue;
                case 3:
                    if (tag !== 25) {
                        break;
                    }
                    message.altitude = reader.double();
                    continue;
                case 4:
                    if (tag !== 33) {
                        break;
                    }
                    message.heading = reader.double();
                    continue;
                case 5:
                    if (tag !== 41) {
                        break;
                    }
                    message.speed = reader.double();
                    continue;
                case 6:
                    if (tag !== 49) {
                        break;
                    }
                    message.accuracy = reader.double();
                    continue;
                case 7:
                    if (tag !== 57) {
                        break;
                    }
                    message.altitudeAccuracy = reader.double();
                    continue;
            }
            if ((tag & 7) === 4 || tag === 0) {
                break;
            }
            reader.skipType(tag & 7);
        }
        return message;
    },
};
function toTimestamp(dateStr) {
    const date = new Date(dateStr);
    const seconds = date.getTime() / 1000;
    const nanos = (date.getTime() % 1000) * 1000000;
    return { seconds, nanos };
}
function fromTimestamp(t) {
    let millis = (t.seconds || 0) * 1000;
    millis += (t.nanos || 0) / 1000000;
    return new Date(millis).toISOString();
}
