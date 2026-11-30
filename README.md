# Tessel interfaces

ABIs, addresses and TypeScript exports for the Tessel contracts on Robinhood Chain (chain 4663), Arbitrum One (42161),
Base (8453), Ethereum (1) and BNB Chain (56).

The ABIs are exported `as const`, so viem and wagmi infer argument and return types.

The Tessel token is TESSEL on Robinhood Chain: [`0x9eE0ccb81756fa7EF4719a14B450A65b88e3Bb3E`](https://robinhoodchain.blockscout.com/address/0x9eE0ccb81756fa7EF4719a14B450A65b88e3Bb3E). App: [tessel.family](https://tessel.family).

## Install

```bash
npm install github:TesselDev/interfaces
```

## Use

```ts
import { createPublicClient, http } from "viem";
import { tesselHubAbi, tesselDeployment } from "tessel-interfaces";

const client = createPublicClient({ transport: http(process.env.RPC_URL) });

const count = await client.readContract({
  address: tesselDeployment.contracts.hub,
  abi: tesselHubAbi,
  functionName: "poolCount",
});
```

Other chains: `tesselDeployments[42161]`, `[8453]`, `[1]` or `[56]` (`tesselDeployments[4663]` is `tesselDeployment`).

## Contents

| Path | What it holds |
| --- | --- |
| `abi/<Contract>.json` | Plain JSON ABI for each contract (`TesselBuyback` is on the test network only until the TESSEL token launches) |
| `deployments/<chainId>.json` | Addresses, tokens and the first block for 4663, 42161, 8453, 1 and 56 |
| `src/` | TypeScript sources |
| `dist/` | Compiled ES modules and type declarations |

## License

[MIT](LICENSE)
