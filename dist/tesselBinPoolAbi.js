export const tesselBinPoolAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "hub_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenX_",
                "type": "address",
                "internalType": "contract IERC20"
            },
            {
                "name": "tokenY_",
                "type": "address",
                "internalType": "contract IERC20"
            },
            {
                "name": "binStep_",
                "type": "uint16",
                "internalType": "uint16"
            },
            {
                "name": "activeId_",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "params_",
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
                "name": "protocolShare_",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "DEAD",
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
        "name": "MAX_PROTOCOL_SHARE",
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
        "name": "MIN_SHARES",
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
        "name": "activeId",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "addLiquidity",
        "inputs": [
            {
                "name": "a",
                "type": "tuple",
                "internalType": "struct TesselBinPool.AddParams",
                "components": [
                    {
                        "name": "ids",
                        "type": "uint24[]",
                        "internalType": "uint24[]"
                    },
                    {
                        "name": "amountsX",
                        "type": "uint256[]",
                        "internalType": "uint256[]"
                    },
                    {
                        "name": "amountsY",
                        "type": "uint256[]",
                        "internalType": "uint256[]"
                    },
                    {
                        "name": "minShares",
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
                        "name": "to",
                        "type": "address",
                        "internalType": "address"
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
                "name": "usedX",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "usedY",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "shares",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "balanceOf",
        "inputs": [
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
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
        "name": "binStep",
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
        "name": "collectProtocolFees",
        "inputs": [],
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
        "name": "currentFee",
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
        "name": "feeParameters",
        "inputs": [],
        "outputs": [
            {
                "name": "",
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
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getBin",
        "inputs": [
            {
                "name": "id",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "outputs": [
            {
                "name": "reserveX",
                "type": "uint128",
                "internalType": "uint128"
            },
            {
                "name": "reserveY",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getPrice",
        "inputs": [
            {
                "name": "id",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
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
        "name": "hub",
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
        "name": "nextBin",
        "inputs": [
            {
                "name": "id",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "below",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [
            {
                "name": "found",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "next",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "protocolFeesX",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "protocolFeesY",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "protocolShare",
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
        "name": "quote",
        "inputs": [
            {
                "name": "xForY",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "idAfter",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "removeLiquidity",
        "inputs": [
            {
                "name": "ids",
                "type": "uint24[]",
                "internalType": "uint24[]"
            },
            {
                "name": "shareAmounts",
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
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "deadline",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "outX",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "outY",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setProtocolShare",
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
        "name": "swap",
        "inputs": [
            {
                "name": "xForY",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minAmountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "deadline",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "tokenX",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IERC20"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "tokenY",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IERC20"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "totalShares",
        "inputs": [
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            }
        ],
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
        "name": "transferShares",
        "inputs": [
            {
                "name": "ids",
                "type": "uint24[]",
                "internalType": "uint24[]"
            },
            {
                "name": "amounts",
                "type": "uint256[]",
                "internalType": "uint256[]"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "volatilityState",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct VolatilityFee.State",
                "components": [
                    {
                        "name": "volatilityAccumulator",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "volatilityReference",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "idReference",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "lastUpdate",
                        "type": "uint40",
                        "internalType": "uint40"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "Deposit",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "id",
                "type": "uint24",
                "indexed": true,
                "internalType": "uint24"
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
            },
            {
                "name": "shares",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ProtocolFeesCollected",
        "inputs": [
            {
                "name": "to",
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
        "name": "ProtocolShareSet",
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
        "name": "SharesTransfer",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "id",
                "type": "uint24",
                "indexed": true,
                "internalType": "uint24"
            },
            {
                "name": "shares",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Swap",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "xForY",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "activeIdAfter",
                "type": "uint24",
                "indexed": false,
                "internalType": "uint24"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Withdraw",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "id",
                "type": "uint24",
                "indexed": true,
                "internalType": "uint24"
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
            },
            {
                "name": "shares",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "ActiveIdMoved",
        "inputs": [
            {
                "name": "activeId",
                "type": "uint24",
                "internalType": "uint24"
            }
        ]
    },
    {
        "type": "error",
        "name": "BadLength",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadParams",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Expired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InsufficientLiquidity",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InsufficientShares",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyFeeRecipient",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyHub",
        "inputs": []
    },
    {
        "type": "error",
        "name": "PriceOutOfRange",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SafeCastOverflowedUintDowncast",
        "inputs": [
            {
                "name": "bits",
                "type": "uint8",
                "internalType": "uint8"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ShareTooHigh",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Slippage",
        "inputs": []
    },
    {
        "type": "error",
        "name": "TransferAmountMismatch",
        "inputs": []
    },
    {
        "type": "error",
        "name": "WrongSide",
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
        "name": "ZeroAmount",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroShares",
        "inputs": [
            {
                "name": "id",
                "type": "uint24",
                "internalType": "uint24"
            }
        ]
    }
];
