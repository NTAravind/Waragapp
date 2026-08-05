import { ingestchunks } from "@/lib/rag/chunk";
export async function POST(req:Request){
    const {text} = await req.json();
    const res = await ingestchunks(text);
    return new Response(JSON.stringify(res), { status: 200 });
}