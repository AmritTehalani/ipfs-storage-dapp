# IPFS Storage dApp

A decentralized file storage application that allows users to upload files to IPFS and store their metadata on the Ethereum blockchain.

This project demonstrates a full-stack Web3 architecture using **Solidity, Foundry, React, and IPFS**.

---

## Overview

Traditional cloud storage platforms rely on centralized servers. This project demonstrates how decentralized technologies can be used to build a **trustless file storage system** where:

* Files are stored on **IPFS**
* File metadata is stored **on-chain**
* Users interact with the system through a **Web3 frontend**
* Smart contract **events trigger UI updates**

---

## Architecture

User
↓
React Frontend
↓
IPFS (Pinata) – File Storage
↓
Ethereum Smart Contract – Metadata Storage
↓
Event Emission
↓
Frontend Event Listener → UI Update

---

## Features

* Upload files to IPFS
* Store file metadata on blockchain
* Connect wallet using MetaMask
* View uploaded files
* Delete files
* Event-driven UI updates
* Decentralized storage architecture

---

## Tech Stack

### Smart Contract

* Solidity
* Foundry
* Anvil (local blockchain)

### Frontend

* React
* Vite
* Ethers.js

### Storage

* IPFS
* Pinata

### Wallet

* MetaMask

---

## Smart Contract Responsibilities

The smart contract stores file metadata including:

* uploader address
* file name
* IPFS CID
* timestamp
* deletion status

Events are emitted when files are uploaded or deleted.

---

## Project Structure

ipfs-storage-dapp

contracts/
├── FileStorage.sol
├── script/DeployFileStorage.s.sol

frontend/
├── src/
│ ├── components/
│ │ ├── ConnectWallet.jsx
│ │ ├── UploadFile.jsx
│ │ ├── FileList.jsx
│ │ └── FileCard.jsx
│ │
│ ├── services/
│ │ ├── contract.js
│ │ └── config.js
│ │
│ ├── abi.json
│ ├── App.jsx
│ └── main.jsx

---

## Running Locally

### 1. Start Local Blockchain

```
anvil
```

---

### 2. Deploy Smart Contract

```
forge script script/DeployFileStorage.s.sol \
--rpc-url http://127.0.0.1:8545 \
--private-key <PRIVATE_KEY> \
--broadcast
```

---

### 3. Install Frontend Dependencies

```
cd frontend
npm install
```

---

### 4. Configure Environment Variables

Create a `.env` file in the frontend folder.

```
VITE_PINATA_API_KEY=your_pinata_api_key
VITE_PINATA_SECRET=your_pinata_secret
```

---

### 5. Start Frontend

```
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## Example Workflow

1. User connects wallet
2. User uploads a file
3. File is uploaded to IPFS
4. IPFS returns a CID
5. CID is stored on the blockchain
6. Smart contract emits an event
7. Frontend listens for the event
8. UI updates automatically

---

## Security Notes

* Private keys should never be committed to GitHub
* `.env` files must be excluded using `.gitignore`
* API keys should be rotated if exposed

---

## Future Improvements

Possible upgrades:

* File preview support (images, PDFs, videos)
* Drag and drop uploads
* File type detection
* File encryption before IPFS upload
* Search and filtering
* Sepolia testnet deployment
* Decentralized indexing with The Graph

---

## License

MIT
