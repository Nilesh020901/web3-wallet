"use client";

import { Keypair } from "@solana/web3.js";
import { generateMnemonic, mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { useState } from "react";
import nacl from "tweetnacl";

export default function Home() {
  const [mnemonic, setMnemonic] = useState("");
  const [solAccounts, setSolAccounts] = useState<string[]>([]);
  const [ethAccounts, setEthAccounts] = useState<string[]>([]);
  const [solIndex, setSolIndex] = useState(0);
  const [ethIndex, setEthIndex] = useState(0);
  
  const generateNewMnemonic = async () => {
    try {
      const newMnemonic = await generateMnemonic();
      setMnemonic(newMnemonic);
    } catch (error) {
      console.error("Error generating mnemonic:", error);
    }
  };

  const generateSolanaWallet = async () => {
    if (!mnemonic) return;
    try {
      const seed = await mnemonicToSeed(mnemonic);
      const path = `m/44'/501'/${solIndex}'/0'`;
      const derivedSeed = derivePath(path, seed.toString("hex")).key;
      const secretKey = nacl.sign.keyPair.fromSecretKey(derivedSeed).secretKey;
      const keypair = Keypair.fromSecretKey(secretKey);
      setSolAccounts((prev) => [...prev, keypair.publicKey.toBase58()])
      setSolIndex((prev) => prev + 1);
    } catch (error) {
      console.error("Error generating Solana wallet:", error);
    }
  };

  const generateEthereumWallet = async () => {
    if (!mnemonic) return;
    try {
      const seed = await mnemonicToSeed(mnemonic);
      const path = `m/44'/60'/${ethIndex}'/0'`;
    } catch (error) {
      
    }
  }

  return (
    <main className="p-10 space-y-6">
      <button onClick={generateNewMnemonic} className="bg-blue-600 text-white px-4 py-2 rounded">Create Seed Phrase</button>
      <input 
        type="text"
        value={mnemonic}
        readOnly
        className="w-full border p-2"
      />

      {/* Solana Wallet Section */}
      <div className="space-y-2">
        <h2 className="font-bold text-lg">Solana Wallets</h2>
        <button onClick={generateSolanaWallet} className="bg-green-600 text-white px-4 py-2 rounded">Add Solana Wallet</button>
        {solAccounts.length > 0 ? (
          solAccounts.map((acc, idx) => (
            <div key={idx} className="p-2 border rounded">{acc}</div>
          ))
        ) : (
          <div className="p-2 text-gray-500">No Solana wallets yet.</div>
        )}
      </div>

      {/* Ethereum Wallet Section */}
      <div className="space-y-2">
        <h2 className="font-bold text-lg">Ethereum Wallets</h2>
        <button onClick={generateEthereumWallet} className="bg-green-600 text-white px-4 py-2 rounded">Add Ethereum Wallet</button>
        {ethAccounts.length > 0 ? (
          ethAccounts.map((acc, idx) => (
            <div key={idx} className="p-2 border rounded">{acc}</div>
          ))
        ) : (
          <div className="p-2 text-gray-500">No Ethereum wallets yet.</div>
        )}
      </div>
    </main>
  )
}