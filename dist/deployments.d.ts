/** Tessel on other EVM chains: same hub, router, positions and charters addresses, a native-coin router per chain, one bin pool each. */
export declare const tesselDeployments: {
    readonly 4663: {
        readonly chainId: 4663;
        readonly startBlock: 122819793;
        readonly contracts: {
            readonly hub: "0x75F5CcF1891167a96f338A850E3D92DeB766f38c";
            readonly router: "0x546848869D85b6da9F2a062303d98552cd41b58a";
            readonly ethRouter: "0x07E606d0135D458a97fe5b16C9295c790de495f9";
            readonly positions: "0xde4C15E7513bb06e50c508e1DcFa111590893ECe";
            readonly charters: "0x80b023da132cefB5C035674C6AF478F7c841200D";
            readonly credit: "0x62Eb12a0cA2a8fdF9A4d07EEB292e591468df60e";
        };
        readonly pools: {
            readonly binWethUsdg: "0xAC3D55a56A9cE35CF245bdba05524e26A5330f43";
            readonly rangeWethUsdg: "0x72e9086865Db9d6DE10b91BE466b05575D57FD82";
        };
        readonly tokens: {
            readonly USDG: "0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168";
            readonly WETH: "0x0Bd7D308f8E1639FAb988df18A8011f41EAcAD73";
        };
    };
    readonly 42161: {
        readonly chainId: 42161;
        readonly name: "Arbitrum One";
        readonly startBlock: 528526263;
        readonly contracts: {
            readonly hub: "0x75F5CcF1891167a96f338A850E3D92DeB766f38c";
            readonly router: "0x546848869D85b6da9F2a062303d98552cd41b58a";
            readonly ethRouter: "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91";
            readonly positions: "0xde4C15E7513bb06e50c508e1DcFa111590893ECe";
            readonly charters: "0x80b023da132cefB5C035674C6AF478F7c841200D";
        };
        readonly pools: {
            readonly binWethUsdc: "0x62c40865F8cC924F6C8781c6be0796A99d3dD32B";
        };
        readonly tokens: {
            readonly USDC: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831";
            readonly WETH: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1";
        };
    };
    readonly 8453: {
        readonly chainId: 8453;
        readonly name: "Base";
        readonly startBlock: 63783463;
        readonly contracts: {
            readonly hub: "0x75F5CcF1891167a96f338A850E3D92DeB766f38c";
            readonly router: "0x546848869D85b6da9F2a062303d98552cd41b58a";
            readonly ethRouter: "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91";
            readonly positions: "0xde4C15E7513bb06e50c508e1DcFa111590893ECe";
            readonly charters: "0x80b023da132cefB5C035674C6AF478F7c841200D";
        };
        readonly pools: {
            readonly binWethUsdc: "0x983C55C112F31fD3B09743bedCf1463261f5f033";
        };
        readonly tokens: {
            readonly USDC: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
            readonly WETH: "0x4200000000000000000000000000000000000006";
        };
    };
    readonly 1: {
        readonly chainId: 1;
        readonly name: "Ethereum";
        readonly startBlock: 26522215;
        readonly contracts: {
            readonly hub: "0x75F5CcF1891167a96f338A850E3D92DeB766f38c";
            readonly router: "0x546848869D85b6da9F2a062303d98552cd41b58a";
            readonly ethRouter: "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91";
            readonly positions: "0xde4C15E7513bb06e50c508e1DcFa111590893ECe";
            readonly charters: "0x80b023da132cefB5C035674C6AF478F7c841200D";
        };
        readonly pools: {
            readonly binWethUsdc: "0x3795c11f2F27C8B5CFaE02Fe4D6Ef3185a6be3d1";
        };
        readonly tokens: {
            readonly USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";
            readonly WETH: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";
        };
    };
    readonly 56: {
        readonly chainId: 56;
        readonly name: "BNB Chain";
        readonly startBlock: 136458070;
        readonly contracts: {
            readonly hub: "0x75F5CcF1891167a96f338A850E3D92DeB766f38c";
            readonly router: "0x546848869D85b6da9F2a062303d98552cd41b58a";
            readonly ethRouter: "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91";
            readonly positions: "0xde4C15E7513bb06e50c508e1DcFa111590893ECe";
            readonly charters: "0x80b023da132cefB5C035674C6AF478F7c841200D";
        };
        readonly pools: {
            readonly binWbnbUsdt: "0x31109D68989086863eaf9B2E5eb11FC5Ed3f6439";
        };
        readonly tokens: {
            readonly USDT: "0x55d398326f99059fF775485246999027B3197955";
            readonly WBNB: "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c";
        };
    };
};
