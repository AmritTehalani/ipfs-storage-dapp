import { getContract } from "../services/contract";

function FileCard({ file, refreshFiles }) {

  const gateway = "https://gateway.pinata.cloud/ipfs/";

  async function deleteFile() {

    try {

      const { contract } = await getContract();

      const tx = await contract.deleteFile(file.id);

      await tx.wait();

      alert("File deleted");

      refreshFiles();

    } catch (err) {

      console.error(err);
      alert("Delete failed");

    }

  }

  const fileUrl = `${gateway}${file.cid}`;

  const date = new Date(Number(file.timestamp) * 1000)
    .toLocaleString();

  return (

    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px"
      }}
    >

      <p><b>Name:</b> {file.fileName}</p>

      <p><b>CID:</b> {file.cid}</p>

      <p><b>Uploaded:</b> {date}</p>

      <a
        href={fileUrl}
        target="_blank"
        rel="noreferrer"
      >
        Open File
      </a>

      <br /><br />

      <button onClick={deleteFile}>
        Delete
      </button>

    </div>

  );

}

export default FileCard;