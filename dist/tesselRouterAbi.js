export const tesselRouterAbi = [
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
        "name": "hopTokens",
        "inputs": [
            {
                "name": "h",
                "type": "tuple",
                "internalType": "struct TesselRouter.Hop",
                "components": [
                    {
                        "name": "pool",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "dir",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "contract IERC20"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "contract IERC20"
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
        "name": "quoteExactIn",
        "inputs": [
            {
                "name": "hops",
                "type": "tuple[]",
                "internalType": "struct TesselRouter.Hop[]",
                "components": [
                    {
                        "name": "pool",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "dir",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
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
                "name": "fees",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "swapExactIn",
        "inputs": [
            {
                "name": "hops",
                "type": "tuple[]",
                "internalType": "struct TesselRouter.Hop[]",
                "components": [
                    {
                        "name": "pool",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "dir",
                        "type": "bool",
                        "internalType": "bool"
                    }
                ]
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
        "type": "error",
        "name": "BrokenPath",
        "inputs": [
            {
                "name": "hop",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "Expired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoHops",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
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
        "name": "UnknownPool",
        "inputs": [
            {
                "name": "pool",
                "type": "address",
                "internalType": "address"
            }
        ]
    }
];
