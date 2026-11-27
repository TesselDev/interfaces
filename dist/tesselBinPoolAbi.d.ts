export declare const tesselBinPoolAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "hub_";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "tokenX_";
        readonly type: "address";
        readonly internalType: "contract IERC20";
    }, {
        readonly name: "tokenY_";
        readonly type: "address";
        readonly internalType: "contract IERC20";
    }, {
        readonly name: "binStep_";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }, {
        readonly name: "activeId_";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }, {
        readonly name: "params_";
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
        readonly name: "protocolShare_";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "DEAD";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "MAX_PROTOCOL_SHARE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "MIN_SHARES";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "activeId";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "addLiquidity";
    readonly inputs: readonly [{
        readonly name: "a";
        readonly type: "tuple";
        readonly internalType: "struct TesselBinPool.AddParams";
        readonly components: readonly [{
            readonly name: "ids";
            readonly type: "uint24[]";
            readonly internalType: "uint24[]";
        }, {
            readonly name: "amountsX";
            readonly type: "uint256[]";
            readonly internalType: "uint256[]";
        }, {
            readonly name: "amountsY";
            readonly type: "uint256[]";
            readonly internalType: "uint256[]";
        }, {
            readonly name: "minShares";
            readonly type: "uint256[]";
            readonly internalType: "uint256[]";
        }, {
            readonly name: "expectedActiveId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "idSlippage";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "to";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "deadline";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "usedX";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "usedY";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "shares";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "balanceOf";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }, {
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "binStep";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "collectProtocolFees";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "ax";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "ay";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "currentFee";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "feeParameters";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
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
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "getBin";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly outputs: readonly [{
        readonly name: "reserveX";
        readonly type: "uint128";
        readonly internalType: "uint128";
    }, {
        readonly name: "reserveY";
        readonly type: "uint128";
        readonly internalType: "uint128";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "getPrice";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "hub";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "nextBin";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }, {
        readonly name: "below";
        readonly type: "bool";
        readonly internalType: "bool";
    }];
    readonly outputs: readonly [{
        readonly name: "found";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "next";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "protocolFeesX";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint128";
        readonly internalType: "uint128";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "protocolFeesY";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint128";
        readonly internalType: "uint128";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "protocolShare";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "quote";
    readonly inputs: readonly [{
        readonly name: "xForY";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "fee";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "idAfter";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "removeLiquidity";
    readonly inputs: readonly [{
        readonly name: "ids";
        readonly type: "uint24[]";
        readonly internalType: "uint24[]";
    }, {
        readonly name: "shareAmounts";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }, {
        readonly name: "minX";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "minY";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "deadline";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "outX";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "outY";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setProtocolShare";
    readonly inputs: readonly [{
        readonly name: "share";
        readonly type: "uint16";
        readonly internalType: "uint16";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "swap";
    readonly inputs: readonly [{
        readonly name: "xForY";
        readonly type: "bool";
        readonly internalType: "bool";
    }, {
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "minAmountOut";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "deadline";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "tokenX";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract IERC20";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "tokenY";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract IERC20";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "totalShares";
    readonly inputs: readonly [{
        readonly name: "";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "transferShares";
    readonly inputs: readonly [{
        readonly name: "ids";
        readonly type: "uint24[]";
        readonly internalType: "uint24[]";
    }, {
        readonly name: "amounts";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "volatilityState";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct VolatilityFee.State";
        readonly components: readonly [{
            readonly name: "volatilityAccumulator";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "volatilityReference";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "idReference";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "lastUpdate";
            readonly type: "uint40";
            readonly internalType: "uint40";
        }];
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "event";
    readonly name: "Deposit";
    readonly inputs: readonly [{
        readonly name: "sender";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "id";
        readonly type: "uint24";
        readonly indexed: true;
        readonly internalType: "uint24";
    }, {
        readonly name: "amountX";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountY";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "shares";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "ProtocolFeesCollected";
    readonly inputs: readonly [{
        readonly name: "to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amountX";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountY";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "ProtocolShareSet";
    readonly inputs: readonly [{
        readonly name: "share";
        readonly type: "uint16";
        readonly indexed: false;
        readonly internalType: "uint16";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "SharesTransfer";
    readonly inputs: readonly [{
        readonly name: "from";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "id";
        readonly type: "uint24";
        readonly indexed: true;
        readonly internalType: "uint24";
    }, {
        readonly name: "shares";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Swap";
    readonly inputs: readonly [{
        readonly name: "sender";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "xForY";
        readonly type: "bool";
        readonly indexed: false;
        readonly internalType: "bool";
    }, {
        readonly name: "amountIn";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountOut";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "fee";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "activeIdAfter";
        readonly type: "uint24";
        readonly indexed: false;
        readonly internalType: "uint24";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Withdraw";
    readonly inputs: readonly [{
        readonly name: "sender";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "id";
        readonly type: "uint24";
        readonly indexed: true;
        readonly internalType: "uint24";
    }, {
        readonly name: "amountX";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amountY";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "shares";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "ActiveIdMoved";
    readonly inputs: readonly [{
        readonly name: "activeId";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
}, {
    readonly type: "error";
    readonly name: "BadLength";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "BadParams";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "Expired";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InsufficientLiquidity";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InsufficientShares";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OnlyFeeRecipient";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OnlyHub";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "PriceOutOfRange";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ReentrancyGuardReentrantCall";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "SafeCastOverflowedUintDowncast";
    readonly inputs: readonly [{
        readonly name: "bits";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }, {
        readonly name: "value";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "SafeERC20FailedOperation";
    readonly inputs: readonly [{
        readonly name: "token";
        readonly type: "address";
        readonly internalType: "address";
    }];
}, {
    readonly type: "error";
    readonly name: "ShareTooHigh";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "Slippage";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "TransferAmountMismatch";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "WrongSide";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
}, {
    readonly type: "error";
    readonly name: "ZeroAmount";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ZeroShares";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
}];
