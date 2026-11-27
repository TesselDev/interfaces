export const tesselHubAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "protocolShare_",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "binDeployer_",
                "type": "address",
                "internalType": "contract BinPoolDeployer"
            },
            {
                "name": "rangeDeployer_",
                "type": "address",
                "internalType": "contract RangePoolDeployer"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "allPools",
        "inputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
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
        "type": "function",
        "name": "binDeployer",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract BinPoolDeployer"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "binPresets",
        "inputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [
            {
                "name": "baseFactor",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "filterPeriod",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "decayPeriod",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "reductionFactor",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "variableFeeControl",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "maxVolatilityAccumulator",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "binStepEnabled",
        "inputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "createBinPool",
        "inputs": [
            {
                "name": "tokenA",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenB",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "binStep",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "activeId",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "outputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "createRangePool",
        "inputs": [
            {
                "name": "tokenA",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenB",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "sqrtPriceLowX96",
                "type": "uint160",
                "internalType": "uint160"
            },
            {
                "name": "sqrtPriceHighX96",
                "type": "uint160",
                "internalType": "uint160"
            },
            {
                "name": "sqrtPriceStartX96",
                "type": "uint160",
                "internalType": "uint160"
            },
            {
                "name": "preset",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "outputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "defaultProtocolShare",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeRecipient",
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
        "type": "function",
        "name": "getBinPool",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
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
        "type": "function",
        "name": "isPool",
        "inputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "owner",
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
        "type": "function",
        "name": "pendingOwner",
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
        "type": "function",
        "name": "poolCount",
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
        "name": "poolKind",
        "inputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "enum TesselHub.Kind"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "rangeDeployer",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract RangePoolDeployer"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "rangePresets",
        "inputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "outputs": [
            {
                "name": "baseFee",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "startFee",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "decaySeconds",
                "type": "uint32",
                "internalType": "uint32"
            },
            {
                "name": "enabled",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setBinPreset",
        "inputs": [
            {
                "name": "binStep",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "params",
                "type": "tuple",
                "internalType": "struct VolatilityFee.Params",
                "components": [
                    {
                        "name": "baseFactor",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "filterPeriod",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "decayPeriod",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "reductionFactor",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "variableFeeControl",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "maxVolatilityAccumulator",
                        "type": "uint24",
                        "internalType": "uint24"
                    }
                ]
            },
            {
                "name": "enabled",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setDefaultProtocolShare",
        "inputs": [
            {
                "name": "share",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeRecipient",
        "inputs": [
            {
                "name": "r",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setPoolProtocolShare",
        "inputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "share",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setRangePreset",
        "inputs": [
            {
                "name": "id",
                "type": "uint8",
                "internalType": "uint8"
            },
            {
                "name": "p",
                "type": "tuple",
                "internalType": "struct TesselHub.RangePreset",
                "components": [
                    {
                        "name": "baseFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "startFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "decaySeconds",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "enabled",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "sortTokens",
        "inputs": [
            {
                "name": "a",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "b",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "BinPoolCreated",
        "inputs": [
            {
                "name": "pool",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "tokenX",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "tokenY",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "binStep",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            },
            {
                "name": "activeId",
                "type": "uint24",
                "indexed": false,
                "internalType": "uint24"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "BinPresetSet",
        "inputs": [
            {
                "name": "binStep",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            },
            {
                "name": "params",
                "type": "tuple",
                "indexed": false,
                "internalType": "struct VolatilityFee.Params",
                "components": [
                    {
                        "name": "baseFactor",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "filterPeriod",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "decayPeriod",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "reductionFactor",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "variableFeeControl",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "maxVolatilityAccumulator",
                        "type": "uint24",
                        "internalType": "uint24"
                    }
                ]
            },
            {
                "name": "enabled",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "DefaultProtocolShareSet",
        "inputs": [
            {
                "name": "share",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeRecipientSet",
        "inputs": [
            {
                "name": "recipient",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "RangePoolCreated",
        "inputs": [
            {
                "name": "pool",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "token0",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "token1",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "sqrtPriceLowX96",
                "type": "uint160",
                "indexed": false,
                "internalType": "uint160"
            },
            {
                "name": "sqrtPriceHighX96",
                "type": "uint160",
                "indexed": false,
                "internalType": "uint160"
            },
            {
                "name": "preset",
                "type": "uint8",
                "indexed": false,
                "internalType": "uint8"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "RangePresetSet",
        "inputs": [
            {
                "name": "id",
                "type": "uint8",
                "indexed": false,
                "internalType": "uint8"
            },
            {
                "name": "preset",
                "type": "tuple",
                "indexed": false,
                "internalType": "struct TesselHub.RangePreset",
                "components": [
                    {
                        "name": "baseFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "startFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "decaySeconds",
                        "type": "uint32",
                        "internalType": "uint32"
                    },
                    {
                        "name": "enabled",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "BadParams",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadPreset",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "PoolExists",
        "inputs": []
    },
    {
        "type": "error",
        "name": "PresetDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SameToken",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ShareTooHigh",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
];
