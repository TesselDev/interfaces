import { tesselDeployment } from "./robinhoodChain.js";
/** Tessel on other EVM chains: same hub, router, positions and charters addresses, a native-coin router per chain, one bin pool each. */
export const tesselDeployments = {
    4663: tesselDeployment,
    42161: {
        "chainId": 42161,
        "name": "Arbitrum One",
        "startBlock": 528526263,
        "contracts": {
            "hub": "0x75F5CcF1891167a96f338A850E3D92DeB766f38c",
            "router": "0x546848869D85b6da9F2a062303d98552cd41b58a",
            "ethRouter": "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91",
            "positions": "0xde4C15E7513bb06e50c508e1DcFa111590893ECe",
            "charters": "0x80b023da132cefB5C035674C6AF478F7c841200D"
        },
        "pools": {
            "binWethUsdc": "0x62c40865F8cC924F6C8781c6be0796A99d3dD32B"
        },
        "tokens": {
            "USDC": "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
            "WETH": "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1"
        }
    },
    8453: {
        "chainId": 8453,
        "name": "Base",
        "startBlock": 63783463,
        "contracts": {
            "hub": "0x75F5CcF1891167a96f338A850E3D92DeB766f38c",
            "router": "0x546848869D85b6da9F2a062303d98552cd41b58a",
            "ethRouter": "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91",
            "positions": "0xde4C15E7513bb06e50c508e1DcFa111590893ECe",
            "charters": "0x80b023da132cefB5C035674C6AF478F7c841200D"
        },
        "pools": {
            "binWethUsdc": "0x983C55C112F31fD3B09743bedCf1463261f5f033"
        },
        "tokens": {
            "USDC": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
            "WETH": "0x4200000000000000000000000000000000000006"
        }
    },
    1: {
        "chainId": 1,
        "name": "Ethereum",
        "startBlock": 26522215,
        "contracts": {
            "hub": "0x75F5CcF1891167a96f338A850E3D92DeB766f38c",
            "router": "0x546848869D85b6da9F2a062303d98552cd41b58a",
            "ethRouter": "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91",
            "positions": "0xde4C15E7513bb06e50c508e1DcFa111590893ECe",
            "charters": "0x80b023da132cefB5C035674C6AF478F7c841200D"
        },
        "pools": {
            "binWethUsdc": "0x3795c11f2F27C8B5CFaE02Fe4D6Ef3185a6be3d1"
        },
        "tokens": {
            "USDC": "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
            "WETH": "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
        }
    },
    56: {
        "chainId": 56,
        "name": "BNB Chain",
        "startBlock": 136458070,
        "contracts": {
            "hub": "0x75F5CcF1891167a96f338A850E3D92DeB766f38c",
            "router": "0x546848869D85b6da9F2a062303d98552cd41b58a",
            "ethRouter": "0x3443aD5cE2a4aB2ae921648cCd0325B61E90bA91",
            "positions": "0xde4C15E7513bb06e50c508e1DcFa111590893ECe",
            "charters": "0x80b023da132cefB5C035674C6AF478F7c841200D"
        },
        "pools": {
            "binWbnbUsdt": "0x31109D68989086863eaf9B2E5eb11FC5Ed3f6439"
        },
        "tokens": {
            "USDT": "0x55d398326f99059fF775485246999027B3197955",
            "WBNB": "0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c"
        }
    },
};
