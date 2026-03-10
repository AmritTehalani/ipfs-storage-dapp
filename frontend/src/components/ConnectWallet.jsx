import { useState } from "react";
import { getContract } from "../services/contract";

function ConnectWallet({ setAccount }) {

  const [loading, setLoading] = useState(false);

  async function connectWallet() {

    try {

      setLoading(true);

      const { signer } = await getContract();

      const address = await signer.getAddress();

      setAccount(address);

    } catch (err) {

      console.error(err);
      alert("Wallet connection failed");

    } finally {

      setLoading(false);

    }

  }

  return (
    <button onClick={connectWallet}>
      {loading ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}

export default ConnectWallet;