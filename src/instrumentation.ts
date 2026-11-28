export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { bootstrapRag } = await import("./lib/rag/bootstrap");
    void bootstrapRag();
  }
}
