import {embedMany} from "ai";
import {google} from '@ai-sdk/google';
import { supabase } from "@/lib/supabase";
function chunkString(str:String ,size:number) {
const chunks = [];
for(let i=0;i<str.length;i+=size) {
chunks.push(str.slice(i, i + size));
}
return chunks;
}

export async function ingestchunks(str:String){
    const chunks = chunkString(str, 500);
    const {embeddings} = await embedMany({
        model: google.embedding('gemini-embedding-001'),
    values: chunks,
    providerOptions: {google:{outputDimensionality: 1536}},
    });
   
    const rows = chunks.map((content,i)=>({content,embedding:embeddings[i]}));
    supabase.from('documents').insert(rows);
}
