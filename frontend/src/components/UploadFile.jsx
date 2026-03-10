import { useState } from "react";
import axios from "axios";
import { getContract } from "../services/contract";

function UploadFile({ account }) {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cid, setCid] = useState("");
  const [progress, setProgress] = useState(0);

  function handleFile(e) {
    setFile(e.target.files[0]);
    setCid("");
  }

  async function uploadFile() {

    if (!account) {
      alert("Connect wallet first");
      return;
    }

    if (!file) {
      alert("Select a file first");
      return;
    }

    try {

      setLoading(true);
      setProgress(0);

      const url = "https://api.pinata.cloud/pinning/pinFileToIPFS";

      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(url, formData, {

        maxBodyLength: "Infinity",

        headers: {
          "Content-Type": "multipart/form-data",
          pinata_api_key: import.meta.env.VITE_PINATA_API_KEY,
          pinata_secret_api_key: import.meta.env.VITE_PINATA_SECRET
        },

        onUploadProgress: (progressEvent) => {

          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );

          setProgress(percent);
        }

      });

      const uploadedCid = res.data.IpfsHash;

      console.log("IPFS CID:", uploadedCid);

      setCid(uploadedCid);

      // interact with smart contract
      const { contract } = await getContract();

      const tx = await contract.uploadFile(file.name, uploadedCid);

      await tx.wait();

      alert("File uploaded and stored on blockchain!");

      setFile(null);
      setProgress(0);

    } catch (error) {

      console.error(error);
      alert("Upload failed");

    } finally {

      setLoading(false);

    }

  }

  return (

    <div style={{ marginTop: "40px" }}>

      <input type="file" onChange={handleFile} />

      <br /><br />

      <button
        onClick={uploadFile}
        disabled={loading}
      >
        {loading ? "Uploading..." : "Upload File"}
      </button>

      {loading && (
        <p>Upload Progress: {progress}%</p>
      )}

      {cid && (
        <p>
          File URL:
          <br />
          https://gateway.pinata.cloud/ipfs/{cid}
        </p>
      )}

    </div>

  );

}

export default UploadFile;