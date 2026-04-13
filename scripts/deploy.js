import dotenv from "dotenv";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, "..", ".env") });

import { Wallet, JsonRpcProvider, LogicFactory } from "js-moi-sdk";
import manifest from "../logic/daologic.json" with { type: "json" };

const MNEMONIC = process.env.ADMIN_MNEMONIC;
const RPC_URL = process.env.MOI_RPC_URL || "https://dev.voyage-rpc.moi.technology/devnet";

async function main() {
  const provider = new JsonRpcProvider(RPC_URL);
  const wallet = await Wallet.fromMnemonic(MNEMONIC, "m/44'/6174'/7020'/0/0");
  wallet.connect(provider);

  const deployer = (await wallet.getIdentifier()).toString();
  console.log(`Deployer : ${deployer}`);

  const factory = new LogicFactory(manifest, wallet);
  const ix = await factory.deploy("Init");

  console.log("Sending...");
  const response = await ix.send();

  console.log("Hash:", response.hash);
  console.log("Waiting for result...");

  const result = await response.result();
  console.log("\nFull result:", JSON.stringify(result, null, 2));
}

main().catch(console.error);