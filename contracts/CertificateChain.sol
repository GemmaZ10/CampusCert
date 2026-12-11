
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateChain {

    struct Certificate {
        uint256 id;
        string recipientName;
        string courseName;
        string issueDate;
        string ipfsCID;
        address issuer;
        bool exists;
    }

    mapping(uint256 => Certificate) public certificates;
    uint256[] public certificateIds;

    uint256 public nextCertificateId = 1;

    address public owner;

    event CertificateIssued(
        uint256 indexed id,
        string recipientName,
        string courseName,
        address indexed issuer
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function issueCertificate(
        string memory _recipientName,
        string memory _courseName,
        string memory _issueDate,
        string memory _ipfsCID
    ) public onlyOwner {

        require(bytes(_recipientName).length > 0, "Recipient name required");
        require(bytes(_courseName).length > 0, "Course name required");

        uint256 newId = nextCertificateId;

        certificates[newId] = Certificate({
            id: newId,
            recipientName: _recipientName,
            courseName: _courseName,
            issueDate: _issueDate,
            ipfsCID: _ipfsCID,
            issuer: msg.sender,
            exists: true
        });

        certificateIds.push(newId);
        nextCertificateId++;

        emit CertificateIssued(
            newId,
            _recipientName,
            _courseName,
            msg.sender
        );
    }

    function verifyCertificate(
        uint256 _id
    ) public view returns (Certificate memory) {

        require(certificates[_id].exists, "Certificate not found");

        return certificates[_id];
    }

    function getTotalCertificates() public view returns (uint256) {
        return certificateIds.length;
    }
}
