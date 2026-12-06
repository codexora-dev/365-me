export const $=s=>document.querySelector(s);
export function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
export async function data(){const r=await Promise.all(['questions','types','messages','themes'].map(async n=>{const res=await fetch(`./data/${n}.json`);if(!res.ok)throw Error('data');return res.json();}));return {questions:r[0],types:r[1],messages:r[2],themes:r[3]};}
export function notice(text){const n=document.querySelector('#notice');n.textContent=text;n.hidden=false;}
export function restart(clear){const d=document.querySelector('#reset-dialog');d.showModal();d.querySelector('[data-cancel]').onclick=()=>d.close();d.querySelector('[data-confirm]').onclick=()=>{clear();location.href='./recap.html';};}
