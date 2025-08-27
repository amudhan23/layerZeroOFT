const { ethers } = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0xCfca52F79E12D8741695102Ca27F7D87b14C27E6";
  const ACCOUNT_ADDRESS = "0x6925E1b9F2C6BDBc260C0ad8084091A1b9D1A314";
  
  try {
    // Simple balance check using basic ERC20 interface
    const contract = await ethers.getContractAt(
      ["function balanceOf(address) view returns (uint256)"],
      CONTRACT_ADDRESS
    );
    
    const balance = await contract.balanceOf(ACCOUNT_ADDRESS);
    const nativeBalance = await ethers.provider.getBalance(ACCOUNT_ADDRESS);
    
    console.log("Balance Check Results:");
    console.log("=====================");
    console.log(`Token Balance (raw): ${balance.toString()}`);
    console.log(`Token Balance (18 decimals): ${ethers.utils.formatEther(balance)}`);
    console.log(`Native Balance: ${ethers.utils.formatEther(nativeBalance)} ETH`);
    
    // Check for 1.5 token transfer (assuming 18 decimals)
    const transferAmount = ethers.utils.parseEther("1.5");
    console.log(`Can transfer 1.5 tokens: ${balance.gte(transferAmount) ? "YES" : "NO"}`);
    
    if (balance.isZero()) {
      console.log("\n❌ ZERO BALANCE - This is likely the cause of your send error!");
      console.log("💡 You need to mint or transfer tokens to this address first.");
    }
    
  } catch (error) {
    console.error("Error:", error.message);
  }
}

main().catch(console.error);
