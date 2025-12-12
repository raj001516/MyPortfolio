// src/services/clientGemini.ts
export async function sendMessageToGemini(prompt: string) {
  // If you want streaming support client-side, return the fetch response object
  // so the UI code can read response.body.getReader() or treat it as async generator.
  const res = await fetch('/api/gemini-stream', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Server error ${res.status}: ${txt}`);
  }

  // Return the response so your robust handleSend can handle both ReadableStream and async iterables
  return res;
}
