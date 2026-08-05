import {addMessage,getMessages} from "@/lib/store";

export async function GET(request:Request) {
  const { searchParams } = new URL(request.url);

  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

  if (mode === "subscribe" && token === '5e0-d3e0f-1c8b-4e2a-9f5b-1a2b3c4d5e6f') {
    console.log("Webhook verified!");
    return new Response(challenge, { status: 200 });
  }

  return new Response("Forbidden", { status: 403 });
}


export async function POST(request:Request) {
  const body = await request.json();

  console.log(JSON.stringify(body, null, 2));  

  const entry = body.entry?.[0];
  const change = entry?.changes?.[0]?.value;

  if (change?.messages) {
    const message = change.messages[0];
    const from = message.from;            
    const text = message.text?.body;      

    console.log(`New message from ${from}: ${text}`);
    addMessage(text, from, 'user');
    const res = await fetch('http://localhost:3000/api/whatsapp/sendmessage',{
        method: "POST",
        headers: {'content-type':"application/json"},
        body: JSON.stringify({
            phoneno:from
        })
    })
  }

 
  return new Response("OK", { status: 200 });
}