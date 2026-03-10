import { useEffect, useState } from "react";
import { getContract } from "../services/contract";
import FileCard from "./FileCard";

function FileList({ account }) {

  const [files, setFiles] = useState([]);

  useEffect(() => {

    if (!account) return;

    let contractInstance;

    async function setup() {

      const { contract } = await getContract();

      contractInstance = contract;

      loadFiles();

      contract.on("FileUploaded", () => loadFiles());
      contract.on("FileDeleted", () => loadFiles());
    }

    setup();

    return () => {

      if (contractInstance) {

        contractInstance.removeAllListeners("FileUploaded");
        contractInstance.removeAllListeners("FileDeleted");

      }

    };

  }, [account]);



  async function loadFiles() {

  try {

    const { contract } = await getContract();

    const filter = contract.filters.FileUploaded(account);

    const events = await contract.queryFilter(filter);

    const fetchedFiles = events.map((event) => {

      return {
        id: event.args.fileId.toString(),
        fileName: event.args.fileName,
        cid: event.args.cid,
      };

    });

    setFiles(fetchedFiles);

  } catch (err) {

    console.error(err);

  }

}


  return (

    <div style={{ marginTop: "50px" }}>

      <h2>Your Files</h2>

      {files.length === 0 && (
        <p>No files uploaded yet</p>
      )}

      {files.map((file) => (

        <FileCard
          key={file.id}
          file={file}
          refreshFiles={loadFiles}
        />

      ))}

    </div>

  );

}

export default FileList;