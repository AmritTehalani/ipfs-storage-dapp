// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract FileStorage {

    struct File {
        uint256 id;
        address uploader;
        string fileName;
        string cid;
        uint256 timestamp;
        bool deleted;
    }

    uint256 public fileCount;

    mapping(uint256 => File) public files;

    mapping(address => uint256[]) public userFiles;

    event FileUploaded(
        uint256 indexed id,
        address indexed uploader,
        string fileName,
        string cid,
        uint256 timestamp
    );

    event FileDeleted(
        uint256 indexed id,
        address indexed uploader
    );

    function uploadFile(
        string memory _fileName,
        string memory _cid
    ) public {

        require(bytes(_fileName).length > 0, "File name required");
        require(bytes(_cid).length > 0, "CID required");

        fileCount++;

        files[fileCount] = File({
            id: fileCount,
            uploader: msg.sender,
            fileName: _fileName,
            cid: _cid,
            timestamp: block.timestamp,
            deleted: false
        });

        userFiles[msg.sender].push(fileCount);

        emit FileUploaded(
            fileCount,
            msg.sender,
            _fileName,
            _cid,
            block.timestamp
        );
    }

    function deleteFile(uint256 _fileId) public {

        File storage file = files[_fileId];

        require(file.uploader == msg.sender, "Not file owner");
        require(!file.deleted, "File already deleted");

        file.deleted = true;

        emit FileDeleted(_fileId, msg.sender);
    }

    function getFile(uint256 _fileId)
        public
        view
        returns(File memory)
    {
        require(_fileId > 0 && _fileId <= fileCount, "Invalid ID");
        return files[_fileId];
    }

    function getUserFiles(address _user)
        public
        view
        returns(uint256[] memory)
    {
        return userFiles[_user];
    }
}