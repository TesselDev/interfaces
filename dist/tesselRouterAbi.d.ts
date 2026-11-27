export declare const tesselRouterAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "hub_";
        readonly type: "address";
        readonly internalType: "contract TesselHub";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "function";
    readonly name: "hopTokens";
    readonly inputs: readonly [{
        readonly name: "h";
        readonly type: "tuple";
        readonly internalType: "struct TesselRouter.Hop";
        readonly components: readonly [{
            readonly name: "pool";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "dir";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
    }];
    readonly outputs: readonly [{
        readonly name: "tokenIn";
        readonly type: "address";
        readonly internalType: "contract IERC20";
    }, {
        readonly name: "tokenOut";
        readonly type: "address";
        readonly internalType: "contract IERC20";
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
    readonly name: "quoteExactIn";
    readonly inputs: readonly [{
        readonly name: "hops";
        readonly type: "tuple[]";
        readonly internalType: "struct TesselRouter.Hop[]";
        readonly components: readonly [{
            readonly name: "pool";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "dir";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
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
        readonly name: "fees";
        readonly type: "uint256[]";
        readonly internalType: "uint256[]";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "swapExactIn";
    readonly inputs: readonly [{
        readonly name: "hops";
        readonly type: "tuple[]";
        readonly internalType: "struct TesselRouter.Hop[]";
        readonly components: readonly [{
            readonly name: "pool";
            readonly type: "address";
            readonly internalType: "address";
        }, {
            readonly name: "dir";
            readonly type: "bool";
            readonly internalType: "bool";
        }];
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
    readonly type: "error";
    readonly name: "BrokenPath";
    readonly inputs: readonly [{
        readonly name: "hop";
        readonly type: "uint256";
        readonly internalType: "uint256";
    }];
}, {
    readonly type: "error";
    readonly name: "Expired";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoHops";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ReentrancyGuardReentrantCall";
    readonly inputs: readonly [];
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
    readonly name: "Slippage";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "TransferAmountMismatch";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UnknownPool";
    readonly inputs: readonly [{
        readonly name: "pool";
        readonly type: "address";
        readonly internalType: "address";
    }];
}];
