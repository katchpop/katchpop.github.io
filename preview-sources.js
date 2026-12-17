// Keep the exact URL used for the listening profiles on song.preview.
// Only the playback path needs to know about another clip of the same recording.
import {previewPairs} from './preview-pairs.js?v=library-extended';

export function trackId(store){
 if(!store)return null;
 try{
  const url=new URL(store);
  if(!['itunes.apple.com','music.apple.com'].includes(url.hostname))return null;
  const id=url.searchParams.get('i')||url.pathname.match(/^\/[a-z]{2}\/song\/(?:[^/]+\/)?(\d+)\/?$/)?.[1];
  return /^\d+$/.test(id)?id:null;
 }catch{return null;}
}
export function previewSources(song,pairs=previewPairs){
 const original=song?.preview;
 if(!original)return [];
 const pair=pairs[trackId(song.store)];
 if(!pair)return [original];
 const [expected,other,seconds]=pair;
 // Never use a pair if a catalog refresh changed the underlying recording.
 if(original.slice(original.lastIndexOf('/')+1)!==expected)return [original];
 const url=new URL(other,original);
 if(url.origin!=='https://audio-ssl.itunes.apple.com'||url.href===original)return [original];
 return seconds===90?[url.href,original]:[original,url.href];
}
