"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CounterInstructionSchema = exports.CounterInstructionType = exports.CounterInstruction = void 0;
exports.createIncrementInstructionData = createIncrementInstructionData;
exports.creatDecrementInstructionData = creatDecrementInstructionData;
const borsh = __importStar(require("borsh"));
var CounterInstructionType;
(function (CounterInstructionType) {
    CounterInstructionType[CounterInstructionType["Increment"] = 0] = "Increment";
    CounterInstructionType[CounterInstructionType["Decrement"] = 1] = "Decrement";
})(CounterInstructionType || (exports.CounterInstructionType = CounterInstructionType = {}));
class CounterInstruction {
    constructor(type, value) {
        this.variant = type;
        this.value = value;
    }
}
exports.CounterInstruction = CounterInstruction;
const CounterInstructionSchema = new Map([
    [
        CounterInstructionType,
        {
            kind: 'enum',
            field: 'variant',
            values: [
                ['Increment', { kind: 'struct', fields: [['value', 'u32']] }],
                ['Decrement', { kind: 'struct', fields: [['value', 'u32']] }]
            ]
        }
    ]
]);
exports.CounterInstructionSchema = CounterInstructionSchema;
function createIncrementInstructionData(value) {
    const instruction = new CounterInstruction(CounterInstructionType.Increment, value);
    return Buffer.from(borsh.serialize(CounterInstructionSchema, instruction));
}
function creatDecrementInstructionData(value) {
    const instruction = new CounterInstruction(CounterInstructionType.Decrement, value);
    return Buffer.from(borsh.serialize(CounterInstructionSchema, instruction));
}
