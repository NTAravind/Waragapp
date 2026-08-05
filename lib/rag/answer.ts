import {embed} from "ai"
import {google} from '@ai-sdk/google';
import { supabase } from "../supabase";
export async function query(question:string):Promise<string>{
const {embedding} = await embed({value:question,model:google.embedding('gemini-embedding-001'),providerOptions:{google:{outputDimensionality:1536}}});
const {data:context, error} = await supabase.rpc('match_documents',{query_embedding:embedding,match_threshold:0.78,match_count:10});
if (error) {
throw new Error(`Error fetching context: ${error.message}`);
}
return context.map((x:any)=>x.content).join('\n');
}