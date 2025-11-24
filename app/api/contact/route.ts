export async function POST(req: Request) {
  const body = await req.json();

  const googleScriptUrl =
    "https://script.google.com/macros/s/AKfycbxnYfW4RAmcLVWSxZq3afODzsHMeZA20_4qLojRR54k6km6jIwNT9UHNeFuz6Sg77KPZg/exec";

  const response = await fetch(googleScriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const result = await response.text(); // Apps Script returns plain text sometimes

  return new Response(result, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
