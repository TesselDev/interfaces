export declare const tesselHubAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "owner_";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "feeRecipient_";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "protocolShare_";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "binDeployer_";
        readonly type: "address";
        readonly internalType: "contract BinPoolDeployer";
    }, {
        readonly name: "rangeDeployer_";
        readonly type: "address";
        readonly internalType: "contract RangePoolDeployer";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "acceptOwnership";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "allPools";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "binDeployer";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract BinPoolDeployer";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "binPresets";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [{
        readonly name: "baseFactor";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "filterPeriod";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "decayPeriod";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "reductionFactor";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "variableFeeControl";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }, {
        readonly name: "maxVolatilityAccumulator";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "binStepEnabled";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "createBinPool";
    readonly inputs: readonly [{
        readonly name: "tokenA";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "tokenB";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "binStep";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "activeId";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly outputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "createRangePool";
    readonly inputs: readonly [{
        readonly name: "tokenA";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "tokenB";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "sqrtPriceLowX96";
        readonly type: "uint160";
        readonly internalType: "uint160";
    }, {
        readonly name: "sqrtPriceHighX96";
        readonly type: "uint160";
        readonly internalType: "uint160";
    }, {
        readonly name: "sqrtPriceStartX96";
        readonly type: "uint160";
        readonly internalType: "uint160";
    }, {
        readonly name: "preset";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly outputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "defaultProtocolShare";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "feeRecipient";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "getBinPool";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "isPool";
    readonly inputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "owner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "pendingOwner";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "poolCount";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "poolKind";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "enum TesselHub.Kind";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "rangeDeployer";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract RangePoolDeployer";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "rangePresets";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly outputs: readonly [{
        readonly name: "baseFee";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }, {
        readonly name: "startFee";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }, {
        readonly name: "decaySeconds";
        readonly type: "uint32";
        readonly internalType: "uint32";
    }, {
        readonly name: "enabled";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "renounceOwnership";
    readonly inputs: readonly [];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setBinPreset";
    readonly inputs: readonly [{
        readonly name: "binStep";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "params";
        readonly type: "tuple";
        readonly internalType: "struct VolatilityFee.Params";
        readonly components: readonly [{
            readonly name: "baseFactor";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "filterPeriod";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "decayPeriod";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "reductionFactor";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "variableFeeControl";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "maxVolatilityAccumulator";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }];
    }, {
        readonly name: "enabled";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setDefaultProtocolShare";
    readonly inputs: readonly [{
        readonly name: "share";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setFeeRecipient";
    readonly inputs: readonly [{
        readonly name: "r";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setPoolProtocolShare";
    readonly inputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "share";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setRangePreset";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }, {
        readonly name: "p";
        readonly type: "tuple";
        readonly internalType: "struct TesselHub.RangePreset";
        readonly components: readonly [{
            readonly name: "baseFee";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "startFee";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "decaySeconds";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "enabled";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "sortTokens";
    readonly inputs: readonly [{
        readonly name: "a";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "b";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "pure";
}, {
    readonly type: "function";
    readonly name: "transferOwnership";
    readonly inputs: readonly [{
        readonly name: "newOwner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "event";
    readonly name: "BinPoolCreated";
    readonly inputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "tokenX";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "tokenY";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "binStep";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }, {
        readonly name: "activeId";
        readonly type: "uint24";
        readonly indexed: false;
        readonly internalType: "uint24";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "BinPresetSet";
    readonly inputs: readonly [{
        readonly name: "binStep";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }, {
        readonly name: "params";
        readonly type: "tuple";
        readonly indexed: false;
        readonly internalType: "struct VolatilityFee.Params";
        readonly components: readonly [{
            readonly name: "baseFactor";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "filterPeriod";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "decayPeriod";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "reductionFactor";
            readonly type: "uint16";
            readonly internalType: "uint16";
        }, {
            readonly name: "variableFeeControl";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "maxVolatilityAccumulator";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }];
    }, {
        readonly name: "enabled";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "DefaultProtocolShareSet";
    readonly inputs: readonly [{
        readonly name: "share";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "FeeRecipientSet";
    readonly inputs: readonly [{
        readonly name: "recipient";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferStarted";
    readonly inputs: readonly [{
        readonly name: "previousOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "newOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "OwnershipTransferred";
    readonly inputs: readonly [{
        readonly name: "previousOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "newOwner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "RangePoolCreated";
    readonly inputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "token0";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "token1";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "sqrtPriceLowX96";
        readonly type: "uint160";
        readonly indexed: false;
        readonly internalType: "uint160";
    }, {
        readonly name: "sqrtPriceHighX96";
        readonly type: "uint160";
        readonly indexed: false;
        readonly internalType: "uint160";
    }, {
        readonly name: "preset";
        readonly type: "uint8";
        readonly indexed: false;
        readonly internalType: "uint8";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "RangePresetSet";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint8";
        readonly indexed: false;
        readonly internalType: "uint8";
    }, {
        readonly name: "preset";
        readonly type: "tuple";
        readonly indexed: false;
        readonly internalType: "struct TesselHub.RangePreset";
        readonly components: readonly [{
            readonly name: "baseFee";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "startFee";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "decaySeconds";
            readonly type: "uint32";
            readonly internalType: "uint32";
        }, {
            readonly name: "enabled";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "BadParams";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "BadPreset";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OwnableInvalidOwner";
    readonly inputs: readonly [{
        readonly name: "owner";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "OwnableUnauthorizedAccount";
    readonly inputs: readonly [{
        readonly name: "account";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "PoolExists";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "PresetDisabled";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "SameToken";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ShareTooHigh";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ZeroAddress";
    readonly inputs: readonly [];
}];
