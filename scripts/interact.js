import dotenv from "dotenv";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, "..", ".env") });

import { Wallet, JsonRpcProvider, getLogicDriver } from "js-moi-sdk";

const MNEMONIC = process.env.ADMIN_MNEMONIC;
const RPC_URL = process.env.MOI_RPC_URL || "https://dev.voyage-rpc.moi.technology/devnet";
const LOGIC_ID = "0x200000000b6d6056ec3f6cee62dedf239542ae0824e63cbe6631b8f100000000";

const FUEL = { fuel_price: 1, fuel_limit: 3000 };

async function main() {
  const provider = new JsonRpcProvider(RPC_URL);
  const wallet = await Wallet.fromMnemonic(MNEMONIC, "m/44'/6174'/7020'/0/0");
  wallet.connect(provider);

  const identifier = await wallet.getIdentifier();
  console.log("Wallet:", identifier.toString());

  const logic = await getLogicDriver(LOGIC_ID, wallet);

  // Step 1: Join the DAO (enlist - skip fuel estimation, pass manually)
  console.log("\nJoining DAO...");
  const joinResponse = await logic.routines.Join().send(FUEL);
  const joinResult = await joinResponse.result();
  console.log("✅ Joined DAO", joinResult);

  // Step 2: Create a proposal
  console.log("\nCreating proposal...");
  const propResponse = await logic.routines.CreateProposal(0).send(FUEL);
  const propResult = await propResponse.result();
  console.log("✅ Proposal created", propResult);

  // Step 3: Vote for proposal 0
  console.log("\nVoting...");
  const voteResponse = await logic.routines.VoteFor(0).send(FUEL);
  const voteResult = await voteResponse.result();
  console.log("✅ Voted", voteResult);

  // Step 4: Read state
  console.log("\nReading state...");
  const repRes = await logic.routines.MyRep().call();
  const repResult = await repRes.result();
  console.log("My reputation:", repResult.output?.rep?.toString());

  const countRes = await logic.routines.ProposalCount().call();
  const countResult = await countRes.result();
  console.log("Total proposals:", countResult.output?.count?.toString());

  const forRes = await logic.routines.GetVotesFor().call();
  const forResult = await forRes.result();
  console.log("Votes for proposal 0:", forResult.output?.f?.toString());

  console.log("\n✅ ALL DONE");
}

main().catch(console.error);