/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
export const protobufPackage = "mapeo";
function createBaseVersionId_1() {
    return { coreDiscoveryKey: Buffer.alloc(0), index: 0 };
}
export const VersionId_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.coreDiscoveryKey.length !== 0) {
            writer.uint32(10).bytes(message.coreDiscoveryKey);
        }
        if (message.index !== 0) {
            writer.uint32(16).int32(message.index);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseVersionId_1();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.coreDiscoveryKey = reader.bytes();
                    continue;
                case 2:
                    if (tag !== 16) {
                        break;
                    }
                    message.index = reader.int32();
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
