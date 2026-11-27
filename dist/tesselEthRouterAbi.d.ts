export declare const tesselEthRouterAbi: readonly [{
    readonly type: "constructor";
    readonly inputs: readonly [{
        readonly name: "router_";
        readonly type: "address";
        readonly internalType: "contract TesselRouter";
    }, {
        readonly name: "weth_";
        readonly type: "address";
        readonly internalType: "contract IWETH";
    }];
    readonly stateMutability: "nonpayable";
}, {
    readonly type: "receive";
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "router";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract TesselRouter";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "function";
    readonly name: "swapExactETHIn";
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
    readonly stateMutability: "payable";
}, {
    readonly type: "function";
    readonly name: "swapExactInToETH";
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
    readonly type: "function";
    readonly name: "weth";
    readonly inputs: readonly [];
    readonly outputs: readonly [{
        readonly name: "";
        readonly type: "address";
        readonly internalType: "contract IWETH";
    }];
    readonly stateMutability: "view";
}, {
    readonly type: "error";
    readonly name: "EthTransferFailed";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoHops";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "NoValue";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "OnlyWeth";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "PathMustEndWithWeth";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "PathMustStartWithWeth";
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
    readonly name: "TransferAmountMismatch";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "UseWethWithdraw";
    readonly inputs: readonly [];
}, {
    readonly type: "error";
    readonly name: "ZeroRecipient";
    readonly inputs: readonly [];
}];
