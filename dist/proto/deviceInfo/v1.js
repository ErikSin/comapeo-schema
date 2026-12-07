/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export const protobufPackage = "mapeo";
export const DeviceInfo_1_DeviceType = {
    device_type_unspecified: "device_type_unspecified",
    mobile: "mobile",
    tablet: "tablet",
    desktop: "desktop",
    selfHostedServer: "selfHostedServer",
    UNRECOGNIZED: "UNRECOGNIZED",
};
export function deviceInfo_1_DeviceTypeFromJSON(object) {
    switch (object) {
        case 0:
        case "device_type_unspecified":
            return DeviceInfo_1_DeviceType.device_type_unspecified;
        case 1:
        case "mobile":
            return DeviceInfo_1_DeviceType.mobile;
        case 2:
        case "tablet":
            return DeviceInfo_1_DeviceType.tablet;
        case 3:
        case "desktop":
            return DeviceInfo_1_DeviceType.desktop;
        case 4:
        case "selfHostedServer":
            return DeviceInfo_1_DeviceType.selfHostedServer;
        case -1:
        case "UNRECOGNIZED":
        default:
            return DeviceInfo_1_DeviceType.UNRECOGNIZED;
    }
}
export function deviceInfo_1_DeviceTypeToNumber(object) {
    switch (object) {
        case DeviceInfo_1_DeviceType.device_type_unspecified:
            return 0;
        case DeviceInfo_1_DeviceType.mobile:
            return 1;
        case DeviceInfo_1_DeviceType.tablet:
            return 2;
        case DeviceInfo_1_DeviceType.desktop:
            return 3;
        case DeviceInfo_1_DeviceType.selfHostedServer:
            return 4;
        case DeviceInfo_1_DeviceType.UNRECOGNIZED:
        default:
            return -1;
    }
}
function createBaseDeviceInfo_1() {
    return {
        common: undefined,
        name: "",
        deviceType: DeviceInfo_1_DeviceType.device_type_unspecified,
        selfHostedServerDetails: undefined,
    };
}
export const DeviceInfo_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.name !== "") {
            writer.uint32(42).string(message.name);
        }
        if (message.deviceType !== DeviceInfo_1_DeviceType.device_type_unspecified) {
            writer.uint32(48).int32(deviceInfo_1_DeviceTypeToNumber(message.deviceType));
        }
        if (message.selfHostedServerDetails !== undefined) {
            DeviceInfo_1_SelfHostedServerDetails.encode(message.selfHostedServerDetails, writer.uint32(58).fork()).ldelim();
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseDeviceInfo_1();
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
                    if (tag !== 42) {
                        break;
                    }
                    message.name = reader.string();
                    continue;
                case 6:
                    if (tag !== 48) {
                        break;
                    }
                    message.deviceType = deviceInfo_1_DeviceTypeFromJSON(reader.int32());
                    continue;
                case 7:
                    if (tag !== 58) {
                        break;
                    }
                    message.selfHostedServerDetails = DeviceInfo_1_SelfHostedServerDetails.decode(reader, reader.uint32());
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
function createBaseDeviceInfo_1_SelfHostedServerDetails() {
    return { baseUrl: "" };
}
export const DeviceInfo_1_SelfHostedServerDetails = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.baseUrl !== "") {
            writer.uint32(10).string(message.baseUrl);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseDeviceInfo_1_SelfHostedServerDetails();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.baseUrl = reader.string();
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
