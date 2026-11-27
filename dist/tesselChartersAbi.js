export const tesselChartersAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "hub_",
                "type": "address",
                "internalType": "contract TesselHub"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "CLOSE",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "COLLECT",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_MIGRATE_SQRT_DEV_BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MIGRATE",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "REBALANCE",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "charterCount",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "chartersOf",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "closeBins",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "ids",
                "type": "uint24[]",
                "internalType": "uint24[]"
            },
            {
                "name": "shares",
                "type": "uint256[]",
                "internalType": "uint256[]"
            },
            {
                "name": "minX",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minY",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "deadline",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "ax",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "ay",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "closeRange",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "liquidity",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "min0",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "min1",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "deadline",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "a0",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "a1",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "collect",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "f0",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "f1",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "getCharter",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct TesselCharters.Charter",
                "components": [
                    {
                        "name": "owner",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "pool",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "vault",
                        "type": "address",
                        "internalType": "contract CharterVault"
                    },
                    {
                        "name": "isBin",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "terms",
                        "type": "tuple",
                        "internalType": "struct TesselCharters.Terms",
                        "components": [
                            {
                                "name": "agent",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "actions",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "expiry",
                                "type": "uint64",
                                "internalType": "uint64"
                            },
                            {
                                "name": "minId",
                                "type": "uint24",
                                "internalType": "uint24"
                            },
                            {
                                "name": "maxId",
                                "type": "uint24",
                                "internalType": "uint24"
                            },
                            {
                                "name": "capX",
                                "type": "uint128",
                                "internalType": "uint128"
                            },
                            {
                                "name": "capY",
                                "type": "uint128",
                                "internalType": "uint128"
                            }
                        ]
                    },
                    {
                        "name": "day",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "usedX",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "usedY",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "hub",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract TesselHub"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "migrate",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "target",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "newLiquidity",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "min0",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "min1",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "deadline",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "burned",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minted",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "open",
        "inputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "t",
                "type": "tuple",
                "internalType": "struct TesselCharters.Terms",
                "components": [
                    {
                        "name": "agent",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "actions",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "expiry",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "minId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "maxId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "capX",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "capY",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "vault",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "rebalance",
        "inputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct TesselCharters.Rebalance",
                "components": [
                    {
                        "name": "id",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removeIds",
                        "type": "uint24[]",
                        "internalType": "uint24[]"
                    },
                    {
                        "name": "removeShares",
                        "type": "uint256[]",
                        "internalType": "uint256[]"
                    },
                    {
                        "name": "addIds",
                        "type": "uint24[]",
                        "internalType": "uint24[]"
                    },
                    {
                        "name": "distX",
                        "type": "uint256[]",
                        "internalType": "uint256[]"
                    },
                    {
                        "name": "distY",
                        "type": "uint256[]",
                        "internalType": "uint256[]"
                    },
                    {
                        "name": "expectedActiveId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "idSlippage",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "deadline",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "addedX",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "addedY",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "remainingToday",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "x",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "y",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "rescue",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "token",
                "type": "address",
                "internalType": "contract IERC20"
            }
        ],
        "outputs": [
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "revoke",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setTerms",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "t",
                "type": "tuple",
                "internalType": "struct TesselCharters.Terms",
                "components": [
                    {
                        "name": "agent",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "actions",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "expiry",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "minId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "maxId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "capX",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "capY",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "vaultImplementation",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "Closed",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "by",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "amountX",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "amountY",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Collected",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "by",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "amount0",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "amount1",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Migrated",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "by",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "from",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "burned",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "minted",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "back0",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "back1",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Opened",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "owner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "pool",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "vault",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Rebalanced",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "by",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "removedX",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "removedY",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "addedX",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "addedY",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "returnedX",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "returnedY",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Rescued",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Revoked",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "TermsSet",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "agent",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "terms",
                "type": "tuple",
                "indexed": false,
                "internalType": "struct TesselCharters.Terms",
                "components": [
                    {
                        "name": "agent",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "actions",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "expiry",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "minId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "maxId",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "capX",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "capY",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "ActionNotAllowed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadDistribution",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadLength",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadTarget",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadTerms",
        "inputs": []
    },
    {
        "type": "error",
        "name": "CapExceeded",
        "inputs": []
    },
    {
        "type": "error",
        "name": "CharterExpired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FailedDeployment",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InsufficientBalance",
        "inputs": [
            {
                "name": "balance",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "NotAllowed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotOwner",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OutOfBand",
        "inputs": [
            {
                "name": "id",
                "type": "uint24",
                "internalType": "uint24"
            }
        ]
    },
    {
        "type": "error",
        "name": "PriceGap",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnknownCharter",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnknownPool",
        "inputs": []
    },
    {
        "type": "error",
        "name": "WrongPoolKind",
        "inputs": []
    }
];
