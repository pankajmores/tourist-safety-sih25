import React, { useState } from "react";

// Utility to simulate a random hash
const generateHash = () =>
  "0x" + Math.random().toString(16).substring(2, 10) + Date.now().toString(16);

function BlockchainLog() {
  const [blocks, setBlocks] = useState([
    {
      block: 1,
      event: "Tourist Registered",
      tourist: "ID123",
      hash: generateHash(),
      time: new Date().toLocaleTimeString(),
    },
  ]);

  // Function to add new block
  const addBlock = (event, tourist) => {
    const newBlock = {
      block: blocks.length + 1,
      event,
      tourist,
      hash: generateHash(),
      time: new Date().toLocaleTimeString(),
    };
    setBlocks([newBlock, ...blocks]); // newest on top
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">⛓️ Blockchain Log</h2>

      {/* Action Buttons to simulate events */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => addBlock("Panic Alert", "ID123")}
          className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
        >
           Panic
        </button>
        <button
          onClick={() => addBlock("Anomaly Detected", "ID123")}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow hover:bg-yellow-600"
        >
           Unusual case
        </button>
        <button
          onClick={() => addBlock("Entered Risk Zone", "ID123")}
          className="px-4 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600"
        >
           Risk Zone
        </button>
      </div>

      {/* Blockchain Blocks */}
      <div className="space-y-4">
        {blocks.map((b) => (
          <div
            key={b.hash}
            className="p-4 bg-gray-800 text-green-300 rounded-lg shadow-md border border-green-500 animate-drop"
          >
            <p>🔗 <b>Block #{b.block}</b></p>
            <p>Event: {b.event}</p>
            <p>Tourist: {b.tourist}</p>
            <p>Hash: {b.hash}</p>
            <p>Time: {b.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlockchainLog;
