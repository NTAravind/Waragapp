type messages = { role: 'user' | 'assistant'; content: string }[]
type wamessage = { from: string; messages: messages }
const wamessages: wamessage[] = [];
export function addMessage(text:string, from:string,role:'user'|'assistant'){
   const existing = wamessages.find(w => w.from === from);
   if(existing){
    existing.messages.push({role,content:text});
   }else{
    wamessages.push({from,messages:[{role,content:text}]});
   }
}
export function getMessages(from:string){
    return wamessages.find(w => w.from === from)?.messages || [];
}