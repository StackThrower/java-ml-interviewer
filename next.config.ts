import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Native / ONNX packages are loaded from node_modules at runtime instead of being bundled.
  serverExternalPackages: ["@huggingface/transformers", "onnxruntime-node", "pg"],
};

export default nextConfig;
