const { ethers } = require("hardhat");

async function main() {
  // Configuration - Update these values
  const CONTRACT_ADDRESS = "0xCfca52F79E12D8741695102Ca27F7D87b14C27E6";
  const ACCOUNT_ADDRESS = "0x6925E1b9F2C6BDBc260C0ad8084091A1b9D1A314";
  
  console.log("🔍 Checking OFT Balance...");
  console.log("==========================");
  
  try {
    // Get contract instance
    const oftContract = await ethers.getContractAt("IERC20", CONTRACT_ADDRESS);
    
    // Get token information
    const [balance, decimals, symbol, name] = await Promise.all([
      oftContract.balanceOf(ACCOUNT_ADDRESS),
      oftContract.decimals(),
      oftContract.symbol(),
      oftContract.name()
    ]);
    
    // Get native balance
    const nativeBalance = await ethers.provider.getBalance(ACCOUNT_ADDRESS);
    
    // Display results
    console.log(`Token: ${name} (${symbol})`);
    console.log(`Account: ${ACCOUNT_ADDRESS}`);
    console.log(`Contract: ${CONTRACT_ADDRESS}`);
    console.log(`Network: ${hre.network.name}`);
    console.log("");
    console.log(`Token Balance: ${ethers.utils.formatUnits(balance, decimals)} ${symbol}`);
    console.log(`Native Balance: ${ethers.utils.formatEther(nativeBalance)} ETH`);
    console.log(`Raw Balance: ${balance.toString()}`);
    
    // Check if sufficient for 1.5 token transfer
    const transferAmount = ethers.utils.parseUnits("1.5", decimals);
    console.log("");
    console.log("Transfer Feasibility Check:");
    console.log(`Requested: 1.5 ${symbol}`);
    console.log(`Available: ${ethers.utils.formatUnits(balance, decimals)} ${symbol}`);
    console.log(`Sufficient: ${balance.gte(transferAmount) ? "✅ YES" : "❌ NO"}`);
    
    if (!balance.gte(transferAmount)) {
      const needed = transferAmount.sub(balance);
      console.log(`Need: ${ethers.utils.formatUnits(needed, decimals)} ${symbol} more`);
    }
    
  } catch (error) {
    console.error("❌ Error:", error.message);
    
    if (error.code === "CALL_EXCEPTION") {
      console.log("\n💡 Possible issues:");
      console.log("   - Wrong contract address");
      console.log("   - Contract not deployed on current network");
      console.log("   - RPC connection problems");
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
