// scripts/mintMockOFT.js

const { ethers } = require('hardhat');

async function main() {
    // === CONFIGURE THESE ===
    const MOCK_OFT_ADDRESS = '0xCfca52F79E12D8741695102Ca27F7D87b14C27E6'; // Deployed MyOFTMock contract
    const RECIPIENT = '0x6925E1b9F2C6BDBc260C0ad8084091A1b9D1A314'; // Your wallet address
    const AMOUNT = '5000000000000000000'; // 5 tokens (18 decimals)
    // ========================

    console.log('▶️  Minting MockOFT tokens');
    console.log('   Contract:', MOCK_OFT_ADDRESS);
    console.log('   Recipient:', RECIPIENT);
    console.log('   Amount (raw):', AMOUNT);

    // Get signer (must have deployer’s private key loaded in Hardhat)
    const [deployer] = await ethers.getSigners();
    console.log('   Deployer address:', deployer.address);

    // Attach to MyOFTMock contract
    const mockOFT = await ethers.getContractAt('MyOFTMock', MOCK_OFT_ADDRESS, deployer);

    // Send mint transaction
    const tx = await mockOFT.mint(RECIPIENT, AMOUNT);
    console.log('⏳ Transaction hash:', tx.hash);

    // Wait for confirmation
    await tx.wait();
    console.log('✅ Minted', ethers.utils.formatEther(AMOUNT), 'tokens to', RECIPIENT);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error('❌ Script failed:', error);
        process.exit(1);
    });
