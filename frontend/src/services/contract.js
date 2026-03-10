import { ethers } from "ethers";
import abiData from "../abi.json";
import { CONTRACT_ADDRESS } from "./config";

let contract = null;
let signer = null;

export async function getContract() {

  if (contract) {
    return { contract, signer };
  }

  const provider = new ethers.BrowserProvider(window.ethereum);

  signer = await provider.getSigner();

  contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    abiData.abi,
    signer
  );

  return { contract, signer };
}