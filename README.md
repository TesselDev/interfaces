# Tessel interfaces

ABIs, addresses and TypeScript exports for the Tessel contracts on Robinhood Chain (chain 4663).

The ABIs are exported `as const`, so viem and wagmi infer argument and return types.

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

## Contents

| Path | What it holds |
| --- | --- |
| `abi/<Contract>.json` | Plain JSON ABI for each contract (`TesselBuyback` is on the test network only until the TESSEL token launches) |
| `deployments/4663.json` | Addresses, tokens and the first block |
| `src/` | TypeScript sources |
| `dist/` | Compiled ES modules and type declarations |

## License

[MIT](LICENSE)
