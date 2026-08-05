// curl 'https://graph.facebook.com/v26.0/106540352242922/messages' \
// -H 'Content-Type: application/json' \
// -H 'Authorization: Bearer EAAJB...' \
// -d '
// {
//   "messaging_product": "whatsapp",
//   "recipient_type": "individual",
//   "to": "+16505551234",
//   "type": "text",
//   "text": {
//     "preview_url": true,
//     "body": "As requested, here is the link to our latest product: https://www.meta.com/quest/quest-3/"
//   }
// }'
import {google} from '@ai-sdk/google';
import {query} from '@/lib/rag/answer'
import {getMessages} from '@/lib/store'
import { generateText } from 'ai';
export async function POST(req:Request){
    const {phoneno} = await req.json()
     const messages = getMessages(phoneno);
     const context = await query(messages.join('\n'));
     const msg = await generateText({
        model:google('gemini-3.1-flash-lite'),
        system:`you are a helpful assistant answer based on this context ${context}`,
        messages,
     })
    const res = await fetch('https://graph.facebook.com/v26.0/1184259564780993/messages',{
        method: "POST",
        headers: {'content-type':"application/json", 'Authorization': `Bearer ${process.env.WHATSAPP_API_KEY}`,},
        body: JSON.stringify({
            messaging_product:'whatsapp',
            recipient_type:'individual',
            to: phoneno,
            type:'text',
            
            text:{body:msg.output,preview_url:false}
})


    })
    if(res.ok){
    return new Response(JSON.stringify({message:'Message sent successfully'}),{status:200})
    }
    else{
        console.error('Failed to send message:', await res.text());
        return new Response(JSON.stringify({message:'Failed to send message'}),{status:500})
    }
}