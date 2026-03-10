import { useState } from "react";
import ConnectWallet from "./components/ConnectWallet";
import UploadFile from "./components/UploadFile";
import FileList from "./components/FileList";
import "./App.css";

function App() {

  const [account, setAccount] = useState(null);

  return (

    <div style={{ textAlign: "center", marginTop: "80px" }}>

      <h1>IPFS Storage dApp</h1>

      <ConnectWallet setAccount={setAccount} />

      {account ? (
        <>
          <p>Connected: {account}</p>

          <UploadFile account={account} />

          <FileList account={account} />
        </>
      ) : (
        <p>Please connect your wallet to start</p>
      )}

    </div>

  );

}

export default App;