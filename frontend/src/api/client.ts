export interface AskResponse {
  sql: string;
  rows: number;
  answer: string;
}

export async function askQuestion(question: string): Promise<AskResponse> {
  const response = await fetch("http://localhost:8000/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch answer");
  }

  return response.json();
}
