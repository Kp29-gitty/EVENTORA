const API=import.meta.env.VITE_API_URL||'http://localhost:4000/api';
export function getToken(){return localStorage.getItem('eventora_token');}
export async function request(path:string,options:RequestInit={}){const res=await fetch(`${API}${path}`,{...options,headers:{'Content-Type':'application/json',...(getToken()?{Authorization:`Bearer ${getToken()}`}:{ } ),...options.headers}});const data=res.status===204?null:await res.json();if(!res.ok)throw new Error(data?.error||'Request failed');return data;}
