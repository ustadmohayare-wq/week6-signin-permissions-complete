"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleMongoError = handleMongoError;
const common_1 = require("@nestjs/common");
function handleMongoError(error) {
    if (error?.code === 11000) {
        throw new common_1.ConflictException('A record with this unique value already exists.');
    }
    throw error;
}
//# sourceMappingURL=mongo-error.util.js.map