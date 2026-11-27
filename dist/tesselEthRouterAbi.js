export const tesselEthRouterAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "router_",
                "type": "address",
                "internalType": "contract TesselRouter"
            },
            {
                "name": "weth_",
                "type": "address",
                "internalType": "contract IWETH"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "receive",
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "router",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract TesselRouter"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "swapExactETHIn",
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
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "swapExactInToETH",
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
        "type": "function",
        "name": "weth",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IWETH"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "error",
        "name": "EthTransferFailed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoHops",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NoValue",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyWeth",
        "inputs": []
    },
    {
        "type": "error",
        "name": "PathMustEndWithWeth",
        "inputs": []
    },
    {
        "type": "error",
        "name": "PathMustStartWithWeth",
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
        "name": "TransferAmountMismatch",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UseWethWithdraw",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ZeroRecipient",
        "inputs": []
    }
];
