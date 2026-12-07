/* eslint-disable */
import _m0 from "protobufjs/minimal.js";
import { Common_1 } from "../common/v1.js";
export const protobufPackage = "mapeo";
function createBaseCoreOwnership_1() {
    return {
        common: undefined,
        authCoreId: Buffer.alloc(0),
        configCoreId: Buffer.alloc(0),
        dataCoreId: Buffer.alloc(0),
        blobCoreId: Buffer.alloc(0),
        blobIndexCoreId: Buffer.alloc(0),
        coreSignatures: undefined,
        identitySignature: Buffer.alloc(0),
    };
}
export const CoreOwnership_1 = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.common !== undefined) {
            Common_1.encode(message.common, writer.uint32(10).fork()).ldelim();
        }
        if (message.authCoreId.length !== 0) {
            writer.uint32(42).bytes(message.authCoreId);
        }
        if (message.configCoreId.length !== 0) {
            writer.uint32(50).bytes(message.configCoreId);
        }
        if (message.dataCoreId.length !== 0) {
            writer.uint32(58).bytes(message.dataCoreId);
        }
        if (message.blobCoreId.length !== 0) {
            writer.uint32(66).bytes(message.blobCoreId);
        }
        if (message.blobIndexCoreId.length !== 0) {
            writer.uint32(74).bytes(message.blobIndexCoreId);
        }
        if (message.coreSignatures !== undefined) {
            CoreOwnership_1_CoreSignatures.encode(message.coreSignatures, writer.uint32(82).fork()).ldelim();
        }
        if (message.identitySignature.length !== 0) {
            writer.uint32(90).bytes(message.identitySignature);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseCoreOwnership_1();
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
                    message.authCoreId = reader.bytes();
                    continue;
                case 6:
                    if (tag !== 50) {
                        break;
                    }
                    message.configCoreId = reader.bytes();
                    continue;
                case 7:
                    if (tag !== 58) {
                        break;
                    }
                    message.dataCoreId = reader.bytes();
                    continue;
                case 8:
                    if (tag !== 66) {
                        break;
                    }
                    message.blobCoreId = reader.bytes();
                    continue;
                case 9:
                    if (tag !== 74) {
                        break;
                    }
                    message.blobIndexCoreId = reader.bytes();
                    continue;
                case 10:
                    if (tag !== 82) {
                        break;
                    }
                    message.coreSignatures = CoreOwnership_1_CoreSignatures.decode(reader, reader.uint32());
                    continue;
                case 11:
                    if (tag !== 90) {
                        break;
                    }
                    message.identitySignature = reader.bytes();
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
function createBaseCoreOwnership_1_CoreSignatures() {
    return {
        auth: Buffer.alloc(0),
        config: Buffer.alloc(0),
        data: Buffer.alloc(0),
        blob: Buffer.alloc(0),
        blobIndex: Buffer.alloc(0),
    };
}
export const CoreOwnership_1_CoreSignatures = {
    encode(message, writer = _m0.Writer.create()) {
        if (message.auth.length !== 0) {
            writer.uint32(10).bytes(message.auth);
        }
        if (message.config.length !== 0) {
            writer.uint32(18).bytes(message.config);
        }
        if (message.data.length !== 0) {
            writer.uint32(26).bytes(message.data);
        }
        if (message.blob.length !== 0) {
            writer.uint32(34).bytes(message.blob);
        }
        if (message.blobIndex.length !== 0) {
            writer.uint32(42).bytes(message.blobIndex);
        }
        return writer;
    },
    decode(input, length) {
        const reader = input instanceof _m0.Reader ? input : _m0.Reader.create(input);
        let end = length === undefined ? reader.len : reader.pos + length;
        const message = createBaseCoreOwnership_1_CoreSignatures();
        while (reader.pos < end) {
            const tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    if (tag !== 10) {
                        break;
                    }
                    message.auth = reader.bytes();
                    continue;
                case 2:
                    if (tag !== 18) {
                        break;
                    }
                    message.config = reader.bytes();
                    continue;
                case 3:
                    if (tag !== 26) {
                        break;
                    }
                    message.data = reader.bytes();
                    continue;
                case 4:
                    if (tag !== 34) {
                        break;
                    }
                    message.blob = reader.bytes();
                    continue;
                case 5:
                    if (tag !== 42) {
                        break;
                    }
                    message.blobIndex = reader.bytes();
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
