export declare const tesselChartersAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "hub_";
        readonly type: "address";
        readonly internalType: "contract TesselHub";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "CLOSE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "COLLECT";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "MAX_MIGRATE_SQRT_DEV_BPS";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "MIGRATE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "REBALANCE";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint8";
        readonly internalType: "uint8";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "charterCount";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "chartersOf";
    readonly inputs: readonly [{
        readonly name: "owner";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "closeBins";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "ids";
        readonly type: "uint24[]";
        readonly internalType: "uint24[]";
    }, {
        readonly name: "shares";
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
        readonly name: "deadline";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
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
    readonly name: "closeRange";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "liquidity";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "min0";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "min1";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "deadline";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "a0";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "a1";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "collect";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "f0";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "f1";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "getCharter";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "tuple";
        readonly internalType: "struct TesselCharters.Charter";
        readonly components: readonly [{
            readonly name: "owner";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "pool";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "vault";
            readonly type: "address";
            readonly internalType: "contract CharterVault";
        }, {
            readonly name: "isBin";
            readonly type: "bool";
            readonly internalType: "bool";
        }, {
            readonly name: "terms";
            readonly type: "tuple";
            readonly internalType: "struct TesselCharters.Terms";
            readonly components: readonly [{
                readonly name: "agent";
                readonly type: "address";
                readonly internalType: "address";
            }, {
                readonly name: "actions";
                readonly type: "uint8";
                readonly internalType: "uint8";
            }, {
                readonly name: "expiry";
                readonly type: "uint64";
                readonly internalType: "uint64";
            }, {
                readonly name: "minId";
                readonly type: "uint24";
                readonly internalType: "uint24";
            }, {
                readonly name: "maxId";
                readonly type: "uint24";
                readonly internalType: "uint24";
            }, {
                readonly name: "capX";
                readonly type: "uint128";
                readonly internalType: "uint128";
            }, {
                readonly name: "capY";
                readonly type: "uint128";
                readonly internalType: "uint128";
            }];
        }, {
            readonly name: "day";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "usedX";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }, {
            readonly name: "usedY";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }];
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "hub";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract TesselHub";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "migrate";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "target";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "newLiquidity";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "min0";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "min1";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "deadline";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "burned";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "minted";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "open";
    readonly inputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }, {
        readonly name: "t";
        readonly type: "tuple";
        readonly internalType: "struct TesselCharters.Terms";
        readonly components: readonly [{
            readonly name: "agent";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "actions";
            readonly type: "uint8";
            readonly internalType: "uint8";
        }, {
            readonly name: "expiry";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "minId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "maxId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "capX";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }, {
            readonly name: "capY";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "vault";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "rebalance";
    readonly inputs: readonly [{
        readonly name: "r";
        readonly type: "tuple";
        readonly internalType: "struct TesselCharters.Rebalance";
        readonly components: readonly [{
            readonly name: "id";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }, {
            readonly name: "removeIds";
            readonly type: "uint24[]";
            readonly internalType: "uint24[]";
        }, {
            readonly name: "removeShares";
            readonly type: "uint256[]";
            readonly internalType: "uint256[]";
        }, {
            readonly name: "addIds";
            readonly type: "uint24[]";
            readonly internalType: "uint24[]";
        }, {
            readonly name: "distX";
            readonly type: "uint256[]";
            readonly internalType: "uint256[]";
        }, {
            readonly name: "distY";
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
            readonly name: "deadline";
            readonly type: "uint256";
            readonly internalType: "uint256";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "addedX";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "addedY";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "remainingToday";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [{
        readonly name: "x";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "y";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "rescue";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "token";
        readonly type: "address";
        readonly internalType: "contract IERC20";
    }];
    readonly outputs: readonly [{
        readonly name: "amount";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "revoke";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "setTerms";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "t";
        readonly type: "tuple";
        readonly internalType: "struct TesselCharters.Terms";
        readonly components: readonly [{
            readonly name: "agent";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "actions";
            readonly type: "uint8";
            readonly internalType: "uint8";
        }, {
            readonly name: "expiry";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "minId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "maxId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "capX";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }, {
            readonly name: "capY";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }];
    }];
    readonly outputs: readonly [];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "vaultImplementation";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "address";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "event";
    readonly name: "Closed";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "by";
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
    readonly name: "Collected";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "by";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amount0";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "amount1";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Migrated";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "by";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "from";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "to";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }, {
        readonly name: "burned";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "minted";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "back0";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "back1";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Opened";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "owner";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "pool";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "vault";
        readonly type: "address";
        readonly indexed: false;
        readonly internalType: "address";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Rebalanced";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "by";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "removedX";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "removedY";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "addedX";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "addedY";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "returnedX";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }, {
        readonly name: "returnedY";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Rescued";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "token";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "amount";
        readonly type: "uint256";
        readonly indexed: false;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "Revoked";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }];
    readonly anonymous: false;
}, {
    readonly type: "event";
    readonly name: "TermsSet";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint256";
        readonly indexed: true;
        readonly internalType: "uint256";
    }, {
        readonly name: "agent";
        readonly type: "address";
        readonly indexed: true;
        readonly internalType: "address";
    }, {
        readonly name: "terms";
        readonly type: "tuple";
        readonly indexed: false;
        readonly internalType: "struct TesselCharters.Terms";
        readonly components: readonly [{
            readonly name: "agent";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "actions";
            readonly type: "uint8";
            readonly internalType: "uint8";
        }, {
            readonly name: "expiry";
            readonly type: "uint64";
            readonly internalType: "uint64";
        }, {
            readonly name: "minId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "maxId";
            readonly type: "uint24";
            readonly internalType: "uint24";
        }, {
            readonly name: "capX";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }, {
            readonly name: "capY";
            readonly type: "uint128";
            readonly internalType: "uint128";
        }];
    }];
    readonly anonymous: false;
}, {
    readonly type: "error";
    readonly name: "ActionNotAllowed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "BadDistribution";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "BadLength";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "BadTarget";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "BadTerms";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "CapExceeded";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "CharterExpired";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "FailedDeployment";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "InsufficientBalance";
    readonly inputs: readonly [{
        readonly name: "balance";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }, {
        readonly name: "needed";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "NotAllowed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NotOwner";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OutOfBand";
    readonly inputs: readonly [{
        readonly name: "id";
        readonly type: "uint24";
        readonly internalType: "uint24";
    }];
}, {
    readonly type: "error";
    readonly name: "PriceGap";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ReentrancyGuardReentrantCall";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnknownCharter";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnknownPool";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "WrongPoolKind";
    readonly inputs: readonly [];
}];
