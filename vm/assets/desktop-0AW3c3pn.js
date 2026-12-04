const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./net-D_hoh0e0.js","./net-DHv19m2G.js","./sdk-Bb88S_ht.js","./load-Ciz9f-wI.js","./net-tunnel-DtVUAEOx.js"])))=>i.map(i=>d[i]);
import{r as e}from"./config-aXR8m-Af.js";import{a as t,f as n,i as r,n as i,r as a,t as o}from"./sdk-Bb88S_ht.js";import"./net-DHv19m2G.js";var s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=3,l=4,u=8,d=9,f=11,p=12,m=4294967295,h=256,g=32,_=64<<20,v={wland_init:[1,`iiu`],wland_set_gpu_source:[2,`u`],wland_set_dpr:[3,`ii`],wland_desktop_size:[4,`ii`],wland_set_suspended:[5,`u`],wland_pointer_enter:[6,`uuii`],wland_pointer_leave:[7,`u`],wland_pointer_motion:[8,`uuiiiiiid`],wland_pointer_lock_granted:[9,`uu`],wland_pointer_lock_lost:[10,`u`],wland_pointer_button:[11,`uuuu`],wland_pointer_axis:[12,`uuuii`],wland_keyboard_enter:[13,`uu`],wland_keyboard_leave:[14,`u`],wland_key:[15,`uuuu`],wland_keyboard_locks:[16,`u`],wland_set_maximized:[19,`uuuu`],wland_set_fullscreen:[20,`uuuu`],wland_set_minimized:[21,`uuu`],wland_popup_dismiss:[22,`uu`],wland_request_resize:[23,`uuiiu`],wland_drag_motion:[24,`uuuii`],wland_drag_drop:[25,`u`],wland_drag_cancel:[26,``],wland_close:[29,`uu`],wland_set_bounds:[30,`iiii`],wland_set_visible:[31,`uuu`],wland_set_tiled:[32,`uuuiiu`],wland_set_window_position:[33,`uuii`],wland_touch_down:[34,`uuuiii`],wland_touch_motion:[35,`uuiii`],wland_touch_up:[36,`uui`],wland_touch_frame:[37,`u`],wland_touch_cancel:[38,`u`]},y=17,b=18,ee=27,x=28,te=39,ne=40;function S(e,t,n,r=15){let i=0;for(let e=0;e<t.length;e++){let r=t[e];i+=r===`d`?8:r===`b`?4+n[e].length:4}let a=new Uint8Array(7+i),o=new DataView(a.buffer);a[0]=r,o.setUint16(1,e,!0),o.setUint32(3,i,!0);let s=7;for(let e=0;e<t.length;e++){let r=t[e],i=n[e];if(r===`b`){let e=i;o.setUint32(s,e.length,!0),a.set(e,s+4),s+=4+e.length}else r===`d`?(o.setFloat64(s,Number(i),!0),s+=8):(r===`u`?o.setUint32(s,Number(i)>>>0,!0):o.setInt32(s,Number(i)|0,!0),s+=4)}return a}var re=class{dv;bytes;at;end;constructor(e,t,n){this.bytes=e,this.dv=new DataView(e.buffer,e.byteOffset,e.byteLength),this.at=t,this.end=n}need(e){if(this.at+e>this.end)throw RangeError(`short`);let t=this.at;return this.at+=e,t}u32(){return this.dv.getUint32(this.need(4),!0)}i32(){return this.dv.getInt32(this.need(4),!0)}data(){let e=this.u32(),t=this.need(e);return this.bytes.subarray(t,t+e)}};function ie(e){let{real:t,env:n,send:r,frameLen:i,log:a}=e,o=new Map,s=!1,ie=e.locks&3,ae={conn:0,mimes:[]},oe=new TextDecoder,se=new TextEncoder,C=t.wland_alloc(32),ce=C+3&-4,le=ce+12;C||a(`remote core: wland_alloc failed`);let ue=(e,n)=>new Uint8Array(t.memory.buffer,e,n),de=(e,t,...n)=>(r(S(e,t,n)),0);function fe(e,n){let r=e.length+4,i=t.wland_alloc(r);if(!i){a(`remote core: wland_alloc failed`);return}let o=i+3&-4;ue(o,e.length).set(e);try{n(o,e.length)}finally{t.wland_free(i,r)}}let pe=(e,t)=>o.get(`${e>>>0}:${t>>>0}`),me=e=>(t,n)=>pe(t,n)?.[e]??0;function he(e,t){let n=n=>e.getInt32(t+1+n*4,!0),r=n=>e.getUint32(t+1+n*4,!0),i=`${r(0)}:${r(1)}`,a={role:r(2),scale:n(3),viewW:n(4),viewH:n(5),state:r(6),root:r(7),parent:r(8),x:n(9),y:n(10),z:n(11),gx:n(12),gy:n(13),gw:n(14),gh:n(15)},c=o.get(i);c&&(c.x!==a.x||c.y!==a.y||c.z!==a.z)&&(s=!0),o.set(i,a)}function ge(e){let t=`${e}:`;for(let e of o.keys())e.startsWith(t)&&o.delete(e)}function _e(t,r){switch(t){case 1:return fe(r.data(),(e,t)=>n.js_log(e,t));case 2:{let e=r.u32(),t=r.u32();return fe(r.data(),(r,i)=>n.js_set_title(e,t,r,i))}case 3:{let e=r.u32(),t=r.u32(),i=r.u32();n.js_surface_event(e,t,i),i===m&&o.delete(`${e}:${t}`);return}case 4:{let e=r.u32(),t=r.u32(),i=r.u32(),a=r.u32();return n.js_interactive(e,t,i,a)}case 5:{let e=r.u32(),t=r.u32();return n.js_cursor_shape(e,t)}case 6:{let e=r.u32(),t=r.u32(),i=r.i32(),a=r.i32();return n.js_cursor_surface(e,t,i,a)}case 7:{let e=r.u32(),t=r.u32(),i=r.i32(),a=r.i32(),o=r.i32(),s=r.i32();return n.js_text_input(e,t,i,a,o,s)}case 8:{let e=r.u32(),t=r.u32(),i=r.u32(),a=r.u32();if(a>(r.end-r.at)/16)throw RangeError(`short`);let o=r.need(a*16);return fe(r.bytes.subarray(o,o+a*16),r=>n.js_input_region(e,t,i,r,a))}case 9:{let e=r.u32(),t=r.u32();return n.js_pointer_lock(e,t)}case 10:{let e=r.u32(),t=r.data();return ae={conn:e,mimes:t.length?oe.decode(t).split(`\0`):[]},fe(t,(t,r)=>n.js_selection(e,t,r))}case 11:{let e=r.u32(),t=r.u32();return fe(r.data(),(r,i)=>n.js_selection_data(e,t,r,i))}case 12:ie=r.u32()&3;return;case 13:return e.synced();case 14:{let e=r.u32(),t=r.u32();return fe(r.data(),(r,i)=>n.js_set_app_id(e,t,r,i))}case 15:{let e=r.u32(),t=r.u32(),i=r.i32(),a=r.i32(),o=r.i32(),s=r.i32();return n.js_size_limits(e,t,i,a,o,s)}case 16:{let e=r.u32(),t=r.u32(),i=r.u32();return n.js_decoration(e,t,i)}case 17:{let e=r.u32(),t=r.u32(),i=r.u32(),a=r.i32(),o=r.i32(),s=r.u32(),c=r.u32();return n.js_configure(e,t,i,a,o,s,c)}case 18:{let e=r.u32(),t=r.u32(),i=r.u32(),a=r.i32(),o=r.i32();return n.js_acked(e,t,i,a,o)}case 19:{let e=r.u32(),t=r.u32();return n.js_touch_bound(e,t)}case 20:return n.js_drag_action(r.u32());default:return}}function ve(e,r){let o=ue(e,r).slice(),s=new DataView(o.buffer),f=0;for(;f<r;){let m=i(s,f,r);if(m<=0||f+m>r)return a(`session: bad frame at ${f} (${r}B run): rest dropped`),0;let h=o[f];switch(h){case 16:{let e=s.getUint16(f+1,!0);try{_e(e,new re(o,f+7,f+m))}catch(t){if(!(t instanceof RangeError))throw t;a(`session: EVENT ${e} with ${m-7} bytes of arguments: too short, skipped`)}break}case 17:he(s,f);break;case c:break;case l:{let e=s.getUint32(f+1,!0);ge(e),n.js_conn_close(e);break}case u:case d:t.wland_on_frame(e+f,m);break;case p:break;default:a(`session: frame type 0x${h.toString(16)} on a session link: skipped`)}f+=m}return 0}function ye(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0,r=0,i=0,a=new Set;for(;n<e.length;){if(e.length-n<4)return!1;let o=t.getUint32(n,!0);if(o===0||o>h||e.length-n-4<o+4)return!1;let s=e.subarray(n+4,n+4+o);if(s.includes(0))return!1;n+=4+o;let c=t.getUint32(n,!0);if(n+=4,c===4294967295){if(!r)return!1}else{if(e.length-n<c||(i+=c,i>_||r===g))return!1;r++,n+=c}if(a.add(oe.decode(s)),a.size>g)return!1}return!0}let be={memory:t.memory,wland_version:()=>t.wland_version(),wland_alloc:e=>t.wland_alloc(e),wland_free:(e,n)=>t.wland_free(e,n),wland_swizzle:(...e)=>t.wland_swizzle(...e),wland_decode_buffer:(e,n)=>t.wland_decode_buffer(e,n),wland_commit_notice:(e,n)=>t.wland_commit_notice(e,n),wland_on_frame:ve,wland_tick:()=>0,wland_note_buffer_size:()=>0,wland_commit_ack:(e,t)=>{let n=new Uint8Array(9),i=new DataView(n.buffer);return n[0]=f,i.setUint32(1,e>>>0,!0),i.setUint32(5,t>>>0,!0),r(n),0},wland_keyboard_locks:e=>(ie=e&3,de(16,`u`,e)),wland_text_input_preedit:(e,t,n,r,i)=>de(y,`ubii`,e,ue(t,n).slice(),r,i),wland_text_input_commit_string:(e,t,n)=>de(b,`ub`,e,ue(t,n).slice()),wland_set_selection:(e,t)=>{let n=t?ue(e,t).slice():new Uint8Array;return t&&!ye(n)?0:(de(ee,`b`,n),1)},wland_drag_begin:(e,t,n)=>{let r=ue(e,t).slice(),i=t?oe.decode(r).split(`\0`):[];return!i.length||new Set(i).size>g||i.some(e=>!e||se.encode(e).length>h)||!(n&3)?0:(de(te,`bu`,r,n),1)},wland_drag_data:(e,t)=>{let n=t?ue(e,t).slice():new Uint8Array;return t&&!ye(n)?0:(de(ne,`b`,n),1)},wland_read_selection:(e,t,n,r)=>{let i=ue(e,t).slice();return ae.conn===0||!ae.mimes.includes(oe.decode(i))?0:(de(x,`buu`,i,n,r),1)},wland_surface_role:me(`role`),wland_surface_scale:me(`scale`),wland_surface_view_w:me(`viewW`),wland_surface_view_h:me(`viewH`),wland_toplevel_state:me(`state`),wland_surface_root:me(`root`),wland_surface_parent:me(`parent`),wland_surface_z:me(`z`),wland_surface_abs_x:me(`x`),wland_surface_abs_y:me(`y`),wland_surface_place:(e,n)=>{let r=pe(e,n);return new Int32Array(t.memory.buffer,ce,3).set(r?[r.x,r.y,r.z]:[0,0,0]),ce},wland_window_geometry:(e,n)=>{let r=pe(e,n);return new Int32Array(t.memory.buffer,le,4).set(r?[r.gx,r.gy,r.gw,r.gh]:[0,0,0,0]),le},wland_take_positions_dirty:()=>{let e=s;return s=!1,+!!e},wland_keyboard_locks_state:()=>ie,wland_selection_bridged:()=>1,wland_external_buffers:()=>0};for(let[e,[t,n]]of Object.entries(v))e!==`wland_keyboard_locks`&&(be[e]=(...e)=>de(t,n,...e.slice(0,n.length)));let xe=new Set,Se=be.wland_pointer_enter,Ce=be.wland_pointer_leave;return be.wland_pointer_enter=(e,...t)=>(xe.add(e>>>0),Se(e,...t)),be.wland_pointer_leave=(e,...t)=>{let r=Ce(e,...t);return xe.delete(e>>>0)&&n.js_cursor_shape(e,0),r},be}var ae=268435456,oe=e=>e instanceof Error&&e.message?e.message:String(e),se={onOpen(){},onMessage(){},onClose(){},onError(){}},C=e=>{try{e&&e.close&&e.close()}catch{}},ce=e=>!!e&&typeof e[Symbol.asyncIterator]==`function`;function le(e){let t=se,n=null,r=!1;function i(e,r){e.closed||(e.closed=!0,n===e&&(n=null),r!==void 0&&t.onError(String(r)),e.reader.cancel().catch(()=>{}),e.writer.abort().catch(()=>{}),C(e.s),t.onClose({takenOver:!1}))}async function a(e){let r;try{r={s:e,reader:e.readable.getReader(),writer:e.writable.getWriter(),closed:!1,buffered:0}}catch(e){t.onError(oe(e)),t.onClose({takenOver:!1});return}n=r,t.onOpen();let a=new Uint8Array(4),o=0,s=null,c=0;function l(e){let n=e.length,l=0;for(;l<n&&!r.closed;){if(s===null){let u;if(o===0&&n-l>=4)u=(e[l]|e[l+1]<<8|e[l+2]<<16|e[l+3]<<24)>>>0,l+=4;else{let t=Math.min(4-o,n-l);if(a.set(e.subarray(l,l+t),o),o+=t,l+=t,o<4)break;o=0,u=(a[0]|a[1]<<8|a[2]<<16|a[3]<<24)>>>0}if(u<1||u>ae)return i(r,`stream link: bad record length ${u}`);if(n-l>=u){let n=new Uint8Array(e.subarray(l,l+u));l+=u,t.onMessage(n.buffer);continue}s=new Uint8Array(u),c=0}let u=Math.min(s.length-c,n-l);if(s.set(e.subarray(l,l+u),c),c+=u,l+=u,c===s.length){let e=s;s=null,t.onMessage(e.buffer)}}}try{for(;;){let{value:e,done:t}=await r.reader.read();if(r.closed)return;if(t)return i(r);e&&e.length&&l(e)}}catch(e){i(r,oe(e))}}return{start(n){if(r)return;t=n;let i=e=>{t.onError(oe(e)),t.onClose({takenOver:!1})};ce(e)?(async()=>{for await(let t of e){if(r){C(t);break}await a(t)}})().catch(i):Promise.resolve(e).then(e=>r?C(e):a(e),i)},close(){if(!r&&(r=!0,t=se,n&&i(n),ce(e)&&typeof e.close==`function`))try{e.close()}catch{}},send(e){let t=n;if(!t)return;let r=e.length,a=new Uint8Array(4+r);new DataView(a.buffer).setUint32(0,r,!0),a.set(e,4),t.buffered+=r,t.writer.write(a).then(()=>{t.buffered-=r},e=>i(t,oe(e)))},get bufferedAmount(){return n?n.buffered:0}}}var ue=`relay does not support clipboard bridging (no FEATURE selection_cache: wlandr 0.1.0?)`;function de(e,t,n){if(!e)return!0;for(let r=0;r+3<e.length;r+=4)if(t>=e[r]&&n>=e[r+1]&&t<e[r]+e[r+2]&&n<e[r+1]+e[r+3])return!0;return!1}function fe(e,t){let n=new Map;for(let t of e)n.set(t.surface,t);let r=new Map;for(let i of e){if(i.surface===t)continue;let e=i.parent&&i.parent!==i.surface&&n.has(i.parent)?i.parent:t,a=r.get(e);a||r.set(e,a=[]),a.push(i)}let i=[],a=new Set,o=e=>e.role!==4&&(e.z??0)<0,s=(e,t)=>{let n=+(e.role===4);return n-+(t.role===4)||(n?0:(e.z??0)-(t.z??0))||e.seq-t.seq},c=e=>{if(a.has(e.surface))return;a.add(e.surface);let t=(r.get(e.surface)||[]).slice().sort(s);for(let e of t)o(e)&&c(e);i.push(e);for(let e of t)o(e)||c(e)},l=n.get(t);if(l)c(l);else for(let e of(r.get(t)||[]).slice().sort(s))c(e);for(let t of[...e].sort((e,t)=>e.seq-t.seq))a.has(t.surface)||c(t);return i}var pe=`.default.context-menu.help.pointer.progress.wait.cell.crosshair.text.vertical-text.alias.copy.move.no-drop.not-allowed.grab.grabbing.e-resize.n-resize.ne-resize.nw-resize.s-resize.se-resize.sw-resize.w-resize.ew-resize.ns-resize.nesw-resize.nwse-resize.col-resize.row-resize.all-scroll.zoom-in.zoom-out`.split(`.`),me=4294967295,he=262144,ge=2,_e=3,ve=4,ye=7,be=8,xe=10,Se=12,Ce=4,we=21,Te=14,Ee=new Uint8Array,De=0,Oe=e=>Math.round(e*256),ke=e=>typeof e==`object`&&!!e&&typeof e.then==`function`;async function Ae(e){let{link:t,onEvent:n}=e;if(!t)throw Error(`createEngine: options.link is required`);if(typeof n!=`function`)throw Error(`createEngine: options.onEvent is required`);let r=e.buffers||null,i=e.gpu||null,a=(i&&typeof i.resolve==`function`?1:0)|(i&&typeof i.resolveExternal==`function`?2:0),o=!1,s=!1,c=new Set,l=new Map,u=!!e.rgba,d=new TextDecoder,f=new TextEncoder,p={bytesIn:0,bytesOut:0,commits:0,motions:0,sentMotions:0,backpressured:0},m={scale:1,scale120:120,width:0,height:0,suspended:!1},h=+(e.decorations===`server`),g=[0,0,0,0],_=-1,v=!1,y=!1,b=new Set,ee=new Set,x={conn:0,mimes:[]},te=null,ne=0,S=new Map,re=1,ae=null,oe=!1,se=null,C,ce,le=null,de=!1,fe=!1,Ae=[],je=0,Ne=!1,Le=e=>{try{n(e)}catch(e){queueMicrotask(()=>{throw e})}},w=e=>{y||(je>0||Ne?Ae.push(e):Le(e))},Re=e=>w({type:`log`,line:e});function ze(){if(!Ne){Ne=!0;for(let e=0;e<Ae.length;e++)Le(Ae[e]);Ae.length=0,Ne=!1}}function T(e,...t){je++;try{e(...t)}finally{je--}je===0&&(ze(),wt.length&&kt())}let Be=(e,t)=>d.decode(new Uint8Array(C.memory.buffer,e,t)),Ve=new Map,He=0,Ue=!1,We=new Set;function Ge(e){for(let t of We)if(t.token===e){t.close=!0;return}try{r.close(e)}catch(e){w({type:`error`,detail:`buffer source close: ${e}`})}}function Ke(e,t,n){e.ok=!1,w({type:`error`,detail:`buffer handle ${t} (conn ${e.conn}): ${n}`})}function qe(e){for(let[t,n]of Ve)e(n)&&(Ve.delete(t),n.ok&&Ge(n.token))}function Je(e,t,n,i,a,o,s){let c=Ve.get(t);c&&c.ok&&Ge(c.token);let l={conn:e,size:s,token:void 0,ok:!1};if(Ve.set(t,l),n!==1&&n!==2)return Ke(l,t,`unusable (kind ${i}, or bad handle bytes)`);if(!r)return Ke(l,t,`kind ${n===1?`kwshm`:`procfd`} from the relay, but this engine has no buffer source`);let u=n===1?{kind:`kwshm`,id:i,size:s}:{kind:`procfd`,pid:i,fd:a,offset:o,size:s},d;try{d=r.open(u,e)}catch(e){return Ke(l,t,`open failed: ${e}`)}if(!ke(d)){l.token=d,l.ok=!0;return}let f=He;Ue=!0,d.then(e=>{f===He?(l.token=e,l.ok=!0,Ot()):Ge(e)},e=>{f===He&&(Ke(l,t,`open failed: ${e}`),Ot())})}let Ye={env:{js_send:(e,t)=>Xe(new Uint8Array(C.memory.buffer,e,t).slice()),js_log:(e,t)=>Re(Be(e,t)),js_set_title:(e,t,n,r)=>w({type:`title`,conn:e>>>0,surface:t,title:Be(n,r)}),js_set_app_id:(e,t,n,r)=>w({type:`app-id`,conn:e>>>0,surface:t,appId:Be(n,r)}),js_size_limits:(e,t,n,r,i,a)=>w({type:`size-limits`,conn:e>>>0,surface:t,minW:n,minH:r,maxW:i,maxH:a}),js_decoration:(e,t,n)=>w({type:`decoration`,conn:e>>>0,surface:t,decorated:n!==0}),js_configure:(e,t,n,r,i,a,o)=>w({type:`configure`,conn:e>>>0,surface:t,serial:n>>>0,width:r,height:i,maximized:!!(a&1),fullscreen:!!(a&2),activated:!!(a&4),suspended:!!(a&8),tiled:a>>>4&15,cause:o>>>0}),js_acked:(e,t,n,r,i)=>w({type:`acked`,conn:e>>>0,surface:t,serial:n>>>0,width:r,height:i}),js_conn_close:e=>{e>>>=0,b.delete(e),ee.delete(e);for(let t of c)t.startsWith(`${e}:`)&&c.delete(t);for(let t of l.keys())t.startsWith(`${e}:`)&&l.delete(t);E&&E.conn===e&&(E=null),qe(t=>t.conn===e),w({type:`disconnect`,conn:e})},js_surface_event:(e,t,n)=>{if(e>>>=0,n>>>0===me)c.delete(`${e}:${t}`),l.delete(`${e}:${t}`),w({type:`destroy`,conn:e,surface:t});else{n!==2&&n!==4&&l.delete(`${e}:${t}`);let r=C.wland_surface_root(e,t);w({type:`surface`,conn:e,surface:t,role:n,root:r,parent:C.wland_surface_parent(e,t)>>>0,z:C.wland_surface_z(e,t)})}},js_cursor_shape:(e,t)=>w({type:`cursor`,conn:e>>>0,cursor:pe[t]??`default`,surface:0,hotspotX:0,hotspotY:0}),js_cursor_surface:(e,t,n,r)=>w({type:`cursor`,conn:e>>>0,cursor:t?`default`:`none`,surface:t>>>0,hotspotX:n,hotspotY:r}),js_text_input:(e,t,n,r,i,a)=>w({type:`text-input`,conn:e>>>0,active:t!==0,x:n,y:r,width:i,height:a}),js_pointer_lock:(e,t)=>w({type:`pointer-lock`,conn:e>>>0,surface:t>>>0}),js_touch_bound:(e,t)=>{e>>>=0,t?ee.add(e):ee.delete(e),w({type:`touch-bound`,conn:e,bound:t!==0})},js_input_region:(e,t,n,r,i)=>w({type:`input-region`,conn:e>>>0,surface:t,region:n?null:new Int32Array(C.memory.buffer,r,i*4).slice()}),js_drag_action:e=>{ne=e>>>0,w({type:`drag-action`,action:ne})},js_interactive:(e,t,n,r)=>{switch(e>>>=0,n){case 0:w({type:`move`,conn:e,surface:t});break;case 1:w({type:`resize`,conn:e,surface:t,edges:r});break;case 2:w({type:`maximize`,conn:e,surface:t,maximized:!0});break;case 3:w({type:`maximize`,conn:e,surface:t,maximized:!1});break;case 4:w({type:`drag-start`,conn:e,surface:t,icon:r});break;case 5:w({type:`drag-end`});break;case 6:w({type:`fullscreen`,conn:e,surface:t,fullscreen:!0});break;case 7:w({type:`fullscreen`,conn:e,surface:t,fullscreen:!1});break;case 8:w({type:`minimize`,conn:e,surface:t,minimized:!0});break;case 9:w({type:`minimize`,conn:e,surface:t,minimized:!1})}},js_selection:(e,t,n)=>{e>>>=0;let r=n?Be(t,n).split(`\0`):[];e===0&&r.length||(te=null),x={conn:e,mimes:r},w({type:`selection`,conn:e,mimes:[...r]})},js_selection_data:(e,t,n,r)=>{let i=S.get(e>>>0);i&&(S.delete(e>>>0),clearTimeout(i.timer),i.resolve(t===0?new Uint8Array(C.memory.buffer,n,r).slice():null))},js_handle_open:(e,t,n,r,i,a,o)=>Je(e>>>0,t>>>0,n,r>>>0,i>>>0,a,o),js_handle_close:(e,t)=>{let n=Ve.get(t>>>0);n&&n.conn===e>>>0&&(Ve.delete(t>>>0),n.ok&&Ge(n.token))}}};function Xe(e){v&&(p.bytesOut+=e.length,t.send(e))}C=ce=await Me(e.wasm??new URL(new URL(`wland-DzhhliP8.wasm`,import.meta.url).href,``+import.meta.url),Ye);let Ze=C.wland_version();function Qe(e){le={id:e},C=ie({real:ce,env:Ye.env,send:Xe,frameLen:Ie,log:Re,synced:()=>w({type:`synced`}),locks:ce.wland_keyboard_locks_state()}),ae=!0,se=!1,T(C.wland_init,m.scale,m.scale120,h),T(C.wland_set_gpu_source,a&1),m.width>0&&m.height>0&&T(C.wland_desktop_size,m.width,m.height),g.some(e=>e>0)&&T(C.wland_set_bounds,g[0],g[1],g[2],g[3]),m.suspended&&T(C.wland_set_suspended,1),_>=0&&T(C.wland_keyboard_locks,_)}let $e=0,et=0;function tt(e,t,n){let r=n-t;return r>et&&($e&&C.wland_free($e,et),et=Math.max(r,et*2,65536),$e=C.wland_alloc(et),!$e)?(et=0,Re(`wland_alloc failed`),0):(new Uint8Array(C.memory.buffer,$e,r).set(e.subarray(t,n)),$e)}function nt(e,t,n,r,i,a,o,s,u){C.wland_note_buffer_size(e,t,n,r);let d=C.wland_surface_view_w(e,t),f=C.wland_surface_view_h(e,t);if(!(d>0&&f>0)){let i=C.wland_surface_scale(e,t)||1;d=n/i,f=r/i}p.commits++,i===`gpu`&&(!u||u.image==null)?c.add(`${e}:${t}`):c.delete(`${e}:${t}`);let m=C.wland_surface_root(e,t),h=C.wland_toplevel_state(e,m),g=new Int32Array(C.memory.buffer,C.wland_window_geometry(e,m),4),_=C.wland_surface_role(e,t),v=C.wland_surface_abs_x(e,t),y=C.wland_surface_abs_y(e,t),b=C.wland_surface_z(e,t);_===2||_===4?l.set(`${e}:${t}`,{conn:e,surface:t,x:v,y,z:b}):l.delete(`${e}:${t}`),w({type:`commit`,conn:e,surface:t,role:_,root:m,parent:C.wland_surface_parent(e,t)>>>0,z:b,geometry:{x:g[0],y:g[1],width:g[2],height:g[3]},x:v,y,maximized:!!(h&1),fullscreen:!!(h&2),minimized:!!(h&4),width:n,height:r,logicalWidth:d,logicalHeight:f,format:i,stride:a,damage:o,pixels:s,...u})}function rt(){if(!C.wland_take_positions_dirty())return;let e=null;for(let t of l.values()){let n=C.wland_surface_place(t.conn,t.surface);e&&e.buffer===C.memory.buffer||(e=new Int32Array(C.memory.buffer,n,3));let r=e[0],i=e[1],a=e[2];(r!==t.x||i!==t.y||a!==t.z)&&(t.x=r,t.y=i,t.z=a,w({type:`position`,conn:t.conn,surface:t.surface,x:r,y:i,z:a}))}}function it(e,t){let n=e.getUint32(t+1,!0),r=e.getUint32(t+5,!0),i=e.getUint32(t+9,!0),a=e.getUint32(t+13,!0),o=e.getUint32(t+17,!0),s=new Int32Array(o*4);for(let n=0;n<o*4;n++)s[n]=e.getInt32(t+we+n*4,!0);let c=0;for(let e=0;e<o;e++)c+=s[e*4+2]*s[e*4+3]*4;let l=t+we+o*16;l+c>e.byteLength||s.some((e,t)=>t%4>=2&&e<=0)?Re(`bad BUFFER frame c${n}s${r}: ${o} rects, ${c} bytes`):nt(n,r,i,a,`rgba`,0,s,new Uint8Array(e.buffer,e.byteOffset+l,c))}function at(e,t,n){let r=tt(e,t,t+n);if(!r)return;let i=C.wland_decode_buffer(r,n);i?it(new DataView(C.memory.buffer),i):Re(`BUFFER_LZ decode failed`)}let ot=new Uint8Array,st=!1,ct=0,lt=0,ut=(e,t)=>T(C.wland_commit_ack,e,t);function dt(e,t,n){let i=tt(e,t,t+n),a=i?C.wland_commit_notice(i,n):0;if(!a){Re(`bad COMMIT frame (${n} bytes): not acked`);return}let o=new Uint32Array(C.memory.buffer,a,Te),s=o[0],l=o[1],u=o[2],d=o[3],f=o[4];if(d!==1&&d!==2&&d!==3)return vt(s,l,u);let p;if(p=c.has(`${s}:${l}`)?d===2?Int32Array.of(0,0,o[6],o[7]):Int32Array.of(0,0,o[7],o[8]):new Int32Array(C.memory.buffer,a+56,f*4).slice(),d===2)return bt(s,l,u,{gpu:{kind:`virtgpu`,resource:o[5],width:o[6],height:o[7],format:o[8],flags:o[9],offset:o[10],stride:o[11],modifier:BigInt(o[13])<<32n|BigInt(o[12])}},p);if(d===3)return bt(s,l,u,{external:{id:BigInt(o[6])<<32n|BigInt(o[5]),width:o[7],height:o[8],format:o[9],flags:o[10]}},p);let m=o[5],h=o[6],g=o[7],_=o[8],v=o[9],y=o[10],b=Ve.get(m);if(!b||b.conn!==s||!b.ok)return Re(`COMMIT c${s} serial ${u}: handle ${m} ${b&&b.conn===s?`broken`:`not open`}, not presented`),vt(s,l,u);if(h+v*_>b.size)return Re(`COMMIT c${s} serial ${u}: buffer past the end of handle ${m}, not presented`),vt(s,l,u);let ee=(_-1)*v+g*4,x={conn:s,surface:l,serial:u,width:g,height:_,stride:v,format:y,damage:p,size:ee},te=r;te.view&&pt(x,b.token,h)||ft(x)&&(te.readv?mt(x,b.token,h):ht(x,b.token,h,Pe(p,v,st),0))}function ft(e){if(ot.length>=e.size)return!0;try{return ot=new Uint8Array(Math.max(e.size,Math.ceil(ot.length*1.5))),!0}catch{return Re(`COMMIT c${e.conn} serial ${e.serial}: no memory for ${e.size} bytes, not presented`),vt(e.conn,e.surface,e.serial),!1}}function pt(e,t,n){let i;try{i=r.view(t,n,e.size)}catch(t){return _t(e,t),!0}if(i==null)return!1;let a=ArrayBuffer.isView(i)?[i]:i,o=0;for(let e of a)o+=e.length;if(o!==e.size)return _t(e,`view: ${o} bytes for a ${e.size}-byte buffer`),!0;if(a.length===1)return yt(e,a[0]),!0;if(!ft(e))return!0;let s=Pe(e.damage,e.stride,!1),c=0,l=0;for(let e=0;e<s.length;e+=2){let t=s[e],n=s[e+1];for(;t<n;){for(;t>=l+a[c].length;)l+=a[c++].length;let e=Math.min(n,l+a[c].length)-t;ot.set(a[c].subarray(t-l,t-l+e),t),t+=e}}return yt(e,ot),!0}function mt(e,t,n){let i=Pe(e.damage,e.stride,!1),a=[];for(let e=0;e<i.length;e+=2)a.push({offset:n+i[e],dst:ot.subarray(i[e],i[e+1])});let o;try{o=r.readv(t,a)}catch(t){return _t(e,t)}if(!ke(o))return yt(e,ot);gt(e,t,o,()=>(yt(e,ot),!0))}function ht(e,t,n,i,a){for(;a<i.length;a+=2){let o=i[a],s=i[a+1],c;try{c=r.read(t,n+o,ot.subarray(o,s))}catch(t){return _t(e,t),!0}if(ke(c)){st=!0;let r=a+2;return gt(e,t,c,()=>ht(e,t,n,i,r)),!1}}return yt(e,ot),!0}function gt(e,t,n,r){let i=He;Ue=!0;let a={token:t,close:!1};We.add(a);let o=()=>(We.delete(a),a.close&&Ge(t),a.close);n.then(()=>{let t=o();if(i===He){if(t)_t(e,`handle closed`);else if(!r())return;Ot()}},t=>{o(),i===He&&(_t(e,t),Ot())})}function _t(e,t){Re(`COMMIT c${e.conn} serial ${e.serial}: read failed (${t}), not presented`),vt(e.conn,e.surface,e.serial)}function vt(e,t,n){c.add(`${e}:${t}`),ut(e,n)}function yt(e,t){let{conn:n,surface:r,serial:i,width:a,height:o,damage:s}=e;if(!u)nt(n,r,a,o,e.format===De?`bgra`:`bgrx`,e.stride,s,t.subarray(0,e.size));else{let i=Ct(e,t);i?nt(n,r,a,o,`rgba`,0,s,i):c.add(`${n}:${r}`)}ut(n,i)}function bt(e,t,n,r,c){let l=r.external;if(l?!(a&2):!(a&1))return(l?!s:!o)&&(l?s=!0:o=!0,w({type:`error`,detail:l?`external buffers (COMMIT kind external) from the relay, but this engine's gpu source has no resolveExternal: their surfaces show nothing`:`GPU buffers (COMMIT kind virtgpu) from the relay, but this engine has no gpu source with resolve: their surfaces show nothing`})),xt(e,t,n,r,c,null);let u=l?`resolveExternal of id 0x${l.id.toString(16)}`:`gpu resolve of resource ${r.gpu.resource}`,d={conn:e,surface:t,damage:c},f;try{f=l?i.resolveExternal(l,d):i.resolve(r.gpu,d)}catch(t){Re(`COMMIT c${e} serial ${n}: ${u} failed (${t})`),f=null}if(!ke(f))return xt(e,t,n,r,c,f??null);let p=He;Ue=!0,f.then(i=>{p===He?(xt(e,t,n,r,c,i??null),Ot()):i!=null&&St(i)},i=>{p===He&&(Re(`COMMIT c${e} serial ${n}: ${u} failed (${i})`),xt(e,t,n,r,c,null),Ot())})}function xt(e,t,n,r,i,a){let{width:o,height:s}=r.external??r.gpu;nt(e,t,o,s,`gpu`,0,i,Ee,{...r,image:a}),a!==null&&St(a),ut(e,n)}function St(e){if(i&&i.release)try{i.release(e)}catch(e){w({type:`error`,detail:`gpu source release: ${e}`})}}function Ct(e,t){let{damage:n,stride:r}=e,i=0;for(let e=0;e<n.length;e+=4)i+=n[e+2]*n[e+3]*4;if(i>lt&&(ct&&C.wland_free(ct,lt),lt=Math.max(i,Math.ceil(lt*1.5)),ct=C.wland_alloc(lt),!ct))return lt=0,Re(`wland_alloc failed (swizzle)`),null;let a=new Uint8Array(C.memory.buffer),o=e.format===De?0:1,s=ct;for(let e=0;e<n.length;e+=4){let i=n[e],c=n[e+1],l=n[e+2],u=n[e+3],d=l*4,f=c*r+i*4;if(d===r)a.set(t.subarray(f,f+d*u),s);else for(let e=0;e<u;e++)a.set(t.subarray(f+e*r,f+e*r+d),s+e*d);C.wland_swizzle(s,d,s,l,u,o),s+=d*u}return new Uint8Array(C.memory.buffer,ct,i)}let wt=[],Tt=0,Et=!1;function Dt(e){p.bytesIn+=e.byteLength,wt.push(e),kt()}function Ot(){Ue=!1,kt()}function kt(){if(!(Et||Ue||je>0||Ne)){Et=!0;try{for(;wt.length&&!Ue;)At(wt[0])&&(wt.shift(),Tt=0)}finally{Et=!1}}}function At(e){let t=new Uint8Array(e),n=new DataView(e),r=e.byteLength,i=He,a=Tt,o=-1,s=e=>{let n=tt(t,o,e),r=e-o;n&&T(()=>{C.wland_on_frame(n,r),(ae===null||se===null)&&Lt()}),o=-1};for(;a<r;){let e=Ie(n,a,r);if(e<=0||a+e>r){o>=0&&s(a),Re(`bad frame at ${a} (${r}B message): rest dropped`);break}let c=t[a];if(c!==Se&&(de=!0),c===ge||c===ye||c===xe){if(o>=0&&s(a),i!==He)return!1;c===ge?it(n,a):c===ye?at(t,a,e):dt(t,a,e),a+=e}else if(c===Se&&n.getUint32(a+1,!0)===Ce&&C===ce){if(o>=0&&s(a),i!==He)return!1;de?Re(`FEATURE session after the link's first frames: ignored (still passthrough)`):(e<17&&Re(`FEATURE session with ${e-9} bytes (wants a u64 id): id 0`),Qe(Fe(n,a,e))),a+=e}else(c===16||c===17||c===15)&&C===ce?(o>=0&&s(a),fe||(fe=!0,Re(`frame type 0x${c.toString(16)} on a passthrough link: skipped`)),a+=e):(o<0&&(o=a),c===_e&&b.add(n.getUint32(a+1,!0)),a+=e,c===be&&s(a));if(i!==He)return!1;if(Ue)return Tt=a,a>=r}return o>=0&&s(a),i===He&&(l.size&&rt(),!0)}let E=null;function jt(e){if(!E)return;if(!e&&t.bufferedAmount>he){p.backpressured++;return}let n=E;E=null,p.sentMotions++,T(C.wland_pointer_motion,n.conn,n.time,Oe(n.x),Oe(n.y),Oe(n.dx),Oe(n.dy),Oe(n.dxu),Oe(n.dyu),n.utime)}let D=(e,t=!1)=>(...n)=>{v&&(t&&jt(!0),T(e,...n))},Mt=0,Nt=e=>{if(!v)return 0;let t=Mt=Mt>=2147483647?1:Mt+1;return T(e,t),t};function Pt(e,t){Ft(f.encode(e),t)}function Ft(e,t,n=!1){n&&jt(!0);let r=Math.max(1,e.length),i=C.wland_alloc(r);if(i){new Uint8Array(C.memory.buffer,i,e.length).set(e);try{t(i,e.length)}finally{C.wland_free(i,r)}}}function It(e){let t=new Map;for(let[n,r]of Object.entries(e)){if(typeof r!=`string`&&!(r instanceof Uint8Array))return null;let e=t.get(r);e?e.push(n):t.set(r,[n])}let n=[],r=new Map,i=e=>{let t=new Uint8Array(4);return new DataView(t.buffer).setUint32(0,e,!0),t};for(let[e,a]of t){let t=typeof e==`string`?f.encode(e):e;a.forEach((e,a)=>{let o=f.encode(e);n.push(i(o.length),o),a===0?n.push(i(t.length),t):n.push(i(4294967295)),r.set(e,t.slice())})}let a=0;for(let e of n)a+=e.length;let o=new Uint8Array(a),s=0;for(let e of n)o.set(e,s),s+=e.length;return{bytes:o,own:r}}let O={onOpen(){y||(v&&zt(),v=!0,C=ce,le=null,de=!1,fe=!1,x={conn:0,mimes:[]},te=null,ne=0,ae=null,oe=!1,se=null,o=s=!1,c.clear(),l.clear(),ee.clear(),T(C.wland_set_gpu_source,a),T(C.wland_init,m.scale,m.scale120,h),m.width>0&&m.height>0&&T(C.wland_desktop_size,m.width,m.height),g.some(e=>e>0)&&T(C.wland_set_bounds,g[0],g[1],g[2],g[3]),m.suspended&&T(C.wland_set_suspended,1),_>=0&&T(C.wland_keyboard_locks,_),w({type:`open`}))},onMessage(e){y||Dt(e)},onError(e){y||w({type:`error`,detail:e})},onClose(e){if(!y){v&&zt(),Bt(),le=null;for(let e of[...b]){let t=new Uint8Array(5);t[0]=ve,new DataView(t.buffer).setUint32(1,e,!0);let n=tt(t,0,5);n&&T(C.wland_on_frame,n,5)}b.clear(),ee.clear(),qe(()=>!0),C=ce,(x.conn||x.mimes.length)&&(x={conn:0,mimes:[]},w({type:`selection`,conn:0,mimes:[]})),w({type:`close`,takenOver:!!(e&&e.takenOver)})}}};function Lt(){if(ae===null){let e=C.wland_selection_bridged()>>>0;e!==2&&(ae=e===1)}if(se===null){let e=C.wland_external_buffers()>>>0;e!==2&&(se=e===1)}}let Rt=()=>v?ae:null;function zt(){_=C.wland_keyboard_locks_state()&3}function Bt(){v=!1,E=null;for(let e of S.values())clearTimeout(e.timer),e.resolve(null);S.clear(),te=null,ne=0,He++,Ue=!1,wt.length=0,Tt=0,We.size&&(ot=new Uint8Array)}return{version:Ze,stats:p,start(){y||t.start(O)},dispose(){y||(y=!0,Bt(),b.clear(),qe(()=>!0),Ae.length=0,typeof t.close==`function`&&t.close())},setScale(e,t){m.scale=Math.max(1,Math.min(4,Math.round(e))),m.scale120=Math.max(1,Math.round(t)),v&&T(C.wland_set_dpr,m.scale,m.scale120)},setOutput(e,t){m.width=Math.round(e),m.height=Math.round(t),v&&T(C.wland_desktop_size,m.width,m.height)},setSuspended(e){m.suspended=!!e,v&&T(C.wland_set_suspended,+!!m.suspended)},setBounds(e,t,n=0,r=0){let i=(e,t)=>{let n=Math.round(e)||0,r=Math.round(t)||0;return n>0&&r>0?[n,r]:[0,0]},a=[...i(e,t),...i(n,r)];a.every((e,t)=>e===g[t])||(g.splice(0,4,...a),v&&T(C.wland_set_bounds,g[0],g[1],g[2],g[3]))},tick(e,t){if(!v||(jt(!1),Ue))return;let n=t!==void 0,r=n?performance.now()-e:0,i=r>0&&r<1e3?Math.round(r*1e3):0,a=n&&t>0&&t<1e3?Math.round(t*1e6):0;T(C.wland_tick,e>>>0,i,a,+!!n)},pointerMotion(e,t,n,r,i){if(!v)return;p.motions++,E&&E.conn!==e&&jt(!0);let a=i&&i.dx||0,o=i&&i.dy||0,s=i?i.dxUnaccel??a:0,c=i?i.dyUnaccel??o:0,l=i&&Number.isFinite(i.time)?i.time:t*1e3;E||={conn:e,time:0,x:0,y:0,dx:0,dy:0,dxu:0,dyu:0,utime:0},E.time=t>>>0,E.x=n,E.y=r,E.dx+=a,E.dy+=o,E.dxu+=s,E.dyu+=c,E.utime=Math.max(0,Math.round(l))},pointerEnter:D((e,t,n,r)=>C.wland_pointer_enter(e,t,Oe(n),Oe(r)),!0),pointerLeave:D(e=>C.wland_pointer_leave(e),!0),pointerButton:D((e,t,n,r)=>C.wland_pointer_button(e,t>>>0,n,+!!r),!0),pointerAxis:D((e,t,n,r,i)=>C.wland_pointer_axis(e,t>>>0,n,Oe(r),i),!0),touchDown:D((e,t,n,r,i,a)=>C.wland_touch_down(e,t>>>0,n,r|0,Oe(i),Oe(a)),!0),touchMotion:D((e,t,n,r,i)=>C.wland_touch_motion(e,t>>>0,n|0,Oe(r),Oe(i)),!0),touchUp:D((e,t,n)=>C.wland_touch_up(e,t>>>0,n|0),!0),touchFrame:D(e=>C.wland_touch_frame(e),!0),touchCancel:D(e=>C.wland_touch_cancel(e),!0),touchBound:e=>v&&ee.has(e>>>0),pointerLockGranted:D((e,t)=>C.wland_pointer_lock_granted(e,t),!0),pointerLockLost:D(e=>C.wland_pointer_lock_lost(e),!0),keyboardEnter:D((e,t)=>C.wland_keyboard_enter(e,t)),keyboardLeave:D(e=>C.wland_keyboard_leave(e)),key:D((e,t,n,r)=>C.wland_key(e,t>>>0,n,+!!r)),keyboardLocks(e,t){_=!!e|(t?2:0),v&&T(C.wland_keyboard_locks,_)},textInputPreedit:D((e,t)=>Pt(t,(t,n)=>C.wland_text_input_preedit(e,t,n,n,n))),textInputCommit:D((e,t)=>Pt(t,(t,n)=>C.wland_text_input_commit_string(e,t,n))),popupDismiss:D((e,t)=>C.wland_popup_dismiss(e,t),!0),requestResize:(e,t,n,r)=>Nt(i=>C.wland_request_resize(e,t,Math.round(n),Math.round(r),i)),setMaximized:(e,t,n)=>Nt(r=>C.wland_set_maximized(e,t,+!!n,r)),setFullscreen:(e,t,n)=>Nt(r=>C.wland_set_fullscreen(e,t,+!!n,r)),setTiled:(e,t,n,r=0,i=0)=>Nt(a=>C.wland_set_tiled(e,t,n&15,Math.round(r)||0,Math.round(i)||0,a)),setMinimized:D((e,t,n)=>C.wland_set_minimized(e,t,+!!n),!0),setVisible:D((e,t,n)=>C.wland_set_visible(e,t,+!!n)),setWindowPosition:D((e,t,n,r)=>C.wland_set_window_position(e,t,Math.round(n)||0,Math.round(r)||0)),close:D((e,t)=>C.wland_close(e,t)),dragMotion:D((e,t,n,r,i)=>C.wland_drag_motion(e,t,n>>>0,Oe(r),Oe(i)),!0),dragDrop:D(e=>C.wland_drag_drop(+!!e),!0),dragCancel:D(()=>C.wland_drag_cancel(),!0),selection:()=>({conn:x.conn,mimes:[...x.mimes]}),selectionBridged:()=>Rt(),externalBuffers:()=>v?se:null,session:()=>v&&le?{id:le.id}:null,setSelection(e){if(!v)return!1;let t=Rt();if(t!==!0)return t===!1&&!oe&&(oe=!0,Re(`setSelection: ${ue}; not set`)),!1;if(e==null)return x.conn!==0||!te||T(C.wland_set_selection,0,0),!0;let n=It(e);if(!n||!n.bytes.length)return!1;let r=te;te=n.own;let i=0;return Ft(n.bytes,(e,t)=>T(()=>{i=C.wland_set_selection(e,t)})),i!==1&&(te=r),i===1},dragBegin(e,t=1){if(!v)return!1;let n=Rt();if(n!==!0)return n===!1&&!oe&&(oe=!0,Re(`dragBegin: ${ue}; not begun`)),!1;if(!e.length||e.some(e=>!e||e.includes(`\0`)))return!1;let r=0;return Ft(f.encode(e.join(`\0`)),(e,n)=>T(()=>{r=C.wland_drag_begin(e,n,t&3)}),!0),r===1},dragData(e){if(!v)return!1;let t=e==null?{bytes:Ee}:It(e);if(!t)return!1;let n=0;return Ft(t.bytes,(e,t)=>T(()=>{n=C.wland_drag_data(e,t)}),!0),n===1},dragAction:()=>v?ne:0,readSelection(e,t){if(!v)return Promise.resolve(null);if(Rt()===!1)return Promise.reject(Error(ue));if(x.conn===0){let t=te?.get(e);return Promise.resolve(t?t.slice():null)}let n=Math.max(0,Math.min(4294967295,Math.floor(t?.maxBytes??16777216))),r=t?.timeout??5e3,i=re++>>>0||(re=2,1);return new Promise(t=>{let a=0;if(Pt(e,(e,t)=>T(()=>{a=C.wland_read_selection(e,t,i,n)})),!a)return t(null);let o=setTimeout(()=>{S.delete(i)&&t(null)},r);S.set(i,{resolve:t,timer:o})})}}}function je(){return globalThis.process?.getBuiltinModule?.(`node:fs/promises`)}async function Me(e,t){let n;return n=e instanceof WebAssembly.Module?(await WebAssembly.instantiate(e,t)).exports:e instanceof ArrayBuffer||ArrayBuffer.isView(e)?(await WebAssembly.instantiate(e,t)).instance.exports:String(e).startsWith(`file:`)&&je()?(await WebAssembly.instantiate(await je().readFile(new URL(e)),t)).instance.exports:(await WebAssembly.instantiateStreaming(fetch(e),t)).instance.exports,n}var Ne=4096;function Pe(e,t,n){let r=e.length/4,i=[];for(let e=0;e<r;e++)i.push(e);let a=n=>e[n*4+1]*t+e[n*4]*4,o=n=>(e[n*4+1]+e[n*4+3]-1)*t+(e[n*4]+e[n*4+2])*4;r>1&&i.sort((e,t)=>a(e)-a(t));let s=[a(i[0]),o(i[0])];for(let e=1;e<r;e++){let t=a(i[e]),r=o(i[e]);n||t<=s[s.length-1]+Ne?s[s.length-1]=Math.max(s[s.length-1],r):s.push(t,r)}return s}function Fe(e,t,n){return n>=17?e.getBigUint64(t+9,!0).toString(16).padStart(16,`0`):`0`.repeat(16)}function Ie(e,t,n){let r=n-t,i=t=>t+4<=n?e.getUint32(t,!0):-1;switch(e.getUint8(t)){case 1:return r<9?-1:9+i(t+5);case 3:case 4:return 5;case ge:{if(r<we)return-1;let n=i(t+17);if(r<we+n*16)return-1;let a=we+n*16;for(let r=0;r<n;r++){let n=t+we+r*16;a+=e.getInt32(n+8,!0)*e.getInt32(n+12,!0)*4}return a}case 5:{let e=i(t+9);if(e<0)return-1;let n=i(t+13+e);return n<0?-1:13+e+4+n}case 6:return 13;case ye:{let e=i(t+17);if(e<0)return-1;let n=i(t+we+e*16+4);return n<0?-1:we+e*16+8+n}case be:return r<17?-1:17+i(t+13);case 9:case 11:return 9;case 12:return r<9?-1:9+i(t+5);case 18:return 9;case 15:case 16:return r<7?-1:7+i(t+3);case 17:return 65;case xe:return r<25?-1:25+i(t+21)+i(t+13)*16;default:return-1}}var Le=new URL(`wland-DzhhliP8.wasm`,import.meta.url).href,w=e=>new Promise(t=>setTimeout(t,e));function Re(e=t){let n=`kwdisk:${e}`;return navigator.locks?.request?new Promise(e=>{navigator.locks.request(n,{ifAvailable:!0},t=>{if(!t)e({held:!1,how:`Web Locks`});else return new Promise(t=>e({held:!0,how:`Web Locks`,release:t}))}).catch(t=>e(ze(n,t)))}):ze(n)}async function ze(e,t){if(typeof BroadcastChannel!=`function`)return{held:!0,how:`none (no Web Locks or BroadcastChannel)`,why:t};let n=new BroadcastChannel(e),r=!1,i=!1;return n.onmessage=e=>{e.data?.type===`held`?i=!0:e.data?.type===`probe`&&r&&n.postMessage({type:`held`})},n.postMessage({type:`probe`}),await w(300),i?(n.close(),{held:!1,how:`BroadcastChannel`}):(r=!0,{held:!0,how:`BroadcastChannel`})}var T={opens:0,reads:0,inPlace:0,views:0,bytes:0,readMs:0,readMaxMs:0,commits:0,gpuCommits:0,gpuImages:0,gpuWaits:0,gpuMs:0,gpuMaxMs:0,gpuDrawMs:0,extCommits:0,extImages:0,extMs:0,extMaxMs:0,extDrawMs:0},Be=(e,t,n)=>{let r=performance.now()-e;T[t]+=r,r>T[n]&&(T[n]=r)},Ve=875713112,He=875709016;function Ue(e){if(e.kind!==`kwshm`)throw Error(`a ${e.kind} buffer handle: the relay must run with --buffers kwshm`)}function We(e){let t=e.shm,n=async e=>{Ue(e);let n=await t.openId(e.id);if(n.size!==e.size)throw n.close(),Error(`kwshm export ${e.id}: ${n.size} bytes, the relay says ${e.size}`);return T.opens++,n},r=e=>{e.close()},i=(e,t,n)=>{T.reads++,n&&T.inPlace++,T.bytes+=t,Be(e,`readMs`,`readMaxMs`)},a=e=>e.code===`EAGAIN`,o=(e,t,n)=>{if(!e.inPlace)return null;let r=performance.now();try{let a=e.views(t,n);return T.views++,i(r,n,!0),a}catch(e){if(a(e))return null;throw e}},s=(e,t)=>{let n=performance.now(),r=0;for(let e of t)r+=e.dst.length;if(e.inPlace)try{for(let n of t)e.readSync(n.offset,n.dst.length,n.dst);i(n,r,!0);return}catch(e){if(!a(e))throw e}return Promise.all(t.map(async t=>{t.dst.set(await e.read(t.offset,t.dst.length))})).then(()=>i(n,r,!1))};return{open:n,close:r,view:o,readv:s,read:(e,t,n)=>s(e,[{offset:t,dst:n}])}}function Ge(e,t,n){if(!e&&!t)return;let r=!1,i=new WeakMap,a=(e,t)=>(t&&(T.gpuImages++,i.set(t,[e,`gpuDrawMs`])),Be(e,`gpuMs`,`gpuMaxMs`),t),o=t&&(e=>{T.extCommits++;let n=performance.now(),r=t.externalImage(e);return r&&(T.extImages++,i.set(r,[n,`extDrawMs`])),Be(n,`extMs`,`extMaxMs`),r});return{...o?{resolveExternal:o}:{},release(e){let t=i.get(e);t&&(T[t[1]]+=performance.now()-t[0]),e.close()},...e?{resolve:t=>s(e,t)}:{}};function s(e,t){if(T.gpuCommits++,t.offset!==0)return r||n(`[host] wayland: a GPU buffer at offset ${t.offset} of resource ${t.resource}: not supported, not shown`),r=!0,null;let i=performance.now(),o=e.image(t.resource,{width:t.width,height:t.height,opaque:t.format===Ve||t.format===He,flipY:!!(t.flags&1)});return o instanceof Promise?(T.gpuWaits++,o.then(e=>a(i,e))):a(i,o)}}var Ke=window.KW,qe=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var x=ee.prototype=new b;x.constructor=ee,_(x,y.prototype),x.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function ie(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ae(e,t){return ie(e.type,t,e.props)}function oe(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function se(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var C=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?se(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(C,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(oe(o)&&(o=ae(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(C,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function he(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!oe(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return ie(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return ie(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=oe,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),Je=s(((e,t)=>{t.exports=qe()}));function Ye(e){let t=e,n=new Set;return{get:()=>t,set(e){t={...t,...typeof e==`function`?e(t):e};for(let e of n)e()},subscribe(e){return n.add(e),()=>{n.delete(e)}}}}function Xe(e){let t=Ye({groups:[],apps:[]}),n=new Map,r=e=>t.get().apps.find(t=>t.id===e),i=e=>t.get().groups.find(t=>t.id===e),a=e=>t.set({groups:e,apps:e.flatMap(e=>e.apps)}),o=e=>{let t=typeof e==`string`?r(e):e;if(!t)throw Error(`no app "${String(e)}"`);return t};function s(e){let n=Array.isArray(e)?e:[e],r=new Set(t.get().groups.map(e=>e.id)),i=new Set(t.get().apps.map(e=>e.id));for(let e of n){if(r.has(e.id))throw Error(`a group with id "${e.id}" is already registered`);r.add(e.id);for(let t of e.apps){if(i.has(t.id))throw Error(`an app with id "${t.id}" is already registered`);i.add(t.id)}}return a([...t.get().groups,...n]),()=>a(t.get().groups.filter(e=>!n.includes(e)))}function c(t){let n=o(t),r=n.unavailable?.(e.context(n))??null;if(r!==null)return r;for(let[t,r]of Object.entries(n.needs??{})){if(!r)continue;let n=e.missing?.(t,typeof r==`number`?r:void 0)??null;if(n!==null)return n}return null}async function l(t){let r=o(t),i=c(r);if(i!==null)return e.onUnavailable?.(r,i),!1;let a=e.context(r);if(r.launch)return await r.launch(a),!0;let s=n.get(r.kind??``);if(!s)throw Error(`no runner for app "${r.id}" (kind ${r.kind??`none`}): it has no launch() either`);return await s(a),!0}return{state$:t,add:s,get:r,group:i,unavailable:c,launch:l,list:()=>t.get().apps,groups:()=>t.get().groups,setRunner(e,t){if(n.has(e))throw Error(`a runner for kind "${e}" is already set`);return n.set(e,t),()=>{n.get(e)===t&&n.delete(e)}}}}function Ze(e={}){let t=Ye({commands:[]}),n=()=>t.get().commands,r=e=>n().find(t=>t.id===e);function i(e){let i=Array.isArray(e)?e:[e],a=new Set;for(let e of i){if(r(e.id)||a.has(e.id))throw Error(`a command with id "${e.id}" is already registered`);a.add(e.id)}return t.set({commands:[...n(),...i]}),()=>t.set({commands:n().filter(e=>!i.includes(e))})}function a(t){let n=r(t);if(!n)return!1;let i=n.unavailable?.()??null;if(i!==null)return e.onUnavailable?.(n,i),!1;let a=e.onError;try{let e=n.run();a&&e&&typeof e.then==`function`&&e.catch(e=>a(n,e))}catch(e){if(!a)throw e;a(n,e)}return!0}function o(){let e=[],t=new Set;for(let r of n())(r.keys??[]).forEach((n,i)=>{t.has(n)||(t.add(n),r.hidden||e.push({key:n,command:r,alias:i>0}))});return e}function s(e,i){let a=r(e);if(!a)throw Error(`no command "${e}"`);let o=Object.defineProperties({},Object.getOwnPropertyDescriptors(a));i.keys&&(o.keys=i.keys),i.combos&&(o.combos=i.combos),t.set({commands:n().map(e=>e===a?o:e)})}return{state$:t,register:i,get:r,list:n,run:a,bindings:o,bind:s,keyFor:e=>r(e)?.keys?.[0],byKey:e=>n().find(t=>t.keys?.includes(e)),byCombo:e=>n().find(t=>t.combos?.some(t=>it(t,e)))}}var Qe={ArrowLeft:`←`,ArrowRight:`→`,ArrowUp:`↑`,ArrowDown:`↓`},$e=[`Control`,`Shift`,`Alt`,`Meta`],et=e=>e===`Slash`?`/`:Qe[e]??e.replace(/^(Key|Digit)/,``);function tt(){if(typeof navigator>`u`)return!1;let e=navigator;return/mac|iphone|ipad|ipod|ios/i.test(e.userAgentData?.platform||e.platform||e.userAgent||``)}var nt=new Map;function rt(e){let t=nt.get(e);if(t)return t;let n=e.split(`+`),r=e.endsWith(`++`)?`+`:n.pop();e.endsWith(`++`)&&n.splice(-2);let i=new Set(n.map(e=>e.toLowerCase()));for(let t of i)if(![`ctrl`,`shift`,`alt`,`meta`].includes(t))throw Error(`unknown modifier "${t}" in combo "${e}"`);if(!r)throw Error(`no key in combo "${e}"`);return t={ctrl:i.has(`ctrl`),shift:i.has(`shift`),alt:i.has(`alt`),meta:i.has(`meta`),key:r},nt.set(e,t),t}function it(e,t){let n=rt(e);return t.ctrlKey!==n.ctrl||t.shiftKey!==n.shift||t.altKey!==n.alt||t.metaKey!==n.meta?!1:n.key.length>1?t.code===n.key:/^[a-z]$/i.test(n.key)?/^[a-z]$/i.test(t.key)?t.key.toLowerCase()===n.key.toLowerCase():t.code===`Key${n.key.toUpperCase()}`:/^[0-9]$/.test(n.key)?t.code===`Digit${n.key}`:t.key===n.key}function at(e,t=tt()){let n=rt(e),r=n.key.length>1?et(n.key):n.key.toUpperCase();return`${n.ctrl?`Ctrl-`:``}${n.alt?`Alt-`:``}${n.shift?`Shift-`:``}${n.meta?t?`⌘`:`Meta-`:``}${r}`}function ot(e,t={}){let n=t.apple??tt(),r=Ye({armed:!1}),i=e=>{r.get().armed!==e&&r.set({armed:e})},a=t.prefix,o=e=>a!==void 0&&it(a,e);function s(t){i(!1);let n=e.byKey(t);return n?(e.run(n.id),!0):!1}function c(n){if(t.ignore?.(n))return`passed`;if(r.get().armed){if($e.includes(n.key))return`passed`;if(o(n))return t.prefixAgain===`disarm`?(n.repeat||i(!1),`consumed`):(i(!1),`passed`);if(i(!1),!t.passWhileArmed?.(n))return!s(Qe[n.key]??n.key)&&n.key!==`Escape`&&t.onUnbound?.(n.key),`consumed`}let a=e.byCombo(n);return a?(n.repeat||e.run(a.id),`consumed`):o(n)&&(t.canArm?.(n)??!0)?(n.repeat||i(!0),`consumed`):null}function l(e={}){let t=e.target??globalThis,n=t=>{let n=t,r=c(n);r===`consumed`?(n.preventDefault(),n.stopImmediatePropagation()):r===null&&e.fallback?.(n)};return t.addEventListener(`keydown`,n,!0),()=>t.removeEventListener(`keydown`,n,!0)}let u=e=>at(e,n);return{prefix:a===void 0?null:u(a),armed$:r,arm:i,handleKey:c,runKey:s,install:l,label:u,directKeys:e=>(e.combos??[]).map(u)}}var st=`group:`,ct=e=>e.group===void 0?e.app:`${st}${e.group}`;function lt(e){let{storage:t,resolve:n}=e,r=e.key??`pins`,i=e.addedKey??`pins-added`,a=e.defaults??[],o=e.later??[];function s(e){if(e===null)return[...a];try{let t=JSON.parse(e);if(Array.isArray(t))return[...new Set(t.filter(e=>typeof e==`string`&&e.length>0))]}catch{}return[...a]}let c=e=>({ids:e,pins:e.flatMap(e=>n(e)??[])});function l(){let e=t.get(r),n=s(e),a=[];try{let e=JSON.parse(t.get(i)??`[]`);Array.isArray(e)&&(a=e.filter(e=>typeof e==`string`))}catch{}let c=o.filter(e=>!a.includes(e));if(!c.length||(t.set(i,JSON.stringify([...a,...c])),e===null))return n;let l=[...n,...c.filter(e=>!n.includes(e))];return l.length!==n.length&&t.set(r,JSON.stringify(l)),l}let u=Ye(c(l())),d=e=>{u.set(c(e)),t.set(r,JSON.stringify(e))},f=t.subscribe?.(e=>{(e===r||e===null)&&u.set(c(s(t.get(r))))})??(()=>{}),p=()=>u.get().pins.map(e=>e.key),m=e=>p().indexOf(ct(e)),h=e=>[...e,...u.get().ids.filter(t=>!e.includes(t)&&!n(t))];return{state$:u,index:m,list:()=>u.get().pins,has:e=>m(e)>=0,pin(e,t){let r=ct(e);if(!n(r)||m(e)>=0)return;let i=p();i.splice(t===void 0?i.length:Math.max(0,Math.min(t,i.length)),0,r),d(h(i))},unpin(e){let{ids:t}=u.get(),n=ct(e);t.includes(n)&&d(t.filter(e=>e!==n))},move(e,t){let n=p(),r=ct(e),i=n.indexOf(r);if(i<0)return;let a=Math.max(0,Math.min(t,n.length-1));a!==i&&(n.splice(i,1),n.splice(a,0,r),d(h(n)))},refresh:()=>u.set(c(u.get().ids)),dispose:f}}function ut(e={}){let t=new Map(Object.entries(e));return{get:e=>t.get(e)??null,set:(e,n)=>{t.set(e,n)}}}function dt(e={}){let t=e.prefix??``,n=()=>{try{return e.storage??globalThis.localStorage??null}catch{return null}};return{get(e){try{return n()?.getItem(t+e)??null}catch{return null}},set(e,r){try{n()?.setItem(t+e,r)}catch{}},subscribe(e){if(typeof addEventListener!=`function`)return()=>{};let n=n=>{let r=n.key;r===null?e(null):r.startsWith(t)&&e(r.slice(t.length))};return addEventListener(`storage`,n),()=>removeEventListener(`storage`,n)}}}var ft=e=>e===`left`||e===`tl`||e===`bl`,pt=e=>e===`bl`||e===`br`;function mt(e,t,n=8){let r=Math.floor((t.w-3*n)/2),i=t.w-3*n-r,a=Math.floor((t.h-3*n)/2),o=t.h-3*n-a,s=ft(e)?n:2*n+r,c=ft(e)?r:i;return e===`left`||e===`right`?{x:s,y:n,w:c,h:t.h-2*n}:pt(e)?{x:s,y:2*n+a,w:c,h:o}:{x:s,y:n,w:c,h:a}}function ht(e,t,n,r){let i=ft(e)?t.x:t.x+t.w-n.w,a=pt(e)?t.y+t.h-n.h:t.y;return{x:Math.max(0,Math.min(i,r.w-n.w)),y:Math.max(0,Math.min(a,r.h-n.h)),w:n.w,h:n.h}}function gt(e,t,n){if(t.w<=0||t.h<=0)return null;let r=e.x<10,i=e.x>=t.w-10;return r||i?e.y<56?r?`tl`:`tr`:e.y>=t.h-56?r?`bl`:`br`:r?`left`:`right`:e.y<n+10?e.x<56?`tl`:e.x>=t.w-56?`tr`:`max`:e.y>=t.h-10?e.x<56?`bl`:e.x>=t.w-56?`br`:null:null}function _t(e,t){switch(t){case`left`:return e===`tr`?`tl`:e===`br`?`bl`:e===`right`?null:e===`tl`||e===`bl`?e:`left`;case`right`:return e===`tl`?`tr`:e===`bl`?`br`:e===`left`?null:e===`tr`||e===`br`?e:`right`;case`up`:return e===`left`?`tl`:e===`right`?`tr`:e===`bl`?`left`:e===`br`?`right`:e===`tl`||e===`tr`?e:`max`;case`down`:return e===`max`?null:e===`left`?`bl`:e===`right`?`br`:e===`tl`?`left`:e===`tr`?`right`:e}}var vt=72,yt=34,bt=30,xt={n:`ns-resize`,s:`ns-resize`,e:`ew-resize`,w:`ew-resize`,ne:`nesw-resize`,sw:`nesw-resize`,nw:`nwse-resize`,se:`nwse-resize`},St={snap:null,tileSize:void 0},Ct=(e,t,n)=>Math.min(Math.max(e,t),Math.max(t,n));function wt(e={}){let t=e.keep??vt,n=e.titleHeight??yt,r=e.snapGap??8,i=Ye({windows:[],order:[],focused:null,area:{w:0,h:0},compact:!1}),a=Ye({preview:null}),o=Ye({drag:null}),s=()=>({x:0,y:0}),c=(e,t)=>t?e.windows.find(e=>e.id===t):void 0;function l(e){for(let t=e.order.length-1;t>=0;t--){let n=c(e,e.order[t]);if(n&&!n.minimized)return n.id}return null}function u(e,t=i.get()){return e.minimized?!1:!t.compact||l(t)===e.id}let d=(e=i.get())=>!e.compact&&e.windows.some(e=>e.maximized&&!e.minimized);function f(e,t=i.get().area){if(!e.snap)return{x:e.x,y:e.y,w:e.w,h:e.h};let n=mt(e.snap,t,r),a=e.tileSize,o=a&&a.tw===n.w&&a.th===n.h?{w:a.w,h:a.h}:{w:Math.max(n.w,Math.min(e.minW??240,t.w)),h:Math.max(n.h,Math.min(e.minH??140,t.h))};return ht(e.snap,n,o,t)}function p(e,t=i.get()){return e.maximized||t.compact?{x:0,y:0,w:t.area.w,h:t.area.h}:e.snap?f(e,t.area):{x:e.x,y:e.y,w:e.w,h:e.h}}function m(e,t,n){if(!n.w||!n.h)return e;let r=Ct(e.w,Math.min(t.minW??240,n.w),n.w),i=Ct(e.h,Math.min(t.minH??140,n.h),n.h);return{w:r,h:i,x:Ct(e.x,0,n.w-r),y:Ct(e.y,0,n.h-i)}}let h=new Set;function g(e,t){let{area:n}=t,r=Math.min(e.w,n.w),i=Math.min(e.h,n.h),a,o,s=[...t.order].reverse().map(e=>c(t,e)).find(t=>t&&t.id!==e.id&&t.placed&&!t.minimized&&!t.maximized&&!t.snap);if(h.has(e.id))a=e.x,o=e.y;else if(!s)a=(n.w-r)/2,o=(n.h-i)/2;else if(a=s.x+bt,o=s.y+bt,a+r>n.w||o+i>n.h){let e=t.windows.length%6;a=24+e*bt,o=16+e*bt}return h.delete(e.id),{...e,...m({x:Math.round(a),y:Math.round(o),w:r,h:i},e,n),placed:!0}}function _(e){let t=e;if(t.area.w>0&&t.area.h>0&&!t.compact&&t.windows.some(e=>!e.placed)){let e=t;for(let n of t.windows)n.placed||(e={...e,windows:e.windows.map(t=>t.id===n.id?g(t,e):t)});t=e}let n=c(t,t.focused);(!n||n.minimized||t.compact&&l(t)!==n.id)&&(t={...t,focused:l(t)}),i.set(t)}function v(e,{focus:t=!0}={}){let n=i.get();if(c(n,e.id)){let{x:n,y:r,w:i,h:a,maximized:o,appId:s,...c}=e;return oe(e.id,c),t&&ee(e.id),e.id}e.x!==void 0&&e.y!==void 0&&h.add(e.id);let r={...e,appId:e.appId??e.meta.id,title:e.title??e.meta.title,frame:e.frame??`normal`,x:e.x??0,y:e.y??0,w:e.w??760,h:e.h??480,minimized:!1,maximized:!!e.maximized,snap:null,placed:!1};return _({...n,windows:[...n.windows,r],order:t?[...n.order,r.id]:[r.id,...n.order],focused:t?r.id:n.focused}),r.id}function y(e){let t=c(i.get(),e);return!t||t.closable===!1||t.onClose?.()===!1?!1:(b(e),!0)}function b(e){let t=i.get();c(t,e)&&_({...t,windows:t.windows.filter(t=>t.id!==e),order:t.order.filter(t=>t!==e),focused:t.focused===e?null:t.focused})}function ee(e){let t=i.get(),n=c(t,e);n&&(t.focused!==e||n.minimized||t.order[t.order.length-1]!==e)&&_({...t,focused:e,order:[...t.order.filter(t=>t!==e),e],windows:n.minimized?t.windows.map(t=>t.id===e?{...t,minimized:!1}:t):t.windows})}function x(e,t){let n=i.get();c(n,e)&&_({...n,windows:n.windows.map(r=>r.id===e?{...r,...t(r,n)}:r)})}let te=(e,t)=>(e.maximized||e.snap)&&e.placed?m(e,e,t.area):{},ne=e=>x(e,()=>({minimized:!0})),S=(e,t)=>x(e,(e,n)=>t??!e.maximized?e.resizable===!1?{}:{maximized:!0,...St}:{maximized:!1,...St,...te(e,n)}),re=e=>{x(e,(e,t)=>({maximized:!1,minimized:!1,...St,...te(e,t)})),ee(e)};function ie(e,r,i){x(e,(e,a)=>{let{area:o}=a;return o.w?{x:Math.round(Ct(r,t-e.w,o.w-t)),y:Math.round(Ct(i,0,o.h-n))}:{x:r,y:i}})}function ae(e,t){x(e,(e,n)=>{let r=e.snap?{...e,...f(e,n.area)}:e,i={x:t.x??r.x,y:t.y??r.y,w:t.w??r.w,h:t.h??r.h};return i.w=Math.max(i.w,r.minW??240),i.h=Math.max(i.h,r.minH??140),n.area.w&&(i.w=Math.min(i.w,n.area.w),i.h=Math.min(i.h,n.area.h)),{x:Math.round(i.x),y:Math.round(i.y),w:Math.round(i.w),h:Math.round(i.h),placed:!0,...St}})}function oe(e,t){x(e,()=>t)}function se(e=!1){let{order:t,focused:n}=i.get();if(!t.length)return null;let r=[...t].reverse(),a=n?r.indexOf(n):-1,o=r[((e?a-1:a+1)%r.length+r.length)%r.length];return ee(o),o}function C(){let e=i.get(),t=e.order.filter(t=>{let n=c(e,t);return!!n&&!n.minimized});for(let e of t)ne(e);return t}let ce=!0;function le(e,t){let r=i.get();if(e=Math.floor(e),t=Math.floor(t),r.area.w===e&&r.area.h===t)return;let a=e<r.area.w||t<r.area.h,o={w:e,h:t},s=!d(r),c=s&&!ce&&e===r.area.w;ce=s;let l=e=>c?{y:Ct(e.y,0,t-n),h:Math.min(e.h,t)}:m(e,e,o);_({...r,area:o,windows:a&&!r.compact?r.windows.map(e=>e.placed&&!e.maximized?{...e,...l(e)}:e):r.windows})}function ue(e){let t=i.get();if(t.compact===e)return;let n=e?t.windows:t.windows.map(e=>{if(!e.placed||e.maximized)return e;let n=m(e,e,t.area);return n.x===e.x&&n.y===e.y&&n.w===e.w&&n.h===e.h?e:{...e,...n}});_({...t,compact:e,windows:n})}function de(e){s=typeof e==`function`?e:e?()=>e:()=>({x:0,y:0})}let fe=null,pe=new Map;i.subscribe(()=>{let e=i.get();for(let t of e.windows){let n=u(t,e);pe.get(t.id)!==n&&(pe.set(t.id,n),t.onVisible?.(n))}for(let t of[...pe.keys()])c(e,t)||pe.delete(t);if(e.focused!==fe){let t=c(e,fe);fe=e.focused,t?.onBlur?.(),c(e,e.focused)?.onFocus?.()}});let me=new Map;function he(e,t,n){let r=`${Math.round(t)}x${Math.round(n)}`;me.get(e)!==r&&(me.set(e,r),c(i.get(),e)?.onResize?.({w:Math.round(t),h:Math.round(n)}))}function ge(e,t){let n=i.get(),r=c(n,e);!r||n.compact||!r.placed||!n.area.w||t&&r.resizable===!1||(t===`max`?S(e,!0):t?x(e,()=>({maximized:!1,snap:t,tileSize:void 0})):S(e,!1))}function _e(e){let t=i.get(),n=c(t,t.focused);if(!n||n.minimized)return;let r=n.maximized?`max`:n.snap,a=_t(r,e);a!==r&&ge(n.id,a)}function ve(e,t){let n=i.get(),a=c(n,e);if(!a?.snap)return;let o=mt(a.snap,n.area,r),s=a.tileSize;s&&s.tw===o.w&&s.th===o.h&&s.w===t.w&&s.h===t.h||x(e,()=>({tileSize:{tw:o.w,th:o.h,w:t.w,h:t.h}}))}let ye=e.zIndex??(e=>i.get().order.indexOf(e)+1);function be(e,t,n,r,i){let a=!1,s=!1,c=()=>{s=!0,o.get().drag===e&&o.set({drag:null})};return{info:e,move(r){if(s)return;let i=r.x-t.x,c=r.y-t.y;!a&&Math.hypot(i,c)<3||(a||o.set({drag:e}),a=!0,n(i,c))},end(){return s||(c(),r(a)),a},cancel(){s||(c(),i())}}}function xe(e,t){let o=i.get(),l=c(o,e);if(!l||o.compact)return null;let u=s(),d=p(l,o),f={x:d.x+u.x,y:d.y+u.y},m=l.maximized||!!l.snap,h=(e,t)=>{if(l.resizable===!1)return null;let n=s();return gt({x:e-n.x,y:t-n.y},i.get().area,-n.y)},g=h(t.x,t.y),v=g===null,y=null,b=t=>{if(t===y)return;y=t;let{area:n}=i.get();a.set({preview:t?{id:e,zone:t,rect:t===`max`?{x:0,y:0,w:n.w,h:n.h}:mt(t,n,r),z:ye(e)}:null})};return be({id:e,kind:`move`,cursor:`grabbing`},t,(r,a)=>{let o=i.get(),l=c(o,e);if(!l)return;if(m){m=!1;let r=s(),i=d.w?(t.x-u.x-d.x)/d.w:.5;f={x:t.x-i*l.w,y:Math.max(r.y,t.y-n/2)},_({...o,windows:o.windows.map(t=>t.id===e?{...t,maximized:!1,...St,x:f.x-r.x,y:f.y-r.y}:t)})}let p=s();ie(e,f.x+r-p.x,f.y+a-p.y);let y=h(t.x+r,t.y+a);v||(y===g?y=null:v=!0),b(y)},t=>{let n=y;b(null),t&&n&&!i.get().compact&&x(e,()=>({x:l.x,y:l.y,maximized:n===`max`,snap:n===`max`?null:n,tileSize:void 0}))},()=>{b(null),x(e,()=>({x:l.x,y:l.y,maximized:l.maximized,snap:l.snap,tileSize:l.tileSize}))})}function Se(e,t,n){let r=i.get(),a=c(r,e);if(!a||r.compact||a.maximized||a.resizable===!1)return null;let o=p(a,r),s=a.minW??240,l=a.minH??140;return be({id:e,kind:`resize`,cursor:xt[t],edge:t},n,(n,r)=>{let{area:a}=i.get(),{x:c,y:u,w:d,h:f}=o;if(t.includes(`e`)&&(d=Ct(o.w+n,s,(a.w||1/0)-o.x)),t.includes(`s`)&&(f=Ct(o.h+r,l,(a.h||1/0)-o.y)),t.includes(`w`)){let e=Ct(o.x+n,0,o.x+o.w-s);d=o.w+o.x-e,c=e}if(t.includes(`n`)){let e=Ct(o.y+r,0,o.y+o.h-l);f=o.h+o.y-e,u=e}ae(e,{x:c,y:u,w:d,h:f})},()=>{},()=>{x(e,()=>({x:a.x,y:a.y,w:a.w,h:a.h,snap:a.snap,tileSize:a.tileSize}))})}return{state$:i,snapPreview$:a,drag$:o,open:v,close:y,remove:b,focus:ee,focusNext:se,minimizeAll:C,minimize:ne,maximize:S,restore:re,move:ie,resize:ae,update:oe,snap:ge,snapKey:_e,fitTile:ve,beginMove:xe,beginResize:Se,setArea:le,setOrigin:de,setCompact:ue,reportSize:he,get:e=>c(i.get(),e),list:()=>i.get().windows,focused:()=>i.get().focused,isVisible:(e,t=i.get())=>{let n=typeof e==`string`?c(t,e):e;return!!n&&u(n,t)},showsMaximized:d,drawnGeom:p,snapGeom:f}}function Tt(e,t){switch(e){case`display`:return t.display!==void 0;case`sound`:return t.sound!==void 0;case`gl`:return t.gl!==void 0;case`vk`:return t.vk!==void 0;case`camera`:return t.camera!==void 0;case`serial`:return t.serial!==void 0;case`bluetooth`:return t.bluetooth!==void 0;case`usb`:return t.usb!==void 0;case`wayland`:return t.vsock!==void 0&&t.shm!==void 0;case`net`:return!0;default:return}}function Et(e={}){let t=e.storage??ut(),n=Ye({vm:null,running:!1,exit:null}),r=wt(e.wm),i=Ze({onUnavailable:(t,n)=>e.onUnavailable?.(n,{command:t}),onError:e.onError}),a=ot(i,e.shortcuts);function o(t){let{vm:r,running:i}=n.get();return!r||!i?!1:e.features?.(t,r)??Tt(t,r)??!1}let s=null,c=Xe({context:e=>({app:e,desktop:s}),missing:(t,r)=>{let{vm:i,running:a}=n.get(),s=e.missing?.(t,r,a?i:null);if(s!==void 0)return s;if(!i||!a)return`The machine is not running`;if(t===`cpus`&&r!==void 0){let e=i.stats?.().cpus??1;return e>=r?null:`This machine has ${e} CPU${e===1?``:`s`}; the app needs ${r}`}return o(t)?null:`This machine has no ${t}`},onUnavailable:(t,n)=>e.onUnavailable?.(n,{app:t})}),l=e=>{if(e.startsWith(`group:`)){let t=c.group(e.slice(6));return t&&!t.inline&&t.apps.some(e=>!e.hidden)?{key:e,group:t}:void 0}let t=c.get(e);return t&&!t.hidden?{key:e,app:t}:void 0};e.apps?.length&&c.add(e.apps);let u=lt({storage:t,resolve:l,...e.pins}),d=c.state$.subscribe(()=>u.refresh());if(e.windowCommands!==!1){let t=typeof e.windowCommands==`object`?e.windowCommands:{},n=(e,n,i)=>({id:e,group:`window`,label:n,brief:`snap`,...t[e],run:()=>r.snapKey(i)});i.register([n(`snap-left`,`Snap the window to the left half (from a right quarter, the left one)`,`left`),n(`snap-right`,`Snap the window to the right half (from a left quarter, the right one)`,`right`),n(`snap-up`,`Maximize the window (a half: its top quarter; a bottom quarter: its half)`,`up`),n(`snap-down`,`Restore the window's own size (a half: its bottom quarter; a top quarter: its half)`,`down`)])}function f(e){n.set({vm:e,running:!!e,exit:null}),e?.exited.then(t=>{n.get().vm===e&&n.set({running:!1,exit:t})},()=>{n.get().vm===e&&n.set({running:!1})})}return e.vm&&f(e.vm),s={wm:r,commands:i,shortcuts:a,apps:c,pins:u,machine$:n,setMachine:f,has:o,windowsOf(e){let t=typeof e==`string`?e:e.id,{windows:n,order:i}=r.state$.get();return i.flatMap(e=>n.find(n=>n.id===e&&n.appId===t)??[])},get vm(){return n.get().vm},dispose(){d(),u.dispose(),f(null)}},s}function Dt(e,t){e.setArea(t.clientWidth,t.clientHeight),e.setOrigin(()=>{let e=t.getBoundingClientRect();return{x:e.left,y:e.top}});let n=typeof ResizeObserver==`function`?new ResizeObserver(()=>e.setArea(t.clientWidth,t.clientHeight)):null;return n?.observe(t),()=>{n?.disconnect(),e.setOrigin(null)}}function Ot(e,t,n={}){let r=t.target;try{r?.setPointerCapture(t.pointerId)}catch{}let i={x:t.clientX,y:t.clientY},a=0,o=!1,s=typeof requestAnimationFrame==`function`?requestAnimationFrame:e=>setTimeout(e,16),c=typeof cancelAnimationFrame==`function`?cancelAnimationFrame:e=>clearTimeout(e),l=n=>{n.pointerId===t.pointerId&&(i={x:n.clientX,y:n.clientY},a||=s(()=>{a=0,e.move(i)}))},u=s=>{if(o)return;o=!0,removeEventListener(`pointermove`,l,!0),removeEventListener(`pointerup`,d,!0),removeEventListener(`pointercancel`,d,!0),removeEventListener(`keydown`,f,!0);try{r?.releasePointerCapture(t.pointerId)}catch{}if(a&&(c(a),a=0,s||e.move(i)),s){e.cancel(),n.done?.(!0);return}let u=e.end();n.done?.(u)},d=e=>{e.pointerId===t.pointerId&&u(!1)},f=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopImmediatePropagation(),u(!0))};return addEventListener(`pointermove`,l,!0),addEventListener(`pointerup`,d,!0),addEventListener(`pointercancel`,d,!0),n.escape&&addEventListener(`keydown`,f,!0),()=>u(!0)}function kt(e,t,n,r){if(n.button!==void 0&&n.button!==0||!n.target)return null;let i=e.beginMove(t,{x:n.clientX,y:n.clientY});return i?Ot(i,n,{escape:!0,done:r}):null}function At(e,t,n,r,i){if(r.button!==void 0&&r.button!==0||!r.target)return null;let a=e.beginResize(t,n,{x:r.clientX,y:r.clientY});return a?Ot(a,r,{escape:!0,done:i}):null}var E=Je(),jt=e=>e.state===`running`;function D(){throw Error(`the UI store is not initialised`)}function Mt(e){let t=D();return(0,E.useSyncExternalStore)(t.subscribe,()=>e(t.get()))}var Nt=s((e=>{Je().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE})),Pt=s(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=Nt()})),Ft=s((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.jsx=n,e.jsxs=n})),It=s(((e,t)=>{t.exports=Ft()}));Pt();var O=It(),Lt=({children:e,size:t=13,className:n})=>(0,O.jsx)(`svg`,{width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,className:n,children:e}),Rt=e=>(0,O.jsxs)(Lt,{...e,children:[(0,O.jsx)(`circle`,{cx:`12`,cy:`12`,r:`6.5`}),(0,O.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2.5`}),(0,O.jsx)(`path`,{d:`M18.5 12H21M12 18.5V21M5.5 12H3M12 5.5V3M16.6 16.6l1.8 1.8M7.4 16.6l-1.8 1.8M7.4 7.4 5.6 5.6M16.6 7.4l1.8-1.8`})]}),zt=e=>(0,O.jsxs)(Lt,{...e,children:[(0,O.jsx)(`path`,{d:`M20 12a8 8 0 1 1-2.34-5.66`}),(0,O.jsx)(`path`,{d:`M20 4v4.5h-4.5`})]}),Bt=e=>(0,O.jsx)(Lt,{...e,children:(0,O.jsx)(`path`,{d:`m5 7 5 5-5 5M12.5 17H19`})}),Vt=e=>(0,O.jsx)(Lt,{...e,children:(0,O.jsx)(`path`,{d:`M12 6.5C10.3 5 7.9 4.5 3.5 4.5v14c4.4 0 6.8.5 8.5 2 1.7-1.5 4.1-2 8.5-2v-14c-4.4 0-6.8.5-8.5 2ZM12 6.5v14`})}),Ht=e=>(0,O.jsxs)(Lt,{...e,children:[(0,O.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`}),(0,O.jsx)(`path`,{d:`M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z`})]}),Ut=e=>(0,O.jsx)(Lt,{...e,children:(0,O.jsx)(`path`,{d:`M3 12h4l2.5-6 5 12 2.5-6h4`})}),Wt=({size:e=14,...t})=>(0,O.jsxs)(Lt,{size:e,...t,children:[(0,O.jsx)(`path`,{d:`M14 4h6v6M20 4l-9 9`}),(0,O.jsx)(`path`,{d:`M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10`})]}),Gt=`#term, .term-pty, .wterm, [data-app="terminal"]`,Kt=`#dock, #topbar, [role=menu], #dock-stack, [data-tb-pop]`,qt=e=>e&&typeof e.closest==`function`?e:null,Jt=e=>!!qt(e)?.closest(Gt),Yt=e=>{let t=qt(e)?.closest(`input:not([type=checkbox], [type=radio], [type=range], [type=file]), textarea`);return!!t&&t.value!==``&&!Jt(t)&&!t.closest(`#pad`)},Xt=e=>!!qt(e)?.closest(Kt),Zt=dt({prefix:`kw.`});function Qt(e,t){return t===void 0?Zt.get(e):(Zt.set(e,t),null)}var $t=tt(),en=Et({storage:Zt,shortcuts:{apple:$t,...$t?{prefix:`Meta+J`,prefixAgain:`disarm`,passWhileArmed:e=>e.metaKey||e.ctrlKey&&e.code===`KeyA`}:{prefix:`Ctrl+KeyA`,canArm:e=>!e.repeat&&!Yt(e.target)},ignore:()=>!!D().get().ask,onUnbound:e=>Ke.ui?.toast(`${en.shortcuts.prefix} ${e}: not a shortcut (${en.shortcuts.prefix} ${en.commands.keyFor(`keys`)} lists them)`)},windowCommands:{"snap-left":{keys:[`←`]},"snap-right":{keys:[`→`]},"snap-up":{keys:[`↑`]},"snap-down":{keys:[`↓`]}},pins:{defaults:[`terminal`,`settings`,`docs`],later:[`docs`]},wm:{zIndex:e=>Number(document.getElementById(`win-${e}`)?.style.zIndex)||0}}),tn=en.wm,nn=tn.state$;tn.snapPreview$;function rn(e){return(0,E.useSyncExternalStore)(tn.state$.subscribe,()=>e(tn.state$.get()))}var an=(e,t=tn.state$.get())=>tn.isVisible(e,t);tn.drag$.subscribe(()=>{let e=tn.drag$.get().drag,t=document.documentElement;e?(t.classList.add(`wm-dragging`),t.style.setProperty(`--wm-cursor`,e.cursor)):(t.classList.remove(`wm-dragging`),t.style.removeProperty(`--wm-cursor`))});var on=null;function sn(e){on?.(),on=e?Dt(tn,e):null}var k={open:tn.open,close:tn.close,remove:tn.remove,focus:tn.focus,minimize:tn.minimize,maximize:tn.maximize,restore:tn.restore,move:tn.move,resize:tn.resize,update:tn.update,startMove:(e,t,n)=>{kt(tn,e,t,n)},startResize:(e,t,n)=>{At(tn,e,t,n)},snap:tn.snap,snapKey:tn.snapKey,fitTile:tn.fitTile,setArea:tn.setArea,setCompact:tn.setCompact,attachWorkspace:sn,reportSize:tn.reportSize,get:tn.get,list:tn.list,focused:tn.focused,isVisible:e=>tn.isVisible(e)},cn={id:`terminal`,title:`Terminal`,glyph:Bt},ln=`terminal-1`,un={title:`console`,state:`open`,note:``},dn=Ye({windows:[],last:ln,terms:[],current:0}),fn=dn,pn=e=>e?dn.get().windows.find(t=>t.id===e):void 0,mn=e=>dn.get().windows.find(t=>t.tabs.includes(e)),hn=(e,t=dn.get().terms)=>t.find(t=>t.n===e);function gn(e,t=dn.get().terms){if(e===0)return un;let n=hn(e,t);return n?{title:n.fg||n.name,state:n.state,note:n.note}:{title:`tty ${e}`,state:`opening`,note:``}}var _n=()=>dn.get().current,vn={},yn={},bn=new Map;function xn(e,t){dn.set(n=>({windows:n.windows.map(n=>n.id===e?{...n,...t}:n)}))}var Sn=e=>e.active===0?`Console`:gn(e.active).title;function Cn(e){let t=e.tabs.length===1?hn(e.tabs[0])?.name:void 0;return t&&vn.appMeta?.(t)||cn}function wn(e){return e.tabs.some(e=>gn(e).state===`ended`)?`error`:gn(e.active).state===`opening`?`busy`:void 0}function Tn(e){let t=mn(e);return t?(t.active!==e&&(xn(t.id,{active:e}),On()),k.focused()===t.id&&yn.activated?.(e),!0):!1}function En(e){let t=mn(e);return!t||!Tn(e)?!1:(k.focus(t.id),!0)}var Dn=new Map;function On(){let{windows:e}=dn.get();for(let t of e){let e=k.isVisible(t.id);for(let n of t.tabs){let r=bn.get(n),i=n===t.active;r&&r.inert===i&&(r.inert=!i,r.classList.toggle(`term-hidden`,!i));let a=i&&e;Dn.get(n)!==a&&(Dn.set(n,a),yn.shown?.(n,a))}}for(let t of[...Dn.keys()])e.some(e=>e.tabs.includes(t))||Dn.delete(t)}nn.subscribe(On),dn.subscribe(()=>{for(let e of dn.get().windows){let t=k.get(e.id);if(!t)continue;let n=Sn(e),r=wn(e),i=Cn(e);(t.title!==n||t.status!==r||t.meta!==i)&&k.update(e.id,{title:n,status:r,meta:i})}});var kn=null,An=e=>!!e&&!!kn?.byId.get(e)?.open,jn=(e=nn.get())=>An(e.focused);function Mn(){let e=[...nn.get().order].reverse().filter(An),t=e.find(e=>!k.get(e)?.minimized)??e[0];return t?(k.focus(t),!0):!1}var Nn=e=>e.kind===`page`;function Pn(e,t){return{...e,apps:t.map(t=>Object.defineProperties({group:e.id},Object.getOwnPropertyDescriptors(t)))}}var Fn={id:`claude`,title:`Claude Code`,desc:`Anthropic's coding agent, installed into ~/.local/bin on first use`,icon:{svg:`<path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/>`,viewBox:`-2 -2 28 28`},colors:[`#d97757`,`#4a1f12`],needs:{net:!0},packages:{alpine:[],debian:[]},terminal:`window`,commands:[`echo 'The first run installs Claude Code into ~/.local/bin (about 130 MB to download, 360 MB on disk)'`,`claude`]},In={id:`fx`,title:`fx`,desc:`The fx coding agent, installed into ~/.local/bin on first use`,icon:`𝒇x`,colors:[`#3f3f46`,`#09090b`],needs:{net:!0},packages:{alpine:[],debian:[]},terminal:`window`,commands:[`fx`]},Ln=`v0.40.18`,Rn=`3f64b5190c9c7b58feefdad2846e2f157274586b2ed82b06589bd66d2b256051`,zn=`b12651`,Bn=`138f97d9d448b7a55c4b839366bba6e2ac7fba634f9160c9a4775a2051a1c7cb`,Vn=`https://huggingface.co/ggml-org/models/resolve/main/tinyllamas`,Hn=`270cba1bd5109f42d03350f60406024560464db173c0e387d91f0426d3bd256d`,Un=1185376,Wn=`stories260k`,Gn=2048,Kn={id:`ollama`,title:`Ollama`,desc:`Ollama on the GPU: its server and ollama run on llama.cpp's Vulkan backend, on this browser's WebGPU (guest Vulkan); asks which model (Qwen3 0.6B, 498 MiB, first; SmolLM2 135M, 100 MiB, to Qwen3 1.7B, 1296 MiB), fetched with Ollama (12 MiB) and llama.cpp (29 MiB) on first run`,icon:{svg:`<path d="M5.5 4h13Q20 4 20 5.5v9q0 1.5-1.5 1.5H11l-4.6 3.7q-.4.3-.4-.2V16h-.5Q4 16 4 14.5v-9Q4 4 5.5 4Z"/><circle cx="8.5" cy="10" r="1.2" fill="#0f766e"/><circle cx="12" cy="10" r="1.2" fill="#0f766e"/><circle cx="15.5" cy="10" r="1.2" fill="#0f766e"/>`},colors:[`#0f766e`,`#1e1b4b`],needs:{net:!0,vk:!0},packages:{debian:[`libvulkan1`,`vulkan-tools`,`libgomp1`,`libssl3t64`,`zstd`,`curl`,`ca-certificates`]},terminal:`window`,files:{"ollama.sh":{content:String.raw`#!/bin/bash
# Ollama with llama.cpp's Vulkan backend on guest Vulkan (kwvk: this page's
# WebGPU). Written by the unkernel launcher's Ollama app.
#   ./ollama.sh                     asks which model (on a terminal); Enter: Qwen3 0.6B (Q4_K_M, 498 MiB): a small thinking chat model with tools
#   MODEL=qwen3-1.7b ./ollama.sh    Qwen3 1.7B (Q4_K_M, 1296 MiB): better answers and tool calls (fx's default); guest memory 3 GiB or more
#   MODEL=qwen ./ollama.sh          Qwen2.5 0.5B Instruct (Q4_K_M, 379 MiB): no thinking, tool calls
#   MODEL=qwen1.5 ./ollama.sh       Qwen2.5 1.5B Instruct (Q4_K_M, 940 MiB): better at tool calls
#   MODEL=qwen-coder ./ollama.sh    Qwen2.5-Coder 0.5B Instruct (Q4_K_M, 379 MiB): a small coding chat model
#   MODEL=qwen3.5 ./ollama.sh       Qwen3.5 0.8B (Q8_0, 971 MiB with its vision projector): newer, a thinking model with tools
#   MODEL=llama3.2 ./ollama.sh      Llama 3.2 1B Instruct (Q8_0, 1259 MiB): tool calls too
#   MODEL=smollm2 ./ollama.sh       SmolLM2 135M Instruct (Q4_K_M, 100 MiB): the fastest; simple answers (as smollm2-tools, with a tool-call template)
#   MODEL=stories260K ./ollama.sh   stories260K (F32, 1.1 MiB): a story, then you type story starts; the fastest on software WebGPU
#   MODEL=PATH.gguf ./ollama.sh     another GGUF here (ollama create)
#   TEMP=0 ./ollama.sh              the sampling temperature as the model's default (a derived model NAME-tN)
#   THINK=0 ./ollama.sh             a thinking model (Qwen3, Qwen3.5) answers without reasoning first (as /set nothink)
#   SERVE=1 ./ollama.sh             the server only, for other programs: once the model is on kwvk,
#                                   its Ollama name goes to ollama.ready; Ctrl-C stops the server
#   MODEL=NAME ./ollama.sh          another model of Ollama's registry ([user/]name[:tag], fetched by curl)
# The server runs while this script does: ollama.log has its log. Software
# WebGPU (SwiftShader) runs the chat models too, at a token every few seconds.
# Mixture-of-experts models abort on guest Vulkan (a refused pipeline), and
# so does speculative decoding of Qwen3.5 (the qwen3.5 tags with a draft).
set -e
VER=${Ln}
URL=https://github.com/ollama/ollama/releases/download/$VER/ollama-linux-arm64.tar.zst
BIN_SHA=${Rn}
LLAMA=${zn}
LURL=https://github.com/ggml-org/llama.cpp/releases/download/$LLAMA/llama-$LLAMA-bin-ubuntu-vulkan-arm64.tar.gz
LSHA=${Bn}
# Downloads try the page's mirror first: plain HTTP to mirror.unkernel.dev is
# answered by the page's fetch() (config.ts DEFAULT_ROUTES), not carried over
# the network relay; then the upstream itself. dl UPSTREAM MIRROR_PATH CURL_ARGS...
MIRROR=http://mirror.unkernel.dev
dl() {
	local up=$1 mp=$2
	shift 2
	curl "$@" "$MIRROR/$mp" || curl "$@" "$up"
}
DIR=$HOME/.local/share/ollama/$VER
OLLAMA=$DIR/bin/ollama
LOG=$PWD/ollama.log
READY=$PWD/ollama.ready
rm -f "$READY"
D='\033[90m' B='\033[1m' R='\033[31m' N='\033[0m'
say() { printf "$D%s$N\n" "$*"; }
die() { printf "$R%s$N\n" "$*" >&2; exit 1; }
# Exit status: 3 a download failed, 4 guest Vulkan refused a shader, 5 the
# WebGPU device was lost, 1 anything else.
fail() { local st=$1; shift; printf "$R%s$N\n" "$*" >&2; exit $st; }

# No MODEL= on a terminal: ask. Enter takes the first; a number, or any
# other name ollama.sh takes (an Ollama name, a .gguf).
pick_model() {
	local i=0 k l ans
	printf "$B%s$N\n" "Which model? (Enter: 1; or type an Ollama name or a .gguf path; MODEL=... skips this)"
	while IFS='|' read -r k l; do
		i=$((i + 1))
		printf '  %d) %s\n' $i "$l"
	done <<MENU
$1
MENU
	printf '> '
	read -r ans || ans=
	[ -n "$ans" ] || ans=1
	case $ans in
	[0-9] | [0-9][0-9])
		MODEL=$(printf '%s\n' "$1" | sed -n "$ans"p | cut -d'|' -f1)
		[ -n "$MODEL" ] || die "No such choice: $ans"
		;;
	*) MODEL=$ans ;;
	esac
}
if [ -z "$MODEL" ] && [ -z "$SERVE" ] && [ -t 0 ]; then
	pick_model 'qwen3|Qwen3 0.6B (498 MiB): thinks before it answers (THINK=0: not), tools
qwen3-1.7b|Qwen3 1.7B (1296 MiB): the best here; guest memory 3 GiB or more
qwen|Qwen2.5 0.5B (379 MiB): general chat, no thinking
qwen1.5|Qwen2.5 1.5B (940 MiB): better at tool calls
qwen-coder|Qwen2.5-Coder 0.5B (379 MiB): code
qwen3.5|Qwen3.5 0.8B (971 MiB, Q8_0): newer, thinks; untried in Ollama on guest Vulkan
llama3.2|Llama 3.2 1B (1259 MiB, Q8_0)
smollm2|SmolLM2 135M (100 MiB): the fastest; simple answers
stories260K|stories260K (1.1 MiB): stories only; the fastest on software WebGPU'
fi

# Guest Vulkan: the base's ICD, and a device named kwvk.
[ -e /usr/share/vulkan/icd.d/kw_icd.json ] || die "This guest has no kwvk ICD (/usr/share/vulkan/icd.d/kw_icd.json): the page's kernel bundle has no guest Vulkan."
# Twice: a program after a lost WebGPU device gets a new one.
for try in 1 2; do
	vi=$(vulkaninfo --summary 2>&1) || true
	dev=$(printf '%s\n' "$vi" | sed -n 's/^[[:space:]]*deviceName[[:space:]]*=[[:space:]]*//p' | head -n 1)
	case $dev in *kwvk*) break ;; esac
done
case $dev in
*kwvk*) say "Vulkan device: $dev" ;;
*)
	printf '%s\n' "$vi" | grep -a '^kwvk:' >&2 || true
	die "vulkaninfo names no kwvk device: turn on Guest Vulkan (Settings, Display and sound; it needs WebGPU), then run ./ollama.sh again."
	;;
esac

# Ollama, once: its own linux-arm64 build has no Vulkan backend and is 1.6 GiB
# (CUDA), so only its first files (bin/ollama and the licenses of its Go
# code) are taken from the archive's first 12 MiB; llama-server and ggml
# come from llama.cpp's Vulkan build of the tag this Ollama pins ($LLAMA).
if [ ! -x "$OLLAMA" ] || [ ! -e "$DIR/lib/ollama/vulkan/libggml-vulkan.so" ]; then
	free=$(df -Pk "$HOME" | awk 'NR == 2 { print int($4 / 1024) }')
	[ "$free" -ge 150 ] || die "Ollama needs 150 MiB on the disk, $free MiB free."
	rm -rf "$DIR.part" && mkdir -p "$DIR.part/lib/ollama/vulkan" && cd "$DIR.part"
	printf "$B%s$N\n" "Fetching Ollama $VER (arm64: the first 12 MiB of its archive, 40 MiB unpacked) from GitHub"
	dl "$URL" "github/ollama/ollama/releases/download/$VER/ollama-linux-arm64.tar.zst" -fL# -r 0-12582911 -o head.tar.zst || { cd - >/dev/null; rm -rf "$DIR.part"; fail 3 "Download failed: $URL"; }
	{ zstd -dc head.tar.zst 2>/dev/null | tar x --occurrence=1 bin/ollama lib/ollama/GO_LICENSE; } 2>/dev/null || true
	echo "$BIN_SHA  bin/ollama" | sha256sum -c --quiet 2>/dev/null || { cd - >/dev/null; rm -rf "$DIR.part"; die "Ollama: no bin/ollama with the right SHA-256 in the download, deleted"; }
	rm head.tar.zst
	printf "$B%s$N\n" "Fetching llama.cpp $LLAMA (Vulkan, arm64: 29 MiB, 57 MiB of it kept) from GitHub"
	dl "$LURL" "github/ggml-org/llama.cpp/releases/download/$LLAMA/llama-$LLAMA-bin-ubuntu-vulkan-arm64.tar.gz" -fL# -o llama.tar.gz || { cd - >/dev/null; rm -rf "$DIR.part"; fail 3 "Download failed: $LURL"; }
	echo "$LSHA  llama.tar.gz" | sha256sum -c --quiet || { cd - >/dev/null; rm -rf "$DIR.part"; die "llama.cpp: wrong SHA-256, deleted"; }
	# llama-server and what it loads; of ggml's CPU variants only armv8.0
	# (the guest's CPU has no dotprod, fp16 arithmetic or SVE).
	p=llama-$LLAMA
	tar xzf llama.tar.gz -C lib/ollama --strip-components=1 --wildcards "$p/LICENSE" "$p/llama-server" \
		"$p/libllama.so*" "$p/libllama-common.so*" "$p/libllama-server-impl.so" "$p/libmtmd.so*" \
		"$p/libggml.so*" "$p/libggml-base.so*" "$p/libggml-cpu-armv8.0_1.so" "$p/libggml-vulkan.so"
	mv lib/ollama/libggml-vulkan.so lib/ollama/vulkan/
	rm llama.tar.gz
	cd - >/dev/null && mv "$DIR.part" "$DIR"
	say "Ollama $VER is in $DIR"
fi

# The server, here only: its own session (Ctrl-C in ollama run stays
# there), stopped when this script ends.
export OLLAMA_HOST=127.0.0.1:11434
# kwvk is an integrated GPU, which Ollama drops unless told.
export OLLAMA_IGPU_ENABLE=1
# llama-server keeps 1 GiB of device memory free by default, more than kwvk
# had (half the guest's RAM; its device-only heap is 4 GiB now, KWVK_HEAP_MB), and put every layer on the CPU.
export LLAMA_ARG_FIT_TARGET=64
# No ollama.com (cloud models, recommendations).
export OLLAMA_NO_CLOUD=1
# The model stays loaded while the server runs.
export OLLAMA_KEEP_ALIVE=-1
PIDF=$PWD/ollama.pid
if [ -s "$PIDF" ] && grep -qa 'ollama' "/proc/$(cat "$PIDF")/cmdline" 2>/dev/null; then
	say "Stopping the server an earlier run left"
	kill "$(cat "$PIDF")" 2>/dev/null || true
	for i in $(seq 50); do kill -0 "$(cat "$PIDF")" 2>/dev/null || break; sleep 0.2; done
fi
! curl -fs "$OLLAMA_HOST/api/version" >/dev/null 2>&1 || die "Another server answers on $OLLAMA_HOST (an ollama serve of yours?): stop it, then run ./ollama.sh again."
serve() {
	setsid "$OLLAMA" serve >"$LOG" 2>&1 </dev/null &
	SRV=$!
	echo $SRV >"$PIDF"
}
serve
stop() {
	rm -f "$READY"
	kill $SRV 2>/dev/null || return 0
	for i in $(seq 50); do kill -0 $SRV 2>/dev/null || break; sleep 0.2; done
	kill -9 $SRV 2>/dev/null || true
	rm -f "$PIDF"
}
trap stop EXIT
trap 'exit 129' HUP
trap 'exit 143' TERM
say "Starting the server (ollama serve; its log: ollama.log)"
# Ollama gives its GPU discovery (a llama-server it starts) 30 s. A first
# start, with the libraries just unpacked and nothing of them in memory, can
# take longer here; the next start is faster, so the server is started again.
for try in 1 2 3; do
	for i in $(seq 300); do
		grep -qa 'msg="inference compute"' "$LOG" && curl -fs "$OLLAMA_HOST/api/version" >/dev/null 2>&1 && break
		kill -0 $SRV 2>/dev/null || { tail -n 5 "$LOG" >&2; die "ollama serve ended (ollama.log has its log)."; }
		sleep 0.2
	done
	gpu=$(grep -a 'msg="inference compute"' "$LOG" | grep -a 'library=Vulkan' | grep -a kwvk | head -n 1)
	[ -z "$gpu" ] && [ $try -lt 3 ] && grep -qa 'timed out' "$LOG" || break
	say "Ollama's GPU discovery timed out (a cold start): starting the server again"
	kill $SRV 2>/dev/null || true
	for i in $(seq 50); do kill -0 $SRV 2>/dev/null || break; sleep 0.2; done
	kill -9 $SRV 2>/dev/null || true
	serve
done
if [ -z "$gpu" ]; then
	grep -aE 'msg="inference compute"|dropping integrated|failure during|timed out' "$LOG" >&2 || true
	die "Ollama did not take kwvk as its GPU, and would run on the CPU: see ollama.log."
fi
say "Ollama's GPU: $(printf '%s\n' "$gpu" | sed -n 's/.*description="\([^"]*\)".* type=\([^ ]*\) total="\([^"]*\)".*/\1 (Vulkan, \2, \3)/p')"

# A model of Ollama's registry, fetched as ollama pull would store it, but
# by curl: ollama pull refuses redirects to hosts that resolve to non-public
# addresses, and the page's network gives every host name one (198.18.0.0/15).
# The manifest goes, byte for byte, where Ollama reads manifests
# (manifests/registry.ollama.ai/NAMESPACE/NAME/TAG), each blob it names to
# blobs/sha256-HEX, checked against its digest.
fetch_model() {
	local ref=$1 path tag store reg man d f mir
	path=$(printf '%s' "$ref" | sed 's/:[^/]*$//')
	tag=$(printf '%s' "$ref" | sed -n 's/^.*:\([^/]*\)$/\1/p')
	[ -n "$tag" ] || tag=latest
	case $path in */*) ;; *) path=library/$path ;; esac
	store=$OLLAMA_MODELS
	[ -n "$store" ] || store=$HOME/.ollama/models
	reg=https://registry.ollama.ai/v2/$path
	man=$store/manifests/registry.ollama.ai/$path/$tag
	mkdir -p "$store/blobs" "$(dirname "$man")"
	printf "$B%s$N\n" "Fetching $path:$tag from Ollama's registry"
	# The mirror has the library's models (library/NAME); others come from the registry only.
	case $path in library/*) mir=ollama/v2/$path ;; *) mir=no-mirror/$path ;; esac
	dl "$reg/manifests/$tag" "$mir/manifests/$tag" -fsSL -H 'Accept: application/vnd.docker.distribution.manifest.v2+json' -o "$man.part" ||
		{ rm -f "$man.part"; fail 3 "Download failed: the manifest of $path:$tag ($reg/manifests/$tag): no such model or tag, or no network."; }
	# Room for it? A full data disk fails the download midway, and a write the
	# browser's storage refuses turns the disk read-only until the next boot.
	local need have
	need=$((($(grep -o '"size" *: *[0-9]*' "$man.part" | sed 's/.*: *//' | paste -sd+ - | sed 's/^$/0/')) / 1048576))
	have=$(($(df -Pk "$store" | awk 'NR==2 {print $4}') / 1024))
	[ "$have" -gt $((need + 64)) ] ||
		{ rm -f "$man.part"; fail 3 "No room for $path:$tag: it is $need MiB and $store has $have MiB free. Remove models you do not use ($OLLAMA list, $OLLAMA rm NAME) or raise the disk size (Settings)."; }
	for d in $(grep -o '"digest" *: *"sha256:[0-9a-f]\{64\}"' "$man.part" | sed 's/.*sha256://; s/"$//'); do
		f=$store/blobs/sha256-$d
		if [ -s "$f" ] && echo "$d  $f" | sha256sum -c --quiet >/dev/null 2>&1; then continue; fi
		dl "$reg/blobs/sha256:$d" "$mir/blobs/sha256:$d" -fL# -C - -o "$f.part" || {
			touch "$store/.w" 2>/dev/null && rm -f "$store/.w" || fail 3 "Download failed: the disk under $store has turned read-only (a failed write: the browser's storage for this site is probably full). Restart the machine, then free space before running ./ollama.sh again."
			fail 3 "Download failed: blob sha256:$d of $path:$tag ($(df -Ph "$store" | awk 'NR==2 {print $4}') free on its disk; run ./ollama.sh again to resume)."
		}
		echo "$d  $f.part" | sha256sum -c --quiet >/dev/null 2>&1 || { rm -f "$f.part"; fail 3 "Download failed: blob sha256:$d of $path:$tag has the wrong SHA-256, deleted (run ./ollama.sh again)."; }
		mv "$f.part" "$f"
	done
	grep -q '"digest"' "$man.part" || { rm -f "$man.part"; fail 3 "Download failed: $reg/manifests/$tag is not a manifest."; }
	mv "$man.part" "$man"
}

# The model: Qwen3 0.6B by default, from Ollama's registry (its quantized
# tags); stories260K from the page (models/), made an Ollama model once.
M=$MODEL
[ -n "$M" ] || M=qwen3
BASE=
case $M in
stories260K) F=models/stories260K.gguf NAME=stories260k ;;
qwen3) F= NAME=qwen3:0.6b ;;
qwen3-1.7b) F= NAME=qwen3:1.7b ;;
qwen) F= NAME=qwen2.5:0.5b ;;
qwen1.5) F= NAME=qwen2.5:1.5b ;;
qwen-coder) F= NAME=qwen2.5-coder:0.5b ;;
# Not qwen3.5:0.8b: its MTP draft makes Ollama run speculative decoding,
# whose gated_delta_net replay pipelines guest Vulkan refuses.
qwen3.5) F= NAME=qwen3.5:0.8b-q8_0 ;;
llama3.2) F= NAME=llama3.2:1b ;;
# (A tag of its own: an older smollm2-tools was made from the fp16 weights.)
smollm2) F= NAME=smollm2-tools:q4_K_M BASE=smollm2:135m-instruct-q4_K_M ;;
*.gguf) F=$M NAME=$(basename "$M" .gguf | tr 'A-Z' 'a-z' | tr -c 'a-z0-9._\n-' -) ;;
*) F= NAME=$M ;;
esac
if [ -n "$F" ]; then
	[ -s "$F" ] || die "No model at $F"
	if ! "$OLLAMA" show "$NAME" >/dev/null 2>&1; then
		say "Making the Ollama model $NAME from $F (ollama create: weights kept as they are)"
		mkdir -p models
		printf 'FROM %s\nPARAMETER num_predict 128\n' "$(realpath "$F")" >"models/$NAME.Modelfile"
		out=$("$OLLAMA" create "$NAME" -f "models/$NAME.Modelfile" 2>&1) || { printf '%s\n' "$out" | tail -n 3 >&2; die "ollama create failed"; }
	fi
else
	if [ -n "$BASE" ]; then
		# Ollama's SmolLM2 template declares no tools, so Ollama refuses requests
		# that carry them (fx's all do): the same weights under a ChatML template
		# with Qwen2.5's tool section (<tool_call> JSON), which Ollama parses.
		"$OLLAMA" show "$BASE" >/dev/null 2>&1 || fetch_model "$BASE"
		if ! "$OLLAMA" show "$NAME" >/dev/null 2>&1; then
			mkdir -p models
			{
				printf 'FROM %s\nTEMPLATE """' "$BASE"
				cat <<'TPL'
{{- if .Messages }}
{{- if or .System .Tools }}<|im_start|>system
{{- if .System }}
{{ .System }}
{{- end }}
{{- if .Tools }}

# Tools

You may call one or more functions to assist with the user query.

You are provided with function signatures within <tools></tools> XML tags:
<tools>
{{- range .Tools }}
{"type": "function", "function": {{ .Function }}}
{{- end }}
</tools>

For each function call, return a json object with function name and arguments within <tool_call></tool_call> XML tags:
<tool_call>
{"name": <function-name>, "arguments": <args-json-object>}
</tool_call>
{{- end }}<|im_end|>
{{ end }}
{{- range $i, $_ := .Messages }}
{{- $last := eq (len (slice $.Messages $i)) 1 -}}
{{- if eq .Role "user" }}<|im_start|>user
{{ .Content }}<|im_end|>
{{ else if eq .Role "assistant" }}<|im_start|>assistant
{{ if .Content }}{{ .Content }}
{{- else if .ToolCalls }}<tool_call>
{{ range .ToolCalls }}{"name": "{{ .Function.Name }}", "arguments": {{ .Function.Arguments }}}
{{ end }}</tool_call>
{{- end }}{{ if not $last }}<|im_end|>
{{ end }}
{{- else if eq .Role "tool" }}<|im_start|>user
<tool_response>
{{ .Content }}
</tool_response><|im_end|>
{{ end }}
{{- if and (ne .Role "assistant") $last }}<|im_start|>assistant
{{ end }}
{{- end }}
{{- else }}
{{- if .System }}<|im_start|>system
{{ .System }}<|im_end|>
{{ end }}{{ if .Prompt }}<|im_start|>user
{{ .Prompt }}<|im_end|>
{{ end }}<|im_start|>assistant
{{ end }}{{ .Response }}{{ if .Response }}<|im_end|>{{ end }}
TPL
				printf '"""\nPARAMETER stop <|im_start|>\nPARAMETER stop <|im_end|>\n'
			} >"models/$NAME.Modelfile"
			out=$("$OLLAMA" create "$NAME" -f "models/$NAME.Modelfile" 2>&1) || { printf '%s\n' "$out" | tail -n 3 >&2; die "ollama create failed"; }
		fi
	fi
	"$OLLAMA" show "$NAME" >/dev/null 2>&1 || fetch_model "$NAME"
	"$OLLAMA" show "$NAME" >/dev/null 2>&1 || die "Ollama does not see $NAME after its download (ollama.log has the server's log)."
fi
# TEMP=N: the same model with that sampling temperature as its default (a
# derived Ollama model, the weights shared), for clients that send none, as fx.
if [ -n "$TEMP" ]; then
	TN=$(printf '%s' "$NAME" | tr ':' '-')-t$TEMP
	if ! "$OLLAMA" show "$TN" >/dev/null 2>&1; then
		mkdir -p models
		printf 'FROM %s\nPARAMETER temperature %s\n' "$NAME" "$TEMP" >"models/$TN.Modelfile"
		out=$("$OLLAMA" create "$TN" -f "models/$TN.Modelfile" 2>&1) || { printf '%s\n' "$out" | tail -n 3 >&2; die "ollama create failed"; }
	fi
	NAME=$TN
fi

hint() {
	if grep -qaE 'pipeline creation failed|ErrorInvalidShaderNV|ErrorFeatureNotPresent' "$LOG"; then
		grep -aE '^kwvk:|pipeline creation failed' "$LOG" | tail -n 2 >&2
		fail 4 "Hint: guest Vulkan refused one of this model's shaders (WebGPU cannot run some of llama.cpp's: mixture-of-experts models, speculative decoding of Qwen3.5, some bf16 norms on software WebGPU). Try the default, MODEL=qwen3."
	elif grep -qa 'device lost' "$LOG"; then
		fail 5 "Hint: the WebGPU device was lost; run ./ollama.sh again (it gets a new one)."
	fi
	grep -aE 'kwvk:|ggml_vulkan:.*(failed|error)|error' "$LOG" | tail -n 5 >&2 || true
	die "$1 (ollama.log has the server's log)."
}

# Load it now, and check that its layers are on kwvk: a model on the CPU
# would be a misleading demo.
say "Loading $NAME on kwvk"
t0=$(date +%s%N)
r=$(curl -s "$OLLAMA_HOST/api/generate" -d "{\"model\":\"$NAME\",\"keep_alive\":-1}") || true
t1=$(date +%s%N)
case $r in *'"done":true'*) ;; *) hint "Loading $NAME failed: $(printf '%s' "$r" | head -c 300)" ;; esac
off=$(grep -ao 'offloaded [0-9]*/[0-9]* layers to GPU' "$LOG" | tail -n 1)
case $off in
'') die "$NAME: no layer on kwvk (ollama.log has no offload line)." ;;
'offloaded 0/'*) die "$NAME loaded on the CPU, not on kwvk ($off): see ollama.log." ;;
esac
# (llama.cpp prints that line on a CPU-only run too: the weights must be in a Vulkan buffer.)
grep -qa 'Vulkan0 model buffer size' "$LOG" || die "$NAME loaded on the CPU, not on kwvk (no Vulkan0 model buffer): see ollama.log."
# The load time (the request above: the weights read and uploaded, the
# first pipelines made), to compare GPUs and builds; ollama run --verbose
# prints the eval rate (tokens per second) after each reply.
say "On kwvk: $off ($("$OLLAMA" ps | awk 'NR == 2 { for (i = 1; i <= NF; i++) if ($i == "GPU" || $i ~ /GPU$/) { print $(i - 1), $i; exit } }')), loaded in $(( (t1 - t0) / 100000000 / 10 )).$(( (t1 - t0) / 100000000 % 10 )) s"

# SERVE=1: the server only (another app talks to it), until this script is
# stopped; the traps above stop the server.
if [ -n "$SERVE" ]; then
	trap 'exit 130' INT
	echo "$NAME" >"$READY"
	printf "$B%s$N\n" "Ready: $NAME on http://$OLLAMA_HOST (Ollama's API; OpenAI's at /v1). Ctrl-C stops the server."
	wait $SRV
	die "ollama serve ended (ollama.log has its log)."
fi

set +e
# A model with a chat template chats (ollama run). One without continues
# text: each line goes to ollama run NAME "TEXT" (Ollama's generate path,
# the text as it is), since ollama run's own prompt chats through
# llama-server's chat endpoint, which wraps the text in a chat template the
# model never saw. (Its stdin is not the terminal: with a prompt, ollama run
# adds what it reads from a stdin that is not one.)
if [ -n "$F" ] && ! head -c 16777216 "$F" | grep -qa tokenizer.chat_template; then
	# Ctrl-C stops a reply (ollama run) and this script goes on.
	trap : INT
	printf "$B%s$N\n" "A story from \"Once upon a time\" (the speed after it: eval rate, tokens per second):"
	"$OLLAMA" run --verbose "$NAME" "Once upon a time" </dev/null || hint "ollama run failed"
	say "Now you: type the start of a story (a few words: \"The little dragon\") and press Enter, and it goes on from there, 128 tokens at most. It has no chat template: it continues text, it does not answer questions. Ctrl-C stops a reply; Ctrl-D or /bye quits and stops the server."
	while IFS= read -e -r -p $'\001\033[1m\002>>> \001\033[0m\002' line; do
		case $line in /bye) break ;; '') continue ;; esac
		history -s "$line"
		"$OLLAMA" run --verbose "$NAME" "$line" </dev/null
		st=$?
		[ $st -eq 0 ] || [ $st -eq 130 ] || hint "ollama run failed"
	done
	echo
else
	# THINK=0: a thinking model (Qwen3, Qwen3.5) answers without its reasoning
	# first, which is most of a reply's tokens; THINK=1 asks for it.
	TA=
	case $THINK in 0 | false | no | off) TA=--think=false ;; '') ;; *) TA=--think=true ;; esac
	say "Type a message and press Enter. Ctrl-D or /bye quits and stops the server."
	"$OLLAMA" run --verbose $TA "$NAME" || hint "ollama run failed"
fi
`,mode:493},README:`Ollama runs this model on the guest's Vulkan, which is this browser's WebGPU
(guest Vulkan in Options): its server (ollama serve, while ollama.sh runs; its
log: ollama.log) loads every layer on the GPU. ollama.sh asks which model
(Enter: Qwen3 0.6B, Q4_K_M, 498 MiB, fetched once; MODEL=NAME skips the
question): ask it, e.g., Write a Python function that reverses a string.
Qwen3 thinks before it answers: THINK=0 turns that off. The larger models
want more guest memory (Settings: 3 GiB or more for the 1-2 GB ones), and
all a real GPU to be quick (software WebGPU runs them at a token every few
seconds). TEMP=N sets the temperature. Ctrl-D or /bye quits and stops the
server. Others:
  MODEL=qwen3-1.7b ./ollama.sh           (Qwen3 1.7B, 1296 MiB: the best here)
  MODEL=smollm2 ./ollama.sh              (SmolLM2 135M, 100 MiB: the fastest)
  MODEL=stories260K ./ollama.sh          (a tiny F32 story model, 1.1 MiB, no chat
                                          template: type story starts; the
                                          fastest on software WebGPU)
  MODEL=qwen3:4b ./ollama.sh             (any model of Ollama's library)
  MODEL=PATH.gguf ./ollama.sh            (another GGUF, made an Ollama model)
  ~/.local/share/ollama/`+Ln+`/bin/ollama ps   (in another tab while it runs: 100% GPU)
`},downloads:[{url:`${Vn}/stories260K.gguf`,sha256:Hn,size:Un,path:`models/stories260K.gguf`,cors:!0}],commands:[`cat README`,`./ollama.sh`]},qn=Kn.dir??`~/.apps/${Kn.id}`,Jn=e=>e.startsWith(`/`)||e.startsWith(`~/`)?e:`${qn}/${e}`,Yn=String.raw`#!/bin/bash
# fx, the coding agent, on a model this page's GPU runs: the Ollama app's
# server (SERVE=1 ollama.sh) on guest Vulkan (kwvk: this browser's WebGPU),
# as fx's custom connection "local". Written by the unkernel launcher's
# "fx (local model)" app.
#   ./fx-local.sh                       asks which model (on a terminal); Enter: Qwen3 1.7B (Q4_K_M, 1296 MiB): tool calls; guest memory 3 GiB or more
#   MODEL=qwen3 ./fx-local.sh           Qwen3 0.6B (Q4_K_M, 498 MiB): quicker, weaker at tool calls
#   MODEL=qwen1.5 ./fx-local.sh         Qwen2.5 1.5B Instruct (Q4_K_M, 940 MiB): tool calls, no thinking
#   MODEL=qwen ./fx-local.sh            Qwen2.5 0.5B Instruct (Q4_K_M, 379 MiB): calls tools, seldom well
#   MODEL=qwen3.5 ./fx-local.sh         Qwen3.5 0.8B (Q8_0, 971 MiB): newer; untried with fx
#   MODEL=llama3.2 ./fx-local.sh        Llama 3.2 1B Instruct (Q8_0, 1259 MiB)
#   MODEL=smollm2 ./fx-local.sh         SmolLM2 135M Instruct (Q4_K_M, 100 MiB): the fastest; tool calls through a template of ours, seldom right
#   MODEL=qwen-coder ./fx-local.sh      Qwen2.5-Coder 0.5B Instruct (379 MiB): better code, but rarely calls fx's tools
#   MODEL=PATH.gguf|NAME ./fx-local.sh  another model, as ollama.sh takes it
#   CTX=N                               the context length (server and fx; default: the model's, at most 16384)
#   TEMP=N                              the sampling temperature (default 0; TEMP=model for the model's own)
#   THINK=0                             stop a thinking model (Qwen3, Qwen3.5) reasoning before answers: quicker turns (default: it thinks)
#   TOOLS=0|1                           declare tool use off or on (default: what Ollama reports)
#   FX_PERMISSION_MODE=auto|ask         fx's permission mode (default here: full-access, no questions before tool calls)
# fx's settings for this: FX_HOME=$PWD/fx-home (your ~/.fx is not touched).
set -e
OLLAMA_DIR="${qn.replace(/^~(?=\/)/,`$HOME`)}"
HOST=127.0.0.1:11434
FXH=$PWD/fx-home
D='\033[90m' B='\033[1m' R='\033[31m' N='\033[0m'
say() { printf "$D%s$N\n" "$*"; }
die() { printf "$R%s$N\n" "$*" >&2; exit 1; }

# fx first: the kw layer's shim installs it into ~/.local/bin on its first
# call (any call: it then runs fx with the same arguments).
if [ "$(command -v fx)" = /usr/lib/kw/bin/fx ] && [ ! -x "$HOME/.local/bin/fx" ]; then
	printf "$B%s$N\n" "Installing fx (the kw shim: ~/.local/bin/fx)"
	fx --version >/dev/null || true
	[ -x "$HOME/.local/bin/fx" ] || die "fx did not install (it needs the network): run fx in a terminal to see why."
fi
command -v fx >/dev/null || die "No fx on PATH."
command -v jq >/dev/null || die "No jq (the launcher installs it): sudo apt-get install jq"
[ -x "$OLLAMA_DIR/ollama.sh" ] || die "No $OLLAMA_DIR/ollama.sh (the launcher writes it): start this app from the launcher."

# The model, and the context length the server starts with (Ollama cannot
# change it later), which fx's context_window matches.

# No MODEL= on a terminal: ask. Enter takes the first; a number, or any
# other name ollama.sh takes (an Ollama name, a .gguf).
pick_model() {
	local i=0 k l ans
	printf "$B%s$N\n" "Which model? (Enter: 1; or type an Ollama name or a .gguf path; MODEL=... skips this)"
	while IFS='|' read -r k l; do
		i=$((i + 1))
		printf '  %d) %s\n' $i "$l"
	done <<MENU
$1
MENU
	printf '> '
	read -r ans || ans=
	[ -n "$ans" ] || ans=1
	case $ans in
	[0-9] | [0-9][0-9])
		MODEL=$(printf '%s\n' "$1" | sed -n "$ans"p | cut -d'|' -f1)
		[ -n "$MODEL" ] || die "No such choice: $ans"
		;;
	*) MODEL=$ans ;;
	esac
}
if [ -z "$MODEL" ] && [ -t 0 ]; then
	pick_model 'qwen3-1.7b|Qwen3 1.7B (1296 MiB): tool calls; guest memory 3 GiB or more
qwen3|Qwen3 0.6B (498 MiB): quicker, weaker at tool calls
qwen1.5|Qwen2.5 1.5B (940 MiB): tool calls, no thinking
qwen|Qwen2.5 0.5B (379 MiB): calls tools, seldom well
qwen3.5|Qwen3.5 0.8B (971 MiB, Q8_0): newer; untried with fx
llama3.2|Llama 3.2 1B (1259 MiB, Q8_0)
smollm2|SmolLM2 135M (100 MiB): the fastest; tool calls seldom right
qwen-coder|Qwen2.5-Coder 0.5B (379 MiB): better code, rarely calls tools'
fi
[ -n "$MODEL" ] || MODEL=qwen3-1.7b
case $MODEL in
*.gguf) [ ! -e "$MODEL" ] || MODEL=$(realpath "$MODEL") ;;
esac
case $MODEL in
stories260K) c=${Gn} ;;
smollm2) c=8192 ;;
qwen3 | qwen3-1.7b | qwen | qwen-coder | qwen1.5 | llama3.2 | qwen3.5) c=16384 ;;
*) c=8192 ;;
esac
[ -n "$CTX" ] || CTX=$c
case $CTX in '' | *[!0-9]*) die "CTX=$CTX: a number of tokens" ;; esac
# Temperature 0 unless TEMP says otherwise: fx sends none, and a small model
# calls tools more steadily without sampling noise.
[ -n "$TEMP" ] || TEMP=0
[ "$TEMP" != model ] || TEMP=
export TEMP
export MODEL OLLAMA_CONTEXT_LENGTH=$CTX

# The server: ollama.sh in the Ollama app's directory, in the background
# (a background job of this script ignores Ctrl-C, which fx uses); stopped
# when this script ends (its traps stop ollama serve).
mkdir -p "$FXH" work
rm -f "$OLLAMA_DIR/ollama.ready"
say "Starting Ollama on kwvk (the Ollama app's ollama.sh, SERVE=1; context $CTX tokens; its log: $OLLAMA_DIR/ollama.log)"
(cd "$OLLAMA_DIR" && SERVE=1 exec ./ollama.sh) </dev/null &
OSH=$!
stop() {
	kill -0 $OSH 2>/dev/null || return 0
	say "Stopping the Ollama server"
	kill $OSH 2>/dev/null || true
	for i in $(seq 100); do kill -0 $OSH 2>/dev/null || return 0; sleep 0.2; done
	kill -9 $OSH 2>/dev/null || true
}
trap stop EXIT
trap 'exit 129' HUP
trap 'exit 143' TERM
trap 'exit 130' INT
until [ -s "$OLLAMA_DIR/ollama.ready" ]; do
	if ! kill -0 $OSH 2>/dev/null; then
		st=0
		wait $OSH || st=$?
		# ollama.sh's status: 3 a download failed, 4 a shader refused, 5 device lost.
		case $st in
		3) say "A download failed (above: which); run ./fx-local.sh again to resume it." ;;
		4) say "Guest Vulkan cannot run one of $MODEL's shaders: try the default, Qwen3 1.7B (./fx-local.sh), or MODEL=qwen3." ;;
		esac
		die "ollama.sh stopped before the model was ready (exit $st; above: why)."
	fi
	sleep 0.5
done
NAME=$(head -n 1 "$OLLAMA_DIR/ollama.ready")

# What Ollama knows of the model: its trained context, and whether its
# template takes tools (capabilities).
info=$(curl -fs "$HOST/api/show" -d "$(jq -nc --arg m "$NAME" '{model: $m}')") || info='{}'
trained=$(printf '%s' "$info" | jq -r '[(.model_info // {}) | to_entries[] | select(.key | endswith(".context_length")) | .value][0] // empty' 2>/dev/null) || trained=
WIN=$CTX
if [ -n "$trained" ] && [ "$trained" -lt "$CTX" ]; then
	say "$NAME was trained on $trained tokens of context: fx gets $trained (CTX=$trained next time)."
	WIN=$trained
fi
OUT=$((WIN / 4))
[ $OUT -le 2048 ] || OUT=2048
if [ -n "$TOOLS" ]; then
	case $TOOLS in 0 | false | no) T=false ;; *) T=true ;; esac
elif [ "$NAME" = ${Wn} ]; then
	T=${!1}
else
	T=$(printf '%s' "$info" | jq -r '(.capabilities // []) | index("tools") != null' 2>/dev/null) || T=false
	[ "$T" = true ] || T=false
fi

# fx's connection "local", merged into the app-private settings.json: the
# rest of the file (preferences fx saved there) stays. Long timeouts: a
# first reply waits for fx's whole prompt to go through the GPU.
S=$FXH/settings.json
{ [ -s "$S" ] && jq -e 'type == "object"' "$S" >/dev/null 2>&1; } || echo '{}' >"$S"
# Thinking (Qwen3, Qwen3.5: Ollama's capability "thinking") stays on unless
# THINK=0: the reasoning before each answer is most of a turn's tokens, and
# counts in the reply's limit. fx sends the connection's per-model request
# fields with each request, and Ollama takes reasoning_effort "none" for no
# thinking.
NOTHINK=false
if printf '%s' "$info" | jq -e '(.capabilities // []) | index("thinking") != null' >/dev/null 2>&1; then
	case $THINK in 0 | false | no | off) NOTHINK=true; say "$NAME: thinking off (THINK=0)." ;; *) say "$NAME thinks before it answers (THINK=0 turns that off: quicker turns)." ;; esac
fi
jq --arg m "$NAME" --arg url "http://$HOST/v1" --argjson win "$WIN" --argjson out "$OUT" --argjson tools "$T" --argjson nothink "$NOTHINK" '
	.provider = "local"
	| .providers.local = ((.providers.local // {}) * {
		protocol: "openai-chat-completions",
		base_url: $url,
		auth: {type: "none"},
		timeouts: {first_response_ms: 1800000, stall_ms: 1800000},
		model_metadata: {($m): {context_window: $win, max_output_tokens: $out, supports_tool_use: $tools, supports_vision: false}}
	})
	| (if $nothink then .providers.local.model_metadata[$m].request = {reasoning_effort: "none"}
	   else del(.providers.local.model_metadata[$m].request) end)
	| .models.local = $m' "$S" >"$S.new"
mv "$S.new" "$S"

printf "$B%s$N\n" "fx on $NAME: context $WIN tokens, replies up to $OUT, tool use $T (the connection local in $S)"
# fx sends its tools with every request, and Ollama refuses them (HTTP 400)
# for a model whose template takes none.
[ "$T" = true ] || die "$NAME cannot call tools (Ollama's capabilities for it), and fx needs them: Ollama would answer its requests with HTTP 400. Run ./fx-local.sh for the default, Qwen3 1.7B, or MODEL= another model with tools; to talk with $NAME without fx: cd $OLLAMA_DIR && MODEL=$MODEL ./ollama.sh"
say "fx works in $PWD/work and runs its tool calls without asking (FX_PERMISSION_MODE=auto or ask to change). Slow: each turn sends fx's whole prompt and tool list through this tab's GPU, so a first reply can take minutes. Quitting fx stops the server."
# fx asks nothing before a tool call (full-access) unless the caller set a mode.
PERM=$FX_PERMISSION_MODE
[ -n "$PERM" ] || PERM=full-access
cd work
trap : INT
set +e
FX_HOME=$FXH FX_PROVIDER=local FX_MODEL=$NAME FX_AUTO_UPGRADE=0 FX_PERMISSION_MODE=$PERM fx
exit $?
`,Xn=`fx, the coding agent, talking to a model that runs in this browser tab's GPU:
Ollama's server, llama.cpp's llama-server, Vulkan (the guest's kwvk), WebGPU.
fx-local.sh starts the Ollama app's server (`+qn+`/ollama.sh, its log
ollama.log there) with the model on the GPU, runs fx with the connection local,
and stops the server when fx quits. fx's settings for it are in
~/.apps/fx-local/fx-home (FX_HOME): your own ~/.fx is not touched.

fx-local.sh asks which model (MODEL=NAME skips the question). The first is
Qwen3 1.7B (Q4_K_M, 1296 MiB, fetched once): small, and it can call tools,
which fx needs, though models this small often answer without calling one.
The model runs at temperature 0 (TEMP=N); Qwen3 thinks before it answers
(THINK=0 ./fx-local.sh: no thinking, quicker turns). fx runs its tool calls
(commands, file writes) without asking, in ./work (FX_PERMISSION_MODE=auto
or ask ./fx-local.sh for fx's usual checks). It
needs guest memory of 3 GiB or more (Settings) and a real GPU to be usable
(software WebGPU, SwiftShader, runs it at a token every few seconds).
Others:
  MODEL=qwen3 ./fx-local.sh         (Qwen3 0.6B, 498 MiB: quicker, weaker at
                                     tool calls)
  MODEL=qwen-coder ./fx-local.sh    (Qwen2.5-Coder 0.5B: better code, but
                                     rarely calls fx's tools)
  MODEL=NAME ./fx-local.sh          (another model of Ollama's library with
                                     tools; fx cannot use a model without
                                     tools, such as stories260K)
  MODEL=PATH.gguf ./fx-local.sh     (another GGUF with tools)
  CTX=4096 ./fx-local.sh            (a smaller context: less device memory)

Slow and limited: every turn sends fx's whole prompt and tool list (thousands
of tokens) through the GPU, so a first reply can take minutes, and models this
small often miss what fx asks of them. Custom connections have no gateway
search, credit checks, /usage, Fast mode or provider order. Not offline: web
search and remote MCP servers still use the network (update checks are off
for this run).

If it fails: guest Vulkan cannot run some models (mixture-of-experts ones
abort at a refused shader); the driver reports 4 GiB of GPU memory (KWVK_HEAP_MB=N sets it), so a
model and its context that do not fit load partly or not at all on the GPU:
more guest memory (Settings), or a smaller CTX; a lost WebGPU device: run
./fx-local.sh again.
`,Zn={id:`fx-local`,title:`fx (local model)`,desc:`fx on a model in this browser's GPU: Ollama on guest Vulkan as fx's local connection; asks which model (Qwen3 1.7B, 1296 MiB, guest memory 3 GiB or more; or smaller ones), fetched with Ollama and llama.cpp on first run`,icon:`𝒇x`,colors:[`#0f766e`,`#09090b`],needs:Kn.needs,packages:{debian:[...Kn.packages.debian,`jq`]},terminal:`window`,files:{...Object.fromEntries(Object.entries(Kn.files).map(([e,t])=>[Jn(e),t])),"fx-local.sh":{content:Yn,mode:493},README:Xn},downloads:Kn.downloads.map(e=>({...e,path:Jn(e.path)})),commands:[`cat README`,`./fx-local.sh`]},Qn=`b12674`,$n=`https://github.com/ggml-org/llama.cpp/releases/download/${Qn}/llama-${Qn}-bin-ubuntu-vulkan-arm64.tar.gz`,er=`github/ggml-org/llama.cpp/releases/download/${Qn}/llama-${Qn}-bin-ubuntu-vulkan-arm64.tar.gz`,tr=`b909ff920a08a751c79d3d09a335be2b939bc8f73d3bd2841d9fa21dc136b9f8`,nr=`https://huggingface.co/ggml-org/models/resolve/main/tinyllamas`,rr=`270cba1bd5109f42d03350f60406024560464db173c0e387d91f0426d3bd256d`,ir=Pn({id:`agents`,title:`AI`,desc:`Coding agents and local models`,icon:{svg:`<path fill="currentColor" d="M10 3c.6 3.9 2.1 5.4 6 6-3.9.6-5.4 2.1-6 6-.6-3.9-2.1-5.4-6-6 3.9-.6 5.4-2.1 6-6Zm8 10c.3 1.95 1.05 2.7 3 3-1.95.3-2.7 1.05-3 3-.3-1.95-1.05-2.7-3-3 1.95-.3 2.7-1.05 3-3Z"/>`},colors:[`#f97316`,`#431407`]},[In,Zn,Fn,{id:`llama`,title:`llama.cpp`,desc:`A language model on the GPU: llama.cpp's Vulkan backend on this browser's WebGPU (guest Vulkan); a tiny story model (1.1 MiB) and llama.cpp (29 MiB) on first run`,icon:{svg:`<path d="M8.6 6.4 8.4 2.6Q8.5 1.6 9.3 2.2l1.3 3.4h1l.6-3.3q.4-.8 1 .1l.1 3.8q1.1.7 1.9 1.8l2.2 1.1q1 .5.6 1.6l-.4 1q-.4.7-1.2.5l-3-.6v9.9H8.2v-9.7q-1-1.2-.9-2.9.1-1.6 1.3-2.5Z"/><circle cx="12.2" cy="8.4" r=".8" fill="#ac162c"/>`},colors:[`#ac162c`,`#14532d`],needs:{net:!0,vk:!0},packages:{debian:[`libvulkan1`,`vulkan-tools`,`libgomp1`,`libssl3t64`,`curl`,`ca-certificates`]},terminal:`window`,files:{"llama.sh":{content:String.raw`#!/bin/bash
# llama.cpp with its Vulkan backend on guest Vulkan (kwvk: this page's
# WebGPU). Written by the unkernel launcher's llama.cpp app.
#   ./llama.sh                       stories260K (F32, 1.1 MiB): stories without end
#   TURNS=1 ./llama.sh               the same model continues what you type, a turn at a time
#   MODEL=stories15M ./llama.sh      F32, 94 MiB: better stories, slow on software WebGPU
#   MODEL=PATH.gguf ./llama.sh       any GGUF here, or MODEL=https://.../x.gguf
#   ./llama.sh ARGS...               more llama-completion arguments (-n 256, --temp 0)
set -e
VER=${Qn}
URL=${$n}
MURL_GH=${er}
SHA=${tr}
# Downloads try the page's mirror first: plain HTTP to mirror.unkernel.dev is
# answered by the page's fetch() (config.ts DEFAULT_ROUTES), not carried over
# the network relay; then the upstream itself. dl UPSTREAM MIRROR_PATH CURL_ARGS...
MIRROR=http://mirror.unkernel.dev
dl() {
	local up=$1 mp=$2
	shift 2
	curl "$@" "$MIRROR/$mp" || curl "$@" "$up"
}
DIR=$HOME/.local/share/llama.cpp/$VER
LOG=$PWD/llama.log
D='\033[90m' B='\033[1m' R='\033[31m' N='\033[0m'
say() { printf "$D%s$N\n" "$*"; }
die() { printf "$R%s$N\n" "$*" >&2; exit 1; }

# Guest Vulkan: the base's ICD, and a device named kwvk.
[ -e /usr/share/vulkan/icd.d/kw_icd.json ] || die "This guest has no kwvk ICD (/usr/share/vulkan/icd.d/kw_icd.json): the page's kernel bundle has no guest Vulkan."
# Twice: a program after a lost WebGPU device gets a new one.
for try in 1 2; do
	vi=$(vulkaninfo --summary 2>&1) || true
	dev=$(printf '%s\n' "$vi" | sed -n 's/^[[:space:]]*deviceName[[:space:]]*=[[:space:]]*//p' | head -n 1)
	case $dev in *kwvk*) break ;; esac
done
case $dev in
*kwvk*) say "Vulkan device: $dev" ;;
*)
	printf '%s\n' "$vi" | grep -a '^kwvk:' >&2 || true
	die "vulkaninfo names no kwvk device: turn on Guest Vulkan (Settings, Display and sound; it needs WebGPU), then run ./llama.sh again."
	;;
esac

# llama.cpp's release build, once.
if [ ! -x "$DIR/llama-completion" ]; then
	free=$(df -Pk "$HOME" | awk 'NR == 2 { print int($4 / 1024) }')
	[ "$free" -ge 120 ] || die "llama.cpp needs 120 MiB on the disk, $free MiB free."
	printf "$B%s$N\n" "Fetching llama.cpp $VER (Vulkan, arm64: 29 MiB, 77 MiB unpacked) from GitHub"
	rm -rf "$DIR.part" && mkdir -p "$DIR.part"
	dl "$URL" "$MURL_GH" -fL# -o "$DIR.part/llama.tar.gz"
	echo "$SHA  $DIR.part/llama.tar.gz" | sha256sum -c --quiet || { rm -rf "$DIR.part"; die "llama.cpp: wrong SHA-256, deleted"; }
	tar xzf "$DIR.part/llama.tar.gz" -C "$DIR.part" --strip-components=1
	rm "$DIR.part/llama.tar.gz" && mv "$DIR.part" "$DIR"
	say "llama.cpp $VER is in $DIR"
fi

# The model: the page fetched stories260K into models/; else get it here.
M=$MODEL
[ -n "$M" ] || M=stories260K
case $M in
stories260K) F=models/stories260K.gguf MURL=${nr}/stories260K.gguf MSHA=${rr} ;;
stories15M) F=models/stories15M.gguf MURL=${nr}/stories15M.gguf MSHA=61b50d457809a5194818fd22e6724b456cd7bb9a6264c52c8110684c53f3704a ;;
http://* | https://*) F=models/$(basename "$(printf %s "$M" | sed 's/[?#].*//')") MURL=$M MSHA= ;;
*) F=$M MURL= MSHA= ;;
esac
if [ ! -s "$F" ]; then
	[ -n "$MURL" ] || die "No model at $F"
	printf "$B%s$N\n" "Fetching $MURL"
	mkdir -p "$(dirname "$F")"
	curl -fL# -o "$F.part" "$MURL"
	[ -z "$MSHA" ] || echo "$MSHA  $F.part" | sha256sum -c --quiet || { rm -f "$F.part"; die "$F: wrong SHA-256, deleted"; }
	mv "$F.part" "$F"
fi

# A model with a chat template chats; one without continues your text.
if head -c 16777216 "$F" | grep -qa tokenizer.chat_template; then
	say "Chat with $F: type a message and press Enter."
	set -- -cnv -n 128 "$@"
elif [ -n "$TURNS" ]; then
	say "$F continues a story: it starts one, then whatever you type is added to it (Enter), up to 128 tokens a turn."
	set -- -no-cnv -i -n 128 -p "Once upon a time" --in-prefix ' ' "$@"
else
	# Without end: no token limit, the context shifted when it is full, and
	# the end-of-story token not taken, so one story follows another.
	say "$F writes stories without end, one after another (TURNS=1 ./llama.sh: you type and it continues, a turn at a time)."
	set -- -no-cnv -n -1 --context-shift --ignore-eos -p "Once upon a time" "$@"
fi
say "Ctrl-C quits and prints the speed (eval time: tokens per second); in a chat or with TURNS=1 it first stops a reply. The full log: llama.log"
# llama logs to stderr: the device, errors and the timings are shown, the rest stays in llama.log.
SHOW='kwvk|ggml_vulkan: [0-9]+ = |error|failed|abort|lost|load time|prompt eval time|eval time|Interrupted'
# (bash's own "Aborted" line goes to /dev/null: the hint below says more.)
exec 3>&2
set +e
{
	"$DIR/llama-completion" -m "$F" -ngl 99 -fit off -c 512 --temp 0.8 \
		--log-colors off --no-log-prefix --no-log-timestamps "$@" \
		2> >(trap '' INT; tee "$LOG" | grep --line-buffered -aE "$SHOW" >&3)
	st=$?
} 2>/dev/null
wait $! 2>/dev/null
set -e
case $st in
0 | 130) ;; # done, or quit with Ctrl-C
*)
	if grep -qaE 'pipeline creation failed|ErrorInvalidShaderNV|ErrorFeatureNotPresent' "$LOG"; then
		die "Hint: guest Vulkan refused one of this model's shaders (quantized types, or workgroups wider than this WebGPU allows); try an F32 model such as the default stories260K."
	elif grep -qa 'device lost' "$LOG"; then
		die "Hint: the WebGPU device was lost; run ./llama.sh again (it gets a new one)."
	fi
	die "llama-completion ended with status $st (llama.log has its log)."
	;;
esac
`,mode:493},README:`llama.cpp runs this model on the guest's Vulkan, which is this browser's WebGPU
(guest Vulkan in Options): every layer on the GPU (-ngl 99). stories260K is a
tiny F32 story model (1.1 MiB): expect odd children's stories, without end
until Ctrl-C. Quantized
models (q4_0, Q4_K_M ...) run too. More to try:
  MODEL=stories15M ./llama.sh           (F32, 94 MiB; slow on software WebGPU)
  MODEL=https://.../model-f32.gguf ./llama.sh
  TURNS=1 ./llama.sh                    (you type, it continues: 128 tokens a turn)
  ./llama.sh --temp 0 -n 64             (more llama-completion arguments)
  ~/.local/share/llama.cpp/b12674/llama-bench -m models/stories260K.gguf -ngl 99
`},downloads:[{url:`${nr}/stories260K.gguf`,sha256:rr,size:1185376,path:`models/stories260K.gguf`,cors:!0}],commands:[`cat README`,`./llama.sh`]},Kn]),ar=532;function or(){let e=nn.get().area.w||innerWidth;return e>=ar?``:` --force-device-scale-factor=${Math.max(.6,Math.floor(e/ar*20)/20)}`}var sr=Pn({id:`browsers`,title:`Browsers`,desc:`Web browsers in windows on the page`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M6 6.5h.01M8.5 6.5h.01"/><path d="M11 6.5h7"/></g>`},colors:[`#3b82f6`,`#172554`]},[{id:`chromium`,title:`Chromium`,desc:`The web browser, in a window on the page (a large install)`,icon:{svg:`<path d="M3.7 6.42A10 10 0 0 1 20.98 7.6H12a4.4 4.4 0 0 0-3.81 6.6Z"/><path opacity=".75" d="M20.98 7.6a10 10 0 0 1-9.66 14.38l4.49-7.78A4.4 4.4 0 0 0 12 7.6Z"/><path opacity=".5" d="M11.32 21.98A10 10 0 0 1 3.7 6.42l4.49 7.78a4.4 4.4 0 0 0 7.62 0Z"/><circle cx="12" cy="12" r="3.4"/>`},colors:[`#60a5fa`,`#1e3a8a`],needs:{net:!0,wayland:!0},packages:{debian:[`chromium`,`libegl1`,`libegl-mesa0`,`libva2`,`libva-drm2`,`fonts-liberation`,`dbus-daemon`]},get commands(){return[`dbus-run-session -- chromium --no-first-run --no-default-browser-check --disable-background-networking${or()}`]}},{id:`firefox`,title:`Firefox`,desc:`Mozilla's web browser (Debian's Firefox ESR), in a window on the page (a large install)`,icon:{svg:`<path d="M8.824 7.287c.008 0 .004 0 0 0zm-2.8-1.4c.006 0 .003 0 0 0zm16.754 2.161c-.505-1.215-1.53-2.528-2.333-2.943.654 1.283 1.033 2.57 1.177 3.53l.002.02c-1.314-3.278-3.544-4.6-5.366-7.477-.091-.147-.184-.292-.273-.446a3.545 3.545 0 01-.13-.24 2.118 2.118 0 01-.172-.46.03.03 0 00-.027-.03.038.038 0 00-.021 0l-.006.001a.037.037 0 00-.01.005L15.624 0c-2.585 1.515-3.657 4.168-3.932 5.856a6.197 6.197 0 00-2.305.587.297.297 0 00-.147.37c.057.162.24.24.396.17a5.622 5.622 0 012.008-.523l.067-.005a5.847 5.847 0 011.957.222l.095.03a5.816 5.816 0 01.616.228c.08.036.16.073.238.112l.107.055a5.835 5.835 0 01.368.211 5.953 5.953 0 012.034 2.104c-.62-.437-1.733-.868-2.803-.681 4.183 2.09 3.06 9.292-2.737 9.02a5.164 5.164 0 01-1.513-.292 4.42 4.42 0 01-.538-.232c-1.42-.735-2.593-2.121-2.74-3.806 0 0 .537-2 3.845-2 .357 0 1.38-.998 1.398-1.287-.005-.095-2.029-.9-2.817-1.677-.422-.416-.622-.616-.8-.767a3.47 3.47 0 00-.301-.227 5.388 5.388 0 01-.032-2.842c-1.195.544-2.124 1.403-2.8 2.163h-.006c-.46-.584-.428-2.51-.402-2.913-.006-.025-.343.176-.389.206-.406.29-.787.616-1.136.974-.397.403-.76.839-1.085 1.303a9.816 9.816 0 00-1.562 3.52c-.003.013-.11.487-.19 1.073-.013.09-.026.181-.037.272a7.8 7.8 0 00-.069.667l-.002.034-.023.387-.001.06C.386 18.795 5.593 24 12.016 24c5.752 0 10.527-4.176 11.463-9.661.02-.149.035-.298.052-.448.232-1.994-.025-4.09-.753-5.844z"/>`},colors:[`#ff7139`,`#592acb`],needs:{net:!0,wayland:!0},packages:{debian:[`firefox-esr`,`libegl1`,`libegl-mesa0`,`libgles2`]},waylandIds:[`firefox-esr`],commands:[`firefox-esr`]},{id:`ladybird`,title:`Ladybird`,desc:`The independent web browser (alpha), from its own apt repository, in a window on the page (a large install)`,icon:{svg:`<path fill="none" stroke="currentColor" stroke-width="40" stroke-linejoin="round" d="M512 512 L543.25 549.77 L574.05 585.96 L603.5 619.01 L631.15 647.34 L656.55 669.82 L679.04 685.11 L698.37 693.2 L714.11 693.2 L725.8 685.11 L733.44 669.82 L736.59 647.34 L735.69 619.01 L730.07 585.96 L720.41 549.77 L706.69 512 L689.16 474.23 L668.24 438.04 L644.19 404.99 L617.44 376.66 L588.89 354.18 L558.76 338.89 L527.74 330.8 L496.26 330.8 L465.24 338.89 L435.11 354.18 L406.56 376.66 L379.81 404.99 L355.76 438.04 L334.84 474.23 L317.31 512 L303.59 549.77 L293.93 585.96 L288.31 619.01 L287.41 647.34 L290.56 669.82 L298.2 685.11 L309.89 693.2 L325.63 693.2 L344.96 685.11 L367.45 669.82 L392.85 647.34 L420.5 619.01 L449.95 585.96 L480.75 549.77 L512 512 L543.25 474.23 L574.05 438.04 L603.5 404.99 L631.15 376.66 L656.55 354.18 L679.04 338.89 L698.37 330.8 L714.11 330.8 L725.8 338.89 L733.44 354.18 L736.59 376.66 L735.69 404.99 L730.07 438.04 L720.41 474.23 L706.69 512 L689.16 549.77 L668.24 585.96 L644.19 619.01 L617.44 647.34 L588.89 669.82 L558.76 685.11 L527.74 693.2 L496.26 693.2 L465.24 685.11 L435.11 669.82 L406.56 647.34 L379.81 619.01 L355.76 585.96 L334.84 549.77 L317.31 512 L303.59 474.23 L293.93 438.04 L288.31 404.99 L287.41 376.66 L290.56 354.18 L298.2 338.89 L309.89 330.8 L325.63 330.8 L344.96 338.89 L367.45 354.18 L392.85 376.66 L420.5 404.99 L449.95 438.04 L480.75 474.23Z"/>`,viewBox:`232 232 560 560`},colors:[`#8b5cf6`,`#2e1065`],needs:{net:!0,wayland:!0},packages:{debian:[`ladybird`]},files:{"/etc/apt/keyrings/ladybird.asc":`-----BEGIN PGP PUBLIC KEY BLOCK-----

mDMEauxrwhYJKwYBBAHaRw8BAQdAkkJ/Oge0qteCJrKRBi6LwGyvEQ1o+pll0Mq2
ppgtWBG0F0xhZHliaXJkIEFQVCByZXBvc2l0b3J5iK8EExYKAFcWIQRPPV3+ZOvZ
uzXVj73PnvcyTEsnrgUCauxsVBsUgAAAAAAEAA5tYW51MiwyLjUrMS4xMiwwLDMC
GwMFCwkIBwICIgIGFQoJCAsCBBYCAwECHgcCF4AACgkQz573MkxLJ64GtAD/cy4W
DaW5EkVxHxoT672gnwDJKb5In3N4Gn1sZzFC6zwA/0562Xq+ixRUqZYDQKC5ChxY
rAjURvwzxJLB/nSvi7sE
=WgFB
-----END PGP PUBLIC KEY BLOCK-----
`,"/etc/apt/sources.list.d/ladybird.sources":`Types: deb
URIs: http://apt.ladybird.org/
Suites: noble
Components: main
Signed-By: /etc/apt/keyrings/ladybird.asc
`},commands:[`echo 'Without a Vulkan device it paints on the CPU (a bar says so). GPU painting and WebGL on guest Vulkan (the WebGPU of this browser; on in Settings by default; untested with Ladybird): sudo apt-get install libvulkan1 libgles2. Where the page has no guest Vulkan, lavapipe (Vulkan in software, a large install): sudo apt-get install mesa-vulkan-drivers libgles2'`,`ladybird`]}]),cr={id:`thunar`,title:`Thunar`,desc:`Xfce's file manager, in a window on the page`,icon:{svg:`<path opacity=".7" d="M3 6a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.4.6L12 6h7a2 2 0 0 1 2 2v1H3Z"/><path d="M3 10.5h18V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>`},colors:[`#facc15`,`#a16207`],needs:{net:!0,wayland:!0},packages:{debian:[`thunar`,`dbus-daemon`,`librsvg2-common`]},commands:[`dbus-run-session -- thunar "$HOME"`]},lr={id:`l3afpad`,title:`l3afpad`,desc:`A small text editor, in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M6 2h7v6h6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1 9.5h10v1.6H7Zm0 3.4h10v1.6H7Zm0 3.4h6v1.6H7Z"/><path opacity=".6" d="M14.5 2 19 6.5h-4.5Z"/>`},colors:[`#84cc16`,`#365314`],needs:{net:!0,wayland:!0},packages:{debian:[`l3afpad`]},commands:[`l3afpad`]},ur={id:`galculator`,title:`Galculator`,desc:`A scientific calculator, in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1 2.5v4h8v-4ZM8 11v2h2v-2Zm3 0v2h2v-2Zm3 0v2h2v-2Zm-6 3.5v2h2v-2Zm3 0v2h2v-2Zm3 0V20h2v-5.5ZM8 18v2h2v-2Zm3 0v2h2v-2Z"/>`},colors:[`#a855f7`,`#3b0764`],needs:{net:!0,wayland:!0},packages:{debian:[`galculator`]},commands:[`galculator`]},dr=[`xwayland`,`x11-xserver-utils`,`libxcb-cursor0`,`libfontconfig1`,`libarchive-tools`],fr=[`xwayland`,`x11-xserver-utils`,`libdecor-0-plugin-1-cairo`],pr=`xwayland-satellite-0.8.3-1.fc43.aarch64.rpm`,mr=`e721c1efd1dee42f25763c3a132fc8d063cc3ae41c9ad6208683b30a19efb986`,hr=`https://kojipkgs.fedoraproject.org/packages/xwayland-satellite/0.8.3/1.fc43/data/signed/31645531/aarch64/${pr}`,gr=`.local/lib/xwayland-satellite`,_r=`/usr/lib/kw/xwayland-satellite`,vr={url:`http://mirrors.kernel.org/fedora/updates/43/Everything/aarch64/Packages/x/${pr}`,sha256:mr,size:1599853,path:`~/${gr}/${pr}`,unless:`[ -x ${_r} ] || [ -x ~/${gr}/xwayland-satellite ]`},yr=`[ -d /tmp/.X11-unix ] || $SUDO install -d -m 1777 /tmp/.X11-unix`,br=`#!/bin/sh
# Start X, then CLIENT with DISPLAY set and the toolkits sent to X; stop X
# when CLIENT ends (Ctrl-C in this terminal, or the client's own quit). X is
# xwayland-satellite (the image's ${_r}, else ~/${gr},
# taken out of Fedora's RPM the first time): each X window a window on the page; -g is ignored. With
# XWL_ROOTFUL=1 it is Xwayland rootful instead: one window on the page (WxH:
# -g, default 1024x700), whose window manager CLIENT brings (a desktop).
set -e
size=1024x700
[ "\${1-}" = -g ] && { size=$2; shift 2; }
[ -n "\${WAYLAND_DISPLAY:-}" ] || { echo "no Wayland session: X shows as windows in the unkernel page (wland)"; exit 1; }
sat=$HOME/${gr}
[ ! -x ${_r} ] || sat=${_r.slice(0,_r.lastIndexOf(`/`))}
if [ -z "\${XWL_ROOTFUL:-}" ] && [ ! -x "$sat/xwayland-satellite" ]; then
	mkdir -p "$sat"
	rpm=$sat/${pr}
	echo "${mr}  $rpm" | sha256sum -c --quiet 2>/dev/null ||
		curl -fL# -o "$rpm" ${hr} ||
		{ echo "xwayland-satellite: download failed"; exit 1; }
	echo "${mr}  $rpm" | sha256sum -c --quiet || { rm -f "$rpm"; echo "xwayland-satellite: wrong SHA-256, deleted"; exit 1; }
	bsdtar -xOf "$rpm" ./usr/bin/xwayland-satellite >"$sat/xwayland-satellite.part"
	chmod 755 "$sat/xwayland-satellite.part"
	mv "$sat/xwayland-satellite.part" "$sat/xwayland-satellite"
	rm -f "$rpm"
fi
n=1
while [ -e /tmp/.X11-unix/X$n ] || [ -e /tmp/.X$n-lock ]; do n=$((n + 1)); done
if [ -n "\${XWL_ROOTFUL:-}" ]; then
	log=\${XDG_RUNTIME_DIR:-/tmp}/xwayland.$n.log
	Xwayland :$n -geometry "$size" -decorate -shm -noreset -nolisten tcp >"$log" 2>&1 &
	where="in a window on the page"
else
	log=\${XDG_RUNTIME_DIR:-/tmp}/xwayland-satellite.$n.log
	# wland's scale-1 socket where the relay has one (--lodpi): X sees
	# logical pixels and the page upscales its windows on HiDPI.
	case $WAYLAND_DISPLAY in /*) wl=$WAYLAND_DISPLAY ;; *) wl=\${XDG_RUNTIME_DIR:-/tmp}/$WAYLAND_DISPLAY ;; esac
	[ -S "$wl-lodpi" ] && wl=$wl-lodpi || wl=$WAYLAND_DISPLAY
	WAYLAND_DISPLAY=$wl "$sat/xwayland-satellite" :$n >"$log" 2>&1 &
	where="each X window a window on the page (xwayland-satellite, log: $log)"
fi
x=$!
trap 'kill $x 2>/dev/null || true' EXIT
trap 'exit 130' INT TERM
i=0
until [ -S /tmp/.X11-unix/X$n ]; do
	kill -0 $x 2>/dev/null || { tail -n 40 "$log"; echo "X exited ($log)"; exit 1; }
	i=$((i + 1))
	[ $i -gt 150 ] && { echo "X did not start ($log)"; exit 1; }
	sleep 0.2
done
export DISPLAY=:$n SDL_VIDEODRIVER=x11 GDK_BACKEND=x11 QT_QPA_PLATFORM=xcb XDG_SESSION_TYPE=x11
unset WAYLAND_DISPLAY
# The root window's pointer is the kw layer's (its Xwayland wrapper).
[ -z "\${XWL_ROOTFUL:-}" ] || xsetroot -solid '#1e293b' || true
# HiDPI: on wland's scale-1 socket (above) X has logical pixels and this
# finds scale 1. Elsewhere satellite gives X the page's device pixels and
# publishes the output scale as Xft.dpi (96 x scale; none at scale 1) and
# in XSETTINGS (GTK takes it there; Xft apps, xterm -fa and Xaw3dXft's
# XPaint, from Xft.dpi). XWL_SCALE (rounded, at least 1; set it to
# override) is for the rest: the cursor's size here, Qt 5's switch, a
# client script's geometry.
if [ -z "\${XWL_ROOTFUL:-}" ] && [ -z "\${XWL_SCALE:-}" ]; then
	dpi=
	i=0
	while [ $i -lt 5 ]; do
		dpi=$(xrdb -query 2>/dev/null | sed -n 's/^Xft\\.dpi:[[:space:]]*//p')
		[ -n "$dpi" ] && break
		i=$((i + 1))
		sleep 0.2
	done
	XWL_SCALE=$(( (\${dpi:-96} + 48) / 96 ))
fi
XWL_SCALE=\${XWL_SCALE:-1}
[ "$XWL_SCALE" -ge 1 ] 2>/dev/null || XWL_SCALE=1
export XWL_SCALE XCURSOR_SIZE=$((24 * XWL_SCALE)) QT_AUTO_SCREEN_SCALE_FACTOR=1
if [ "$XWL_SCALE" -gt 1 ]; then
	echo "Xcursor.size: $XCURSOR_SIZE" | xrdb -nocpp -merge 2>/dev/null || true
	xsetroot -cursor_name left_ptr 2>/dev/null || true
fi
echo "$1 on X :$n, $where: Ctrl-C here stops it and X"
"$@"
`,xr={id:`x11`,title:`X11`,desc:`X apps (xterm, xclock, xeyes) as windows on the page, through Xwayland and xwayland-satellite`,icon:{svg:`<path d="M4 3h4l12 18h-4Z"/><path d="M18.6 3H20L5.4 21H4Z"/>`},colors:[`#f97316`,`#7c2d12`],needs:{net:!0,wayland:!0},packages:{debian:[...dr,`xterm`,`x11-apps`,`fonts-dejavu-core`,`fontconfig`]},waylandIds:[`org.freedesktop.Xwayland`],files:{"xwl.sh":{content:br,mode:493},"session.sh":{mode:493,content:`#!/bin/sh
# The X11 session: xclock and xeyes, then xterm in the foreground
# (closing it ends the session and X). xclock and xeyes know no DPI:
# their sizes are times XWL_SCALE (xwl.sh), xterm's font follows Xft.dpi.
s=\${XWL_SCALE:-1}
xclock -update 1 -geometry $((160 * s))x$((160 * s)) &
xeyes -geometry $((160 * s))x$((110 * s)) &
exec xterm -fa Monospace -fs 11 -bg '#0f172a' -fg '#e2e8f0' -geometry 80x24
`}},downloads:[vr],commands:[yr,`./xwl.sh ./session.sh`]},Sr={id:`xpaint`,title:`XPaint`,desc:`A classic X paint program in windows on the page, through Xwayland`,icon:{svg:`<path fill-rule="evenodd" d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.8-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2ZM7 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm3-4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm4 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm3 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"/>`},colors:[`#ec4899`,`#4c0519`],needs:{net:!0,wayland:!0},packages:{debian:[...dr,`xpaint`]},files:{"xwl.sh":{content:br,mode:493}},downloads:[vr],commands:[yr,`./xwl.sh xpaint`]},Cr=`~/.config/xfce4/xfconf/xfce-perchannel-xml`,wr=Pn({id:`desktop`,title:`Desktop`,desc:`GUI apps in windows on the page`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"/><rect x="3" y="9" width="14" height="12" rx="2"/><path d="M3 13h14"/></g>`},colors:[`#14b8a6`,`#134e4a`]},[cr,lr,ur,xr,{id:`xfce`,title:`Xfce`,desc:`The Xfce desktop in a window on the page, through Xwayland`,icon:{svg:`<path fill-rule="evenodd" d="M3 3h18a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v9h16V5Z"/><path d="M9 19.5h6V21H9Z"/>`},colors:[`#3b82f6`,`#1e3a8a`],needs:{net:!0,wayland:!0},packages:{debian:[...fr,`xfce4-session`,`xfwm4`,`xfce4-panel`,`xfdesktop4`,`xfce4-settings`,`xfce4-terminal`,`thunar`,`dbus-x11`,`librsvg2-common`,`fonts-dejavu-core`]},files:{"xwl.sh":{content:br,mode:493},"setup.sh":{mode:493,content:`#!/bin/sh
# Presets for Xfce's first start, each only where there is no such
# setting yet (Xfce keeps what you change there).
d=${Cr.replace(`~`,`$HOME`)}\nmkdir -p "$d"
[ -f "$d/xfce4-panel.xml" ] || cp /etc/xdg/xfce4/panel/default.xml "$d/xfce4-panel.xml"
[ -f "$d/xfwm4.xml" ] || cp xfwm4.xml "$d/"
[ -f "$d/xsettings.xml" ] || cp xsettings.xml "$d/"
`},"xfwm4.xml":`<?xml version="1.0" encoding="UTF-8"?>
<channel name="xfwm4" version="1.0">
  <property name="general" type="empty">
    <property name="use_compositing" type="bool" value="false"/>
  </property>
</channel>
`,"xsettings.xml":`<?xml version="1.0" encoding="UTF-8"?>
<channel name="xsettings" version="1.0">
  <property name="Net" type="empty">
    <property name="ThemeName" type="string" value="Adwaita-dark"/>
    <property name="IconThemeName" type="string" value="Adwaita"/>
  </property>
</channel>
`},commands:[yr,`./setup.sh`,`XWL_ROOTFUL=1 XDG_CURRENT_DESKTOP=XFCE ./xwl.sh -g 1280x800 dbus-run-session -- xfce4-session`]},Sr]),Tr={id:`doom`,title:`Doom`,desc:`DSDA-Doom with Freedoom (OpenGL, SDL2), in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M12 3.5c5 0 8.5 3.4 8.5 7.9 0 2.5-1 4.3-2.8 5.4v1.7H6.3v-1.7c-1.8-1.1-2.8-2.9-2.8-5.4C3.5 6.9 7 3.5 12 3.5ZM5.6 10.4l5 1.4-.4 2.2c-.2 1.1-1.2 1.9-2.4 1.9-1.4 0-2.4-1.1-2.4-2.5Zm12.8 0-5 1.4.4 2.2c.2 1.1 1.2 1.9 2.4 1.9 1.4 0 2.4-1.1 2.4-2.5ZM12 14.8l-1.3 2.3h2.6Z"/><path d="M6.6 19.2h3v3H7.6a1 1 0 0 1-1-1Zm3.9 0h3v3h-3Zm3.9 0h3v2a1 1 0 0 1-1 1h-2ZM5.4 6.6C3.6 5.2 3 3.3 3.4 1.2 4.6 2.9 6 3.8 7.8 4.3Zm13.2 0c1.8-1.4 2.4-3.3 2-5.4-1.2 1.7-2.6 2.6-4.4 3.1Z"/>`},colors:[`#dc2626`,`#451a03`],needs:{net:!0,wayland:!0},packages:{debian:[`dsda-doom`,`freedoom`,`libegl1`,`libegl-mesa0`,`libgl1-mesa-dri`]},files:{README:`Doom in unkernel: DSDA-Doom with Freedoom (Phase 1), in a window on this page,
drawn with OpenGL on the GPU when guest GL is on (Options).

  arrows  move            Ctrl   fire           Space  open doors
  Alt     strafe          Shift  run            Tab    map
  Esc     menu            Enter  select         mouse  turn (click to grab)

Arguments go to dsda-doom; try:
  /usr/games/dsda-doom -iwad freedoom2.wad -vidmode gl -geom 1024x768w
  /usr/games/dsda-doom -iwad freedoom1.wad -warp 1 1 -skill 3
  /usr/games/dsda-doom -vidmode 8      (the software renderer)
Settings and saves are in ~/.dsda-doom.
`},commands:[`cat README`,`echo 'Guest GL (Options) draws it on the GPU; without it Mesa draws in software, slowly'`,`/usr/games/dsda-doom -iwad freedoom1.wad -vidmode gl -geom 640x480w`]},Er={id:`glimmer`,title:`glimmer`,desc:`A small game on the guest's framebuffer, keyboard, mouse and sound`,icon:{svg:`<path d="M10 2c.6 6.1 3 8.4 9 9-6 .6-8.4 2.9-9 9-.6-6.1-3-8.4-9-9 6-.6 8.4-2.9 9-9Z"/><path opacity=".8" d="M19 13.5c.3 3 1.5 4.2 4 4.5-2.5.3-3.7 1.5-4 4.5-.3-3-1.5-4.2-4-4.5 2.5-.3 3.7-1.5 4-4.5Z"/><path opacity=".6" d="M19 1.5c.2 2 1 2.8 2.5 3-1.5.2-2.3 1-2.5 3-.2-2-1-2.8-2.5-3 1.5-.2 2.3-1 2.5-3Z"/>`},colors:[`#7c3aed`,`#ec4899`],needs:{display:!0},files:{README:`glimmer: a small game in every distro image (/usr/bin/glimmer, guest/src/glimmer.c).
It draws on /dev/fb0 (kwfb), reads the keyboard and mouse through evdev (kwinput)
and plays sound through ALSA when there is a sound card.

M or Tab mutes. The picture is in the Display window; this shell stays in its Terminal window.
Try: glimmer --test   (a fixed pattern, a test tone, and every input event printed)
`},commands:[`cat README`,`glimmer`]},Dr={id:`puzzles`,title:`Puzzles`,desc:`Simon Tatham's 40 small logic puzzles, in windows on the page`,icon:{svg:`<path fill-rule="evenodd" d="M3 3h18v18H3Zm2 2v4h4V5Zm5 0v4h4V5Zm5 0v4h4V5ZM5 10v4h4v-4Zm5 0v4h4v-4Zm5 0v4h4v-4ZM5 15v4h4v-4Zm5 0v4h4v-4Zm5 0v4h4v-4Z"/><path opacity=".7" d="M5 5h4v4H5Zm10 5h4v4h-4Zm-5 5h4v4h-4Z"/>`},colors:[`#06b6d4`,`#164e63`],needs:{net:!0,wayland:!0},packages:{debian:[`sgt-puzzles`]},files:{README:`40 puzzles, one command each (ls /usr/games/sgt-*). Try:
  sgt-net  sgt-loopy  sgt-untangle  sgt-solo  sgt-bridges  sgt-pattern
`},commands:[`cat README`,`/usr/games/sgt-mines`]},Or={id:`four-in-a-row`,title:`Four in a Row`,desc:`Connect four against the computer, in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm.4 4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm-12 4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm-12 4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Zm4 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z"/><path opacity=".6" d="M8.8 16a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0Zm4 0a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0Zm0-4a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0Zm4 4a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0Z"/>`},colors:[`#3b82f6`,`#1e3a8a`],needs:{net:!0,wayland:!0},packages:{debian:[`four-in-a-row`,`dbus-daemon`]},commands:[`dbus-run-session -- /usr/games/four-in-a-row`]},kr={id:`tali`,title:`Tali`,desc:`A dice game of poker hands, in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm.3 4.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0Zm8 0a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0Zm-4 4.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0Zm-4 4.5a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0Zm8 0a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0Z"/>`},colors:[`#10b981`,`#064e3b`],needs:{net:!0,wayland:!0},packages:{debian:[`tali`,`dbus-daemon`]},commands:[`dbus-run-session -- /usr/games/tali`]},Ar=`SDL_VIDEO_WAYLAND_ALLOW_LIBDECOR=1 SDL_VIDEO_WAYLAND_PREFER_LIBDECOR=1`,jr=[`libegl1`,`libegl-mesa0`,`libgl1-mesa-dri`,`libdecor-0-plugin-1-cairo`],Mr={id:`neverball`,title:`Neverball`,desc:`Tilt the floor, roll the ball to the goal (OpenGL, SDL2), in a window on the page`,icon:{svg:`<circle cx="11" cy="8" r="4.5"/><path opacity=".7" d="M2.5 17.5 19.5 12.5 21.5 15 4.5 20Z"/>`},colors:[`#38bdf8`,`#312e81`],needs:{net:!0,wayland:!0},packages:{debian:[`neverball`,...jr]},commands:[`echo 'Guest GL (Options) draws it on the GPU; without it Mesa draws in software, slowly'`,`[ -e ~/.neverball/neverballrc ] || { mkdir -p ~/.neverball && printf 'width 1280\\nheight 800\\n' >~/.neverball/neverballrc; }`,`${Ar} /usr/games/neverball`]},Nr={id:`armagetronad`,title:`Armagetron`,desc:`Light cycles in 3D against the computer (OpenGL), in a window on the page`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h7V8h9"/><path opacity=".6" d="M21 20h-6v-6H6V4"/></g><circle cx="20" cy="8" r="2"/><circle opacity=".6" cx="6" cy="3.5" r="2"/>`},colors:[`#f97316`,`#0f172a`],needs:{net:!0,wayland:!0},packages:{debian:[`armagetronad`,...jr]},waylandIds:[`armagetronad.real`],files:{"~/.armagetronad/var/autoexec.cfg":`ARMAGETRON_WINDOWSIZE 8
`},commands:[`echo 'Guest GL (Options) draws it on the GPU; without it Mesa draws in software, slowly'`,`${Ar} /usr/games/armagetronad -w`]},Pr={id:`blobby`,title:`Blobby Volley`,desc:`Beach volleyball between two blobs (OpenGL, SDL2), in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M6 21c-1.5 0-2-1-2-2.5C4 13 7.5 9 12 9s8 4 8 9.5c0 1.5-.5 2.5-2 2.5Zm2.9-7a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0Zm4 0a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0-2.2 0Z"/><circle opacity=".8" cx="17.5" cy="4.5" r="2.5"/>`},colors:[`#fbbf24`,`#0369a1`],needs:{net:!0,wayland:!0},packages:{debian:[`blobby`,...jr]},commands:[`echo 'Guest GL (Options) draws it on the GPU; without it Mesa draws in software, slowly'`,`${Ar} /usr/games/blobby`]},Fr={id:`openarena`,title:`OpenArena`,desc:`The Quake III-style arena shooter against bots (OpenGL, ioquake3), in a window on the page; a 449 MiB download`,icon:{svg:`<path fill-rule="evenodd" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14Z"/><path d="M11 1h2v6h-2Zm0 16h2v6h-2ZM1 11h6v2H1Zm16 0h6v2h-6Z"/><circle cx="12" cy="12" r="1.5"/>`},colors:[`#ea580c`,`#1c1917`],needs:{net:!0,wayland:!0},packages:{debian:[`openarena`,...jr]},waylandIds:[`ioquake3`],files:{README:`OpenArena: Single Player or Skirmish plays against bots. Online servers need
UDP, which the page's network does not carry. The mouse aims (click the
window to grab it), WASD moves, Space jumps, the mouse button fires, Esc is
the menu. Settings are in ~/.openarena.
`},commands:[`cat README`,`echo 'Guest GL (Options) draws it on the GPU; without it Mesa draws in software, slowly'`,`${Ar} /usr/games/openarena +set cl_renderer opengl1 +set r_fullscreen 0 +set r_mode -1 +set r_customwidth 1024 +set r_customheight 768`]},Ir=[`xserver-xorg-core`,`xserver-xorg-input-evdev`,`x11-xserver-utils`,`libgl1-mesa-dri`,`libglx-mesa0`],Lr=`#!/bin/sh
# Start X on /dev/dri/card0 (modesetting + glamor), run CLIENT on it
# (glxgears by default), and stop X when the client ends (Ctrl-C in this
# window, or the client's own quit). The client gets DISPLAY=:0, SDL and
# the toolkits sent to X instead of Wayland, and KW_X_SIZE (WxH).
set -e
stop() { [ -z "$follow" ] || kill "$follow" 2>/dev/null || true; sudo pkill -x Xorg 2>/dev/null || true; }
trap stop EXIT
trap 'exit 130' INT TERM
if [ ! -S /tmp/.X11-unix/X0 ]; then
	sudo sh -c 'Xorg :0 -config kw-kms.conf -nolisten tcp >/tmp/Xorg.kms.out 2>&1 &'
	i=0
	while [ ! -S /tmp/.X11-unix/X0 ]; do
		i=$((i + 1))
		[ $i -gt 120 ] && { echo "X did not start: /var/log/Xorg.0.log, /tmp/Xorg.kms.out"; exit 1; }
		sleep 0.5
	done
	sleep 1
fi
export DISPLAY=:0 SDL_VIDEODRIVER=x11 GDK_BACKEND=x11 QT_QPA_PLATFORM=xcb XDG_SESSION_TYPE=x11
unset WAYLAND_DISPLAY
# Follow the page's display size: X hears of a hotplug only from udev, which
# this guest does not have, so read the kernel's uevents and, on a drm
# hotplug, probe the outputs (a plain xrandr) and give each its preferred mode.
perl -MSocket -e '
socket(my $s, 16, SOCK_DGRAM, 15) or die "uevent socket: $!\\n";  # AF_NETLINK, NETLINK_KOBJECT_UEVENT
bind($s, pack("S S L L", 16, 0, 0, 1)) or die "uevent bind: $!\\n"; # the kernel group
while (defined recv($s, my $m, 8192, 0)) {
	my %e = map { split /=/, $_, 2 } grep { /=/ } split /\\0/, $m;
	next unless ($e{SUBSYSTEM} // "") eq "drm" && ($e{HOTPLUG} // "") eq "1";
	for my $o (map { /^(\\S+) connected/ ? $1 : () } \`xrandr\`) { system("xrandr", "--output", $o, "--auto") }
}' &
follow=$!
KW_X_SIZE=$(xrandr 2>/dev/null | sed -n 's/.* current \\([0-9]*\\) x \\([0-9]*\\),.*/\\1x\\2/p')
export KW_X_SIZE
grep -E 'glamor X acceleration|\\(EE\\) modeset' /var/log/Xorg.0.log || true
! command -v glxinfo >/dev/null || glxinfo -B | grep -E 'OpenGL renderer|OpenGL version|direct rendering' || true
echo "\${1:-glxgears} on X (\${KW_X_SIZE:-?}), in the Display window: Ctrl-C here stops it and X"
"\${@:-glxgears}"
`,Rr=`Minecraft: Java Edition through portablemc, on X in the Display window.
It runs Minecraft 1.16.5: guest GL is OpenGL 2.1 and 1.17 and later need 3.2.
Turn guest GL on first (Options); without it X has no DRM device to start on.

The first start downloads the game from Mojang (a few hundred MiB, ~/.minecraft)
and is slow: a JVM on an emulated CPU. Single player works offline; servers need
a signed-in account:

  ./x.sh ./mc.sh                     offline, player name "Player"
  MC_USER=Steve ./x.sh ./mc.sh       another name
  ./x.sh ./mc.sh -l you@example.com  sign in with your Microsoft account
  MC_VERSION=1.14.4 ./x.sh ./mc.sh   another version (1.13 to 1.16.5)
  MC_MEM=1536M ./x.sh ./mc.sh        the Java heap (default 1G; the page has 2 GiB)

Arguments to mc.sh go to "portablemc start". F11 toggles full screen, Esc is
the menu; Ctrl-C in this terminal stops the game and X.
`,zr=`#!/bin/sh
# Start Minecraft with portablemc: aarch64 LWJGL natives (--lwjgl), the
# system's Java, X's screen size (KW_X_SIZE, from x.sh).
set -e
# The venv's own entry point, not pipx's link in ~/.local/bin: an install cut
# short leaves the venv without either, which a plain pipx install then
# refuses to touch ("already seems to be installed"), hence --force.
PMC="\${PIPX_HOME:-$HOME/.local/share/pipx}/venvs/portablemc/bin/portablemc"
[ -x "$PMC" ] || pipx install --force "portablemc<5"   # 4.x: the CLI this script speaks
JAVA=$(readlink -f "$(command -v java)")
set -- --jvm "$JAVA" --jvm-args="-Xmx\${MC_MEM:-1G} -Xms512M" --lwjgl 3.3.1 \\
	\${KW_X_SIZE:+--resolution "$KW_X_SIZE"} "$@"
case " $* " in *" -l "*|*" --login "*) ;; *) set -- "$@" -u "\${MC_USER:-Player}" ;; esac
exec "$PMC" start "$@" "\${MC_VERSION:-1.16.5}"
`,Br={id:`minecraft`,title:`Minecraft`,desc:`Minecraft: Java Edition 1.16.5 through the portablemc launcher (OpenGL, OpenJDK), on X in the Display window`,icon:{svg:`<path d="M12 2 21 7l-9 5-9-5Z"/><path opacity=".75" d="M3 7l9 5v10l-9-5Z"/><path opacity=".5" d="M21 7v10l-9 5V12Z"/>`},colors:[`#65a30d`,`#422006`],needs:{display:!0,net:!0},packages:{debian:[`openjdk-21-jre`,`pipx`,...Ir]},files:{README:Rr,"x.sh":{content:Lr,mode:493},"mc.sh":{content:zr,mode:493}},commands:[`cat README`,`./x.sh ./mc.sh`]},Vr=`Steam: Valve's native arm64 Linux client, as windows on the page's desktop
(X through Xwayland and xwayland-satellite).
Experimental: Valve supports this client on its own hardware only, and its
games are x86 (below).

The first start downloads the client (110 MB, then about 660 MB that the
client fetches itself into ~/.local/share/Steam: have 2 GiB free on the disk)
and unpacks it for a few minutes; then it restarts and shows the sign-in
window. When that download gives up part way ("Steam needs to be online to
update"), steam.sh starts the client again, which goes on from there.
It is slow: the UI is a Chromium on an emulated CPU.

  ./xwl.sh ./steam.sh            start it (arguments go to the client)
  rm -rf ~/.local/share/Steam    start over from the download

Games are x86. Steam starts them through its FEX tool, which fails here (no
x86 root file system), so steam.sh replaces that tool's FEX with a script
that runs the game as it is, on box64 (untried; 32-bit games are box64's
weak side). The tool comes with the first game you start: that start fails,
and the replacement is made the next time Steam is started here. The
commands it ran are in /tmp/kw-fex-shim.log. Steam also lists "box64
(binfmt)" under a game's Properties, Compatibility, if it takes custom tools.

For feedback, what to look at and send:
  steam.log                                 the client's output of the last run
  ~/.steam/steam/logs/steamwebhelper.log    the UI's Chromium
  the xwayland-satellite log xwl.sh names when it starts
Ctrl-C in this terminal stops Steam and X.
`,Hr=`#!/bin/sh
# Start Valve's arm64 Steam client on the X display xwl.sh made: fetch the
# client binary on the first run, keep the ~/.steam links it asks for, and
# start it again whenever it exits with 42 (it updated itself).
set -e
[ "$(id -u)" != 0 ] || { echo "Steam does not run as root"; exit 1; }
here=$(pwd)
R=\${XDG_DATA_HOME:-$HOME/.local/share}/Steam
CDN=https://client-update.steamstatic.com
if [ ! -x "$R/steamrtarm64/steam" ]; then
	# The package's name changes with every client release: take it and its
	# SHA-256 from the manifest.
	echo "Reading $CDN/steam_client_linuxarm64"
	fh=$(curl -fsSL "$CDN/steam_client_linuxarm64" | awk -F'"' '
		$2 == "bins_linuxarm64_linuxarm64" { p = 1 }
		p && $2 == "file" { f = $4 }
		p && $2 == "sha2" { print f, $4; exit }')
	f=\${fh% *} h=\${fh#* }
	[ -n "$f" ] && [ "$f" != "$h" ] || { echo "the manifest names no bins_linuxarm64_linuxarm64 package"; exit 1; }
	echo "Downloading $f (about 110 MB)"
	curl -fL --retry 3 -o "$here/client.zip" "$CDN/$f"
	echo "$h  $here/client.zip" | sha256sum -c -
	mkdir -p "$R"
	unzip -o -q "$here/client.zip" steamrtarm64/steam -d "$R"
	chmod 755 "$R/steamrtarm64" "$R/steamrtarm64/steam"
	rm -f "$here/client.zip"
fi
mkdir -p "$HOME/.steam"
ln -sfn "$R" "$HOME/.steam/steam"
ln -sfn "$R" "$HOME/.steam/root"
ln -sfn "$R/linuxarm64" "$HOME/.steam/sdkarm64"
# What games are started with: the overlay is preloaded from bin32, bin64 and
# bin64/../steamrtarm64 (the client's x86 files are in ubuntu12_32 and
# ubuntu12_64, as on x86, where Valve's steam.sh makes these links).
ln -sfn "$R/ubuntu12_32" "$HOME/.steam/bin32"
ln -sfn "$R/ubuntu12_64" "$HOME/.steam/bin64"
ln -sfn "$R/linux32" "$HOME/.steam/sdk32"
ln -sfn "$R/linux64" "$HOME/.steam/sdk64"
# The box64 compatibility tool (README), where the client looks for such tools.
mkdir -p "$R/compatibilitytools.d/box64"
cp -p "$here"/box64/* "$R/compatibilitytools.d/box64/"
# Games on box64: Steam's FEX tool (it comes with the first game) starts
# usr/bin/FEX COMMAND...; put ./fex-shim there, which runs the command itself.
# Done again after Steam updated the tool.
fex=$R/steamapps/common/FEX-Emu/usr/bin/FEX
if [ -f "$fex" ] && [ "$(head -c 4 "$fex" | tail -c 3)" = ELF ]; then
	mv "$fex" "$fex.real"
	cp "$here/fex-shim" "$fex"
	chmod 755 "$fex"
	echo "Steam's FEX now hands games to box64 ($fex; the original is FEX.real)"
fi
# The client cannot read a CPU frequency here and says so on every start.
export CPU_MHZ=\${CPU_MHZ:-2000}
# steamwebhelper.sh pins the UI to CPUs 2 to 6 (taskset 0x7c), which fails on
# a machine with fewer than three: ./bin/taskset drops the mask then.
taskset 0x7c true 2>/dev/null || { echo "fewer than 3 CPUs: running the UI unpinned (./bin/taskset)"; PATH=$here/bin:$PATH; export PATH; }
echo "$(nproc) CPUs, $(awk '/MemTotal/ { printf "%d MiB RAM", $2 / 1024 }' /proc/meminfo), $(df -h --output=avail "$R" | tail -n 1 | tr -d ' ') free in $R"
log=$here/steam.log
: >"$log"
tries=0
cd "$R"
while :; do
	{ st=0; "$R/steamrtarm64/steam" "$@" || st=$?; echo $st >"$here/.status"; } 2>&1 | tee -a "$log"
	st=$(cat "$here/.status")
	if [ "$st" = 42 ]; then
		echo "Steam updated itself: starting it again" | tee -a "$log"
	elif [ "$st" != 0 ] && [ ! -e "$R/package/steam_client_linuxarm64.installed" ] && [ $tries -lt 8 ]; then
		# The client gives up on its first update when downloads fail
		# ("Repeatedly failed to download packages"); what it has is kept, so
		# another start goes on from there.
		tries=$((tries + 1))
		echo "Steam ended (status $st) before its first update was done: starting it again ($tries of 8)" | tee -a "$log"
		sleep 3
	else
		break
	fi
done
echo "Steam ended with status $st (the output is in $log)"
exit "$st"
`,Ur=`"compatibilitytools"
{
	"compat_tools"
	{
		"kw-box64"
		{
			"install_path" "."
			"display_name" "box64 (binfmt)"
			"from_oslist" "linux"
			"to_oslist" "linux"
		}
	}
}
`,Wr=`"manifest"
{
	"version" "2"
	"commandline" "/run %verb%"
}
`,Gr=`#!/bin/sh
# run VERB COMMAND...: Steam's verb (run, waitforexitandrun), then the game's
# command, which runs as it is: the kernel starts box64 for an x86 binary.
shift
exec "$@"
`,Kr=`#!/bin/sh
# FEX COMMAND...: in place of Steam's FEX (FEX.real, beside this), run the
# command as it is: the kernel starts box64 for an x86 binary (binfmt_misc).
echo "$(date +%T) $*" >>/tmp/kw-fex-shim.log
exec "$@"
`,qr=`#!/bin/sh
# taskset MASK COMMAND...: run COMMAND without pinning it (steam.sh puts this
# first in PATH where the machine lacks the CPUs Steam's mask names).
shift
exec "$@"
`,Jr={id:`steam`,title:`Steam`,desc:`Valve's native arm64 Steam client (experimental, unsupported by Valve), as windows on the page through Xwayland`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 20c-2-2.5 2-4 0-6.5s2-4 0-6.5"/><path d="M12 21c-2-2.5 2-4.5 0-7s2-4.5 0-7 1-3 0-4"/><path d="M17 20c-2-2.5 2-4 0-6.5s2-4 0-6.5"/></g>`},colors:[`#1b2838`,`#0b1220`],needs:{wayland:!0,net:!0},packages:{debian:[...dr,`curl`,`unzip`,`lsof`,`xdg-user-dirs`,`fonts-dejavu`,`libgtk2.0-0t64`,`libgdk-pixbuf-2.0-0`,`libglib2.0-0t64`,`libpango-1.0-0`,`libcairo2`,`libfreetype6`,`libatk1.0-0t64`,`libatk-bridge2.0-0t64`,`libatspi2.0-0t64`,`libibus-1.0-5`,`libcups2t64`,`libnm0`,`libnss3`,`libnspr4`,`libx11-6`,`libx11-xcb1`,`libxcb1`,`libxext6`,`libxi6`,`libxtst6`,`libxfixes3`,`libxrandr2`,`libxrender1`,`libxinerama1`,`libxcomposite1`,`libxdamage1`,`libxkbcommon0`,`libice6`,`libsm6`,`libgl1`,`libegl1`,`libgbm1`,`libdrm2`,`libvulkan1`,`mesa-vulkan-drivers`,`libva2`,`libvdpau1`,`libpipewire-0.3-0t64`,`libpulse0`,`libasound2t64`,`libopenal1`,`libsdl2-2.0-0`,`libsndfile1`,`libasyncns0`]},downloads:[vr],files:{README:Vr,"xwl.sh":{content:br,mode:493},"steam.sh":{content:Hr,mode:493},"bin/taskset":{content:qr,mode:493},"fex-shim":{content:Kr,mode:493},"box64/compatibilitytool.vdf":Ur,"box64/toolmanifest.vdf":Wr,"box64/run":{content:Gr,mode:493}},commands:[`cat README`,yr,`./xwl.sh ./steam.sh`]},Yr=`#!/bin/sh
# A BZFlag server on this guest's loopback, and the client joined to it
# with robots; the server stops with it. ROBOTS (default 4) robots.
/usr/games/bzfs -advertise NONE -j >bzfs.log 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT
sleep 2
/usr/games/bzflag -solo "\${ROBOTS:-4}" -window "\${KW_X_SIZE:-1024x768}" "$@" "$(id -un)@localhost"
`,Xr={id:`bzflag`,title:`BZFlag`,desc:`3D tank battles against robots (OpenGL), on X in the Display window`,icon:{svg:`<path d="M3 15h18l-2 4H5Z"/><path d="M7 11h8l1 3H6Z"/><path d="M14.5 11.5H21V13h-6.5Z"/><path d="M5 3h1.5v8H5Z"/><path opacity=".8" d="M6.5 3H12l-1.5 2L12 7H6.5Z"/>`},colors:[`#2563eb`,`#14532d`],needs:{display:!0,net:!0},packages:{debian:[`bzflag-client`,`bzflag-server`,...Ir]},files:{"x.sh":{content:Lr,mode:493},"play.sh":{content:Yr,mode:493},README:`BZFlag on X in the Display window (guest GL on: Options). Online servers need
UDP, which the page's network does not carry: ./play.sh runs a server here
(bzfs.log) and joins it with robots (ROBOTS=8 ./x.sh ./play.sh for more).
The mouse steers, its button fires, Tab jumps, Esc is the menu.
`},commands:[`cat README`,`./x.sh ./play.sh`]},Zr=`#!/bin/sh
# A Teeworlds server on this guest's loopback (no master server: the page's
# network has no UDP), and the client joined to it; the server stops with it.
/usr/games/teeworlds-server "sv_register 0" "sv_name unkernel" >server.log 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT
sleep 1
${Ar} /usr/games/teeworlds "gfx_fullscreen 0" "gfx_screen_width 1280" "gfx_screen_height 800" "connect localhost:8303" "$@"
`,Qr={id:`teeworlds`,title:`Teeworlds`,desc:`The 2D platform shooter (OpenGL, SDL2) on a local server, in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M12 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-1.5 5a1.5 2 0 1 0 0 4 1.5 2 0 0 0 0-4Zm4.5 0a1.5 2 0 1 0 0 4 1.5 2 0 0 0 0-4Z"/><ellipse cx="8" cy="20.5" rx="3.2" ry="1.6"/><ellipse cx="16" cy="20.5" rx="3.2" ry="1.6"/>`},colors:[`#65a30d`,`#164e63`],needs:{net:!0,wayland:!0},packages:{debian:[`teeworlds`,`teeworlds-server`,...jr]},files:{"play.sh":{content:Zr,mode:493},README:`Teeworlds has no bots, and its online servers need UDP, which the page's
network does not carry: ./play.sh runs a server here (server.log) and joins it.
A/D move, Space jumps, the mouse aims and fires, the right button hooks,
the wheel changes weapons, Esc is the menu.
`},commands:[`cat README`,`./play.sh`]},$r={id:`chromium-bsu`,title:`Chromium B.S.U.`,desc:`The top-down arcade space shooter (OpenGL, SDL2), in a window on the page`,icon:{svg:`<path d="M12 2l2.5 8 6.5 5.5V18l-6.5-2.2L13.5 20h-3l-1-4.2L3 18v-2.5L9.5 10Z"/><path opacity=".6" d="M5.5 9h1.5v4H5.5Zm11.5 0h1.5v4H17Z"/>`},colors:[`#0ea5e9`,`#1e1b4b`],needs:{net:!0,wayland:!0},packages:{debian:[`chromium-bsu`,...jr]},commands:[`echo 'The mouse flies the ship, its button fires, Esc is the menu'`,`${Ar} /usr/games/chromium-bsu --window --vidmode 3`]},ei={id:`extremetuxracer`,title:`Extreme Tux Racer`,desc:`Slide Tux down snowy slopes (OpenGL), on X in the Display window`,icon:{svg:`<path opacity=".65" d="M1 21 9 6l4.2 7.6L16 9l7 12Z"/><path d="M9 6l2.6 4.8-1.4-.9-1.2 1.6-1.3-1.6-1.3.9Zm7 3 1.9 3.1-1-.6-.9 1.1-.8-1Z"/>`},colors:[`#38bdf8`,`#1e3a8a`],needs:{display:!0,net:!0},packages:{debian:[`extremetuxracer`,...Ir]},files:{"x.sh":{content:Lr,mode:493}},commands:[`echo 'Extreme Tux Racer on X in the Display window (guest GL on: Options): the arrows steer, paddle and brake, Space jumps, Esc goes back'`,`./x.sh /usr/games/etr`]},ti={id:`lugaru`,title:`Lugaru`,desc:`3D fighting as a rabbit warrior (OpenGL, SDL2), in a window on the page`,icon:{svg:`<path d="M8.5 2C10 2 11 4.5 11 8v1.6a5.6 5.6 0 0 1 2 0V8c0-3.5 1-6 2.5-6S18 5 17 9l-.7 2.4A6.5 6.5 0 1 1 7.7 11.4L7 9C6 5 7 2 8.5 2Z"/>`},colors:[`#a16207`,`#1c1917`],needs:{net:!0,wayland:!0},packages:{debian:[`lugaru`,...jr]},commands:[`echo 'WASD moves, the mouse looks (click to grab it), Space jumps, Shift crouches, the button attacks'`,`${Ar} /usr/games/lugaru --windowed`]},ni=`<?xml version="1.0"?>
<stkconfig version="8">
    <Video enable_dynamic_lights="false" enable_high_definition_textures="2" max_texture_size="512" />
    <GFX light_scatter="false" geometry_level="1" particles-effecs="1" anisotropic="0" />
</stkconfig>
`,ri=`~/.config/supertuxkart/config-0.10/config.xml`,ii={id:`supertuxkart`,title:`SuperTuxKart`,desc:`Kart racing against the computer (OpenGL ES, SDL2), in a window on the page; a 680 MiB download`,icon:{svg:`<path opacity=".7" d="M2 15l1.5-3H9l1-2.5h4l1 2.5h5.5L22 15Z"/><circle opacity=".6" cx="12" cy="6" r="2.5"/><circle cx="6.5" cy="17.5" r="3"/><circle cx="17.5" cy="17.5" r="3"/>`},colors:[`#f59e0b`,`#1e40af`],needs:{net:!0,wayland:!0},packages:{debian:[`supertuxkart`,`libgles2`,...jr]},files:{README:`SuperTuxKart: Story Mode or Single Player races against the computer.
The arrows drive, Space fires an item, N is nitro, V drifts, B looks back,
Backspace rescues the kart, Esc is the menu. Guest GL (Options) draws it on
the GPU (OpenGL ES 3.0). It starts with light graphics settings (light.xml);
Options > Graphics raises them. The first start is the slowest: it compiles
shaders and caches textures in ~/.cache/supertuxkart. Settings are in
~/.config/supertuxkart.
`,"light.xml":ni},commands:[`cat README`,`[ -e ${ri} ] || install -D -m 644 light.xml ${ri}`,`echo 'Guest GL (Options) draws it on the GPU; without it Mesa draws in software, slowly'`,`${Ar} /usr/games/supertuxkart --windowed --screensize=1024x768`]},ai={id:`pinball`,title:`Pinball`,desc:`Emilia Pinball, a 3D table (OpenGL, SDL2), in a window on the page`,icon:{svg:`<circle cx="12" cy="7" r="3.5"/><path d="M2.5 15.2l1.1-1.6 7.6 4.8-.9 1.6Zm19 0-1.1-1.6-7.6 4.8.9 1.6Z"/>`},colors:[`#db2777`,`#3b0764`],needs:{net:!0,wayland:!0},packages:{debian:[`pinball`,...jr]},commands:[`echo 'Enter launches the ball, left and right Shift flip, Space nudges, Esc is the menu'`,`${Ar} /usr/games/pinball`]},oi={id:`foobillardplus`,title:`FooBillard++`,desc:`3D billiards: 8-ball, 9-ball, snooker, carom (OpenGL), in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path fill-rule="evenodd" d="M12 8.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm0 .8a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Zm0 2.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Zm0 .8a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"/>`},colors:[`#15803d`,`#052e16`],needs:{net:!0,wayland:!0},packages:{debian:[`foobillardplus`,...jr]},commands:[`${Ar} /usr/games/foobillardplus --geometry 1280x800`]},si=Pn({id:`games`,title:`Games`,desc:`Games on the guest's display and in windows`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7.5h10a4.5 4.5 0 0 1 4.3 5.8l-1 3.4a2.3 2.3 0 0 1-3.9.9l-1.9-2.1h-5l-1.9 2.1a2.3 2.3 0 0 1-3.9-.9l-1-3.4A4.5 4.5 0 0 1 7 7.5Z"/><path d="M8 10.5v3M6.5 12h3"/><path d="M15.5 11.2h.01M17.5 12.8h.01" stroke-width="2.6"/></g>`},colors:[`#f43f5e`,`#4c0519`]},[Tr,Br,Jr,Fr,Xr,Qr,$r,Er,Mr,Nr,ti,ii,ei,{id:`xmoto`,title:`X-Moto`,desc:`Motocross with real physics (OpenGL, SDL2), in a window on the page`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/></g><path d="M5 16l5-6h5l3.5 6.5-1.6.8-3.1-5.3H11l-4.4 5.2Z"/><path d="M13 6.5h3l1 3h-2Z"/>`},colors:[`#eab308`,`#7c2d12`],needs:{net:!0,wayland:!0},packages:{debian:[`xmoto`,...jr]},commands:[`echo 'Up accelerates, Down brakes, Left and Right lean, Space turns around, Esc is the menu'`,`${Ar} /usr/games/xmoto --windowed -res 1280x800`]},{id:`trigger-rally`,title:`Trigger Rally`,desc:`Rally driving against the clock (OpenGL), on X in the Display window`,icon:{svg:`<path fill-rule="evenodd" d="M3 15l2-5c.3-.6.8-1 1.5-1h9c.7 0 1.2.4 1.5 1l2 5v3h-2a2 2 0 0 1-4 0H9.5a2 2 0 0 1-4 0H3Zm4-4.5h4.5v3H6Zm6 0h4l1 3h-5Z"/>`},colors:[`#dc2626`,`#78350f`],needs:{display:!0,net:!0},packages:{debian:[`trigger-rally`,...Ir]},files:{"x.sh":{content:Lr,mode:493}},commands:[`echo 'Trigger Rally on X in the Display window (guest GL on: Options): the arrows drive, Space is the handbrake, Esc is the menu'`,`./x.sh /usr/games/trigger-rally`]},ai,oi,Pr,Dr,Or,kr]),ci={id:`kmscube`,title:`kmscube`,desc:`A spinning cube on the GPU: Mesa on /dev/dri, rendered through the browser's WebGL2`,icon:{svg:`<path d="M12 2 3 7v10l9 5 9-5V7Zm0 2.3 6.5 3.6L12 11.5 5.5 7.9ZM5 9.6l6 3.3v6.5l-6-3.3Zm14 0v6.5l-6 3.3v-6.5Z"/>`},colors:[`#0ea5e9`,`#6366f1`],needs:{display:!0,net:!0},packages:{debian:[`mesa-utils`,`kmscube`]},commands:[`eglinfo -B -p gbm | grep -E 'renderer|OpenGL ES profile version' || true`,`echo 'kmscube: any key stops it; the Environment tab has the Guest GL row'`,`kmscube`]},li={id:`glmark2`,title:`glmark2`,desc:`The OpenGL ES benchmark on the GPU (KMS on /dev/dri); frames above 60 a second are drawn but not shown`,icon:{svg:`<path d="M12 4a10 10 0 0 0-8.7 14.9l1.8-1A8 8 0 1 1 18.9 17.9l1.8 1A10 10 0 0 0 12 4Zm4.6 4.3-5.7 4a2 2 0 1 0 2.3 2.3Z"/>`},colors:[`#f59e0b`,`#dc2626`],needs:{display:!0,net:!0},packages:{debian:[`mesa-utils`,`glmark2-es2-drm`]},files:{README:`glmark2-es2-drm draws on /dev/dri/card0 (virtio-gpu) with Mesa's virgl driver.
  ./run.sh                       every scene (a key stops it)
  glmark2-es2-drm $V -b jellyfish  one scene (V is the visual below)
  glmark2-es2-drm $V --off-screen   without the 60 Hz page flips
The --visual-config works around glmark2 2023.01 picking RGB565 and then
refusing its own surface; do not pass -s or --fullscreen.
`},commands:[`cat README`,`eglinfo -B -p gbm | grep -E 'renderer' || true`,`glmark2-es2-drm --visual-config red=8:green=8:blue=8:alpha=0`]},ui={id:`xglamor`,title:`X + glamor`,desc:`X.Org with the modesetting driver and glamor on /dev/dri, and glxgears on the GPU`,icon:`X`,colors:[`#475569`,`#0f172a`],needs:{display:!0,net:!0},packages:{debian:[...Ir,`mesa-utils`]},files:{"start.sh":{content:Lr,mode:493},README:`./start.sh [CLIENT ARGS...] starts X on /dev/dri/card0 with glamor
(Xorg :0 -config kw-kms.conf, /etc/X11/kw-kms.conf) and runs CLIENT on it,
glxgears by default; X stops when the client does, and follows the
page's display size (xrandr) while it runs. Try, after
sudo apt-get install glmark2-x11 xterm:  ./start.sh glmark2   ./start.sh xterm
`},commands:[`cat README`,`./start.sh`]},di={id:`foot`,title:`foot`,desc:`A Wayland terminal in a window on the page: wland's compositor runs here, the app's pixels stay in guest memory (kwshm)`,icon:{svg:`<path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 4v12h16V7Zm2.3 3.3 1.4-1.4 3.6 3.6-3.6 3.6-1.4-1.4 2.2-2.2ZM12 15h6v2h-6Z"/>`},colors:[`#22c55e`,`#0f766e`],needs:{net:!0,wayland:!0},packages:{debian:[`foot`,`fonts-dejavu-core`,`fontconfig`]},files:{README:`Wayland apps open as windows on this page: just run them (foot). wland's relay
runs in the guest from boot (its log is $XDG_RUNTIME_DIR/wlandr.log) and every
shell has the session (echo $WAYLAND_DISPLAY says wayland-0). Where it is not
(a session saved before, a killed relay), wland CMD starts it and runs CMD.
The Dock's desktop tile (Ctrl-A w, ⌘J w on a Mac) switches between these windows and the
others; Alt+drag moves a window, Alt+F10 maximizes it. More to try:
  sudo apt-get install wl-clipboard wayland-utils
  wayland-info;  echo hi | wl-copy;  wl-paste
GTK 3 apps work too:
  sudo apt-get install --no-install-recommends l3afpad;  l3afpad
`},commands:[`cat README`,`foot`]},fi={id:`wlgl`,title:`GL windows`,desc:`Wayland GL apps in windows on the page: rendered on the GPU (guest GL), shown without a readback`,icon:{svg:`<path d="M8 3h2l.4 1.9 1.3.6 1.6-1.1 1.4 1.4-1.1 1.6.6 1.3L16 9v2l-1.9.4-.6 1.3 1.1 1.6-1.4 1.4-1.6-1.1-1.3.6L10 17H8l-.4-1.9-1.3-.6-1.6 1.1-1.4-1.4 1.1-1.6-.6-1.3L2 11V9l1.9-.4.6-1.3-1.1-1.6 1.4-1.4 1.6 1.1 1.3-.6Zm1 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17 14h1.4l.3 1.2.8.4 1-.7 1 1-.7 1 .4.8 1.2.3v1.4l-1.2.3-.4.8.7 1-1 1-1-.7-.8.4-.3 1.2H17l-.3-1.2-.8-.4-1 .7-1-1 .7-1-.4-.8-1.2-.3v-1.4l1.2-.3.4-.8-.7-1 1-1 1 .7.8-.4Zm.7 3a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"/>`},colors:[`#8b5cf6`,`#0f766e`],needs:{net:!0,wayland:!0},packages:{debian:[`mesa-utils`]},waylandIds:[`es2gears`],files:{README:`Wayland apps open as windows on this page (see the foot demo).
With guest GL on (Options), Mesa renders GL apps on the guest's virtio-gpu,
which is the page's WebGL2, and the page shows each frame from there: the
relay's log ($XDG_RUNTIME_DIR/wlandr.log) names the first buffer of each kind
(virtgpu: ... -> resource N). Without guest GL they render in software.
More to try:
  sudo apt-get install glmark2-es2-wayland;  glmark2-es2-wayland
  sudo apt-get install --no-install-recommends gtk-4-examples
  gtk4-widget-factory              (GTK 4 with its GL renderer)
`},commands:[`cat README`,`eglinfo -B -p wayland | grep -iE 'renderer|version' || true`,`es2gears_wayland`]},pi={id:`vkcube`,title:`vkcube`,desc:`Vulkan's spinning cube in a window on the page: the guest's Vulkan rendered on this browser's WebGPU (guest Vulkan)`,icon:{svg:`<path fill-rule="evenodd" d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7Zm0 2.3L6.2 7.9 12 11l5.8-3.1Zm-6.5 4.8v6.2l5.5 3V12.6Zm13 0-5.5 3v6.2l5.5-3Z"/>`},colors:[`#ac162c`,`#2e1065`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:[`libvulkan1`,`vulkan-tools`]},waylandIds:[`vkcube`],files:{README:`Vulkan in the guest runs on this browser's WebGPU (guest Vulkan, Options):
the base's ICD (/usr/lib/kw/libvulkan_kw.so) talks to the page over vsock.
vkcube draws into a Wayland window; its frames are read back from WebGPU.
More to try:
  vulkaninfo --summary
  vkcube --wsi wayland --c 300      (300 frames, then it exits)
`},commands:[`cat README`,`vulkaninfo --summary 2>/dev/null | grep -E 'deviceName|driverName|apiVersion' || true`,`vkcube --wsi wayland`]},mi={id:`vkmark`,title:`vkmark`,desc:`The Vulkan benchmark in a window on the page: its scenes rendered on this browser's WebGPU (guest Vulkan), with FPS per scene`,icon:{svg:`<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4.2 17a9 9 0 1 1 15.6 0M12 14l4-5"/><circle cx="12" cy="14" r="1.6"/>`},colors:[`#ac162c`,`#7c2d12`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:[`libvulkan1`,`vkmark`]},waylandIds:[`vkmark`],files:{README:`vkmark runs its scenes in a window, each for a few seconds, on the guest's
Vulkan (the page's WebGPU, guest Vulkan in Options); frames are read back.
More to try:
  vkmark --winsys wayland -b cube    (one scene)
  vkmark --list-scenes
`},commands:[`cat README`,`vkmark --winsys wayland`]},hi={id:`gtkvk`,title:`GTK on Vulkan`,desc:`GTK 4's demo with its Vulkan renderer in a window on the page, rendered on this browser's WebGPU (guest Vulkan)`,icon:{svg:`<path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 5h18v14H3zM3 9h18"/><path d="M12 11l3.5 2v3.6L12 18.6l-3.5-2V13Z"/>`},colors:[`#ac162c`,`#1e3a8a`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:[`libvulkan1`,`gtk-4-examples`]},waylandIds:[`org.gtk.Demo4`],files:{README:`gtk4-demo with GSK_RENDERER=vulkan: GTK 4 draws with Vulkan, which here is the
page's WebGPU (guest Vulkan in Options). More to try:
  GSK_RENDERER=vulkan gtk4-widget-factory
  GSK_RENDERER=vulkan GSK_DEBUG=renderer gtk4-demo   (says which renderer runs)
`},commands:[`cat README`,`GSK_RENDERER=vulkan gtk4-demo`]},gi=[`libvulkan1`,`vkd3d-demos`,...dr],_i=[vr],vi=Pn({id:`gl`,title:`Graphics`,desc:`OpenGL and Vulkan on the GPU, and Wayland windows`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><path d="M4 7.4 12 12l8-4.6M12 12v9.2"/></g>`},colors:[`#8b5cf6`,`#2e1065`]},[ci,li,ui,fi,pi,mi,hi,{id:`d3d12gears`,title:`D3D12 gears`,desc:`Direct3D 12's gears in a window on the page, no Wine: vkd3d's Vulkan rendered on this browser's WebGPU (guest Vulkan)`,icon:{svg:`<g fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9.2" stroke-width="3" stroke-dasharray="2.41 2.41"/><circle cx="12" cy="12" r="5.5" stroke-width="4.8"/></g>`},colors:[`#ac162c`,`#14532d`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:gi},files:{"xwl.sh":{content:br,mode:493},README:`A native Linux program written against Direct3D 12, no Wine: vkd3d turns
its Direct3D 12 into Vulkan, and the guest's Vulkan is this browser's WebGPU
(guest Vulkan, Options): D3D12 -> Vulkan -> WebGPU. It is an X11 program, on
Xwayland in a window on the page; its frames are read back from WebGPU.
At start-up kwvk prints a few lines saying a pipeline "cannot run on WebGPU"
(texel buffers, 1D-array storage images): vkd3d makes them up front and these
demos never use them, so they are expected. A device lost would be an error.
Esc quits, the arrow keys turn the gears. The other demo (the D3D12 triangle):
  ./xwl.sh vkd3d-triangle
`},downloads:_i,commands:[yr,`cat README`,`./xwl.sh vkd3d-gears`]},{id:`d3d12triangle`,title:`D3D12 triangle`,desc:`Direct3D 12's coloured triangle in a window on the page, no Wine: vkd3d's Vulkan rendered on this browser's WebGPU (guest Vulkan)`,icon:{svg:`<path opacity=".55" d="M12 5 19.8 18.5H4.2Z"/><circle cx="12" cy="5" r="2.3"/><circle cx="19.8" cy="18.5" r="2.3"/><circle cx="4.2" cy="18.5" r="2.3"/>`},colors:[`#ac162c`,`#134e4a`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:gi},files:{"xwl.sh":{content:br,mode:493},README:`A native Linux program written against Direct3D 12, no Wine: vkd3d turns
its Direct3D 12 into Vulkan, and the guest's Vulkan is this browser's WebGPU
(guest Vulkan, Options): D3D12 -> Vulkan -> WebGPU. It is an X11 program, on
Xwayland in a window on the page; its frames are read back from WebGPU.
At start-up kwvk prints a few lines saying a pipeline "cannot run on WebGPU"
(texel buffers, 1D-array storage images): vkd3d makes them up front and these
demos never use them, so they are expected. A device lost would be an error.
Esc quits. The other demo (the D3D12 gears):
  ./xwl.sh vkd3d-gears
`},downloads:_i,commands:[yr,`cat README`,`./xwl.sh vkd3d-triangle`]},di]),yi=`26.10`,bi=`ubuntu-base-${yi}-base-arm64.tar.gz`,xi=`https://cdimage.ubuntu.com/ubuntu-base/releases/${yi}/release/${bi}`,Si=`https://mirror.unkernel.dev/ubuntu/ubuntu-base/releases/${yi}/release/${bi}`,Ci=`8b7ea4ed71a92873f7f4e260a3defe0d9ed85cb69c0155b12414208f79fa0f2d`,wi=36245313,Ti=`if mountpoint -q /data; then R=/data/ubuntu; else R=/var/lib/ubuntu; fi`,Ei=`[ "$(od -An -tx1 -j18 -N2 "$R/usr/bin/bash" 2>/dev/null | tr -d " \\n")" = b700 ]`,Di={id:`ubuntu`,title:`Ubuntu`,desc:`Ubuntu 26.10, fetched from cdimage.ubuntu.com and run in a chroot: glibc, bash, dpkg and apt`,icon:{svg:`<circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" stroke-width="2.4"/><g stroke="#c34113" stroke-width="1.6"><circle cx="20.6" cy="12" r="2.6"/><circle cx="7.7" cy="19.45" r="2.6"/><circle cx="7.7" cy="4.55" r="2.6"/></g>`},colors:[`#e95420`,`#5e2750`],needs:{net:!0},files:{"ubuntu.sh":{content:String.raw`#!/bin/sh
# Ubuntu Base 26.10 arm64 from cdimage.ubuntu.com, in a chroot on this
# guest (Alpine or Debian). Written by the unkernel launcher's Ubuntu demo.
# Run it as root (sudo ./ubuntu.sh): it unpacks a root file system, mounts
# and chroots.
set -e
[ "$(id -u)" = 0 ] || { echo "ubuntu.sh: run it as root: sudo ./ubuntu.sh" >&2; exit 1; }
NAME=${bi}
URL=${xi}
SHA256=${Ci}
B='\033[1m' D='\033[90m' N='\033[0m'
GUEST=$(. /etc/os-release && echo "$NAME")

if mountpoint -q /data; then
	R=/data/ubuntu WHERE="on the data disk, kept across reboots"
else
	R=/var/lib/ubuntu WHERE="in memory, gone at power off (no data disk)"
fi

# A tree of another architecture (a riscv64 guest's): start over.
if [ -e "$R/usr/bin/bash" ] && ! ${Ei}; then
	printf "$D%s$N\n" "$R holds Ubuntu for another architecture: deleting it"
	rm -rf "$R"
fi

if [ ! -x "$R/usr/bin/bash" ]; then
	if [ -f "$NAME" ]; then
		printf "$D%s$N\n" "Extracting $NAME (fetched by the page) into $R"
		fetch() { cat "$NAME"; }
	else
		printf "$D%s$N\n" "Fetching $NAME (35 MB) from cdimage.ubuntu.com into $R"
		if command -v wget >/dev/null; then
			fetch() { wget -O - "$URL"; }
		else
			fetch() { curl -fL "$URL"; }
		fi
	fi
	rm -rf "$R.tmp" sum.fifo sum.txt
	mkdir -p "$R.tmp"
	mkfifo sum.fifo
	sha256sum < sum.fifo > sum.txt &
	sum=$!
	status=0
	fetch | tee sum.fifo | tar -xzf - -C "$R.tmp" || status=$?
	wait $sum || true
	got=$(cut -d' ' -f1 sum.txt 2>/dev/null || true)
	rm -f sum.fifo sum.txt
	if [ $status -ne 0 ] || [ "$got" != "$SHA256" ]; then
		rm -rf "$R.tmp" "$NAME"
		echo "ubuntu.sh: download or extraction failed (sha256 $got, tar exit $status)" >&2
		exit 1
	fi
	# The console starts as "linux"; the page's terminal is xterm-compatible.
	printf '%s\n' 'case $TERM in linux|vt102|"") export TERM=xterm-256color ;; esac' > "$R.tmp/etc/profile.d/kw-term.sh"
	mv "$R.tmp" "$R"
	rm -f "$NAME"
fi

# The guest's DNS server, inside.
if [ -e /etc/resolv.conf ]; then
	rm -f "$R/etc/resolv.conf"
	cp /etc/resolv.conf "$R/etc/resolv.conf"
fi

# Home: the guest's /root, bind-mounted below. Ubuntu's .bashrc is copied
# in when there is none. bash's login reads ~/.bash_profile, else
# ~/.profile: Debian's ~/.profile sources ~/.bashrc already (and a
# ~/.bash_profile would hide it from Debian's bash), Alpine's sh reads only
# ~/.profile, so there a ~/.bash_profile gives Ubuntu's bash its setup.
[ -e /root/.bashrc ] || cp "$R/root/.bashrc" /root/.bashrc
[ -e /root/.bash_profile ] || grep -qs bashrc /root/.profile ||
	printf '%s\n' "# bash login shells (the Ubuntu demo); Alpine's sh reads ~/.profile instead." \
		'[ -f ~/.bashrc ] && . ~/.bashrc' > /root/.bash_profile

. "$R/etc/os-release"
printf "\n$B%s$N\n" "$PRETTY_NAME (arm64, from cdimage.ubuntu.com) in a chroot on the $GUEST guest"
printf "$D%s$N\n" "Root: $R, $WHERE; home: /root, shared with $GUEST's root." \
	"Try: cat /etc/os-release; ldd --version; apt-get update && apt-get install -y htop" \
	"(apt-get update reads about 20 MB of indexes). exit returns to $GUEST."

# A private mount namespace: the mounts go away when the shell exits.
exec unshare -m /bin/sh -c '
set -e
R=$1
mount --make-rprivate /
mount -t proc proc "$R/proc"
mount -t sysfs sysfs "$R/sys"
mount -o rbind /dev "$R/dev"
mount -t tmpfs -o mode=755 tmpfs "$R/run"
mount -t tmpfs -o mode=1777 tmpfs "$R/tmp"
mount -o bind /root "$R/root"
exec chroot "$R" /usr/bin/env -i HOME=/root TERM="$TERM" LANG=C.UTF-8 \
	PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin \
	/bin/bash -c "cd /root && exec bash -l"
' sh "$R"
`,mode:493}},downloads:[{url:Si,cors:!0,sha256:Ci,size:wi,path:bi,unless:`${Ti}; ${Ei}`}],commands:[`$SUDO ./ubuntu.sh`]},Oi={id:`docker`,title:`Docker`,desc:`Docker's hello-world container, with Docker installed and started on first use (Debian)`,icon:{svg:`<path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51q-.508.001-1.01.087c-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199l-.226.327c-.284.438-.49.922-.612 1.43c-.23.97-.09 1.882.403 2.661c-.595.332-1.55.413-1.744.42H.751a.75.75 0 0 0-.75.748a11.4 11.4 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124c1.18.723 3.1 1.137 5.275 1.137a15.7 15.7 0 0 0 2.93-.266a12.3 12.3 0 0 0 3.823-1.389a10.5 10.5 0 0 0 2.61-2.136c1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009c.309-.293.55-.65.707-1.046l.098-.288Z"/>`},colors:[`#1d63ed`,`#0b2a6b`],needs:{net:!0},packages:{debian:[]},commands:[`echo 'The first run installs Docker (about 45 MB) and starts it. Then try: docker run --rm -it alpine'`,`docker run --rm hello-world`]},ki=`v1.37.2+k3s1`,Ai=`k3s-io/k3s/releases/download/${encodeURIComponent(ki)}/k3s-arm64`,ji=`a779ccf1e5e2e33a62f5a29c2f1c0bbf99431e100579d4c10f0aa0742a6aa84b`,Mi=73990306,Ni=30080,Pi=`# The Kubernetes app's sample: nginx, one pod, and a Service that every
# node serves on port ${Ni} (NodePort). kubectl apply -f sample.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: hello
  labels: { app: hello }
spec:
  replicas: 1
  selector:
    matchLabels: { app: hello }
  template:
    metadata:
      labels: { app: hello }
    spec:
      containers:
        - name: nginx
          image: nginx:alpine
          ports: [{ containerPort: 80 }]
---
apiVersion: v1
kind: Service
metadata:
  name: hello
spec:
  type: NodePort
  selector: { app: hello }
  ports: [{ port: 80, targetPort: 80, nodePort: ${Ni} }]
`,Fi={id:`k3s`,title:`Kubernetes`,desc:`k3s in the guest: run a single-node cluster with a sample nginx Service, or join a cluster as a node (Debian, 2 or more CPUs)`,icon:{svg:`<path d="M10.204 14.35l.007.01-.999 2.413a5.171 5.171 0 0 1-2.075-2.597l2.578-.437.004.005a.44.44 0 0 1 .484.606zm-.833-2.129a.44.44 0 0 0 .173-.756l.002-.011L7.585 9.7a5.143 5.143 0 0 0-.73 3.255l2.514-.725.002-.009zm1.145-1.98a.44.44 0 0 0 .699-.337l.01-.005.15-2.62a5.144 5.144 0 0 0-3.01 1.442l2.147 1.523.004-.002zm.76 2.75l.723.349.722-.347.18-.78-.5-.623h-.804l-.5.623.179.779zm1.5-3.095a.44.44 0 0 0 .7.336l.008.003 2.134-1.513a5.188 5.188 0 0 0-2.992-1.442l.148 2.615.002.001zm10.876 5.97l-5.773 7.181a1.6 1.6 0 0 1-1.248.594l-9.261.003a1.6 1.6 0 0 1-1.247-.596l-5.776-7.18a1.583 1.583 0 0 1-.307-1.34L2.1 5.573c.108-.47.425-.864.863-1.073L11.305.513a1.606 1.606 0 0 1 1.385 0l8.345 3.985c.438.209.755.604.863 1.073l2.062 8.955c.108.47-.005.963-.308 1.34zm-3.289-2.057c-.042-.01-.103-.026-.145-.034-.174-.033-.315-.025-.479-.038-.35-.037-.638-.067-.895-.148-.105-.04-.18-.165-.216-.216l-.201-.059a6.45 6.45 0 0 0-.105-2.332 6.465 6.465 0 0 0-.936-2.163c.052-.047.15-.133.177-.159.008-.09.001-.183.094-.282.197-.185.444-.338.743-.522.142-.084.273-.137.415-.242.032-.024.076-.062.11-.089.24-.191.295-.52.123-.736-.172-.216-.506-.236-.745-.045-.034.027-.08.062-.111.088-.134.116-.217.23-.33.35-.246.25-.45.458-.673.609-.097.056-.239.037-.303.033l-.19.135a6.545 6.545 0 0 0-4.146-2.003l-.012-.223c-.065-.062-.143-.115-.163-.25-.022-.268.015-.557.057-.905.023-.163.061-.298.068-.475.001-.04-.001-.099-.001-.142 0-.306-.224-.555-.5-.555-.275 0-.499.249-.499.555l.001.014c0 .041-.002.092 0 .128.006.177.044.312.067.475.042.348.078.637.056.906a.545.545 0 0 1-.162.258l-.012.211a6.424 6.424 0 0 0-4.166 2.003 8.373 8.373 0 0 1-.18-.128c-.09.012-.18.04-.297-.029-.223-.15-.427-.358-.673-.608-.113-.12-.195-.234-.329-.349-.03-.026-.077-.062-.111-.088a.594.594 0 0 0-.348-.132.481.481 0 0 0-.398.176c-.172.216-.117.546.123.737l.007.005.104.083c.142.105.272.159.414.242.299.185.546.338.743.522.076.082.09.226.1.288l.16.143a6.462 6.462 0 0 0-1.02 4.506l-.208.06c-.055.072-.133.184-.215.217-.257.081-.546.11-.895.147-.164.014-.305.006-.48.039-.037.007-.09.02-.133.03l-.004.002-.007.002c-.295.071-.484.342-.423.608.061.267.349.429.645.365l.007-.001.01-.003.129-.029c.17-.046.294-.113.448-.172.33-.118.604-.217.87-.256.112-.009.23.069.288.101l.217-.037a6.5 6.5 0 0 0 2.88 3.596l-.09.218c.033.084.069.199.044.282-.097.252-.263.517-.452.813-.091.136-.185.242-.268.399-.02.037-.045.095-.064.134-.128.275-.034.591.213.71.248.12.556-.007.69-.282v-.002c.02-.039.046-.09.062-.127.07-.162.094-.301.144-.458.132-.332.205-.68.387-.897.05-.06.13-.082.215-.105l.113-.205a6.453 6.453 0 0 0 4.609.012l.106.192c.086.028.18.042.256.155.136.232.229.507.342.84.05.156.074.295.145.457.016.037.043.09.062.129.133.276.442.402.69.282.247-.118.341-.435.213-.71-.02-.039-.045-.096-.065-.134-.083-.156-.177-.261-.268-.398-.19-.296-.346-.541-.443-.793-.04-.13.007-.21.038-.294-.018-.022-.059-.144-.083-.202a6.499 6.499 0 0 0 2.88-3.622c.064.01.176.03.213.038.075-.05.144-.114.28-.104.266.039.54.138.87.256.154.06.277.128.448.173.036.01.088.019.13.028l.009.003.007.001c.297.064.584-.098.645-.365.06-.266-.128-.537-.423-.608zM16.4 9.701l-1.95 1.746v.005a.44.44 0 0 0 .173.757l.003.01 2.526.728a5.199 5.199 0 0 0-.108-1.674A5.208 5.208 0 0 0 16.4 9.7zm-4.013 5.325a.437.437 0 0 0-.404-.232.44.44 0 0 0-.372.233h-.002l-1.268 2.292a5.164 5.164 0 0 0 3.326.003l-1.27-2.296h-.01zm1.888-1.293a.44.44 0 0 0-.27.036.44.44 0 0 0-.214.572l-.003.004 1.01 2.438a5.15 5.15 0 0 0 2.081-2.615l-2.6-.44-.004.005z"/>`},colors:[`#326ce5`,`#1a3a7a`],needs:{net:!0,cpus:2},terminal:`window`,packages:{debian:[]},files:{"k8s.sh":{content:String.raw`#!/bin/sh
# Kubernetes (k3s ${ki}) in this guest. Written by the unkernel launcher's
# Kubernetes app.
#   ./k8s.sh               the menu: run a node, or join a cluster
#   ./k8s.sh server        start a single-node cluster (k3s server)
#   ./k8s.sh join URL TOKEN [k3s agent options]  join a cluster as an agent
#   ./k8s.sh sample        deploy sample.yaml and open it in the Browser
#   ./k8s.sh status        the nodes, pods and services
#   ./k8s.sh stop          stop k3s and its containers
# k3s runs in the background; its log is /var/log/k3s.log.
cd "$(dirname "$0")"
if [ "$(id -u)" != 0 ] && command -v sudo >/dev/null 2>&1; then SUDO=sudo; else SUDO=; fi
B='\033[1m' D='\033[90m' G='\033[32m' Y='\033[33m' R='\033[31m' N='\033[0m'
say() { printf "$B%s$N\n" "$*"; }
note() { printf "$D%s$N\n" "$*"; }
warn() { printf "$Y%s$N\n" "$*"; }
die() { printf "$R%s$N\n" "$*" >&2; exit 1; }
LOG=/var/log/k3s.log
DATA=/var/lib/rancher/k3s
export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
PORT=${Ni}

# k3s needs the cpuset controller, which only the SMP kernel has.
grep -qw cpuset /sys/fs/cgroup/cgroup.controllers 2>/dev/null ||
	die "k3s needs 2 or more CPUs (the SMP kernel, with the cpuset cgroup controller). Set CPUs in Settings, Machine, then Reboot."

install_k3s() {
	[ -x /usr/local/bin/k3s ] && return
	if ! echo "${ji}  k3s" | sha256sum -c --quiet 2>/dev/null; then
		say "Fetching k3s ${ki} (arm64, 71 MiB)"
		rm -f k3s
		# The page's mirror first (plain HTTP, answered by the page), then GitHub.
		curl -fsL -o k3s "http://mirror.unkernel.dev/github/${Ai}" 2>/dev/null || curl -fL# -o k3s "https://github.com/${Ai}"
		echo "${ji}  k3s" | sha256sum -c --quiet || { rm -f k3s; die "k3s: wrong SHA-256, deleted"; }
	fi
	$SUDO install -m 755 k3s /usr/local/bin/k3s && rm -f k3s
}

# The data directory on a file system overlayfs can stack on: the data disk,
# else a tmpfs (gone at the next boot, with the cluster).
data_dir() {
	[ -e $DATA ] && return
	$SUDO mkdir -p /var/lib/rancher
	if grep -qx 'upper=data' /run/kw-base 2>/dev/null && mountpoint -q /data; then
		d=/data/distros/$(cat /usr/lib/kw-distro 2>/dev/null || echo debian)/k3s
		$SUDO mkdir -p "$d" && $SUDO ln -sfn "$d" $DATA
	else
		warn "No data disk: the cluster lives in memory until the next boot."
		$SUDO mkdir -p $DATA && $SUDO mount -t tmpfs -o mode=755 kw-k3s $DATA
	fi
}

# kubectl and crictl from k3s's unpacked data directory (see the app's notes).
links() {
	for c in kubectl crictl; do
		[ -e /usr/local/bin/$c ] || $SUDO ln -s $DATA/data/current/bin/$c /usr/local/bin/$c
	done
}

# What k3s runs as here: server, agent, or nothing (k3s names its process
# k3s-server or k3s-agent once it has unpacked itself).
mode() {
	if pgrep -x k3s-server >/dev/null || pgrep -f '^/usr/local/bin/k3s server' >/dev/null; then echo server
	elif pgrep -x k3s-agent >/dev/null || pgrep -f '^/usr/local/bin/k3s agent' >/dev/null; then echo agent; fi
}

# k3s in a session of its own, so it outlives this window.
start() {
	install_k3s
	data_dir
	note "$ sudo k3s $(echo "$*" | sed 's/--token [^ ]*/--token .../') >> $LOG"
	LOG0=$(stat -c %s $LOG 2>/dev/null || echo 0)
	$SUDO setsid -f sh -c 'exec "$0" "$@" >>'$LOG' 2>&1 </dev/null' /usr/local/bin/k3s "$@"
	T0=$(date +%s)
	sleep 1
}

# Waits for this node to be Ready, showing the time and what k3s does.
wait_ready() {
	name=$1
	say "Waiting for the node to be Ready (the guest's CPU is emulated: a minute or more; the first start also unpacks k3s)"
	while :; do
		t=$(( $(date +%s) - T0 ))
		if [ -e $KUBECONFIG ] && [ -x $DATA/data/current/bin/kubectl ] &&
			$DATA/data/current/bin/kubectl get node "$name" -o 'jsonpath={.status.conditions[?(@.type=="Ready")].status}' 2>/dev/null | grep -qx True; then
			printf "\r\033[K"; printf "$G%s$N\n" "Node $name is Ready after $t s."
			return 0
		fi
		[ -n "$(mode)" ] || { printf "\n"; tail -n 15 $LOG; die "k3s stopped after $t s; its log is $LOG"; }
		last=$(tail -n 1 $LOG 2>/dev/null | sed 's/^time="[^"]*" //; s/^[IWE][0-9]* [0-9:.]* *[0-9]* //' | cut -c1-$(( $(tput cols 2>/dev/null || echo 80) - 12 )))
		printf "\r\033[K$D%4ss %s$N" "$t" "$last"
		sleep 2
	done
}

show() {
	say "Nodes"; kubectl get nodes
	say "Pods"; kubectl get pods -A
	if kubectl get svc hello >/dev/null 2>&1; then say "Sample"; kubectl get deploy,svc hello; fi
}

server() {
	if [ "$(mode)" = agent ]; then die "k3s runs as an agent here; ./k8s.sh stop first."; fi
	if [ -z "$(mode)" ]; then
		say "Starting a single-node cluster"
		start server --write-kubeconfig-mode 644 --node-name unkernel \
			--disable traefik,servicelb,metrics-server,local-storage,gateway-api-crd
		wait_ready unkernel || return 1
		links
		mkdir -p ~/.kube && cp $KUBECONFIG ~/.kube/config
		say "Waiting for CoreDNS (its image is pulled first)"
		# k3s applies its manifests a few seconds after the node is Ready.
		i=0; until kubectl -n kube-system get deploy/coredns >/dev/null 2>&1 || [ $i -ge 60 ]; do sleep 2; i=$((i + 1)); done
		kubectl -n kube-system rollout status deploy/coredns --timeout=600s || warn "CoreDNS is not ready yet; kubectl get pods -A shows why."
		note "Up in $(( $(date +%s) - T0 )) s."
	fi
	links
	show
}

sample() {
	[ "$(mode)" = server ] || die "No cluster here: run a node first (./k8s.sh server)."
	say "Deploying the sample: nginx and a Service on port $PORT"
	kubectl apply -f sample.yaml
	kubectl rollout status deploy/hello --timeout=600s || die "The sample did not start; kubectl describe pod -l app=hello shows why."
	kubectl get pods -l app=hello
	curl -fsS -m 10 -o /dev/null "http://127.0.0.1:$PORT/" && printf "$G%s$N\n" "nginx answers on http://localhost:$PORT/ (through the Service)."
	browse
}

browse() {
	# The page's open command shows a guest URL in its Browser window (after you confirm).
	if [ -x /run/kw/bin/open ]; then /run/kw/bin/open "http://localhost:$PORT/" || true
	else note "Open http://localhost:$PORT/ in the page's Browser window."; fi
}

join() {
	url=$1 token=$2
	shift 2
	extra="$*"
	if [ -n "$(mode)" ]; then die "k3s already runs here ($(mode)); ./k8s.sh stop first."; fi
	case $url in https://*) ;; *) url=https://$url ;; esac
	case $url in https://*:*) ;; *) url=$url:6443 ;; esac
	say "Checking that $url answers"
	pong=$(curl -ksS -m 15 "$url/ping" 2>&1) || true
	[ "$pong" = pong ] || die "$url/ping did not answer pong ($pong). Is port 6443 reachable from here? See the notes above."
	[ -s .node-name ] || echo "unkernel-$(od -An -N3 -tx1 /dev/urandom | tr -d ' \n')" > .node-name
	name=$(cat .node-name)
	set -- --server "$url" --token "$token" --node-name "$name" $extra
	ts=$(ip -4 -o addr show tailscale0 2>/dev/null | awk '{ sub(/\/.*/, "", $4); print $4; exit }')
	if [ -n "$ts" ]; then
		note "Tailscale: the node's address is $ts, and flannel uses tailscale0."
		set -- "$@" --node-ip "$ts" --flannel-iface tailscale0
	fi
	say "Joining as $name"
	echo "$url" > .server
	start agent "$@"
	# An agent has no kubeconfig: watch for the kubelet's registration instead.
	while :; do
		t=$(( $(date +%s) - T0 ))
		if tail -c +$((LOG0 + 1)) $LOG | grep -q 'Successfully registered node'; then
			printf "\r\033[K"; printf "$G%s$N\n" "Registered as $name after $t s. On the server: kubectl get nodes"
			note "Pods scheduled here run here; kubectl logs and exec reach them through k3s's tunnel."
			return 0
		fi
		[ -n "$(mode)" ] || { printf "\n"; tail -n 15 $LOG; die "k3s stopped after $t s; its log is $LOG"; }
		last=$(tail -n 1 $LOG | sed 's/^time="[^"]*" //; s/^[IWE][0-9]* [0-9:.]* *[0-9]* //' | cut -c1-$(( $(tput cols 2>/dev/null || echo 80) - 12 )))
		printf "\r\033[K$D%4ss %s$N" "$t" "$last"
		sleep 2
	done
}

stop() {
	say "Stopping k3s and its containers"
	$SUDO pkill -x k3s-server; $SUDO pkill -x k3s-agent
	i=0; while [ -n "$(mode)" ] && [ $i -lt 30 ]; do sleep 1; i=$((i + 1)); done
	$SUDO pkill -9 -x k3s-server; $SUDO pkill -9 -x k3s-agent
	# What k3s leaves running (as its k3s-killall.sh stops it): each pod's
	# processes (a shim's children; their PID namespaces end with them), the
	# shims and containerd.
	for p in $(pgrep -f containerd-shim-runc); do $SUDO pkill -9 -P "$p"; $SUDO kill -9 "$p"; done 2>/dev/null
	$SUDO pkill -9 -x containerd
	note "Stopped. The cluster's data stays in $DATA; ./k8s.sh starts it again."
}

follow() {
	note "k3s's log; Ctrl-C goes back to the menu."
	trap : INT; tail -n 20 -f $LOG; trap - INT
}

join_notes() {
	cat <<EOF
This guest joins a k3s cluster as an agent (a worker node). What works
depends on the page's network (Settings, Network):
  - The guest only connects out: through Wisp (the default) or Tailscale.
    The server's port 6443 must be reachable from here: a public address,
    or a 100.x address on your tailnet with Tailscale on.
  - Nothing can connect in to this guest, except tailnet peers over
    Tailscale. k3s does not need that: the agent registers and runs pods,
    and kubectl logs and exec reach them through k3s's own tunnel, which
    goes to the address the server advertises (behind NAT, start the
    server with --node-external-ip or --advertise-address).
  - Pod traffic between nodes is flannel's VXLAN (UDP 8472, both ways).
    Wisp carries no UDP, so only with Tailscale (the server on the same
    tailnet, flannel on tailscale0) can pods here reach pods and services
    on other nodes, CoreDNS included.
On the server, the token is in /var/lib/rancher/k3s/server/node-token.
Extra k3s agent options: ./k8s.sh join URL TOKEN [options].
EOF
}

join_menu() {
	join_notes
	printf "\nServer URL (https://HOST:6443): "; read -r url || exit 0
	[ -n "$url" ] || return 0
	printf "Token: "; read -r token || exit 0
	[ -n "$token" ] || return 0
	join "$url" "$token"
}

server_notes() {
	ts=$(ip -4 -o addr show tailscale0 2>/dev/null | awk '{ sub(/\/.*/, "", $4); print $4; exit }')
	[ -n "$ts" ] || return 0
	note "Other machines on your tailnet can join this node:"
	note "  k3s agent --server https://$ts:6443 --token $($SUDO cat $DATA/server/node-token)"
}

# Each choice runs in a subshell, so a failure (die) comes back to the menu.
menu() {
	while :; do
		m=$(mode)
		echo
		case $m in
		server)
			say "Kubernetes: a single-node cluster runs here"
			echo "  1) Deploy the sample (nginx with a Service on port $PORT)"
			echo "  2) Open the sample in the Browser"
			echo "  3) Show nodes and pods"
			echo "  4) Follow k3s's log"
			echo "  5) Stop k3s"
			echo "  q) Leave the menu (k3s keeps running; kubectl works in this shell)"
			printf "> "; read -r c || exit 0
			case $c in
			1) (sample) ;; 2) browse ;; 3) (show; server_notes) ;; 4) follow ;; 5) (stop) ;; q|Q) break ;;
			esac ;;
		agent)
			say "Kubernetes: this guest is a node of $(cat .server 2>/dev/null || echo "a cluster")"
			echo "  1) Follow k3s's log"
			echo "  2) Leave the cluster (stop k3s)"
			echo "  q) Leave the menu (k3s keeps running)"
			printf "> "; read -r c || exit 0
			case $c in
			1) follow ;; 2) (stop) ;; q|Q) break ;;
			esac ;;
		*)
			say "Kubernetes (k3s ${ki})"
			echo "  1) Run a node: a single-node cluster in this guest"
			echo "  2) Join a cluster: this guest as a node of another k3s server"
			echo "  q) Quit"
			printf "> "; read -r c || exit 0
			case $c in
			1) (server) ;; 2) (join_menu) ;; q|Q) break ;;
			esac ;;
		esac
	done
}

case $1 in
"") menu ;;
server) server ;;
join) [ $# -ge 3 ] || die "usage: ./k8s.sh join URL TOKEN [k3s agent options]"; shift; join "$@" ;;
sample) sample ;;
status) show ;;
stop) stop ;;
*) die "usage: ./k8s.sh [server | join URL TOKEN [options] | sample | status | stop]" ;;
esac
`,mode:493},"sample.yaml":Pi},downloads:[{url:`https://mirror.unkernel.dev/github/${Ai}`,cors:!0,sha256:ji,size:Mi,path:`k3s`,unless:`test -x /usr/local/bin/k3s`}],commands:[`./k8s.sh`]},Ii={id:`htop`,title:`htop`,desc:`The interactive process viewer, showing the Linux running in your browser`,icon:{svg:`<g opacity=".35"><rect x="2" y="3.3" width="20" height="4.4" rx="1.4"/><rect x="2" y="9.8" width="20" height="4.4" rx="1.4"/><rect x="2" y="16.3" width="20" height="4.4" rx="1.4"/></g><rect x="2" y="3.3" width="14" height="4.4" rx="1.4"/><rect x="2" y="9.8" width="8.5" height="4.4" rx="1.4"/><rect x="2" y="16.3" width="17.5" height="4.4" rx="1.4"/>`},colors:[`#16a34a`,`#0f2a1c`],needs:{net:!0},packages:{alpine:[`htop`],debian:[`htop`]},terminal:`window`,commands:[`echo 'F6 sorts, F5 shows a tree, F9 kills, q quits (no F-keys: Esc then the digit)'`,`htop`]},Li={id:`mc`,title:`Midnight Commander`,desc:`The two-panel file manager, on a demo tree and the guest's /proc`,icon:{svg:`<path fill-rule="evenodd" d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm.4 2.4v11.2h6.4V5.4Zm8.8 0v11.2h6.4V5.4Z"/><path opacity=".7" d="M5.8 7h3.6v1.4H5.8Zm0 2.8h3.6v1.4H5.8Zm8.8-2.8h3.6v1.4h-3.6Zm0 5.6h3.6V14h-3.6Zm0-2.8h3.6v1.4h-3.6Z"/><path d="M4.4 12.6h6.4V14H4.4Z"/>`},colors:[`#00a8a8`,`#0000a8`],needs:{net:!0},files:{README:`Midnight Commander in unkernel: the distro's aarch64 build of mc,
running on Linux, compiled to WebAssembly, in this browser tab.

The left panel is this directory, the right one is /proc: the kernel's
view of itself. Try F3 on /proc/cpuinfo, /proc/version or /proc/meminfo.

  Tab      other panel              Enter    open a directory or archive
  F3       view                     F4       edit (mcedit)
  F5       copy to the other panel  F6       move or rename
  F7       make a directory         F8       delete
  F9       menu                     F10      quit (to the shell)
  Insert   mark a file              Ctrl-O   show the shell under mc
  Alt-?    find files               Ctrl-\\   directory hotlist

No F-keys (a phone)? Press Esc, then the digit: Esc 3 is F3, Esc 0 is F10.
Or tap the bar at the bottom: the mouse works in mc.

Things to try here:
  - Enter on samples.tar.gz: mc reads the archive like a directory.
  - F3 or F4 on samples/hello.c: mcedit highlights the syntax.
  - Enter on colors.sh: runs it and shows the terminal's 256 colours.
  - Ctrl-O, type a command, Ctrl-O again to go back to the panels.

./run.sh starts mc again. The skin is chosen with -S in run.sh; the others
are in /usr/share/mc/skins.
`,"colors.sh":{content:`#!/bin/sh
# The terminal's 256 colours: the 16 standard ones, the 6x6x6 cube and
# the gray ramp. Enter on this file in mc runs it.
cell() { printf '\\033[48;5;%sm  \\033[0m' "$1"; }
i=0
while [ $i -lt 16 ]; do cell $i; i=$((i + 1)); done
echo
i=16
while [ $i -lt 232 ]; do
	cell $i
	[ $(((i - 15) % 36)) -eq 0 ] && echo
	i=$((i + 1))
done
while [ $i -lt 256 ]; do cell $i; i=$((i + 1)); done
echo
`,mode:493},"samples/hello.c":`/* Open me with F4: mcedit highlights C (and many other languages). */
#include <stdio.h>
#include <sys/utsname.h>

int main(void)
{
	struct utsname u;

	if (uname(&u) != 0)
		return 1;
	printf("Hello from %s %s on %s\\n", u.sysname, u.release, u.machine);
	return 0;
}
`,"samples/unkernel.txt":`unkernel, layer by layer

  your browser      runs one WebAssembly module
  the kernel        Linux, built for arch/wasm with an MMU
  user space        unmodified aarch64 Linux binaries
  kwemu             the aarch64 CPU inside the kernel, with a JIT
                    that turns hot guest code into WebAssembly

mc, the shell and everything in /proc come from that stack. Nothing
here runs on a server: close the tab and the machine is gone (unless
the data disk keeps your files).
`,"samples/planets.csv":`name,type,moons,day_hours
Mercury,rocky,0,4222.6
Venus,rocky,0,2802.0
Earth,rocky,1,24.0
Mars,rocky,2,24.7
Jupiter,gas giant,95,9.9
Saturn,gas giant,146,10.7
Uranus,ice giant,28,17.2
Neptune,ice giant,16,16.1
`},packages:{alpine:[`mc`],debian:[`mc`]},terminal:`window`,commands:[`tar czf samples.tar.gz samples`,`mc -S modarin256-defbg "$PWD" /proc`]},Ri=`sshfs: a remote SFTP server, mounted as a file system in your browser

  ls, cat, tree, mc   ordinary programs make ordinary system calls
  fuse                Linux's FUSE driver (CONFIG_FUSE_FS) passes the calls
                      on /mnt/rebex to a program in user space, via /dev/fuse
  sshfs               that program: a FUSE daemon, running in your browser,
                      answering each request with SFTP over SSH
  the network         the guest's TCP leaves the tab through the page's Wisp
                      connection (a WebSocket) to test.rebex.net, port 22

The server is Rebex's public test server: user demo, password password,
read only.
`,zi=String.raw`#!/bin/sh
# Mounts Rebex's public SFTP test server at /mnt/rebex with sshfs, unless it
# is mounted already. Run it as root (sudo ./mount.sh); allow_other lets
# other users read the mount. sshfs forks into the background once the
# mount is up; sudo umount /mnt/rebex unmounts it and stops it.
set -e
cd "$(dirname "$0")"
MNT=/mnt/rebex
if grep -qs " $MNT fuse" /proc/mounts; then
	if timeout 20 ls "$MNT" >/dev/null 2>&1; then
		echo "$MNT is mounted already."
		exit 0
	fi
	echo "$MNT is mounted but does not answer (its sshfs is gone): unmounting it."
	fusermount3 -u "$MNT" 2>/dev/null || umount -l "$MNT"
fi
mkdir -p "$MNT"
echo "Connecting to test.rebex.net:22 as demo..."
echo password | sshfs demo@test.rebex.net:/ "$MNT" \
	-o password_stdin,ro,reconnect,allow_other \
	-o ServerAliveInterval=15,ServerAliveCountMax=3 \
	-o StrictHostKeyChecking=accept-new,UserKnownHostsFile="$PWD/known_hosts"
grep " $MNT " /proc/mounts
`,Bi=String.raw`#!/bin/sh
# A look around the mount: every read below is a FUSE request answered by
# sshfs over the network.
cd /mnt/rebex
step() { printf '\n\033[1;36m── %s\033[0m\n' "$*"; }

step "ls -la: one SFTP directory listing"
time ls -la --color=always

step "tree: the whole server"
tree -C -s --dirsfirst

step "cat readme.txt"
time cat readme.txt

step "PNG sizes, reading only the 24-byte header of each file"
for f in pub/example/*.png; do
	set -- $(od -An -tu1 -j16 -N8 "$f")
	printf '  %-28s %5d x %-5d %7d bytes\n' "$(basename "$f")" \
		$((($1 << 24) | ($2 << 16) | ($3 << 8) | $4)) \
		$((($5 << 24) | ($6 << 16) | ($7 << 8) | $8)) "$(stat -c %s "$f")"
done

step "Writing fails: the server and the mount are read only"
touch hello.txt 2>&1 || true

printf '\n\033[1mThe mount stays after this script ends. Try:\033[0m\n'
cat <<'EOF'
  cd /mnt/rebex                 and look around with ls, cat, od
  mc /mnt/rebex                 Midnight Commander on the mount (F3 views, F10 quits)
  cp -r /mnt/rebex/pub /tmp     copy it to the guest
  sudo umount /mnt/rebex        unmount (./run.sh mounts it again)
EOF
`,Vi=Pn({id:`linux`,title:`Linux`,desc:`The system itself: processes, files, FUSE, an Ubuntu chroot, Docker, Kubernetes`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/></g>`},colors:[`#f59e0b`,`#78350f`]},[Oi,Fi,Di,Ii,Li,{id:`sshfs`,title:`sshfs (FUSE)`,desc:`Mount a public SFTP server as a file system with FUSE and browse it`,icon:{svg:`<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h4.2l2.3 2.3h8.5A2.5 2.5 0 0 1 22 7.8V13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 13Z"/><path d="M11.1 15.5h1.8v2.6h-1.8ZM2 19.3h7.5v1.6H2Zm12.5 0H22v1.6h-7.5Z"/><rect x="9.6" y="17.6" width="4.8" height="4.4" rx="1"/>`},colors:[`#2dd4bf`,`#3730a3`],needs:{net:!0},files:{ABOUT:Ri,"mount.sh":{content:zi,mode:493},"tour.sh":{content:Bi,mode:493}},packages:{alpine:[`sshfs`,`tree`,`mc`],debian:[`sshfs`,`tree`,`mc`]},commands:[`cat ABOUT`,`$SUDO ./mount.sh`,`./tour.sh`]}]),Hi=`http://ports.ubuntu.com/ubuntu-ports`,Ui=`videolan/master-daily/ubuntu`,Wi=`mirror.unkernel.dev`,Gi=`/ports/ubuntu-ports`,Ki=`2026-11-25`,qi=String.raw`#!/bin/bash
# VLC 4's daily build in this directory, with its own libraries:
#   ./vlc.sh [FILE|URL...]   run it (the first run unpacks it)
#   ./vlc.sh update          take the newest daily build
set -e -o pipefail
D=$(cd "$(dirname "$0")" && pwd)
cd "$D"
P=$D/root L=$D/root/usr/lib/aarch64-linux-gnu
export LC_ALL=C.UTF-8
mkdir -p root/.got debs tmp home/config home/data home/cache
say() { printf '\033[1m%s\033[0m\n' "$*"; }

# bases: where the packages are, in the order they are asked (UBU, PPA). The
# page's mirror is first where the page routes its name (it then resolves into
# 198.51.100.0/24): plain http to it is answered by the page's own fetch() and
# not carried over the network relay.
bases() {
	UBU=(${Hi}) PPA=(http://ppa.launchpadcontent.net/${Ui})
	case $(getent hosts ${Wi} 2>/dev/null | sed -n '1s/[[:space:]].*//p') in
	198.51.100.*)
		UBU=(http://${Wi}${Gi} "${`$`}{UBU[@]}")
		PPA=(http://${Wi}/ppa/${Ui} "${`$`}{PPA[@]}")
		;;
	esac
}

# get TOOL LIST BASE...: the packages of LIST ("SUM PATH" lines, below each
# BASE) into debs/, those that are not there with their checksum, several at
# once; what one BASE does not have is asked of the next.
get() {
	local tool=$1 list=$2 bad base
	shift 2
	awk '{ n = $2; sub(/.*\//, "", n); print $1 "  debs/" n }' "$list" >tmp/sums
	for base in "$@"; do
		bad=$("$tool" --quiet -c tmp/sums 2>/dev/null | sed -n 's/: FAILED.*//p') || true
		[ -n "$bad" ] || return 0
		printf '%s\n' "$bad" >tmp/bad
		xargs -d '\n' rm -f <tmp/bad
		awk -v base="$base" 'NR == FNR { bad[$0] = 1; next } { n = $2; sub(/.*\//, "", n); n = "debs/" n; if (n in bad) printf "url = \"%s/%s\"\noutput = \"%s\"\n", base, $2, n }' tmp/bad "$list" >tmp/curl
		say "Downloading $(wc -l <tmp/bad) packages from $(cut -d / -f 3 <<<"$base")"
		curl -fL -Z --parallel-max 8 --retry 3 -K tmp/curl || true
	done
	"$tool" --quiet -c tmp/sums >/dev/null 2>&1 || { echo "Some packages did not arrive: run it again to get the rest." >&2; exit 1; }
}

# unpack LIST: the packages of LIST from debs/ into root/.
unpack() {
	local sum path f i=0 n
	n=$(wc -l <"$1")
	while read -r sum path; do
		i=$((i + 1)) f=${`$`}{path##*/}
		printf '\r\033[KUnpacking %d of %d: %s' "$i" "$n" "${`$`}{f%%_*}"
		dpkg-deb --fsys-tarfile "debs/$f" </dev/null | tar -x --no-same-owner -C root --exclude='./usr/share/doc' --exclude='./usr/share/man' --exclude='./usr/share/locale'
	done <"$1"
	printf '\r\033[KUnpacked %d packages\n' "$n"
}

libs() {
	[ "$(cat root/.got/libs 2>/dev/null)" = ${Ki} ] && return
	awk '{ print $1, $3 }' packages.txt >tmp/libs
	bases
	get sha256sum tmp/libs "${`$`}{UBU[@]}"
	unpack tmp/libs
	echo ${Ki} >root/.got/libs
	rm -f debs/*
}

# index BASE: the daily builds' index below BASE into tmp/Packages, if the PPA
# signed it (a key of all of VideoLAN's PPAs: Origin says which).
index() {
	local d=$1/dists/stonking sum
	rm -f tmp/InRelease tmp/Release tmp/Packages tmp/Packages.gz
	curl -fsSL --retry 3 -o tmp/InRelease "$d/InRelease" || return 1
	curl -fsSL --retry 3 -o tmp/Packages.gz "$d/main/binary-arm64/Packages.gz" || return 1
	sqv --keyring ppa.asc --cleartext --output tmp/Release tmp/InRelease >tmp/sqv.log 2>&1 || { echo "$d/InRelease is not signed by the PPA's key:" >&2; cat tmp/sqv.log >&2; return 1; }
	grep -qx 'Origin: LP-PPA-videolan-master-daily' tmp/Release || { echo "$d is another PPA's" >&2; return 1; }
	sum=$(awk '/^[^ ]/ { f = $1 == "SHA512:"; next } f && $3 == "main/binary-arm64/Packages.gz" { print $1 }' tmp/Release)
	echo "$sum  tmp/Packages.gz" | sha512sum --status -c - || { echo "$d: the index is not the one signed" >&2; return 1; }
	gzip -dc tmp/Packages.gz >tmp/Packages
}

daily() {
	local v h f missing base ok=
	say "Looking for the newest daily build"
	bases
	for base in "${`$`}{PPA[@]}"; do
		if index "$base"; then ok=1; break; fi
	done
	[ -n "$ok" ] || { echo "The daily builds' index did not arrive: run it again." >&2; exit 1; }
	v=$(awk 'BEGIN { RS = ""; FS = "\n" } $1 == "Package: vlc" { for (i = 2; i <= NF; i++) if ($i ~ /^Version: /) print substr($i, 10) }' tmp/Packages | sort -V | tail -n 1)
	[ -n "$v" ] || { echo "No VLC in the daily builds' index" >&2; exit 1; }
	[ "$v" != "$(cat root/.got/version 2>/dev/null)" ] || { echo "VLC $v is the newest"; return; }
	say "VLC $v"
	awk -v v="$v" 'BEGIN { RS = ""; FS = "\n" }
		$1 ~ /^Package: (vlc|vlc-bin|vlc-data|libvlc[0-9]+|libvlccore[0-9]+|libvlc-bin|vlc-plugin-base|vlc-plugin-qt|vlc-plugin-video-output)$/ {
			ver = f = s = ""
			for (i = 2; i <= NF; i++) { if ($i ~ /^Version: /) ver = substr($i, 10); if ($i ~ /^Filename: /) f = substr($i, 11); if ($i ~ /^SHA512: /) s = substr($i, 9) }
			if (ver == v) print s, f
		}' tmp/Packages >tmp/daily
	get sha512sum tmp/daily "${`$`}{PPA[@]}"
	rm -rf root/.got/version "$L/vlc" root/usr/share/vlc "$L"/libvlc*
	unpack tmp/daily
	say "Setting it up"
	# The helpers VLC executes, through the same ld.so as VLC.
	for h in vlc-preparser vlc-qt-check vlc-cache-gen; do
		f=$L/vlc/libexec/vlc/$h
		[ -f "$f" ] || continue
		mv "$f" "$f.bin"
		printf '#!/bin/sh\nexec "$VLC4_LD" --inhibit-cache --library-path "$VLC4_LP" --argv0 "$0" "$0.bin" "$@"\n' >"$f"
		chmod 755 "$f"
	done
	# The plugins whose libraries are not in packages.txt go: by name those it leaves out (else they take
	# the system's where it has them), then any other that does not load (else each start names it).
	find "$L/vlc/plugins" -name '*_plugin.so' | grep -E '/lib([a-z_]*_)?(pipewire(src|list)?|pulse(src|list)?|avahi|upnp|lirc|mod|dc1394|linsys_[a-z]+|rist|aribsub|svgdec|x264(10b)?|x265|xcb_hotkeys|qt_gtktheme|chromaprint|(glinterop_)?vdpau(_[a-z]+)?)_plugin\.so$' | xargs -r -d '\n' rm -f
	"$VLC4_LD" --inhibit-cache --library-path "$VLC4_LP" --argv0 vlc root/usr/bin/vlc --version >tmp/plugins.log 2>&1 || true
	sed -n 's/.*cannot load plug-in \(.*_plugin\.so\):.*/\1/p' tmp/plugins.log | sort -u | xargs -r -d '\n' rm -f
	"$L/vlc/libexec/vlc/vlc-cache-gen" "$L/vlc/plugins" >>tmp/plugins.log 2>&1 || true
	missing=$("$VLC4_LD" --inhibit-cache --library-path "$VLC4_LP" --list "$L/vlc/plugins/gui/libqt_plugin.so" 2>&1 | grep -E 'not found|error while' || true)
	[ -z "$missing" ] || { echo "This build needs a library packages.txt lacks:" >&2; echo "$missing" >&2; }
	echo "$v" >root/.got/version
	rm -f debs/*
}

export VLC4_LD=$L/ld-linux-aarch64.so.1
export VLC4_LP=$L:$L/vlc:$L/pulseaudio:$L/libproxy:$L/blas:$L/lapack
export VLC_PLUGIN_PATH=$L/vlc/plugins GCONV_PATH=$L/gconv
export QT_PLUGIN_PATH=$L/qt6/plugins QML_IMPORT_PATH=$L/qt6/qml QML2_IMPORT_PATH=$L/qt6/qml QT_QPA_PLATFORM=wayland
export __EGL_VENDOR_LIBRARY_DIRS=$P/usr/share/glvnd/egl_vendor.d LIBGL_DRIVERS_PATH=$L/dri GBM_BACKENDS_PATH=$L/gbm
export LIBVA_DRIVERS_PATH=/usr/lib/aarch64-linux-gnu/dri
export XKB_CONFIG_ROOT=$P/usr/share/X11/xkb ALSA_CONFIG_PATH=$P/usr/share/alsa/alsa.conf ALSA_CONFIG_DIR=$P/usr/share/alsa
export XDG_CONFIG_HOME=$D/home/config XDG_DATA_HOME=$D/home/data XDG_CACHE_HOME=$D/home/cache FONTCONFIG_FILE=$D/home/fonts.conf
if [ -e /dev/dri/renderD128 ]; then
	# Guest GL is GL 2.1, for which Qt and VLC have no shaders for some of the interface: say 3.0.
	export MESA_GL_VERSION_OVERRIDE=${`$`}{MESA_GL_VERSION_OVERRIDE-3.0} MESA_GLSL_VERSION_OVERRIDE=${`$`}{MESA_GLSL_VERSION_OVERRIDE-130}
else
	export QT_QUICK_BACKEND=software
fi
echo "<?xml version=\"1.0\"?><fontconfig><dir>$P/usr/share/fonts</dir><cachedir>$D/home/cache/fontconfig</cachedir></fontconfig>" >"$FONTCONFIG_FILE"

libs
if [ "$1" = update ]; then daily; exit 0; fi
[ -e root/.got/version ] || daily
cd "$OLDPWD"
hw=--no-hw-dec
[ ! -e /dev/dri/renderD128 ] || [ "$VLC_HW" = 0 ] || hw=--hw-dec
# A session bus of its own (its D-Bus interface and screensaver inhibition ask for one).
exec dbus-run-session -- "$VLC4_LD" --inhibit-cache --library-path "$VLC4_LP" --argv0 vlc "$P/usr/bin/vlc" --no-qt-privacy-ask --aout alsa $hw "$@"
`,Ji={id:`vlc`,title:`VLC`,desc:`The VLC media player's development version (VLC 4, a daily build), in a window on the page (a large download)`,icon:{svg:`<path d="M12.0319 0c-.8823 0-1.0545.136-1.0545.136-.1738.056-.3556.255-.4105.43L9.683 3.3808c.4729.1729 1.3222.4266 2.2337.4266 1.0987 0 2.017-.3494 2.3763-.5075L13.4352.566c-.055-.1755-.237-.3707-.4067-.4374 0 0-.1142-.1286-.9966-.1286zm3.5645 7.455c-.3601.34-1.3276.9373-3.6797.9373-2.2929 0-3.189-.5678-3.5213-.9113l-1.3887 4.4227c.2272.3614 1.2539 1.5594 4.8847 1.5594 3.7569 0 4.8539-1.3467 5.0649-1.6737zm-8.5897 4.4487l-1.0025 3.1922H4.3428c-.2486 0-.5097.1932-.5826.4315l-2.334 7.6317a.3962.3962 0 0 0-.0169.1537c-.0008.0053-.002.0099-.002.016 0 .0839.0233.226.0233.226.0322.2456.2612.4452.5098.4452h20.1192c.2487 0 .4768-.1994.5098-.4453 0 0 .0234-.142.0234-.226a.0245.0245 0 0 0-.0025-.01.3201.3201 0 0 0 .0024-.0313.4096.4096 0 0 0-.019-.1282l-2.3339-7.6318c-.0729-.2383-.334-.4314-.5826-.4314h-1.6636l.2005.6391c-.2407.4854-1.4886 2.38-6.3027 2.38-4.6003 0-5.8288-1.73-6.1107-2.3072z"/>`},colors:[`#ff8800`,`#9a3412`],needs:{net:!0,wayland:!0},packages:{debian:[`curl`,`ca-certificates`,`dbus-daemon`,`sqv`]},bundle:{path:`debs`,unless:`[ "$(cat root/.got/libs)" = ${Ki} ]`,files:async()=>Xi.trim().split(`
`).map(e=>{let[t,n,r]=e.split(` `);return{url:`${Hi}/${r}`,mirror:`https://${Wi}${Gi}/${r}`,sha256:t,size:Number(n)}})},files:async()=>({"vlc.sh":{content:qi,mode:493},"packages.txt":Xi,"ppa.asc":Yi,README:`VLC 4's daily build, with its own libraries in ./root (delete it to remove them).
  ./vlc.sh FILE|URL            play something
  ./vlc.sh update              the newest daily build
  VLC_HW=0 ./vlc.sh FILE       decode in software
`}),commands:[`./vlc.sh`]},Yi=`-----BEGIN PGP PUBLIC KEY BLOCK-----

xsFNBGYzlYoBEAC/lK3lAmF0tQLYQ844PC6bq3kCzS+i8scDE+zhcWSfUe45tuo4
Vysl/sJo1eHytApkoz+gGsaaia3mulvSTGJ6TXA6exTWwT2PWhKh1cGQHQWc8mRG
fn8jwBDkxAfjyxRfjDas5STJMA9NUqsOZ4SCGZ38BV6w24qvrm3SeYuUgopR5aSj
I2X5Ki9P3BPflTDZrlh/wnlyZgotnmO7D+EuArE4WWw2bTpotC1LjSBKveeAQW1R
hIwsqkmIDAVsczfbGNvE+sux0vA33cer2Y0C7jqJbxtsN1p9zfbSMzutgVl/ZD2j
nHim3RnASoFNeiIchAIsdgosDPvQSjE4pmalyLXSNaa9rFEV4QnxwAIZ9DYniuzD
+YlwRWL2coEzK5JClkluBQ89r5Mnm2z/jSiFRHNH2giUJZm4kuEe+GWJtgMBi6yy
7wvE2Z7UfKjz5bYJbGLgZAX5wtycaxdre6ijyXy78wDxHaAF0HqPRe+fZ5jeGG35
AEqg6BrTTs75ME1HqHdePXUbyikxsBn2hDNRSk/I16s3fAL3kYSOsLMyXEizHWYo
Yz4lDffHzVNsICP5Blc/Ywu8JOb39ZHqBuKLmms5zK2aWQzuwye/essuIRFajAKJ
VtH7yc2cNFi0x35I3dgfFWQ6JDs/2x/mW1/i7vTwRme8SuzWIUtTVy1V+QARAQAB
zRpMYXVuY2hwYWQgUFBBIGZvciBWaWRlb2xhbsLBjgQTAQoAOBYhBJuYgeZIJs1n
F71iWEeS8NJOrkrUBQJmM5WKAhsDBQsJCAcCBhUKCQgLAgQWAgMBAh4BAheAAAoJ
EEeS8NJOrkrUNnoP/1muBT6nFB8p7lGgAyyztf4BFzHXXg3ozYSYds7YtAElJLSw
5J4FZm3PuY6YIEFNtx+b2qkHA8Eaf0iu3O0QXERPrt5vhWwvireYWk6WuXj7V2Nb
xJQpwyBcFDWVM+/YSTyJUYF6fWm7y1RSWjamUwTAqtKABu/VHHc3kU4mUDhVZB+P
Tbu2uM/XdbiSyKGI0OPYMtQka8lE8SARW2Y+ySIj3E5kwMNldBJ/ERv9kIfaBVg8
TmEzuSP0eh+PtsvFNhGaI2oXXTOfkyTHyKdso8f+Wxd/8umN9e6i3oxJD4g8jvIu
0tM5u9kMHddcvGnhCjfPVkOlfS5xRbM/tMwcb9ZTgkEdmny0x9XToRLxkTyqQM7o
nHMvjshFzwdf0hAVoG9I5PReMyjIp6Tu+itfQttjP55QggNgrUoFmBhCj0dEXpSJ
QS2TX6Uu+uwHMQ28skjqp3l3/oCh+x1E7M22QDb435jrPXsDTxmZ6SAPL9ResfYU
oqf6CInxHxQjfRG/Kiwp6Htlc13ztCXERBeW0gloU5EvcS1c6lb2tjA8MQbQLjea
mM9jbCXvTh3stlDU0UQ78yj7HODxoVAbo9mjiriE4g7WCPmGiALZjDR+4FqM+GpZ
Tmtf5Brje1qySznxZIs2Lae2YFcHNEhaJ2jfApDfthkk5YaHIKLyAxgsYgDv
=G0L2
-----END PGP PUBLIC KEY BLOCK-----
`,Xi=`7901b46b02fa2e40ecbb5a64497fc177d5b38738e6151eb2076847a6b2f2ae28 37522 pool/main/f/fontconfig/fontconfig-config_2.17.1-5ubuntu1_arm64.deb
7b09b1b21ef6b234c157ecddba684a43996a3eb6d196e8e6711b40c9f7ed7dc9 834146 pool/main/f/fonts-dejavu/fonts-dejavu-core_2.37-9_all.deb
5d9b877f8a21eb56d3edb210095715c1063c7af0cd814bc59cde121a33658d70 20196 pool/main/a/acl/libacl1_2.4.0-1_arm64.deb
9181e0676a35ddf3fa18cb9d3a86041c09d78c1b7831a647741c0e48ca31036d 1805470 pool/main/a/aom/libaom3_3.14.1-1_arm64.deb
4f27bfda191ff4727cf8d3609fdf6c17e8dc20e971b6098571df3e3fb106b45d 391638 pool/main/liba/libarchive/libarchive13t64_3.8.9-1_arm64.deb
5d1120a75b7812f80dd1b7dcc5554f27dd161d63105e6fdb71d8d9992678cc91 30124 pool/universe/a/aribb24/libaribb24-0t64_1.0.3-3_arm64.deb
0c0031720fcef8c64615b96eb63fb7b600db350f1a01956faaf288500dcd69b5 19378 pool/main/a/alsa-lib/libasound2-data_1.2.16.1-1_all.deb
287fda0d77d36041edd6807fd179a3b14e9f610afe331be8447d2c0e96cddd8c 401714 pool/main/a/alsa-lib/libasound2t64_1.2.16.1-1_arm64.deb
8824b5c9eb4625397f95cca8d39e969f17a67d18539c1971c2fb5ada0eb1bb85 102362 pool/universe/liba/libass/libass9_0.17.5-1_arm64.deb
a7f569beab03f69ccb3579f1c8e950c27c0db178d7a3146f099a31230a624e50 11098 pool/main/g/gcc-16/libatomic1_16.2.0-3ubuntu1_arm64.deb
31540ccf8e338bfa16922f033abdeba575f2754defd6ecd458937b158b598f16 16036 pool/universe/liba/libavc1394/libavc1394-0_0.5.4-6_arm64.deb
701b0adc7de9d8cc6cb03cad92249395c8bf72a4aca06909fbb886ec88df0db5 6912102 pool/universe/f/ffmpeg/libavcodec62_8.1.2-2ubuntu2_arm64.deb
e1bd9e7b1da305e29dae1723f7c62b733988188987447d7d1ada73aca4536d7c 1322688 pool/universe/f/ffmpeg/libavformat62_8.1.2-2ubuntu2_arm64.deb
c5945d3855c3b5d8d8024934d5784cf6ce69567273e19cdbbb5eac8243628667 427044 pool/universe/f/ffmpeg/libavutil60_8.1.2-2ubuntu2_arm64.deb
216f8fae79da4601a956d4a710f25cb75a687944336f1887ea66120a8e5d1ee7 18904 pool/universe/libb/libb2/libb2-1_0.98.1-1.1build2_arm64.deb
958a534696bdab4d1b65c040bd86c6145d629b6e027f74194fe4df04b97010f5 129210 pool/main/u/util-linux/libblkid1_2.42.2-1ubuntu2_arm64.deb
6129361ff0b51bf0a564075aa5ff1db659975d751f878edf39d383d1fbf9e058 129798 pool/universe/libb/libbluray/libbluray4_1.5.0-3_arm64.deb
3e54ce0152fd8208c4dbe23fa3cce7372efbbe0ffaa70d7f116e44183d98d295 344502 pool/main/b/brotli/libbrotli1_1.2.0-4_arm64.deb
df5ae01600938a7defd6adb3815953ea826ade066ad71b099bba9122f67303df 42224 pool/main/libb/libbsd/libbsd0_0.12.2-3_arm64.deb
206a6ef6e7bacf4a36cbf7bce75f6a0afa22b17c66cffc073a9a6f94e2cd68a3 34914 pool/main/b/bzip2/libbz2-1.0_1.0.8-6build2_arm64.deb
99b3a6ef27bb5ea01b6651bebce626afce3498b6129a19ec6a44dee33733e339 1669562 pool/main/g/glibc/libc6_2.44-1ubuntu2_arm64.deb
b23ae4a4e60a0212f82c3b08b84810a53df33ed458b420c222a35d05f8d6d66c 127358 pool/main/c/cairo/libcairo-gobject2_1.18.4-3_arm64.deb
5ea92d9d5a23668872c99b3d79ae7e3b0f9391d70532c9c2aeeddb8a6e776bcb 555750 pool/main/c/cairo/libcairo2_1.18.4-3_arm64.deb
c89cf24d568720b3a434c86dd1248e868268382cc5480f8f61f00f2942b8b200 25344 pool/main/libc/libcbor/libcbor0.10_0.10.2-2.1ubuntu1_arm64.deb
3f522e33246dde39a7c6fdba6d41824e9a0c975450a48e32380a80f22876c4ae 31472 pool/universe/c/chromaprint/libchromaprint1_1.6.1-1_arm64.deb
87e25c1d8c726f8ea2f2b7eb023d190d52328d9b1dcdfa4acfbc08e7c5ab1dbb 22304 pool/universe/c/cjson/libcjson1_1.7.19-2_arm64.deb
79b054fd2945f1452aa9a24c75db53d72c572284ed81dc6b02509b2acc83af54 9003470 pool/universe/c/codec2/libcodec2-1.2_1.2.0-5_arm64.deb
49a667f62f45c1916cf4a93d8c296f1e8ba9f60a5677bcdf4d837c975331e1bc 19790 pool/main/e/e2fsprogs/libcom-err2_1.47.4-1_arm64.deb
f97aa0890c100b6a05680fcd23f21e892cff0e72bb069f4b26531a885263f1a9 410946 pool/main/c/curl/libcurl3t64-gnutls_8.20.0-2ubuntu11_arm64.deb
18a052d745b66ca019a1f5e4579d84a53819ff6730197e3742017cefca9ff002 19074 pool/main/libd/libdatrie/libdatrie1_0.2.14-2_arm64.deb
a82162d5013f58e57e0d29dd684bf7d0d227ca3bbe734d9c10313338fd735c93 321506 pool/universe/d/dav1d/libdav1d7_1.5.4-1_arm64.deb
6e356d5d382ece48127942781f133569461ac5bbedd55a06adbdc982d85c7cc0 179972 pool/main/d/dbus/libdbus-1-3_1.16.2-5ubuntu2_arm64.deb
87e599f275fba0c9a919b0c1d2b63f97f3e16a0696a0efb303ee87cfdc623e4f 39070 pool/universe/d/double-conversion/libdouble-conversion3_3.4.0-1_arm64.deb
56570bf50a4607aa85bb2fafb791d99949b10318683f5f28305ece2f44b2d8cd 22872 pool/main/libd/libdrm/libdrm-amdgpu1_2.4.134-3_arm64.deb
0cae4a50e065fed26dfbd408feaba905742ca5714a048eb0514f82052ecd0264 8380 pool/main/libd/libdrm/libdrm-common_2.4.134-3_all.deb
93e5da06aadf2cdb15043048b70ebd36bb7bdba732bcff3cfc497cf868a46b6c 41396 pool/main/libd/libdrm/libdrm2_2.4.134-3_arm64.deb
fc34385eed12d7fdd4cd4df897cfa7f5372637db23cf0774e2cae11ad60c2eaf 144414 pool/main/d/duktape/libduktape207_2.7.0+tests-0ubuntu4_arm64.deb
73d85db383f15dd37d11f1ebc3a68ec9cf960f43b14300dd9acb509e9bf29b89 48054 pool/universe/libd/libdvbpsi/libdvbpsi10_1.3.3-2_arm64.deb
4bedff36a6b5dc7fd38a237ba5308657e4ae87b7e52fa0676111e2d3c63d53cf 37808 pool/universe/libd/libdvdnav/libdvdnav4_7.0.0-2_arm64.deb
4aa7ff4fa519e912b36fd3eef66d9da2ffe0b0bdad4257ad26e4f5a137d39952 67068 pool/universe/libd/libdvdread/libdvdread8t64_7.1.1-1_arm64.deb
d26eb9e5390ac429b0ea429e03b09ff936099e02738544d66dcd5eb16957edeb 48030 pool/universe/libe/libebml/libebml5_1.4.7-2_arm64.deb
b7836732019aef5c554e4a45600e5e521f41aaeccb625106675e1cc4ed6ff0d3 96292 pool/main/libe/libedit/libedit2_3.1-20260512-1_arm64.deb
2ebc1fddfaca8fad15210db930bd2402b611cd8e13c5d0a9deb97fb7a3da69ac 124778 pool/main/m/mesa/libegl-mesa0_26.2.4-1ubuntu1_arm64.deb
1cefa36464c8ab3043ba2f82c3daa18ce591dc4c2a37d09e3c47b1f2fa880dc6 29722 pool/main/libg/libglvnd/libegl1_1.7.0-3_arm64.deb
87faa13a688092150515e659ef2371a472b604ed9816884be4ad1221f5858848 57662 pool/main/e/elfutils/libelf1t64_0.196-1_arm64.deb
e33c3239f01872aedb3e94c510b2b3233bca22bf7ca5b36321f9ab5a5aa98e8e 34264 pool/main/libe/libevdev/libevdev2_1.13.6+dfsg-3_arm64.deb
391336a526a309d4ba2e910afecfd8bbfd5200958cd87642b61ddb3397150b42 85500 pool/main/e/expat/libexpat1_2.8.3-1ubuntu1_arm64.deb
9db083631c11e05a1d0b5ecf1f5f5a64bfcb428651958bfab6ce827da79e86d0 208166 pool/universe/f/faad2/libfaad2_2.11.2-1build1_arm64.deb
9f99a509c08b3f147e13bea23473b9d1aa205f92771eecc53c268fc1fe360681 26466 pool/main/libf/libffi/libffi8_3.8.0-2_arm64.deb
32d5697c2f76a3a7f97c880b2a947694ae74f2cd3184999a64da450394c04ac8 85170 pool/main/libf/libfido2/libfido2-1_1.17.0-2build1_arm64.deb
25f12a5187f301a3248d998c2bd06828bb66015a90232365b5b7be2f08673c4f 141358 pool/main/f/flac/libflac14_1.5.0+ds-5_arm64.deb
dfc15a06d372973079d2fbf97ee8741c360430e5e8d855b5dc788b479c161c37 143992 pool/main/f/fontconfig/libfontconfig1_2.17.1-5ubuntu1_arm64.deb
777612240d510cfbeadf8ac2f0bab8063a790916a7ede75a1aa782d2dfe26b63 398640 pool/main/f/freetype/libfreetype6_2.14.3+dfsg-2ubuntu1_arm64.deb
5f359a93f44fa0e837277541c7780485f479105c030afbe24f4a0eb7deced215 26974 pool/main/f/fribidi/libfribidi0_1.0.16-5_arm64.deb
41c244d7939a89393af65336a44536660e25c091c04f232ae34423865db4e325 42968 pool/main/m/mesa/libgbm1_26.2.4-1ubuntu1_arm64.deb
5f3147f93cae6c46094213b16be5fc87b55bf6e65b4d75020a53d81a26dee2b2 60982 pool/main/g/gcc-16/libgcc-s1_16.2.0-3ubuntu1_arm64.deb
d96c7a06c464767fb24497ec9f90a5963e9dcccb8c004b203b185179ea9d50a0 575854 pool/main/libg/libgcrypt20/libgcrypt20_1.12.2-1ubuntu2_arm64.deb
2803186624f4ee8f9a6ce7cf62cab05e25e334d93f0ca2b8adc24a19fbf10550 101268 pool/main/g/gdk-pixbuf/libgdk-pixbuf-2.0-0_2.44.8+dfsg-1_arm64.deb
730d556bcdc978b65adecb4868ade95130201224af7ed9e55f48fc3eda2df717 101570 pool/main/libg/libglvnd/libgl1_1.7.0-3_arm64.deb
836f35c02713a69db0cabbf6bcf66a0d5a158894c8f05f823661641a3361fa96 29398 pool/main/m/mesa/libgl1-mesa-dri_26.2.4-1ubuntu1_arm64.deb
757eb4ceda29fda07273d21d8f5707b6a1af7dd3553bf11d1bde7cd519a64236 17846 pool/main/libg/libglvnd/libgles2_1.7.0-3_arm64.deb
6d3982f513850849a56f1eab31c6b59ea7c48d68ec3aae1137886625e06e51b7 1579122 pool/main/g/glib2.0/libglib2.0-0t64_2.90.0-1_arm64.deb
6881ac107fb88b7133aaf68cd346bc656ce30bd930a08a06471a3461da5d3e26 57946 pool/main/libg/libglvnd/libglvnd0_1.7.0-3_arm64.deb
ce0913bbd613d0abe764c5f8ccd1720fc76b0e13d4506095ac3472c257467a3b 119100 pool/main/m/mesa/libglx-mesa0_26.2.4-1ubuntu1_arm64.deb
9faaf5467b6ee9fd34ad5f847ae80137c03c133ac98491588a9eb5e8d3c27eb0 33030 pool/main/libg/libglvnd/libglx0_1.7.0-3_arm64.deb
783f9c800c4f2aec4eb1d64681b7d6f359c05fc7afe00dbbc2af6ee805484939 1615822 pool/main/g/glycin/libglycin-2-0_2.2.1+ds-1ubuntu2_arm64.deb
97bd8f76bebe61d89586048b155b171c99c181690def6d98c14cafec22ddf82e 140430 pool/universe/g/game-music-emu/libgme0_0.6.4-1_arm64.deb
d7e393a6f350c62c4ca009a61e176824d2b97ceab211797eacde06d98eeb6749 258028 pool/main/g/gmp/libgmp10_6.3.0+dfsg-5ubuntu2_arm64.deb
f13552e694a28025a65333be80a2b5b8e6a45364a236791014d8c4389f652665 970398 pool/main/g/gnutls28/libgnutls30t64_3.8.13-1ubuntu1_arm64.deb
00dbceb70f46f688b0fe98295c63a1648c7b03e16840abbd84e63fec1e0bcfb2 154072 pool/main/g/gcc-16/libgomp1_16.2.0-3ubuntu1_arm64.deb
ef116ff282fb67aee2c6046e66dd179d87b788c37ef22e041e1d016c423b9491 81398 pool/main/libg/libgpg-error/libgpg-error0_1.61-3_arm64.deb
8bea695a73ef2d7b79845c2c6ae7a8a3aaf89a506219488782afc0a4338dc622 70750 pool/main/g/graphite2/libgraphite2-3_1.3.15-2_arm64.deb
4fa233b0ea9fbd60b2b9637b7431e73f7d21afec20f85bfdb8ba988120ae8d02 26120 pool/universe/libg/libgsm/libgsm1_1.0.24-1_arm64.deb
a49dd04cc05eb128799df9767f8aba9c8144d0a03e0e650015ba0601db91f28f 143000 pool/main/k/krb5/libgssapi-krb5-2_1.22.1-3ubuntu2_arm64.deb
59187dafd345c4369883a5ad47874a16247c078f7272e7a10bd1c7222bf697d5 15450 pool/main/libg/libgudev/libgudev-1.0-0_238-7build1_arm64.deb
95e817f1079eea2bc15d685a9d37e6bc9374188ecdaa588981b60c380d65c6b8 510306 pool/main/h/harfbuzz/libharfbuzz0b_12.3.2-2_arm64.deb
d6b297d01eb4a37a5f5277f8285221567c54537c20d730fc5f5c4bde72ffd2ce 199520 pool/main/n/nettle/libhogweed6t64_3.10.2-1_arm64.deb
3c5cd77da59963fbcc766dd2d1e1f3bea3c171d8dcb0d71c2303d06b7ab762a8 514490 pool/main/h/highway/libhwy1t64_1.3.0-5.1ubuntu1_arm64.deb
c4c1771030d364b679cb8dfe67b51ddaa65d9e51377895d37b5cf3b14e02c87a 42984 pool/main/libi/libice/libice6_1.1.1-1build1_arm64.deb
5675f0a3687c52713cd00533bc7fe90711020c665bf4cde3fde8cdf046d63b7f 11352170 pool/main/i/icu/libicu78_78.3-2ubuntu1_arm64.deb
8e0d58bade4d3f80368ce91cfbcd0205e90517cef7ab437f6f5cb2e56e2c15d2 57188 pool/main/libi/libidn/libidn12_1.44-1_arm64.deb
e70fa422d165428a38a237ad9dceb3d2eba3687efbe1578a40f18eae41ea38b7 67072 pool/main/libi/libidn2/libidn2-0_2.3.8-5_arm64.deb
731fc5ab0b665eaa300ff6ba9c3d97706fc7585576d8a22eaa951ff7f193dec3 154562 pool/main/libi/libinput/libinput10_1.31.3-1ubuntu1_arm64.deb
fb6a546ca1a0356bf540f3a80538c5e3185971559a4a782ecede6e700237b8b2 208924 pool/main/libj/libjpeg-turbo/libjpeg8_3.1.3-4ubuntu2_arm64.deb
2dd355f4338c4f4e68c6c2fe5372fe452ae9de503ced4bcb31e2951a41042fec 903054 pool/main/j/jpeg-xl/libjxl0.11_0.11.2-5.1ubuntu1_arm64.deb
8a51e4617cbf71d14da66b88bfc1092cd540c82054a41b61e326aef8d02f8e5c 82088 pool/main/k/krb5/libk5crypto3_1.22.1-3ubuntu2_arm64.deb
e2bc53256588dfcd65460784f8cd432e41c8a8118e6232a5adafdf9fb2ffd3c0 45174 pool/universe/libk/libkate/libkate1_0.4.3-2_arm64.deb
0c0b4da672ca8e3e9ce972e3482a06f4cff5b4ebe774d2d04b2ad50d07bb566b 10772 pool/main/k/keyutils/libkeyutils1_1.6.3-6ubuntu3_arm64.deb
f254f287e8079728273f1b68ababc4e05348b497dfc184ab3d5439b71436f750 356858 pool/main/k/krb5/libkrb5-3_1.22.1-3ubuntu2_arm64.deb
35eef2826657331e3dc4286483ffdd46065e585dd471cd8894b3fabd40e8fad1 33848 pool/main/k/krb5/libkrb5support0_1.22.1-3ubuntu2_arm64.deb
2f2f6c7870ea31d6892d93c625f3775d3f9a89b97c21d506672999bd2f470103 171118 pool/main/l/lcms2/liblcms2-2_2.19.1-1_arm64.deb
b29cd918e50348b4fd6d5c2812990c4067702f8de8f4bf2b028e2636c6e7bdcb 190620 pool/main/o/openldap/libldap2_2.6.13+dfsg-1ubuntu3_arm64.deb
6e0f374fe15556c749968baa4815657527abd19df93386e17b737981af87a07b 30822194 pool/main/l/llvm-toolchain-22/libllvm22_22.1.8-1ubuntu1_arm64.deb
6a3e61844e91904ae2b5c3859fea12f8a8e1ae36aa5fdd7c003ab83cf5d7d397 157652 pool/universe/l/lua5.4/liblua5.4-0_5.4.9-1_arm64.deb
b6ae95d25ee9d31af9637dcc2b61ec4ea454cedceccb89b95c5837efe004238e 74954 pool/main/l/lz4/liblz4-1_1.10.0-10_arm64.deb
7344ae4ce20c58e12b31d0b48c37f270b4cd8d592485fe0a06bdbac42e0abcaf 144056 pool/main/x/xz-utils/liblzma5_5.8.3-1_arm64.deb
5db5f40c5f54843c165c1fced1b434a41268b7899028ead0d87978b1d2e52ab4 108568 pool/universe/libm/libmatroska/libmatroska7_1.7.2-1_arm64.deb
f7a4d10aa4536b4ecf0bac02e8a06194ab7857a357e1486d0cec6a5917a754bf 28592 pool/main/libm/libmd/libmd0_1.2.0-2_arm64.deb
9014d5b863ff939e984aaa05348f831cff010bf016511dd5c497b26e832fb91e 42704 pool/universe/m/md4c/libmd4c0_0.5.3-1_arm64.deb
c258daf03d959f122d281d5a6055bcd819508f6ece2141a95da88064fbce8f32 161560 pool/main/u/util-linux/libmount1_2.42.2-1ubuntu2_arm64.deb
c416cbe4b4b64c622ec07ae6bbdf1627065cc84356763a94126631531c34d1bd 119018 pool/main/l/lame/libmp3lame0_4.0-1_arm64.deb
23d18bad1aa0511914caa041062247f5ea464c2d45a619c7d94f9df0f2ca9a84 175268 pool/main/m/mpg123/libmpg123-0t64_1.33.7-1_arm64.deb
17f51e5b4294614286e28c962b9266464fa378f8760c5c8a8e978dbfa10bc71d 14904 pool/main/m/mtdev/libmtdev1t64_1.1.7-1build1_arm64.deb
62785cf0d484abd0ea786b0a35908c37a545b568005e78f1c46f1ee808ee90ff 167062 pool/main/libm/libmtp/libmtp9t64_1.1.23-1_arm64.deb
944c60f0400f576d1d44d8473a7d25d33a55f1a77d91c15e67c7bf35df650193 1157278 pool/universe/libm/libmysofa/libmysofa1_1.3.5+dfsg-1ubuntu1_arm64.deb
cbfbfc8da292e548ec5adb03031e753c94f14a2274f4a3eebc0f7298c396f350 147376 pool/main/n/ncurses/libncursesw6_6.6+20260608-2_arm64.deb
922ad03de441c26ca6e2a437545b7afdec5cfb6aeb123ee51b6b6a4e5b5a0975 189840 pool/main/n/nettle/libnettle8t64_3.10.2-1_arm64.deb
cf6c119f6406acdbcf3be667e0f90fed2f5db3a9c872fc1a170101191ee4c9a6 110940 pool/main/libn/libnfs/libnfs14_5.0.2-1ubuntu3_arm64.deb
cc7c91a24a390b6f211732c12552517b0283e9453e9bdad1d39db19d14761a66 70644 pool/main/n/nghttp2/libnghttp2-14_1.70.0-1_arm64.deb
485d1141fafe37de3e88d9d0931a9a205b53358a670456815ee853ed2b322aa9 152294 pool/universe/n/norm/libnorm1t64_1.5.9+dfsg-4_arm64.deb
166bdafa785118f4a1466540fe4abcbba055210c5c31057cdb53c6b76bffda3e 23774 pool/main/n/numactl/libnuma1_2.0.19-1build1_arm64.deb
53f0b4dfa389feb269bf46318b60b992f5c650d5febf82258638e89e88680ef5 23026 pool/main/libo/libogg/libogg0_1.3.6-2_arm64.deb
e4a8d06f52f2764adb3ef10037f2ae38e02fedcca9b98e06d897b0a94d84534c 34360 pool/main/libg/libglvnd/libopengl0_1.7.0-3_arm64.deb
ce3749a8f5e2ac7fa2dd2a0332b9801d7a400b2534a37ad71b395f5295bf4eef 178632 pool/main/o/openjpeg2/libopenjp2-7_2.5.4-1.1_arm64.deb
e879d997284b0c0d524bf944a9e631f377bcdad24c8080d7522122c7ed24dcfc 686254 pool/universe/libo/libopenmpt/libopenmpt0t64_0.8.7-1_arm64.deb
f87955a9649c7e76c575843047a2cbf309d29248de439d1cb84f95ebdd959eed 3537984 pool/main/o/opus/libopus0_1.6.1-1_arm64.deb
8c5623c49165656e0cc7f84b8446907fa2b2000b536db3f97bac2d7418a45620 306284 pool/main/p/p11-kit/libp11-kit0_0.26.5-1_arm64.deb
e183ff008fd1768187ffbf1955dec0cd87720a52b165c3c7c972a195a02375e5 235574 pool/main/p/pango1.0/libpango-1.0-0_1.58.0-1_arm64.deb
6feab826357dcd25b7fe78fb8e47211de0202348ea0818a64012b9dfd26b5199 31606 pool/main/p/pango1.0/libpangocairo-1.0-0_1.58.0-1_arm64.deb
675759649d7dec425013687fb900723f171e0113831de942db8ff81a87e2b1bf 51504 pool/main/p/pango1.0/libpangoft2-1.0-0_1.58.0-1_arm64.deb
b2a07b0d0043d7e701cd82f11e73d94c69003ca848b72d5399daf563c267c42d 219758 pool/main/p/pcre2/libpcre2-16-0_10.46-1build1_arm64.deb
f4219ccd273c6987cf3abcba8d2486e43cc771f89a9300fb7da8413015245660 236688 pool/main/p/pcre2/libpcre2-8-0_10.46-1build1_arm64.deb
4c51a0ba95e093b6fe5ec269178cd2f0ef7a1655f6cfd372be0eea6db8f24ca7 161262 pool/universe/libp/libpgm/libpgm-5.3-0t64_5.3.128~dfsg-3_arm64.deb
698cfdd737b50da27a926c262b7ce25370d4e95f182151b2b916ceb9a857c0bb 203872 pool/main/p/pixman/libpixman-1-0_0.46.4-1_arm64.deb
f508923b94dcc20bb72dfda40f12c3e85e781c3c83bf78b79d5cc2dbd649e7a8 187058 pool/main/libp/libpng1.6/libpng16-16t64_1.6.59-1_arm64.deb
a566371c4031e0b6544aeec9ca6c7df28892d69b629e95006c358c67fdc0283b 225414 pool/main/p/protobuf/libprotobuf-lite32t64_3.21.12-17_arm64.deb
1cf8026fb0752553f24d15618a04a0db6fc5a73397749b049f20c2749c454a24 25234 pool/main/libp/libproxy/libproxy1v5_0.5.12-3_arm64.deb
c23c4cd0de3c26734a74e085a7679887190d94c54ccbb320f55df0897433daa0 61148 pool/main/libp/libpsl/libpsl5t64_0.23.3-1_arm64.deb
d489cbddd21ba7819523922872e7669a3999f85127e08d45688c0ff22fcce80f 2042854 pool/universe/q/qt6-base/libqt6core6t64_6.11.2+dfsg-4ubuntu2_arm64.deb
6fe8051b3f27662c64b83d666416b9dc3dfcfc5c1b9e630ee541526eb395682a 278378 pool/universe/q/qt6-base/libqt6dbus6_6.11.2+dfsg-4ubuntu2_arm64.deb
9daa588c10df89cc652c4066068e94a9eb714441ac1ec2abc50413d264146f9d 3393598 pool/universe/q/qt6-base/libqt6gui6_6.11.2+dfsg-4ubuntu2_arm64.deb
414d5ba477c639f25603b562eef98ea870865d9b964024e511cc429a20e956cc 862802 pool/universe/q/qt6-base/libqt6network6_6.11.2+dfsg-4ubuntu2_arm64.deb
f022c929e79f38e27dba3a949e9f7ab437e09c86e720ef2a0ece79b54c34844d 460476 pool/universe/q/qt6-base/libqt6opengl6_6.11.2+dfsg-4ubuntu2_arm64.deb
2d0d5f568d23a5539f1a25defe8a4c54da2ca48d08bb28e6751e3a9f173acada 1857082 pool/universe/q/qt6-declarative/libqt6qml6_6.11.2+dfsg-2ubuntu1_arm64.deb
636f676bb7bc670359b5292352ed8ebdcbef5b7b115b9efa17470a343a9154c2 68958 pool/universe/q/qt6-declarative/libqt6qmlmeta6_6.11.2+dfsg-2ubuntu1_arm64.deb
b35ac0cc1f038b9773609565d50c0b2d07e73429a9f425d134436cdf0384d387 383864 pool/universe/q/qt6-declarative/libqt6qmlmodels6_6.11.2+dfsg-2ubuntu1_arm64.deb
3dbca8ef5d9f9dce710b8e90b1f5a359e99fd9d6e5a327ea23931cdb5a1b0579 38896 pool/universe/q/qt6-declarative/libqt6qmlworkerscript6_6.11.2+dfsg-2ubuntu1_arm64.deb
8de4e4ddd59210b6ae16dbddffd2101590de31b155a3aea45599e4655d6f0d96 2477602 pool/universe/q/qt6-declarative/libqt6quick6_6.11.2+dfsg-2ubuntu1_arm64.deb
1ff7a950f32367ea6db2332cd049afab7233d2243d4f060adc5bc995a9c650cd 858026 pool/universe/q/qt6-declarative/libqt6quickcontrols2-6_6.11.2+dfsg-2ubuntu1_arm64.deb
578c287892949a81667513c8a4974cdfda2e104de4b232e89f4961e3f545bdf9 145194 pool/universe/q/qt6-declarative/libqt6quickshapes6_6.11.2+dfsg-2ubuntu1_arm64.deb
979fc2e1c3337151bf43570b709f0cf36457ca1c582c8e9a6f53d5defe8e1caa 700834 pool/universe/q/qt6-declarative/libqt6quicktemplates2-6_6.11.2+dfsg-2ubuntu1_arm64.deb
be1c60c3173256cca8938805c5624405bbc183e2006cb14189a9f618ea912109 1599354 pool/universe/q/qt6-shadertools/libqt6shadertools6_6.11.2-1_arm64.deb
f1aca95e91adadbff56be93da319f9d01bfe988ff172f4d31a0c6924aae82f42 232124 pool/universe/q/qt6-svg/libqt6svg6_6.11.2-1_arm64.deb
e7d134bb609c2fddd9248ad7ee06bc39604a02736cfc880c961afcbc707b8e91 385478 pool/universe/q/qt6-base/libqt6waylandclient6_6.11.2+dfsg-4ubuntu2_arm64.deb
1b5c553d08aacfa17f5996f4175ce4a0b0422163cdb17f337971a30799de1c8d 2753800 pool/universe/q/qt6-base/libqt6widgets6_6.11.2+dfsg-4ubuntu2_arm64.deb
1b31228e722c7e6067e0f8643e469360a110e13bc9627d1558d4acbc7dd116ac 97806 pool/universe/q/qt6-base/libqt6wlshellintegration6_6.11.2+dfsg-4ubuntu2_arm64.deb
2baa2b350abb75b2a8a484c74e5be993cc410b79393956adfa9326a5dd0e6165 37360 pool/main/libr/librabbitmq/librabbitmq4_0.17.0-1build1_arm64.deb
f2eefd4a8548ee95f831b456299e5957bd1a08a964bdbc0b45bd3bcb94d241d3 800750 pool/universe/r/rust-rav1e/librav1e0.8_0.8.1-11_arm64.deb
ffd2e211b24fb508d904104d68f979dd4222c184375218721764334f1e2bfcff 25892 pool/universe/libr/libraw1394/libraw1394-11_2.1.2-2.1_arm64.deb
2a33f6cd8fa145ca0153812643f7c67dcea525c025eb3923c0d3a6c101eb2132 30394 pool/universe/s/sidplay-libs/libresid-builder0c2a_2.1.1-16build1_arm64.deb
66ee9c6e074a7d567b0cb42a0aa3967adc0d9add58b99d410e67412b6393c50d 108260 pool/universe/libr/librist/librist4_0.2.20+dfsg-1_arm64.deb
73f9b0c92cb4bb6ea578ec299b52d77d39f5177b63a3c5e8471007c8daac94e7 1760710 pool/main/libr/librsvg/librsvg2-2_2.62.1+dfsg-1ubuntu1_arm64.deb
17484c4dde6fbd56c05dd902fecfd2ecdb8182f0da07cee37d8fbec926bcdfe4 1340570 pool/main/libs/libsamplerate/libsamplerate0_0.2.2-4build2_arm64.deb
5f51ea5fa2d8c95a0369dcb45a6c76995a0d3c53d392b67345388c28d09b0525 53486 pool/main/c/cyrus-sasl2/libsasl2-2_2.1.28+dfsg1-11ubuntu2_arm64.deb
fa13bbeed49f7953e4006817b634195594be74c964b38c22509eb70ee0ba8fb6 51696 pool/main/libs/libseccomp/libseccomp2_2.6.1-1ubuntu1_arm64.deb
af65efbf62fa801b24c2416c877b588517f4e754d85652c96ea261abf736a4d4 116030 pool/main/libs/libsecret/libsecret-1-0_0.21.7-2build1_arm64.deb
c8fb70eda25a5a43903420b03fb3ab48e985b6ddb1d3c0ad2223e139beb9682a 93130 pool/main/libs/libselinux/libselinux1_3.11-2.1_arm64.deb
dc63821eccb23cf1784bad5287f9d6bed4e461c836372f5edd30fd5c609ff8af 29074 pool/main/l/lm-sensors/libsensors5_3.6.2-2build1_arm64.deb
439241d8e02c4741871951e08f22a625825f81b7db879754e2617ee1cb770b7a 16004 pool/main/libw/libwebp/libsharpyuv0_1.6.0-0.1_arm64.deb
c74a385d9ae7a04b49b80c81a0819fcdd331f4eb516ec0e0f780161816adce0a 25852 pool/universe/s/shine/libshine3_3.1.1-4_arm64.deb
2849a97a88f09ae5a5c8a410c864ec33d5f9bce9a228c4e1b5093037aef1ee44 49518 pool/main/libs/libshout/libshout3_2.4.6-1build4_arm64.deb
463be03b668044163c780c42ea1af4576f64bd45fca955ea45eb13c3323fac28 96266 pool/universe/s/sidplay-libs/libsidplay2_2.1.1-16build1_arm64.deb
ff3db9035a79798eb66bdc46547d7f07c88cb64fc701cea3d0133f88843e141a 16798 pool/main/libs/libsm/libsm6_1.2.6-1build1_arm64.deb
1e7cbea163e30dcf8fbeff6ca6b8077e4fc6d198167766e030e6cea589884399 30138 pool/main/s/snappy/libsnappy1v5_1.2.2-2_arm64.deb
0d3b66d3fd489a72af2647073fa93dd647ac15a0ef4bea6b9bd780f30f853056 162104 pool/main/libs/libsodium/libsodium26_1.0.22-2_arm64.deb
a119f6af4b68ec722981d18f1fcfbaec80b300881b73178e62c3fb019af91216 56084 pool/universe/libs/libsoxr/libsoxr0_0.1.3-4.1_arm64.deb
3340c2770467177e38de7fe34e39f4aaee885b14afdb60445830e34ab8ac22f1 1156748 pool/universe/libs/libspatialaudio/libspatialaudio2_0.4.1-1_arm64.deb
fbb4396f7d39f249407203e6e20755b0083d840f122c63832f03f6589f845a83 58276 pool/main/s/speex/libspeex1_1.2.1-3build1_arm64.deb
411c450ca3bf3bd6f5ee4e5eaffca634828a9b5ce5518a4e1f1e838a78d3c592 41418 pool/main/s/speexdsp/libspeexdsp1_1.2.1-4_arm64.deb
68a629d846ab69b0fcc9c8da89ac6d861a3d4fd663c0bf0f3c4c475ff1b39f26 329486 pool/universe/s/srt/libsrt1.5-gnutls_1.5.6-1build1_arm64.deb
1bc08bdc8616b880eb171fec2f4b63dc6ab0ea14e121c1cdfba6444445ac49bf 250702 pool/main/libs/libssh/libssh-4_0.12.2-1_arm64.deb
62809c9620360fc58ca21572112fccf90c3d86673c6862835ca30f2a02f6ac86 133136 pool/main/libs/libssh2/libssh2-1t64_1.11.1-6_arm64.deb
94d05d16dab461d132e26165172c756fd39745b28561521f43fa758359ea39e1 2785258 pool/main/o/openssl/libssl4_4.0.3-1ubuntu1_arm64.deb
339619908db6a3e0ac013cf663785fd7870ff68bdab93e728988db5004d3ef40 826870 pool/main/g/gcc-16/libstdc++6_16.2.0-3ubuntu1_arm64.deb
7b4a549fd23c8d2765b9caca9d00f1420049fc0970a3fcd29e4627060eaf4a67 1952506 pool/universe/s/svt-av1/libsvtav1enc4_4.1.0+dfsg-1_arm64.deb
5cbdf3289db389fdf4cb73f61de20fec82fa498ea730c188bd80fe0b23dea92d 67920 pool/universe/f/ffmpeg/libswresample6_8.1.2-2ubuntu2_arm64.deb
becce215ee0f0e9f3d020a91b1e89dd71efbe03780f0078adfc3b4e6fb195efd 3056936 pool/universe/f/ffmpeg/libswscale9_8.1.2-2ubuntu2_arm64.deb
4d18e7ec7434daa0a8373a260b567781e23171ee9aeb631c90f5283e479d849f 500710 pool/main/s/systemd/libsystemd0_261.3-0ubuntu3_arm64.deb
6c206e622aa665a42bcc25a0fdcc96b006e8b00bda2850bdc1375f11a5c40908 423636 pool/main/t/taglib/libtag2_2.3.2-3_arm64.deb
63d38a74ad15cc88fec21f408cdabf857d5c5a9d83887a21915c24b428fa6576 44426 pool/main/libt/libtasn1-6/libtasn1-6_4.21.0-2_arm64.deb
8733d04697cfe0626d5af2fa4384bdb84d31457670f8d0b6199b941a0aa5c8f6 17854 pool/main/libt/libthai/libthai0_0.1.30-3_arm64.deb
5fafa0964e3f3fa18659c09c48162b5533f316c10facf4ab6c90ce9c727e9572 144982 pool/main/libt/libtheora/libtheora1_1.2.0+dfsg-6_arm64.deb
d4d1b0c87db360e278fad6dfffe4a43b47e647e2b94d209224f323570012df5e 55880 pool/main/libt/libtheora/libtheoradec2_1.2.0+dfsg-6_arm64.deb
96496f67a6b1207e3b074382edeb129188ba3f5495086bfdf2593370727a0fec 111270 pool/main/libt/libtheora/libtheoraenc2_1.2.0+dfsg-6_arm64.deb
1a0f4c9b74d7f5e0f1f033118af311432d75165a232a8686a79b5303444a2cb5 104892 pool/main/n/ncurses/libtinfo6_6.6+20260608-2_arm64.deb
3d1d6496f56312a7d6376b6db39113b510aa882f3bda0150d58c8f2996a10ca0 64944 pool/universe/t/tslib/libts0t64_1.22-1.1build2_arm64.deb
6db808245660e9c5b46ce4e93f522affce830f0a3b790bce621647b3177a9bc8 51704 pool/main/t/twolame/libtwolame0_0.4.0-3_arm64.deb
0d875dad6d73a00b620cc78c138b13104a1853b0451ef8736242fff0335f927f 158686 pool/main/s/systemd/libudev1_261.3-0ubuntu3_arm64.deb
6504312506b72a6d27b9c411da83ba0f982b6a32d73ae60b7e972eff2dd208e9 16988 pool/universe/libu/libudfread/libudfread3_1.2.0-3_arm64.deb
d3a260e1668dd17171033bcf9f19726bffb5a01e8e999f77a773f4ec23a7e4dd 25698 pool/universe/libu/libunibreak/libunibreak7_7.0-2_arm64.deb
ee0949fb46a1bc07e516324ae34a8e7d08be4fea362972783d262f541335c7ef 604450 pool/main/libu/libunistring/libunistring5_1.4.2-1_arm64.deb
1d83d4f950dbfb26548b460e90f8bba76720213b4e07c66bc54667f863f1f804 26928 pool/main/libu/liburing/liburing2_2.15-1_arm64.deb
ce9eb9af7a72b62778cae2ab63d1faa87c7f8f91d1fdb95e735a325a286cc41c 55322 pool/main/libu/libusb-1.0/libusb-1.0-0_1.0.30-1_arm64.deb
0acc778b38bfb705c8bc18624e2d6eba8a19ba006e96ade55e276cfed29a8889 37194 pool/main/u/util-linux/libuuid1_2.42.2-1ubuntu2_arm64.deb
f774bc667e4a10a050e2d88ce9cc7612c57019a6cd25c0fda8216b12fc26785b 7158 pool/main/libv/libva/libva-drm2_2.24.1-2_arm64.deb
87f6737a9dd4ed0dbb14f72401278a78c01fe2e2db994851ae8f27616a395bd1 10898 pool/universe/libv/libva/libva-wayland2_2.24.1-2_arm64.deb
e9d6294308c66433dfc701ce9d8fa603ab8ede932898e2355f1f26b1a8f61013 12154 pool/universe/libv/libva/libva-x11-2_2.24.1-2_arm64.deb
876334a7861f75db8808dccbf965d80f7bb0255d1269d608d4f0fefbc2a99f39 76536 pool/main/libv/libva/libva2_2.24.1-2_arm64.deb
231a7a8c03290005c53c4d2d51f98103efac2a7ac76f0a7d61d2b5c74a93ae88 25840 pool/main/libv/libvdpau/libvdpau1_1.5-4_arm64.deb
d4adfb77a7ea7f68f73862ce2e7f2786d997f992508981bb2e37f81c539a878f 96562 pool/main/libv/libvorbis/libvorbis0a_1.3.7-3build2_arm64.deb
543fd0c07887df036cad5a913057dd0c58a60fd6de2709a721900bfce87dfa28 79494 pool/main/libv/libvorbis/libvorbisenc2_1.3.7-3build2_arm64.deb
0061bb6c17b345fc47928b87f4bcdc230e421610ac8ce72bb3f6cbf8231acb5a 16952 pool/main/libv/libvorbis/libvorbisfile3_1.3.7-3build2_arm64.deb
6f988feb9d4136baf981b90c759e5f478172693f4e487fd8dddcb2bd0773bd69 1334956 pool/main/libv/libvpx/libvpx12_1.16.0-3_arm64.deb
12409a81bae015a1d39e0779ab88801aa8582a45ca442ca093b79f1e2d1f0b49 28454 pool/main/libw/libwacom/libwacom9_2.18.0-1_arm64.deb
f3efe7937ad9b678bc61279e7be74a4881a779750c275e8a2f174f6026be9c79 28430 pool/main/w/wayland/libwayland-client0_1.26.0-1_arm64.deb
f4a37c98a9e185630e486e59152caa621cfa5937be0fefed996bd81e5fd24f05 10750 pool/main/w/wayland/libwayland-cursor0_1.26.0-1_arm64.deb
bdf9650abfcc7e31f872f28a859d8613c62d79e19db141b5e3d6ed2d7324d52c 6050 pool/main/w/wayland/libwayland-egl1_1.26.0-1_arm64.deb
4d1353a7913855e5d372d428f9212cdb5fa99f3a3892b850a5787faf86bad188 203926 pool/main/libw/libwebp/libwebp7_1.6.0-0.1_arm64.deb
945ce223d1feee2b3a8ecb8a922c1cba00351698379cfd358b8d97eaeea1788e 25440 pool/main/libw/libwebp/libwebpmux3_1.6.0-0.1_arm64.deb
955ede3dfadc55c6257f5d8d2d7ed2f60891afc79c310c76f238bc2f1c83f7de 652114 pool/main/libx/libx11/libx11-6_1.8.13-1_arm64.deb
8188c233d59dc419205c314ef8f230fc83ca7a3e7e9b9671f18b469fd3e428ae 114288 pool/main/libx/libx11/libx11-data_1.8.13-1_all.deb
89a98329e5251691050be79fccb10a4bee31cd538c310300795893cb9a46a2c8 8126 pool/main/libx/libx11/libx11-xcb1_1.8.13-1_arm64.deb
aa93a5a9b477ce24601f30cd2a0694da43b947722fadc345b5f6961fcaff6cd6 539496 pool/universe/x/x264/libx264-165_0.165.3223+git20250910.0480cb0-1_arm64.deb
1dda862507c656740c28e8d6c18ba57cf860b08c6594ab901e761002bb5929d2 2405088 pool/universe/x/x265/libx265-216_4.2-3_arm64.deb
2df4a14fea0c98f2e52c8ad3e2cfed6f5d40b66e5aa15af01eba24edfe2686ae 7644 pool/main/libx/libxau/libxau6_1.0.11-1build2_arm64.deb
ff261935d3c6941a8a84d43d31073626fb8768d9abb30978587fa116f8ca8fed 10598 pool/universe/x/xcb-util-cursor/libxcb-cursor0_0.1.6-1_arm64.deb
a3f538fb0f99824a36ce248d91d87bba985006cc19554c44eee214482c588368 7624 pool/main/libx/libxcb/libxcb-dri3-0_1.17.0-2ubuntu1_arm64.deb
d9dea4d64d7b5c33cabdaf0cccc67c4eed1a6f400e8ea2e71d0d581f9672b0c8 25128 pool/main/libx/libxcb/libxcb-glx0_1.17.0-2ubuntu1_arm64.deb
87751190cc0c61c151937d4f17ea74da6a8b40d3571e92d9a463d0f9dfabed9a 10924 pool/universe/x/xcb-util-wm/libxcb-icccm4_0.4.2-1build1_arm64.deb
e7c00280d66ec69c4b0516a295ca14c7b2000f8068b67e2532b777c90b508f09 10806 pool/universe/x/xcb-util-image/libxcb-image0_0.4.0-2build2_arm64.deb
72282e112ef179672b38c777f40bb8d4145512f1382be76ee05307bc752bd2ed 8790 pool/universe/x/xcb-util-keysyms/libxcb-keysyms1_0.4.1-1build1_arm64.deb
511b6c9afab2790d10f808c1bd1a24c81cedeb6600ed1ad517a17c8e9a5ef23b 6198 pool/main/libx/libxcb/libxcb-present0_1.17.0-2ubuntu1_arm64.deb
64bce047a66f7f8ce5a64f93fd43c946e74c2cf679ee142e9502891ad362963f 18060 pool/main/libx/libxcb/libxcb-randr0_1.17.0-2ubuntu1_arm64.deb
dcf55b5eeb0c44bbc2b09c466e145f9eb208059af6e1ef340c4090e018865fed 10412 pool/universe/x/xcb-util-renderutil/libxcb-render-util0_0.3.10-1build1_arm64.deb
2a623dd24bc7cf5e80f2fc8ee537dab02b70dbb72a68903676a99a629cd40356 16412 pool/main/libx/libxcb/libxcb-render0_1.17.0-2ubuntu1_arm64.deb
7fabfb1ef40ab742b432dfb2e2244ab292364ef098e8607259b95ad150256e5b 6360 pool/main/libx/libxcb/libxcb-shape0_1.17.0-2ubuntu1_arm64.deb
dbcf77b20a17a95fbe3ca52c5cd607a682ada8f70eb7c36dbcf1d8b2aab84533 5938 pool/main/libx/libxcb/libxcb-shm0_1.17.0-2ubuntu1_arm64.deb
4904208813f265e5cc452d0eac62501d3b42a9d0c326d447d8e81bacd0604c78 9620 pool/main/libx/libxcb/libxcb-sync1_1.17.0-2ubuntu1_arm64.deb
9b2b2a5970eb3870488e150caa6d6da50752ec832986b670bb9af477552b28ef 10652 pool/main/x/xcb-util/libxcb-util1_0.4.1-1build1_arm64.deb
619b45cdb525ed16a9ff466dd11497d1361482dbefa31da2029cb209fd8dbab2 10430 pool/main/libx/libxcb/libxcb-xfixes0_1.17.0-2ubuntu1_arm64.deb
5b75a138be89419f953db6ebf6dab6aeba85cdd41ee8f56b3eb8a892b04ccca1 33270 pool/main/libx/libxcb/libxcb-xinput0_1.17.0-2ubuntu1_arm64.deb
62a2646163addecfffdc76125603bdce6096cf2739631e3737ecbd5759bdef32 32200 pool/main/libx/libxcb/libxcb-xkb1_1.17.0-2ubuntu1_arm64.deb
59fa782e45c93a024851df6fb92d5a0d5c84416898b9640c35ece50d1f2fdfda 49190 pool/main/libx/libxcb/libxcb1_1.17.0-2ubuntu1_arm64.deb
e90265c37e823b293a4c0db30a906772d6f675d15a73c747c7431b5a5b0db8e6 10856 pool/main/libx/libxdmcp/libxdmcp6_1.1.5-2_arm64.deb
ca31152c03800241e64bb8623a642493bfc76bcfa151398931e92f277dc85fb7 30222 pool/main/libx/libxext/libxext6_1.3.4-1build3_arm64.deb
04c2b8fb6d291f09b61a8ff0f1272af986989a53272706593c96f52604c20383 11368 pool/main/libx/libxfixes/libxfixes3_6.0.0-2build2_arm64.deb
8e248cb094bb3508e5c68ab5e89572cd82ea3fe2639b49f2b7d9dbefd4fa31ef 13990 pool/main/libx/libxkbcommon/libxkbcommon-x11-0_1.13.1-1_arm64.deb
5e38f3f1edc2518779a1f687e92c105d8a75a80a3d72907b164565b9b951d264 156102 pool/main/libx/libxkbcommon/libxkbcommon0_1.13.1-1_arm64.deb
48677474dd75af9917aac636c21a26f02f3748ad066f70d8f34eebe1ff65ccea 607592 pool/main/libx/libxml2/libxml2-16_2.15.4+dfsg-1_arm64.deb
68d8632814a9152392467aec92d93ea1c37ef254592fb263bee7c4fe946393b7 19312 pool/main/libx/libxrender/libxrender1_0.9.12-1build1_arm64.deb
4b288951c1ce9fa001640ee8f080505fa88f4b82039719199109c82082c9c7dd 5482 pool/main/libx/libxshmfence/libxshmfence1_1.3.3-1build1_arm64.deb
1b3c5e5fbe6d657cc41116fec5a31bcf0c7db7b6e1c346c7082f8740eb7ccfed 171150 pool/universe/x/xvidcore/libxvidcore4_1.3.7-3_arm64.deb
e76a55383d516ee68fed55ec15f94cf375a6f0f1ca349958ce0f02d72d507112 10228 pool/main/libx/libxxf86vm/libxxf86vm1_1.1.4-2_arm64.deb
f42050b57b43fdccb5ce91684cf7dafd01a2d9e38119c2643c718b3fb3607efd 21674 pool/main/x/xxhash/libxxhash0_0.8.3-2build1_arm64.deb
15e9f2e2322c03d25e051ae6e0ba03f372b060c5a2e1c289f13f90a1524f0428 243186 pool/universe/z/zeromq3/libzmq5_4.3.5-1build4_arm64.deb
4a3c2990406d5f1b5aed648c3674b06e0958ba20adfe8fcfae293b3c998ba876 275684 pool/main/libz/libzstd/libzstd1_1.5.7+dfsg-4_arm64.deb
c87186571e0fa52a12b9623b24f870027d3b2cca14e0b45b5c923f8c59ca479a 258224 pool/universe/z/zvbi/libzvbi0t64_0.2.45-1_arm64.deb
932129c4c5834d2db4ecfc9866a3f9effb2615db56628557478a970cf7d021b7 12763014 pool/main/m/mesa/mesa-libgallium_26.2.4-1ubuntu1_arm64.deb
f5743c6370b2cb91bddd9c3d835ddc93e096d4c65b4be6e5cb7b14a2c045d306 41052 pool/main/o/ocl-icd/ocl-icd-libopencl1_2.3.4-1_arm64.deb
7e1c7e6ecedf0338f58689f62aac13e3a895e1a91e813b98ddad70cfe7e77e51 362440 pool/universe/q/qt6-5compat/qml6-module-qt5compat-graphicaleffects_6.11.2-1_arm64.deb
9f516f75ffa35cf739e1ee53b88fe9fcb5daf9193784be19edba8d4e75804dc5 14510 pool/universe/q/qt6-declarative/qml6-module-qtqml_6.11.2+dfsg-2ubuntu1_arm64.deb
d325b82c87287f3e7a4bed8d94a5bb031df4ce173086cb14581fb15432a92c04 19300 pool/universe/q/qt6-declarative/qml6-module-qtqml-models_6.11.2+dfsg-2ubuntu1_arm64.deb
93582be950571bccbbf33cbdf1a8cb64577ba65a08456a90ce68ce4daf549be2 13692 pool/universe/q/qt6-declarative/qml6-module-qtqml-workerscript_6.11.2+dfsg-2ubuntu1_arm64.deb
bfd1f7944d46dbda916e0107d7baa12fd709495a0615c757d21447547015c22f 63802 pool/universe/q/qt6-declarative/qml6-module-qtquick_6.11.2+dfsg-2ubuntu1_arm64.deb
50cf1fecb17f7c79718fb8b28c3f13f54fd104d98c95a5d7e4d7af4f82fe4f1b 109598 pool/universe/q/qt6-declarative/qml6-module-qtquick-controls_6.11.2+dfsg-2ubuntu1_arm64.deb
98022bf26747b5a412968de4ad96bb56000854dda33e3d8b2ddd57653cefce61 121700 pool/universe/q/qt6-declarative/qml6-module-qtquick-layouts_6.11.2+dfsg-2ubuntu1_arm64.deb
b940ae3a24d856539699cc967af6ba1f5db61700577911c1a3c170a971d28cc4 15838 pool/universe/q/qt6-declarative/qml6-module-qtquick-shapes_6.11.2+dfsg-2ubuntu1_arm64.deb
52da985ed97bc8d5da9ce1bb80ab69169497eaa02b028a4b93e2c68599292d44 32716 pool/universe/q/qt6-declarative/qml6-module-qtquick-templates_6.11.2+dfsg-2ubuntu1_arm64.deb
c3a045a12044131cf7c9d7b10dc5885640c747ac7979fe728c0339bdf2013911 13794 pool/universe/q/qt6-declarative/qml6-module-qtquick-window_6.11.2+dfsg-2ubuntu1_arm64.deb
df105bdf4359978a36c1606e3406058e5a867a90cdf1829447eaa7c3e5c166ff 31324 pool/universe/q/qt6-svg/qt6-svg-plugins_6.11.2-1_arm64.deb
6a73499c1d854fcbf2687295f78710f6b71a8020e2431ed29f079da74d618d6e 104902 pool/universe/q/qt6-wayland/qt6-wayland_6.11.2-1_arm64.deb
78e6bd33378fff7e749c9443f5e16feb440048a8cc741b19a87173eb8c7d1a8b 394062 pool/main/x/xkeyboard-config/xkb-data_2.48-1_all.deb
09a3263ccf28dff77d6ca0f8525f93a00dd4a9e3f0503b4be8fd9e1fa2d71daf 64380 pool/main/z/zlib/zlib1g_1.3.dfsg+really1.3.2-3ubuntu1_arm64.deb
`,Zi=`# mpv on guest VA-API: see mpv.sh. Edit freely; mpv.sh reads only this file.
hwdec=vaapi
vo=dmabuf-wayland
video-sync=desync
ao=alsa
# The builtin scripts: start-up time, and work on every frame.
osc=no
ytdl=no
load-console=no
load-stats-overlay=no
load-select=no
load-commands=no
load-positioning=no
load-auto-profiles=no
`,Qi=`https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4`,$i={id:`mpv`,title:`mpv`,desc:`The mpv media player with hardware video decode (VA-API on the browser's WebCodecs), in a window on the page`,icon:{svg:`<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 2.2a7.8 7.8 0 1 0 0 15.6 7.8 7.8 0 0 0 0-15.6ZM10 8l6.5 4-6.5 4Z"/>`},colors:[`#8b5cf6`,`#2e1065`],needs:{net:!0,sound:!0,wayland:!0},packages:{debian:[`mpv`,`curl`]},files:{"mpv.conf":Zi,"mpv.sh":{content:String.raw`#!/bin/sh
# mpv with hardware decode through VA-API, in a window on the page.
#   ./mpv.sh [mpv options] [FILE or URL ...]
# Without a file it plays a sample (Big Buck Bunny, 1080p H.264), in a loop.
# Only mpv.conf here is read (--no-config), not ~/.config/mpv.
here=$(dirname "$(readlink -f "$0")")
conf="--no-config --include=$here/mpv.conf"
for a; do
	case $a in -*) ;; *) exec mpv $conf "$@" ;; esac
done
sample=$here/${Qi.slice(Qi.lastIndexOf(`/`)+1)}
if [ ! -s "$sample" ]; then
	echo "Fetching the sample (5 MB)..."
	curl -fL --retry 2 -o "$sample.part" "${Qi}" && mv "$sample.part" "$sample" || {
		echo "Could not fetch the sample (is the network up?). Play a file of your own: ./mpv.sh FILE"
		exit 1
	}
fi
echo "space pauses, arrows seek, m mutes, f is full screen, q quits."
exec mpv $conf --loop-file=inf "$@" "$sample"
`,mode:493}},commands:[`./mpv.sh`]},ea=`--no-config --profile=low-latency --untimed --osc=no --load-scripts=no --ytdl=no --autofit=75%x75%`,ta=String.raw`#!/bin/sh
# The camera (/dev/video0) in a window on the page.
#   ./camera.sh [480|720|1080] [raw] [mpv options]
# 480 (640x480) by default; raw: uncompressed frames drawn through guest GL
# instead of the host's H.264 decoded on VA-API. q quits, f is full screen.
size=640x480 raw=
while [ $# -gt 0 ]; do
	case $1 in
	480) size=640x480 ;;
	720) size=1280x720 ;;
	1080) size=1920x1080 ;;
	raw) raw=1 ;;
	*) break ;;
	esac
	shift
done
[ -e /dev/video0 ] || { echo "No camera: /dev/video0 is missing (the page's camera is off with ?cam=0)."; exit 1; }
echo "The browser asks for the camera the first time; frames are black until it is allowed."
echo "q quits, f is full screen."
if [ -n "$raw" ]; then
	exec mpv ${ea} --vo=gpu --hwdec=no \
		--demuxer-lavf-o-add=input_format=yuv420p --demuxer-lavf-o-add=video_size=$size \
		"$@" av://v4l2:/dev/video0
fi
exec mpv ${ea} --hwdec=vaapi --vo=dmabuf-wayland \
	--demuxer-lavf-o-add=input_format=h264 --demuxer-lavf-o-add=video_size=$size \
	"$@" av://v4l2:/dev/video0
`,na=String.raw`#!/bin/sh
# The microphone (ALSA's default capture) as a waveform with a level meter,
# in a window on the page. Nothing is played back.
#   ./mic.sh [mpv options]
echo "The browser asks for the microphone the first time; it is silent until it is allowed."
echo "q quits."
exec mpv ${ea} --vo=gpu --force-window=yes --title=Microphone \
	--lavfi-complex='${`[aid1]asplit[a][b];[a]showwaves=s=800x300:mode=cline:rate=30:colors=0x22c55e[w];[b]showvolume=r=30:w=760:h=24:f=0.9:dm=1[v];[w][v]overlay=x=20:y=10:format=auto[vo]`}' "$@" av://alsa:default
`,ra={id:`camera`,title:`Camera`,desc:`The browser's camera and microphone in windows on the page: the camera's H.264 decoded on VA-API in mpv, the microphone as a waveform and level meter`,icon:{svg:`<path fill-rule="evenodd" d="M9 4h6l1.6 2.2H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.2a2 2 0 0 1 2-2h3.4Zm3 4.3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/>`},colors:[`#14b8a6`,`#042f2e`],needs:{camera:!0,wayland:!0},packages:{debian:[`mpv`]},files:{"camera.sh":{content:ta,mode:493},"mic.sh":{content:na,mode:493}},commands:[`./camera.sh`]},ia=`0.20.1`,aa=`filmcraft-${ia}-linux-aarch64.AppImage`,oa=`storytold/filmcraft/releases/download/v${ia}/${aa}`,sa=`https://github.com/${oa}`,ca=`https://mirror.unkernel.dev/github/${oa}`,la=`487c1750281285de67f68752e1154332b08993c95aee2b4271e4164ec3c33365`,ua=102885896,da=`$HOME/.local/filmcraft-${ia}`,fa=Pn({id:`media`,title:`Media`,desc:`VLC, mpv, FilmCraft, internet radio and speech`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></g>`},colors:[`#ec4899`,`#500724`]},[Ji,$i,ra,{id:`filmcraft`,title:`FilmCraft`,desc:`The FilmCraft video editor in a window on the page, its effects on this browser's WebGPU (guest Vulkan); its AppImage (98 MiB) is fetched on first run`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 10h17v9.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1Z"/><path d="m3.2 9.6-.5-2.9a1 1 0 0 1 .8-1.2l14.8-2.6a1 1 0 0 1 1.2.8l.5 2.9Z"/><path d="m8 4.8 2.6 3.6M13.4 3.9l2.6 3.6" stroke-linecap="round"/></g>`},colors:[`#f97316`,`#431407`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:[`libvulkan1`,`libwayland-client0`,`libwayland-cursor0`,`libwayland-egl1`,`libxkbcommon0`,`libasound2t64`,`curl`,`ca-certificates`]},files:{"filmcraft.sh":{content:String.raw`#!/bin/sh
# FilmCraft ${ia} in a window on the page, on guest Vulkan. Written by the
# unkernel launcher's FilmCraft app.
#   ./filmcraft.sh [filmcraft arguments]
# The first run extracts the AppImage into ~/.local/filmcraft-${ia};
# delete that directory to extract it again.
set -e
NAME=${aa}
SHA=${la}
APP=${da}
B='\033[1m' R='\033[31m' N='\033[0m'
die() { printf "$R%s$N\n" "$*" >&2; exit 1; }

if [ ! -x "$APP/AppRun" ]; then
	free=$(df -Pk "$HOME" | awk 'NR == 2 { print int($4 / 1024) }')
	[ "$free" -ge 500 ] || die "FilmCraft needs 500 MiB on the disk, $free MiB free."
	if ! echo "$SHA  $NAME" | sha256sum -c --quiet 2>/dev/null; then
		printf "$B%s$N\n" "Fetching FilmCraft ${ia} (aarch64 AppImage, 98 MiB)"
		rm -f "$NAME"
		# The page's mirror first (plain HTTP, answered by the page's fetch()), then GitHub.
		curl -fsL -o "$NAME" "http://mirror.unkernel.dev/github/${oa}" 2>/dev/null || curl -fL# -o "$NAME" "${sa}"
		echo "$SHA  $NAME" | sha256sum -c --quiet || { rm -f "$NAME"; die "FilmCraft: wrong SHA-256, deleted"; }
	fi
	echo "Extracting..."
	chmod +x "$NAME"
	rm -rf squashfs-root
	./"$NAME" --appimage-extract >/dev/null
	mkdir -p "$(dirname "$APP")"
	rm -rf "$APP" && mv squashfs-root "$APP" && rm -f "$NAME"
	printf "$B%s$N\n" "FilmCraft is in $APP"
fi
# In the foreground: this script lasts as long as FilmCraft, and its output is the log.
exec "$APP/AppRun" --graphics default "$@"
`,mode:493}},downloads:[{url:ca,cors:!0,sha256:la,size:ua,path:aa,unless:`test -x "${da}/AppRun"`}],commands:[`./filmcraft.sh`]},{id:`radio`,title:`Radio`,desc:`SomaFM internet radio (Groove Salad, Drone Zone, DEF CON Radio...) played by mpg123 on the guest's sound card`,icon:{svg:`<path d="M6.5 8 17.8 2.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path fill-rule="evenodd" d="M4.5 8h15A2.5 2.5 0 0 1 22 10.5v8a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-8A2.5 2.5 0 0 1 4.5 8Zm3.8 2.6a3.9 3.9 0 1 0 0 7.8 3.9 3.9 0 0 0 0-7.8Zm0 2.4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm5.4-1.6h5.8v1.5h-5.8Zm0 3h5.8v1.5h-5.8Z"/>`},colors:[`#f59e0b`,`#9f1239`],needs:{net:!0,sound:!0},files:{"radio.sh":{content:String.raw`#!/bin/sh
# Internet radio from SomaFM (somafm.com): listener-supported, commercial-free
# stations from San Francisco, played by mpg123 on the sound card. Add a
# station as a line below: SomaFM's channel id, then its name.
STATIONS='groovesalad Groove Salad: a nicely chilled plate of ambient and downtempo beats
dronezone Drone Zone: atmospheric textures with minimal beats
spacestation Space Station Soma: tune in, turn on, space out
secretagent Secret Agent: the soundtrack for your stylish, mysterious, dangerous life
defcon DEF CON Radio: music for hacking
u80s Underground 80s: UK synthpop and a bit of new wave'

trap : INT
B='\033[1m' D='\033[90m' N='\033[0m'
count=$(printf '%s\n' "$STATIONS" | wc -l)

menu() {
	printf "\n$B%s$N\n" "SomaFM internet radio"
	printf "$D%s$N\n" "Commercial-free, listener-supported radio from San Francisco: somafm.com." \
		"If you enjoy it, SomaFM lives on donations: somafm.com/support"
	printf '%s\n' "$STATIONS" | while read -r id name; do
		i=$((${`$`}{i:-0} + 1))
		printf "  $B%d$N  %s\n" "$i" "$name"
	done
	printf "  $B%s$N  %s\n" 0 "quit"
}

fail() {
	printf "\n%s\n" "$1"
	printf "$D%s$N" "Press Enter for the menu."
	read -r _ || true
}

play() {
	id=$1 name=$2
	printf "\n$B%s$N\n" "$name"
	# The station's playlist names its servers (one stream URL per FileN= line).
	urls=$(wget -q -T 15 -O - "http://somafm.com/nossl/$id.pls" | tr -d '\r' | sed -n 's/^File[0-9]*=//p')
	if [ -z "$urls" ]; then
		fail "Could not get the station's playlist from somafm.com (is the network up?)."
		return
	fi
	printf "$D%s$N\n" "space pauses (for a longer break, quit: the stream keeps arriving while paused)," \
		"+ and - set the volume, q goes back to the menu."
	# -C: keys. The servers in order: mpg123 plays the next when one fails or
	# drops, --timeout being how long it waits for data.
	# shellcheck disable=SC2086
	mpg123 -C -o alsa --timeout 15 $urls || fail "$name stopped: no server answered, or the stream broke off."
}

while :; do
	menu
	printf 'Station (1-%d, 0 quits): ' "$count"
	read -r n || { echo; exit 0; }
	case $n in
	0 | q | Q) exit 0 ;;
	"") continue ;;
	*[!0-9]*) echo "Pick a number from the list." ;;
	*)
		line=$(printf '%s\n' "$STATIONS" | sed -n "${`$`}{n}p" 2>/dev/null)
		if [ -z "$line" ] || [ "$n" -lt 1 ]; then
			echo "Pick a number from 1 to $count."
		else
			play "${`$`}{line%% *}" "${`$`}{line#* }"
		fi
		;;
	esac
done
`,mode:493}},packages:{alpine:[`mpg123`],debian:[`mpg123`,`wget`]},commands:[`./radio.sh`]},{id:`speak`,title:`Speak`,desc:`The guest talks: eSpeak introduces this Linux, tells the time and says what you type, on the sound card`,icon:{svg:`<path d="M3 9.2h3.6L12 4.8v14.4l-5.4-4.4H3z"/><path d="M15.4 9a4.2 4.2 0 0 1 0 6M18.2 6.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`},colors:[`#8b5cf6`,`#1e1b4b`],needs:{net:!0,sound:!0},files:{"speak.sh":{content:String.raw`#!/bin/sh
# The machine speaks: eSpeak, a speech synthesizer, running on aarch64 Linux
# in the browser and playing through the guest's sound card.
export JACK_NO_START_SERVER=1
LOG=/tmp/speak.log
B='\033[1m' D='\033[90m' C='\033[36m' N='\033[0m'
VOICE=en+m7
trap : INT
# The voice variants: /usr/share/espeak-data on Alpine, under
# /usr/lib/<triplet> on Debian.
VARIANTS=
for d in /usr/share/espeak-data /usr/lib/*/espeak-data; do
	if [ -d "$d/voices/!v" ]; then VARIANTS=$d/voices/!v; fi
done

# speak VOICE TEXT. portaudio's device probe writes its findings to stderr
# on every start; they go to the log, shown only when espeak fails.
speak() {
	printf '%s\n' "$2" | espeak -v "$1" -s 165 2>"$LOG" && return
	printf "$D%s$N\n" "espeak failed (voice $1):"
	grep -v -i -e '^ALSA lib' -e jack "$LOG" | tail -n 3
	return 1
}

# say TEXT [SPOKEN]: print TEXT, then speak SPOKEN (default TEXT).
say() {
	printf "$C»$N %s\n" "$1"
	speak "$VOICE" "${`$`}{2:-$1}"
}

# whisper TEXT [SPOKEN]: an aside, printed dim and whispered.
whisper() {
	printf "$D»$N $D%s$N\n" "$1"
	speak en+whisper "${`$`}{2:-$1}"
}

intro() {
	kver=$(uname -r | sed 's/[^0-9.].*//')
	up=$(cut -d. -f1 /proc/uptime)
	if [ "$up" -lt 120 ]; then up="$up seconds"; else up="$((up / 60)) minutes"; fi
	procs=$(ls -d /proc/[0-9]* | wc -l)

	say "Hello! I am Linux $kver, running in your browser."
	whisper "(psst: on an emulated Arm processor, inside WebAssembly)" \
		"psst. on an emulated arm processor, inside WebAssembly."
	say "I have been up for $up, with $procs processes running."
}

# The time in words, the way a speaking clock says it.
clock() {
	stop=
	trap 'stop=1' INT
	printf "\n$B%s$N\n$D%s$N\n" "Talking clock" "The time every 10 seconds. Ctrl-C stops."
	while [ -z "$stop" ]; do
		now=$(date +%s)
		sleep $((10 - now % 10))
		[ -n "$stop" ] && break
		set -- $(date '+%I %M %S %p %H:%M:%S')
		h=${`$`}{1#0} m=${`$`}{2#0} s=${`$`}{3#0}
		case $m in
		0) m="o'clock" ;;
		[1-9]) m="oh $m" ;;
		esac
		[ "$s" = 0 ] && s=exactly || s="and $s seconds"
		say "$5" "It is $h $m $4, $s."
	done
	trap : INT
}

words() {
	printf "\n$B%s$N\n$D%s$N\n" "Say what you type" \
		"Enter says the line. /f3, /m7, /croak, /whisper or a language (/de, /fr, /es...) changes the voice; an empty line goes back."
	while printf "$B%s$N " "say ($VOICE)>" && read -r line; do
		case $line in
		"") return ;;
		/*)
			v=${`$`}{line#/}
			# A variant (in !v) goes on top of English; anything else is a language.
			if [ -e "$VARIANTS/$v" ]; then v="en+$v"; fi
			speak "$v" "$v" && VOICE=$v
			;;
		*) speak "$VOICE" "$line" ;;
		esac
	done
	echo
}

TOUR='en+f3|I can speak in different voices.
en|This is the plain one.
en+croak|This one has a frog in its throat.
en+whisper|I can whisper, too.
en-sc|And I can speak with a Scottish accent.
de|Hallo! Ich bin Linux und laufe in deinem Browser.
fr|Bonjour ! Je suis Linux, et je tourne dans ton navigateur.
es|¡Hola! Soy Linux y funciono en tu navegador.
it|Ciao! Sono Linux e giro nel tuo browser.
pt-br|Olá! Eu sou o Linux, rodando no seu navegador.
ru|Привет! Я Линукс, и я работаю в твоём браузере.'

tour() {
	printf "\n$B%s$N\n" "Voices and languages"
	stop=
	trap 'stop=1' INT
	# A here-document, not a pipe: the loop must run in this shell to see stop.
	while IFS='|' read -r v text; do
		[ -n "$stop" ] && break
		printf "$D%-11s$N %s\n" "$v" "$text"
		speak "$v" "$text"
	done <<EOF
$TOUR
EOF
	trap : INT
	[ -n "$stop" ] && return
	n=$(espeak --voices | tail -n +2 | wc -l)
	printf "$C»$N %s\n" "eSpeak has $n voices in this package: try them with /name in option 3."
	speak "$VOICE" "e speak has $n voices in this package. Try them in option 3."
}

menu() {
	printf "\n$B%s$N\n" "Speak: Linux with a voice"
	printf "  $B%s$N  %s\n" 1 "introduce yourself" 2 "talking clock" 3 "say what I type" 4 "voices and languages" 0 quit
}

printf "$D%s$N\n" "Turn your sound on. Ctrl-C cuts a sentence short."
intro
while :; do
	menu
	printf 'Choice (1-4, 0 quits): '
	read -r n || { echo; exit 0; }
	case $n in
	1) intro ;;
	2) clock ;;
	3) words ;;
	4) tour ;;
	0 | q | Q) exit 0 ;;
	"") ;;
	*) echo "Pick a number from the menu." ;;
	esac
done
`,mode:493}},packages:{alpine:[`espeak`],debian:[`espeak`]},commands:[`./speak.sh`]},{id:`dos`,hidden:!0,title:`FreeDOS`,desc:`FreeDOS 1.2 booting on a PC emulated by qemu-system-i386, inside the aarch64 Linux in your browser`,icon:{svg:`<path fill-rule="evenodd" d="M4 2h13l5 5v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 1.5v5.5h9V3.5Zm5.5 1h2v3.5h-2ZM5.5 13v7.5h13V13Z"/><path opacity=".55" d="M7.5 15h9v1.2h-9Zm0 2.5h6.5v1.2H7.5Z"/>`},colors:[`#2563eb`,`#0b1d4d`],needs:{net:!0},community:!0,files:{"dos.sh":{content:String.raw`#!/bin/sh
# FreeDOS on an emulated PC: qemu-system-i386 (an aarch64 program) boots the
# FreeDOS 1.2 boot floppy, with its installer removed, to an A:\> prompt.
set -e
IMG=fdos12.img
URL=https://www.ibiblio.org/pub/micro/pc-stuff/freedos/files/distributions/1.2/official/FD12FLOPPY.zip
export MTOOLS_SKIP_CHECK=1
B='\033[1m' D='\033[90m' N='\033[0m'

# dos FILE: write stdin to FILE on the image, with DOS line ends.
dos() { sed 's/$/\r/' > dos.tmp && mcopy -o -i FLOPPY.img dos.tmp "::$1" && rm dos.tmp; }

if [ ! -f "$IMG" ]; then
	printf "$D%s$N\n" "Fetching the FreeDOS 1.2 boot floppy (839 KB) from ibiblio.org"
	rm -f fd12.zip FLOPPY.img
	wget -q -O fd12.zip "$URL" || { echo "dos.sh: could not download $URL" >&2; exit 1; }
	unzip -oq fd12.zip FLOPPY.img
	rm fd12.zip
	# The least that boots to a prompt: no installer, no HIMEM, no CD-ROM
	# drivers, no disk cache, and no F5/F8 wait (SWITCHES=/F /N).
	mdel -i FLOPPY.img ::SETUP.BAT
	dos FDCONFIG.SYS <<'EOF'
SWITCHES=/F /N
FILES=20
BUFFERS=10
LASTDRIVE=E
SHELL=\COMMAND.COM \FDSETUP\BIN /E:1024 /P=\AUTOEXEC.BAT
EOF
	dos AUTOEXEC.BAT <<'EOF'
@echo off
set DOSDIR=\FDSETUP
set PATH=\FDSETUP\BIN
set DIRCMD=/OGN
rem Halt the CPU while DOS waits for a key, so qemu idles too.
FDAPM APMDOS >NUL
alias halt=fdapm poweroff
alias shutdown=fdapm poweroff
cls
echo FreeDOS 1.2, on a PC emulated by qemu-system-i386, an aarch64 program,
echo on Linux compiled to WebAssembly, running in your browser.
echo.
echo Try DIR /W, VER, MEM, or EDIT NOTES.TXT (A: is writable and kept).
echo HALT turns the PC off and returns to Linux.
echo.
rem Tell dos.sh the prompt is up, so it can save the machine here.
echo READY>COM1
EOF
	mv FLOPPY.img "$IMG"
fi

# The machine saved at the prompt fits only the floppy it was saved with:
# once DOS has written to the floppy, boot again (and save again).
STATE=freedos.state
[ -f "$STATE" ] && [ "$IMG" -nt "$STATE" ] && rm -f "$STATE"
rm -f ctl.in ctl.out com1.log
mkfifo ctl.in ctl.out
cat ctl.out >/dev/null &

# -nodefaults: no CD-ROM for the BIOS to probe, no parallel port. COM1 goes
# to a file (AUTOEXEC.BAT's READY), and a second monitor reads ctl.in.
set -- -display curses -nodefaults -vga std -m 4 -no-reboot \
	-accel tcg,thread=single -monitor vc -serial file:com1.log \
	-chardev pipe,id=ctl,path=ctl -mon chardev=ctl,mode=readline \
	-drive file="$IMG",format=raw,if=floppy -boot a
watcher=
if [ -f "$STATE" ]; then
	printf "\n$B%s$N\n" "Resuming FreeDOS at its prompt"
	set -- "$@" -incoming "exec:gzip -dc $STATE"
else
	printf "\n$B%s$N\n" "Booting FreeDOS on qemu-system-i386 (once: later runs resume at the prompt)"
	# At READY: pause, save the machine (HMP's migrate returns when it is
	# written), run on.
	(
		i=0
		until grep -q READY com1.log 2>/dev/null; do
			i=$((i + 1)); [ $i -lt 600 ] || exit 0
			sleep 1
		done
		sleep 1
		printf '%s\n' stop "migrate \"exec:gzip -c > $STATE.tmp && mv $STATE.tmp $STATE\"" cont > ctl.in
	) &
	watcher=$!
fi
printf "$D%s$N\n" "HALT at the A:\\> prompt powers off; Esc then 2 opens qemu's monitor (type quit)."
sleep 1
status=0
qemu-system-i386 "$@" 2>qemu.log || status=$?
[ -n "$watcher" ] && kill "$watcher" 2>/dev/null || true
rm -f ctl.in ctl.out "$STATE.tmp"
clear
if [ $status -ne 0 ]; then
	rm -f "$STATE" # a state qemu could not load is no use
	echo "qemu-system-i386 failed:" >&2
	tail -n 20 qemu.log >&2
	exit 1
fi
printf "$D%s$N\n" "The PC is off. ./dos.sh resumes it at the prompt; rm $IMG $STATE starts from a fresh floppy."
`,mode:493}},packages:{alpine:[`qemu-system-i386`,`qemu-ui-curses`,`mtools`],debian:[`qemu-system-x86`,`mtools`,`wget`]},commands:[`./dos.sh`]}]),pa=Pn({id:`runtimes`,title:`Runtimes`,desc:`Language runtimes with their REPLs`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 4C6.5 4 6 5 6 7v2c0 1.5-.8 2.5-2.5 3 1.7.5 2.5 1.5 2.5 3v2c0 2 .5 3 2.5 3M15.5 4c2 0 2.5 1 2.5 3v2c0 1.5.8 2.5 2.5 3-1.7.5-2.5 1.5-2.5 3v2c0 2-.5 3-2.5 3"/></g>`},colors:[`#22c55e`,`#14532d`]},[{id:`bun`,title:`Bun`,desc:`The Bun JavaScript runtime's REPL, installed into ~/.local/bin on first use`,icon:{svg:`<path d="M12 22.596c6.628 0 12-4.338 12-9.688 0-3.318-2.057-6.248-5.219-7.986-1.286-.715-2.297-1.357-3.139-1.89C14.058 2.025 13.08 1.404 12 1.404c-1.097 0-2.334.785-3.966 1.821a49.92 49.92 0 0 1-2.816 1.697C2.057 6.66 0 9.59 0 12.908c0 5.35 5.372 9.687 12 9.687v.001ZM10.599 4.715c.334-.759.503-1.58.498-2.409 0-.145.202-.187.23-.029.658 2.783-.902 4.162-2.057 4.624-.124.048-.199-.121-.103-.209a5.763 5.763 0 0 0 1.432-1.977Zm2.058-.102a5.82 5.82 0 0 0-.782-2.306v-.016c-.069-.123.086-.263.185-.172 1.962 2.111 1.307 4.067.556 5.051-.082.103-.23-.003-.189-.126a5.85 5.85 0 0 0 .23-2.431Zm1.776-.561a5.727 5.727 0 0 0-1.612-1.806v-.014c-.112-.085-.024-.274.114-.218 2.595 1.087 2.774 3.18 2.459 4.407a.116.116 0 0 1-.049.071.11.11 0 0 1-.153-.026.122.122 0 0 1-.022-.083 5.891 5.891 0 0 0-.737-2.331Zm-5.087.561c-.617.546-1.282.76-2.063 1-.117 0-.195-.078-.156-.181 1.752-.909 2.376-1.649 2.999-2.778 0 0 .155-.118.188.085 0 .304-.349 1.329-.968 1.874Zm4.945 11.237a2.957 2.957 0 0 1-.937 1.553c-.346.346-.8.565-1.286.62a2.178 2.178 0 0 1-1.327-.62 2.955 2.955 0 0 1-.925-1.553.244.244 0 0 1 .064-.198.234.234 0 0 1 .193-.069h3.965a.226.226 0 0 1 .19.07c.05.053.073.125.063.197Zm-5.458-2.176a1.862 1.862 0 0 1-2.384-.245 1.98 1.98 0 0 1-.233-2.447c.207-.319.503-.566.848-.713a1.84 1.84 0 0 1 1.092-.11c.366.075.703.261.967.531a1.98 1.98 0 0 1 .408 2.114 1.931 1.931 0 0 1-.698.869v.001Zm8.495.005a1.86 1.86 0 0 1-2.381-.253 1.964 1.964 0 0 1-.547-1.366c0-.384.11-.76.32-1.079.207-.319.503-.567.849-.713a1.844 1.844 0 0 1 1.093-.108c.367.076.704.262.968.534a1.98 1.98 0 0 1 .4 2.117 1.932 1.932 0 0 1-.702.868Z"/>`,viewBox:`-1.5 -1.5 27 27`},colors:[`#4a3b2a`,`#14100c`],needs:{net:!0},packages:{alpine:[],debian:[]},terminal:`window`,commands:[`echo 'The first run installs Bun into ~/.local/bin. Try: Bun.version, process.arch, await fetch("https://example.com").then(r => r.status)'`,`bun --version`,`bun repl`]},{id:`node`,title:`Node.js`,desc:`The Node.js REPL, the newest LTS installed into ~/.local/bin on first use`,icon:{svg:`<path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z"/>`},colors:[`#7cc35a`,`#1f4d22`],needs:{net:!0},packages:{alpine:[],debian:[]},terminal:`window`,commands:[`echo 'The first run installs Node.js into ~/.local/bin. Try: process.versions, os.cpus().length   (.exit or Ctrl-D quits)'`,`node --version`,`node`]},{id:`python`,title:`Python`,desc:`The Python REPL, the distro's aarch64 python3`,icon:{svg:`<path d="M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0M8.762 1.755c.591 0 1.074.491 1.074 1.095 0 .601-.483 1.087-1.074 1.087A1.08 1.08 0 0 1 7.688 2.85c0-.604.48-1.095 1.074-1.095"/><path fill="#ffd43b" d="M18.418 6.119v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903zm-3.216 13.807a1.08 1.08 0 0 1 1.074 1.088c0 .604-.48 1.094-1.074 1.094-.592 0-1.075-.49-1.075-1.094 0-.601.483-1.088 1.075-1.088"/>`},colors:[`#4b8bbe`,`#1d3d63`],needs:{net:!0},packages:{alpine:[`python3`],debian:[`python3`]},terminal:`window`,commands:[`echo 'Try: import platform; platform.machine(), platform.libc_ver()   (exit() or Ctrl-D quits)'`,`python3`]}]),ma={id:`nginx`,title:`nginx`,desc:`A web server in the guest, its page shown in the preview`,icon:{svg:`<path d="M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18H18z"/>`},colors:[`#1fae4b`,`#00572a`],needs:{net:!0},dir:`/srv/nginx`,files:{"site.conf":`# The unkernel nginx demo: replaces the distro's default site, which also
# listens on [::]:80 (the guest has no IPv6, so nginx would not start).
server {
	listen 80 default_server;
	root /srv/nginx/www;
	index index.html;
	ssi on;
	location / {
		try_files $uri $uri/ =404;
	}
}
`,"site.sh":{content:`#!/bin/sh
# Installs site.conf as the distro's default site.
set -e
cd "$(dirname "$0")"
if [ -d /etc/nginx/http.d ]; then
	conf=/etc/nginx/http.d/default.conf # Alpine
else
	conf=/etc/nginx/sites-enabled/default # Debian: a symlink into sites-available
	rm -f "$conf"
fi
cp site.conf "$conf"
echo "site.conf is $conf"
`,mode:493},"www/index.html":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>nginx in unkernel</title>
<style>
	:root { color-scheme: dark; }
	body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #000; color: #ededed; font: 15px/1.6 system-ui, sans-serif; }
	main { max-width: 34rem; padding: 2rem; }
	h1 { margin: 0 0 .5rem; font-size: 1.6rem; }
	code { font: 13px ui-monospace, monospace; background: #1a1a1a; padding: .1rem .35rem; border-radius: 4px; }
	dl { display: grid; grid-template-columns: max-content 1fr; gap: .25rem 1rem; margin: 1.5rem 0; }
	dt { color: #a1a1a1; }
	dd { margin: 0; }
</style>
</head>
<body>
<main>
	<h1>Hello from nginx</h1>
	<p>This page is served by nginx, running on Linux in this browser tab. The kernel is WebAssembly, nginx is the distro's own aarch64 binary, and this request went from the page to the guest over vsock.</p>
	<dl>
		<dt>nginx</dt><dd><!--# echo var="nginx_version" --></dd>
		<dt>Guest time</dt><dd><!--# echo var="date_local" --></dd>
		<dt>Your request</dt><dd><code><!--# echo var="request_method" --> <!--# echo var="request_uri" --></code></dd>
	</dl>
	<p>Edit <code>/srv/nginx/www/index.html</code> in the terminal and reload this preview. The config is <code>/srv/nginx/site.conf</code>: <code>sudo ./site.sh &amp;&amp; sudo nginx -s reload</code> applies changes.</p>
</main>
</body>
</html>
`},packages:{alpine:[`nginx`],debian:[`nginx`]},commands:[`$SUDO ./site.sh`,`$SUDO mkdir -p /run/nginx`,`$SUDO nginx -t -q`,`$SUDO nginx -s reload 2>/dev/null || $SUDO nginx`,`$SUDO tail -n 0 -f /var/log/nginx/access.log`],ports:[80]},ha={id:`nitro`,title:`Nitro`,desc:`A standalone Nitro server, installed and run with Bun, on nitro dev`,icon:{svg:`<path fill-rule="evenodd" d="M35.2166 7.02016C28.0478 -1.38317 15.4241 -2.38397 7.02077 4.78481C-1.38256 11.9536 -2.38336 24.5773 4.78542 32.9806C11.9542 41.3839 24.5779 42.3847 32.9812 35.216C41.3846 28.0472 42.3854 15.4235 35.2166 7.02016ZM25.2525 17.5175C26.0233 17.5175 26.5155 18.3527 26.1287 19.0194L26.0175 19.2111L18.4696 31.6294C18.3293 31.8602 18.0788 32.001 17.8088 32.001H17.0883C16.5946 32.001 16.2336 31.5349 16.3573 31.0569L18.4054 23.1384C18.5691 22.5053 18.0912 21.888 17.4373 21.888H14.2914C13.6375 21.888 13.1596 21.2708 13.3232 20.6377L16.4137 8.68289C16.5261 8.28056 16.8904 7.99734 17.3081 8.00208C17.3587 8.00266 17.4046 8.0035 17.4427 8.0047L20.6109 8.00465C21.217 8.00436 21.684 8.53896 21.6023 9.13949L21.5828 9.28246L20.3746 16.349C20.2702 16.9598 20.7406 17.5175 21.3603 17.5175H25.2525Z"/>`,viewBox:`0 0 40 40`},colors:[`#f27cec`,`#31b2f3`],needs:{net:!0},files:{"app/package.json":`{
  "name": "nitro-app",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "nitro dev",
    "start": "nitro start"
  },
  "dependencies": {
    "nitro": "^3.0.261103-rc"
  }
}
`,"app/nitro.config.ts":`import { defineConfig } from "nitro";

export default defineConfig({
  serverDir: "./server",
  builder: false,
});
`,"app/tsconfig.json":`{
  "extends": "nitro/tsconfig"
}
`,"app/.gitignore":`node_modules
dist
.data
.output
.env
.env.local
`,"app/server/api/hello.mjs":`import { defineHandler } from "nitro";

export default defineHandler(() => {
  return { message: "Hello from Nitro!" };
});
`,"app/server/api/runtime.mjs":`import os from "node:os";
import { defineHandler } from "nitro";

// The guest's own numbers: Bun on aarch64 Linux, compiled to WebAssembly.
export default defineHandler(() => {
  return {
    runtime: typeof Bun === "undefined" ? "Node " + process.version : "Bun " + Bun.version,
    platform: process.platform,
    arch: os.arch(),
    kernel: os.type() + " " + os.release(),
    hostname: os.hostname(),
    uptime: Math.round(process.uptime()),
    memory: Math.round(process.memoryUsage().rss / 1048576) + " MiB rss",
  };
});
`,"app/server/api/echo.post.mjs":`import { defineHandler } from "nitro";

// POST /api/echo: the method suffix in the file name picks the method.
export default defineHandler(async (event) => {
  const body = await event.req.text();
  let json;
  try {
    json = JSON.parse(body);
  } catch {}
  return {
    method: event.req.method,
    path: event.url.pathname,
    contentType: event.req.headers.get("content-type"),
    body: json ?? body,
    receivedAt: new Date().toISOString(),
  };
});
`,"app/public/index.html":`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nitro in unkernel</title>
<style>
	:root { color-scheme: dark; --bg: #000; --fg: #ededed; --dim: #a1a1a1; --faint: #707070; --line: #242424; --card: #0a0a0a; --soft: #141414; --ok: #3ecf8e; --err: #ff6166; }
	@media (prefers-color-scheme: light) {
		:root { color-scheme: light; --bg: #fafafa; --fg: #171717; --dim: #5f5f5f; --faint: #8f8f8f; --line: #e8e8e8; --card: #fff; --soft: #f2f2f2; --ok: #12a150; --err: #e5484d; }
	}
	* { box-sizing: border-box; }
	html { -webkit-font-smoothing: antialiased; }
	body { margin: 0; background: var(--bg); color: var(--fg); font: 14px/1.5 Geist, Inter, system-ui, -apple-system, "Segoe UI", sans-serif; }
	code, pre, .mono { font-family: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; }

	nav { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; gap: .65rem; height: 3.5rem; padding: 0 1rem; border-bottom: 1px solid var(--line); background: color-mix(in srgb, var(--bg) 85%, transparent); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
	nav svg { flex: none; width: 1.3rem; height: 1.3rem; }
	nav .slash { color: var(--line); font-size: 1.4rem; font-weight: 300; }
	nav .name { font-weight: 500; }
	.tag { padding: .05rem .45rem; border: 1px solid var(--line); border-radius: 99px; font-size: 12px; color: var(--dim); }
	.live { display: inline-flex; align-items: center; gap: .45rem; margin-left: auto; font-size: 13px; color: var(--dim); white-space: nowrap; }
	.live i { width: .5rem; height: .5rem; border-radius: 50%; background: var(--faint); }
	.live.ok i { background: var(--ok); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ok) 22%, transparent); }
	.live.bad i { background: var(--err); }

	main { max-width: 64rem; margin: 0 auto; padding: 3.5rem 1rem 4rem; }
	h1 { margin: 0; font-size: clamp(1.75rem, 5vw, 2.5rem); font-weight: 600; letter-spacing: -.045em; line-height: 1.15; }
	.lead { margin: .75rem 0 0; max-width: 38rem; color: var(--dim); font-size: 15px; }
	#who { margin-top: 1.25rem; color: var(--faint); font-size: 12px; overflow-wrap: anywhere; }

	.card { border: 1px solid var(--line); border-radius: 12px; background: var(--card); overflow: hidden; min-width: 0; }
	.stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 2.5rem 0 1.5rem; }
	.stats div { padding: 1rem 1.25rem; border-left: 1px solid var(--line); }
	.stats div:first-child { border-left: 0; }
	.stats span { display: block; font-size: 12px; color: var(--dim); }
	.stats b { display: block; margin-top: .35rem; font: 500 15px/1.3 "Geist Mono", ui-monospace, monospace; overflow-wrap: anywhere; }
	@media (max-width: 40rem) {
		.stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		.stats div:nth-child(3) { border-left: 0; }
		.stats div:nth-child(n+3) { border-top: 1px solid var(--line); }
	}

	.cols { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 1.5rem; align-items: start; }
	@media (max-width: 52rem) { .cols { grid-template-columns: minmax(0, 1fr); } }
	.head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding: .85rem 1.25rem; border-bottom: 1px solid var(--line); }
	h2 { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: -.01em; }
	.head small { color: var(--faint); font: 12px "Geist Mono", ui-monospace, monospace; }

	.route { display: flex; align-items: center; gap: 1rem; padding: .7rem 1.25rem; border-bottom: 1px solid var(--line); transition: background .15s; }
	.route:hover { background: var(--soft); }
	.route .m { flex: none; width: 2.5rem; font: 500 12px "Geist Mono", ui-monospace, monospace; color: var(--dim); }
	.route .p { flex: 1; min-width: 0; }
	.route .p b { display: block; font: 500 13px "Geist Mono", ui-monospace, monospace; }
	.route .p small { color: var(--faint); font-size: 12px; overflow-wrap: anywhere; }
	.payload { padding: .9rem 1.25rem; border-bottom: 1px solid var(--line); }

	button { flex: none; height: 2rem; padding: 0 .85rem; border: 1px solid var(--line); border-radius: 6px; background: var(--card); color: var(--fg); font: inherit; font-size: 13px; font-weight: 500; line-height: 1; cursor: pointer; transition: background .15s, border-color .15s; }
	button:hover { background: var(--soft); border-color: var(--faint); }
	button:focus-visible, textarea:focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }
	textarea { display: block; width: 100%; min-width: 0; max-width: 100%; margin: 0; min-height: 4.25rem; padding: .55rem .7rem; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); color: var(--fg); font: 13px "Geist Mono", ui-monospace, monospace; resize: vertical; }

	.bar { display: flex; justify-content: space-between; gap: 1rem; padding: .6rem 1.25rem; border-bottom: 1px solid var(--line); background: var(--soft); font-size: 12px; color: var(--dim); }
	.bar .ok { color: var(--ok); }
	.bar .bad { color: var(--err); }
	#out { margin: 0; padding: 1rem 1.25rem; min-height: 9rem; max-height: 20rem; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--dim); }

	.tree { margin: 0; padding: 1rem 1.25rem; color: var(--faint); line-height: 1.8; overflow-x: auto; }
	.tree b { color: var(--fg); font-weight: 400; }
	.note { margin: 0; padding: 1rem 1.25rem; border-top: 1px solid var(--line); color: var(--dim); }
	code { padding: .05rem .3rem; border: 1px solid var(--line); border-radius: 4px; background: var(--soft); color: var(--fg); font-size: 12px; }

	footer { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--line); color: var(--faint); font-size: 13px; }
	footer p { margin: 0; }
</style>
</head>
<body>
<nav>
	<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M35.2166 7.02016C28.0478 -1.38317 15.4241 -2.38397 7.02077 4.78481C-1.38256 11.9536 -2.38336 24.5773 4.78542 32.9806C11.9542 41.3839 24.5779 42.3847 32.9812 35.216C41.3846 28.0472 42.3854 15.4235 35.2166 7.02016ZM25.2525 17.5175C26.0233 17.5175 26.5155 18.3527 26.1287 19.0194L26.0175 19.2111L18.4696 31.6294C18.3293 31.8602 18.0788 32.001 17.8088 32.001H17.0883C16.5946 32.001 16.2336 31.5349 16.3573 31.0569L18.4054 23.1384C18.5691 22.5053 18.0912 21.888 17.4373 21.888H14.2914C13.6375 21.888 13.1596 21.2708 13.3232 20.6377L16.4137 8.68289C16.5261 8.28056 16.8904 7.99734 17.3081 8.00208C17.3587 8.00266 17.4046 8.0035 17.4427 8.0047L20.6109 8.00465C21.217 8.00436 21.684 8.53896 21.6023 9.13949L21.5828 9.28246L20.3746 16.349C20.2702 16.9598 20.7406 17.5175 21.3603 17.5175H25.2525Z"/></svg>
	<span class="slash">/</span>
	<span class="name">nitro-app</span>
	<span class="tag mono">dev</span>
	<span class="live" id="live"><i></i><span id="livetext">Connecting</span></span>
</nav>
<main>
	<h1>Nitro, running in your browser.</h1>
	<p class="lead">A standalone Nitro v3 server. <code>nitro dev</code> runs the ES modules in <code>server/</code> with no build step, on Bun's aarch64 build, on a Linux kernel compiled to WebAssembly.</p>
	<div class="mono" id="who">connecting...</div>

	<div class="card stats">
		<div><span>Runtime</span><b id="h-runtime">-</b></div>
		<div><span>Architecture</span><b id="h-arch">-</b></div>
		<div><span>Kernel</span><b id="h-kernel">-</b></div>
		<div><span>Memory</span><b id="h-mem">-</b></div>
	</div>

	<div class="cols">
		<section class="card">
			<div class="head"><h2>Routes</h2><small>server/api</small></div>
			<div class="route"><span class="m">GET</span><span class="p"><b>/api/hello</b><small>hello.mjs</small></span><button data-get="api/hello">Send</button></div>
			<div class="route"><span class="m">GET</span><span class="p"><b>/api/runtime</b><small>runtime.mjs</small></span><button data-get="api/runtime">Send</button></div>
			<div class="route"><span class="m">POST</span><span class="p"><b>/api/echo</b><small>echo.post.mjs</small></span><button id="echo">Send</button></div>
			<div class="payload"><textarea id="body" spellcheck="false" aria-label="POST body">{ "hello": "from the browser" }</textarea></div>
			<div class="bar mono"><span id="status">Response</span><span id="took"></span></div>
			<pre id="out">Pick a route and press Send.</pre>
		</section>
		<section class="card">
			<div class="head"><h2>Project</h2><small>app/</small></div>
			<pre class="tree">├── <b>package.json</b>
├── <b>nitro.config.ts</b>
├── public/
│   └── <b>index.html</b>
└── server/api/
    ├── <b>hello.mjs</b>
    ├── <b>runtime.mjs</b>
    └── <b>echo.post.mjs</b></pre>
			<p class="note">File paths are URLs: add <code>server/api/time.mjs</code> and <code>api/time</code> answers, no restart. A <code>.post.mjs</code> suffix picks the method, <code>[id].mjs</code> a parameter.</p>
		</section>
	</div>

	<footer><p>Edit <code>server/api/hello.mjs</code> in the terminal and press Send again: the dev server picks the change up. This page is <code>public/index.html</code>, served as a static file.</p></footer>
</main>
<script>
"use strict";
const $ = (id) => document.getElementById(id);
const set = (id, v) => { $(id).textContent = v; };
function dur(s) {
	const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
	return (h ? h + " h " : "") + (h || m ? m + " min " : "") + (s % 60) + " s";
}

async function call(path, init) {
	const t0 = performance.now();
	$("status").className = "";
	set("status", "...");
	set("took", "");
	try {
		const r = await fetch(path, { cache: "no-store", ...init });
		const text = await r.text();
		let shown = text;
		try { shown = JSON.stringify(JSON.parse(text), null, 2); } catch {}
		set("out", shown);
		$("status").className = r.ok ? "ok" : "bad";
		set("status", r.status + " " + (init?.method || "GET") + " /" + path);
	} catch (e) {
		set("out", String(e));
		$("status").className = "bad";
		set("status", "failed: is nitro dev still running?");
	}
	set("took", (performance.now() - t0).toFixed(0) + " ms");
}
for (const b of document.querySelectorAll("[data-get]")) b.onclick = () => call(b.dataset.get);
$("echo").onclick = () => call("api/echo", { method: "POST", headers: { "content-type": "application/json" }, body: $("body").value });

async function poll() {
	if (!document.hidden) {
		try {
			const r = await fetch("api/runtime", { cache: "no-store" });
			if (!r.ok) throw new Error("HTTP " + r.status);
			const s = await r.json();
			set("who", s.hostname + " · " + s.platform + " · up " + dur(s.uptime));
			set("h-runtime", s.runtime);
			set("h-arch", s.arch);
			set("h-kernel", s.kernel);
			set("h-mem", s.memory);
			$("live").className = "live ok";
			set("livetext", "Ready");
		} catch {
			$("live").className = "live bad";
			set("livetext", "Offline");
		}
	}
	setTimeout(poll, 3000);
}
poll();
<\/script>
</body>
</html>
`},commands:[`cd app`,`bun install`,`bun --bun run dev --host 0.0.0.0 --port 3000`],ports:[3e3]},ga=String.raw`#!/bin/sh
# Starts the demo's PostgreSQL server: creates the cluster the first time
# (initdb), then starts the server unless it already runs. Run it as root
# (sudo ./start.sh): the server itself runs as the postgres user.
set -e
if grep -qs ' /data ' /proc/mounts; then
	PGDATA=/data/postgres
	where="on the data disk, kept across reboots"
else
	PGDATA=/var/lib/postgresql/data
	where="no data disk: lost at reboot"
fi
LOG=/var/log/postgresql/postgresql.log
# Debian keeps initdb and pg_ctl in /usr/lib/postgresql/<major>/bin.
for d in /usr/lib/postgresql/*/bin; do if [ -x "$d/initdb" ]; then PATH=$d:$PATH; fi; done
if command -v su-exec >/dev/null; then
	pg() { su-exec postgres "$@"; }
else
	pg() { runuser -u postgres -- "$@"; }
fi
# io_method (no I/O worker processes) is new in PostgreSQL 18.
major=$(pg_ctl --version | sed 's/[^0-9]*\([0-9]*\).*/\1/')
aio=
[ "$major" -lt 18 ] || aio="-c io_method=sync"

install -d -o postgres -g postgres -m 2775 /run/postgresql
install -d -o postgres -g postgres -m 750 /var/log/postgresql

if [ ! -f "$PGDATA/PG_VERSION" ]; then
	if [ -e "$PGDATA" ] && ! rmdir "$PGDATA" 2>/dev/null; then
		echo "$PGDATA exists but holds no cluster: move it away and run this again." >&2
		exit 1
	fi
	echo "First run: creating the cluster in $PGDATA ($where)."
	echo "initdb is slower under the emulator than natively; it runs only this once."
	rm -rf "$PGDATA.new"
	install -d -o postgres -g postgres -m 700 "$PGDATA.new"
	pg initdb -D "$PGDATA.new" --username=postgres --auth=trust \
		--encoding=UTF8 --locale-provider=builtin --locale=C.UTF-8 \
		--no-sync --no-instructions \
		-c listen_addresses=127.0.0.1 \
		-c max_connections=10 \
		-c shared_buffers=16MB \
		-c huge_pages=off $aio \
		-c synchronous_commit=off
	mv "$PGDATA.new" "$PGDATA"
	sync
else
	echo "Cluster: $PGDATA ($where)."
fi

pid=$(head -n 1 "$PGDATA/postmaster.pid" 2>/dev/null || true)
if [ -n "$pid" ] && [ "$(cat "/proc/$pid/comm" 2>/dev/null)" = postgres ]; then
	echo "The server is already running (PID $pid)."
	exit 0
fi
rm -f "$PGDATA/postmaster.pid"
if ! pg pg_ctl -D "$PGDATA" -l "$LOG" -w -t 300 start; then
	tail -n 20 "$LOG"
	exit 1
fi
`,_a=String.raw`#!/bin/sh
# Creates the demo database and its tables the first time; later runs keep
# what is there. dropdb -U postgres demo, then ./run.sh, starts over.
set -e
cd "$(dirname "$0")"
for d in /usr/lib/postgresql/*/bin; do if [ -x "$d/psql" ]; then PATH=$d:$PATH; fi; done
export PGUSER=postgres
[ "$(psql -XtAc "SELECT 1 FROM pg_database WHERE datname = 'demo'" postgres)" = 1 ] || createdb demo
if [ "$(psql -XtAc "SELECT to_regclass('public.missions') IS NOT NULL" demo)" = t ]; then
	echo "The demo database is already seeded."
else
	echo "Seeding the demo database: planets and space missions."
	psql -X -q -1 -v ON_ERROR_STOP=1 -f seed.sql demo
fi
`,va=String.raw`-- The demo's data: the Sun's planets (and Pluto) and some of the missions
-- sent to them. Run once by seed.sh, in one transaction.
CREATE TYPE world_kind AS ENUM ('terrestrial', 'gas giant', 'ice giant', 'dwarf planet');

CREATE TABLE planets (
	name text PRIMARY KEY,
	kind world_kind NOT NULL,
	moons int NOT NULL,                 -- known moons (2025; the count keeps growing)
	distance_au numeric(6, 3) NOT NULL, -- mean distance from the Sun
	orbit_days numeric(8, 1) NOT NULL,  -- one year there, in Earth days
	radius_km int NOT NULL
);

INSERT INTO planets VALUES
	('Mercury', 'terrestrial',    0,  0.387,    88.0,  2440),
	('Venus',   'terrestrial',    0,  0.723,   224.7,  6052),
	('Earth',   'terrestrial',    1,  1.000,   365.3,  6371),
	('Mars',    'terrestrial',    2,  1.524,   687.0,  3390),
	('Jupiter', 'gas giant',     97,  5.203,  4332.6, 69911),
	('Saturn',  'gas giant',    274,  9.537, 10759.2, 58232),
	('Uranus',  'ice giant',     29, 19.191, 30688.5, 25362),
	('Neptune', 'ice giant',     16, 30.069, 60195.0, 24622),
	('Pluto',   'dwarf planet',   5, 39.482, 90560.0,  1188);

CREATE TABLE missions (
	id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name text NOT NULL UNIQUE,
	agency text NOT NULL,
	launched date NOT NULL,
	target text NOT NULL REFERENCES planets, -- the main target
	details jsonb NOT NULL DEFAULT '{}'      -- type, firsts, also (other worlds visited), carried
);

INSERT INTO missions (name, agency, launched, target, details) VALUES
	('Mariner 2',      'NASA',  '1962-08-27', 'Venus',   '{"type": "flyby", "firsts": ["first successful planetary flyby"]}'),
	('Mariner 4',      'NASA',  '1964-11-28', 'Mars',    '{"type": "flyby", "firsts": ["first close-up photos of another planet"]}'),
	('Venera 7',       'USSR',  '1970-08-17', 'Venus',   '{"type": "lander", "firsts": ["first soft landing on another planet", "first data sent from another planet''s surface"]}'),
	('Pioneer 10',     'NASA',  '1972-03-03', 'Jupiter', '{"type": "flyby", "firsts": ["first spacecraft through the asteroid belt", "first Jupiter flyby"]}'),
	('Viking 1',       'NASA',  '1975-08-20', 'Mars',    '{"type": "orbiter", "carried": ["Viking 1 lander"], "firsts": ["first Mars landing to complete its mission"]}'),
	('Voyager 2',      'NASA',  '1977-08-20', 'Neptune', '{"type": "flyby", "also": ["Jupiter", "Saturn", "Uranus"], "firsts": ["first Uranus flyby", "first Neptune flyby"]}'),
	('Voyager 1',      'NASA',  '1977-09-05', 'Saturn',  '{"type": "flyby", "also": ["Jupiter"], "firsts": ["first spacecraft in interstellar space"]}'),
	('Galileo',        'NASA',  '1989-10-18', 'Jupiter', '{"type": "orbiter", "also": ["Venus", "Earth"], "carried": ["Galileo probe"], "firsts": ["first Jupiter orbiter", "first probe into a giant planet''s atmosphere"]}'),
	('Cassini',        'NASA',  '1997-10-15', 'Saturn',  '{"type": "orbiter", "partners": ["ESA", "ASI"], "also": ["Venus", "Earth", "Jupiter"], "carried": ["Huygens probe"], "firsts": ["first Saturn orbiter", "first landing in the outer solar system (Titan)"]}'),
	('MESSENGER',      'NASA',  '2004-08-03', 'Mercury', '{"type": "orbiter", "also": ["Earth", "Venus"], "firsts": ["first Mercury orbiter"]}'),
	('New Horizons',   'NASA',  '2006-01-19', 'Pluto',   '{"type": "flyby", "also": ["Jupiter"], "firsts": ["first Pluto flyby"]}'),
	('Akatsuki',       'JAXA',  '2010-05-20', 'Venus',   '{"type": "orbiter"}'),
	('Juno',           'NASA',  '2011-08-05', 'Jupiter', '{"type": "orbiter", "also": ["Earth"], "firsts": ["first solar-powered spacecraft at Jupiter"]}'),
	('Curiosity',      'NASA',  '2011-11-26', 'Mars',    '{"type": "rover"}'),
	('Mangalyaan',     'ISRO',  '2013-11-05', 'Mars',    '{"type": "orbiter"}'),
	('Hope',           'UAESA', '2020-07-19', 'Mars',    '{"type": "orbiter", "firsts": ["first Arab interplanetary mission"]}'),
	('Tianwen-1',      'CNSA',  '2020-07-23', 'Mars',    '{"type": "orbiter", "carried": ["Zhurong rover"]}'),
	('Perseverance',   'NASA',  '2020-07-30', 'Mars',    '{"type": "rover", "carried": ["Ingenuity helicopter"], "firsts": ["first powered flight on another planet (Ingenuity)", "first oxygen made on Mars (MOXIE)"]}'),
	('JUICE',          'ESA',   '2023-04-14', 'Jupiter', '{"type": "orbiter", "also": ["Earth", "Venus"]}'),
	('Europa Clipper', 'NASA',  '2024-10-14', 'Jupiter', '{"type": "orbiter", "also": ["Mars"]}');
`,ya=String.raw`-- A few queries over the demo database, run by run.sh before the psql session.
\pset linestyle unicode
\pset border 2
\pset format wrapped

\echo
\echo '── The server: version() and where it keeps its data'
\x on
SELECT version(),
	current_setting('data_directory') AS data_directory,
	pg_size_pretty(pg_database_size(current_database())) AS database_size,
	date_trunc('second', now() - pg_postmaster_start_time()) AS server_uptime;
\x off

\echo
\echo '── Window functions: rank(), a share of sum() OVER (), lag() to the previous planet'
SELECT name, kind, moons,
	rank() OVER (ORDER BY moons DESC) AS moon_rank,
	round(100.0 * moons / sum(moons) OVER (), 1) AS "% of moons",
	distance_au - lag(distance_au) OVER (ORDER BY distance_au) AS "AU past previous"
FROM planets
ORDER BY distance_au;

\echo
\echo '── JSONB: every "first" in the missions'' details, unnested'
SELECT m.name, extract(year FROM m.launched)::int AS year, m.details->>'type' AS type, f.achievement AS first
FROM missions m, jsonb_array_elements_text(m.details->'firsts') AS f(achievement)
ORDER BY m.launched;

\echo
\echo '── generate_series(): launches per decade, the empty 1950s included'
SELECT d.year || 's' AS decade, count(m.id) AS launches, repeat('■', count(m.id)::int) AS chart
FROM generate_series(1950, 2020, 10) AS d(year)
LEFT JOIN missions m ON extract(year FROM m.launched)::int / 10 * 10 = d.year
GROUP BY d.year
ORDER BY d.year;

\echo
\echo '── A CTE: visits to each world, counting the flybys on the way to another target'
WITH visits AS (
	SELECT target AS world, name, launched FROM missions
	UNION ALL
	SELECT a.world, m.name, m.launched
	FROM missions m, jsonb_array_elements_text(m.details->'also') AS a(world)
)
SELECT p.name AS world, count(v.name) AS visits,
	string_agg(v.name, ', ' ORDER BY v.launched) AS missions
FROM planets p
LEFT JOIN visits v ON v.world = p.name
GROUP BY p.name, p.distance_au
ORDER BY visits DESC, p.distance_au;
`,ba=String.raw`-- psql's settings for the demo session (run.sh sets PSQLRC=psqlrc).
\set QUIET 1
\pset linestyle unicode
\pset border 2
\pset format wrapped
\pset null '∅'
\timing on
\unset QUIET
\echo
\echo 'Connected to the demo database as postgres. Try:'
\echo '  \\dt+                                     the tables'
\echo '  \\d missions                              a table''s columns'
\echo '  SELECT name, target FROM missions WHERE details @> ''{"type": "rover"}'';'
\echo '  SELECT name, round((current_date - date ''2000-01-01'') / orbit_days, 1) AS age FROM planets;'
\echo '                                           your age on each planet, if born in 2000'
\echo '  \\i mandelbrot.sql                        a fractal drawn by a recursive CTE'
\echo '  \\q quits; the server keeps running, and ./run.sh connects again'
\echo
`,xa=String.raw`-- The Mandelbrot set, 60 x 25 characters, in SQL: a recursive CTE iterates
-- z = z² + c for every point, up to 30 times. \i mandelbrot.sql in psql.
WITH RECURSIVE z(ix, iy, cx, cy, x, y, i) AS (
	SELECT ix, iy, (-2.1 + ix * 0.045)::float8, (-1.2 + iy * 0.1)::float8, 0::float8, 0::float8, 0
	FROM generate_series(0, 59) AS ix, generate_series(0, 24) AS iy
	UNION ALL
	SELECT ix, iy, cx, cy, x * x - y * y + cx, 2 * x * y + cy, i + 1
	FROM z
	WHERE x * x + y * y < 4 AND i < 30
),
points AS (
	SELECT ix, iy, max(i) AS n FROM z GROUP BY ix, iy
)
SELECT string_agg(CASE WHEN n = 30 THEN '@' ELSE substr(' .:-=+*#%', n / 4 + 1, 1) END, '' ORDER BY ix) AS mandelbrot
FROM points
GROUP BY iy
ORDER BY iy;
`,Sa={id:`postgres`,title:`PostgreSQL`,desc:`A PostgreSQL server with a seeded database, showcase queries and a psql session`,icon:{svg:`<path d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z"/>`},colors:[`#4a83d4`,`#1b3566`],needs:{net:!0},files:{"start.sh":{content:ga,mode:493},"seed.sh":{content:_a,mode:493},"seed.sql":va,"showcase.sql":ya,psqlrc:ba,"mandelbrot.sql":xa,"/etc/postgresql-common/createcluster.d/kw-demo.conf":`# The unkernel PostgreSQL demo makes its own cluster (start.sh).
create_main_cluster = false
`},packages:{alpine:[`postgresql18`,`su-exec`],debian:[`postgresql`]},commands:[`$SUDO ./start.sh`,`./seed.sh`,`psql -U postgres -X -q -P pager=off -f showcase.sql demo`,`PSQLRC=psqlrc psql -U postgres demo`]},Ca=`# The unkernel Valkey demo's server settings. start.sh adds dir, pidfile,
# logfile and the persistence settings, which depend on whether the data
# disk keeps this directory.
# Loopback only: the guest has no IPv6, so no ::1 (the built-in default is
# "* -::*").
bind 127.0.0.1
port 6379
protected-mode yes
# Fork into a new session: closing the window leaves the server running.
daemonize yes
# A small cap, so a runaway experiment cannot take the guest's memory.
maxmemory 64mb
maxmemory-policy noeviction
appendfsync everysec
`,wa=String.raw`#!/bin/sh
# Starts the demo's Valkey server unless it already answers. Its data lives
# in ./data when the data disk keeps the root's changes (and so this
# directory), else in memory only.
set -e
cd "$(dirname "$0")"
DIR=$PWD/data PID=$PWD/valkey.pid LOG=$PWD/valkey.log
ping() { [ "$(valkey-cli PING 2>/dev/null)" = PONG ]; }

if ping; then
	echo "Valkey already answers on 127.0.0.1:6379: $(valkey-cli CONFIG GET dir | tail -n 1)."
	exit 0
fi
if grep -qsx upper=data /run/kw-base; then
	set -- --appendonly yes
	echo "Starting Valkey with its data in $DIR (on the data disk, kept across reboots)."
else
	set -- --appendonly no --save ""
	echo "Starting Valkey in memory (no data disk: lost at reboot)."
fi
mkdir -p "$DIR"
valkey-server "$PWD/valkey.conf" --dir "$DIR" --pidfile "$PID" --logfile "$LOG" "$@"
# The daemon answers once it has loaded its data (LOADING until then).
i=0
until ping; do
	i=$((i + 1))
	if [ "$i" -ge 60 ] || { [ "$i" -ge 3 ] && ! pgrep -x valkey-server >/dev/null; }; then
		echo "Valkey did not start; the end of $LOG:" >&2
		tail -n 20 "$LOG" >&2
		exit 1
	fi
	sleep 1
done
echo "Valkey is up (PID $(cat "$PID"))."
`,Ta=String.raw`#!/bin/sh
# Loads seed.txt the first time; later runs keep what is there.
# valkey-cli FLUSHALL, then ./run.sh, starts over.
set -e
cd "$(dirname "$0")"
if [ "$(valkey-cli EXISTS demo:seeded)" = 1 ]; then
	echo "The demo data is already there."
	exit 0
fi
echo "Seeding: an arcade's players, leaderboard, badges, cities, match queue and event stream."
out=$(grep -v -e '^#' -e '^$' seed.txt | valkey-cli 2>&1)
if [ "$(valkey-cli EXISTS demo:seeded)" != 1 ]; then
	printf '%s\n' "$out" >&2
	echo "Seeding failed." >&2
	exit 1
fi
`,Ea=`# The demo's data, fed to valkey-cli by seed.sh (without these comments) in
# one MULTI/EXEC: all of it or none. An arcade where computing pioneers play.
MULTI

# Sorted set: the leaderboard, by score.
ZADD leaderboard 12040 grace 11110 alan 10230 margaret 9820 ada 8710 linus 7650 ken 6900 yukihiro

# Hashes: one per player.
HSET player:ada name "Ada Lovelace" city london game "Analytical Engine Racer" plays 41
HSET player:alan name "Alan Turing" city manchester game "Enigma Breakout" plays 57
HSET player:grace name "Grace Hopper" city new-york game "COBOL Invaders" plays 88
HSET player:margaret name "Margaret Hamilton" city boston game "Lunar Lander" plays 63
HSET player:linus name "Linus Torvalds" city helsinki game "Kernel Panic" plays 35
HSET player:ken name "Ken Thompson" city san-francisco game "Space Travel" plays 29
HSET player:yukihiro name "Yukihiro Matsumoto" city tokyo game "Ruby Rush" plays 22

# Sets: who earned which badge.
SADD badge:speedrun grace alan linus ada
SADD badge:no-hit margaret grace ken ada
SADD badge:night-owl linus ken yukihiro

# Geo set: the players' cities (longitude, latitude).
GEOADD cities -0.1276 51.5072 london -2.2426 53.4808 manchester -74.0060 40.7128 new-york
GEOADD cities -71.0589 42.3601 boston 24.9384 60.1699 helsinki -122.4194 37.7749 san-francisco 139.6917 35.6895 tokyo

# List: the match queue, oldest first.
RPUSH queue:matches "ada vs alan" "grace vs margaret" "linus vs ken" "yukihiro vs grace"

# Stream: the arcade's event log.
XADD events * player grace action "high score" points 12040
XADD events * player alan action "badge" badge speedrun
XADD events * player linus action "joined"

# HyperLogLog: distinct visitors, counted in 12 KB at most.
PFADD visitors ada alan grace margaret linus ken yukihiro ada grace

SET demo:seeded 1
EXEC
`,Da=String.raw`#!/bin/sh
# A few commands over the demo data, each printed as at valkey-cli's prompt
# and then run, before the interactive session.
set -e
P='\033[1;31m127.0.0.1:6379>\033[0m'
cmd() {
	printf "$P %s\n" "$1"
	printf '%s\n' "$1" | valkey-cli --no-raw
}
section() { printf '\n\033[1m── %s\033[0m\n' "$1"; }

section "The server: INFO server, on aarch64 Linux in your browser"
printf "$P %s\n" "INFO server   (some of its lines)"
valkey-cli INFO server | tr -d '\r' |
	grep -E '^(valkey_version|os|arch_bits|process_id|tcp_port|uptime_in_seconds|multiplexing_api|config_file):'
cmd "CONFIG GET dir"
cmd "INCR demo:runs"
echo "(the showcase's run counter: with the data disk it keeps counting after a reboot)"

section "Sorted set: the leaderboard's top 3, and ada's rank (0 is first)"
cmd "ZREVRANGE leaderboard 0 2 WITHSCORES"
cmd "ZREVRANK leaderboard ada"

section "Hash: a player"
cmd "HGETALL player:grace"
cmd "HINCRBY player:grace plays 1"

section "Sets: speedrunners who also finished without a hit"
cmd "SINTER badge:speedrun badge:no-hit"

section "Geo: how far apart, and who plays within 1000 km of London"
cmd "GEODIST cities london tokyo km"
cmd "GEOSEARCH cities FROMMEMBER london BYRADIUS 1000 km ASC WITHDIST"

section "List: the next match (LMOVE rotates the queue, so each run shows the next)"
cmd "LMOVE queue:matches queue:matches LEFT RIGHT"

section "A key that expires: TTL counts down"
cmd 'SET happy-hour "double points" EX 15'
cmd "TTL happy-hour"
sleep 2
cmd "TTL happy-hour"

section "Stream: an event per run, and the latest two"
cmd 'XADD events * player margaret action "demo run"'
cmd "XREVRANGE events + - COUNT 2"

section "HyperLogLog: distinct visitors (ada and grace came twice)"
cmd "PFCOUNT visitors"

printf '\n%s\n' "Connected to Valkey on 127.0.0.1:6379 next. Try:
  ZINCRBY leaderboard 6000 ken          then ZREVRANGE leaderboard 0 2 WITHSCORES
  HGETALL player:linus
  GEOSEARCH cities FROMMEMBER boston BYRADIUS 500 km WITHDIST
  XRANGE events - +
  SET greeting hello EX 30, then TTL greeting a few times
  SCAN 0 MATCH player:*
  HELP @sorted-set                      valkey-cli's help for a group of commands
  SUBSCRIBE news                        then from another window: valkey-cli PUBLISH news hi
quit leaves the server running; ./run.sh connects again; valkey-cli SHUTDOWN stops it.
"
`,Oa={id:`valkey`,title:`Valkey`,desc:`A Valkey (Redis-compatible) server with a seeded leaderboard, geo set and stream, then valkey-cli`,icon:{svg:`<g transform="rotate(-45 12 12)"><path fill-rule="evenodd" d="M6.5 6.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm-2 5.5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z"/><path d="M11 10.7h12v2.6H11Zm6.5 2.6h2.2v3.2h-2.2Zm3.3 0H23v2.4h-2.2Z"/></g>`},colors:[`#ff4f64`,`#5b2a86`],needs:{net:!0},files:{"valkey.conf":Ca,"start.sh":{content:wa,mode:493},"seed.sh":{content:Ta,mode:493},"seed.txt":Ea,"showcase.sh":{content:Da,mode:493}},packages:{alpine:[`valkey`,`valkey-cli`],debian:[`valkey-server`,`valkey-tools`]},commands:[`./start.sh`,`./seed.sh`,`./showcase.sh`,`valkey-cli`]},ka=String.raw`#!/bin/sh
# Loads a fresh snapshot of this system into system.db, in one transaction:
# the installed packages, the processes, the mounts and a few facts replace
# the last snapshot's, and the runs table gets a row. Run it any time, even
# from sqlite3 (.shell ./snapshot.sh). snapshot.sql keeps the SQL it ran.
set -e
cd "$(dirname "$0")"
db=$PWD/system.db
if grep -qsx upper=data /run/kw-base; then
	where="on the data disk: the runs table survives reboots"
else
	where="no data disk: lost at reboot"
fi

# awk helpers: a quoted SQL string, or a number or NULL. q is a single quote.
LIB='function s(x) { gsub(q, q q, x); return q x q }
function n(x) { return x == "" ? "NULL" : x + 0 }
function sn(x) { return x == "" ? "NULL" : s(x) }'

packages() {
	if [ -f /lib/apk/db/installed ]; then apk_packages; else dpkg_packages; fi
}

apk_packages() {
	awk -v q="'" "$LIB"'
	function flush() {
		if (name != "")
			print "INSERT INTO packages VALUES (" s(name) ", " s(ver) ", " sn(desc) ", " sn(lic) ", " sn(orig) ", " \
				n(size) ", " files ", " ndeps ", " (built == "" ? "NULL" : "datetime(" built ", " q "unixepoch" q ")") ", " \
				sn(url) ", " sn(maint) ");\nINSERT INTO provides VALUES (" s(name) ", " s(name) ");"
		name = ver = desc = lic = orig = size = built = url = maint = ""
		files = ndeps = 0
	}
	# The names in a D:, p: or i: line, without version constraints.
	function names(v, table, a, i, k, t) {
		k = split(v, a, " ")
		for (i = 1; i <= k; i++) {
			t = a[i]
			if (t ~ /^!/) continue # a conflict, not a dependency
			sub(/[<>=~].*/, "", t)
			print "INSERT INTO " table " VALUES (" s(name) ", " s(t) ");"
			if (table == "deps") ndeps++
		}
	}
	BEGIN { files = ndeps = 0 }
	/^$/ { flush(); next }
	{ k = substr($0, 1, 2); v = substr($0, 3) }
	k == "P:" { name = v }
	k == "V:" { ver = v }
	k == "T:" { desc = v }
	k == "L:" { lic = v }
	k == "o:" { orig = v }
	k == "I:" { size = v }
	k == "t:" { built = v }
	k == "U:" { url = v }
	k == "m:" { maint = v }
	k == "R:" { files++ }
	k == "D:" { names(v, "deps") }
	k == "p:" { names(v, "provides") }
	k == "i:" { names(v, "install_if") }
	END { flush() }' /lib/apk/db/installed
	awk -v q="'" "$LIB"'
	{ for (i = 1; i <= NF; i++) if ($i !~ /^!/) { t = $i; sub(/[@<>=~].*/, "", t); print "INSERT INTO world VALUES (" s(t) ");" } }' /etc/apk/world
}

# Debian: the installed paragraphs of dpkg's status file; the .list files
# (read first) count each package's paths, the copyright files give the
# first License: of those in the machine-readable format.
dpkg_packages() {
	awk -v q="'" "$LIB"'
	# The names in a Depends or Provides value: every alternative, without
	# version constraints or architecture qualifiers.
	function names(v, table, a, b, i, j, k, m, t) {
		k = split(v, a, ",")
		for (i = 1; i <= k; i++) {
			m = split(a[i], b, "|")
			for (j = 1; j <= m; j++) {
				t = b[j]
				sub(/\(.*/, "", t); sub(/:.*/, "", t); gsub(/[ \t]/, "", t)
				if (t != "") print "INSERT INTO " table " VALUES (" s(name) ", " s(t) ");"
			}
		}
	}
	function flush() {
		if (name != "" && status ~ / installed$/) {
			print "INSERT INTO packages VALUES (" s(name) ", " s(ver) ", " sn(desc) ", " sn(lic[name]) ", " sn(orig == "" ? name : orig) ", " \
				(size == "" ? "NULL" : size * 1024) ", " (files[name] + 0) ", " (deps == "" ? 0 : split(deps, tmp, ",")) ", NULL, " \
				sn(url) ", " sn(maint) ");\nINSERT INTO provides VALUES (" s(name) ", " s(name) ");"
			if (deps != "") names(deps, "deps")
			if (prov != "") names(prov, "provides")
		}
		name = ver = desc = orig = size = url = maint = status = deps = prov = ""
	}
	FILENAME ~ /\.list$/ {
		p = FILENAME; sub(/^.*\//, "", p); sub(/\.list$/, "", p); sub(/:.*/, "", p)
		files[p]++
		next
	}
	FILENAME ~ /\/copyright$/ {
		if (FNR == 1) { p = FILENAME; sub(/\/copyright$/, "", p); sub(/^.*\//, "", p); dep5 = $0 ~ /^Format:/ }
		if (dep5 && /^License:/ && !(p in lic)) { v = $0; sub(/^License:[ \t]*/, "", v); lic[p] = v }
		next
	}
	/^$/ { flush(); next }
	/^[ \t]/ { next } # a continuation line
	{ i = index($0, ":"); k = substr($0, 1, i - 1); v = substr($0, i + 1); sub(/^[ \t]+/, "", v) }
	k == "Package" { name = v }
	k == "Status" { status = v }
	k == "Version" { ver = v }
	k == "Description" { desc = v }
	k == "Source" { orig = v; sub(/ .*/, "", orig) }
	k == "Installed-Size" { size = v }
	k == "Homepage" { url = v }
	k == "Maintainer" { maint = v }
	k == "Depends" || k == "Pre-Depends" { deps = deps (deps == "" ? "" : ", ") v }
	k == "Provides" { prov = v }
	END { flush() }' /var/lib/dpkg/info/*.list /usr/share/doc/*/copyright /var/lib/dpkg/status
	apt-mark showmanual | awk -v q="'" "$LIB"'{ print "INSERT INTO world VALUES (" s($1) ");" }'
}

processes() {
	for d in /proc/[0-9]*; do
		{ cat "$d/status" && printf 'Cmdline:\t' && tr '\0' ' ' < "$d/cmdline" && echo; } 2>/dev/null || true
		echo
	done | awk -v q="'" "$LIB"'
	NR == FNR { split($0, f, ":"); user[f[3]] = f[1]; next }
	function flush() {
		if (pid != "")
			print "INSERT INTO processes VALUES (" n(pid) ", " n(ppid) ", " sn((uid in user) ? user[uid] : uid) ", " sn(state) ", " \
				n(rss) ", " n(threads) ", " sn(name) ", " sn(cmd) ");"
		pid = ppid = uid = state = rss = threads = name = cmd = ""
	}
	/^$/ { flush(); next }
	{
		i = index($0, ":"); k = substr($0, 1, i - 1); v = substr($0, i + 1)
		sub(/^[ \t]+/, "", v); sub(/[ \t]+$/, "", v)
	}
	k == "Name" { name = v }
	k == "Pid" { pid = v }
	k == "PPid" { ppid = v }
	k == "Uid" { split(v, f, /[ \t]+/); uid = f[1] }
	k == "State" { state = v; sub(/^.*\(/, "", state); sub(/\).*$/, "", state) }
	k == "VmRSS" { rss = v + 0 }
	k == "Threads" { threads = v }
	k == "Cmdline" { cmd = v }
	END { flush() }' /etc/passwd -
}

mounts() {
	awk -v q="'" "$LIB"'
	{ print "INSERT INTO mounts VALUES (" s($1) ", " s($2) ", " s($3) ", " s($4) ");" }' /proc/mounts
}

facts() {
	{
		printf 'os\t%s\n' "$(. /etc/os-release && echo "$PRETTY_NAME")"
		printf 'kernel\t%s\n' "$(uname -sr)"
		printf 'machine\t%s\n' "$(uname -m)"
		awk -F': *' '{ k = $1; sub(/[ \t]+$/, "", k) }
			k == "Features" && !(k in seen) { seen[k] = 1; print "features\t" $2 }' /proc/cpuinfo
		awk '/^MemTotal:/ { print "memory\t" int($2 / 1024) " MiB" }' /proc/meminfo
		awk '{ printf "uptime\t%d min %d s\n", $1 / 60, $1 % 60 }' /proc/uptime
		printf 'database\t%s\n' "$db"
	} | awk -F '\t' -v q="'" "$LIB"'{ print "INSERT INTO system VALUES (" s($1) ", " s($2) ");" }'
}

{
	cat <<'EOF'
BEGIN;
CREATE TABLE IF NOT EXISTS runs (
	id INTEGER PRIMARY KEY,
	at TEXT NOT NULL,              -- when ./snapshot.sh ran (local time)
	packages INTEGER NOT NULL,     -- how many were installed
	installed_kib INTEGER NOT NULL,
	processes INTEGER NOT NULL
);
DROP VIEW IF EXISTS needs;
DROP TABLE IF EXISTS packages;
DROP TABLE IF EXISTS deps;
DROP TABLE IF EXISTS provides;
DROP TABLE IF EXISTS install_if;
DROP TABLE IF EXISTS world;
DROP TABLE IF EXISTS processes;
DROP TABLE IF EXISTS mounts;
DROP TABLE IF EXISTS system;
-- /lib/apk/db/installed (Debian: /var/lib/dpkg/status), one row per package.
CREATE TABLE packages (
	name TEXT PRIMARY KEY,
	version TEXT NOT NULL,
	description TEXT,
	license TEXT,
	origin TEXT,     -- the source package (aport, Debian source) it was built from
	size INTEGER,    -- installed size in bytes
	files INTEGER,   -- files it installed
	deps INTEGER,    -- dependencies it declares
	built TEXT,      -- build time (UTC; not on Debian)
	url TEXT,
	maintainer TEXT
);
-- Dependencies as declared (D:, Debian's Depends and Pre-Depends): a package,
-- so:libfoo.so.1, cmd:foo, /bin/sh.
CREATE TABLE deps (pkg TEXT NOT NULL, dep TEXT NOT NULL);
-- The names each package answers to: its own, and those it provides (p:, Provides).
CREATE TABLE provides (pkg TEXT NOT NULL, name TEXT NOT NULL);
-- Installed automatically once all of these are (i:; none on Debian).
CREATE TABLE install_if (pkg TEXT NOT NULL, cond TEXT NOT NULL);
-- /etc/apk/world (Debian: apt-mark showmanual): what was asked for; everything
-- else came as a dependency.
CREATE TABLE world (name TEXT NOT NULL);
-- Package-to-package dependency edges: deps resolved through provides.
CREATE VIEW needs AS
	SELECT DISTINCT d.pkg, p.pkg AS dep FROM deps d JOIN provides p ON p.name = d.dep WHERE p.pkg <> d.pkg;
-- /proc/<pid>/status and cmdline. Kernel threads have no RSS and no cmdline.
CREATE TABLE processes (
	pid INTEGER PRIMARY KEY,
	ppid INTEGER,
	user TEXT,
	state TEXT,
	rss_kib INTEGER,
	threads INTEGER,
	name TEXT,
	cmdline TEXT
);
-- /proc/mounts.
CREATE TABLE mounts (device TEXT, mountpoint TEXT, fstype TEXT, options TEXT);
-- A few facts: uname, /proc/cpuinfo, /proc/meminfo, /proc/uptime.
CREATE TABLE system (fact TEXT PRIMARY KEY, value TEXT);
EOF
	packages
	processes
	mounts
	facts
	cat <<'EOF'
INSERT INTO system VALUES ('SQLite', sqlite_version());
INSERT INTO runs (at, packages, installed_kib, processes)
	SELECT datetime('now', 'localtime'), count(*), sum(size) / 1024, (SELECT count(*) FROM processes) FROM packages;
COMMIT;
EOF
} > snapshot.sql
sqlite3 -batch -bail -init /dev/null system.db < snapshot.sql
# The package the sqlite3 shell came in, for showcase.sql's tree.sql and remove.sql.
if [ -f /lib/apk/db/installed ]; then self=sqlite; else self=sqlite3; fi
printf '.parameter set @pkg %s\n' "$self" > self.sql

counts=$(sqlite3 -batch -init /dev/null system.db "SELECT printf('Snapshot %d: %d packages, %d processes, %d mounts',
	(SELECT max(id) FROM runs), (SELECT count(*) FROM packages), (SELECT count(*) FROM processes),
	(SELECT count(*) FROM mounts))")
echo "$counts, in $db ($where)."
`,Aa=String.raw`-- Everything the package @pkg pulls in (.param set @pkg sqlite, then .read
-- tree.sql), as a tree: recursive CTEs walk the needs view down from it,
-- keep each package at the shallowest level it is reached, under one parent
-- there, and list its other dependents beside it.
WITH RECURSIVE
	reach(name, depth) AS (
		SELECT @pkg, 0
		UNION
		SELECT n.dep, r.depth + 1 FROM reach r JOIN needs n ON n.pkg = r.name WHERE r.depth < 30
	),
	level(name, depth) AS (SELECT name, min(depth) FROM reach GROUP BY name),
	up(name, parent) AS (
		SELECT l.name, min(n.pkg)
		FROM level l JOIN needs n ON n.dep = l.name JOIN level p ON p.name = n.pkg AND p.depth = l.depth - 1
		GROUP BY l.name
	),
	tree(name, depth, path) AS (
		SELECT @pkg, 0, @pkg
		UNION ALL
		SELECT u.name, t.depth + 1, t.path || ' ' || u.name FROM tree t JOIN up u ON u.parent = t.name
	)
SELECT iif(t.depth > 0, substr('                              ', 1, 3 * (t.depth - 1)) || '└─ ', '') || t.name AS package,
	p.version, p.size / 1024 AS KiB,
	(SELECT group_concat(n.pkg, ' ' ORDER BY n.pkg) FROM needs n JOIN level l ON l.name = n.pkg
		WHERE n.dep = t.name AND n.pkg <> (SELECT parent FROM up WHERE name = t.name)) AS "also needed by"
FROM tree t JOIN packages p ON p.name = t.name
ORDER BY t.path;
`,ja=String.raw`-- What removing @pkg would take with it (.param set @pkg sqlite, then .read
-- remove.sql): apk del, or apt remove then apt autoremove (apk del -s <pkg>
-- asks apk itself). Kept: what the world table asks for, but @pkg, with
-- everything it needs, plus the install_if
-- packages whose conditions all stay, with what they need. The rest goes.
WITH RECURSIVE
	kept0(name) AS (
		SELECT p.pkg FROM world w JOIN provides p ON p.name = w.name WHERE w.name <> @pkg
		UNION
		SELECT n.dep FROM kept0 k JOIN needs n ON n.pkg = k.name
	),
	auto(name) AS (
		SELECT i.pkg FROM install_if i
		GROUP BY i.pkg
		HAVING min(EXISTS (SELECT 1 FROM provides p WHERE p.name = i.cond AND p.pkg IN kept0)) = 1
	),
	kept(name) AS (
		SELECT name FROM kept0
		UNION
		SELECT name FROM auto
		UNION
		SELECT n.dep FROM kept k JOIN needs n ON n.pkg = k.name
	),
	gone AS (SELECT name, version, size FROM packages WHERE name NOT IN kept)
SELECT name AS removed, version, size / 1024 AS KiB FROM gone
UNION ALL
SELECT '(nothing: ' || @pkg || ' was not asked for (the world table), or what stays needs it)', NULL, NULL
WHERE NOT EXISTS (SELECT 1 FROM gone)
ORDER BY 1;
`,Ma=String.raw`-- Queries over the snapshot snapshot.sh just took, run by run.sh before
-- the sqlite3 session.
.mode box --sw auto --ww
.headers on
.nullvalue ''

.print
.print '── This system: the system table'
SELECT fact, value FROM system WHERE fact <> 'features' ORDER BY rowid;

.print
.print "── The CPU's features from /proc/cpuinfo, split into a list by a recursive CTE"
WITH RECURSIVE split(i, ext, rest) AS (
	SELECT 0, NULL, (SELECT value FROM system WHERE fact = 'features') || ' '
	UNION ALL
	SELECT i + 1, substr(rest, 1, instr(rest, ' ') - 1), substr(rest, instr(rest, ' ') + 1) FROM split WHERE rest <> ''
)
SELECT CASE
		WHEN ext IN ('fp', 'asimd') THEN 'floating point and SIMD'
		WHEN ext IN ('aes', 'pmull', 'sha1', 'sha2', 'sha3', 'sha512') THEN 'crypto'
		WHEN ext = 'crc32' THEN 'checksums'
		WHEN ext = 'atomics' THEN 'atomics (LSE)'
		ELSE 'other'
	END AS kind,
	count(*) AS n, group_concat(ext, ' ' ORDER BY i) AS extensions
FROM split WHERE ext IS NOT NULL
GROUP BY kind ORDER BY min(i);

.print
.print '── The biggest installed packages: a share of sum() OVER () and a running total'
SELECT name, version, size / 1024 AS KiB, files,
	round(100.0 * size / sum(size) OVER (), 1) AS "%",
	sum(size) OVER (ORDER BY size DESC ROWS UNBOUNDED PRECEDING) / 1024 AS "running KiB"
FROM packages
ORDER BY size DESC
LIMIT 10;

.print
.print '── Licenses by package count, the bars drawn with substr() of a string of blocks'
SELECT license, count(*) AS packages,
	substr('██████████████████████████████', 1, max(1, round(30.0 * count(*) / max(count(*)) OVER ()))) AS chart
FROM packages
GROUP BY license
ORDER BY packages DESC, license
LIMIT 12;

.print
.print '── Packages by origin, the source package each was built from'
SELECT origin, count(*) AS packages, sum(size) / 1024 AS KiB,
	group_concat(name, ' ' ORDER BY name) AS "built from it"
FROM packages
GROUP BY origin
HAVING count(*) > 1
ORDER BY packages DESC, origin;

.read self.sql
.print
.print "── What the sqlite3 shell's package pulls in, its dependencies resolved through provides (tree.sql, recursive CTEs)"
.read tree.sql
.print
.print '── What removing that package would take with it, worked out from what was asked for (remove.sql)'
.read remove.sql
.parameter clear

.print
.print '── Processes by memory: rank(), a share of sum() OVER (), a running total'
SELECT pid, name, user, state, rss_kib AS "RSS KiB",
	rank() OVER (ORDER BY rss_kib DESC) AS rank,
	round(100.0 * rss_kib / sum(rss_kib) OVER (), 1) AS "%",
	sum(rss_kib) OVER (ORDER BY rss_kib DESC ROWS UNBOUNDED PRECEDING) AS "running KiB"
FROM processes
WHERE rss_kib > 0
ORDER BY rss_kib DESC
LIMIT 10;
.print 'Kernel threads, kthreadd (PID 2) and its children, have no memory of their own:'
SELECT count(*) AS n, group_concat(DISTINCT substr(name, 1, instr(name || '/', '/') - 1)) AS "kernel threads (by name, up to a /)"
FROM processes WHERE pid = 2 OR ppid = 2;

.print
.print '── Mounts by file system type, as JSON (json_group_array)'
SELECT fstype, count(*) AS n, json_group_array(mountpoint) AS mountpoints
FROM mounts
GROUP BY fstype
ORDER BY n DESC, fstype;

.print
.print '── The runs table: a row per ./run.sh, lag() for the change in packages'
SELECT * FROM (
	SELECT id AS run, at, packages,
		iif(id > 1, printf('%+d', packages - lag(packages) OVER (ORDER BY id)), '') AS change,
		installed_kib AS "installed KiB", processes
	FROM runs ORDER BY id DESC LIMIT 8
) ORDER BY run;
`,Na=String.raw`-- sqlite3's settings for the demo session (sqlite3 -init sqliterc system.db).
.mode box --sw auto --ww
.headers on
.nullvalue ''
.timer on
.prompt "\001\033[1;34m\002system.db\001\033[0m\002> " "     ...> "
.print
.print "system.db holds a snapshot of this Linux, taken as ./run.sh started. Try:"
.print "  .tables                                  the tables; .schema packages for one's columns"
.print "  SELECT origin, name, max(size) FROM packages GROUP BY origin ORDER BY 3 DESC;"
.print "                                           the biggest package per origin (bare columns)"
.print "  SELECT * FROM needs WHERE dep LIKE '%readline%';  what needs readline"
.print "  .param set @pkg NAME                     then .read tree.sql (what it pulls in)"
.print "                                           or .read remove.sql (what removing it takes)"
.print "  SELECT user, count(*), sum(rss_kib) FROM processes GROUP BY user;"
.print "  SELECT pid, name, rss_kib FROM processes WHERE ppid = 1;     what init started"
.print "  .mode json, .mode markdown or .mode csv, then a query; .mode box goes back"
.print "  .shell ./snapshot.sh                     a fresh snapshot without leaving"
.print "                                           (install something in another window first)"
.print "  .quit leaves; ./run.sh takes a new snapshot, and the runs table grows"
.print
`,Pa=Pn({id:`servers`,title:`Servers`,desc:`Web servers and databases, the web ones shown in the Browser`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="7" rx="2"/><rect x="3.5" y="13" width="17" height="7" rx="2"/><path d="M7.5 7.5h.01M7.5 16.5h.01" stroke-width="3"/></g>`},colors:[`#0ea5e9`,`#0c4a6e`]},[Sa,ma,ha,Oa,{id:`sqlite`,title:`SQLite`,desc:`SQL over this live Linux: its packages, processes and mounts loaded into SQLite, queried, then sqlite3`,icon:{svg:`<path d="M21.678.521c-1.032-.92-2.28-.55-3.513.544a8.71 8.71 0 0 0-.547.535c-2.109 2.237-4.066 6.38-4.674 9.544.237.48.422 1.093.544 1.561a13.044 13.044 0 0 1 .164.703s-.019-.071-.096-.296l-.05-.146a1.689 1.689 0 0 0-.033-.08c-.138-.32-.518-.995-.686-1.289-.143.423-.27.818-.376 1.176.484.884.778 2.4.778 2.4s-.025-.099-.147-.442c-.107-.303-.644-1.244-.772-1.464-.217.804-.304 1.346-.226 1.478.152.256.296.698.422 1.186.286 1.1.485 2.44.485 2.44l.017.224a22.41 22.41 0 0 0 .056 2.748c.095 1.146.273 2.13.5 2.657l.155-.084c-.334-1.038-.47-2.399-.41-3.967.09-2.398.642-5.29 1.661-8.304 1.723-4.55 4.113-8.201 6.3-9.945-1.993 1.8-4.692 7.63-5.5 9.788-.904 2.416-1.545 4.684-1.931 6.857.666-2.037 2.821-2.912 2.821-2.912s1.057-1.304 2.292-3.166c-.74.169-1.955.458-2.362.629-.6.251-.762.337-.762.337s1.945-1.184 3.613-1.72C21.695 7.9 24.195 2.767 21.678.521m-18.573.543A1.842 1.842 0 0 0 1.27 2.9v16.608a1.84 1.84 0 0 0 1.835 1.834h9.418a22.953 22.953 0 0 1-.052-2.707c-.006-.062-.011-.141-.016-.2a27.01 27.01 0 0 0-.473-2.378c-.121-.47-.275-.898-.369-1.057-.116-.197-.098-.31-.097-.432 0-.12.015-.245.037-.386a9.98 9.98 0 0 1 .234-1.045l.217-.028c-.017-.035-.014-.065-.031-.097l-.041-.381a32.8 32.8 0 0 1 .382-1.194l.2-.019c-.008-.016-.01-.038-.018-.053l-.043-.316c.63-3.28 2.587-7.443 4.8-9.791.066-.069.133-.128.198-.194Z"/>`},colors:[`#44a8e0`,`#003b57`],needs:{net:!0},files:{"snapshot.sh":{content:ka,mode:493},"showcase.sql":Ma,"tree.sql":Aa,"remove.sql":ja,sqliterc:Na},packages:{alpine:[`sqlite`],debian:[`sqlite3`]},commands:[`./snapshot.sh`,`sqlite3 system.db '.read showcase.sql'`,`sqlite3 -init sqliterc system.db`]}]),Fa=1e3,Ia=(e,t)=>`localhost:${e}${t===`/`?``:t}`,La=`grid h-7 w-7 flex-none place-items-center rounded-md text-muted transition-colors hover:bg-ink/8 hover:text-fg disabled:pointer-events-none disabled:opacity-40 pointer-coarse:h-10 pointer-coarse:w-10`;function Ra({id:e}){let t=Io(e),n=rn(t=>t.focused===e),[r,i]=(0,E.useState)(`Starting the preview…`),[a,o]=(0,E.useState)(null),[s,c]=(0,E.useState)(!0),l=(0,E.useRef)(null),u=(0,E.useRef)(null),d=(0,E.useRef)(0),f=t?.port??0;(0,E.useEffect)(()=>{if(!f)return;let e=!0;return i(`Waiting for the kernel and the preview's service worker…`),jo().then(()=>{e&&i(null)},t=>{e&&i(t.message)}),()=>{e=!1}},[f]),(0,E.useEffect)(()=>{let e=l.current,t=document.activeElement;if(e){if(n){if(t&&e.contains(t)||performance.now()-d.current<Fa)return;e.focus({preventScroll:!0})}else t&&e.contains(t)&&(e.focus({preventScroll:!0}),e.blur())}},[n]),(0,E.useEffect)(()=>{let t=()=>setTimeout(()=>{u.current&&document.activeElement===u.current&&(d.current=performance.now(),k.focus(e))},0);return addEventListener(`blur`,t),()=>removeEventListener(`blur`,t)},[e]);let p=t?.nav??0;if((0,E.useEffect)(()=>{c(!0)},[p,r]),!t)return null;let{here:m}=t,h={frame:`${e}-frame`,reload:`${e}-reload`,port:`${e}-port`,tab:`${e}-tab`},g=r===null?Ao(t.port,t.path):``,_=r===null?Ao(m.port,m.path):``,v=()=>{let t=u.current;if(t)try{let n=t.contentWindow.location,r=Ao(0,``).slice(0,-1),i=n.pathname.startsWith(r)?/^(\d+)(\/.*)?$/.exec(n.pathname.slice(r.length)):null;i&&Bo(e,Number(i[1]),(i[2]??`/`)+n.search+n.hash,t.contentDocument?.title??``)}catch{}};return(0,O.jsxs)(`div`,{id:e,ref:l,tabIndex:-1,"aria-label":`Browser: the guest's port ${m.port}`,className:`absolute inset-0 flex flex-col outline-none`,children:[(0,O.jsxs)(`div`,{className:`relative flex flex-none items-center gap-1 border-b border-line bg-surface px-1.5 py-1 pointer-coarse:gap-1.5 pointer-coarse:py-1.5`,children:[(0,O.jsx)(`button`,{id:h.reload,type:`button`,className:La,title:`Reload`,"aria-label":`Reload the page`,disabled:!g,onClick:()=>{c(!0);try{u.current.contentWindow.location.reload()}catch{Vo(e)}},children:(0,O.jsx)(zt,{size:14})}),(0,O.jsx)(`form`,{onSubmit:t=>{t.preventDefault();let n=a??Ia(m.port,m.path),r=Xo(n,m.port);r?(o(null),l.current?.focus({preventScroll:!0}),Ho(e,r.port,r.path)):Ke.ui.toast(`Not an address in the guest: ${n} (a port, or localhost:PORT/path)`)},className:`min-w-0 flex-1`,children:(0,O.jsxs)(`label`,{className:`flex h-7 min-w-0 items-center gap-2 rounded-md border border-line bg-bg px-2.5 text-faint transition-colors focus-within:border-line-strong focus-within:text-muted pointer-coarse:h-10`,children:[(0,O.jsx)(Ht,{size:12}),(0,O.jsx)(`input`,{id:h.port,type:`text`,inputMode:`url`,enterKeyHint:`go`,autoComplete:`off`,autoCapitalize:`off`,autoCorrect:`off`,spellCheck:!1,"aria-label":`Address in the guest: a port, or localhost:PORT/path`,value:a??Ia(m.port,m.path),onFocus:t=>{v();let n=Lo(e)?.here??m;o(Ia(n.port,n.path));let r=t.currentTarget;requestAnimationFrame(()=>r.select())},onBlur:()=>o(null),onChange:e=>o(e.currentTarget.value),onKeyDown:e=>{e.key===`Escape`&&(e.preventDefault(),o(null),l.current?.focus({preventScroll:!0}))},className:`h-full min-w-0 flex-1 bg-transparent font-mono text-[12.5px] text-fg outline-none placeholder:text-faint pointer-coarse:text-[16px] [.mobile_&]:text-[16px]`})]})}),_?(0,O.jsx)(`a`,{id:h.tab,href:_,target:`_blank`,rel:`noopener`,className:La,onPointerEnter:v,onFocus:v,title:`Open in a new tab (works while this page stays open)`,"aria-label":`Open the page in a new tab`,children:(0,O.jsx)(Wt,{})}):(0,O.jsx)(`span`,{"aria-hidden":`true`,className:`${La} opacity-40`,children:(0,O.jsx)(Wt,{})}),s&&g&&(0,O.jsx)(`span`,{"aria-hidden":`true`,className:`absolute inset-x-0 -bottom-px h-px animate-pulse bg-accent`})]}),(0,O.jsx)(`div`,{className:`relative min-h-0 flex-1 bg-white`,children:g?(0,O.jsx)(`iframe`,{ref:u,id:h.frame,src:g,"data-kw-preview":`${Ao(m.port,``)}/`,title:`The guest's port ${m.port}`,className:`absolute inset-0 h-full w-full border-0`,allow:`fullscreen`,onLoad:()=>{c(!1);let t=null;try{t=u.current?.contentWindow??null,t?.document}catch{return}t&&(t.addEventListener(`pointerdown`,()=>{d.current=performance.now(),k.focus(e)},!0),t.addEventListener(`popstate`,v),t.addEventListener(`hashchange`,v),t.addEventListener(`pagehide`,()=>c(!0)),v())}},p):(0,O.jsx)(`p`,{className:`absolute inset-0 bg-bg p-4 font-mono text-[12px] text-muted`,children:r})})]})}var za={boot:`settings`,distro:`settings`,storage:`settings`,network:`settings`,display:`settings`,serial:`settings`,bluetooth:`settings`,usb:`settings`,desktop:`settings`,session:`settings`,keys:`settings`,about:`settings`,guest:`settings`,status:`system`,env:`system`,log:`system`,errors:`system`},Ba={id:`settings`,title:`Settings`,glyph:Rt,cmd:`settings`},Va={id:`system`,title:`System`,glyph:Ut,cmd:`system`},Ha={settings:Ba,system:Va},Ua={guest:`storage`},Wa=e=>Ua[e]??e,Ga={settings:`boot`,system:`status`},Ka={settings:{w:860,h:620,minW:340,minH:320},system:{w:820,h:580,minW:340,minH:300}},qa=e=>`app-${e}`,Ja=Ye({...Ga});function Ya(){let e=document.getElementById(`apps-parked`);return e||(e=document.createElement(`div`),e.id=`apps-parked`,e.hidden=!0,document.body.append(e)),e}function Xa(e){let t=document.getElementById(e);return t||(t=document.createElement(`div`),t.id=e,t.className=`kw-app h-full outline-none`,t.dataset.app=e,t.tabIndex=-1,Ya().append(t)),t}var Za={settings:Xa(`settings`),system:Xa(`system`)},Qa={settings:null,system:null};function $a(e){let t=Za[e];if(t.contains(document.activeElement)&&document.activeElement!==t)return;let n=t.querySelector(`[role="tab"][aria-selected="true"]`);(n&&!n.closest(`[inert]`)?n:t.querySelector(`.split-menu`)??t).focus({preventScroll:!0})}function eo(e){let t=Za[e];t.contains(document.activeElement)||t.focus({preventScroll:!0})}function to(e){e&&=Wa(e);let t=e?za[e]:`system`,n=qa(t);if(k.focused()!==n){let e=document.activeElement;Qa[t]=Xt(e)?e:null}e&&Ja.get()[t]!==e&&Ja.set({[t]:e}),To();let r=Ka[t];k.open({id:n,meta:Ha[t],dockId:`dock-${t}`,content:Za[t],...r,onFocus:()=>eo(t),onRelease:e=>Ya().append(e)}),(!Ke.config?.coarse||Qa[t])&&requestAnimationFrame(()=>$a(t))}var no=()=>to(Ja.get().settings);function ro(){let e=nn.get();for(let t of[`settings`,`system`]){let n=e.windows.find(e=>e.id===qa(t));Za[t].classList.toggle(`open`,!!n&&an(n,e))}}nn.subscribe(ro);function io(){to(`about`)}function ao(e){let t=Ke.ui,n=Ke.windows;e!==0&&!n?.list().some(t=>t.n===e)?t.toast(`No terminal ${e}: ${Ke.config.coarse?`+ in the Dock`:`${_o} ${bo(`new-tab`)}`} opens one`):n?n.select(e):En(e)}function oo(e){let t=Ke.ui,n=Ke.windows;!n||!jt(D().get())?t.toast(`Terminals open once the system is running`):n.open({window:e}).catch(e=>{e?.term===void 0&&t.toast(e?.message??String(e))})}var so=()=>oo(`new`);async function co(e=_n()){let t=Ke.ui,n=Ke.windows?.list().find(t=>t.n===e);!n||e===0?t.toast(`Terminal 0, the console, cannot be closed`):(n.state!==`open`||await t.ask({title:`close terminal ${e}`,msg:`Its shell and the programs started from it are hung up (SIGHUP).`,ok:`Close`,danger:!0}))&&await Ke.windows.close(e)}var lo=null;function uo(e){let t=D();if(t.get().launcher===e)return;if(e&&!jt(t.get())){Ke.ui?.toast(`Apps open once the system is running`);return}if(e){let e=document.activeElement;lo=e instanceof HTMLElement&&e!==document.body?e:null}if(t.set({launcher:e}),e||Ke.config.coarse)return;let n=lo;lo=null,n?.isConnected&&!n.closest(`#launcher, [inert]`)?n.focus({preventScroll:!0}):(n||pn(k.focused()))&&Ke.term?.focus()}var fo=()=>uo(!D().get().launcher);function po(e){let t=pn(e);t?ao(t.active):k.focus(e)}function mo(){jn()?po([...nn.get().order].reverse().find(e=>!An(e)&&!k.get(e)?.minimized)??`terminal-1`):Mn()||Ke.ui.toast(`No Wayland window is open: wland CMD in a terminal starts one (the launcher's foot)`)}var ho=en.shortcuts,go=en.commands,_o=ho.prefix,vo=[{id:`console`,group:`term`,keys:[`0`,`t`],combos:[`Ctrl+Shift+Digit0`],label:`Terminal 0: the console`,brief:`console`,run:()=>ao(0)},{id:`new-tab`,group:`term`,keys:[`n`,`c`],label:`New terminal tab (1 to 9: its own shell) in the current Terminal window`,brief:`new tab`,run:()=>oo()},{id:`new-window`,group:`term`,keys:[`N`],label:`New Terminal window, with a new terminal in it`,brief:`new window`,run:()=>so()},{id:`close-tab`,group:`term`,keys:[`x`],label:`Close the current terminal tab (asks first)`,brief:`close`,run:()=>void co()},{id:`system`,group:`app`,keys:[`s`],label:`System: the state, the boot, the environment`,brief:`system`,run:()=>to(`status`)},{id:`settings`,group:`app`,keys:[`,`],label:`Settings: the machine, distro, storage, network, display, session`,brief:`settings`,run:()=>no()},{id:`storage`,group:`app`,keys:[`g`],label:`Settings, Storage: the data disk`,brief:`disk`,run:()=>to(`storage`)},{id:`env`,group:`app`,keys:[`i`],label:`System, Environment: browser, memory, storage, JIT`,brief:`memory`,run:()=>to(`env`)},{id:`log`,group:`app`,keys:[`l`],label:`System, Kernel log`,brief:`log`,run:()=>to(`log`)},{id:`errors`,group:`app`,keys:[`e`],label:`System, Errors`,brief:`errors`,run:()=>to(`errors`)},{id:`keys`,group:`app`,keys:[`?`],combos:[`Ctrl+Shift+Slash`],label:`Settings, Keyboard: this list`,brief:`keys`,run:()=>to(`keys`)},{id:`display`,group:`window`,keys:[`d`],label:`The display: bring its window to the front, or minimize it`,brief:`display`,run:()=>{D().get().display.attached?wo():Ke.ui.toast(`No program has the display open`)}},{id:`wayland`,group:`window`,keys:[`w`],label:`Switch between the Wayland apps' windows and the other windows`,brief:`wayland`,run:()=>{D().get().wayland.attached||jn()?mo():Ke.ui.toast(`No Wayland app runs: wland CMD in a terminal starts one (the launcher's foot)`)}},{id:`launcher`,group:`app`,keys:[`o`],combos:$t?[`Meta+KeyK`,`Ctrl+Shift+KeyO`]:[`Ctrl+Shift+KeyO`],label:`Apps: the launcher (again closes it)`,brief:`apps`,run:()=>fo()},{id:`preview`,group:`app`,keys:[`p`],label:`Browser: a web server in the guest (the last port, or 8000; in front, minimizes it)`,brief:`browser`,run:()=>Yo()},{id:`copy`,group:`app`,keys:[`y`],label:`Copy diagnostics`,brief:`copy`,run:()=>Ke.ui.copyDiagnostics()},{id:`reboot`,group:`machine`,keys:[`r`],label:`Reboot (asks first)`,brief:`reboot`,run:()=>Ke.ui.confirmReboot()},{id:`suspend`,group:`machine`,keys:[`z`],label:`Suspend: save the system in this browser and stop (Resume, or the next load, resumes it)`,brief:`suspend`,run:()=>Ke.ui.suspend()},{id:`about`,group:`app`,keys:[`a`],label:`About: credits and the build (in Settings)`,brief:`about`,run:()=>io()}],yo=Array.from({length:9},(e,t)=>({id:`terminal-${t+1}`,group:`term`,keys:[String(t+1)],combos:[`Ctrl+Shift+Digit${t+1}`],hidden:!0,label:`Terminal ${t+1}`,brief:`terminal ${t+1}`,run:()=>ao(t+1)}));go.register([...vo,...yo]),[...vo,...go.list().filter(e=>!e.hidden&&!vo.includes(e)&&!yo.includes(e))];var bo=e=>go.keyFor(e),xo=`display`,So=()=>k.focused()===xo;function Co(e){k.get(`display`)&&(e?k.focus(xo):k.minimize(xo))}function wo(){Co(!So()||!k.isVisible(`display`))}function To(){k.isVisible(`display`)&&k.minimize(xo)}var Eo=()=>typeof navigator<`u`&&`serviceWorker`in navigator&&isSecureContext,Do=``,Oo=null,ko=new Promise(e=>{}),Ao=(e,t=`/`)=>`/vm/${Do}/${e}${t}`;async function jo(){if(!Eo())throw Error(`The preview needs a secure context (https or localhost): it runs on a service worker.`);await ko,await Oo}var Mo=`preview`,No=`dock-preview`,Po={id:`browser`,title:`Browser`,glyph:Ht,cmd:`preview`},Fo=Ye({}),Io=e=>(0,E.useSyncExternalStore)(Fo.subscribe,()=>Fo.get()[e]),Lo=e=>Fo.get()[e],Ro=(e,t)=>Fo.set(n=>{let r={...n};return t?r[e]=t:delete r[e],r}),zo=(e,t,n,r)=>{Ro(e,{port:n,path:r,here:{port:n,path:r},nav:(t?.nav??-1)+1,title:``}),t&&k.get(e)&&k.update(e,{title:Po.title})};function Bo(e,t,n,r){let i=Fo.get()[e];!i||i.here.port===t&&i.here.path===n&&i.title===r||(Ro(e,{...i,here:{port:t,path:n},title:r}),k.get(e)&&k.update(e,{title:r||Po.title}))}function Vo(e){let t=Fo.get()[e];t&&zo(e,t,t.here.port,t.here.path)}function Ho(e,t,n){let r=Fo.get()[e];r&&r.here.port===t&&r.here.path===n?Vo(e):(e===`preview`&&Qt(`previewPort`,String(t)),Go(e,t,n))}function Uo(e){To(),k.focus(e)}function Wo(){let{area:e}=nn.get();if(!e.w||!e.h)return{w:900,h:640};let t=Math.round(Math.min(1100,e.w-32,Math.max(480,e.w*.5))),n=Math.round(Math.min(e.h-24,Math.max(360,e.h*.86)));return{w:t,h:n,x:Math.max(0,e.w-t-16),y:Math.max(0,Math.round((e.h-n)/2))}}function Go(e,t,n,{show:r=!0,dockId:i}={}){let a=Fo.get()[e];a&&a.here.port===t&&a.here.path===n||zo(e,a,t,n),k.get(e)||(k.open({id:e,meta:Po,dockId:i,minW:320,minH:220,...Wo(),content:(0,E.createElement)(Ra,{id:e}),onClose:()=>{Ro(e,null)}},{focus:r}),r||k.minimize(e)),r&&Uo(e)}var Ko=e=>{let t=Number(e);return Number.isInteger(t)&&t>=1&&t<=65535?t:null},qo=()=>Ko(Qt(`previewPort`))??8e3;function Jo(e=qo(),t=`/`,{show:n=!0}={}){let r=Ko(e);return r!==null&&(Qt(`previewPort`,String(r)),Go(Mo,r,t.startsWith(`/`)?t:`/${t}`,{show:n,dockId:No}),!0)}function Yo(){k.get(`preview`)?k.focused()===`preview`&&k.isVisible(`preview`)?k.minimize(Mo):Uo(Mo):Jo()}function Xo(e,t){let n=e.trim().replace(/^http:\/\//i,``);if(n.startsWith(`/`))return{port:t,path:n};let r=/^(?:(?:localhost|127(?:\.\d{1,3}){3}|0\.0\.0\.0|\[::1\])(?::(\d+))?|:?(\d+))([/?#].*)?$/i.exec(n);if(!r)return null;let i=Ko(r[1]??r[2]??80);if(i===null)return null;let a=r[3]??`/`;return{port:i,path:a.startsWith(`/`)?a:`/${a}`}}var Zo={kind:`page`,...Po,hidden:!0,desc:`A web server in the guest, in a window`,win:Mo,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/></g>`},colors:[`#0ea5e9`,`#0c4a6e`],open:()=>{Jo()}},Qo=1e3,$o=`grid h-7 w-7 flex-none place-items-center rounded-md text-muted transition-colors hover:bg-ink/8 hover:text-fg disabled:pointer-events-none disabled:opacity-40 pointer-coarse:h-10 pointer-coarse:w-10`,es=(0,O.jsx)(`svg`,{width:14,height:14,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,O.jsx)(`path`,{d:`M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5`})}),ts={credentialless:``};function ns({id:e}){let{nav:t}=(0,E.useSyncExternalStore)(ds.subscribe,ds.get),n=Mt(e=>e.shownTheme),r=rn(t=>t.focused===e),[i,a]=(0,E.useState)(!0),o=(0,E.useRef)(null),s=(0,E.useRef)(null),c=(0,E.useRef)(0),l=(0,E.useMemo)(()=>n,[t]),u=()=>s.current?.contentWindow?.postMessage({type:`undocs:embed-theme`,theme:os[n]},new URL(rs).origin);return(0,E.useEffect)(()=>{let e=o.current,t=document.activeElement;if(e){if(r){if(t&&e.contains(t)||performance.now()-c.current<Qo)return;e.focus({preventScroll:!0})}else t&&e.contains(t)&&(e.focus({preventScroll:!0}),e.blur())}},[r]),(0,E.useEffect)(()=>{let t=()=>setTimeout(()=>{s.current&&document.activeElement===s.current&&(c.current=performance.now(),k.focus(e))},0);return addEventListener(`blur`,t),()=>removeEventListener(`blur`,t)},[e]),(0,E.useEffect)(()=>{a(!0)},[t]),(0,E.useEffect)(()=>{n!==l&&u()},[n]),(0,O.jsxs)(`div`,{id:e,ref:o,tabIndex:-1,"aria-label":`unkernel's documentation`,className:`absolute inset-0 flex flex-col outline-none`,children:[(0,O.jsxs)(`div`,{className:`relative flex flex-none items-center gap-1 border-b border-line bg-surface px-1.5 py-1 pointer-coarse:gap-1.5 pointer-coarse:py-1.5`,children:[(0,O.jsx)(`button`,{id:`${e}-home`,type:`button`,className:$o,title:`Home`,"aria-label":`Back to the first page`,onClick:ms,children:es}),(0,O.jsxs)(`span`,{className:`flex h-7 min-w-0 flex-1 items-center gap-2 truncate px-1.5 font-mono text-[12.5px] text-faint pointer-coarse:h-10`,children:[(0,O.jsx)(Vt,{size:12}),(0,O.jsx)(`span`,{className:`truncate`,children:new URL(rs).host})]}),(0,O.jsx)(`a`,{id:`${e}-tab`,href:rs,target:`_blank`,rel:`noopener`,className:$o,title:`Open in a new tab`,"aria-label":`Open the docs in a new tab`,children:(0,O.jsx)(Wt,{})}),i&&(0,O.jsx)(`span`,{"aria-hidden":`true`,className:`absolute inset-x-0 -bottom-px h-px animate-pulse bg-accent`})]}),(0,O.jsx)(`div`,{className:`relative min-h-0 flex-1`,children:(0,O.jsx)(`iframe`,{ref:s,id:`${e}-frame`,src:ss[l],title:`unkernel's documentation`,...ts,className:`absolute inset-0 h-full w-full border-0`,onLoad:()=>{a(!1),n!==l&&u()}},t)})]})}var rs=`https://docs.unkernel.dev/`,is={dark:{m:`d`,bg:`#000000`,fg:`#ededed`,c:`rgb(255 255 255 / 4%)`,mu:`#1a1a1a`,muf:`#a1a1a1`,bd:`#242424`,p:`#52a8ff`,pf:`#000000`,br:`#52a8ff`,r:`0.5rem`},light:{m:`l`,bg:`#ffffff`,fg:`#171717`,c:`rgb(0 0 0 / 4%)`,mu:`#f2f2f2`,muf:`#525252`,bd:`#ebebeb`,p:`#0068d6`,pf:`#ffffff`,br:`#0068d6`,r:`0.5rem`}},as=e=>btoa(JSON.stringify(e)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``),os={dark:as(is.dark),light:as(is.light)},ss={dark:`${rs}#~${os.dark}`,light:`${rs}#~${os.light}`},cs=`docs`,ls=`dock-docs`,us={id:`docs`,title:`Docs`,glyph:Vt},ds=Ye({nav:0});function fs(){let{area:e}=nn.get();if(!e.w||!e.h)return{w:1280,h:820};let t=Math.round(Math.min(1440,e.w-32,Math.max(560,e.w*.8))),n=Math.round(Math.min(e.h-16,Math.max(400,e.h*.94)));return{w:t,h:n,x:Math.max(0,Math.round((e.w-t)/2)),y:Math.max(0,Math.round((e.h-n)/2))}}function ps(){To(),k.get(`docs`)?k.focus(cs):k.open({id:cs,meta:us,dockId:ls,minW:320,minH:220,...fs(),content:(0,E.createElement)(ns,{id:cs})})}var ms=()=>ds.set(e=>({nav:e.nav+1})),hs={kind:`page`,...us,desc:`unkernel's documentation: the SDK, the guest, the page`,win:cs,icon:{svg:`<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 6.5C10.3 5 7.9 4.5 3.5 4.5v14c4.4 0 6.8.5 8.5 2 1.7-1.5 4.1-2 8.5-2v-14c-4.4 0-6.8.5-8.5 2ZM12 6.5v14"/>`},colors:[`#52525b`,`#18181b`],open:ps},gs={kind:`page`,...Ba,desc:`Machine, distro, storage, network, display and sound, serial ports, Bluetooth, session, keyboard`,win:qa(`settings`),icon:{svg:`<path fill-rule="evenodd" d="M9.93 3.65 10.16.95h3.68l.23 2.7a8.6 8.6 0 0 1 2.37.98l2.07-1.74 2.6 2.6-1.74 2.07a8.6 8.6 0 0 1 .98 2.37l2.7.23v3.68l-2.7.23a8.6 8.6 0 0 1-.98 2.37l1.74 2.07-2.6 2.6-2.07-1.74a8.6 8.6 0 0 1-2.37.98l-.23 2.7h-3.68l-.23-2.7a8.6 8.6 0 0 1-2.37-.98l-2.07 1.74-2.6-2.6 1.74-2.07a8.6 8.6 0 0 1-.98-2.37l-2.7-.23v-3.68l2.7-.23a8.6 8.6 0 0 1 .98-2.37L2.89 5.49l2.6-2.6 2.07 1.74a8.6 8.6 0 0 1 2.37-.98ZM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Z"/>`},colors:[`#52525b`,`#18181b`],open:no},_s={kind:`page`,...Va,desc:`The state, the boot, the environment, the kernel log and errors`,win:qa(`system`),icon:{svg:`<path fill-rule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v6.2h3.1l1.9-4.6a1 1 0 0 1 1.86.02l2.97 7.92 1.24-2.72a1 1 0 0 1 .91-.62H19V5H5Zm14 8.2h-2.38l-1.95 4.3a1 1 0 0 1-1.85-.06l-2.88-7.7-1.21 2.94a1 1 0 0 1-.93.62H5V19h14v-5.8Z"/>`},colors:[`#52525b`,`#18181b`],open:()=>to(Ja.get().system)},vs=()=>[`halted`,`error`].includes(D().get().state)?`the system is not running`:null,ys=Pn({id:`system`,title:`System`,desc:`The page's own apps`,inline:!0},[{kind:`page`,...cn,desc:`A new terminal tab with its own shell`,icon:{svg:`<path d="m5.5 7 5 5-5 5M12.5 17.5H19" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`},colors:[`#3f3f46`,`#000000`],open:()=>oo(),unavailable:()=>vs()??(fn.get().terms.length>=9?`9 terminals are open, the most there can be`:null)},Zo,gs,_s,hs]),bs=String.raw`#!/bin/sh
# Clones linenoise into ./linenoise (the whole history), or pulls when it
# is there.
set -e
URL=https://github.com/antirez/linenoise
# Fail instead of asking for a user name if GitHub refuses the clone.
export GIT_TERMINAL_PROMPT=0
if [ -d linenoise/.git ]; then
	echo "linenoise/ is already cloned: pulling new commits"
	git -C linenoise pull --ff-only || echo "(could not pull; the tour uses the clone as it is)"
	exit 0
fi
start=$(date +%s)
git clone "$URL" linenoise || {
	rm -rf linenoise
	echo "clone.sh: could not clone $URL" >&2
	exit 1
}
echo "cloned and checked out in $(($(date +%s) - start)) s"
`,xs=String.raw`#!/bin/sh
# A few views of linenoise's history before tig opens.
set -e
cd linenoise
export GIT_PAGER=cat
section() { printf '\n\033[1m── %s\033[0m\n' "$1"; }
show() { printf '\033[90m$ %s\033[0m\n' "$1"; sh -c "$1"; }

section "The clone: the whole history"
show "git count-objects -vH | grep size-pack"
echo "$(git rev-list --count HEAD) commits on $(git branch --show-current)."

section "Where it started: the oldest commits"
show "git log --reverse --format='%h %ad %<(18,trunc)%an %s' --date=short | head -4"

section "History: the newest commits"
show "git log --graph --oneline --decorate --color=always -10"

section "Commits per year, and who made them"
git log --format=%ad --date=format:%Y | sort | uniq -c | awk '
	{ n[NR] = $1; y[NR] = $2; if ($1 > max) max = $1 }
	END {
		for (i = 1; i <= NR; i++) {
			w = int(n[i] * 40 / max); if (w < 1) w = 1
			bar = ""; for (j = 0; j < w; j++) bar = bar "█"
			printf "  %s \033[32m%s\033[0m %d\n", y[i], bar, n[i]
		}
	}'
show "git shortlog -sn --no-merges HEAD | head -5"

section "The files changed most often"
show "git log --format= --name-only | sort | uniq -c | sort -rn | head -6"

section "git grep: the whole API, in one header"
show "git grep -n '^[a-z].*linenoise[A-Za-z]*(' -- linenoise.h | head -12"

printf '\n%s\n' "tig opens next, on the whole history. Keys:
  Enter         a commit's diff (q goes back)      j k, arrows   move
  t             the commit's file tree; Enter on a file shows it, b blames it
  /  n          search, next match                 q  quit tig
Then try: git log --stat -3, git blame linenoise.h, tig linenoise.c
./run.sh pulls new commits and starts the tour again."
`,Ss={id:`git`,title:`Git`,desc:`linenoise's repository, cloned with git, toured, then browsed in tig`,icon:{svg:`<path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187"/>`},colors:[`#f05032`,`#3b1410`],needs:{net:!0},files:{"clone.sh":{content:bs,mode:493},"tour.sh":{content:xs,mode:493}},packages:{alpine:[`git`,`tig`],debian:[`git`,`tig`]},commands:[`./clone.sh`,`./tour.sh`,`cd linenoise`,`tig`]},Cs={id:`nvim`,title:`Neovim`,desc:`Neovim with a start screen, fuzzy finder, terminal and tree-sitter, from one plugin-free config`,icon:{svg:`<path d="M4 3.5h3.6l8.8 11.7V3.5H20v17h-3.6L7.6 8.8v11.7H4Z"/><path opacity=".55" d="M4 3.5h3.6v17H4Z"/>`},colors:[`#45d483`,`#0b3a5c`],needs:{net:!0},community:!0,files:{"config/nvim/init.lua":String.raw`-- The unkernel Neovim demo's config: no plugins, one file.
local o, api = vim.opt, vim.api
local ns = api.nvim_create_namespace("uk")
vim.g.mapleader = " "

o.termguicolors = true
o.mouse = "a"
o.number = true
o.relativenumber = true
o.cursorline = true
o.signcolumn = "yes"
o.scrolloff = 6
o.wrap = false
o.splitright, o.splitbelow = true, true
o.ignorecase, o.smartcase = true, true
o.tabstop, o.shiftwidth = 4, 0
o.undofile = true
o.showmode = false
o.laststatus = 3
o.pumheight = 12
o.fillchars = { eob = " " }
o.list = true
o.listchars = { tab = "│ ", trail = "·", leadmultispace = "│   " }
o.shortmess:append("sI")
-- fuzzy and winborder are 0.11 (Debian's Neovim is 0.10): pcall'd.
if not pcall(function() o.completeopt = { "menuone", "noselect", "popup", "fuzzy" } end) then
	pcall(function() o.completeopt = { "menuone", "noselect", "popup" } end)
end
pcall(function() o.winborder = "rounded" end)
pcall(function() vim.o.autocomplete = true end) -- completion as you type (0.12)
pcall(function() vim.o.pumborder = "rounded" end)
-- 0.12's message UI: no "Press ENTER", and no command line row until used.
if pcall(function() require("vim._core.ui2").enable({}) end) then o.cmdheight = 0 end

-- The netrw file tree (Space e).
vim.g.netrw_banner, vim.g.netrw_liststyle, vim.g.netrw_winsize = 0, 3, 25

-- Colours: the page's black, greys and accents --------------------------------
local c = {
	bg = "#000000", panel = "#0a0a0a", line = "#242424", fg = "#ededed", muted = "#a1a1a1", faint = "#7d7d7d",
	blue = "#52a8ff", purple = "#c472fb", pink = "#f75f8f", green = "#45d483", amber = "#f5a524",
	teal = "#0ac7b4", red = "#ff6166", yellow = "#ffc96b", sky = "#8ec5ff",
}
local function hl(name, spec) api.nvim_set_hl(0, name, spec) end
local function mix(a, b, t)
	local x = {}
	for i = 0, 2 do
		local p, q = tonumber(a:sub(2 + i * 2, 3 + i * 2), 16), tonumber(b:sub(2 + i * 2, 3 + i * 2), 16)
		x[#x + 1] = math.floor(p + (q - p) * t + 0.5)
	end
	return string.format("#%02x%02x%02x", unpack(x))
end

for name, spec in pairs({
	Normal = { fg = c.fg, bg = c.bg }, NormalFloat = { fg = c.fg, bg = c.panel },
	FloatBorder = { fg = "#333333", bg = c.panel }, FloatTitle = { fg = c.bg, bg = c.blue, bold = true },
	FloatFooter = { fg = c.faint, bg = c.panel }, CursorLine = { bg = "#0e0e0e" },
	CursorLineNr = { fg = c.blue, bold = true }, LineNr = { fg = "#3a3a3a" }, Whitespace = { fg = "#1c1c1c" },
	Visual = { bg = "#11325a" }, Search = { fg = c.bg, bg = c.amber }, CurSearch = { fg = c.bg, bg = c.blue },
	Pmenu = { fg = c.muted, bg = c.panel }, PmenuSel = { fg = c.fg, bg = "#16283d", bold = true },
	PmenuMatch = { fg = c.blue, bold = true }, PmenuBorder = { fg = "#333333", bg = c.panel },
	WinSeparator = { fg = c.line }, StatusLine = { fg = c.muted, bg = c.panel }, Directory = { fg = c.sky },
	Comment = { fg = c.faint, italic = true }, String = { fg = c.green }, Number = { fg = c.amber },
	Constant = { fg = c.amber }, Boolean = { fg = c.amber }, Function = { fg = c.blue },
	Statement = { fg = c.pink }, Keyword = { fg = c.pink }, Type = { fg = c.teal }, PreProc = { fg = c.purple },
	Special = { fg = c.yellow }, Operator = { fg = c.muted }, Delimiter = { fg = c.faint },
	["@variable"] = { fg = c.fg }, ["@property"] = { fg = c.sky }, ["@variable.member"] = { fg = c.sky },
	["@markup.heading"] = { fg = c.blue, bold = true }, ["@markup.raw"] = { fg = c.teal },
	UkFile = { fg = c.fg, bg = c.panel, bold = true }, UkDim = { fg = c.faint, bg = c.panel },
	UkMod = { fg = c.amber, bg = c.panel }, UkKey = { fg = c.blue, bold = true }, UkFaint = { fg = c.faint },
}) do hl(name, spec) end
for i = 0, 7 do hl("UkLogo" .. i, { fg = mix(c.blue, c.purple, i / 7), bold = true }) end

-- The status line: the mode in its colour, the file, the position ------------
local modes = {
	n = { "NORMAL", c.blue }, i = { "INSERT", c.green }, v = { "VISUAL", c.purple }, V = { "V-LINE", c.purple },
	["\22"] = { "V-BLOCK", c.purple }, c = { "COMMAND", c.amber }, R = { "REPLACE", c.red }, t = { "TERMINAL", c.teal },
}
for k, m in pairs(modes) do
	hl("UkMode" .. m[1], { fg = c.bg, bg = m[2], bold = true })
	hl("UkEdge" .. m[1], { fg = m[2], bg = c.panel })
end
function _G.uk_status()
	local m = (modes[api.nvim_get_mode().mode:sub(1, 1)] or modes.n)[1]
	local name = vim.fn.expand("%:~:.")
	local ts = vim.treesitter.highlighter.active[api.nvim_get_current_buf()] and " · tree-sitter" or ""
	return table.concat({
		"%#UkMode", m, "# ", m, " %#UkEdge", m, "#▌ %#UkFile#", name == "" and "[no name]" or (name:gsub("%%", "%%%%")),
		"%#UkMod#", vim.bo.modified and " ●" or "", "%=%#UkDim#", vim.bo.filetype, ts, "  %#UkMode", m, "# %l:%c ",
	})
end
o.statusline = "%!v:lua.uk_status()"

-- Floats: the fuzzy finder and the terminal ----------------------------------
local function float(buf, title, w, h, enter, row)
	w, h = math.min(w, vim.o.columns - 4), math.min(h, vim.o.lines - 4)
	return api.nvim_open_win(buf, enter, {
		relative = "editor", width = w, height = h, style = "minimal", border = "rounded",
		row = row or math.floor((vim.o.lines - h) / 2) - 1, col = math.floor((vim.o.columns - w) / 2),
		title = title and (" " .. title .. " ") or nil, title_pos = title and "left" or nil,
	})
end

--- A list filtered as you type (Neovim's matchfuzzypos): Enter picks, Esc closes.
local function pick(title, items, choose)
	local w, lh = 72, math.max(1, math.min(#items, vim.o.lines - 10, 16))
	local top = math.floor((vim.o.lines - lh - 5) / 2)
	local pbuf, lbuf = api.nvim_create_buf(false, true), api.nvim_create_buf(false, true)
	local pw = float(pbuf, title, w, 1, true, top)
	local lw = float(lbuf, nil, w, lh, false, top + 3)
	api.nvim_buf_set_extmark(pbuf, ns, 0, 0, { virt_text = { { "❯ ", "UkKey" } }, virt_text_pos = "inline", right_gravity = false })
	local shown, sel = items, 1
	local function draw()
		local q = api.nvim_buf_get_lines(pbuf, 0, 1, false)[1]
		local pos
		if q == "" then shown = items else
			local r = vim.fn.matchfuzzypos(items, q)
			shown, pos = r[1], r[2]
		end
		sel = math.max(1, math.min(sel, #shown))
		api.nvim_buf_set_lines(lbuf, 0, -1, false, vim.tbl_map(function(s) return "  " .. s end, shown))
		api.nvim_buf_clear_namespace(lbuf, ns, 0, -1)
		for i, p in ipairs(pos or {}) do
			for _, ch in ipairs(p) do
				local b = vim.fn.byteidx(shown[i], ch)
				pcall(api.nvim_buf_set_extmark, lbuf, ns, i - 1, b + 2, { end_col = b + 3, hl_group = "UkKey" })
			end
		end
		if shown[sel] then
			api.nvim_buf_set_extmark(lbuf, ns, sel - 1, 0, { virt_text = { { "❯", "UkKey" } }, virt_text_pos = "overlay", line_hl_group = "PmenuSel" })
			api.nvim_win_set_cursor(lw, { sel, 0 })
		end
		api.nvim_win_set_config(lw, { footer = (" %d/%d "):format(#shown, #items), footer_pos = "right" })
	end
	local function close()
		vim.cmd.stopinsert()
		pcall(api.nvim_win_close, pw, true)
		pcall(api.nvim_win_close, lw, true)
	end
	local function map(k, f) vim.keymap.set("i", k, f, { buffer = pbuf, nowait = true }) end
	local function move(d) return function() sel = (sel - 1 + d) % math.max(#shown, 1) + 1 draw() end end
	map("<Esc>", close)
	map("<CR>", function()
		local it = shown[sel]
		close()
		if it then vim.schedule(function() choose(it) end) end
	end)
	for _, k in ipairs({ "<Down>", "<C-n>", "<Tab>" }) do map(k, move(1)) end
	for _, k in ipairs({ "<Up>", "<C-p>", "<S-Tab>" }) do map(k, move(-1)) end
	api.nvim_create_autocmd("TextChangedI", { buffer = pbuf, callback = function() sel = 1 draw() end })
	api.nvim_create_autocmd("WinLeave", { buffer = pbuf, once = true, callback = close })
	draw()
	vim.cmd.startinsert()
end

local function edit(f) vim.cmd.edit(vim.fn.fnameescape(f)) end

local function files()
	local out = {}
	for name, kind in vim.fs.dir(".", { depth = 5, skip = function(d) return not d:match("^%.") end }) do
		if kind == "file" and not name:match("^%.") and not name:match("/%.") then out[#out + 1] = name end
	end
	table.sort(out)
	pick("Files", out, edit)
end

local function recent()
	local out = vim.tbl_filter(function(f) return vim.uv.fs_stat(f) ~= nil end, vim.v.oldfiles)
	pick("Recent files", vim.tbl_map(function(f) return vim.fn.fnamemodify(f, ":~:.") end, out), edit)
end

local function buffers()
	local out = {}
	for _, b in ipairs(api.nvim_list_bufs()) do
		local name = api.nvim_buf_get_name(b)
		if vim.bo[b].buflisted and name ~= "" then out[#out + 1] = vim.fn.fnamemodify(name, ":~:.") end
	end
	pick("Buffers", out, edit)
end

local term = {}
local function terminal()
	if term.win and api.nvim_win_is_valid(term.win) then return api.nvim_win_hide(term.win) end
	local new = not (term.buf and api.nvim_buf_is_valid(term.buf))
	if new then term.buf = api.nvim_create_buf(false, true) end
	term.win = float(term.buf, "terminal · Ctrl-\\ hides it", math.floor(vim.o.columns * 0.85), math.floor(vim.o.lines * 0.75), true)
	if new then
		vim.fn.jobstart({ vim.o.shell }, { term = true, on_exit = function()
			vim.schedule(function()
				pcall(api.nvim_win_close, term.win, true)
				pcall(api.nvim_buf_delete, term.buf, { force = true })
			end)
		end })
	end
	vim.cmd.startinsert()
end

-- The Space menu: typed quickly, Space f just runs; after a pause, a panel
-- lists the keys and the next key picks one. The start screen lists them too.
local home
local MENU = {
	{ "f", "Find files", files },
	{ "r", "Recent files", recent },
	{ "b", "Buffers", buffers },
	{ "e", "File tree", function() vim.cmd("Lexplore") end },
	{ "t", "Terminal", terminal },
	{ "w", "Save", function() vim.cmd.write() end },
	{ "s", "Edit this config", function() edit(vim.fn.stdpath("config") .. "/init.lua") end },
	{ "h", "Home", function() home() end },
	{ "q", "Quit", function() vim.cmd("confirm qa") end },
}

vim.keymap.set("n", "<Space>", function()
	local win
	if not vim.wait(400, function() return vim.fn.getchar(1) ~= 0 end, 10) then
		local buf = api.nvim_create_buf(false, true)
		api.nvim_buf_set_lines(buf, 0, -1, false, vim.tbl_map(function(m) return (" %s  %s"):format(m[1], m[2]) end, MENU))
		for i = 1, #MENU do api.nvim_buf_set_extmark(buf, ns, i - 1, 1, { end_col = 2, hl_group = "UkKey" }) end
		win = api.nvim_open_win(buf, false, {
			relative = "editor", anchor = "SE", row = vim.o.lines - 2, col = vim.o.columns - 1, width = 24, height = #MENU,
			style = "minimal", border = "rounded", title = " space ", focusable = false, zindex = 150,
		})
		vim.cmd.redraw()
	end
	local ok, key = pcall(vim.fn.getcharstr)
	if win then pcall(api.nvim_win_close, win, true) end
	for _, m in ipairs(MENU) do
		if ok and m[1] == key then return m[3]() end
	end
end)

-- The start screen -----------------------------------------------------------
local LOGO = {
	"███╗   ██╗██╗   ██╗██╗███╗   ███╗",
	"████╗  ██║██║   ██║██║████╗ ████║",
	"██╔██╗ ██║██║   ██║██║██╔████╔██║",
	"██║╚██╗██║╚██╗ ██╔╝██║██║╚██╔╝██║",
	"██║ ╚████║ ╚████╔╝ ██║██║ ╚═╝ ██║",
	"╚═╝  ╚═══╝  ╚═══╝  ╚═╝╚═╝     ╚═╝",
}

function home()
	local buf = api.nvim_create_buf(false, true)
	api.nvim_win_set_buf(0, buf)
	vim.bo[buf].bufhidden = "wipe"
	for k, v in pairs({ number = false, relativenumber = false, cursorline = false, list = false, signcolumn = "no" }) do
		vim.opt_local[k] = v
	end
	local W, H = api.nvim_win_get_width(0), api.nvim_win_get_height(0)
	local logo = W >= 40 and H >= 24 and LOGO or { "N E O V I M" }
	local v, u = vim.version(), vim.uv.os_uname()
	local body = vim.list_extend(vim.deepcopy(logo), {
		"", ("Neovim %d.%d.%d · %s %s · %s"):format(v.major, v.minor, v.patch, u.sysname, u.release:match("^[%d.]+"), u.machine),
		"running in WebAssembly, in this browser tab", "",
	})
	for _, m in ipairs(MENU) do body[#body + 1] = ("%s   %-18s"):format(m[1], m[2]) end
	local lines = {}
	for _ = 1, math.max(0, math.floor((H - #body) / 2)) do lines[#lines + 1] = "" end
	local top = #lines
	for _, l in ipairs(body) do
		lines[#lines + 1] = string.rep(" ", math.max(0, math.floor((W - vim.fn.strdisplaywidth(l)) / 2))) .. l
	end
	api.nvim_buf_set_lines(buf, 0, -1, false, lines)
	vim.bo[buf].modifiable = false
	for i, l in ipairs(logo) do
		local row = top + i - 1
		local col = #lines[row + 1]:match("^ *")
		local chars = vim.fn.split(l, "\\zs")
		for j, ch in ipairs(chars) do
			if ch ~= " " then
				api.nvim_buf_set_extmark(buf, ns, row, col, { end_col = col + #ch, hl_group = "UkLogo" .. math.floor((j - 1) / #chars * 8) })
			end
			col = col + #ch
		end
	end
	for i = #logo + 1, #logo + 3 do
		api.nvim_buf_set_extmark(buf, ns, top + i - 1, 0, { line_hl_group = "UkFaint" })
	end
	for i, m in ipairs(MENU) do
		local row = top + #logo + 4 + i - 1
		local col = #lines[row + 1]:match("^ *")
		api.nvim_buf_set_extmark(buf, ns, row, col, { end_col = col + 1, hl_group = "UkKey" })
		vim.keymap.set("n", m[1], m[3], { buffer = buf, nowait = true })
	end
end

-- Autocommands and the other keys --------------------------------------------
local au = api.nvim_create_autocmd
au("VimEnter", { once = true, callback = function()
	if vim.fn.argc() == 0 and api.nvim_buf_get_name(0) == "" and not vim.bo.modified then home() end
end })
-- Tree-sitter highlighting wherever Neovim has the grammar.
au("FileType", { callback = function(ev) pcall(vim.treesitter.start, ev.buf) end })
au("TextYankPost", { callback = function() (vim.hl or vim.highlight).on_yank({ timeout = 180 }) end })
au("ModeChanged", { callback = function() vim.cmd.redrawstatus() end })

vim.keymap.set("n", "<C-p>", files)
vim.keymap.set({ "n", "t" }, "<C-\\>", terminal)
vim.keymap.set("n", "<Tab>", "<Cmd>bnext<CR>")
vim.keymap.set("n", "<S-Tab>", "<Cmd>bprevious<CR>")
vim.keymap.set("n", "<Esc>", "<Cmd>nohlsearch<CR>")
`,"README.md":`# Neovim on unkernel

Neovim, the distro's aarch64 build, on Linux compiled to
WebAssembly, in this browser tab. The setup is one file with no plugins:
config/nvim/init.lua (Space s opens it).

Press Space and wait: a panel lists the keys.

- Space f or Ctrl-P: find a file
- Space e: the file tree
- Space t or Ctrl-\\: a terminal
- Tab, Shift-Tab: the next or previous buffer

Open hello.c or the config: the highlighting is tree-sitter's.
:Tutor teaches Vim itself.
`,"hello.c":`#include <stdio.h>
#include <sys/utsname.h>

/* Compiled for aarch64, run by the kernel in this tab. */
int main(void)
{
	struct utsname u;

	if (uname(&u) != 0)
		return 1;
	printf("Hello from %s %s on %s\\n", u.sysname, u.release, u.machine);
	return 0;
}
`},packages:{alpine:[`neovim`],debian:[`neovim`]},terminal:`window`,commands:[`XDG_CONFIG_HOME="$PWD/config" nvim`]},ws=`1.29.3`,Ts=`https://github.com/zed-industries/zed/releases/download/v${ws}/zed-linux-aarch64.tar.gz`,Es=`http://mirror.unkernel.dev/github/zed-industries/zed/releases/download/v${ws}/zed-linux-aarch64.tar.gz`,Ds={id:`zed`,title:`Zed`,desc:`The Zed code editor in a window on the page, drawn on this browser's WebGPU (guest Vulkan); Zed (82 MiB) is fetched on first run`,icon:{svg:`<path d="M2.25 1.5a.75.75 0 0 0-.75.75v16.5H0V2.25A2.25 2.25 0 0 1 2.25 0h20.095c1.002 0 1.504 1.212.795 1.92L10.764 14.298h3.486V12.75h1.5v1.922a1.125 1.125 0 0 1-1.125 1.125H9.264l-2.578 2.578h11.689V9h1.5v9.375a1.5 1.5 0 0 1-1.5 1.5H5.185L2.562 22.5H21.75a.75.75 0 0 0 .75-.75V5.25H24v16.5A2.25 2.25 0 0 1 21.75 24H1.655C.653 24 .151 22.788.86 22.08L13.19 9.75H9.75v1.5h-1.5V9.375A1.125 1.125 0 0 1 9.375 8.25h5.314l2.625-2.625H5.625V15h-1.5V5.625a1.5 1.5 0 0 1 1.5-1.5h13.19L21.438 1.5z"/>`},colors:[`#084ccf`,`#172554`],needs:{net:!0,wayland:!0,vk:!0},packages:{debian:[`libvulkan1`,`libwayland-client0`,`libasound2t64`,`libglib2.0-0t64`,`curl`,`ca-certificates`,`rsync`]},files:{"zed.sh":{content:String.raw`#!/bin/sh
# Zed in a window on the page, on guest Vulkan. Written by the unkernel
# launcher's Zed app.
#   ./zed.sh [zed arguments]    (a folder or files to open)
# The first run installs Zed ${ws} into ~/.local/zed.app, as
# zed.dev/install.sh does; delete that directory to install it again.
set -e
URL=${Ts}
MURL=${Es}
SHA=${`5f1de233ac02d8c9eff68e9ab4207274df3ddbd2cf9fa6f8a80ef5487f03e8ee`}
APP=$HOME/.local/zed.app
B='\033[1m' R='\033[31m' N='\033[0m'
die() { printf "$R%s$N\n" "$*" >&2; exit 1; }

if [ ! -x "$APP/bin/zed" ]; then
	free=$(df -Pk "$HOME" | awk 'NR == 2 { print int($4 / 1024) }')
	[ "$free" -ge 300 ] || die "Zed needs 300 MiB on the disk, $free MiB free."
	printf "$B%s$N\n" "Fetching Zed ${ws} (aarch64: 82 MiB, 190 MiB unpacked) from GitHub"
	S=$HOME/.local/zed.app.part
	rm -rf "$S" && mkdir -p "$S"
	# The page's mirror first (plain HTTP, answered by the page's fetch()), then GitHub.
	curl -fsL -o "$S/zed.tar.gz" "$MURL" 2>/dev/null || curl -fL# -o "$S/zed.tar.gz" "$URL"
	echo "$SHA  $S/zed.tar.gz" | sha256sum -c --quiet || { rm -rf "$S"; die "Zed: wrong SHA-256, deleted"; }
	echo "Unpacking..."
	tar -xzf "$S/zed.tar.gz" -C "$S"
	# As install.sh: the app in ~/.local/zed.app, ~/.local/bin/zed, the desktop file.
	rm -rf "$APP" && mv "$S/zed.app" "$APP" && rm -rf "$S"
	mkdir -p "$HOME/.local/bin" "$HOME/.local/share/applications"
	ln -sf "$APP/bin/zed" "$HOME/.local/bin/zed"
	d=$HOME/.local/share/applications/dev.zed.Zed.desktop
	cp "$APP/share/applications/dev.zed.Zed.desktop" "$d"
	sed -i "s|Icon=zed|Icon=$APP/share/icons/hicolor/512x512/apps/zed.png|g; s|Exec=zed|Exec=$APP/bin/zed|g" "$d"
	printf "$B%s$N\n" "Zed is in $APP (zed in ~/.local/bin)"
fi
# Zed's own Open and Save As pickers: the system's dialogs are the desktop
# portal's, on a session bus this guest has none of. Only into a new settings file.
C=${`$`}{XDG_CONFIG_HOME:-$HOME/.config}/zed/settings.json
if [ ! -e "$C" ]; then
	mkdir -p "$(dirname "$C")"
	printf '%s\n' '{' \
		'  // The guest has no desktop portal (no session bus): use Zed'"'"'s own Open and Save As pickers.' \
		'  "use_system_path_prompts": false' '}' >"$C"
elif ! grep -q '"use_system_path_prompts"' "$C"; then
	echo "Hint: add \"use_system_path_prompts\": false to $C, or Open File shows a ZBus error first (no desktop portal here)."
fi
# In the foreground: this script lasts as long as Zed, and its output is the log.
exec "$APP/bin/zed" --foreground "$@"
`,mode:493}},commands:[`./zed.sh`]},Os={id:`tmux`,title:`tmux`,desc:`A terminal multiplexer with panes for a shell, htop and live system stats`,icon:{svg:`<path fill="#1bb91f" d="M24 2.251V10.5H12.45V0h9.3A2.251 2.251 0 0 1 24 2.251zM12.45 11.4H24v10.5h-.008A2.25 2.25 0 0 1 21.75 24H2.25a2.247 2.247 0 0 1-2.242-2.1H0V2.251A2.251 2.251 0 0 1 2.25 0h9.3v21.6h.9V11.4zm11.242 10.5H.308a1.948 1.948 0 0 0 1.942 1.8h19.5a1.95 1.95 0 0 0 1.942-1.8z"/>`,viewBox:`-1.5 -1.5 27 27`},colors:[`#3f3f46`,`#0c0c0e`],files:{"tmux.conf":`# The unkernel tmux demo's settings (source-file'd into the server).
set -g mouse on
set -g base-index 1
setw -g pane-base-index 1
set -g status-style "bg=#0a0a0a,fg=#a1a1a1"
set -g status-left " #[fg=#52a8ff,bold]unkernel#[default] "
set -g status-left-length 20
set -g status-right " #(uname -m) · up #(cut -d. -f1 /proc/uptime)s · %H:%M "
set -g window-status-current-style "bg=#ededed,fg=#000000"
set -g pane-border-style "fg=#333333"
set -g pane-active-border-style "fg=#52a8ff"
set -g message-style "bg=#ededed,fg=#000000"
`,"layout.sh":{content:`#!/bin/sh
# Builds the demo session: the shell left, htop top right, stats bottom right.
# Panes are addressed by id: the session's first window predates
# tmux.conf's base-index, so its index is 0. A failed layout leaves no
# half-built session behind for the next run to attach to.
set -e
cd "$(dirname "$0")"
trap 'tmux kill-session -t demo 2>/dev/null' EXIT
tmux new-session -d -s demo -n unkernel -c "$PWD"
tmux source-file "$PWD/tmux.conf"
shell=$(tmux display-message -p -t demo:unkernel '#{pane_id}')
top=$(tmux split-window -h -P -F '#{pane_id}' -t "$shell" -c "$PWD" htop)
tmux split-window -v -t "$top" -c "$PWD" "sh ./stats.sh"
tmux select-pane -t "$shell"
tmux send-keys -t "$shell" "cat README" Enter
trap - EXIT
`,mode:493},"stats.sh":{content:`#!/bin/sh
# The bottom right pane: the system's state every 2 s.
while :; do
	printf '\\033[H\\033[J'
	printf '\\033[1m%s\\033[0m on %s\\n\\n' "$(uname -sr)" "$(uname -m)"
	uptime
	echo
	free -m
	echo
	df -h / /data 2>/dev/null
	sleep 2
done
`,mode:493},README:`tmux in unkernel: a terminal multiplexer, the distro's aarch64 build,
running on Linux in this browser tab.

  Ctrl-B %   split left and right        Ctrl-B "   split top and bottom
  Ctrl-B o   next pane (or click one)    Ctrl-B z   zoom the pane
  Ctrl-B c   new window                  Ctrl-B n   next window
  Ctrl-B d   detach (./run.sh attaches again)

tmux's prefix is Ctrl-B here: the page itself uses Ctrl-A (not on a Mac).
q quits htop. The settings are in tmux.conf, the layout in layout.sh.
`},packages:{alpine:[`tmux`,`htop`],debian:[`tmux`,`htop`]},terminal:`window`,commands:[`tmux has-session -t demo 2>/dev/null || ./layout.sh`,`tmux attach -t demo`]},ks={id:`go`,title:`Go`,desc:`The Go toolchain, building and running a small program in the guest`,icon:{svg:`<path d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z"/>`,viewBox:`-1.5 -1.5 27 27`},colors:[`#00add8`,`#00384a`],needs:{net:!0},files:{"go.mod":`module hello

go 1.22
`,"main.go":`package main

import (
	"fmt"
	"runtime"
	"sync"
)

func main() {
	fmt.Printf("Hello from Go %s on %s/%s, %d CPU(s)\\n",
		runtime.Version(), runtime.GOOS, runtime.GOARCH, runtime.NumCPU())

	// A few goroutines, summing squares in parallel.
	const n, workers = 1_000_000, 4
	var wg sync.WaitGroup
	sums := make([]int, workers)
	for w := range workers {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for i := w; i < n; i += workers {
				sums[w] += i * i % 7
			}
		}()
	}
	wg.Wait()
	total := 0
	for _, s := range sums {
		total += s
	}
	fmt.Println("goroutines done, sum:", total)
}
`},packages:{alpine:[`go`],debian:[`golang-go`]},community:!0,commands:[`echo 'The first run compiles parts of the standard library, so it may take a while; later runs reuse ~/.cache/go-build'`,`go version`,`go run .`]},As={id:`rust`,title:`Rust`,desc:`The Rust compiler, building and running a small program in the guest`,icon:{svg:`<path d="M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z"/>`,viewBox:`-1.5 -1.5 27 27`},colors:[`#ce422b`,`#2b0f0a`],needs:{net:!0},files:{"hello.rs":`use std::thread;

fn main() {
    println!(
        "Hello from Rust on {}/{}, {} CPU(s)",
        std::env::consts::OS,
        std::env::consts::ARCH,
        thread::available_parallelism().map_or(1, |n| n.get())
    );

    // A few threads, summing squares in parallel.
    const N: u64 = 1_000_000;
    const WORKERS: u64 = 4;
    let handles: Vec<_> = (0..WORKERS)
        .map(|w| thread::spawn(move || (w..N).step_by(WORKERS as usize).map(|i| i * i % 7).sum::<u64>()))
        .collect();
    let total: u64 = handles.into_iter().map(|h| h.join().unwrap()).sum();
    println!("threads done, sum: {total}");
}
`},packages:{alpine:[`rust`],debian:[`rustc`]},commands:[`rustc --version`,`rustc hello.rs`,`./hello`]},js=`Thonny with MicroPython boards on this browser's serial ports.

Connect the board first: plug it in by USB, then in the page open Settings >
Serial ports, click Connect... and pick it. It is then
/dev/ttyACM0 (or the next free one, up to ttyACM3) in the guest, and Thonny's
interpreter (the bottom right corner of its window) uses it.

  ./thonny.sh              start Thonny (it waits for a connected board)
  ./thonny.sh esp32        ... with MicroPython (ESP32) as the interpreter
  ./thonny.sh pico         ... MicroPython (Raspberry Pi Pico)
  ./thonny.sh generic      ... MicroPython (generic)

ESP32 (and -S2, -S3, -C3, -C6): Tools > Options > Interpreter, Install or
update MicroPython (esptool) flashes MicroPython over the serial port (the
firmware comes from micropython.org). If the board does not answer, hold its
BOOT button while the flashing starts.

Raspberry Pi Pico (RP2040, RP2350): it must run MicroPython already. In
BOOTSEL mode a Pico is a USB drive, not a serial port, which the browser does
not hand to the guest: flash it from your own computer (hold BOOTSEL, plug it
in, copy the UF2 from micropython.org/download onto the RPI-RP2 drive), then
connect it here.

In a terminal:
  picocom -b 115200 -e b /dev/ttyACM0    a serial monitor; Ctrl-B Ctrl-X quits (Ctrl-A,
                                         picocom's own, is the page's prefix)
  esptool --port /dev/ttyACM0 chip_id    which ESP chip is there
  esptool --port /dev/ttyACM0 write_flash 0x1000 firmware.bin
                                         (0x1000 on an ESP32, 0 on the -S3, -C3, -C6)
Use the board from one program at a time: in Thonny, Run > Disconnect lets it
go (Stop/Restart takes it again).
`,Ms=String.raw`#!/bin/bash
# Thonny for a MicroPython board on the page's serial ports (/dev/ttyACM0..3).
# Written by the unkernel launcher's Thonny app.
#   ./thonny.sh [esp32|esp8266|pico|generic]    (the board; asked on the first run)
set -e
cd "$(dirname "$0")"
B='\033[1m' D='\033[90m' N='\033[0m'
ports=$(python3 kwthonny.py ports)
if [ -z "$ports" ]; then
	printf "$B%s$N\n" "No serial device is connected to the guest yet."
	echo "Plug the board in by USB, then in the page: Settings > Serial ports,"
	echo "Connect..., and pick it (a CP210x or CH340 bridge, an ESP32's"
	echo "USB JTAG/serial debug unit, a Pico's Board CDC). A Pico in BOOTSEL mode is a"
	echo "USB drive, not a serial port: it must run MicroPython first (README)."
	printf "$D%s$N\n" "Waiting for it. Enter starts Thonny without a board, Ctrl-C stops."
	until ports=$(python3 kwthonny.py ports); [ -n "$ports" ]; do
		if read -r -t 2 _; then break; fi
	done
fi
for p in $ports; do printf "$B%s$N\n" "A device is on $p"; done
board=${`$`}{1-}
if [ -z "$board" ] && [ ! -e "${`$`}{XDG_CONFIG_HOME:-$HOME/.config}/Thonny/configuration.ini" ]; then
	echo "Which board is it?"
	echo "  1  ESP32 family (ESP32, -S2, -S3, -C3, -C6)"
	echo "  2  Raspberry Pi Pico (RP2040, RP2350)"
	echo "  3  another MicroPython board"
	read -r -p "Board [1]: " b || true
	case $b in 2) board=pico ;; 3) board=generic ;; *) board=esp32 ;; esac
fi
KWTHONNY_PORTS=$ports exec ./xwl.sh python3 kwthonny.py $board
`,Ns=String.raw`#!/usr/bin/python3
# Thonny with the unkernel guest's serial ports. Written by the unkernel
# launcher's Thonny app.
#   python3 kwthonny.py ports      the /dev/ttyACM ports that have a device, one a line
#   python3 kwthonny.py [BOARD]    start Thonny (BOARD: esp32, esp8266, pico, generic)
# Thonny lists the guest's four ttyACM ports itself (pyserial), attached or
# not; this points its interpreter at an attached one. A port without a
# device fails its open with ENODEV, which reaches nothing; an open that
# succeeds opens the device (DTR and RTS up and down, which may reset an
# ESP32), so a port found once (or named in KWTHONNY_PORTS) is not opened
# again.
import configparser
import errno
import glob
import os
import sys

BACKENDS = {"esp32": "ESP32", "esp8266": "ESP8266", "pico": "RPiPico", "generic": "GenericMicroPython"}
# Thonny's interpreters on a serial port.
SERIAL_BACKENDS = {*BACKENDS.values(), "RP2040", "CircuitPython"}


# The ports found with a device, which are not opened again.
known = set(os.environ.get("KWTHONNY_PORTS", "").split())


def attached():
    found = []
    for dev in sorted(glob.glob("/dev/ttyACM[0-9]")):
        if dev in known:
            found.append(dev)
            continue
        try:
            os.close(os.open(dev, os.O_RDWR | os.O_NONBLOCK | os.O_NOCTTY))
        except OSError as e:
            if e.errno != errno.EBUSY:  # EBUSY: in use (TIOCEXCL), so there
                continue
        known.add(dev)
        found.append(dev)
    return found


def configure(board, ports):
    """The interpreter BOARD names, and its port the attached one unless it is on an attached port already."""
    home = os.environ.get("XDG_CONFIG_HOME") or os.path.expanduser("~/.config")
    path = os.path.join(home, "Thonny", "configuration.ini")
    ini = configparser.ConfigParser(interpolation=None)
    ini.read(path, encoding="utf-8")
    if not ini.has_section("run"):
        ini.add_section("run")
    if board:
        ini.set("run", "backend_name", BACKENDS[board])
    backend = ini.get("run", "backend_name", fallback="")
    if backend in SERIAL_BACKENDS:
        if not ini.has_section(backend):
            ini.add_section(backend)
        port = ini.get(backend, "port", fallback="auto")
        # Another port the user picked in Thonny (not a ttyACM, or WebREPL) stays.
        if ports and port not in ports and (port in ("", "auto") or port.startswith("/dev/ttyACM")):
            ini.set(backend, "port", ports[0])
    os.makedirs(os.path.dirname(path), mode=0o700, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        ini.write(f)


if __name__ == "__main__":
    if sys.argv[1:2] == ["ports"]:
        print("\n".join(attached()))
        sys.exit(0)
    board = sys.argv[1] if len(sys.argv) > 1 else ""
    if board and board not in BACKENDS:
        sys.exit("kwthonny.py: BOARD is one of " + ", ".join(BACKENDS))
    configure(board, attached())
    sys.argv[1:] = []
    from thonny import launch

    sys.exit(launch())
`,Ps=[ys,ir,Pn({id:`tools`,title:`Tools`,desc:`Git, editors, tmux, compilers, microcontroller boards and Bluetooth`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15"/></g>`},colors:[`#6366f1`,`#1e1b4b`]},[Ss,Cs,Ds,Os,ks,As,{id:`thonny`,title:`Thonny`,desc:`MicroPython on an ESP32 or a Raspberry Pi Pico over this browser's serial ports: the board's REPL and files, and MicroPython flashed onto ESP32s`,icon:{svg:`<path d="M8 2h1.5v4H8zM11.25 2h1.5v4h-1.5zM14.5 2H16v4h-1.5zM8 18h1.5v4H8zM11.25 18h1.5v4h-1.5zM14.5 18H16v4h-1.5zM2 8h4v1.5H2zM2 11.25h4v1.5H2zM2 14.5h4V16H2zM18 8h4v1.5h-4zM18 11.25h4v1.5h-4zM18 14.5h4V16h-4z"/><path fill-rule="evenodd" d="M8 5h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm1.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z"/>`},colors:[`#0ea5e9`,`#0c4a6e`],needs:{net:!0,wayland:!0,serial:!0},packages:{debian:[...dr,`thonny`,`esptool`,`picocom`]},files:{README:js,"thonny.sh":{content:Ms,mode:493},"kwthonny.py":{content:Ns,mode:493},"xwl.sh":{content:br,mode:493}},downloads:[vr],commands:[yr,`./thonny.sh`]},{id:`gtkterm`,title:`GTKTerm`,desc:`A serial terminal for a board on this browser's serial ports: its output, typing to it, DTR, RTS and break by hand`,icon:{svg:`<path fill-rule="evenodd" d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2.3 4.3a1 1 0 0 0 0 1.4L7.6 10l-1.3 1.3a1 1 0 1 0 1.4 1.4l2-2a1 1 0 0 0 0-1.4l-2-2a1 1 0 0 0-1.4 0ZM12 12a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2h-4Z"/><path d="M8 18.5h2V22H8zM14 18.5h2V22h-2z"/>`},colors:[`#10b981`,`#064e3b`],needs:{net:!0,wayland:!0,serial:!0},packages:{debian:[`gtkterm`]},files:{README:`GTKTerm, a serial terminal on this browser's serial ports.

Connect the board first: plug it in by USB, then in the page open Settings >
Serial ports, click Connect... and pick it (or use the
Connect button of the notice this app brings up). It is then /dev/ttyACM0
(or the next free one, up to ttyACM3) in the guest.

  ./gtkterm.sh             GTKTerm on the connected board at 115200 8N1
  ./gtkterm.sh 9600        ... at another speed
  ./gtkterm.sh 115200 /dev/ttyACM1    ... on a port by name

In its window: Configuration > Port for the speed and framing, Control
signals for DTR and RTS (F7, F8) and Send break (an ESP32's reset lines are
DTR and RTS), View > Hexadecimal for raw bytes, Log to save what arrives.
Use the board from one program at a time.
`,"gtkterm.sh":{content:String.raw`#!/bin/bash
# GTKTerm on the page's serial ports (/dev/ttyACM0..3). Written by the
# unkernel launcher's GTKTerm app.
#   ./gtkterm.sh [SPEED [PORT]]
set -e
cd "$(dirname "$0")"
B='\033[1m' D='\033[90m' N='\033[0m'
speed=${`$`}{1:-115200}
port=${`$`}{2-}
# The first port with a device: an open of one without fails (ENODEV).
find_port() {
	local p
	for p in /dev/ttyACM[0-9]; do
		if (exec 3<>"$p") 2>/dev/null; then port=$p; return 0; fi
	done
	return 1
}
if [ -z "$port" ] && ! find_port; then
	printf "$B%s$N\n" "No serial device is connected to the guest yet."
	echo "Plug the board in by USB, then in the page: Settings > Serial ports,"
	echo "Connect..., and pick it (or the notice's Connect button)."
	printf "$D%s$N\n" "Waiting for it. Enter starts GTKTerm on /dev/ttyACM0 anyway, Ctrl-C stops."
	until find_port; do
		if read -r -t 2 _; then port=/dev/ttyACM0; break; fi
	done
fi
printf "$B%s$N\n" "GTKTerm on $port at $speed"
exec gtkterm --port "$port" --speed "$speed" --bits 8 --parity none --stopbits 1
`,mode:493}},commands:[`cat README`,`./gtkterm.sh`]},{id:`serialmon`,title:`Serial Monitor`,desc:`A board on this browser's serial ports, in the terminal: its output and typing to it with picocom`,icon:{svg:`<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v4M15 3v4M6.5 7h11v3a5.5 5.5 0 0 1-11 0V7ZM12 15.5v2.5M5 21h14"/></g>`},colors:[`#14b8a6`,`#134e4a`],needs:{net:!0,serial:!0},packages:{debian:[`picocom`],alpine:[`picocom`]},community:!0,files:{README:`Serial Monitor: picocom on this browser's serial ports.

Connect the board first: plug it in by USB, then in the page open Settings >
Serial ports, click Connect... and pick it (or use the Connect button of the
notice this app brings up). It is then /dev/ttyACM0 (or the next free one,
up to ttyACM3) in the guest.

  ./serial.sh                      the connected board at 115200 8N1
  ./serial.sh /dev/ttyACM1         ... on a port by name
  ./serial.sh /dev/ttyACM0 9600    ... at another speed

In picocom: Ctrl-B Ctrl-X quits, Ctrl-B Ctrl-U and Ctrl-B Ctrl-D change the
speed, Ctrl-B Ctrl-T toggles DTR and Ctrl-B Ctrl-G RTS (an ESP32's reset
lines), Ctrl-B Ctrl- sends a break, Ctrl-B Ctrl-C toggles local echo.
Use the board from one program at a time.
`,"serial.sh":{content:String.raw`#!/bin/sh
# picocom on the page's serial ports (/dev/ttyACM0..3). Written by the
# unkernel launcher's Serial Monitor app.
#   ./serial.sh [PORT [SPEED]]
cd "$(dirname "$0")"
B=$(printf '\033[1m') D=$(printf '\033[90m') N=$(printf '\033[0m')
port=$1
speed=$2
[ -n "$speed" ] || speed=115200
# The first port with a device: an open of one without fails (ENODEV).
find_port() {
	for p in /dev/ttyACM[0-9]; do
		if (exec 3<>"$p") 2>/dev/null; then port=$p; return 0; fi
	done
	return 1
}
if [ -z "$port" ] && ! find_port; then
	printf '%s%s%s\n' "$B" "No serial device is connected to the guest yet." "$N"
	echo "Plug the board in by USB, then in the page: Settings > Serial ports,"
	echo "Connect..., and pick it (or the notice's Connect button)."
	printf '%s%s%s\n' "$D" "Waiting for it. Ctrl-C stops." "$N"
	until find_port; do sleep 2; done
fi
printf '%s%s%s\n' "$B" "picocom on $port at $speed (Ctrl-B Ctrl-X quits)" "$N"
exec picocom -q -b "$speed" -e b "$port"
`,mode:493}},commands:[`cat README`,`./serial.sh`]},{id:`bluetooth`,title:`Bluetooth`,desc:`Try the guest's Bluetooth on a BLE device: scan, connect, its GATT services, values and notifications, with BlueZ's bluetoothctl and btmon`,icon:{svg:`<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m7 7.5 10 9-5 4.5V3l5 4.5-10 9"/>`},colors:[`#3b82f6`,`#1e3a8a`],needs:{net:!0,bluetooth:!0},packages:{debian:[`bluez`],alpine:[`bluez`,`bluez-btmon`,`dbus`]},files:{README:`Bluetooth: try the guest's Bluetooth adapter on a BLE device.

The guest's adapter (hci0) reaches the devices this browser lets the page
use. Add one first, or when the script asks: Settings > Bluetooth, Add
device..., and pick it in the browser's list (the notice a scan brings up
has the same button). Any BLE device with standard services
does: a heart rate strap, a fitness band, a sensor, or a phone running
nRF Connect as a peripheral.

  ./bt.sh                  scan, pick a device, connect, list its services,
                           read its values, then print its notifications
  ./bt.sh AA:BB:CC:DD:EE:FF    the same on a device by address
  ./bt.sh scan             only scan and list
  ./bt.sh shell            bluetoothctl (scan on, connect ADDR, menu gatt)
  ./bt.sh shell AA:BB:CC:DD:EE:FF    bluetoothctl, connected to a device
  ./bt.sh mon              btmon: the HCI packets, to see what fails

What cannot work here: pairing (the browser's system does it, so "pair"
fails and the device disconnects), advertising and the peripheral role,
classic Bluetooth (audio, serial profiles), and the services the browser
hides from pages (keyboards and mice among them).
`,"bt.sh":{content:String.raw`#!/bin/sh
# A walk through the guest's Bluetooth with BlueZ's bluetoothctl. Written by
# the unkernel launcher's Bluetooth app.
#   ./bt.sh [ADDR | scan | shell [ADDR] | mon]
# BT_SECONDS=N stops the notifications after N seconds (default: Ctrl-C).
cd "$(dirname "$0")"
B=$(printf '\033[1m') D=$(printf '\033[90m') N=$(printf '\033[0m')
ESC=$(printf '\033') CR=$(printf '\r') TAB=$(printf '\t')
SUDO=
[ "$(id -u)" = 0 ] || SUDO=sudo
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
trap 'exit 130' INT TERM

say() { printf '%s%s%s\n' "$B" "$*" "$N"; }
note() { printf '%s%s%s\n' "$D" "$*" "$N"; }
# bluetoothctl's output as plain lines: no colours, no prompts redrawn.
PLAIN="s/$ESC\[[0-9;]*[a-zA-Z]//g; s/$CR\$//; s/.*$CR//"
clean() { sed "$PLAIN"; }
# GNU sed writes each line at once with -u; busybox's has no such option.
U=
sed -u '' </dev/null >/dev/null 2>&1 && U=-u

start_daemons() {
	pidof bluetoothd >/dev/null 2>&1 && return 0
	note "Starting dbus and bluetoothd"
	if [ -f /etc/alpine-release ] || ! command -v service >/dev/null 2>&1; then
		$SUDO mkdir -p /run/dbus
		pidof dbus-daemon >/dev/null 2>&1 || $SUDO dbus-daemon --system
		d=/usr/lib/bluetooth/bluetoothd
		[ -x $d ] || d=/usr/libexec/bluetooth/bluetoothd
		$SUDO sh -c "$d >/dev/null 2>&1 &"
	else
		pidof dbus-daemon >/dev/null 2>&1 || $SUDO service dbus start >/dev/null
		$SUDO service bluetooth start >/dev/null
	fi
}

have_adapter() { bluetoothctl show 2>/dev/null | grep -q 'Powered:'; }

wait_adapter() {
	i=0
	while ! have_adapter; do
		i=$((i + 1))
		if [ $i = 10 ]; then
			say "The guest has no Bluetooth adapter (no hci0)."
			echo "In the page: Settings > Bluetooth, and choose Browser Bluetooth as the"
			echo "adapter. It needs a browser with Web Bluetooth (Chrome or Edge)."
			note "Waiting for it. Ctrl-C stops."
		fi
		sleep 0.5
	done
	bluetoothctl power on >/dev/null 2>&1
	bluetoothctl show | clean | sed -n 's/^Controller \([0-9A-F:]*\).*/Adapter hci0, address \1/p'
}

# The devices heard in a scan and the connected ones (which do not advertise), as "ADDR NAME"
# lines in $tmp/devices; not those BlueZ only remembers.
scan() {
	note "Scanning for 6 seconds"
	{
		bluetoothctl --timeout 6 scan on 2>&1
		bluetoothctl devices Connected 2>/dev/null
	} | clean | sed -n 's/^.*Device \([0-9A-F:]\{17\}\).*/\1/p' | sort -u >"$tmp/heard"
	bluetoothctl devices 2>/dev/null | clean | sed -n 's/^Device \([0-9A-F:]\{17\}\) \{0,1\}/\1 /p' | grep -F -f "$tmp/heard" >"$tmp/devices"
	[ -s "$tmp/devices" ]
}

list_devices() {
	i=0
	while read -r a name; do
		i=$((i + 1))
		printf '  %s%d%s  %s  %s\n' "$B" $i "$N" "$a" "$name"
	done <"$tmp/devices"
}

scan_until_found() {
	until scan; do
		say "No device found."
		echo "The browser shows the guest only the devices you add. Use the notice's"
		echo "Add Bluetooth device button, or Settings > Bluetooth, Add device..., and"
		echo "pick the device in the browser's list."
		[ -t 0 ] || exit 1
		printf '%s' "Enter scans again, Ctrl-C stops: "
		read -r _ || exit 1
	done
}

pick() {
	n=$(wc -l <"$tmp/devices")
	list_devices
	if [ "$n" = 1 ] || ! [ -t 0 ]; then
		addr=$(sed -n '1s/ .*//p' "$tmp/devices")
		return
	fi
	while :; do
		printf '%s' "Device to connect to (1-$n): "
		read -r k || exit 1
		case $k in '' | *[!0-9]*) continue ;; esac
		addr=$(sed -n "$k"'s/ .*//p' "$tmp/devices")
		[ -n "$addr" ] && return
	done
}

connect() {
	say "Connecting to $addr"
	bluetoothctl connect "$addr" 2>&1 | clean | grep -E 'Failed|Error|not available|successful' | sed 's/^/  /'
	if ! bluetoothctl info "$addr" 2>/dev/null | grep -q 'Connected: yes'; then
		say "The connection failed."
		echo "Is the device on, near, and not connected to something else?"
		note "./bt.sh mon in another terminal shows the HCI packets of a new attempt."
		exit 1
	fi
	# The services come a moment after the link.
	i=0
	while [ $i -lt 20 ]; do
		bluetoothctl gatt.list-attributes "$addr" 2>/dev/null | clean >"$tmp/attrs"
		grep -q '/char' "$tmp/attrs" && break
		i=$((i + 1))
		sleep 0.5
	done
	bluetoothctl info "$addr" | clean | grep -E '^.(Name|Battery Percentage|RSSI):' | sed "s/^$TAB/  /"
}

# $tmp/chars: "PATH UUID FLAGS NAME" for each characteristic (FLAGS joined by commas, - for none).
# $tmp/attrs holds list-attributes' records: a kind line, then the path, the UUID and the name.
load_chars() {
	awk -v tab="$TAB" '
		/^(Primary Service|Secondary Service|Characteristic|Descriptor)/ { kind = $1; f = 0; next }
		{ sub("^" tab, ""); f++; if (f == 1) path = $0; else if (f == 2) uuid = $0; else if (f == 3 && kind == "Characteristic") print path " " uuid " " $0 }
	' "$tmp/attrs" >"$tmp/charlist"
	# The flags: attribute-info of every characteristic in one session, keyed by service path and UUID.
	(
		while read -r p _; do echo "gatt.attribute-info $p"; done <"$tmp/charlist"
		sleep 1.5
	) | bluetoothctl 2>&1 | clean | awk -v tab="$TAB" '
		function out() { if (uuid != "") print svc "/" uuid " " (flags == "" ? "-" : flags) }
		/^Characteristic - / { out(); uuid = ""; svc = ""; flags = ""; next }
		{ sub("^" tab, "") }
		/^UUID: / { if (match($0, /\([0-9a-f-]+\)$/)) uuid = substr($0, RSTART + 1, RLENGTH - 2); next }
		/^Service: / { svc = $2; next }
		/^Flags: / { flags = flags (flags == "" ? "" : ",") $2; next }
		END { out() }
	' >"$tmp/flags"
	awk '
		NR == FNR { fl[$1] = $2; next }
		{ p = $1; u = $2; svc = p; sub("/char[0-9a-f]*$", "", svc); k = svc "/" u; $1 = ""; $2 = ""; sub("^  ", ""); print p " " u " " (k in fl ? fl[k] : "-") " " $0 }
	' "$tmp/flags" "$tmp/charlist" >"$tmp/chars"
}

show_tree() {
	say "Services and characteristics"
	awk -v tab="$TAB" -v b="$B" -v d="$D" -v n="$N" '
		function short(u) { return u ~ /^0000....-0000-1000-8000-00805f9b34fb$/ ? "0x" substr(u, 5, 4) : u }
		NR == FNR { p = $1; fl[p] = $3; next }
		/^(Primary Service|Secondary Service|Characteristic|Descriptor)/ { kind = $1; f = 0; next }
		{
			sub("^" tab, ""); f++
			if (f == 1) path = $0
			else if (f == 2) uuid = $0
			else if (f == 3) {
				if (kind == "Characteristic") printf "    %s %s%s  [%s]%s\n", $0, d, short(uuid), (path in fl ? fl[path] : "?"), n
				else if (kind == "Descriptor") printf "      %s%s %s%s\n", d, $0, short(uuid), n
				else printf "  %s%s%s %s%s%s\n", b, $0, n, d, short(uuid), n
			}
		}
	' "$tmp/chars" "$tmp/attrs"
}

# Read every readable characteristic (the first 16) in one session.
read_values() {
	awk '$3 ~ /(^|,)read(,|$)/' "$tmp/chars" | head -n 16 >"$tmp/readable"
	[ -s "$tmp/readable" ] || { note "No readable characteristic."; return; }
	say "Values"
	(
		while read -r p _; do
			echo "gatt.select-attribute $p"
			sleep 0.3
			echo "gatt.read"
			sleep 1.2
		done <"$tmp/readable"
		sleep 0.5
	) | bluetoothctl 2>&1 | clean >"$tmp/reads"
	# A read prints the value twice (the property change and the answer): keep one copy.
	awk -v d="$D" -v n="$N" '
		function flush(   i, h, same) {
			if (cur == "") return
			h = cnt
			if (cnt > 0 && cnt % 2 == 0) { same = 1; for (i = 1; i <= cnt / 2; i++) if (v[i] != v[i + cnt / 2]) same = 0; if (same) h = cnt / 2 }
			printf "  %s\n", name[cur]
			if (err != "") printf "    %s%s%s\n", d, err, n
			else if (cnt == 0) printf "    %s(no answer)%s\n", d, n
			for (i = 1; i <= h; i++) printf "  %s\n", v[i]
		}
		NR == FNR { p = $1; $1 = ""; $2 = ""; $3 = ""; sub("^   ", ""); name[p] = $0; next }
		/^Attempting to read / { flush(); cur = $4; cnt = 0; err = ""; next }
		/^Failed to read: / { err = $0; next }
		/^  [0-9a-f][0-9a-f]( |$)/ { if (cur != "") v[++cnt] = $0 }
		END { flush() }
	' "$tmp/readable" "$tmp/reads"
}

# The notifications of one characteristic: the heart rate if there is one, else the first that
# notifies or indicates other than Service Changed.
notifications() {
	line=$(awk '$3 ~ /notify|indicate/ && $2 ~ /^00002a37-/' "$tmp/chars" | head -n 1)
	[ -n "$line" ] || line=$(awk '$3 ~ /notify|indicate/ && $2 !~ /^00002a05-/' "$tmp/chars" | head -n 1)
	[ -n "$line" ] || { note "No characteristic notifies."; return; }
	p=$(echo "$line" | cut -d' ' -f1)
	say "Notifications of $(echo "$line" | cut -d' ' -f4-)"
	if [ -n "$BT_SECONDS" ]; then note "For $BT_SECONDS seconds."; else note "Ctrl-C stops."; fi
	(
		echo "gatt.select-attribute $p"
		sleep 0.3
		echo "gatt.notify on"
		if [ -n "$BT_SECONDS" ]; then sleep "$BT_SECONDS"; else while :; do sleep 3600; done; fi
	) | bluetoothctl 2>&1 | sed $U -n "$PLAIN; /^Failed/p; /^  [0-9a-f][0-9a-f] /p; /^  [0-9a-f][0-9a-f]\$/p"
}

case "$1" in
-h | --help | help) cat README; exit 0 ;;
esac
start_daemons
case "$1" in
shell)
	wait_adapter
	if [ -n "$2" ]; then
		# A scan first: BlueZ connects only to a device it has heard.
		addr=$2
		note "Scanning for 6 seconds"
		bluetoothctl --timeout 6 scan on >/dev/null 2>&1
		say "Connecting to $addr"
		bluetoothctl connect "$addr" 2>&1 | clean | grep -E 'Failed|Error|not available|successful' | sed 's/^/  /'
		note "menu gatt, list-attributes, select-attribute UUID, read, write \"0x01 0x02\", notify on; back, disconnect; quit leaves"
	else
		note "scan on, devices, connect ADDR, menu gatt, list-attributes, select-attribute UUID, read, notify on; quit leaves"
	fi
	exec bluetoothctl
	;;
mon)
	command -v btmon >/dev/null 2>&1 || { echo "btmon is not installed"; exit 1; }
	exec $SUDO btmon
	;;
scan)
	wait_adapter
	scan_until_found
	list_devices
	exit 0
	;;
esac
wait_adapter
if [ -n "$1" ]; then
	addr=$1
	note "Scanning for 6 seconds"
	bluetoothctl --timeout 6 scan on >/dev/null 2>&1
else
	scan_until_found
	pick
fi
connect
if ! grep -q '/char' "$tmp/attrs"; then
	say "Connected, but the device shows no services."
	echo "The browser gives the page only the services named when the device is"
	echo "added: for a vendor's own, put their UUIDs in Settings > Bluetooth (custom"
	echo "service UUIDs), then forget the device and add it again."
	exit 1
fi
load_chars
show_tree
read_values
notifications
echo
note "Still connected. ./bt.sh shell is bluetoothctl (disconnect $addr ends the link)."
`,mode:493}},commands:[`cat README`,`./bt.sh`]}]),pa,Pa,Vi,sr,wr,si,fa,vi],Fs=Ps.flatMap(e=>e.apps);en.apps.add(Ps),new Map(Fs.map(e=>[e.id,e])),new Map(Fs.flatMap(e=>Nn(e)?[]:[e.id,...e.waylandIds??[]].map(t=>[t.toLowerCase(),e])));var Is=1023,Ls=1e3,Rs=new Set(`root.daemon.bin.sys.sync.games.man.lp.mail.news.uucp.proxy.www-data.backup.list.irc.nobody.messagebus.sudo.admin.staff.users.adm.tty.disk.kmem.dialout.audio.video.plugdev.netdev.input.render.shadow.utmp.operator.src._apt`.split(`.`));function zs(e){let t=e.toLowerCase().replace(/[^a-z0-9_-]+/g,``).slice(0,32);return t?(/^[a-z_]/.test(t)||(t=(`u`+t).slice(0,32)),(Rs.has(t)||t.startsWith(`systemd`))&&(t=(t+`1`).slice(0,32)),t):``}var Bs=`set -e
new=$1 full=$2
old=$(getent passwd 1000 | cut -d: -f1)
[ -n "$old" ]
if [ "$old" != "$new" ]; then
	! getent passwd "$new" >/dev/null || { echo "$new is taken" >&2; exit 3; }
	sed -i -e "s|^$old:|$new:|" -e "s|:/home/$old:|:/home/$new:|" /etc/passwd
	for f in /etc/shadow /etc/group /etc/gshadow; do
		[ -f "$f" ] && sed -i -E -e "s/^$old:/$new:/" -e "s/([:,])$old(,|\\$)/\\1$new\\2/g" "$f"
	done
	for f in /etc/sudoers.d/*; do [ -f "$f" ] && sed -i "s/^$old\\([[:space:]]\\)/$new\\1/" "$f"; done
	[ ! -d "/home/$old" ] || [ -e "/home/$new" ] || mv "/home/$old" "/home/$new"
fi
[ -z "$full" ] || usermod -c "$full" "$new" 2>/dev/null || :`;async function Vs(e,t,n){let r=await e.exec(`sh`,[`-c`,Bs,`sh`,t,n],{user:0});if(r.exitCode)throw Error(String(r.stderr).trim()||`exit ${r.exitCode}`)}var Hs={id:`veil-settings`,name:`Settings`,generic:`Settings`,comment:`Appearance, your account, apps and more`,exec:``,icon:``,terminal:!1,categories:[`Settings`,`System`],wmClass:``,keywords:`preferences;options;theme;wallpaper;password;time;storage;about`},Us=[[`Internet`,[`Network`,`WebBrowser`,`Email`,`Chat`]],[`Development`,[`Development`,`IDE`,`Programming`]],[`Graphics`,[`Graphics`,`Photography`,`Viewer`]],[`Multimedia`,[`AudioVideo`,`Audio`,`Video`,`Player`]],[`Office`,[`Office`,`TextEditor`,`WordProcessor`,`Spreadsheet`]],[`Games`,[`Game`]],[`System`,[`System`,`Settings`,`TerminalEmulator`,`Monitor`,`FileManager`]],[`Utilities`,[`Utility`,`Accessories`,`Archiving`,`Calculator`]]];function Ws(e){for(let[t,n]of Us)if(e.categories.some(e=>n.includes(e)))return t;return`Utilities`}var Gs=`for f in /usr/share/applications/*.desktop /usr/local/share/applications/*.desktop "$HOME"/.local/share/applications/*.desktop; do [ -r "$f" ] && printf '\\n@@FILE %s\\n' "$f" && cat "$f"; done`,Ks={chromium:`Chromium`,thunar:`Files`,foot:`Terminal`,galculator:`Calculator`,"org.xfce.mousepad":`Text Editor`,"org.xfce.ristretto":`Image Viewer`,mpv:`Media Player`,xarchiver:`Archives`,"xfce4-taskmanager":`Task Manager`};function qs(e){let t=new Map;for(let n of e.split(`
@@FILE `).slice(1)){let e=n.indexOf(`
`),r=n.slice(0,e),i=r.slice(r.lastIndexOf(`/`)+1).replace(/\.desktop$/,``),a={},o=!1;for(let t of n.slice(e+1).split(`
`)){if(t.startsWith(`[`)){o=t.trim()===`[Desktop Entry]`;continue}if(!o)continue;let e=t.indexOf(`=`);e>0&&(a[t.slice(0,e).trim()]=t.slice(e+1).trim())}a.Type===`Application`&&a.NoDisplay!==`true`&&a.Hidden!==`true`&&a.Exec&&a.Name&&(!a.OnlyShowIn||/(^|;)(Veil|X-Veil)(;|$)/.test(a.OnlyShowIn))&&t.set(i,{id:i,name:Ks[i]??a[`Name[en_US]`]??a[`Name[en]`]??a.Name,generic:a[`GenericName[en]`]??a.GenericName??``,comment:a[`Comment[en]`]??a.Comment??``,exec:a.Exec.replace(/%[fFuUdDnNickvm]/g,``).replace(/%%/g,`%`).trim(),icon:a.Icon??``,terminal:a.Terminal===`true`,categories:(a.Categories??``).split(`;`).filter(Boolean),wmClass:a.StartupWMClass??``,keywords:(a.Keywords??``).replace(/;/g,` `)})}return[...t.values()].sort((e,t)=>e.name.localeCompare(t.name))}async function Js(e){let t=await e.exec(`sh`,[`-c`,Gs],{user:Ls});return qs(String(t.stdout))}var Ys=`t=$(ls -d /usr/share/icons/*/ 2>/dev/null | sed 's:/$::')
for n in "$@"; do
	p=
	case $n in
	/*) [ -f "$n" ] && p=$n ;;
	*) for d in /usr/share/icons/hicolor/scalable/apps /usr/share/icons/hicolor/256x256/apps /usr/share/icons/hicolor/128x128/apps /usr/share/icons/hicolor/96x96/apps /usr/share/icons/hicolor/64x64/apps /usr/share/icons/hicolor/48x48/apps $(for x in $t; do echo $x/scalable/apps $x/256x256/apps $x/48x48/apps; done) /usr/share/pixmaps; do
		for e in svg png; do [ -f "$d/$n.$e" ] && { p=$d/$n.$e; break 2; }; done
	done ;;
	esac
	[ -n "$p" ] && printf '@@ICON %s %s\\n' "$n" "\${p##*.}" && base64 -w0 "$p" && echo
done`;async function Xs(e,t,n){let r=new Map(t.map(e=>[e,null]));if(!t.length)return r;let i=await e.exec(`sh`,[`-c`,Ys,`sh`,...t],{user:Ls}),a=String(i.stdout).split(`
`);return await Promise.all(a.map(async(e,t)=>{if(!e.startsWith(`@@ICON `))return;let[,i,o]=e.split(` `),s=a[t+1];if(i&&s)try{let e=Uint8Array.from(atob(s),e=>e.charCodeAt(0)),t=new Blob([e],{type:o===`svg`?`image/svg+xml`:`image/png`}),a=new Image;a.src=URL.createObjectURL(t),await a.decode(),URL.revokeObjectURL(a.src),r.set(i,await createImageBitmap(a,{resizeWidth:n,resizeHeight:n,resizeQuality:`high`}))}catch{}})),r}var Zs=e=>`'${e.replace(/'/g,`'\\''`)}'`;async function Qs(e,t,n=!1){let r=n?`foot -e sh -c ${Zs(t)}`:t;/^foot(\s|$)/.exec(r)&&(r=`footclient --app-id=foot${r.slice(4)} || ${r}`),await e.exec(`sh`,[`-lc`,`${$s}setsid -f sh -c ${Zs(r)} >/dev/null 2>&1 </dev/null`],{user:Ls})}var $s='r=${XDG_RUNTIME_DIR:-/run/user/$(id -u)}; [ -S "$r/bus" ] && export DBUS_SESSION_BUS_ADDRESS="unix:path=$r/bus"; ';async function ec(e){let t=`r=\${XDG_RUNTIME_DIR:-/run/user/$(id -u)}
[ -S "$r/bus" ] || dbus-daemon --session --fork --address="unix:path=$r/bus" >/dev/null 2>&1
${$s}
pgrep -u "$(id -u)" -f '^foot --server' >/dev/null || setsid -f foot --server >/dev/null 2>&1 </dev/null
[ -n "$DBUS_SESSION_BUS_ADDRESS" ] && command -v thunar >/dev/null && ! pgrep -u "$(id -u)" -x thunar >/dev/null &&
	setsid -f thunar --daemon >/dev/null 2>&1 </dev/null
exit 0`;await e.exec(`sh`,[`-lc`,t],{user:Ls})}function tc(e,t){if(!t)return;let n=t.toLowerCase();return e.find(e=>e.id.toLowerCase()===n)??e.find(e=>e.wmClass.toLowerCase()===n)??e.find(e=>e.id.toLowerCase().endsWith(`.`+n)||n.endsWith(`.`+e.id.toLowerCase()))??e.find(e=>e.exec.split(/\s+/)[0].split(`/`).pop().toLowerCase()===n)}function nc(e,t){let n=t.trim().toLowerCase();if(!n)return e;let r=e=>{let t=e.name.toLowerCase();return t.startsWith(n)?0:t.split(/\s+/).some(e=>e.startsWith(n))?1:t.includes(n)?2:`${e.generic} ${e.keywords} ${e.id}`.toLowerCase().includes(n)?3:e.comment.toLowerCase().includes(n)?4:9};return e.map(e=>[e,r(e)]).filter(([,e])=>e<9).sort((e,t)=>e[1]-t[1]).map(([e])=>e)}var A={bg:`#0a0a0a`,surface:`#141414`,surface2:`#1b1b1b`,raised:`#232323`,line:`rgba(255,255,255,0.08)`,line2:`rgba(255,255,255,0.14)`,text:`#ededed`,muted:`#9b9b9b`,faint:`#5e5e5e`,hover:`rgba(255,255,255,0.055)`,press:`rgba(255,255,255,0.09)`,danger:`#e5484d`,accent:`#ededed`,dark:!0},rc=(e,t=1)=>{let n=parseInt(e.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255,t]},j=(e,t=450)=>`${t} ${e}px "Geist Variable", ui-sans-serif, system-ui, sans-serif`,ic=new Path2D(`M16 3.5C21.25 3.5 25 7.9 25 13.4V22.5C25 24.6 25.4 26.4 26.2 28.2C24.4 29.3 22 28.6 20.8 26.6C19.6 28.4 18 29.2 16 29.2C14 29.2 12.4 28.4 11.2 26.6C10 28.6 7.6 29.3 5.8 28.2C6.6 26.4 7 24.6 7 22.5V13.4C7 7.9 10.75 3.5 16 3.5ZM10.8 14.4A1.7 2.3 0 1 0 14.2 14.4A1.7 2.3 0 1 0 10.8 14.4ZM17.8 14.4A1.7 2.3 0 1 0 21.2 14.4A1.7 2.3 0 1 0 17.8 14.4Z`);function ac(e,t,n,r,i){e.save(),e.translate(n,r),e.scale(i/24,i/24),e.lineWidth=1.75,e.lineCap=`round`,e.lineJoin=`round`;let a=new Path2D;switch(t){case`ghost`:e.scale(24/32,24/32),e.fill(ic,`evenodd`),e.restore();return;case`search`:a.arc(10.5,10.5,6,0,Math.PI*2),a.moveTo(15,15),a.lineTo(20,20);break;case`power`:a.arc(12,13,7,-Math.PI/2+.75,Math.PI*1.5-.75),a.moveTo(12,3.5),a.lineTo(12,11);break;case`restart`:a.arc(12,12,7.5,-Math.PI/2,Math.PI*1.25),a.moveTo(12,1.5),a.lineTo(14.5,4.5),a.lineTo(11.5,6.5);break;case`network`:a.moveTo(3,9.5),a.quadraticCurveTo(12,1.5,21,9.5),a.moveTo(6,13),a.quadraticCurveTo(12,7.5,18,13),a.moveTo(9,16.5),a.quadraticCurveTo(12,14,15,16.5),a.moveTo(12,19.8),a.lineTo(12,20);break;case`offline`:a.moveTo(3,9.5),a.quadraticCurveTo(12,1.5,21,9.5),a.moveTo(4,4),a.lineTo(20,20),a.moveTo(12,19.8),a.lineTo(12,20);break;case`volume`:a.moveTo(4,9.5),a.lineTo(7.5,9.5),a.lineTo(12,5.5),a.lineTo(12,18.5),a.lineTo(7.5,14.5),a.lineTo(4,14.5),a.closePath(),a.moveTo(15.5,9),a.quadraticCurveTo(17.5,12,15.5,15),a.moveTo(18,6.5),a.quadraticCurveTo(22,12,18,17.5);break;case`close`:a.moveTo(7,7),a.lineTo(17,17),a.moveTo(17,7),a.lineTo(7,17);break;case`max`:a.roundRect(6.5,6.5,11,11,1.5);break;case`restore`:a.roundRect(5.5,8.5,10,10,1.5),a.moveTo(8.5,5.5),a.lineTo(17,5.5),a.quadraticCurveTo(18.5,5.5,18.5,7),a.lineTo(18.5,15.5);break;case`min`:a.moveTo(6.5,12),a.lineTo(17.5,12);break;case`terminal`:a.roundRect(3,4.5,18,15,2.5),a.moveTo(7,9.5),a.lineTo(10,12),a.lineTo(7,14.5),a.moveTo(12.5,15),a.lineTo(16.5,15);break;case`folder`:a.moveTo(3,7),a.quadraticCurveTo(3,5,5,5),a.lineTo(9.5,5),a.lineTo(11.5,7.5),a.lineTo(19,7.5),a.quadraticCurveTo(21,7.5,21,9.5),a.lineTo(21,17),a.quadraticCurveTo(21,19,19,19),a.lineTo(5,19),a.quadraticCurveTo(3,19,3,17),a.closePath();break;case`globe`:a.arc(12,12,8.5,0,Math.PI*2),a.ellipse(12,12,3.8,8.5,0,0,Math.PI*2),a.moveTo(3.5,12),a.lineTo(20.5,12);break;case`shards`:for(let[e,t]of[[5,8],[12,8],[19,8],[5,16],[12,16],[19,16]])a.moveTo(e+2.1,t),a.arc(e,t,2.1,0,Math.PI*2);e.fill(a),e.restore();return;case`apps`:for(let[e,t]of[[5,5],[13.5,5],[5,13.5],[13.5,13.5]])a.roundRect(e,t,5.5,5.5,1.5);break;case`chevron`:a.moveTo(9.5,6.5),a.lineTo(15,12),a.lineTo(9.5,17.5);break;case`desktop`:a.roundRect(3,4.5,18,12,2),a.moveTo(9,20),a.lineTo(15,20),a.moveTo(12,16.5),a.lineTo(12,20);break;case`settings`:a.arc(12,12,3,0,Math.PI*2);for(let e=0;e<8;e++){let t=e*Math.PI/4;a.moveTo(12+Math.cos(t)*6,12+Math.sin(t)*6),a.lineTo(12+Math.cos(t)*8.5,12+Math.sin(t)*8.5)}a.moveTo(18,12),a.arc(12,12,6,0,Math.PI*2);break;case`edit`:a.moveTo(5,19),a.lineTo(5.5,15.5),a.lineTo(15.5,5.5),a.lineTo(18.5,8.5),a.lineTo(8.5,18.5),a.closePath()}e.stroke(a),e.restore()}function oc(e,t,n){if(e.measureText(t).width<=n)return t;let r=0,i=t.length;for(;r<i;){let a=r+i+1>>1;e.measureText(t.slice(0,a)+`…`).width<=n?r=a:i=a-1}return t.slice(0,r).trimEnd()+`…`}var sc=class{canvas;g;tex;w=0;h=0;dpr=1;dirty=!0;r;constructor(e){this.r=e,this.canvas=new OffscreenCanvas(1,1),this.g=this.canvas.getContext(`2d`),this.tex=e.createTexture()}size(e,t,n){(e!==this.w||t!==this.h||n!==this.dpr)&&(this.w=e,this.h=t,this.dpr=n,this.canvas.width=Math.max(1,Math.round(e*n)),this.canvas.height=Math.max(1,Math.round(t*n)),this.dirty=!0)}update(e){if(!this.dirty)return;this.dirty=!1;let t=this.g;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.canvas.width,this.canvas.height),t.setTransform(this.dpr,0,0,this.dpr,0,0),t.textBaseline=`middle`,e(t),this.r.upload(this.tex,this.canvas,!0)}destroy(){this.r.destroy(this.tex)}};function cc(e,t,n,r=`glow`){let i=new OffscreenCanvas(Math.round(e*n),Math.round(t*n)),a=i.getContext(`2d`);a.scale(n,n),a.fillStyle=A.bg,a.fillRect(0,0,e,t);let o=(n,r,i,o)=>{let s=a.createRadialGradient(n,r,0,n,r,i),c=A.dark?`255, 255, 255`:`0, 0, 0`;s.addColorStop(0,`rgba(${c}, ${A.dark?o:o*.5})`),s.addColorStop(1,`rgba(${c}, 0)`),a.fillStyle=s,a.fillRect(0,0,e,t)},s=n=>{let r=Math.min(e,t)*.42;a.save(),a.translate(e-r*.92,t-r*1.02),a.scale(r/32,r/32),a.fillStyle=A.dark?`rgba(255, 255, 255, ${n})`:`rgba(0, 0, 0, ${n*.8})`,a.fill(ic,`evenodd`),a.restore()};if(r===`glow`)o(e*.12,t*.05,Math.max(e,t)*.75,.085),o(e*.95,t*1.05,Math.max(e,t)*.55,.05),s(.035);else if(r===`dusk`){let n=a.createLinearGradient(0,0,0,t);n.addColorStop(0,A.dark?`#060606`:`#fafafa`),n.addColorStop(1,A.dark?`#161616`:`#e4e4e7`),a.fillStyle=n,a.fillRect(0,0,e,t),o(e*.5,t*1.15,Math.max(e,t)*.7,.11)}else if(r===`grid`){o(e*.5,t*.4,Math.max(e,t)*.8,.05),a.fillStyle=A.dark?`rgba(255, 255, 255, 0.07)`:`rgba(0, 0, 0, 0.09)`;for(let n=14;n<t;n+=28)for(let t=14;t<e;t+=28)a.fillRect(t-.75,n-.75,1.5,1.5)}let c=a.getImageData(0,0,i.width,i.height),l=c.data,u=7;for(let e=0;e<l.length;e+=4){u=u*1103515245+12345&2147483647;let t=(u>>16&7)-3.5;l[e]=l[e]+t,l[e+1]=l[e+1]+t,l[e+2]=l[e+2]+t}return a.putImageData(c,0,0),i}var lc=`veil-boot-ms`,uc=e=>`400 ${e}px "Geist Mono Variable", ui-monospace, monospace`,dc=400,fc=class{canvas=document.createElement(`canvas`);g=this.canvas.getContext(`2d`);bg=null;lines=[];partial=``;init=!1;dec=new TextDecoder;stage=`Starting VeilOS`;detail=``;failed=!1;shown=0;target=.02;t0=performance.now();started=0;expect=Number(localStorage.getItem(lc))||14e3;raf=0;constructor(e=document.body){this.canvas.style.cssText=`position:fixed;inset:0;width:100vw;height:100vh;z-index:5;transition:opacity 450ms ease;pointer-events:none`,e.append(this.canvas),addEventListener(`resize`,this.resize),this.resize(),this.raf=requestAnimationFrame(this.frame)}progress=e=>{if(e.stage===`download`){let t=e=>(e/1048576).toFixed(+(e<10485760));this.set(e.what===`kernel`?`Downloading Linux`:`Downloading its first programs`,e.total?`${t(e.loaded)} of ${t(e.total)} MB`:``,(e.what===`kernel`?.02:.12)+.1*(e.total?e.loaded/e.total:0))}else e.stage===`compile`||e.stage===`worker`?this.set(`Getting the processor ready`,``,.22):e.stage===`compiled`?this.set(`Getting the processor ready`,``,.28):e.stage===`memory`||e.stage===`instantiate`?this.set(`Setting up memory`,``,.3):e.stage===`start`&&(this.started=performance.now(),this.set(`Starting the kernel`,``,.32))};output=e=>{let t=this.dec.decode(e,{stream:!0}).replace(/\x1b\[[0-?]*[ -/]*[@-~]|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b[()][0-9A-Za-z]|\x1b[=>78]/g,``),n=(this.partial+t).split(/\r?\n/);this.partial=n.pop();for(let e of n){e=e.slice(e.lastIndexOf(`\r`)+1).replace(/[\x00-\x08\x0b-\x1f\x7f]/g,``).trimEnd();let t=/^\[\s*\d+\.\d+\]/.test(e);(!this.init||t)&&(this.lines.push(e),t&&e.includes(`as init process`)&&(this.init=!0,this.set(`Starting services`,``,.4)))}this.lines.length>dc&&this.lines.splice(0,this.lines.length-dc)};set(e,t=``,n){this.failed||(this.stage=e,this.detail=t,n!==void 0&&(this.target=Math.max(this.target,n)))}fail(e){this.set(`VeilOS couldn't start`,e),this.failed=!0}done(){this.started&&!this.failed&&localStorage.setItem(lc,String(Math.round(performance.now()-this.started))),this.target=1,setTimeout(()=>{this.canvas.style.opacity=`0`},180),setTimeout(()=>{cancelAnimationFrame(this.raf),removeEventListener(`resize`,this.resize),this.canvas.remove()},680)}resize=()=>{let e=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(innerWidth*e),this.canvas.height=Math.round(innerHeight*e),this.bg=cc(innerWidth,innerHeight,e)};frame=e=>{if(this.raf=requestAnimationFrame(this.frame),this.started&&this.target<1){let t=(e-this.started)/this.expect;this.target=Math.max(this.target,Math.min(.95,.32+.6*(1-Math.exp(-2.2*t))/(1-Math.exp(-2.2))))}this.shown+=(this.target-this.shown)*.12,this.draw(e)};draw(e){let t=this.g,n=this.canvas.width/innerWidth,r=innerWidth,i=innerHeight;t.setTransform(1,0,0,1,0,0),this.bg?t.drawImage(this.bg,0,0):(t.fillStyle=A.bg,t.fillRect(0,0,this.canvas.width,this.canvas.height)),t.setTransform(n,0,0,n,0,0);let a=r/2,o=Math.max(40,Math.min(i*.26,i/2-150)),s=this.failed?1:.86+.14*Math.sin((e-this.t0)/520);t.save(),t.translate(a-32,o),t.scale(2,2),t.fillStyle=`rgba(233,233,241,${s.toFixed(3)})`,t.fill(ic,`evenodd`),t.restore(),t.textAlign=`center`,t.textBaseline=`alphabetic`,t.fillStyle=A.text,t.font=j(22,600),t.fillText(`VeilOS`,a,o+64+36);let c=Math.min(260,r-80),l=o+64+58;t.fillStyle=`rgba(233,233,241,0.12)`,t.beginPath(),t.roundRect(a-c/2,l,c,4,2),t.fill(),t.fillStyle=this.failed?`rgba(233,233,241,0.35)`:A.text,t.beginPath(),t.roundRect(a-c/2,l,Math.max(4,c*this.shown),4,2),t.fill(),t.font=j(13,500),t.fillStyle=this.failed?A.text:A.muted,t.fillText(this.detail?`${this.stage} · ${this.detail}`:this.stage,a,l+28,r-40);let u=l+56,d=i-24,f=Math.floor((d-u)/17);if(f<2)return;let p=Math.min(980,r-48),m=a-p/2,h=this.lines.slice(-f);t.textAlign=`left`,t.font=uc(11.5);let g=t.measureText(`0`).width||7,_=Math.max(8,Math.floor(p/g));for(let e=0;e<h.length;e++){let n=h.length-1-e,r=Math.max(0,Math.min(1,(f-n)/(f*.6)))*(n===0?.78:.42);if(r<=.01)continue;let i=h[e];i.length>_&&(i=i.slice(0,_-1)+`…`),t.fillStyle=`rgba(233,233,241,${r.toFixed(3)})`,t.fillText(i,m,d-n*17)}}},pc={Escape:1,Digit1:2,Digit2:3,Digit3:4,Digit4:5,Digit5:6,Digit6:7,Digit7:8,Digit8:9,Digit9:10,Digit0:11,Minus:12,Equal:13,Backspace:14,Tab:15,KeyQ:16,KeyW:17,KeyE:18,KeyR:19,KeyT:20,KeyY:21,KeyU:22,KeyI:23,KeyO:24,KeyP:25,BracketLeft:26,BracketRight:27,Enter:28,ControlLeft:29,KeyA:30,KeyS:31,KeyD:32,KeyF:33,KeyG:34,KeyH:35,KeyJ:36,KeyK:37,KeyL:38,Semicolon:39,Quote:40,Backquote:41,ShiftLeft:42,Backslash:43,KeyZ:44,KeyX:45,KeyC:46,KeyV:47,KeyB:48,KeyN:49,KeyM:50,Comma:51,Period:52,Slash:53,ShiftRight:54,NumpadMultiply:55,AltLeft:56,Space:57,CapsLock:58,F1:59,F2:60,F3:61,F4:62,F5:63,F6:64,F7:65,F8:66,F9:67,F10:68,F11:87,F12:88,ControlRight:97,AltRight:100,Home:102,ArrowUp:103,PageUp:104,ArrowLeft:105,ArrowRight:106,End:107,ArrowDown:108,PageDown:109,Insert:110,Delete:111,MetaLeft:125,MetaRight:126,NumLock:69,ScrollLock:70,Numpad7:71,Numpad8:72,Numpad9:73,NumpadSubtract:74,Numpad4:75,Numpad5:76,Numpad6:77,NumpadAdd:78,Numpad1:79,Numpad2:80,Numpad3:81,Numpad0:82,NumpadDecimal:83,IntlBackslash:86,NumpadEnter:96,NumpadDivide:98,PrintScreen:99,NumpadEqual:117,Pause:119,ContextMenu:127},mc={},hc=Symbol(`uninitialized`),gc=`http://www.w3.org/2000/svg`,_c=`http://www.w3.org/1998/Math/MathML`,vc=Array.isArray,yc=Array.prototype.indexOf,bc=Array.prototype.includes,xc=Array.from,Sc=Object.defineProperty,Cc=Object.getOwnPropertyDescriptor,wc=Object.getOwnPropertyDescriptors,Tc=Object.prototype,Ec=Array.prototype,Dc=Object.getPrototypeOf,Oc=Object.isExtensible;function kc(e){return typeof e==`function`}var Ac=()=>{};function jc(e){return e()}function Mc(e){for(var t=0;t<e.length;t++)e[t]()}function Nc(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}function Pc(e,t,n=!1){return e===void 0?n?t():t:e}function Fc(e,t){if(Array.isArray(e))return e;if(t===void 0)return Array.from(e);if(!(Symbol.iterator in e)){let n=Math.min(t,e.length);return Array.from({length:n},(t,n)=>e[n])}let n=[];for(let r of e)if(n.push(r),n.length===t)break;return n}var Ic=1<<24,Lc=1024,Rc=2048,zc=4096,Bc=8192,Vc=16384,Hc=32768,Uc=1<<25,Wc=65536,Gc=1<<19,Kc=1<<20,qc=1<<25,Jc=1<<21,Yc=1<<22,Xc=1<<23,Zc=1<<27,Qc=1<<26,$c=Symbol(`$state`),el=Symbol(`component`),tl=Symbol(`legacy props`),nl=Symbol(``),rl=Symbol(`attributes`),il=Symbol(`class`),al=Symbol(`style`),ol=Symbol(`text`),sl=Symbol(`form reset`),cl=new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"},ll=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`);function ul(){console.warn(`https://svelte.dev/e/derived_inert`)}function dl(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function fl(){console.warn(`https://svelte.dev/e/select_multiple_invalid_value`)}function pl(){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var M=!1;function ml(e){M=e}var N;function hl(e){if(e===null)throw dl(),mc;return N=e}function gl(){return hl(Sd(N))}function P(e){if(M){if(Sd(N)!==null)throw dl(),mc;N=e}}function _l(e=1){if(M){for(var t=e,n=N;t--;)n=Sd(n);N=n}}function vl(e=!0){for(var t=0,n=N;;){if(jd(n)===8){var r=Vd(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=Sd(n);e&&Rd(n),n=i}}function yl(e){if(!e||jd(e)!==8)throw dl(),mc;return Vd(e)??``}function bl(e){return e===this.v}function xl(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}function Sl(e){return!xl(e,this.v)}function Cl(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}function wl(e,t,n){throw Error(`https://svelte.dev/e/each_key_duplicate`)}function Tl(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}function El(){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}function Dl(e){throw Error(`https://svelte.dev/e/effect_orphan`)}function Ol(){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function kl(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}function Al(){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}function jl(){throw Error(`https://svelte.dev/e/state_prototype_fixed`)}function Ml(){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}function Nl(){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var Pl=!1;function Fl(){Pl=!0}var Il=[];function Ll(e,t=!1,n=!1){return Rl(e,new Map,``,Il,null,n)}function Rl(e,t,n,r,i=null,a=!1){if(typeof e==`object`&&e){var o=t.get(e);if(o!==void 0)return o;if(e instanceof Map)return new Map(e);if(e instanceof Set)return new Set(e);if(vc(e)){var s=Array(e.length);t.set(e,s),i!==null&&t.set(i,s);for(var c=0;c<e.length;c+=1){var l=e[c];c in e&&(s[c]=Rl(l,t,n,r,null,a))}return s}if(Dc(e)===Tc){s={},t.set(e,s),i!==null&&t.set(i,s);for(var u of Object.keys(e))s[u]=Rl(e[u],t,n,r,null,a);return s}if(e instanceof Date)return e.getTime(),structuredClone(e);if(typeof e.toJSON==`function`&&!a)return Rl(e.toJSON(),t,n,r,e)}if(e instanceof EventTarget)return e;try{return structuredClone(e)}catch{return e}}var zl=[];function Bl(){var e=zl;zl=[],Mc(e)}function Vl(e){if(zl.length===0&&!Mu){var t=zl;queueMicrotask(()=>{t===zl&&Bl()})}zl.push(e)}function Hl(){for(;zl.length>0;)Bl()}var Ul=~(Rc|zc|Lc);function Wl(e,t){e.f=e.f&Ul|t}function Gl(e){e.f&512||e.edges===null?Wl(e,Lc):Wl(e,zc)}function Kl(e){let t=e.p;for(;t!==null&&t.c===null;)t=t.p;return t?.c??null}function ql(e,t){return e===null&&Cl(t),e.c??=new Map(Kl(e)||void 0)}var Jl=null;function Yl(e){Jl=e}function Xl(e){return ql(Jl,`getContext`).get(e)}function Zl(e,t){return ql(Jl,`setContext`).set(e,t),t}function Ql(e,t=!1,n){Jl={p:Jl,i:!1,c:null,e:null,s:e,x:null,r:G,l:Pl&&!t?{s:null,u:null,$:[]}:null}}function $l(e){var t=Jl,n=t.e;if(n!==null){t.e=null;for(var r of n)pf(r)}return e!==void 0&&(t.x=e),t.i=!0,Jl=t.p,eu(e)}function eu(e={}){return Sc(e,el,{value:!0}),e}function tu(){return!Pl||Jl!==null&&Jl.l===null}var nu=null;function ru(e,t,n,r){var i=G,a=t.map(tu()?lu:pu),o=e.filter(e=>!e.settled);if(o.length>0){var s=iu(),c=su();(o.length===1?o[0].promise:Promise.all(o.map(e=>e.promise))).then(()=>{if(!(i.f&16384)){s(o[0].run.get_batch());try{l()}catch(e){of(e,i)}au()}}).finally(c)}else l();function l(){if(!e.some(e=>e.failed)){if(n.length===0)r(a);else{var t=n.map(e=>du(e)),o=null;yf(()=>{for(var e of t)if(fu(e)){K(e);return}o===null?o=xf(()=>{try{r([...a,...t])}catch(e){of(e,i)}}):I.revalidate_branch(o)},Wc)}}}}function iu(){var e=G,t=W,n=Jl,r=I;return function(i=r){Gf(e),Wf(t),Yl(n),i!==null&&!(e.f&16384)&&cu(i).activate()}}function au(e=!0){Gf(null),Wf(null),Yl(null),e&&I?.deactivate()}var ou=null;function su(){for(var e=G,t=e.b,n=cu(I),r=t;r&&!r.is_pending;)r=r.parent;return n.increment(e),r?.increment(e,n),t?.update_effect_pending(1),()=>{cu(n).decrement(e),r?.decrement(e,n),t?.update_effect_pending(-1)}}function cu(e){for(;e.merged!==null;)e=e.merged;return e}function lu(e){var t=2|Rc;return G!==null&&(G.f|=Gc),{ctx:Jl,deps:null,dv:null,edges:null,effects:null,equals:bl,f:t,fn:e,reactions:null,rv:0,v:hc,wv:0,parent:G,ac:null}}var uu=Symbol(`obsolete`);function du(e,t,n,r){var i=td(hc);i.f|=Yc;var a=new Set,o=ou,s=o&&I,c=o&&[];function l(e=!1){var t=c;c=e?null:[],e&&(s=null);for(let e of t)e()}return _f(()=>{var t=G,n=Nc();try{var u=e();if(u===hc)return;var d=Promise.resolve(u),f=lp?.signal;d.then(e=>{f?.aborted||n.resolve(e)},e=>{f?.aborted||e===cl&&o===null||n.reject(e===cl?uu:e)}).finally(au)}catch(e){n.reject(e)}var p=I,m=su();p.async_deriveds.get(t)?.reject(uu),a.add(n),p.async_deriveds.set(t,n);let h=(e,u=void 0)=>{if(c!==null&&u!==uu&&(s??=p,cu(p)!==cu(s)))c.push(()=>{var r=!!(t.f&16384)||(p.linked?p.async_deriveds.get(t)!==n:!cu(p).linked);h(e,r?uu:u)});else{if(m(),a.delete(n),u){if(c!==null&&s!==null&&(a.size>0||u===uu)&&cu(s)===cu(p)&&cu(p).async_deriveds.get(t)===n){s=null,l();return}if(u===uu)return}var d=i.equals(e)&&!u&&!(i.f&8388608);cu(p).capture(i,u??e,d,!!u),o!==null&&(o.switch(p),o.continued.push(()=>l(!0)),o=null),r?.(u),r=void 0}};n.promise.then(h,e=>h(null,e||`unknown`))}),df(()=>{for(let e of a)e.reject(uu)}),i}function fu(e){return(Du?.get(e)??e).v===hc}function F(e){let t=lu(e);return qf(t),t}function pu(e){let t=lu(e);return t.equals=Sl,t}function mu(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)Tf(t[n])}}function hu(e){var t=G,n=e.parent;if(!zf&&n!==null&&e.v!==hc&&n.f&24576)return ul(),Gl(e),e.v;Gf(n);try{return mu(e),vp(e)}finally{Gf(t)}}function gu(e){var t=e;if(sp(t)){var n=ku?.records,r=n?.get(t);r!==void 0&&ip(r.deps,r.dv)?(n.delete(t),Tp(t,r)):hu(t)}}function _u(e){var t=Ou,n=t.get(e);if(n!==void 0)return n;var r=ku,i=Du.get(e),a=i??e,o=i===void 0?(e.f&Qc)!==0:i.assigned,s=r.get_record(e);return o&&!ap((s??e).deps,a.wv)?n=a:s!==void 0&&ip(s.deps,s.dv)?n=s:i===void 0&&!o&&e.dv!==null&&ip(e.deps,e.dv)?n=e:(hu(e),n=r.records?.get(e)??e),e.f&512&&t.set(e,n),n}function vu(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&134217728)&&(t.teardown?.(),gp(t),t.fn!==null&&(t.teardown=Ac),Ap(t),Cf(t))}function yu(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&jp(t)}var bu=null,xu=null,I=null,Su=null,Cu=null;function wu(e){Cu=e}function Tu(e){var t=Cu={reverted_values:new Map(Cu?.reverted_values),derived_cache:new Map,parent:Cu};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function Eu(e){for(var t=Cu;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache.clear()}var Du=null,Ou=null,ku=null,Au=null,ju=new Set,Mu=!1,Nu=null,Pu=null,Fu=0,Iu=null,Lu=0,Ru=1,zu=null,Bu=class e{id=Ru++;started=!1;linked=!0;prev=null;next=null;async_deriveds=new Map;current=new Map;previous=new Map;records=null;folded=[];#e=new Map;#t=new Map;#n=new Map;#r=null;#i=new Map;#a=[];#o=new Set;#s=new Set;is_fork=!1;merged=null;merge_requests=new Set;#c=!1;constructor(){xu===null?bu=xu=this:(xu.next=this,this.prev=xu),xu=this}#l(){if(this.is_fork)return!0;for(let e of this.#n.keys())if(this.is_blocked_by(e))return!0;return!1}#u(e){return this.#o.has(e)||!!(e.f&33554432)&&!this.#s.has(e)}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#u(t))return!0;return!1}is_blocked_by(e,t=null){for(var n=e;n!==null&&n!==t;n=n.parent)if(this.#u(n)||(n.f&16512)==128&&n.b.is_pending)return!1;return!0}skip_effect(e){this.#o.add(e),this.#s.delete(e)}unskip_effect(e){(this.#o.delete(e)||!this.#s.has(e)&&(e.f&33554432||this.folded.some(t=>t.#o.has(e))))&&this.revalidate_branch(e),this.#s.add(e)}unskip_new_effect(e){this.#s.add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#u(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,zc),this.revalidate_branch(t))}}#d(){var e=[];for(let i of this.#a)if(!(i.f&16384||!(i.f&6144))){for(var t=i,n=!1;t.parent!==null;){t=t.parent;var r=t.f;if(r&96){if(!(r&1024)){n=!0;break}t.f^=Lc}}n||e.push(t)}return this.#a=[],e}#f(){for(var e=this;e!==null;)e=e.#p()}#p(){if(I=Su=this,Cu?.derived_cache.clear(),this.started=!0,zu=this.id,this.#i.size>0){for(let[e,t]of this.#i)this.#C(e,t);this.#i.clear()}this.activate();for(var t=Nu=[],n=[],r=[],i=Pu=[];this.#a.length>0;){Fu++>1e3&&(this.#E(),Hu());for(let e of this.#d())try{this.#h(e,t,n,r)}catch(t){throw Qu(e,!0),this.#l()||this.discard(),t}if(this.#a.length>0){for(let e of n)this.#a.push(e);for(let e of t)this.#a.push(e);n.length=0,t.length=0}}if(I=null,i.length>0){var a=e.ensure();for(let e of i)e.f&1024||a.schedule(e,zc)}if(Nu=null,Pu=null,this.merge_requests.size>0){let e=Array.from(this.merge_requests,cu).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#b(n),this.#b(t);for(var o=this,s=e.length;s--;){var c=e[s];c!==o&&(c.#v(o),o=c)}return o}}if(this.#l()){this.#b(n),this.#b(t);for(let e of this.#o)Qu(e);return i.length>0?I:null}let l=this.#g();if(l)return this.#b(n),this.#b(t),l.#v(this),l;for(let e of r)e.is_pending&&e.is_ready(this)&&e.reveal(t);this.#w(!0),this.#S(this.#e);var u=Uu,d=Wu;try{Uu=!0,Ju(t,Ju(n))}finally{Uu=u,Wu=d}this.#r?.resolve();var f=I;if(this.#n.size===0&&(this.#a.length===0||f!==null)&&this.#E(),f!==null&&Cu!==null)for(let[e,t]of Cu.reverted_values)f.previous.get(e)?.wv!==t.wv&&Cu.reverted_values.delete(e);return f}#m(e){var t=new Set(e),n=new Set;for(let e of t){var r=e.reactions;if(r!==null)for(let e of r){var i=e.f;if(i&2)i&1024&&Wl(e,zc),t.add(e);else{var a=e;n.has(a)||(n.add(a),!(i&155648)&&!this.is_skipped(a)&&this.schedule(a,zc))}}}}#h(e,t,n,r){e.f^=Lc;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&a&1024||a&139264||this.#u(i))&&i.fn!==null){o?i.f^=Lc:a&4?t.push(i):sp(i)&&jp(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){if((i.f&16512)==128){var c=i.b;c.is_pending&&c.is_ready(this)&&r.push(c)}var l=i.next;if(l!==null){i=l;break}i=i.parent}}}#g(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#_(e))return e;return null}#_(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#v(e){for(let t of e.merge_requests)this.merge_requests.add(t);e.merge_requests.clear();for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[t,n]of e.async_deriveds){let e=this.async_deriveds.get(t);e&&e!==n&&n.promise.then(e.resolve,e.reject),this.async_deriveds.set(t,n)}for(let[n,r]of e.records??[])if(!(n.f&16)){var t=this.records?.get(n);(this.records??=new Map).set(n,r),e.records?.delete(n),dp(n,t)}if(e.async_deriveds.clear(),e.#n.size>0){for(let[t,n]of e.#n)this.#n.set(t,(this.#n.get(t)??0)+n);e.#n.clear()}if(e.#i.size>0){for(let[t,n]of e.#i)this.#y(t,n);e.#i.clear()}let n=()=>e.discard();this.oncommit(n),this.ondiscard(n),e.merged=this,e.#E()}#y(e,t){(t===2048||this.#i.get(e)!==2048)&&this.#i.set(e,t)}#b(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(Rc|zc);r!==0&&(this.#y(n,n.dv===null?zc:r),Wl(n,Lc))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=Yu(this,e);a===void 0&&(a=o?.previous.get(e),a===void 0&&e.v!==hc&&(a={v:e.v,wv:e.wv,e:(e.f&Xc)!==0,assigned:(e.f&Qc)!==0}),a!==void 0&&this.previous.set(e,a)),zf?Eu(e):a!==void 0&&(Cu?.reverted_values.set(e,a),Cu?.derived_cache.clear());var s={v:t,wv:n?e.wv:np(),e:r,assigned:!!(e.f&2),async:(e.f&Yc)!==0};this.current.set(e,s),Uu&&(Wu??=new Set).add(e),Du?.set(e,s),Ou?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&Xu(e,s),n||(Iu=null,Lu=0,this.mark(e,Rc,i),Iu=null,$u.size>0&&!ed&&od())}deactivate(){I=Su=Du=Ou=ku=null}flush(){var e=Tu(this.previous);try{if(this.#f(),ju.size>0)for(let e of ju)ju.delete(e),e.linked&&!e.#c&&e.#f()}finally{Fu=0,Au=null,Nu=null,Pu=null,Cu=e.parent,this.deactivate()}}discard(){this.#S(this.#t);for(let e of this.async_deriveds.values())e.reject(uu);this.#E(),this.#r?.resolve()}#x(){for(let i=bu;i!==null;i=i.next)if(i!==this){var e=i.id<this.id,t=[];for(let[r,a]of this.current){var n=i.current.get(r);if(n!==void 0){if(e&&a.v!==n.v&&!n.async)i.current.set(r,a);else continue}t.push(r)}if(i.started&&i.current.size!==0){var r=!0;for(let e of i.current.keys())if(!this.current.has(e)){r=!1;break}r&&e?i.discard():t.length>0&&(i.#m(t),ju.add(i))}}this.current.clear(),this.previous.clear()}commit_writes(){this.#x(),this.linked&&this.prev!==null&&this.#T()}increment(e){var t=this.#n.get(e)??0;this.#n.set(e,t+1)}decrement(e){var t=this.#n.get(e)??0;t===1?this.#n.delete(e):this.#n.set(e,t-1),this.#c||(this.#c=!0,Vl(()=>{this.#c=!1,this.linked&&this.flush()}))}oncommit(e){this.#e.set(e,Ku?.size?Ku:null)}ondiscard(e){this.#t.set(e,Ku?.size?Ku:null)}#S(e){Lp(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=Tu();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{Cu=t.parent}}}),e.clear()}settled(){return(this.#r??=Nc()).promise}static ensure(){if(I===null){let t=I=new e;Su===null&&!Mu&&Vl(()=>{t.started||t.flush()})}return I}activate(){I=this,ku=this,zu!==this.id&&(zu=null),Du=Ou=null}get_record(e){for(var t=this.records?.get(e),n=this.folded.length;t===void 0&&n--;)t=this.folded[n].records?.get(e);return t}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=tu(),a=r.length;if(Lu+=a,Lu>1e5&&Iu===null&&(Iu=new Set),Iu!==null){if(Iu.has(e))return;Iu.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==G){var l=(c&Rc)===0;if(c&131072)this.is_fork||(l&&Wl(s,t),$u.add(s));else if(c&2){l&&Wl(s,t);var u=s;Ou?.delete(u),this.mark(u,zc,n)}else if(l){var d=s;c&16&&Gu!==null&&(Wl(d,t),Gu.add(d)),n===null?this.schedule(d,t):(Wl(d,t),n.push(d))}}}}}schedule(e,t){if(Au=e,ku!==null&&ku!==this&&e!==W)this.#y(e,e.f&2097152?t:zc);else{if(Su!==this&&W===null){if(this.prev!==null||this.next!==null||this.is_fork){this.#y(e,zc);return}t=zc}this.#C(e,t)}}#C(e,t){e.f&2048||Wl(e,t),this.#a.push(e)}#w(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[r,i]of t){if(!(r.f&16386)){var n=!!(r.f&4194304)&&mp(i)&&!mp(r);if(e&&!n&&(Tp(r,i),r.f&4194304))for(let e=bu;e!==null;e=e.next)e!==this&&!e.records?.has(r)&&e.async_deriveds.get(r)?.reject(uu);Dp(r)}dp(r,i)}}}#T(){var e=this.prev,t=bu;e.next=this.next,this.next===null?xu=e:this.next.prev=e,this.prev=null,this.next=t,t.prev=bu=this,this.id=t.id-1}#E(){if(this.linked){var e=this.prev,t=this.next;e===null?bu=t:e.next=t,t===null?xu=e:t.prev=e,this.linked=!1,this.#w()}}};function Vu(e){var t=Mu,n=ku===I?null:ku;Mu=!0;try{var r;for(e&&(Vu(),r=e());;){if(Hl(),I===null)return r;I.flush()}}finally{Mu=t,ku=n}}function Hu(){try{Ol()}catch(e){of(e,Au)}}var Uu=!1,Wu=null,Gu=null,Ku=null;function qu(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function Ju(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!I?.is_skipped(i)&&!qu(i)&&sp(i)){Gu=new Set;var a=Qf;if(jp(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&Df(i),Gu?.size>0){var o=Cu;t!==null&&Tu(t);var s=Ku;Ku=new Map(t);try{for(let e of Gu){if(e.f&24576||I?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)Gu.has(n)&&(Gu.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||I?.is_skipped(n)||jp(n)}}}finally{Ku=s,Gu?.clear(),Cu=o}}if(Qf!==a&&I!==null&&Wu!==null)for(let e of Wu){var c=I.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}Wu?.clear()}return Gu=null,t}function Yu(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function Xu(e,t){e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|Xc:e.f&~Xc,e.f&2&&(e.f|=Qc,Gl(e))}function Zu(e){var t=Du,n=Ou,r=ku;Du=Ou=ku=null;try{e()}finally{Du=t,Ou=n,ku=r}}function Qu(e,t=!1){if(!(!t&&e.f&32&&e.f&1024)){Wl(e,Lc);for(var n=e.first;n!==null;)Qu(n,t),n=n.next}}var $u=new Set,ed=!1;function td(e,t){return{f:0,v:e,reactions:null,equals:bl,rv:0,wv:0}}function L(e,t){let n=td(e,t);return qf(n),n}function nd(e,t=!1,n=!0){let r=td(e);return t||(r.equals=Sl),Pl&&n&&Jl!==null&&Jl.l!==null&&(Jl.l.s??=[]).push(r),r}function rd(e){W!==null&&(!Uf||W.f&131072)&&tu()&&W.f&4325394&&(Kf===null||!Kf.has(e))&&Ml()}function R(e,t,n=!1){return rd(e),id(e,t,n)}function id(e,t,n=!1){return ad(e,n?dd(t):t,Pu)}function ad(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=Du?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=Bu.ensure();(e.f&67110914)==2050&&hu(e),a.capture(e,t,r,!1,n),tu()&&G!==null&&G.f&1024&&!(G.f&96)&&(Xf===null?Zf([e]):Xf.push(e))}else zf&&Eu(e);return t}function od(){ed=!1,Zu(sd)}function sd(){for(let e of $u){e.f&1024&&Wl(e,zc);let t;try{t=sp(e)}catch{t=!0}t&&jp(e)}$u.clear()}function cd(e,t=1){var n=K(e),r=t===1?n++:n--;return R(e,n),r}function ld(e){R(e,e.v+1)}function ud(e){id(e,e.v+1)}function dd(e){if(typeof e!=`object`||!e||$c in e||el in e)return e;let t=Dc(e);if(t!==Tc&&t!==Ec)return e;var n=new Map,r=vc(e),i=L(0),a=null,o=ep,s=e=>{if(ep===o)return e();var t=W,n=ep;Wf(null),tp(o);var r=e();return Wf(t),tp(n),r};return r&&n.set(`length`,L(e.length,a)),new Proxy(e,{defineProperty(e,t,r){`value`in r&&r.configurable!==!1&&r.enumerable!==!1&&r.writable!==!1||Al(),rd(i);var o=n.get(t);return o===void 0?s(()=>{var e=L(r.value,a);return n.set(t,e),e}):id(o,r.value,!0),!0},deleteProperty(e,t){rd(i);var r=n.get(t);if(r===void 0){if(t in e){let e=s(()=>L(hc,a));n.set(t,e),ud(i)}}else id(r,hc),ud(i);return!0},get(t,r,i){if(r===$c)return e;var o=n.get(r),c=r in t;if(o===void 0&&(!c||Cc(t,r)?.writable)&&(o=s(()=>L(dd(c?t[r]:hc),a)),n.set(r,o)),o!==void 0){var l=K(o);return l===hc?void 0:l}return Reflect.get(t,r,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var r=Reflect.getOwnPropertyDescriptor(e,t),i=n.get(t);if(i!==void 0){var a=K(i);if(a===hc)return;if(r&&`value`in r)r.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return r},has(e,t){if(t===$c)return!0;var r=n.get(t),i=r!==void 0&&r.v!==hc||Reflect.has(e,t);return(r!==void 0||(G!==null||W!==null)&&(!i||Cc(e,t)?.writable))&&(r===void 0&&(r=s(()=>L(i?dd(e[t]):hc,a)),n.set(t,r)),K(r)===hc)?!1:i},set(e,t,o,c){rd(i);var l=n.get(t),u=t in e;if(r&&t===`length`)for(var d=o;d<l.v;d+=1){var f=n.get(d+``);f===void 0?d in e&&(f=s(()=>L(hc,a)),n.set(d+``,f)):id(f,hc)}if(l===void 0)(!u||Cc(e,t)?.writable)&&(l=s(()=>L(void 0,a)),id(l,dd(o)),n.set(t,l));else{u=l.v!==hc;var p=s(()=>dd(o));id(l,p)}var m=Reflect.getOwnPropertyDescriptor(e,t);if(m?.set&&m.set.call(c,o),!u){if(r&&typeof t==`string`){var h=n.get(`length`),g=Number(t);Number.isInteger(g)&&g>=h.v&&id(h,g+1)}ud(i)}return!0},ownKeys(e){K(i);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||t.v!==hc});for(var[r,a]of n)a.v!==hc&&!(r in e)&&t.push(r);return t},setPrototypeOf(){jl()}})}function fd(e){try{if(typeof e==`object`&&e&&$c in e)return e[$c]}catch{}return e}function pd(e,t){return Object.is(fd(e),fd(t))}var md,hd,gd,_d;function vd(){if(md===void 0){md=window,hd=/Firefox/.test(navigator.userAgent);var e=Element.prototype,t=Node.prototype,n=Text.prototype;gd=Cc(t,`firstChild`).get,_d=Cc(t,`nextSibling`).get,Oc(e)&&(e[il]=void 0,e[rl]=null,e[al]=void 0,e.__e=void 0),Oc(n)&&(n[ol]=void 0)}}function yd(){return document.createTextNode(``)}function bd(){return document.createTextNode(``)}function xd(e){return gd.call(e)}function Sd(e){return _d.call(e)}function z(e,t){if(!M)return xd(e);var n=xd(N);if(n===null)n=Fd(N,yd());else if(t&&jd(n)!==3){var r=yd();return Id(n,r),hl(r),r}return t&&kd(n),hl(n),n}function B(e,t=!1){if(!M){var n=xd(e);return Ad(n)&&Vd(n)===``?Sd(n):n}if(t){if(jd(N)!==3){var r=yd();return N&&Id(N,r),hl(r),r}kd(N)}return N}function V(e,t=!1){if(!M)return xd(e);var n=z(e,t);return P(e),n}function H(e,t=1,n=!1){let r=M?N:e;for(var i;t--;)i=r,r=Sd(r);if(!M)return r;if(n){if(jd(r)!==3){var a=yd();return r===null?i&&Ld(i,a):Id(r,a),hl(a),a}kd(r)}return hl(r),r}function Cd(e){e.textContent=``}function wd(){return Ku!==null&&(G.f&Hc)!==0}function Td(e,t,n){return t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function Ed(){return document.createDocumentFragment()}function Dd(e=``){return document.createComment(e)}function Od(e,t,n=``){if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function kd(e){if(e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&jd(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function Ad(e){return e instanceof Comment}function jd(e){if(e!=null)return e.nodeType}function Md(e){return e.nodeName}function Nd(e){return e.lastChild}function Pd(e){return e.parentNode}function Fd(e,t){return e.appendChild(t)}function Id(e,t){e.before(t)}function Ld(e,t){e.after(t)}function Rd(e){e.remove()}function zd(e,t){return e.removeChild(t)}function Bd(e,t){e.nodeValue=t}function Vd(e){return e.nodeValue}function Hd(e,t){e.value=t??``}function Ud(e,t){e.checked=t}function Wd(e,t){let n=e.value;e.defaultValue=t,e.value=n}function Gd(e,t){let n=e.checked;e.defaultChecked=t,e.checked=n}function Kd(e,t){return e.getAttribute(t)}function qd(e,t){e.removeAttribute(t)}function Jd(e,t){return e.hasAttribute(t)}function Yd(e,t){e.innerHTML=t}function Xd(e,t){return e.cloneNode(t)}function Zd(e,t){return document.importNode(e,t)}function Qd(e,t,n,r){e.addEventListener(t,n,r)}function $d(e,t,n,r){e.removeEventListener(t,n,r)}function ef(e,t,n,r){e.style.setProperty(t,n,r)}function tf(e,t){e.style.removeProperty(t)}function nf(e,t){e.style.cssText=t}function rf(e,t,n){e.classList.toggle(t,n)}function af(e){var t=G;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;of(e,t)}function of(e,t){if(e===mc)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}function sf(e){G===null&&(W===null&&Dl(e),El()),zf&&Tl(e)}function cf(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}function lf(e,t){var n=G;n!==null&&n.f&8192&&(e|=Bc);var r={ctx:Jl,deps:null,dv:null,edges:null,nodes:null,f:e|Rc|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:nu},i=r;if(e&4)Nu===null?Bu.ensure().schedule(r,Rc):Nu.push(r);else if(t!==null){try{jp(r)}catch(e){throw Tf(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=Wc))}if(i!==null&&(i.parent=n,n!==null&&cf(i,n),W!==null&&W.f&2&&!(e&64))){var a=W;(a.effects??=[]).push(i)}return r}function uf(){return W!==null&&!Uf}function df(e){let t=lf(8,null);return Wl(t,Lc),t.teardown=e,t}function ff(e){sf(`$effect`);var t=G.f;if(!W&&t&32&&Jl!==null&&!Jl.i){var n=Jl;(n.e??=[]).push(e)}else return pf(e)}function pf(e){return lf(4|Kc,e)}function mf(e){return sf(`$effect.pre`),lf(8|Kc,e)}function hf(e){Bu.ensure();let t=lf(64|Gc,e);return(e={})=>new Promise(n=>{e.outro?Of(t,()=>{Tf(t),n(void 0)}):(Tf(t),n(void 0))})}function gf(e){return lf(4,e)}function _f(e){return lf(Yc|Gc,e)}function vf(e,t=0){return lf(8|t,e)}function U(e,t=[],n=[],r=[]){ru(r,t,n,t=>{lf(8,()=>{e(...t.map(K))})})}function yf(e,t=0){return lf(16|t,e)}function bf(e,t=0){return lf(Ic|t,e)}function xf(e){return lf(32|Gc,e)}function Sf(e){var t=e.teardown;if(t!==null){let n=zf,r=Bf,i=Cu,a=W;Vf(!0),Wf(null);try{t.call(null)}catch(t){of(t,e.parent)}finally{Vf(n,r),wu(i),Wf(a)}}}function Cf(e,t=!1){var n=e.first;for(e.first=e.last=null;n!==null;){gp(n);var r=n.next;n.f&64?n.parent=null:Tf(n,t),n=r}}function wf(e){for(var t=e.first;t!==null;){var n=t.next;t.f&32||Tf(t),t=n}}function Tf(e,t=!0){var n=!1;try{(t||e.f&262144)&&e.nodes!==null&&e.nodes.end!==null&&(Ef(e.nodes.start,e.nodes.end),n=!0),e.f|=Uc,Cf(e,t&&!n),Ap(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();Sf(e)}finally{}e.f^=Uc,e.f|=Vc;var i=e.parent;i!==null&&i.first!==null&&Df(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function Ef(e,t){for(;e!==null;){var n=e===t?null:Sd(e);Rd(e),e=n}}function Df(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function Of(e,t,n=!0){var r=[];e.f|=256,kf(e,r,!0);var i=()=>{n&&Tf(e),t&&t()},a=r.length;if(a>0){var o=Cu,s=()=>{if(!--a){var e=Cu;try{o&&(o.derived_cache.clear(),wu(o)),i()}finally{o&&wu(e)}}};for(var c of r)c.out(s)}else i()}function kf(e,t,n){if(!(e.f&8192)){e.f^=Bc;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&64)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);kf(i,t,o?n:!1)}i=a}}}function Af(e){e.f&=-257,jf(e,!0)}function jf(e,t){if(!(e.f&256)&&e.f&8192){e.f^=Bc,e.f&1024||Bu.ensure().schedule(e,zc);for(var n=e.first;n!==null;){var r=n.next,i=!!(n.f&65536)||!!(n.f&32);jf(n,i?t:!1),n=r}var a=e.nodes&&e.nodes.t;if(a!==null)for(let e of a)(e.is_global||t)&&e.in()}}function Mf(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:Sd(n);Fd(t,n),n=i}}finally{}}var Nf=null;function Pf(e,t){if(t){let t=document.body;e.autofocus=!0,Vl(()=>{document.activeElement===t&&e.focus()})}}var Ff=!1;function If(){Ff||(Ff=!0,Qd(document,`reset`,e=>{Promise.resolve().then(()=>{if(!e.defaultPrevented)for(let t of e.target.elements)t[sl]?.()})},{capture:!0}))}function Lf(e){var t=W,n=G;Wf(null),Gf(null);try{return e()}finally{Wf(t),Gf(n)}}function Rf(e,t,n,r=n){e.addEventListener(t,()=>Lf(n));let i=e[sl];e[sl]=i?()=>{i(),r(!0)}:()=>r(!0),If()}var zf=!1,Bf=0;function Vf(e,t=Qf){zf=e,Bf=t}var Hf={v:void 0,wv:0,e:!1,assigned:!1},W=null,Uf=!1;function Wf(e){W=e}var G=null;function Gf(e){G=e}var Kf=null;function qf(e){W!==null&&(W.f&2097152||W.f&2)&&(Kf??=new Set).add(e)}var Jf=null,Yf=0,Xf=null;function Zf(e){Xf=e}var Qf=1,$f=0,ep=$f;function tp(e){ep=e}function np(){return++Qf}function rp(e){return Du===null?(gu(e),e.wv):e.f&2?_u(e).wv:(Du.get(e)??e).wv}function ip(e,t){if(e!==null){for(var n=0;n<t.length;n++)if(rp(e[n])!==t[n])return!1}return!0}function ap(e,t,n=null){if(e!==null)for(var r=0;r<e.length;r++){var i=e[r];if(i.f&2){var a=i;if(Du===null?gu(i):a=_u(i),a.wv>t){if(a===i?i.f&67108864:!(`dv`in a))return!0;if(n===null)n=new Set;else if(n.has(a))continue;if(ap(a.deps,t,n))return!0;n.add(a)}}else if(rp(i)>t)return!0}return!1}function op(e){return!!(e.f&4194320)&&ku?.get_record(e)||e}function sp(e){var t=e.f;if(!(t&6144))return!1;if(t&67108864){if(ap(e.deps,e.wv))return!0}else if(t&2048)return!0;else{var n=op(e),r=n.deps,i=n.dv;if(i===null)return!0;if(Du===null)for(var a=0,o=i.length;a<o;a++){var s=r[a];if(gu(s),s.wv!==i[a])return!0}else if(!ip(r,i))return!0}return t&512&&Wl(e,Lc),!1}function cp(e,t,n=!0){var r=e.reactions;if(r!==null&&!(Kf!==null&&Kf.has(e)))for(var i=0;i<r.length;i++){var a=r[i];a.f&2?cp(a,t,!1):t===a&&I.schedule(a,n?Rc:zc)}}var lp=null;function up(e){e&&Lf(()=>e.abort(cl))}function dp(e,t,n=!1){if(t?.ac){for(var r=bu;r!==null;r=r.next)if(r.records?.get(e)===t&&(!n||r!==ku&&!hp(I,r)))return;up(t.ac),t.ac=null}}function fp(e,t){var n=I,r=!!(t&2);if(!(r&&zf)){var i=n===null||!n.is_fork;dp(e,ku?.records?.get(e),!0),(r?Du===null||i&&mp(e):i)&&up(e.ac);for(var a=bu;a!==null;a=a.next)hp(n,a)&&dp(e,a.records?.get(e),!0)}}function pp(e){up(e.ac),e.ac=lp}function mp({deps:e,dv:t}){return t===null||t.some((t,n)=>e[n].wv!==t)}function hp(e,t){return e!==null&&!e.is_fork&&!t.is_fork&&t.id<e.id&&(Du===null||t.previous.size===0||e.folded.includes(t))}function gp(e){if(!(e.f&134217728))return!1;e.f^=Zc,up(e.ac),e.ac=null;for(var t=bu;t!==null;t=t.next){var n=t.records?.get(e);n?.ac&&(up(n.ac),n.ac=null)}return!0}function _p(e){return!(e&4194304)&&(e&32784)!=32784?!1:ku!==null&&ku===I}function vp(e){let t=I;var n=Jf,r=Yf,i=Xf,a=W,o=Kf,s=Jl,c=Uf,l=ep,u=e.f;Jf=null,Yf=0,Xf=null,W=u&96?null:e,Kf=null,Yl(e.ctx),Uf=!1,ep=++$f;var d=lp;lp=null,u&134217728&&fp(e,u);try{e.f|=Jc;var f=e.fn,p=f();if(e.f|=Hc,yp(e,u,p,!1),tu()&&Xf!==null&&!Uf&&(Jf!==null||Yf>0)&&!(e.f&6146))for(var m=0;m<Xf.length;m++)cp(Xf[m],e);if(a!==null&&a!==e){if($f++,a.deps!==null)for(let e=0;e<r;e+=1)a.deps[e].rv=$f;if(n!==null)for(let e of n)e.rv=$f;Xf!==null&&(i===null?i=Xf:i.push(...Xf))}return p}catch(t){var h=t;try{h=af(t)}finally{yp(e,u,h,h===t)}return h}finally{var g=lp?.signal;t!==null&&g!==void 0&&g.addEventListener(`abort`,()=>{if(I!==null){let e=cu(t);e!==I&&e.linked&&!e.is_fork&&I.merge_requests.add(e)}}),e.f^=Jc,Jf=n,Yf=r,Xf=i,W=a,Kf=o,Yl(s),Uf=c,ep=l,lp=d}}function yp(e,t,n,r){var i=e.deps,a=Yf+(Jf===null?0:Jf.length),o=e.dv;if(e.f&16384)up(lp);else if(lp!==null&&!(e.f&134217728)&&(up(lp),lp=null),t&2&&zf){for(var s=0,c=0;c<a;c++){var l=c<Yf?i[c]:Jf[c-Yf];s=Math.max(s,Ip(l))}Hf={v:n,wv:s,e:r,assigned:(t&Qc)!==0}}else if(t&2&&Du===null&&bu!==null&&bu.next!==null&&Sp(e,t),Jf===null&&Du===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var u=0;u<a;u++)o[u]=i[u].wv;o.length!==a&&(o.length=a),t&2&&bp(e,n,r),(e.ac||lp)&&pp(e)}else xp(e,t,a,n,r)}function bp(e,t,n){var r=e.f&~Qc;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=np(),r=n?r|Xc:r&~Xc),e.f=r,Gl(e)}function xp(e,t,n,r,i){var a=_p(t);if(Du!==null&&t&2){var o=Du.get(e);o!==void 0&&o.wv!==e.wv&&(a=!0)}var s=e.deps,c=s;(Jf!==null||Yf!==s?.length)&&(c=Yf===0?Jf:s.slice(0,Yf).concat(Jf??[]));for(var l=!a&&Du===null&&e.dv!==null?e.dv:[],u=0;u<n;u++){var d=c[u];l[u]=Cp(d),Du!==null&&t&2&&(l[u]!==d.wv||(d.f&1026)==2)&&(a=!0)}l.length!==n&&(l.length=n),!a&&Du!==null&&t&2&&Sp(e,t);var f=a||Ep(e),p=uf()&&!!(e.f&512),m=e.edges;if(f&&m!==null){if(Jf!==null){e.edges=m=m.slice();for(d of Jf)bc.call(m,d)||(m.push(d),p&&(d.reactions??=[]).push(e))}}else{if(m===s){if(m!==null)for(u=Yf;u<m.length;u++)kp(e,m[u]);if(p&&Jf!==null)for(d of Jf)(d.reactions??=[]).push(e)}else{var h=new Set(c);for(d of m)h.delete(d)||kp(e,d);if(p)for(d of h)(d.reactions??=[]).push(e)}e.edges=c}if(a){var g=ku;(g.records??=new Map).set(e,t&2?{deps:c,dv:l,v:r,e:i,wv:wp(e,g,r,i),ac:lp}:{deps:c,dv:l,ac:lp})}else e.deps=c,e.dv=l,(e.ac||lp)&&pp(e),t&2&&(bp(e,r,i),ku?.records?.delete(e))}function Sp(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864)){for(var r,i=e.ac,a=i!==null&&I!==null&&I.is_fork&&!i.signal.aborted,o=bu;o!==null;o=o.next)o!==ku&&!o.records?.has(e)&&(i===null||a||hp(I,o))&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&Xc)!==0},(o.records??=new Map).set(e,r));a&&r!==void 0&&(r.ac=i,e.ac=null)}}function Cp(e){return Du===null?e.wv:e.f&2?Ou.get(e)?.wv??-1:(Du.get(e)??e).wv}function wp(e,t,n,r){if(!r){var i=t.get_record(e);if(i!==void 0&&!i.e&&e.equals.call(i,n))return i.wv;if(!(e.f&8388608)&&e.equals(n))return e.wv}return np()}function Tp(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|Xc:n.f&~Xc)&~Qc,Gl(n)}up(e.ac),e.ac=t.ac??null,t.ac=null}function Ep(e){for(var t=bu;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function Dp(e){var t=e.edges,n=e.deps;if(!(t===n||Ep(e))){for(var r of t)n!==null&&bc.call(n,r)||kp(e,r);e.edges=n}}function Op(e,t){var n=e.reactions??=[];bc.call(n,t)||n.push(t)}function kp(e,t){let n=t.reactions;if(n!==null){var r=yc.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&2&&(Jf===null||!bc.call(Jf,t))){var a=t;if(a.f&512&&(a.f^=512,Ou?.delete(a)),a.v!==hc&&Gl(a),gp(a)){Wl(a,Rc),a.dv=null;for(var o=bu;o!==null;o=o.next)o.records?.delete(a);Ou?.delete(a)}vu(a),Ap(a)}}function Ap(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)kp(e,t[n])}function jp(e){var t=e.f;if(!(t&16384)){Wl(e,Lc);var n=G;G=e;try{t&16777232?wf(e):Cf(e),Sf(e);var r=vp(e);e.teardown=typeof r==`function`?r:null,e.wv=Qf}finally{G=n}}}async function Mp(){await Promise.resolve(),Vu()}function K(e){var t=!!(e.f&2);Nf?.add(e);var n=null;if(W!==null&&!Uf&&!(G!==null&&G.f&16384)&&(Kf===null||!Kf.has(e))){var r=W.deps;if(W.f&2097152)e.rv<$f&&(e.rv=$f,Jf===null&&r!==null&&r[Yf]===e?Yf++:Jf===null?Jf=[e]:Jf.push(e));else{n=W;var i=W.edges;i!==null&&bc.call(i,e)||(W.edges=i===null?[e]:[...i,e]),Op(e,W)}}if(zf){var a=Fp(e);if(a!==void 0){if(a.e)throw a.v;return a.v}}var o;if(t){var s=e,c=!(s.f&512)&&!Uf&&W!==null&&!!(W.f&512),l=(s.f&Hc)===0;c&&(s.f|=512),Du===null?gu(s):o=_u(s),c&&!l&&(yu(s),Pp(s))}else Du!==null&&(o=Du.get(e));if(n!==null&&Np(n,e,o===void 0?e.wv:o.wv),o!==void 0&&o!==e){if(o.e)throw o.v;return o.v}if(e.f&8388608)throw e.v;return e.v}function Np(e,t,n){var r=op(e),i=r.deps;r.dv===null||i!==null&&bc.call(i,t)||(r.deps=i===null?[t]:[...i,t],r.dv.push(n))}function Pp(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)Op(t,e),t.f&2&&!(t.f&512)&&(yu(t),Pp(t))}function Fp(e){var t=e.wv>Bf?void 0:Cu?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(Cu??Tu()).derived_cache,i=r.get(n);if(i!==void 0)return i;var a=t??Du?.get(n),o=a===void 0?(n.f&Qc)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&Xc)!==0,assigned:(n.f&Qc)!==0};for(var d=0;l&&d<u;d++){var f=Ip(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(hu(n),i=Hf,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function Ip(e){return(Fp(e)??Du?.get(e)??e).wv}function Lp(e){var t=Uf;try{return Uf=!0,e()}finally{Uf=t}}function Rp(e){if(!(typeof e!=`object`||!e||e instanceof EventTarget)){if($c in e)zp(e);else if(!Array.isArray(e))for(let t in e){let n=e[t];typeof n==`object`&&n&&$c in n&&zp(n)}}}function zp(e,t=new Set){if(typeof e==`object`&&e&&!(e instanceof EventTarget)&&!t.has(e)){t.add(e),e instanceof Date&&e.getTime();for(let n in e)try{zp(e[n],t)}catch{}let n=Dc(e);if(n!==Object.prototype&&n!==Array.prototype&&n!==Map.prototype&&n!==Set.prototype&&n!==Date.prototype){let t=wc(n);for(let n in t){let r=t[n].get;if(r)try{r.call(e)}catch{}}}}}function Bp(e){return e.endsWith(`capture`)&&e!==`gotpointercapture`&&e!==`lostpointercapture`}var Vp=[`beforeinput`,`click`,`change`,`dblclick`,`contextmenu`,`focusin`,`focusout`,`input`,`keydown`,`keyup`,`mousedown`,`mousemove`,`mouseout`,`mouseover`,`mouseup`,`pointerdown`,`pointermove`,`pointerout`,`pointerover`,`pointerup`,`touchend`,`touchmove`,`touchstart`];function Hp(e){return Vp.includes(e)}var Up=`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`),Wp={formnovalidate:`formNoValidate`,ismap:`isMap`,nomodule:`noModule`,playsinline:`playsInline`,readonly:`readOnly`,defaultvalue:`defaultValue`,defaultchecked:`defaultChecked`,srcobject:`srcObject`,novalidate:`noValidate`,allowfullscreen:`allowFullscreen`,disablepictureinpicture:`disablePictureInPicture`,disableremoteplayback:`disableRemotePlayback`};function Gp(e){return e=e.toLowerCase(),Wp[e]??e}[...Up];var Kp=[`touchstart`,`touchmove`];function qp(e){return Kp.includes(e)}var Jp=[`textarea`,`script`,`style`,`title`];function Yp(e){return Jp.includes(e)}var Xp=Symbol(`events`),Zp=Symbol(`propagation stopped at`),Qp=new Set,$p=new Set;function em(e,t,n,r={}){var i=nu!=null;function a(...e){if(i)return Lf(()=>n?.apply(this,e));var a=e[0];if(r.capture||sm.call(t,a),r.capture||a[Zp]!==t)return Lf(()=>n?.call(this,a))}return!i&&(e.startsWith(`pointer`)||e.startsWith(`touch`)||e===`wheel`)?(a.__removed=!1,Vl(()=>{a.__removed||Qd(t,e,a,r)})):Qd(t,e,a,r),a}function tm(e,t,n,r,i){var a={capture:r,passive:i},o=em(e,t,n,a);nu==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&df(()=>{o.__removed=!0,$d(t,e,o,a)})}function q(e,t,n){(t[Xp]??={})[e]=n}function nm(e){for(var t=0;t<e.length;t++)Qp.add(e[t]);for(var n of $p)n(e)}var rm=new Map;function im(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=qp(i);for(let t of[e,document]){var o=rm.get(t);o===void 0&&(o=new Map,rm.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,sm,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(xc(Qp)),$p.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=rm.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,sm),i.delete(r),i.size===0&&rm.delete(t)):i.set(r,a)}$p.delete(n)}}var am=null,om=!1;function sm(e){var t=this,n=e.cancelBubble;if(!(n&&e[Zp]===t)){n||delete e[Zp];var r=t.ownerDocument,i=e.type,a=e.composedPath?.()||[],o=a[0]||e.target;am=e,om||(om=!0,setTimeout(()=>{om=!1,am=null}));var s=0,c=am===e&&e[Xp];if(c){var l=a.indexOf(c);if(l!==-1&&(t===document||t===window)){e[Xp]=t;return}var u=a.indexOf(t);if(u===-1)return;l<=u&&(s=l)}if(o=a[s]||e.target,o!==t){Sc(e,`currentTarget`,{configurable:!0,get(){return o||r}});var d=W,f=G;Wf(null),Gf(null);try{for(var p,m=[];o!==null&&o!==t;){try{var h=o[Xp]?.[i];h==null||o.disabled&&e.target!==o||h.call(o,e)}catch(e){p?m.push(e):p=e}if(e.cancelBubble){n||(e[Zp]=t);break}s++,o=s<a.length?a[s]:null}if(p){for(let e of m)queueMicrotask(()=>{throw e});throw p}}finally{e[Xp]=t,delete e.currentTarget,Wf(d),Gf(f)}}}}var cm=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e});function lm(e){return cm?.createHTML(e)??e}function um(e){var t=Td(`template`);return Yd(t,lm(e.replaceAll(`<!>`,`<!---->`))),t.content}function dm(e,t){var n=G;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function J(e,t){var n=!!(t&1),r=!!(t&2),i,a=!e.startsWith(`<!>`);return()=>{if(M)return dm(N,null),N;i===void 0&&(i=um(a?e:`<!>`+e),n||(i=xd(i)));var t=r||hd?Zd(i,!0):Xd(i,!0);return n?dm(xd(t),Nd(t)):dm(t,t),t}}function fm(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(M)return dm(N,null),N;if(!o){var e=xd(um(a));if(i)for(o=Ed();xd(e);)Fd(o,xd(e));else o=xd(e)}var t=Xd(o,!0);return i?dm(xd(t),Nd(t)):dm(t,t),t}}function pm(e,t){return fm(e,t,`svg`)}function mm(){if(M)return dm(N,null),N;var e=Ed(),t=Dd(``),n=bd();return Fd(e,t),Fd(e,n),dm(t,n),e}function Y(e,t){if(M){var n=G;n.f&32768&&n.nodes.end!==null||(n.nodes.end=N),gl()}else e!==null&&Id(e,t)}function hm(e){let t=0,n=td(0),r;return()=>{uf()&&(K(n),vf(()=>(t===0&&(r=Lp(()=>e(()=>ld(n)))),t+=1,()=>{Vl(()=>{--t,t===0&&(r?.(),r=void 0,ld(n))})})))}}var gm=Wc|Gc;function _m(e,t,n,r){new vm(e,t,n,r)}var vm=class{parent;is_pending=!1;transform_error;#e;#t=M?N:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;#l=0;#u=!1;#d=[];#f=new Map;#p=null;#m=hm(()=>(this.#p=td(this.#l),()=>{this.#p=null}));constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=G;t.b=this,t.f|=128,n(e)},this.parent=G.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=yf(()=>{if(M){let e=yl(this.#t);gl();let t=e===`[!`;if(e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#g(t)}else t?this.#y():this.#h()}else this.#b()},gm),M&&(this.#e=N)}#h(){try{this.#a=xf(()=>this.#r(this.#e))}catch(e){this.error(e)}}#g(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#_(e);Vl(r),t&&(this.#s=xf(()=>{t(this.#e,()=>e,()=>n)}))}#_(e){var t=!1,n=!1;let r=()=>{this.#v()||(t?pl():(t=!0,n&&Nl(),this.#s!==null&&Of(this.#s,()=>{this.#s=null}),this.#x(()=>{this.#b()})))};return{reset:r,invoke_onerror:()=>{if(!this.#v())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){of(e,this.#i&&this.#i.parent)}}}}#v(){return(this.#i.f&(Vc|Uc))!==0}#y(){let e=this.#n.pending;e&&(this.is_pending=!0,this.#o=xf(()=>e(this.#e)),Vl(()=>{if(!this.#v())try{var e=this.#c=Ed(),t=bd();Fd(e,t),this.#a=this.#x(()=>{try{return xf(()=>this.#r(t))}catch(e){try{this.error(e)}catch(e){of(e,this.#i.parent)}return null}}),this.#a!==null&&this.#f.size===0&&(this.is_pending=!1,Id(this.#e,e),this.#c=null,Of(this.#o,()=>{this.#o=null}))}finally{}}))}#b(){try{if(this.is_pending=this.has_pending_snippet(),this.#l=0,this.#a=xf(()=>{this.#r(this.#e)}),this.#f.size===0)this.is_pending=!1;else{let t=this.#n.pending;if(t){var e=this.#c=Ed();Mf(this.#a,e),this.#o=xf(()=>t(this.#e))}}}catch(e){this.error(e)}}defer_effect(e){this.#d.push(e)}has_pending_snippet(){return!!this.#n.pending}#x(e){var t=G,n=W,r=Jl;Gf(this.#i),Wf(this.#i),Yl(this.#i.ctx);try{return Bu.ensure(),e()}finally{Gf(t),Wf(n),Yl(r)}}is_ready(e){if(e.is_fork&&this.#f.size>0)return!1;for(let[t,n]of this.#f)if(!t.is_fork){for(let t of n.keys())if(e.is_blocked_by(t,this.#a))return!1}return!0}reveal(e){this.is_pending=!1;for(let t of this.#d)Wl(t,Rc),e.push(t);if(this.#d.length=0,this.#o&&Of(this.#o,()=>{this.#o=null}),this.#c)try{Id(this.#e,this.#c),this.#c=null}finally{}}increment(e,t){var n=this.#f.get(t);n===void 0&&this.#f.set(t,n=new Map);var r=n.get(e)??0;n.set(e,r+1)}decrement(e,t){var n=this.#f.get(t),r=n.get(e);r===1?(n.delete(e),n.size===0&&this.#f.delete(t),Vl(()=>{this.is_pending&&!this.#v()&&Bu.ensure().schedule(this.#i,zc)})):n.set(e,r-1)}update_effect_pending(e){this.#l+=e,!this.#p||this.#u||(this.#u=!0,Vl(()=>{this.#u=!1,this.#p&&ad(this.#p,this.#l)}))}get_effect_pending(){return this.#m(),K(this.#p)}error(e){if(e===mc||!this.#n.onerror&&!this.#n.failed)throw e;I?.is_fork?(this.#a&&I.skip_effect(this.#a),this.#o&&I.skip_effect(this.#o),this.#s&&I.skip_effect(this.#s),I.oncommit(()=>{this.#v()||this.#S(e)})):this.#S(e)}#S(e){this.#a&&=(Tf(this.#a),null),this.#o&&=(Tf(this.#o),null),this.#s&&=(Tf(this.#s),null),M&&(hl(this.#t),_l(),hl(vl()));let t=this.#n.failed,n=e=>{if(this.#v())return;let{reset:n,invoke_onerror:r}=this.#_(e);r(),t&&!this.#v()&&(this.#s=this.#x(()=>{try{return xf(()=>{var r=G;r.b=this,r.f|=128,t(this.#e,()=>e,()=>n)})}catch(e){return of(e,this.#i.parent),null}}))};Vl(()=>{if(!this.#v()){var t;try{t=this.transform_error(e)}catch(e){of(e,this.#i&&this.#i.parent);return}typeof t==`object`&&t&&typeof t.then==`function`?t.then(n,e=>of(e,this.#i&&this.#i.parent)):n(t)}})}},ym=!0;function bm(e){ym=e}function X(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[ol]??=Vd(e))&&(e[ol]=n,Bd(e,`${n}`))}function xm(e,t){return Sm(e,t)}function Sm(e,t){return Cm(e,t)}function Cm(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=hf(()=>{var u=n??Fd(t,bd());_m(u,{pending:()=>{}},t=>{Ql({});var n=Jl;if(a&&(n.c=a),i&&(r.$$events=i),M&&dm(t,null),ym=o,l=e(t,r)||eu(),ym=!0,M&&(G.nodes.end=N,N===null||jd(N)!==8||Vd(N)!==`]`))throw dl(),mc;$l()},s);var d=c?null:im(t);return()=>{if(d?.(),u!==n){var e=Pd(u);e&&zd(e,u)}}});return wm.set(l,u),l}var wm=new WeakMap,Tm=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=nu}#o=e=>{if(this.#e.has(e))try{var t=this.#e.get(e),n=this.#t.get(t);if(n)Af(n),this.#r.delete(t);else{var r=this.#n.get(t);r&&(Af(r.effect),this.#t.set(t,r.effect),this.#n.delete(t),Rd(Nd(r.fragment)),Id(this.anchor,r.fragment),n=r.effect,n.f&=~qc)}this.#s(e);for(let[e,r]of this.#t){if(e===t||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var t=Ed();Mf(r,t),Fd(t,bd()),this.#n.set(e,{effect:r,fragment:t})}else Tf(r);this.#r.delete(e),this.#t.delete(e)};this.#i||!n?(this.#r.add(e),Of(r,i,!1)):i()}}finally{}};#s=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(Tf(n.effect),this.#n.delete(e))};ensure(e,t){var n=I,r=wd();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=Ed(),a=bd();Fd(i,a);var o=xf(()=>t(a));o.f|=qc,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,xf(()=>t(this.anchor)))}if(this.#e.set(n,e),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);n.oncommit(this.#o),n.ondiscard(this.#s)}else M&&(this.anchor=N),this.#o(n)}};function Em(e,t,...n){var r=new Tm(e);yf(()=>{let e=t()??null;r.ensure(e,e&&(t=>e(t,...n)))},Wc)}function Z(e,t,n=!1){var r;M&&(r=N,gl());var i=new Tm(e),a=n?Wc:0;function o(e,t){if(M){var n=yl(r);if(e!==parseInt(n.substring(1))){var a=vl();hl(a),i.anchor=a,ml(!1),i.ensure(e,t),ml(!0);return}}i.ensure(e,t)}yf(()=>{var e=!1;t((t,n=0)=>{e=!0,o(n,t)}),e||o(-1,null)},a)}var Dm=Symbol(`NaN`);function Om(e,t,n){M&&gl();var r=new Tm(e),i=!tu();yf(()=>{var e=t();e!==e&&(e=Dm),i&&typeof e==`object`&&e&&(e={}),r.ensure(e,n)})}function km(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=km(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function Am(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=km(e))&&(r&&(r+=` `),r+=t);return r}function jm(e){return typeof e==`object`?Am(e):e??``}var Mm=[...` 	
\r\f\xA0\v﻿`];function Nm(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n){for(var i of Object.keys(n))if(n[i])r=r?r+` `+i:i;else if(r.length)for(var a=i.length,o=0;(o=r.indexOf(i,o))>=0;){var s=o+a;(o===0||Mm.includes(r[o-1]))&&(s===r.length||Mm.includes(r[s]))?r=(o===0?``:r.substring(0,o))+r.substring(s+1):o=s}}return r===``?null:r}function Pm(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function Fm(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function Im(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).replaceAll(/\/\*.*?\*\//g,``).trim();var a=!1,o=0,s=!1,c=[];r&&c.push(...Object.keys(r).map(Fm)),i&&c.push(...Object.keys(i).map(Fm));var l=0,u=-1;let t=e.length;for(var d=0;d<t;d++){var f=e[d];if(s?f===`/`&&e[d-1]===`*`&&(s=!1):a?a===f&&(a=!1):f===`/`&&e[d+1]===`*`?s=!0:f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`&&o--,!s&&a===!1&&o===0){if(f===`:`&&u===-1)u=d;else if(f===`;`||d===t-1){if(u!==-1){var p=Fm(e.substring(l,u).trim());if(!c.includes(p)){f!==`;`&&d++;var m=e.substring(l,d).trim();n+=` `+m+`;`}}l=d+1,u=-1}}}}return r&&(n+=Pm(r)),i&&(n+=Pm(i,!0)),n=n.trim(),n===``?null:n}return e==null?null:String(e)}function Lm(e,t){return t}function Rm(e,t,n){for(var r=[],i=t.length,a,o=0;o<i;o++){let n=t[o];Of(n,()=>{if(a){if(a.pending.delete(n),a.done.add(n),a.pending.size===0){var t=e.outrogroups;Bm(e,xc(a.done)),t.delete(a),t.size===0&&(e.outrogroups=null)}}else r.push(n)},!1)}if(r.length===i){var s=n!==null&&e.pending.size===0;if(s){var c=n,l=Pd(c);Cd(l),Fd(l,c),e.items.clear()}Bm(e,t,!s)}else{a={pending:new Set(t),done:new Set(r)};for(let e of r)a.pending.delete(e);(e.outrogroups??=new Set).add(a)}}function zm(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function Bm(e,t,n=!0){for(var r=e.pending.size>0?zm(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=qc,Mf(a,Ed()),a!==e.effect.last&&(Xm(e,a.prev,a.next),Xm(e,e.effect.last,a),Xm(e,a,null))):Tf(t[i],n)}}function Vm(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}var Hm=new WeakMap,Um={};function Wm(){var e=Hm.get(nu??Um);if(e)return e;var t=bd();return Hm.set(nu??Um,t),t}function Gm(e,t,n,r,i,a=null){var o=e,s=new Map;if(t&4){var c=e;o=M?hl(xd(c)):Fd(c,bd())}M&&gl();var l=null,u=pu(()=>{var e=n();return vc(e)?e:e==null?[]:xc(e)}),d=new Map,f=!0;function p(e){if(!(g.effect.f&16384)){try{g.pending.delete(e);var n=K(u);g.fallback=l,qm(g,n,o,t,r),l!==null&&(n.length===0?l.f&33554432?(l.f^=qc,Ym(l,null,o)):Af(l):Of(l,()=>{l=null}))}finally{}h()}}function m(e){g.pending.delete(e),g.effect.f&16384||h()}function h(){for(var e,t=g.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==l){if(!(t.f&33554432))break;e??=zm(g),!e.has(t)&&!Vm(g,t)&&Tf(t)}t=n}}var g={effect:yf(()=>{var e=K(u),c=e.length;let h=!1;M&&yl(o)===`[!`!=(c===0)&&(o=vl(),hl(o),ml(!1),h=!0);for(var g=new Set,_=I,v=wd(),y=0;y<c;y+=1){M&&jd(N)===8&&Vd(N)===`]`&&(o=N,h=!0,ml(!1));var b=e[y],ee=r(b,y),x=f?null:s.get(ee);x?(x.v&&ad(x.v,b),x.i&&ad(x.i,y),v&&_.unskip_effect(x.e)):(x=Jm(s,f?o:Wm(),b,ee,y,i,t,n),f||(x.e.f|=qc,v&&_.unskip_new_effect(x.e)),s.set(ee,x)),g.add(ee)}if(c===0&&a&&!l&&(f?l=xf(()=>a(o)):(l=xf(()=>a(Wm())),l.f|=qc,v&&_.unskip_new_effect(l))),v&&l!==null&&(c===0?_.unskip_effect(l):_.skip_effect(l)),c>g.size&&wl(``,``,``),M&&c>0&&hl(vl()),!f){if(d.set(_,g),v){for(let[e,t]of s)g.has(e)||_.skip_effect(t.e);_.oncommit(p),_.ondiscard(m)}else p(_)}h&&ml(!0),K(u)}),flags:t,items:s,pending:d,outrogroups:null,fallback:l};f=!1,M&&(o=N)}function Km(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function qm(e,t,n,r,i){var a=!!(r&8),o=t.length,s=e.items,c=Km(e.effect.first),l,u=null,d,f=[],p=[],m,h,g,_;if(a)for(_=0;_<o;_+=1)m=t[_],h=i(m,_),g=s.get(h).e,g.f&33554432||(g.nodes?.a?.measure(),(d??=new Set).add(g));for(_=0;_<o;_+=1){if(m=t[_],h=i(m,_),g=s.get(h).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(g),t.done.delete(g);if(g.f&8192&&(Af(g),a&&(g.nodes?.a?.unfix(),(d??=new Set).delete(g))),g.f&33554432){if(g.f^=qc,g===c)Ym(g,null,n);else{var v=u?u.next:c;g===e.effect.last&&(e.effect.last=g.prev),g.prev&&(g.prev.next=g.next),g.next&&(g.next.prev=g.prev),Xm(e,u,g),Xm(e,g,v),Ym(g,v,n),u=g,f=[],p=[],c=Km(u.next);continue}}if(g!==c){if(l!==void 0&&l.has(g)){if(f.length<p.length){var y=p[0],b;u=y.prev;var ee=f[0],x=f[f.length-1];for(b=0;b<f.length;b+=1)Ym(f[b],y,n);for(b=0;b<p.length;b+=1)l.delete(p[b]);Xm(e,ee.prev,x.next),Xm(e,u,ee),Xm(e,x,y),c=y,u=x,--_,f=[],p=[]}else l.delete(g),Ym(g,c,n),Xm(e,g.prev,g.next),Xm(e,g,u===null?e.effect.first:u.next),Xm(e,u,g),u=g;continue}for(f=[],p=[];c!==null&&c!==g;)(l??=new Set).add(c),p.push(c),c=Km(c.next);if(c===null)continue}g.f&33554432||f.push(g),u=g,c=Km(g.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(Bm(e,xc(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(c!==null||l!==void 0){var te=[];if(l!==void 0)for(g of l)g.f&8192||te.push(g);for(;c!==null;)!(c.f&8192)&&c!==e.fallback&&te.push(c),c=Km(c.next);var ne=te.length;if(ne>0){var S=r&4&&o===0?n:null;if(a){for(_=0;_<ne;_+=1)te[_].nodes?.a?.measure();for(_=0;_<ne;_+=1)te[_].nodes?.a?.fix()}Rm(e,te,S)}}a&&Vl(()=>{if(d!==void 0)for(g of d)g.nodes?.a?.apply()})}function Jm(e,t,n,r,i,a,o,s){var c=o&1?o&16?td(n):nd(n,!1,!1):null,l=o&2?td(i):null;return{v:c,i:l,e:xf(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function Ym(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&33554432)?t.nodes.start:n;r!==null;){var o=Sd(r);if(Id(a,r),r===i)return;r=o}}function Xm(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}function Zm(e,t,n=!1,r=!1,i=!1,a=!1,o){var s=e,c=``;if(n){var l=e;M&&(s=hl(xd(l)))}U(()=>{var e=G;if(c===(c=t()??``))M&&gl();else if(n&&!M)e.nodes=null,Yd(l,c),c!==``&&dm(xd(l),Nd(l));else if(e.nodes!==null&&(Ef(e.nodes.start,e.nodes.end),e.nodes=null),c!==``){if(M){for(var a=Vd(N),o=gl(),u=o;o!==null&&(jd(o)!==8||Vd(o)!==``);)u=o,o=Sd(o);if(o===null)throw dl(),mc;dm(N,u),s=hl(o)}else{var d=Td(r?`svg`:i?`math`:`template`,r?gc:i?_c:void 0);Yd(d,c);var f=r||i?d:d.content;if(dm(xd(f),Nd(f)),r||i)for(;xd(f);)Id(s,xd(f));else Id(s,f)}}})}function Qm(e,t,n){var r;M&&(r=N,gl());var i=new Tm(e);yf(()=>{var e=t()??null;if(M&&yl(r)===`[`!=(e!==null)){var a=vl();hl(a),i.anchor=a,ml(!1),i.ensure(e,e&&(t=>n(t,e))),ml(!0)}else i.ensure(e,e&&(t=>n(t,e)))},Wc)}var $m=()=>performance.now(),eh={tick:e=>requestAnimationFrame(e),now:()=>$m(),tasks:new Set};function th(){let e=eh.now();eh.tasks.forEach(t=>{t.c(e)||(eh.tasks.delete(t),t.f())}),eh.tasks.size!==0&&eh.tick(th)}function nh(e){let t;return eh.tasks.size===0&&eh.tick(th),{promise:new Promise(n=>{eh.tasks.add(t={c:e,f:n})}),abort(){eh.tasks.delete(t)}}}function rh(e,t){Lf(()=>{e.dispatchEvent(new CustomEvent(t))})}function ih(e){if(e===`float`)return`cssFloat`;if(e===`offset`)return`cssOffset`;if(e.startsWith(`--`))return e;let t=e.split(`-`);return t.length===1?t[0]:t[0]+t.slice(1).map(e=>e[0].toUpperCase()+e.slice(1)).join(``)}function ah(e){let t={},n=e.split(`;`);for(let e of n){let[n,r]=e.split(`:`);if(!n||r===void 0)break;let i=ih(n.trim());t[i]=r.trim()}return t}var oh=e=>e,sh=null;function ch(e){sh=e}function lh(e,t,n){var r=(sh??G).nodes,i,a,o,s=null;r.a??={element:e,measure(){i=this.element.getBoundingClientRect()},apply(){if(o?.abort(),a=this.element.getBoundingClientRect(),i.left!==a.left||i.right!==a.right||i.top!==a.top||i.bottom!==a.bottom){let e=t()(this.element,{from:i,to:a},n?.());o=dh(this.element,e,void 0,1,()=>{},()=>{o?.abort(),o=void 0})}},fix(){if(!e.getAnimations().length){var{position:t,width:n,height:r}=getComputedStyle(e);if(t!==`absolute`&&t!==`fixed`){var a=e.style;s={position:a.position,width:a.width,height:a.height,transform:a.transform},a.position=`absolute`,a.width=n,a.height=r;var o=e.getBoundingClientRect();if(i.left!==o.left||i.top!==o.top){var c=`translate(${i.left-o.left}px, ${i.top-o.top}px)`;a.transform=a.transform?`${a.transform} ${c}`:c}}}},unfix(){if(s){var t=e.style;t.position=s.position,t.width=s.width,t.height=s.height,t.transform=s.transform}}},r.a.element=e}function uh(e,t,n,r){var i=!!(e&1),a=!!(e&2),o=i&&a,s=!!(e&4),c=o?`both`:i?`in`:`out`,l,u=t.inert,d=t.style.overflow,f,p;function m(){return Lf(()=>l??=n()(t,r?.()??{},{direction:c}))}var h={is_global:s,in(){t.inert=u,i?(a||f?.abort(),f=dh(t,m(),p,1,()=>{rh(t,`introstart`)},()=>{rh(t,`introend`),f?.abort(),f=l=void 0,t.style.overflow=d})):(p?.abort(),p?.reset?.())},out(e){a?(t.inert=!0,p=dh(t,m(),f,0,()=>{rh(t,`outrostart`)},()=>{rh(t,`outroend`),e?.()})):(e?.(),l=void 0)},stop:()=>{f?.abort(),p?.abort()}},g=G;if((g.nodes.t??=[]).push(h),i&&ym){var _=s;if(!_){for(var v=g.parent;v&&v.f&65536;)for(;(v=v.parent)&&!(v.f&16););_=!v||!!(v.f&32768)}_&&gf(()=>{Lp(()=>h.in())})}}function dh(e,t,n,r,i,a){var o=r===1,s=!1;if(kc(t)){var c;return Vl(()=>{s||(c=dh(e,t({direction:o?`in`:`out`}),n,r,i,a))}),{abort:()=>{s=!0,c?.abort()},deactivate:()=>c?.deactivate(),reset:()=>c?.reset(),t:()=>c?.t()??1-r}}n?.deactivate();let{delay:l=0,duration:u=0,css:d,tick:f,easing:p=oh}=t??{};var m,h=()=>1-r;function g(){h=()=>r,f?.(r,1-r),a()}function _(){i();var t=n?.t()??1-r;n?.abort();var a=r-t,s=u*Math.abs(a);if(s===0){if(d&&!o){var c=ah(d(r,1-r));m=e.animate([c],{duration:0,fill:`forwards`})}g()}else{var l=[],_=!1;if(d)for(var v=Math.ceil(s/(1e3/60)),y=0;y<=v;y+=1){var b=t+a*p(y/v),ee=ah(d(b,1-b));l.push(ee),_||=ee.overflow===`hidden`}_&&(e.style.overflow=`hidden`),h=()=>{var e=m.currentTime;return t+a*p(e/s)},f&&nh(()=>{if(m.playState!==`running`)return!1;var e=h();return f(e,1-e),!0}),m=e.animate(l,{duration:s,fill:`forwards`}),m.onfinish=g}}return!u&&!l?_():Vl(()=>{if(!s){var t=[];if(o&&n===void 0&&(f&&f(0,1),d)){var r=ah(d(0,1));t.push(r,r)}m=e.animate(t,{duration:l,fill:`forwards`}),m.onfinish=()=>{m.cancel(),_()}}}),{abort:()=>{s=!0,m&&(m.cancel(),m.effect=null,m.onfinish=Ac)},deactivate:()=>{a=Ac},reset:()=>{r===0&&f?.(1,0)},t:()=>h()}}function fh(e,t,n,r,i,a){let o=M;M&&gl();var s=null;M&&jd(N)===1&&(s=N,gl());var c=M?N:e,l=G,u=new Tm(c,!1);yf(()=>{let e=t()||null;var a=i?i():n||e===`svg`?gc:void 0;if(e===null)u.ensure(null,null),bm(!0);else return u.ensure(e,t=>{if(e){var n=M;if(s=M?s:Td(e,a),dm(s,s),r){var i=null;M&&Yp(e)&&Fd(s,i=Dd(``));var o=M?xd(s):Fd(s,bd());M&&(o===null?ml(!1):hl(o)),ch(l),r(s,o),i&&zd(s,i),ch(null)}G.nodes.end=s,n||Id(t,s)}M&&hl(t)}),bm(!0),()=>{e&&bm(!1)}},Wc),df(()=>{bm(!0)}),o&&(ml(!0),hl(c))}function ph(e,t,n){gf(()=>{var r=Lp(()=>t(e,n?.())||{});if(n&&r?.update){var i=!1,a={};vf(()=>{var e=n();Rp(e),i&&xl(a,e)&&(a=e,r.update(e))}),i=!0}if(r?.destroy)return()=>r.destroy()})}function mh(e,t){var n=void 0,r;bf(()=>{n!==(n=t())&&(r&&=(Tf(r),null),n&&(r=xf(()=>{gf(()=>n(e))})))})}function hh(e,t,n,r,i,a){var o=e[il];if(M||o!==n||o===void 0){var s=Nm(n,r,a);M&&s===Kd(e,`class`)||(s==null?qd(e,`class`):t?e.className=s:Od(e,`class`,s)),e[il]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&rf(e,c,l)}return a}function gh(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?tf(e,i):ef(e,i,a,r))}}function _h(e,t,n,r){var i=e[al];if(M||i!==t){var a=Im(t,r);M&&a===Kd(e,`style`)||(a==null?qd(e,`style`):nf(e,a)),e[al]=t}else r&&(Array.isArray(r)?(gh(e,n?.[0],r[0]),gh(e,n?.[1],r[1],`important`)):gh(e,n,r));return r}function vh(e,t){t?Jd(e,`selected`)||Od(e,`selected`,``):qd(e,`selected`)}function yh(e,t){var n=!(`__defaultValue`in e);(n||e.__defaultValue!==t)&&(e.__defaultValue=t,bh(e,!n||`__value`in e))}function bh(e,t){var n=e.__defaultValue,r=e.multiple,i=r?n??[]:null;if(!r||vc(i)){var a=e.selectedIndex,o=t&&r?new Set(e.selectedOptions):null;for(var s of e.options){var c=Ch(s);vh(s,r?i.includes(c):pd(c,n))}if(t){if(o!==null)for(s of e.options){var l=o.has(s);s.selected!==l&&(s.selected=l)}else e.selectedIndex!==a&&(e.selectedIndex=a)}}}function xh(e,t,n=!1){if(e.multiple){if(t==null)return;if(!vc(t))return fl();for(var r of e.options)r.selected=t.includes(Ch(r))}else{for(r of e.options)if(pd(Ch(r),t)){r.selected=!0;return}n&&t===void 0||(e.selectedIndex=-1)}}function Sh(e){var t=new MutationObserver(t=>{t.every(wh)||(`__defaultValue`in e&&bh(e,!1),`__value`in e&&xh(e,e.__value))});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`value`]}),df(()=>{t.disconnect()})}function Ch(e){return`__value`in e?e.__value:e.value}function wh(e){if(e.target.closest(`selectedcontent`)!==null)return!0;if(e.type===`childList`){var t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(e=>e.nodeName===`SELECTEDCONTENT`)}return!1}var Th=Symbol(`class`),Eh=Symbol(`style`),Dh=Symbol(`is custom element`),Oh=Symbol(`is html`),kh=ll?`link`:`LINK`,Ah=ll?`input`:`INPUT`,jh=ll?`option`:`OPTION`,Mh=ll?`select`:`SELECT`,Nh=ll?`progress`:`PROGRESS`;function Ph(e){if(M){var t=!1,n=()=>{if(!t){if(t=!0,Jd(e,`value`)){var n=e.value;Fh(e,`value`,null),e.value=n}if(Jd(e,`checked`)){var r=e.checked;Fh(e,`checked`,null),e.checked=r}}};e[sl]=n,Vl(n),If()}}function Fh(e,t,n,r){var i=Rh(e);if(!(M&&(i[t]=Kd(e,t),t===`src`||t===`srcset`||t===`href`&&Md(e)===kh))){var a=i[t];a!==(i[t]=n)&&(t===`loading`&&(e[nl]=n),n==null?qd(e,t):typeof n!=`string`&&Bh(e).has(t)?e[t]=n:(!M||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&Od(e,t,n))}}function Ih(e,t,n,r,i=!1,a=!1){M&&i&&Md(e)===Ah&&(`defaultValue`in n||`defaultChecked`in n||Ph(e));var o=Rh(e),s=o[Dh],c=!o[Oh];let l=M&&s;l&&ml(!1);var u=t||{},d=Md(e)===jh,f=Md(e)===Mh;try{for(var p in t)!(p in n)&&p[0]+p[1]!==`$$`&&(n[p]=null);n.class?n.class=jm(n.class):(r||n[Th])&&(n.class=null),n[Eh]&&(n.style??=null);var m=Bh(e);if(nu==null&&Md(e)===Ah&&`type`in n&&(`value`in n||`__value`in n)){var h=n.type;(h!==u.type||h===void 0&&e.hasAttribute(`type`))&&(u.type=h,Fh(e,`type`,h,a))}for(let i in n){let l=n[i];if(d&&i===`value`&&l==null)e.value=e.__value=``,u[i]=l;else if(i===`class`)hh(e,nu==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`,l,r,t?.[Th],n[Th]),u[i]=l,u[Th]=n[Th];else if(i===`style`)_h(e,l,t?.[Eh],n[Eh]),u[i]=l,u[Eh]=n[Eh];else{var g=u[i];if(l!==g||l===void 0&&Jd(e,i)){u[i]=l;var _=i[0]+i[1];if(_!==`$$`&&!(_!==`on`&&i.length>2&&_.toLowerCase()===`on`)){if(_===`on`){let t={},n=`$$`+i,r=i.slice(2);var v=nu==null&&Hp(r);if(Bp(r)&&(r=r.slice(0,-7),t.capture=!0),!v&&g){if(l!=null)continue;$d(e,r,u[n],t),u[n]=null}if(v)q(r,e,l),nm([r]);else if(l!=null){function a(...e){u[i].apply(this,e)}u[n]=em(r,e,a,t)}}else if(i===`style`)Fh(e,i,l);else if(i===`autofocus`)nu==null?Pf(e,!!l):l?Od(e,i,l):qd(e,i);else if(!s&&(i===`__value`||i===`value`&&l!=null))e.__value=l,(g==null||e.value!==l||l===0&&e.nodeName===Nh)&&Hd(e,l);else if(i===`selected`&&d)vh(e,l);else{var y=i;c||(y=Gp(y));var b=y===`defaultValue`||y===`defaultChecked`;if(f&&y===`defaultValue`)continue;if(l==null&&!s&&!b){if(o[i]=null,(y===`value`||y===`checked`)&&nu==null){let n=e,r=t===void 0;if(y===`value`){let e=n.defaultValue;qd(n,y),Wd(n,e),Hd(n,n.__value=r?e:null)}else{let e=n.defaultChecked;qd(n,y),Gd(n,e),Ud(n,r?e:!1)}}else qd(e,i),y===`value`&&(e.__value=null)}else b&&nu!=null?(y===`defaultValue`?Wd(e,l):Gd(e,l),y in o&&(o[y]=hc)):b||(s||typeof l!=`string`)&&m.has(y)?(e[y]=l,y in o&&(o[y]=hc)):typeof l!=`function`&&Fh(e,y,l,a)}}}}}}finally{l&&ml(!0)}return u}function Lh(e,t,n=[],r=[],i=[],a,o=!1,s=!1){ru(i,n,r,n=>{var r=void 0,i={},c=Md(e)===Mh,l=!1;if(bf(()=>{var u=t(...n.map(K)),d=Ih(e,r,u,a,o,s);if(l&&c){var f=e;`defaultValue`in u&&yh(f,u.defaultValue),`value`in u&&xh(f,u.value)}for(let e of Object.getOwnPropertySymbols(i))u[e]||Tf(i[e]);for(let t of Object.getOwnPropertySymbols(u)){var p=u[t];t.description!==`@attach`||r&&p===r[t]||(i[t]&&Tf(i[t]),i[t]=xf(()=>mh(e,()=>p))),d[t]=p}r=d}),c){var u=e;gf(()=>{var e=r;`defaultValue`in e&&yh(u,e.defaultValue),xh(u,e.value,!0),Sh(u)})}l=!0})}function Rh(e){return e[rl]??={[Dh]:Md(e).includes(`-`),[Oh]:nu==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}var zh=new Map;function Bh(e){var t=Kd(e,`is`),n=t||Md(e),r=zh.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||zh.set(n,r);for(var i,a=e,o=Element.prototype;o!==a;){for(var s in i=wc(a),i)i[s].set&&s!==`innerHTML`&&s!==`textContent`&&s!==`innerText`&&r.add(s);a=Dc(a)}return r}function Vh(e,t,n=t){var r=new WeakSet;Rf(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=Hh(e)?Uh(a):a,n(a),I!==null&&r.add(I),await Mp(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(M&&e.defaultValue!==e.value||Lp(t)==null&&e.value)&&(n(Hh(e)?Uh(e.value):e.value),I!==null&&r.add(I)),vf(()=>{var n=t();e===document.activeElement&&r.has(ku)||Hh(e)&&n===Uh(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function Hh(e){var t=e.type;return t===`number`||t===`range`}function Uh(e){return e===``?null:+e}function Wh(e,t){return e===t||e?.[$c]===t}function Gh(e=eu(),t,n,r){var i=Jl.r,a=G;return gf(()=>{var o,s;return vf(()=>{o=s,s=r?.()||[],Lp(()=>{Wh(n(...s),e)||(t(e,...s),o&&Wh(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&Wh(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}function Kh(e=!1){let t=Jl,n=t.l.u;if(!n)return;let r=()=>Rp(t.s);if(e){let e=0,n={},i=lu(()=>{let r=!1,i=t.s;for(let e in i)i[e]!==n[e]&&(n[e]=i[e],r=!0);return r&&e++,e});r=()=>K(i)}n.b.length&&mf(()=>{qh(t,r),Mc(n.b)}),ff(()=>{let e=Lp(()=>n.m.map(jc));return()=>{for(let t of e)typeof t==`function`&&t()}}),n.a.length&&ff(()=>{qh(t,r),Mc(n.a)})}function qh(e,t){if(e.l.s)for(let t of e.l.s)K(t);t()}function Jh(e){var t=td(0);return function(){return arguments.length===1?(R(t,K(t)+1),arguments[0]):(K(t),e())}}var Yh=!1;function Xh(e){var t=Yh;try{return Yh=!1,[e(),Yh]}finally{Yh=t}}var Zh={get(e,t){if(!e.exclude.has(t))return e.props[t]},set(e,t){return!1},getOwnPropertyDescriptor(e,t){if(!e.exclude.has(t)&&t in e.props)return{enumerable:!0,configurable:!0,value:e.props[t]}},has(e,t){return!e.exclude.has(t)&&t in e.props},ownKeys(e){return Reflect.ownKeys(e.props).filter(t=>!e.exclude.has(t))}};function Qh(e,t,n){return new Proxy({props:e,exclude:t},Zh)}var $h={get(e,t){let n=e.props.length;for(;n--;){let r=e.props[n];if(kc(r)&&(r=r()),typeof r==`object`&&r&&t in r)return r[t]}},set(e,t,n){let r=e.props.length;for(;r--;){let i=e.props[r];kc(i)&&(i=i());let a=Cc(i,t);if(a&&a.set)return a.set(n),!0}return!1},getOwnPropertyDescriptor(e,t){let n=e.props.length;for(;n--;){let r=e.props[n];if(kc(r)&&(r=r()),typeof r==`object`&&r&&t in r){let e=Cc(r,t);return e&&!e.configurable&&(e.configurable=!0),e}}},has(e,t){if(t===$c||t===tl)return!1;for(let n of e.props)if(kc(n)&&(n=n()),n!=null&&t in n)return!0;return!1},ownKeys(e){let t=[];for(let n of e.props)if(kc(n)&&(n=n()),n){for(let e in n)t.includes(e)||t.push(e);for(let e of Object.getOwnPropertySymbols(n))t.includes(e)||t.push(e)}return t}};function eg(...e){return new Proxy({props:e},$h)}function tg(e,t,n,r){var i=!Pl||!!(n&2),a=!!(n&8),o=!!(n&16),s=r,c=!0,l=void 0,u=()=>o&&i?(l??=lu(r),K(l)):(c&&(c=!1,s=o?Lp(r):r),s);let d;if(a){var f=$c in e||tl in e;d=Cc(e,t)?.set??(f&&t in e?n=>e[t]=n:void 0)}var p,m=!1;a?[p,m]=Xh(()=>e[t]):p=e[t],p===void 0&&r!==void 0&&(p=u(),d&&(i&&kl(t),d(p)));var h=i?()=>{var n=e[t];return n===void 0?u():(c=!0,n)}:()=>{var n=e[t];return n!==void 0&&(s=void 0),n===void 0?s:n};if(i&&!(n&4))return h;if(d){var g=e.$$legacy;return(function(e,t){return arguments.length>0?((!i||!t||g||m)&&d(t?h():e),e):h()})}var _=!1,v=(n&1?lu:pu)(()=>(_=!1,h()));a&&K(v);var y=G;return(function(e,t){if(arguments.length>0){let n=t?K(v):i&&a?dd(e):e;return R(v,n),_=!0,s!==void 0&&(s=n),e}return zf&&_||y.f&16384?v.v:K(v)})}var ng=`veil-desk-prefs`,rg={theme:`veil`,accent:`veil`,wallpaper:`glow`,clock24:null,clockDate:!0,natural:!1,scroll:1,altMenu:!0,quiet:!1,reduceMotion:!1,taskbar:`center`};function ig(){try{return{...rg,...JSON.parse(localStorage.getItem(ng)??`{}`)}}catch{return{...rg}}}var Q=dd(ig()),ag=new Set;function og(e,t){if(Q[e]!==t){Q[e]=t;try{localStorage.setItem(ng,JSON.stringify(Ll(Q)))}catch{}for(let t of ag)t(e)}}function sg(e){ag.add(e)}var cg=(e,t)=>`${e}:${t}`,lg=class{engine=null;surfs=new Map;wins=new Map;seq=0;order=0;r;hooks;constructor(e,t){this.r=e,this.hooks=t}win(e,t){return this.wins.get(cg(e,t))}adopt(e,t,n,r,i,a){let o=this.surf(-1,e);Object.assign(o,{role:1,root:e,parent:0,x:0,y:0,lw:r,lh:i,tex:a});let s=this.ensureWin(-1,e);return Object.assign(s,{appId:t,title:n,decorated:!0,geo:{x:0,y:0,width:r,height:i},mapped:!0,order:this.order++}),this.hooks.map(s),s}release(e){this.wins.has(e.key)&&(this.wins.delete(e.key),this.hooks.unmap(e),this.surfs.delete(cg(-1,e.surface)))}stack(e){return fe([...this.surfs.values()].filter(t=>t.conn===e.conn&&t.root===e.surface&&t.role!==3&&t.role!==0),e.surface)}surf(e,t){let n=this.surfs.get(cg(e,t));return n||(n={conn:e,surface:t,role:0,root:t,parent:0,z:0,seq:this.seq++,x:0,y:0,lw:0,lh:0,tex:null,swizzle:0,region:null},this.surfs.set(cg(e,t),n)),n}ensureWin(e,t){let n=this.wins.get(cg(e,t));return n||(n={key:cg(e,t),conn:e,surface:t,title:``,appId:``,geo:{x:0,y:0,width:0,height:0},decorated:!1,maximized:!1,fullscreen:!1,minimized:!1,mapped:!1,x:0,y:0,minW:0,minH:0,order:0},this.wins.set(n.key,n)),n}drop(e){let t=this.wins.get(cg(e.conn,e.surface));t&&(this.wins.delete(t.key),t.mapped&&this.hooks.unmap(t)),e.tex&&this.retire(e.tex),this.surfs.delete(cg(e.conn,e.surface))}retire(e){setTimeout(()=>this.r.destroy(e),400)}commit(e){let t=this.surf(e.conn,e.surface);if(Object.assign(t,{role:e.role,root:e.root,parent:e.parent??(e.role===1?0:e.root),z:e.z??0,x:e.x,y:e.y,lw:e.logicalWidth,lh:e.logicalHeight}),e.format===`gpu`?e.image&&(t.tex??=this.r.createTexture(),this.r.upload(t.tex,e.image,!1),t.swizzle=0):e.width>0&&e.height>0&&(t.tex??=this.r.createTexture(),this.r.uploadDamage(t.tex,e.width,e.height,e.pixels,e.damage,e.format===`rgba`?0:e.stride),t.swizzle=e.format===`bgrx`?2:+(e.format===`bgra`)),e.role===1){let t=this.ensureWin(e.conn,e.surface);t.geo=e.geometry.width>0?{...e.geometry}:{x:0,y:0,width:e.logicalWidth,height:e.logicalHeight},t.maximized=e.maximized,t.fullscreen=e.fullscreen,t.minimized=e.minimized,!t.mapped&&e.width>0&&(t.mapped=!0,t.order=this.order++,this.hooks.map(t))}this.hooks.changed(null)}handle(e){switch(e.type){case`surface`:{let t=this.surf(e.conn,e.surface);if(Object.assign(t,{role:e.role,root:e.root,parent:e.parent??t.parent,z:e.z??t.z}),e.role===0){let n=this.wins.get(cg(e.conn,e.surface));n?.mapped&&(n.mapped=!1,this.wins.delete(n.key),this.hooks.unmap(n)),t.tex&&=(this.retire(t.tex),null)}this.hooks.changed(null);break}case`commit`:this.commit(e);break;case`destroy`:{let t=this.surfs.get(cg(e.conn,e.surface));t&&this.drop(t),this.hooks.changed(null);break}case`position`:{let t=this.surfs.get(cg(e.conn,e.surface));t&&Object.assign(t,{x:e.x,y:e.y,...e.z===void 0?{}:{z:e.z}}),this.hooks.changed(null);break}case`disconnect`:for(let t of[...this.surfs.values()])t.conn===e.conn&&this.drop(t);this.hooks.changed(null);break;case`close`:for(let e of[...this.surfs.values()])this.drop(e);this.hooks.changed(null);break;case`title`:{let t=this.ensureWin(e.conn,e.surface);t.title=e.title,this.hooks.changed(t);break}case`app-id`:{let t=this.ensureWin(e.conn,e.surface);t.appId=e.appId,this.hooks.changed(t);break}case`decoration`:{let t=this.ensureWin(e.conn,e.surface);t.decorated=e.decorated,this.hooks.changed(t);break}case`size-limits`:{let t=this.ensureWin(e.conn,e.surface);t.minW=e.minW,t.minH=e.minH;break}case`input-region`:{let t=this.surf(e.conn,e.surface);t.region=e.region;break}case`move`:{let t=this.wins.get(cg(e.conn,e.surface));t&&this.hooks.move(t);break}case`resize`:{let t=this.wins.get(cg(e.conn,e.surface));t&&this.hooks.resize(t,e.edges);break}case`maximize`:{let t=this.wins.get(cg(e.conn,e.surface));t&&(t.maximized=e.maximized,this.hooks.maximize(t,e.maximized));break}case`fullscreen`:{let t=this.wins.get(cg(e.conn,e.surface));t&&(t.fullscreen=e.fullscreen,this.hooks.fullscreen(t,e.fullscreen));break}case`minimize`:{let t=this.wins.get(cg(e.conn,e.surface));t&&(t.minimized=e.minimized,this.hooks.minimize(t,e.minimized));break}case`cursor`:this.hooks.cursor(e.surface?`default`:e.cursor||`default`)}}},ug=[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`}]],dg=[[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`}],[`path`,{d:`M14 4v4`}],[`path`,{d:`M18 4v4`}],[`path`,{d:`M2 8h20`}]],fg=[[`rect`,{width:`20`,height:`5`,x:`2`,y:`3`,rx:`1`}],[`path`,{d:`M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`}],[`path`,{d:`M10 12h4`}]],pg=[[`rect`,{width:`16`,height:`20`,x:`4`,y:`2`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`6`,y2:`6`}],[`line`,{x1:`16`,x2:`16`,y1:`14`,y2:`18`}],[`path`,{d:`M16 10h.01`}],[`path`,{d:`M12 10h.01`}],[`path`,{d:`M8 10h.01`}],[`path`,{d:`M12 14h.01`}],[`path`,{d:`M8 14h.01`}],[`path`,{d:`M12 18h.01`}],[`path`,{d:`M8 18h.01`}]],mg=[[`path`,{d:`M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z`}],[`circle`,{cx:`12`,cy:`12`,r:`10`}]],hg=[[`path`,{d:`m16 18 6-6-6-6`}],[`path`,{d:`m8 6-6 6 6 6`}]],gg=[[`path`,{d:`M12 20v2`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M17 20v2`}],[`path`,{d:`M17 2v2`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M2 17h2`}],[`path`,{d:`M2 7h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`M20 17h2`}],[`path`,{d:`M20 7h2`}],[`path`,{d:`M7 20v2`}],[`path`,{d:`M7 2v2`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`}]],_g=[[`path`,{d:`M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19`}],[`circle`,{cx:`18`,cy:`16`,r:`3`}],[`circle`,{cx:`6`,cy:`19`,r:`3`}]],vg=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],yg=[[`path`,{d:`M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`}],[`path`,{d:`M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z`}]],bg=[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`}],[`path`,{d:`M10 9H8`}],[`path`,{d:`M16 13H8`}],[`path`,{d:`M16 17H8`}]],xg=[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`}]],Sg=[[`line`,{x1:`6`,x2:`10`,y1:`11`,y2:`11`}],[`line`,{x1:`8`,x2:`8`,y1:`9`,y2:`13`}],[`line`,{x1:`15`,x2:`15.01`,y1:`12`,y2:`12`}],[`line`,{x1:`18`,x2:`18.01`,y1:`10`,y2:`10`}],[`path`,{d:`M17.32 5H6.68a4 4 0 0 0-3.978 3.59q-.008.077-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5`}]],Cg=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`}],[`path`,{d:`M2 12h20`}]],wg=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`}]],Tg=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`m21 3-7 7`}],[`path`,{d:`m3 21 7-7`}],[`path`,{d:`M9 21H3v-6`}]],Eg=[[`path`,{d:`m14 10 7-7`}],[`path`,{d:`M20 10h-6V4`}],[`path`,{d:`m3 21 7-7`}],[`path`,{d:`M4 14h6v6`}]],Dg=[[`path`,{d:`M5 12h14`}]],Og=[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]],kg=[[`path`,{d:`M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z`}],[`circle`,{cx:`13.5`,cy:`6.5`,r:`.5`,fill:`currentColor`}],[`circle`,{cx:`17.5`,cy:`10.5`,r:`.5`,fill:`currentColor`}],[`circle`,{cx:`6.5`,cy:`12.5`,r:`.5`,fill:`currentColor`}],[`circle`,{cx:`8.5`,cy:`7.5`,r:`.5`,fill:`currentColor`}]],Ag=[[`path`,{d:`M12 17v5`}],[`path`,{d:`M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89`}],[`path`,{d:`m2 2 20 20`}],[`path`,{d:`M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11`}]],jg=[[`path`,{d:`M12 17v5`}],[`path`,{d:`M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z`}]],Mg=[[`path`,{d:`M5 12h14`}],[`path`,{d:`M12 5v14`}]],Ng=[[`path`,{d:`M12 2v10`}],[`path`,{d:`M18.4 6.6a9 9 0 1 1-12.77.04`}]],Pg=[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}],[`path`,{d:`M3 3v5h5`}]],Fg=[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],Ig=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}],[`line`,{x1:`3`,x2:`21`,y1:`9`,y2:`9`}],[`line`,{x1:`3`,x2:`21`,y1:`15`,y2:`15`}],[`line`,{x1:`9`,x2:`9`,y1:`9`,y2:`21`}],[`line`,{x1:`15`,x2:`15`,y1:`9`,y2:`21`}]],Lg=[[`path`,{d:`M16 10a4 4 0 0 1-8 0`}],[`path`,{d:`M3.103 6.034h17.794`}],[`path`,{d:`M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`}]],Rg=[[`path`,{d:`m7 11 2-2-2-2`}],[`path`,{d:`M11 13h4`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}]],zg=[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`}]],Bg=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Vg={"veil-store":Lg,"veil-settings":Fg},Hg={"veil-store":[`#6b9bff`,`#3d6be6`],"veil-settings":[`#8a8f9c`,`#5b606c`]},Ug=[[`WebBrowser`,Cg],[`FileManager`,xg],[`TerminalEmulator`,Rg],[`TextEditor`,yg],[`Calculator`,pg],[`Monitor`,ug],[`Archiving`,fg],[`Spreadsheet`,Ig],[`WordProcessor`,bg],[`Player`,mg],[`Viewer`,wg],[`IDE`,hg]],Wg={Internet:Cg,Development:hg,Graphics:kg,Multimedia:_g,Office:bg,Games:Sg,System:gg,Utilities:zg};function Gg(e){return!!e&&e.id in Vg}function Kg(e){if(e&&Vg[e.id])return Vg[e.id];if(e?.terminal)return Rg;for(let[t,n]of Ug)if(e?.categories.includes(t))return n;return Wg[e?Ws(e):``]??dg}var qg=e=>e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`);function Jg(e){return e.map(([e,t])=>`<${e} ${Object.entries(t).map(([e,t])=>`${e}="${qg(String(t))}"`).join(` `)}/>`).join(``)}function Yg(e,t=24,n=1.75){return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round">${Jg(e)}</svg>`}function Xg(e,t,n){return`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${n?.[0]??(t?`#2c2c2c`:`#ffffff`)}"/><stop offset="1" stop-color="${n?.[1]??(t?`#1a1a1a`:`#e9e9ec`)}"/></linearGradient></defs>
<rect x="4" y="4" width="56" height="56" rx="15" fill="url(#g)"/>
<rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="${n?`rgba(255,255,255,0.18)`:t?`rgba(255,255,255,0.10)`:`rgba(0,0,0,0.10)`}"/>
<g transform="translate(16 16) scale(1.3333)" fill="none" stroke="${n||t?`#f2f2f2`:`#18181b`}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${Jg(e)}</g>
</svg>`}var Zg=new Map;function Qg(e,t){let n=`${e?.id??``}|${t}`,r=Zg.get(n);return r||(r=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(Xg(Kg(e),t,e?Hg[e.id]:void 0))}`,Zg.set(n,r)),r}async function $g(e,t,n){let r=new Image(n,n);return r.src=Qg(e,t),await r.decode(),createImageBitmap(r,{resizeWidth:n,resizeHeight:n})}var e_=new WeakMap;async function t_(e){let t=e_.get(e);if(t)return t;let n=new OffscreenCanvas(e.width,e.height);return n.getContext(`2d`).drawImage(e,0,0),t=URL.createObjectURL(await n.convertToBlob({type:`image/png`})),e_.set(e,t),t}var $=dd({kiosk:!1,hidden:!1,dock:[],apps:[],pins:[],launcher:!1,quick:!1,calendar:!1,menu:null,toasts:[],sheet:null,settingsPage:`home`,user:`user`,fullName:``,online:!0,host:!1,hostFull:!1,updates:0,busy:0,clock:Date.now(),info:{cpus:1,memMiB:0,isolated:!1,saved:!1,cli:!1},missed:[]}),n_={exec:null};async function r_(e,t={}){if(!n_.exec)throw Error(`VeilOS is still starting`);let n=await n_.exec(`sh`,[`-c`,`export PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin; [ -n "$HOME" ] && [ "$HOME" != / ] || export HOME="$(getent passwd "$(id -u)" | cut -d: -f6)"
`+e,`sh`,...t.args??[]],{user:t.root?0:1e3,input:t.input});if(n.exitCode!==0)throw Error((n.stderr||n.stdout).trim()||`exit ${n.exitCode}`);return n.stdout.trim()}var i_={start(){},activate(){},focusWin(){},closeWin(){},pin(){},movePin(){},showDesktop(){},power(){},host(){},refocus(){},search:()=>[],openStore(){},resetPins(){},entryMenu(){}},a_=0;function o_(e){$.menu={...e,key:++a_}}var s_=0;function c_(e,t=!1){let n=++s_;t?$.missed=[...$.missed.slice(-19),{...e,id:n}]:($.toasts=[...$.toasts.slice(-3),{...e,id:n,until:Date.now()+(e.ms??5e3)}],setTimeout(()=>{$.toasts=$.toasts.filter(e=>e.id!==n)},e.ms??5e3))}function l_(){$.launcher=!1,$.quick=!1,$.calendar=!1,$.menu=null}var u_=40,d_=12,f_=6,p_={0:272,1:274,2:273,3:275,4:276},m_=`veil-desk-pins`,h_=[`chromium`,`thunar`,`foot`,`org.xfce.mousepad`,`veil-store`,`veil-settings`],g_=e=>Yg(e,16),__=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h,v_=()=>Math.floor(performance.now()),y_=e=>1-(1-Math.min(1,Math.max(0,e)))**3,b_=240,x_=170,S_=280,C_=140,w_=280,T_=class{scene;engine=null;get apps(){return[...this.guestApps,...[...this.shellApps.values()].map(e=>e.app),...this.sheets.keys()]}set apps(e){this.guestApps=e,this.redraw()}guestApps=[];shellApps=new Map;sheets=new Map;shellWins=new Map;shellSeq=0;icons=new Map;online=!0;userName=`user`;kiosk=!1;hostFull=!1;W=0;H=0;dpr=1;dirty=!0;z=[];focus=null;wall=null;switchLayer;titles=new Map;hover=``;ptr={x:-1,y:-1};entered=null;grab=null;drag=null;snap=null;saved=new Map;tiled=new Map;sentPos=new Map;fade=new Map;switcher=null;ghosts=[];minAnim=new Map;morphs=new Map;shown=new Map;launching=new Map;iconUrls=new Map;veilBitmaps=new Map;veilPending=new Set;syncQueued=!1;switchT0=0;alt={down:!1,sent:!1,used:!1};keysSent=new Map;pins;lastClick={t:0,key:``};cursor=`default`;r;canvas;hooks;constructor(e,t,n){this.r=e,this.canvas=t,this.hooks=n,this.switchLayer=new sc(e),this.pins=JSON.parse(localStorage.getItem(m_)??`null`)??h_,$.pins=this.pins,sg(e=>{e===`wallpaper`&&this.paintWall(),this.redraw()}),this.wire(),this.scene=new lg(e,{map:e=>this.mapped(e),unmap:e=>this.unmapped(e),changed:e=>{e&&this.titles.get(e.key)&&(this.titles.get(e.key).dirty=!0),this.sync(),this.dirty=!0},move:e=>this.beginMove(e,!0),resize:(e,t)=>this.beginResize(e,t),maximize:(e,t)=>this.maximized(e,t),fullscreen:(e,t)=>{this.morph(e,t?`full`:`unfull`),t?(this.saveRect(e),this.place(e)):this.restoreRect(e),this.dirty=!0,this.sync()},minimize:(e,t)=>{this.minAnim.set(e.key,{t0:performance.now(),on:t}),t&&this.focus===e&&this.focusTop(e),t||this.raise(e),this.dirty=!0,this.sync()},cursor:e=>this.setCursor(e)}),this.listen(),setInterval(()=>{$.clock=Date.now()},5e3)}work(){return{x:0,y:0,w:this.W,h:this.H-(this.kiosk?0:52)}}frame(e){let t=e.decorated&&!e.fullscreen?u_:0;return{x:e.x,y:e.y-t,w:e.geo.width,h:e.geo.height+t}}morph(e,t){let n=this.shown.get(e.key);n&&this.drag?.win!==e&&!e.minimized&&this.z.includes(e)&&(this.morphs.set(e.key,{from:n.f,gw:n.gw,gh:n.gh,req:performance.now(),t0:null,full:t===`full`,unfull:t===`unfull`}),this.dirty=!0)}maximized(e,t){if(this.morph(e),t?this.saveRect(e):this.restoreRect(e),this.place(e),e.conn<0&&t){let t=this.work();this.shellResize(e,t.w,t.h-u_)}}wmMaximize(e,t){e.conn>=0?this.engine?.setMaximized(e.conn,e.surface,t):e.maximized!==t&&(e.maximized=t,this.maximized(e,t))}wmMinimize(e,t){e.conn>=0?this.engine?.setMinimized(e.conn,e.surface,t):e.minimized!==t&&(e.minimized=t,this.minAnim.set(e.key,{t0:performance.now(),on:t}),t&&this.focus===e&&this.focusTop(e),t||this.raise(e),this.redraw())}wmResize(e,t,n){e.conn>=0?this.engine?.requestResize(e.conn,e.surface,t,n):this.shellResize(e,t,n)}wmTiled(e,t,n=0,r=0){e.conn>=0?this.engine?.setTiled(e.conn,e.surface,t,n,r):t&&this.shellResize(e,n,r)}addShellApp(e,t,n){this.shellApps.set(e.id,{app:e,make:n}),this.icons.set(e.icon,t),this.redraw()}openShell(e){let t=[...this.shellWins.values()].find(t=>t.win.appId===e);if(t)return this.setFocus(t.win),t.app;let n=this.shellApps.get(e);if(!n)return null;let r=n.make(),i=new sc(this.r),a=this.work(),o=Math.min(r.size.w,a.w-40),s=Math.min(r.size.h,a.h-u_-40);i.size(o,s,this.dpr);let c=null;return r.invalidate=()=>{if(i.dirty=!0,this.dirty=!0,c&&c.title!==r.title()){c.title=r.title();let e=this.titles.get(c.key);e&&(e.dirty=!0),this.sync()}},c=this.scene.adopt(++this.shellSeq,e,r.title(),o,s,i.tex),c.minW=r.size.minW,c.minH=r.size.minH,this.shellWins.set(c.key,{app:r,win:c,layer:i}),r}shellResize(e,t,n){let r=this.shellWins.get(e.key);if(!r)return;t=Math.round(Math.max(t,e.minW)),n=Math.round(Math.max(n,e.minH)),e.geo={x:0,y:0,width:t,height:n};let i=this.scene.surfs.get(`${e.conn}:${e.surface}`);i&&(i.lw=t,i.lh=n),r.layer.size(t,n,this.dpr);let a=this.titles.get(e.key);a&&(a.dirty=!0),this.redraw()}shellClose(e){let t=this.shellWins.get(e.key);t&&(this.shellWins.delete(e.key),this.scene.release(e),t.app.closed?.(),setTimeout(()=>t.layer.destroy(),400))}resize(){this.dpr=Math.min(devicePixelRatio||1,2),this.W=innerWidth,this.H=innerHeight,this.r.resize(Math.round(this.W*this.dpr),Math.round(this.H*this.dpr)),this.paintWall(),this.output();for(let e of this.z)(e.maximized||this.tiled.get(e.key))&&this.place(e);for(let e of this.shellWins.values())e.win.maximized&&this.shellResize(e.win,this.W,this.H-52-u_),e.layer.size(e.win.geo.width,e.win.geo.height,this.dpr);this.dirty=!0}output(){let e=this.engine;if(!e)return;e.setScale(Math.max(1,Math.round(this.dpr)),Math.round(this.dpr*120)),e.setOutput(this.W,this.H);let t=this.kiosk?0:52;e.setBounds(this.W,this.H-t,this.W,this.H-t-u_)}mapped(e){let t=this.work(),n=e.decorated?u_:0,r=this.z.length%8;e.x=Math.round(t.x+Math.max(0,(t.w-e.geo.width)/2)+(r-3)*26),e.y=Math.round(t.y+n+Math.max(0,(t.h-n-e.geo.height)/2)+(r-3)*26),e.x=Math.max(t.x,Math.min(e.x,t.x+t.w-Math.min(e.geo.width,t.w))),e.y=Math.max(t.y+n,Math.min(e.y,t.y+t.h-Math.min(e.geo.height,t.h-n))),(e.geo.width>t.w||e.geo.height+n>t.h)&&this.wmResize(e,Math.min(e.geo.width,t.w-40),Math.min(e.geo.height,t.h-n-40)),e.maximized&&this.place(e),this.z.push(e),this.fade.set(e.key,performance.now()),this.setFocus(e);let i=tc(this.apps,e.appId);i&&this.launching.delete(i.id)&&this.updateCursor(),this.sync(),this.dirty=!0,this.kiosk&&(e.fullscreen?this.place(e):this.engine?.setFullscreen(e.conn,e.surface,!0))}unmapped(e){let t=this.z.includes(e)&&!e.minimized;this.z=this.z.filter(t=>t!==e);let n=this.titles.get(e.key)??null;if(t){let t=e.x-e.geo.x,r=e.y-e.geo.y,i=e.decorated&&!e.fullscreen;this.ghosts.push({t0:performance.now(),frame:this.frame(e),title:i?n:null,rad:e.maximized||e.fullscreen||this.tiled.get(e.key)?0:d_,parts:this.scene.stack(e).filter(e=>e.tex&&e.lw).map(n=>({tex:n.tex,x:t+n.x,y:r+n.y,w:n.lw,h:n.lh,swizzle:n.swizzle,root:n.surface===e.surface&&i}))}),i||n?.destroy()}else n?.destroy();this.titles.delete(e.key),this.minAnim.delete(e.key),this.morphs.delete(e.key),this.shown.delete(e.key),this.saved.delete(e.key),this.tiled.delete(e.key),this.sentPos.delete(e.key),this.drag?.win===e&&(this.drag=null),this.grab?.surf.conn===e.conn&&this.grab.surf.root===e.surface&&(this.grab=null),this.entered?.conn===e.conn&&this.entered.root===e.surface&&(this.entered=null),this.focus===e&&(this.focus=null,this.focusTop()),this.sync(),this.dirty=!0,this.kiosk&&!this.z.length&&setTimeout(()=>{this.z.length||this.hooks.run(`foot`,!1)},400)}place(e){let t=this.work(),n=e.decorated?u_:0;if(e.fullscreen)e.x=0,e.y=0;else if(e.maximized)e.x=t.x,e.y=t.y+n;else{let r=this.tiled.get(e.key)??0;r&4?(e.x=t.x,e.y=t.y+n):r&8&&(e.x=t.x+Math.floor(t.w/2),e.y=t.y+n)}this.dirty=!0}saveRect(e){this.saved.has(e.key)||this.saved.set(e.key,{x:e.x,y:e.y,w:e.geo.width,h:e.geo.height})}restoreRect(e){let t=this.saved.get(e.key);this.saved.delete(e.key),t&&(e.x=t.x,e.y=t.y,this.wmResize(e,t.w,t.h))}raise(e){this.z=[...this.z.filter(t=>t!==e),e],this.dirty=!0}setFocus(e){let t=this.engine,n=this.focus;if(n===e)e&&this.raise(e);else{for(let[e,n]of this.keysSent)t?.key(n,v_(),e,!1);this.keysSent.clear(),this.alt.sent=!1,n&&n.conn>=0&&(!e||n.conn!==e.conn)&&t?.keyboardLeave(n.conn),this.focus=e,e&&(e.minimized&&this.wmMinimize(e,!1),this.raise(e),e.conn>=0&&t?.keyboardEnter(e.conn,e.surface));for(let e of this.titles.values())e.dirty=!0;this.sync(),this.dirty=!0}}focusTop(e){let t=[...this.z].reverse().find(t=>t!==e&&!t.minimized);this.setFocus(t??null)}minimize(e){this.wmMinimize(e,!0)}toggleMax(e){this.wmMaximize(e,!e.maximized)}close(e){e.conn<0?this.shellClose(e):this.engine?.close(e.conn,e.surface)}tile(e,t){e.maximized&&this.wmMaximize(e,!1);let n=this.work();if(this.morph(e),!t){this.tiled.delete(e.key),this.wmTiled(e,0),this.restoreRect(e);return}this.saveRect(e),this.tiled.set(e.key,t);let r=e.decorated?u_:0,i=Math.floor(n.w/2);this.wmTiled(e,t,t&8?n.w-i:i,n.h-r),this.place(e)}beginMove(e,t){t&&this.grab&&(this.leave(this.grab.surf),this.grab=null,this.entered=null),e.fullscreen||(this.drag={kind:`move`,win:e,dx:this.ptr.x-e.x,dy:this.ptr.y-e.y,moved:!1},this.setCursor(`grabbing`))}beginResize(e,t){this.grab&&(this.leave(this.grab.surf),this.grab=null,this.entered=null),e.maximized||e.fullscreen||!t||(this.tiled.get(e.key)&&(this.tiled.delete(e.key),this.saved.delete(e.key),this.wmTiled(e,0)),this.drag={kind:`resize`,win:e,edges:t,sx:this.ptr.x,sy:this.ptr.y,w:e.geo.width,h:e.geo.height,right:e.x+e.geo.width,bottom:e.y+e.geo.height})}dragTo(e,t){let n=this.drag,r=n.win,i=this.work();if(n.kind===`move`){if(!n.moved&&Math.hypot(e-(r.x+n.dx),t-(r.y+n.dy))<4)return;if(!n.moved&&(n.moved=!0,r.maximized||this.tiled.get(r.key))){let t=this.saved.get(r.key),i=(e-r.x)/Math.max(1,r.geo.width);r.maximized&&this.wmMaximize(r,!1),this.tiled.get(r.key)&&(this.tiled.delete(r.key),this.wmTiled(r,0),this.restoreRect(r)),this.saved.delete(r.key);let a=t?.w??r.geo.width;n.dx=Math.round(i*a)}r.x=Math.round(e-n.dx),r.y=Math.round(Math.max(i.y+(r.decorated?u_:0),Math.min(t-n.dy,i.y+i.h-24)));let a=Math.floor(i.w/2);this.snap=t<=i.y+2?{rect:{...i},edges:-1}:e<=i.x+2?{rect:{x:i.x,y:i.y,w:a,h:i.h},edges:7}:e>=i.x+i.w-3?{rect:{x:i.x+a,y:i.y,w:i.w-a,h:i.h},edges:11}:null}else{let i=n.w,a=n.h;n.edges&8&&(i=n.w+(e-n.sx)),n.edges&4&&(i=n.w-(e-n.sx)),n.edges&2&&(a=n.h+(t-n.sy)),n.edges&1&&(a=n.h-(t-n.sy)),i=Math.max(i,r.minW||160,120),a=Math.max(a,r.minH||80,60),this.wmResize(r,Math.round(i),Math.round(a))}this.dirty=!0}endDrag(){let e=this.drag;this.drag=null,e?.kind===`move`&&this.snap&&(this.snap.edges===-1?(this.saveRect(e.win),this.wmMaximize(e.win,!0)):this.tile(e.win,this.snap.edges)),this.snap=null,this.setCursor(`default`),this.dirty=!0}entries(){let e=[],t=new Map;for(let n of this.pins){let r=this.apps.find(e=>e.id===n);if(!r)continue;let i={key:r.id,app:r,wins:[],title:r.name};t.set(r.id,i),e.push(i)}for(let n of[...this.scene.wins.values()].filter(e=>e.mapped).sort((e,t)=>e.order-t.order)){let r=tc(this.apps,n.appId),i=r?.id??`w:${n.appId||n.key}`,a=t.get(i);a||(a={key:i,app:r,wins:[],title:r?.name??(n.title||n.appId||`Window`)},t.set(i,a),e.push(a)),a.wins.push(n)}for(let{app:n}of this.launching.values()){if(t.has(n.id))continue;let r={key:n.id,app:n,wins:[],title:n.name};t.set(n.id,r),e.push(r)}return e}iconFor(e){if(!e)return null;let t=this.icons.get(e.icon)??null;return!Gg(e)&&t?t:this.veilBitmaps.get(e.id)||(this.veilPending.has(e.id)||(this.veilPending.add(e.id),$g(e,A.dark,64).then(t=>{this.veilPending.delete(e.id),this.veilBitmaps.set(e.id,t);for(let e of this.titles.values())e.dirty=!0;this.redraw()})),t)}activate(e){if(this.toggleMenu(!1),!e.wins.length){e.app&&!this.launching.has(e.app.id)&&this.start(e.app);return}let t=[...this.z].reverse().find(t=>e.wins.includes(t));if(e.wins.length===1&&t&&this.focus===t&&!t.minimized)this.minimize(t);else if(this.focus&&e.wins.includes(this.focus)&&e.wins.length>1){let t=e.wins.indexOf(this.focus);this.setFocus(e.wins[(t+1)%e.wins.length])}else this.setFocus(t??e.wins[0])}start(e){if(l_(),this.shellApps.has(e.id)){this.openShell(e.id);return}let t=this.sheets.get(e);if(t){$.sheet=t,this.sync();return}let n=performance.now();this.launching.set(e.id,{app:e,t0:n}),setTimeout(()=>{this.launching.get(e.id)?.t0===n&&(this.launching.delete(e.id),this.updateCursor(),this.redraw())},3e4),this.updateCursor(),this.redraw(),this.hooks.launch(e)}savePins(){localStorage.setItem(m_,JSON.stringify(this.pins))}render(e){let t=this.engine;if(this.drag?.kind===`resize`){let e=this.drag;e.edges&4&&(e.win.x=e.right-e.win.geo.width),e.edges&1&&(e.win.y=e.bottom-e.win.geo.height)}for(let e of this.z){let n=`${e.x},${e.y}`;t&&e.conn>=0&&this.sentPos.get(e.key)!==n&&(this.sentPos.set(e.key,n),t.setWindowPosition(e.conn,e.surface,e.x,e.y))}let n=this.launching.size>0;for(let[t,r]of this.fade)e-r>b_?this.fade.delete(t):n=!0;for(let[t,r]of this.minAnim)e-r.t0>S_?this.minAnim.delete(t):n=!0;this.ghosts=this.ghosts.filter(t=>e-t.t0<=x_?n=!0:(t.title?.destroy(),!1)),this.switcher&&e-this.switchT0<C_&&(n=!0);for(let[t,r]of this.morphs){let i=this.scene.wins.get(t);i?(r.t0===null&&(Math.abs(i.geo.width-r.gw)>1||Math.abs(i.geo.height-r.gh)>1||e-r.req>450)&&(r.t0=e),r.t0!==null&&e-r.t0>w_?this.morphs.delete(t):n=!0):this.morphs.delete(t)}for(let t of this.shellWins.values())(!t.win.minimized||this.minAnim.has(t.win.key))&&(t.app.animating(e)&&(t.layer.dirty=!0,n=!0),t.layer.dirty&&(t.layer.update(n=>t.app.draw(n,t.win.geo.width,t.win.geo.height,e)),this.dirty=!0));if(!this.dirty&&!n)return;this.dirty=!1;let r=this.r,i=this.dpr;r.begin(.047,.051,.07),this.wall&&r.image(this.wall,0,0,this.W*i,this.H*i);let a=[...this.z].reverse().find(e=>e.fullscreen&&!e.minimized),o=t=>t?t.t0===null?0:y_((e-t.t0)/w_):1;for(let t of this.z){if(t.minimized&&!this.minAnim.get(t.key)?.on||t===a)continue;let n=this.morphs.get(t.key);n?.unfull&&r.fill(0,0,this.W*i,this.H*i,0,[0,0,0,1-o(n)]),this.drawWindow(t,e)}for(let t of this.ghosts)this.drawGhost(t,e);if(this.snap){let e=this.snap.rect;r.fill((e.x+8)*i,(e.y+8)*i,(e.w-16)*i,(e.h-16)*i,16*i,rc(A.accent,.1),1.5*i,rc(A.accent,.45))}let s=!!a&&this.focus===a&&!this.switcher;if($.hidden!==s&&($.hidden=s),a){let t=this.morphs.get(a.key),n=t?.full?o(t):1;r.fill(0,0,this.W*i,this.H*i,0,[0,0,0,n]),this.drawWindow(a,e)}this.switcher&&this.drawSwitcher()}motion(e,t){let n=this.frame(e),r=this.morphs.get(e.key);if(r){if(r.t0===null)return{tx:r.from.x-e.x,ty:r.from.y+(r.from.h-r.gh)-e.y,sx:1,sy:1,a:1};let i=y_((t-r.t0)/w_),a=r.from.x+(n.x-r.from.x)*i,o=r.from.y+(n.y-r.from.y)*i,s=(r.from.w+(n.w-r.from.w)*i)/Math.max(1,n.w),c=(r.from.h+(n.h-r.from.h)*i)/Math.max(1,n.h);return{tx:a-n.x*s,ty:o-n.y*c,sx:s,sy:c,a:1}}let i=(e,t,n,r)=>({tx:e*(1-n),ty:t*(1-n),sx:n,sy:n,a:r}),a=this.minAnim.get(e.key);if(a){let n=this.entries().find(t=>t.wins.includes(e)),r=n?i_.entryRect?.(n.key):null,o=y_((t-a.t0)/S_),s=a.on?o:1-o;return i(r?r.x+r.width/2:this.W/2,r?r.y:this.H,1-.85*s,1-s)}let o=this.fade.get(e.key);if(o!==void 0){let e=y_((t-o)/b_);return i(n.x+n.w/2,n.y+n.h/2,.94+.06*e,e)}return{tx:0,ty:0,sx:1,sy:1,a:1}}drawWindow(e,t){let n=this.r,r=this.motion(e,t),i=this.dpr,a=e=>(r.tx+e*r.sx)*i,o=e=>(r.ty+e*r.sy)*i,s=i*r.sx,c=i*r.sy,l=i*Math.min(r.sx,r.sy),u=r.a,d=this.frame(e);this.shown.set(e.key,{f:{x:r.tx+d.x*r.sx,y:r.ty+d.y*r.sy,w:d.w*r.sx,h:d.h*r.sy},gw:e.geo.width,gh:e.geo.height});let f=e.decorated&&!e.fullscreen,p=e.maximized||e.fullscreen||!!this.tiled.get(e.key),m=p?0:d_;if(f){n.drawShadow(a(d.x),o(d.y),d.w*s,d.h*c,m*l,(this.focus===e?28:16)*l,(this.focus===e?.5:.32)*u,8*l);let t=this.titles.get(e.key);t||(t=new sc(n),this.titles.set(e.key,t)),t.size(d.w,u_,i),t.update(t=>this.drawTitle(t,e,d.w,m)),n.image(t.tex,a(d.x),o(d.y),d.w*s,u_*c,{alpha:u})}else!e.fullscreen&&e.geo.x===0&&e.geo.y===0&&n.drawShadow(a(e.x),o(e.y),e.geo.width*s,e.geo.height*c,(p?0:6)*l,(this.focus===e?24:14)*l,(this.focus===e?.45:.3)*u,6*l);let h=e.x-e.geo.x,g=e.y-e.geo.y;for(let t of this.scene.stack(e)){if(!t.tex||!t.lw)continue;let r=t.surface===e.surface;n.image(t.tex,a(h+t.x),o(g+t.y),t.lw*s,t.lh*c,{alpha:u,swizzle:t.swizzle,radius:r&&f?m*l:0,bottomOnly:r&&f})}}drawGhost(e,t){let n=this.r,r=y_((t-e.t0)/x_),i=1-.04*r,a=1-r,o=e.frame,s=o.x+o.w/2,c=o.y+o.h/2,l=this.dpr,u=l*i,d=e=>(s+(e-s)*i)*l,f=e=>(c+(e-c)*i)*l;e.title&&(n.drawShadow(d(o.x),f(o.y),o.w*u,o.h*u,e.rad*u,16*u,.32*a,8*u),n.image(e.title.tex,d(o.x),f(o.y),o.w*u,u_*u,{alpha:a}));for(let t of e.parts)n.image(t.tex,d(t.x),f(t.y),t.w*u,t.h*u,{alpha:a,swizzle:t.swizzle,radius:t.root?e.rad*u:0,bottomOnly:t.root})}drawTitle(e,t,n,r){let i=this.focus===t;e.fillStyle=i?A.surface2:A.surface,e.beginPath(),e.roundRect(0,0,n,u_,[r,r,0,0]),e.fill(),e.fillStyle=A.line,e.fillRect(0,39,n,1);let a=tc(this.apps,t.appId),o=this.iconFor(a),s=13;o&&(e.drawImage(o,s,9,22,22),s+=30),e.font=j(13,i?600:500),e.fillStyle=i?A.text:A.muted,e.fillText(oc(e,t.title||a?.name||``,n-s-108-16),s,20.5),[[`min`,`min`],[`max`,t.maximized?`restore`:`max`],[`close`,`close`]].forEach(([r,a],o)=>{let s=n-10-(3-o)*36+18,c=this.hover===`t:${t.key}:${r}`;c&&(e.fillStyle=r===`close`?A.danger:A.press,e.beginPath(),e.arc(s,u_/2,13,0,Math.PI*2),e.fill()),e.strokeStyle=c&&r===`close`?`#fff`:i?A.text:A.muted,ac(e,a,s-8,u_/2-8,16)})}drawSwitcher(){let e=this.switcher,t=this.r,n=this.dpr,r=e.list.length,i=Math.min(200,(this.W-80)/Math.max(1,r)),a=i*.62,o=i*r+24,s=a+60,c=(this.W-o)/2,l=(this.H-s)/2,u=y_((performance.now()-this.switchT0)/C_);t.drawShadow(c*n,l*n,o*n,s*n,16*n,40*n,.6*u,10*n),t.fill(c*n,l*n,o*n,s*n,16*n,rc(A.surface,.97*u),1*n,rc(A.dark?`#ffffff`:`#000000`,.1*u)),e.list.forEach((r,o)=>{let d=c+12+o*i;o===e.i&&t.fill((d+4)*n,(l+10)*n,(i-8)*n,(s-20)*n,12*n,rc(A.accent,.12*u),1.5*n,rc(A.accent,.5*u));let f=this.scene.surfs.get(`${r.conn}:${r.surface}`);if(f?.tex&&f.lw){let e=r.geo.x,o=r.geo.y,s=r.geo.width||f.lw,c=r.geo.height||f.lh,p=Math.min((i-28)/s,(a-10)/c),m=s*p,h=c*p,g=[e/f.lw,o/f.lh,(e+s)/f.lw,(o+c)/f.lh];t.image(f.tex,(d+(i-m)/2)*n,(l+18+(a-10-h)/2)*n,m*n,h*n,{swizzle:f.swizzle,radius:6*n,uv:g,alpha:u})}}),this.switchLayer.size(o,s,n),this.switchLayer.dirty=!0,this.switchLayer.update(t=>{t.font=j(12.5,500),t.textAlign=`center`,e.list.forEach((n,r)=>{t.fillStyle=r===e.i?A.text:A.muted,t.fillText(oc(t,n.title||n.appId||`Window`,i-20),12+r*i+i/2,s-22)})}),t.image(this.switchLayer.tex,c*n,l*n,o*n,s*n,{alpha:u})}redraw(){this.sync(),this.dirty=!0}toggleMenu(e=!$.launcher){this.kiosk||(l_(),$.launcher=e,e||this.canvas.focus())}showDesktop(){let e=this.z.filter(e=>!e.minimized);if(e.length)for(let t of e)this.minimize(t);else for(let e of this.z)this.wmMinimize(e,!1)}setPin(e,t){this.pins=t?this.pins.includes(e)?this.pins:[...this.pins,e]:this.pins.filter(t=>t!==e),$.pins=this.pins,this.savePins(),this.sync()}entryMenu(e,t,n,r){let i=!!e.app&&this.pins.includes(e.app.id),a=[];if(e.wins.length>1){a.push({heading:`Windows`});for(let t of e.wins)a.push({label:t.title||e.title,icon:g_(dg),checked:this.focus===t,action:()=>this.setFocus(t)});a.push({sep:!0})}if(e.app&&a.push({label:e.wins.length?`New window`:`Open ${e.app.name}`,icon:g_(Mg),action:()=>this.start(e.app)}),e.app&&a.push({label:i?`Unpin from dock`:`Keep in dock`,icon:g_(i?Ag:jg),action:()=>this.setPin(e.app.id,!i)}),e.wins.length===1){let t=e.wins[0];a.push({sep:!0}),a.push({label:t.maximized?`Restore`:`Maximize`,icon:g_(t.maximized?Eg:Tg),action:()=>this.toggleMax(t)}),a.push({label:t.minimized?`Show`:`Minimize`,icon:g_(Dg),action:()=>t.minimized?this.setFocus(t):this.minimize(t)})}e.wins.length&&a.push({sep:!0},{label:e.wins.length>1?`Close all windows`:`Close`,icon:g_(Bg),danger:!0,action:()=>e.wins.forEach(e=>this.close(e))}),o_({x:t,y:n,items:a,above:r})}desktopMenu(e){let t=this.apps.find(e=>e.id===`foot`),n=this.apps.find(e=>e.id===`thunar`),r=[...this.sheets.values()].includes(`settings`);o_({x:e.clientX,y:e.clientY,items:[...n?[{label:`Open Files`,icon:g_(xg),action:()=>this.start(n)}]:[],...t?[{label:`Open Terminal`,icon:g_(Rg),hint:`Alt T`,action:()=>this.start(t)}]:[],{sep:!0},...r?[{label:`Change wallpaper`,icon:g_(wg),action:()=>this.openSettings(`appearance`)},{label:`Settings`,icon:g_(Fg),action:()=>this.openSettings()}]:[],{label:`Show desktop`,icon:g_(Og),hint:`Alt D`,action:()=>this.showDesktop()}]})}addSheet(e,t){this.sheets.set(e,t),this.sync()}openSettings(e=`home`){l_(),$.settingsPage=e,$.sheet=`settings`,this.sync()}wire(){Object.assign(i_,{start:e=>this.start(e),activate:e=>{let t=this.entries().find(t=>t.key===e);t&&this.activate(t)},focusWin:e=>{let t=this.scene.wins.get(e);t&&this.setFocus(t)},closeWin:e=>{let t=this.scene.wins.get(e);t&&this.close(t)},pin:(e,t)=>this.setPin(e,t),movePin:(e,t)=>{let n=this.pins.filter(t=>t!==e);n.splice(Math.max(0,Math.min(t,n.length)),0,e),this.pins=n,$.pins=n,this.savePins(),this.sync()},showDesktop:()=>this.showDesktop(),resetPins:()=>{this.pins=[...h_],$.pins=this.pins,this.savePins(),this.sync()},power:e=>this.hooks.power(e),host:e=>this.hooks.host?.(e),refocus:()=>this.canvas.focus(),search:e=>nc(this.apps,e),openStore:e=>{let t=this.shellApps.get(`veil-store`);t&&this.start(t.app)},entryMenu:(e,t,n)=>{let r=this.entries().find(t=>t.key===e);r&&this.entryMenu(r,t,n,!0)}}),$.host=!!this.hooks.host}sync(){this.syncQueued||(this.syncQueued=!0,queueMicrotask(()=>{this.syncQueued=!1,$.dock=this.entries().map(e=>({key:e.key,name:e.wins.length===1&&e.wins[0].title||e.title,icon:this.iconUrl(e.app,e.key),app:e.app,wins:e.wins.map(t=>({key:t.key,title:t.title||e.title,minimized:t.minimized})),pinned:!!e.app&&this.pins.includes(e.app.id),launching:!!e.app&&this.launching.has(e.app.id),active:!!this.focus&&e.wins.includes(this.focus)&&!this.focus.minimized||!!e.app&&!!$.sheet&&this.sheets.get(e.app)===$.sheet})),$.apps=this.apps.map(e=>({app:e,icon:this.iconUrl(e,e.id)})),$.kiosk=this.kiosk,$.user=this.userName,$.online=this.online,$.hostFull=this.hostFull}))}iconUrl(e,t){let n=e?this.icons.get(e.icon):null;return!e||Gg(e)||!n?Qg(e??{id:t,name:``,generic:``,comment:``,exec:``,icon:``,terminal:/term|foot/i.test(t),categories:[],wmClass:``,keywords:``},A.dark):this.iconUrls.get(e.icon)||(t_(n).then(t=>{this.iconUrls.set(e.icon,t),this.sync()}),Qg(e,A.dark))}themed(){this.veilBitmaps.clear();for(let e of this.titles.values())e.dirty=!0;this.paintWall(),this.sync(),this.redraw()}windowAt(e,t){let n=[...this.z].reverse().find(e=>e.fullscreen&&!e.minimized),r=n?[n]:[...this.z].reverse();for(let n of r){if(n.minimized)continue;let r=n.x-n.geo.x,i=n.y-n.geo.y,a=this.scene.stack(n);for(let o=a.length-1;o>=0;o--){let s=a[o];if(!s.tex||!s.lw)continue;let c=e-(r+s.x),l=t-(i+s.y);if(!(c<0||l<0||c>=s.lw||l>=s.lh)&&(!s.region||de(s.region,c,l)))return{w:n,part:`surface`,surf:s,lx:c,ly:l}}let o=this.frame(n);if(n.decorated&&!n.fullscreen){if(__({x:o.x,y:o.y,w:o.w,h:u_},e,t)){let t=Math.floor((e-(o.x+o.w-10-108))/36);return t>=0&&t<3?{w:n,part:[`min`,`max`,`close`][t]}:{w:n,part:`title`}}if(!n.maximized&&!this.tiled.get(n.key)&&__({x:o.x-f_,y:o.y-f_,w:o.w+12,h:o.h+12},e,t)){let r=0;if(e<o.x+12&&(r|=4),e>=o.x+o.w-12&&(r|=8),t<o.y+8&&(r|=1),t>=o.y+o.h-12&&(r|=2),r)return{w:n,part:`edge`,edges:r}}}}return null}edgeCursor(e){let t=e&3,n=e&12;return t&&n?(e&1)==(e&4?1:0)?`nwse-resize`:`nesw-resize`:t?`ns-resize`:`ew-resize`}setCursor(e){e!==this.cursor&&(this.cursor=e,this.updateCursor())}updateCursor(){let e=this.cursor==="default"||this.cursor===`auto`||this.cursor===``;this.canvas.style.cursor=this.launching.size&&e?`progress`:this.cursor}setHover(e){if(e===this.hover)return;let t=this.hover;if(this.hover=e,t.startsWith(`t:`)||e.startsWith(`t:`))for(let e of this.titles.values())e.dirty=!0;this.redraw()}enter(e,t,n){let r=this.entered;r&&!(e&&r.conn===e.conn&&(r.conn>=0||r.surface===e.surface))&&this.leave(r),e&&e.conn>=0&&(r?.conn!==e.conn||r.surface!==e.surface)&&this.engine?.pointerEnter(e.conn,e.surface,t,n),this.entered=e,e||this.setCursor(`default`)}leave(e){e.conn>=0?this.engine?.pointerLeave(e.conn):this.shellWins.get(`${e.conn}:${e.root}`)?.app.pointer(`leave`,0,0,0)}shellPointer(e,t,n,r,i){let a=this.shellWins.get(`${e.conn}:${e.root}`);a&&this.setCursor(a.app.pointer(t,n-a.win.x,r-a.win.y,i))}dismissPopups(e){let t=this.engine;if(t)for(let n of this.scene.surfs.values())n.role===4&&n.tex&&(e&&e.conn===n.conn&&e.root===n.root||t.popupDismiss(n.conn,n.surface))}listen(){let e=this.canvas;e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointermove`,e=>this.onMove(e)),e.addEventListener(`pointerdown`,e=>this.onDown(e)),e.addEventListener(`pointerup`,e=>this.onUp(e)),e.addEventListener(`pointercancel`,e=>this.onUp(e)),e.addEventListener(`pointerleave`,()=>{!this.grab&&!this.drag&&(this.enter(null,0,0),this.setHover(``))}),e.addEventListener(`wheel`,e=>this.onWheel(e),{passive:!1}),e.addEventListener(`keydown`,e=>this.onKey(e,!0)),e.addEventListener(`keyup`,e=>this.onKey(e,!1)),e.addEventListener(`blur`,()=>this.releaseKeys()),addEventListener(`resize`,()=>this.resize()),document.addEventListener(`visibilitychange`,()=>this.engine?.setSuspended(document.hidden))}onMove(e){let t=e.clientX,n=e.clientY,r=this.engine;if(this.ptr={x:t,y:n},this.drag){this.dragTo(t,n);return}if(this.grab){let i=this.grab.surf;if(i.conn<0){this.shellPointer(i,`move`,t,n,0);return}let a=this.scene.win(i.conn,i.root);a&&r&&r.pointerMotion(i.conn,e.timeStamp|0,t-(a.x-a.geo.x+i.x),n-(a.y-a.geo.y+i.y),{dx:e.movementX||0,dy:e.movementY||0,time:e.timeStamp*1e3});return}let i=this.windowAt(t,n);if(i?.part===`surface`){if(this.setHover(``),this.enter(i.surf,i.lx,i.ly),i.surf.conn<0){this.shellPointer(i.surf,`move`,t,n,0);return}r?.pointerMotion(i.surf.conn,e.timeStamp|0,i.lx,i.ly,{dx:e.movementX||0,dy:e.movementY||0,time:e.timeStamp*1e3})}else this.enter(null,0,0),i&&[`min`,`max`,`close`].includes(i.part)?this.setHover(`t:${i.w.key}:${i.part}`):this.setHover(``),this.setCursor(i?.part===`edge`?this.edgeCursor(i.edges):`default`)}onDown(e){let t=e.clientX,n=e.clientY;if(this.canvas.focus(),this.canvas.setPointerCapture(e.pointerId),this.ptr={x:t,y:n},this.alt.down&&(this.alt.used=!0),this.grab){let r=p_[e.button];this.grab.surf.conn<0?this.shellPointer(this.grab.surf,`down`,t,n,e.button):r!==void 0&&this.engine?.pointerButton(this.grab.surf.conn,e.timeStamp|0,r,!0),this.grab.buttons|=1<<e.button;return}$.launcher||$.quick||$.calendar||$.menu,l_();let r=this.windowAt(t,n);if(!r){this.dismissPopups(),e.button===2&&!this.kiosk&&this.desktopMenu(e);return}let i=r.w;if((r.part!==`surface`||this.scene.surfs.get(`${r.surf.conn}:${r.surf.surface}`)?.role!==4)&&this.dismissPopups(r.surf),this.setFocus(i),e.altKey&&(e.button===0||e.button===2)){if(this.alt.used=!0,e.button===0)this.beginMove(i,!1);else{let e=this.frame(i),r=0;r|=t<e.x+e.w/2?4:8,r|=n<e.y+e.h/2?1:2,this.beginResize(i,r)}}else switch(r.part){case`surface`:{let i=p_[e.button];this.enter(r.surf,r.lx,r.ly),r.surf.conn<0?this.shellPointer(r.surf,`down`,t,n,e.button):i!==void 0&&this.engine?.pointerButton(r.surf.conn,e.timeStamp|0,i,!0),this.grab={surf:r.surf,buttons:1<<e.button};return}case`title`:{let t=performance.now();if(e.button===0&&t-this.lastClick.t<400&&this.lastClick.key===i.key){this.toggleMax(i),this.lastClick.t=0;return}this.lastClick={t,key:i.key},e.button===0?this.beginMove(i,!1):e.button===2&&this.entryMenu({key:i.key,wins:[i],title:i.title,app:tc(this.apps,i.appId)},e.clientX,e.clientY,!1);return}case`min`:this.minimize(i);return;case`max`:this.toggleMax(i);return;case`close`:this.close(i);return;case`edge`:this.beginResize(i,r.edges);return}}onUp(e){if(this.drag)this.endDrag();else if(this.grab){let t=p_[e.button];this.grab.surf.conn<0?e.type===`pointerup`&&this.shellPointer(this.grab.surf,`up`,e.clientX,e.clientY,e.button):t!==void 0&&e.type===`pointerup`&&this.engine?.pointerButton(this.grab.surf.conn,e.timeStamp|0,t,!1),this.grab.buttons&=~(1<<e.button),this.grab.buttons&&e.type!==`pointercancel`||(this.grab=null,this.onMove(e))}}paintWall(){this.W&&this.H&&(this.wall&&this.r.destroy(this.wall),this.wall=this.r.createTexture(),this.r.upload(this.wall,cc(this.W,this.H,this.dpr,Q.wallpaper),!0),this.dirty=!0)}onWheel(e){e.preventDefault();let t=e.clientX,n=e.clientY,r=this.grab?.surf??this.entered,i=this.engine,a=(e.deltaMode===1?40:e.deltaMode===2?400:1)*Q.scroll*(Q.natural?-1:1);if(r&&r.conn<0){let i=this.shellWins.get(`${r.conn}:${r.root}`);i?.app.wheel(e.deltaY*a,t-i.win.x,n-i.win.y);return}if(!r||!i)return;let o=e=>Math.round(e*a/100*120);e.deltaY&&i.pointerAxis(r.conn,e.timeStamp|0,0,e.deltaY*a*.4,o(e.deltaY)),e.deltaX&&i.pointerAxis(r.conn,e.timeStamp|0,1,e.deltaX*a*.4,o(e.deltaX))}releaseKeys(){for(let[e,t]of this.keysSent)this.engine?.key(t,v_(),e,!1);this.keysSent.clear(),this.alt={down:!1,sent:!1,used:!1},this.switcher&&this.finishSwitch()}sendKey(e,t,n){let r=this.engine,i=this.focus;if(r){if(n){if(!i||i.conn<0)return;r.keyboardLocks(e.getModifierState(`CapsLock`),e.getModifierState(`NumLock`)),r.key(i.conn,e.timeStamp|0,t,!0),this.keysSent.set(t,i.conn)}else{let n=this.keysSent.get(t);if(n===void 0)return;r.key(n,e.timeStamp|0,t,!1),this.keysSent.delete(t)}}}startSwitch(e){let t=[...this.z].reverse();t.length&&(this.switcher?this.switcher.i=(this.switcher.i+(e?-1:1)+this.switcher.list.length)%this.switcher.list.length:(this.switchT0=performance.now(),this.switcher={list:t,i:e?t.length-1:Math.min(1,t.length-1)}),this.dirty=!0)}finishSwitch(){let e=this.switcher;this.switcher=null,e&&this.setFocus(e.list[e.i]??null),this.dirty=!0}shortcut(e){let t=this.focus;switch(e.code){case`Tab`:case`Backquote`:return this.startSwitch(e.shiftKey),!0;case`F4`:return t&&this.close(t),!0;case`ArrowUp`:return t&&(this.tiled.get(t.key)&&this.tile(t,0),t.maximized||this.toggleMax(t)),!0;case`ArrowDown`:return t&&(t.maximized?this.toggleMax(t):this.tiled.get(t.key)?this.tile(t,0):this.minimize(t)),!0;case`ArrowLeft`:return t&&this.tile(t,(this.tiled.get(t.key)??0)&8?0:7),!0;case`ArrowRight`:return t&&this.tile(t,(this.tiled.get(t.key)??0)&4?0:11),!0;case`Space`:return this.toggleMenu(),!0;case`KeyD`:return this.showDesktop(),!0;case`KeyE`:{let e=this.apps.find(e=>e.id===`thunar`);return e&&this.start(e),!0}case`KeyT`:case`Enter`:{let e=this.apps.find(e=>e.id===`foot`);return e&&this.start(e),!0}}return!1}onKey(e,t){e.preventDefault();let n=pc[e.code];if(e.code===`AltLeft`||e.code===`AltRight`){if(t){e.repeat||(this.alt={down:!0,sent:!1,used:!1});return}let n=this.alt.down&&!this.alt.used&&!this.alt.sent;if(this.alt.sent&&this.sendKey(e,pc.AltLeft,!1),this.alt={down:!1,sent:!1,used:!1},this.switcher){this.finishSwitch();return}n&&Q.altMenu&&this.toggleMenu()}else if(t&&this.alt.down&&e.code===`Backquote`&&this.hooks.host)this.alt.used=!0,e.repeat||this.hooks.host(`shards`);else{if(t&&this.alt.down){if(this.alt.used=!0,this.shortcut(e))return;!this.alt.sent&&this.focus&&!$.launcher&&(this.sendKey(e,pc.AltLeft,!0),this.alt.sent=!0)}if(t&&e.ctrlKey&&e.altKey&&e.code===`KeyT`){let e=this.apps.find(e=>e.id===`foot`);e&&this.start(e)}else t&&e.key===`Escape`&&($.menu||$.quick||$.calendar)?l_():this.focus&&this.focus.conn<0?t&&this.shellWins.get(this.focus.key)?.app.key(e):n!==void 0&&this.sendKey(e,n,t)}}},E_=`#version 300 es
precision highp float;
uniform vec4 u_rect;
uniform vec2 u_res;
uniform vec4 u_uv;
out vec2 v_p;
out vec2 v_uv;
void main() {
	vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
	v_p = q * u_rect.zw;
	v_uv = mix(u_uv.xy, u_uv.zw, q);
	vec2 p = (u_rect.xy + v_p) / u_res * 2.0 - 1.0;
	gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
}`,D_=`
float rrect(vec2 p, vec2 size, float r) {
	vec2 q = abs(p - size * 0.5) - size * 0.5 + r;
	return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}`,O_=`#version 300 es
precision highp float;
in vec2 v_p;
uniform vec4 u_rect;
uniform vec4 u_color;
uniform vec4 u_border;
uniform vec2 u_shape;
out vec4 o;
${D_}
void main() {
	float d = rrect(v_p, u_rect.zw, u_shape.x);
	float inside = clamp(0.5 - d, 0.0, 1.0);
	vec4 c = u_color;
	if (u_shape.y > 0.0) c = mix(u_border, u_color, clamp(0.5 - (d + u_shape.y), 0.0, 1.0));
	o = c * inside;
}`,k_=`#version 300 es
precision highp float;
in vec2 v_p;
in vec2 v_uv;
uniform vec4 u_rect;
uniform sampler2D u_tex;
uniform vec4 u_params;
out vec4 o;
${D_}
void main() {
	vec4 c = texture(u_tex, v_uv);
	if (u_params.z > 0.5) c = c.bgra;
	if (u_params.z > 1.5) c.a = 1.0;
	vec2 p = v_p, size = u_rect.zw;
	if (u_params.w > 0.5) { p.y += u_params.y; size.y += u_params.y; }
	float m = u_params.y > 0.0 ? clamp(0.5 - rrect(p, size, u_params.y), 0.0, 1.0) : 1.0;
	o = c * (u_params.x * m);
}`,A_=`#version 300 es
precision highp float;
in vec2 v_p;
uniform vec4 u_rect;
uniform vec4 u_params;
out vec4 o;
${D_}
void main() {
	float blur = u_params.z;
	vec2 size = u_rect.zw - 2.0 * blur;
	float d = rrect(v_p - blur, size, u_params.y);
	float s = 1.0 - smoothstep(-blur * 0.5, blur, d);
	o = vec4(0.0, 0.0, 0.0, u_params.x * s * s);
}`,j_=class{gl;rect;tex;shadow;w=1;h=1;canvas;constructor(e){this.canvas=e;let t=e.getContext(`webgl2`,{alpha:!1,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)throw Error(`This browser has no WebGL2, which the desktop needs.`);this.gl=t,this.rect=this.program(O_,[`u_rect`,`u_res`,`u_uv`,`u_color`,`u_border`,`u_shape`]),this.tex=this.program(k_,[`u_rect`,`u_res`,`u_uv`,`u_tex`,`u_params`]),this.shadow=this.program(A_,[`u_rect`,`u_res`,`u_uv`,`u_params`]),t.bindVertexArray(t.createVertexArray()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA)}program(e,t){let n=this.gl,r=n.createProgram();for(let[t,i]of[[n.VERTEX_SHADER,E_],[n.FRAGMENT_SHADER,e]]){let e=n.createShader(t);if(n.shaderSource(e,i),n.compileShader(e),!n.getShaderParameter(e,n.COMPILE_STATUS))throw Error(`shader: ${n.getShaderInfoLog(e)}`);n.attachShader(r,e)}if(n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(`program: ${n.getProgramInfoLog(r)}`);return{p:r,u:Object.fromEntries(t.map(e=>[e,n.getUniformLocation(r,e)]))}}resize(e,t){this.w=e,this.h=t,this.canvas.width=e,this.canvas.height=t,this.gl.viewport(0,0,e,t)}begin(e,t,n){let r=this.gl;r.clearColor(e,t,n,1),r.clear(r.COLOR_BUFFER_BIT)}use(e,t,n,r,i,a=[0,0,1,1]){let o=this.gl;o.useProgram(e.p),o.uniform4f(e.u.u_rect,t,n,r,i),o.uniform2f(e.u.u_res,this.w,this.h),o.uniform4f(e.u.u_uv,a[0],a[1],a[2],a[3])}fill(e,t,n,r,i,a,o=0,s=[0,0,0,0]){if(n<=0||r<=0)return;let c=this.gl;this.use(this.rect,e,t,n,r);let l=e=>[e[0]*e[3],e[1]*e[3],e[2]*e[3],e[3]];c.uniform4f(this.rect.u.u_color,...l(a)),c.uniform4f(this.rect.u.u_border,...l(s)),c.uniform2f(this.rect.u.u_shape,Math.min(i,n/2,r/2),o),c.drawArrays(c.TRIANGLE_STRIP,0,4)}image(e,t,n,r,i,a={}){if(r<=0||i<=0)return;let o=this.gl;this.use(this.tex,t,n,r,i,a.uv),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,e.t),o.uniform1i(this.tex.u.u_tex,0),o.uniform4f(this.tex.u.u_params,a.alpha??1,Math.min(a.radius??0,r/2,i/2),a.swizzle??0,+!!a.bottomOnly),o.drawArrays(o.TRIANGLE_STRIP,0,4)}drawShadow(e,t,n,r,i,a,o,s=0){let c=this.gl;this.use(this.shadow,e-a,t-a+s,n+2*a,r+2*a),c.uniform4f(this.shadow.u.u_params,o,i,a,0),c.drawArrays(c.TRIANGLE_STRIP,0,4)}scissor(e){let t=this.gl;if(!e)return t.disable(t.SCISSOR_TEST);t.enable(t.SCISSOR_TEST),t.scissor(Math.floor(e[0]),Math.floor(this.h-e[1]-e[3]),Math.ceil(e[2]),Math.ceil(e[3]))}createTexture(){let e=this.gl,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{t,w:0,h:0}}upload(e,t,n){let r=this.gl;r.bindTexture(r.TEXTURE_2D,e.t),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.w=t.width,e.h=t.height}uploadDamage(e,t,n,r,i,a){let o=this.gl;o.bindTexture(o.TEXTURE_2D,e.t),(e.w!==t||e.h!==n)&&(o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),e.w=t,e.h=n),a&&o.pixelStorei(o.UNPACK_ROW_LENGTH,a/4);let s=0;for(let e=0;e+3<i.length;e+=4){let c=i[e],l=i[e+1],u=i[e+2],d=i[e+3];if(!(c>=0&&l>=0&&u>0&&d>0&&c+u<=t&&l+d<=n))continue;let f;if(a){let e=l*a+c*4;f=r.subarray(e,e+(d-1)*a+u*4)}else f=r.subarray(s,s+u*d*4),s+=u*d*4;f.buffer instanceof ArrayBuffer||(f=f.slice()),o.texSubImage2D(o.TEXTURE_2D,0,c,l,u,d,o.RGBA,o.UNSIGNED_BYTE,f)}a&&o.pixelStorei(o.UNPACK_ROW_LENGTH,0)}destroy(e){this.gl.deleteTexture(e.t)}},M_=new URL(`catalog-D3ExFk7e.json`,import.meta.url).href,N_=new URL(`icons-C92vSj-o.webp`,import.meta.url).href,P_={id:`veil-store`,name:`Store`,generic:`App Store`,comment:`Install apps and updates`,exec:``,icon:`veil-store`,terminal:!1,categories:[`System`],wmClass:``,keywords:`apps software install update upgrade package`},F_=[`Internet`,`Development`,`Graphics`,`Multimedia`,`Office`,`Games`,`System`,`Utilities`],I_={Internet:`globe`,Development:`terminal`,Graphics:`edit`,Multimedia:`volume`,Office:`edit`,Games:`ghost`,System:`settings`,Utilities:`apps`},L_=216,R_=66,z_=12,B_=84,V_=864e5,H_=`/var/lib/apt/veil-checked`,U_=`exec apt-get -q -o APT::Status-Fd=1 -o Dpkg::Use-Pty=0 -o Dpkg::Options::=--force-confdef -o Dpkg::Options::=--force-confold`,W_=e=>1-(1-Math.min(1,Math.max(0,e)))**3,G_=(e,t,n)=>t>=e.x&&n>=e.y&&t<e.x+e.w&&n<e.y+e.h,K_=e=>e>=1048576?`${(e/1048576).toFixed(1)} GB`:e>=1024?`${Math.round(e/1024)} MB`:`${Math.max(1,e)} KB`,q_=e=>{let t=Math.round((Date.now()-e)/6e4);return t<1?`just now`:t<60?`${t} min ago`:t<1440?`${Math.round(t/60)} h ago`:`${Math.round(t/1440)} d ago`},J_=e=>`'${e.replace(/'/g,`'\\''`)}'`;function Y_(e,t,n){let r=[];for(let i of t.split(`
`)){let t=``;for(let a of i.split(` `)){let i=t?`${t} ${a}`:a;t&&e.measureText(i).width>n?(r.push(t),t=a):t=i}r.push(t)}return r}var X_=class{size={w:1100,h:720,minW:780,minH:480};invalidate=()=>{};host;cat=null;atlas=null;byId=new Map;byCat=new Map;loadError=``;installed=null;page={kind:`home`};beforeSearch={kind:`home`};query=``;scrolls=new Map;contentH=0;hits=[];hover=``;pageT0=-1e9;jobs=[];running=!1;updates=null;checked=0;notice=null;spinning=!1;W=0;H=0;oy=0;top=R_;constructor(e){this.host=e,this.load()}title(){return`Store`}async load(){try{let[e,t]=await Promise.all([fetch(M_).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}),fetch(N_).then(e=>e.blob()).then(e=>createImageBitmap(e))]),n=new Map(e.popular.map((e,t)=>[e,t]));for(let t of e.apps)this.byId.set(t.id,t);for(let t of F_)this.byCat.set(t,e.apps.filter(e=>e.c===t).sort((e,t)=>(n.get(e.id)??1e9)-(n.get(t.id)??1e9)||e.n.localeCompare(t.n)));this.cat=e,this.atlas=t}catch(e){this.loadError=`The app catalog did not load (${e instanceof Error?e.message:e}).`}this.invalidate(),await this.scan(),await this.listUpgrades().catch(e=>this.host.log(`[store] updates: ${e}`)),this.invalidate(),Date.now()-this.checked>V_&&this.enqueue(`check`,``,`Updates`)}async scan(){try{let e=await this.host.vm.exec(`dpkg-query`,[`-W`,"-f=${db:Status-Abbrev}${Package}\\n"],{user:1e3});this.installed=new Set(String(e.stdout).split(`
`).filter(e=>e.startsWith(`ii`)).map(e=>e.slice(3).trim()))}catch(e){this.host.log(`[store] dpkg-query: ${e}`),this.installed??=new Set}this.invalidate()}launchable(e){let t=this.host.apps(),n=[e.l,e.id.replace(/\.desktop$/,``)].filter(Boolean).map(e=>e.toLowerCase());return t.find(e=>n.includes(e.id.toLowerCase()))}search(e){let t=e.trim().toLowerCase();if(!t||!this.cat)return[];let n=e=>{let n=e.n.toLowerCase();return n.startsWith(t)?0:n.split(/[\s-]+/).some(e=>e.startsWith(t))?1:n.includes(t)?2:`${e.k} ${e.p}`.toLowerCase().includes(t)?3:e.s.toLowerCase().includes(t)?4:9},r=new Map(this.cat.popular.map((e,t)=>[e,t]));return this.cat.apps.map(e=>[e,n(e)]).filter(([,e])=>e<9).sort((e,t)=>e[1]-t[1]||(r.get(e[0].id)??1e9)-(r.get(t[0].id)??1e9)||e[0].n.length-t[0].n.length).slice(0,150).map(([e])=>e)}jobFor(e){return this.jobs.find(t=>t.pkg===e&&(t.kind===`install`||t.kind===`remove`))}enqueue(e,t,n){this.jobs=this.jobs.filter(n=>n.state!==`failed`||n.pkg!==t||n.kind!==e),this.jobs.some(n=>n.kind===e&&n.pkg===t)||(this.jobs.push({kind:e,pkg:t,name:n,state:`queued`,progress:0,status:`Waiting`,downloaded:!1}),this.invalidate(),this.pump())}async pump(){if(this.running)return;let e=this.jobs.find(e=>e.state===`queued`);if(!e)return;this.running=!0,e.state=`running`,e.status=e.kind===`check`?`Checking for updates`:`Starting`,this.invalidate();let t=!0;try{await this.run(e)}catch(n){t=!1,e.state=`failed`,e.error=n instanceof Error?n.message:String(n);let r={install:`install`,remove:`remove`,check:`check for updates`,upgrade:`update`}[e.kind];this.say(`Couldn't ${r}${e.pkg?` ${e.name}`:``}: ${e.error}`),this.host.log(`[store] ${e.kind} ${e.pkg}: ${e.error}${n instanceof Z_?`\n${n.output.split(`
`).slice(-20).join(`
`)}`:``}`)}this.jobs=this.jobs.filter(n=>n!==e||!t),this.running=!1,t&&e.kind===`install`&&this.say(`${e.name} is installed`),e.kind!==`check`&&(await this.scan(),await this.host.refresh().catch(()=>{})),this.invalidate(),this.pump()}async run(e){switch(e.kind){case`install`:await this.attempt(e,`install -y --no-install-recommends ${J_(e.pkg)}`);return;case`remove`:await this.attempt(e,`remove -y --autoremove ${J_(e.pkg)}`);return;case`check`:await this.apt(e,`update`,`Checking for updates`),await this.host.vm.exec(`touch`,[H_],{user:0}),await this.listUpgrades();return;case`upgrade`:Date.now()-this.checked>36e5&&(await this.apt(e,`update`,`Checking for updates`),await this.host.vm.exec(`touch`,[H_],{user:0})),await this.attempt(e,`-y --with-new-pkgs upgrade`),await this.listUpgrades()}}async attempt(e,t){try{await this.apt(e,t)}catch(n){if(!(n instanceof Z_))throw n;if(/404\s+Not Found|Failed to fetch|Unable to fetch some archives|Unable to locate package|has no installation candidate/.test(n.output))await this.apt(e,`update`,`Refreshing the package lists`);else if(/returned an error code|dpkg was interrupted|half[- ]configured|--configure -a/.test(n.output)){this.host.log(`[store] ${n.message}: finishing with dpkg --configure -a`),e.status=`Finishing setup`,this.invalidate();let t=await this.host.vm.exec(`sh`,[`-c`,`dpkg --configure -a 2>&1 | tail -20`],{user:0,env:{DEBIAN_FRONTEND:`noninteractive`,LC_ALL:`C`}});t.exitCode&&this.host.log(`[store] dpkg --configure -a: ${String(t.stdout).trim()}`)}else throw n;await this.apt(e,t)}}async listUpgrades(){let e=await this.host.vm.exec(`sh`,[`-c`,`stat -c %Y ${H_} 2>/dev/null || echo 0; apt list --upgradable 2>/dev/null`],{user:1e3,env:{LC_ALL:`C`}}),t=String(e.stdout).split(`
`);this.checked=Number(t.shift())*1e3||0;let n=[];for(let e of t){let t=/^([^/\s]+)\/\S+\s+(\S+)\s+\S+\s+\[upgradable from: ([^\]]+)\]/.exec(e);t&&n.push({pkg:t[1],to:t[2],from:t[3]})}this.updates=n}async apt(e,t,n){e.downloaded=!1,e.progress=0,n&&(e.status=n),this.invalidate();let r=await this.host.vm.spawn(`sh`,[`-c`,`${U_} ${t} 2>&1`],{pty:!1,user:0,env:{DEBIAN_FRONTEND:`noninteractive`,LC_ALL:`C`}});r.stderr.cancel();let i=[],a=r.stdout.getReader(),o=new TextDecoder,s=``,c=t=>{let r=/^(dlstatus|pmstatus):[^:]*:([\d.]+):(.*)$/.exec(t);if(!r){t.trim()&&(i.push(t),i.length>40&&i.shift());return}let a=Math.min(1,Number(r[2])/100),o=e.kind===`install`||e.kind===`remove`||e.kind===`upgrade`;r[1]===`dlstatus`?(e.downloaded=!0,e.progress=o&&!n?a*.45:a,n||(e.status=`Downloading`)):(e.progress=e.downloaded?.45+.55*a:a,e.status=e.kind===`remove`?`Removing`:e.kind===`upgrade`?`Updating`:`Installing`),this.invalidate()};for(;;){let{value:e,done:t}=await a.read();if(t)break;s+=o.decode(e,{stream:!0});let n;for(;(n=s.indexOf(`
`))>=0;)c(s.slice(0,n)),s=s.slice(n+1)}s&&c(s);let l=await r.ended;if(l.type===`exit`&&l.code===0)return;let u=i.join(`
`),d=[...i].reverse().find(e=>e.startsWith(`E: `))?.slice(3)??i.at(-1)??`apt-get failed`;throw new Z_(/Temporary failure resolving|Could not resolve|Network is unreachable/.test(u)?`no connection to Debian's servers`:/Could not get lock|is held by process/.test(u)?`another program is installing (apt is busy)`:d,u)}say(e){this.notice={text:e,until:performance.now()+7e3},setTimeout(()=>this.invalidate(),7100),this.invalidate()}go(e){this.page=e,e.kind===`app`&&this.scrolls.set(this.scrollKey(),0),this.pageT0=performance.now(),this.hover=``,this.invalidate()}back(){this.page.kind===`app`?this.go(this.page.back):this.page.kind===`search`&&(this.query=``,this.go(this.beforeSearch))}scrollKey(){let e=this.page;return e.kind===`cat`?`cat:${e.name}`:e.kind===`app`?`app:${e.id}`:e.kind}setQuery(e){this.page.kind!==`search`&&(this.beforeSearch=this.page.kind===`app`?this.page.back:this.page),this.query=e,this.scrolls.set(`search`,0),e?this.page.kind===`search`?this.invalidate():this.go({kind:`search`}):this.go(this.beforeSearch)}pointer(e,t,n,r){if(e===`leave`)return this.hover&&(this.hover=``,this.invalidate()),`default`;let i;for(let e=this.hits.length-1;e>=0;e--)if(G_(this.hits[e],t,n)){i=this.hits[e];break}let a=i?.act?i.id:``;return a!==this.hover&&(this.hover=a,this.invalidate()),e===`down`&&(r===3?this.back():r===0&&i?.act?.()),i?.cursor??`default`}wheel(e){let t=this.scrollKey(),n=Math.max(0,this.contentH-(this.H-this.top)+24),r=Math.max(0,Math.min(n,(this.scrolls.get(t)??0)+e));r!==this.scrolls.get(t)&&(this.scrolls.set(t,r),this.invalidate())}key(e){if(e.key===`Escape`)this.query?this.setQuery(``):this.back();else if(e.key===`Backspace`)this.query?this.setQuery(e.ctrlKey?``:this.query.slice(0,-1)):this.back();else if(e.key===`Enter`&&this.page.kind===`search`){let e=this.search(this.query)[0];e&&this.go({kind:`app`,id:e.id,back:this.page})}else e.key===`PageDown`||e.key===`PageUp`?this.wheel((e.key===`PageDown`?1:-1)*(this.H-this.top-60)):e.key===`ArrowDown`||e.key===`ArrowUp`?this.wheel(e.key===`ArrowDown`?60:-60):e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey||this.setQuery(this.query+e.key)}animating(e){return e-this.pageT0<220||this.spinning||!this.cat&&!this.loadError}draw(e,t,n,r){this.W=t,this.H=n,this.hits=[],this.spinning=!1,e.fillStyle=A.surface,e.fillRect(0,0,t,n),this.drawSide(e,n,r);let i=t-L_-52;this.drawHead(e,242,i),this.top=R_;let a=W_((r-this.pageT0)/200),o=this.scrolls.get(this.scrollKey())??0;this.oy=70-o+(1-a)*10,e.save(),e.beginPath(),e.rect(L_,R_,t-L_,n-R_),e.clip(),e.globalAlpha=a,e.translate(0,this.oy),this.contentH=this.drawPage(e,242,i,r),e.restore();let s=n-R_,c=Math.max(0,this.contentH-s+24);if(o>c&&(this.scrolls.set(this.scrollKey(),c),this.invalidate()),this.contentH+24>s){let n=Math.max(40,s*s/(this.contentH+24)),r=R_+(s-n)*(o/Math.max(1,c));e.fillStyle=`rgba(233, 233, 241, 0.16)`,e.beginPath(),e.roundRect(t-8,r+4,4,n-8,2),e.fill()}o>2&&(e.fillStyle=A.line,e.fillRect(L_,65,t-L_,1)),this.notice&&performance.now()<this.notice.until&&this.drawNotice(e,this.notice.text)}hit(e,t,n,r,i,a,o){let s=Math.max(this.top,n+this.oy),c=Math.min(this.H,n+this.oy+i);c>s&&this.hits.push({id:e,x:t,y:s,w:r,h:c-s,act:a,cursor:o})}visible(e,t){return e+this.oy+t>this.top&&e+this.oy<this.H}icon(e,t,n,r,i){let a=this.cat;if(t&&a&&this.atlas&&t.x>=0){let o=a.icon;e.drawImage(this.atlas,t.x%a.cols*o+.5,Math.floor(t.x/a.cols)*o+.5,o-1,o-1,n,r,i,i)}else e.fillStyle=A.raised,e.beginPath(),e.roundRect(n,r,i,i,i*.22),e.fill(),e.strokeStyle=A.muted,ac(e,`apps`,n+i*.25,r+i*.25,i*.5)}spinner(e,t,n,r,i){this.spinning=!0,e.save(),e.lineWidth=2,e.lineCap=`round`,e.strokeStyle=A.line2,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.stroke(),e.strokeStyle=A.text;let a=i/160%(Math.PI*2);e.beginPath(),e.arc(t,n,r,a,a+Math.PI*.6),e.stroke(),e.restore()}pill(e,t,n,r,i,a,o,s={}){e.font=j(13,600);let c=s.h??32,l=s.w??Math.max(84,e.measureText(n).width+32),u=this.hover===t&&!!o;return e.fillStyle=a===`primary`?u?A.dark?`#ffffff`:`#2a2a2e`:A.text:a===`secondary`?u?A.dark?`#2e2f40`:`#e4e4e8`:A.raised:a===`danger`?u?`rgba(229, 72, 77, 0.16)`:`rgba(229, 72, 77, 0.07)`:`transparent`,e.beginPath(),e.roundRect(r,i,l,c,c/2),e.fill(),(a===`danger`||a===`quiet`)&&(e.strokeStyle=a===`danger`?`rgba(229, 72, 77, 0.45)`:A.line2,e.lineWidth=1,e.stroke()),e.fillStyle=a===`primary`?A.bg:a===`danger`?A.dark?`#ff9a9d`:`#c4373c`:a===`quiet`?A.muted:A.text,e.textAlign=`center`,e.fillText(n,r+l/2,i+c/2+.5),e.textAlign=`left`,o&&(s.fixed?this.hits.push({id:t,x:r,y:i,w:l,h:c,act:o}):this.hit(t,r,i,l,c,o)),l}progress(e,t,n,r,i,a){e.fillStyle=A.raised,e.beginPath(),e.roundRect(n,r,i,a,a/2),e.fill(),t.state===`running`&&t.progress>0&&(e.save(),e.clip(),e.fillStyle=`rgba(233, 233, 241, 0.24)`,e.fillRect(n,r,i*t.progress,a),e.restore()),e.font=j(12.5,600),e.fillStyle=A.text,e.textAlign=`center`,e.fillText(t.state===`queued`?`Waiting`:t.progress>0?`${Math.round(t.progress*100)}%`:t.kind===`remove`?`Removing`:`Starting`,n+i/2,r+a/2+.5),e.textAlign=`left`}action(e,t,n,r,i=!1){let a=i?36:32,o=r-a/2,s=this.jobFor(t.p);if(s&&s.state!==`failed`){let t=i?140:96;return this.progress(e,s,n-t,o,t,a),t}let c=`act:${t.id}`,l={h:a,w:i?120:void 0};if(!this.installed){let t=i?120:84;return this.spinner(e,n-t/2,r,8,performance.now()),t}if(this.installed.has(t.p)){let r=this.launchable(t),i=r?`Open`:`Installed`,a=l.w??Math.max(84,(e.font=j(13,600),e.measureText(i).width+32));return this.pill(e,c,i,n-a,o,r?`secondary`:`quiet`,r?()=>this.host.open(r):void 0,l)}let u=s?.state===`failed`&&s.kind===`install`?`Retry`:`Install`,d=l.w??84;return this.pill(e,c,u,n-d,o,`primary`,()=>this.enqueue(`install`,t.p,t.n),{...l,w:d})}drawSide(e,t,n){e.fillStyle=A.dark?`#111219`:`#f1f1f3`,e.fillRect(0,0,L_,t),e.fillStyle=A.line,e.fillRect(215,0,1,t);let r=16,i=(t,n,i,a,o,s)=>{let c=this.hover===t;(a||c)&&(e.fillStyle=a?A.press:A.hover,e.beginPath(),e.roundRect(10,r,196,36,9),e.fill());let l=22;if(i&&(e.strokeStyle=e.fillStyle=a?A.text:A.muted,ac(e,i,l,r+9,18),l+=30),e.font=j(13.5,a?600:450),e.fillStyle=a?A.text:A.muted,e.fillText(n,l,r+18.5),s){e.font=j(11.5,650);let t=Math.max(20,e.measureText(s).width+12);e.fillStyle=A.text,e.beginPath(),e.roundRect(194-t,r+8,t,20,10),e.fill(),e.fillStyle=A.bg,e.textAlign=`center`,e.fillText(s,194-t/2,r+18.5),e.textAlign=`left`}this.hits.push({id:t,x:10,y:r,w:196,h:36,act:o}),r+=40},a=this.page,o=a.kind===`app`?a.back:a;i(`nav:home`,`Discover`,`apps`,o.kind===`home`,()=>{this.query=``,this.go({kind:`home`})}),i(`nav:installed`,`Installed`,`folder`,o.kind===`installed`,()=>{this.query=``,this.go({kind:`installed`})});let s=this.updates?.length??0;i(`nav:updates`,`Updates`,`restart`,o.kind===`updates`,()=>{this.query=``,this.go({kind:`updates`})},s?String(s):void 0),r+=14,e.font=j(11.5,600),e.fillStyle=A.faint,e.fillText(`CATEGORIES`,22,r),r+=14;for(let e of F_)i(`nav:cat:${e}`,e,I_[e],o.kind===`cat`&&o.name===e,()=>{this.query=``,this.go({kind:`cat`,name:e})});let c=this.jobs.find(e=>e.state===`running`)??this.jobs.find(e=>e.state===`queued`);if(c&&t-76>r){let r=t-76;e.fillStyle=A.surface2,e.beginPath(),e.roundRect(10,r,196,64,10),e.fill(),e.strokeStyle=A.line,e.lineWidth=1,e.stroke(),e.font=j(12.5,600),e.fillStyle=A.text,e.fillText(oc(e,c.kind===`check`?`Checking for updates`:c.kind===`upgrade`?`Updating the system`:c.name,146),22,r+20);let i=this.jobs.filter(e=>e.state===`queued`).length-+(c.state===`queued`);e.font=j(11.5),e.fillStyle=A.muted,e.fillText(oc(e,`${c.status}${c.progress>0?` · ${Math.round(c.progress*100)}%`:``}${i?` · ${i} more`:``}`,146),22,r+38),this.spinner(e,184,r+22,7,n),e.fillStyle=A.raised,e.beginPath(),e.roundRect(22,r+50,172,4,2),e.fill(),e.fillStyle=A.text,e.beginPath(),e.roundRect(22,r+50,Math.max(4,172*c.progress),4,2),e.fill()}}drawHead(e,t,n){let r=this.page;if(r.kind===`app`){let n=this.hover===`back`;e.font=j(13.5,550);let r=e.measureText(`Back`).width+44;n&&(e.fillStyle=A.hover,e.beginPath(),e.roundRect(t-10,18,r,34,9),e.fill()),e.save(),e.translate(t+12,35),e.rotate(Math.PI),e.strokeStyle=A.text,ac(e,`chevron`,-8,-8,16),e.restore(),e.fillStyle=A.text,e.fillText(`Back`,t+24,35.5),this.hits.push({id:`back`,x:t-10,y:18,w:r,h:34,act:()=>this.back()})}else{let n=r.kind===`home`?`Discover`:r.kind===`cat`?r.name:r.kind===`installed`?`Installed`:r.kind===`updates`?`Updates`:`Search`;e.font=j(20,650),e.fillStyle=A.text,e.fillText(n,t,35)}let i=Math.min(300,n*.42),a=t+n-i,o=!!this.query;if(e.fillStyle=o?A.surface2:A.dark?`#111219`:`#f1f1f3`,e.beginPath(),e.roundRect(a,16,i,38,10),e.fill(),e.strokeStyle=o?`rgba(233, 233, 241, 0.32)`:A.line2,e.lineWidth=1,e.stroke(),e.strokeStyle=A.muted,ac(e,`search`,a+12,26,18),e.font=j(13.5),this.query){e.fillStyle=A.text;let t=oc(e,this.query,i-64);e.fillText(t,a+40,35.5);let n=a+40+e.measureText(t).width+2;e.fillRect(n,27,1.5,16),e.strokeStyle=this.hover===`clear`?A.text:A.muted,ac(e,`close`,a+i-30,26,18),this.hits.push({id:`clear`,x:a+i-36,y:16,w:36,h:38,act:()=>this.setQuery(``)})}else e.fillStyle=A.faint,e.fillText(this.cat?`Search ${this.cat.apps.length.toLocaleString()} apps`:`Search apps`,a+40,35.5);this.hits.push({id:`search`,x:a,y:16,w:i-(this.query?36:0),h:38,cursor:`text`})}drawNotice(e,t){e.font=j(13);let n=Math.min(this.W-L_-48,e.measureText(t).width+36),r=L_+(this.W-L_-n)/2,i=this.H-58;e.save(),e.shadowColor=`rgba(0, 0, 0, 0.45)`,e.shadowBlur=20,e.shadowOffsetY=4,e.fillStyle=A.raised,e.beginPath(),e.roundRect(r,i,n,40,10),e.fill(),e.restore(),e.strokeStyle=A.line2,e.lineWidth=1,e.stroke(),e.fillStyle=A.text,e.fillText(oc(e,t,n-36),r+18,i+20.5)}drawPage(e,t,n,r){if(!this.cat)return this.loadError?this.empty(e,t,n,`The Store can't open right now`,this.loadError):(this.spinner(e,t+n/2,160,14,r),e.font=j(13.5),e.fillStyle=A.muted,e.textAlign=`center`,e.fillText(`Loading the catalog…`,t+n/2,200),e.textAlign=`left`,240);let i=this.page;switch(i.kind){case`home`:return this.drawHome(e,t,n);case`cat`:return this.grid(e,this.byCat.get(i.name)??[],t,8,n);case`search`:{let r=this.search(this.query);return r.length?this.grid(e,r,t,8,n):this.empty(e,t,n,`Nothing matches “${this.query}”`,`Try a shorter word, or what the app does (“paint”, “music”, “chess”).`)}case`installed`:{if(!this.installed)return this.spinner(e,t+n/2,120,12,r),200;let i=this.cat.apps.filter(e=>this.installed.has(e.p)||this.jobFor(e.p)?.kind===`install`);return i.length?(e.font=j(13),e.fillStyle=A.muted,e.fillText(`${i.length} app${i.length===1?``:`s`} on this machine`,t,18),this.grid(e,i,t,40,n)):this.empty(e,t,n,`No apps from the Store yet`,`Apps you install show up here.`)}case`updates`:return this.drawUpdates(e,t,n,r);case`app`:return this.drawApp(e,t,n,this.byId.get(i.id))}}empty(e,t,n,r,i){return e.textAlign=`center`,e.font=j(16,600),e.fillStyle=A.text,e.fillText(r,t+n/2,130),e.font=j(13.5),e.fillStyle=A.muted,e.fillText(oc(e,i,n-40),t+n/2,158),e.textAlign=`left`,200}grid(e,t,n,r,i){let a=Math.max(1,Math.floor((i+z_)/312)),o=(i-z_*(a-1))/a;return t.forEach((t,i)=>this.card(e,t,n+i%a*(o+z_),r+Math.floor(i/a)*96,o)),r+Math.ceil(t.length/a)*96-z_}card(e,t,n,r,i){if(!this.visible(r,B_))return;let a=`app:${t.id}`,o=this.hover===a||this.hover===`act:${t.id}`;e.fillStyle=o?A.dark?`#20212c`:`#ececef`:A.surface2,e.beginPath(),e.roundRect(n,r,i,B_,12),e.fill(),e.strokeStyle=o?A.line2:A.line,e.lineWidth=1,e.stroke(),this.hit(a,n,r,i,B_,()=>this.go({kind:`app`,id:t.id,back:this.page})),this.icon(e,t,n+16,r+18,48);let s=this.action(e,t,n+i-16,r+B_/2),c=i-78-s-28;e.font=j(14,600),e.fillStyle=A.text,e.fillText(oc(e,t.n,c),n+78,r+B_/2-10),e.font=j(12.5),e.fillStyle=A.muted,e.fillText(oc(e,t.s,c),n+78,r+B_/2+11)}drawHome(e,t,n){let r=this.cat,i=8;if(this.visible(i,148)){let a=e.createLinearGradient(t,i,t+n,i+148);a.addColorStop(0,A.dark?`#1f2030`:`#eef0fb`),a.addColorStop(1,A.dark?`#15161e`:`#f8f8fa`),e.fillStyle=a,e.beginPath(),e.roundRect(t,i,n,148,16),e.fill(),e.strokeStyle=A.line2,e.lineWidth=1,e.stroke(),e.font=j(22,700),e.fillStyle=A.text,e.fillText(`Apps for VeilOS`,t+28,i+48),e.font=j(13.5),e.fillStyle=A.muted;let o=n>=900?390:n>=700?234:0;e.fillText(oc(e,`${r.apps.length.toLocaleString()} free apps from Debian. They install onto this machine's saved disk.`,n-56-o),t+28,i+78);let s=this.byId.get(r.popular[0]??``);s&&this.pill(e,`hero`,`Get ${s.n}`,t+28,i+98,`secondary`,()=>this.go({kind:`app`,id:s.id,back:this.page}));let c=r.popular.slice(0,o/78).map(e=>this.byId.get(e));c.forEach((r,a)=>{let o=t+n-28-(c.length-a)*78+14,s=i+42+(a%2?10:-10);this.icon(e,r,o,s,64)})}i+=178,e.font=j(16,650),e.fillStyle=A.text,e.fillText(`Popular`,t,i),i+=22,i=this.grid(e,r.popular.map(e=>this.byId.get(e)).filter(Boolean),t,i,n),i+=36,r.dev?.length&&(e.font=j(16,650),e.fillStyle=A.text,e.fillText(`For developers`,t,i),i+=22,i=this.grid(e,r.dev.map(e=>this.byId.get(e)).filter(Boolean),t,i,n),i+=36),e.font=j(16,650),e.fillStyle=A.text,e.fillText(`Categories`,t,i),i+=22;let a=Math.max(2,Math.min(4,Math.floor((n+z_)/232))),o=(n-z_*(a-1))/a;return F_.forEach((n,r)=>{let s=t+r%a*(o+z_),c=i+Math.floor(r/a)*90;if(!this.visible(c,78))return;let l=`tile:${n}`,u=this.hover===l;e.fillStyle=u?A.dark?`#20212c`:`#ececef`:A.surface2,e.beginPath(),e.roundRect(s,c,o,78,12),e.fill(),e.strokeStyle=u?A.line2:A.line,e.lineWidth=1,e.stroke(),e.font=j(14.5,600),e.fillStyle=A.text,e.fillText(n,s+18,c+30),e.font=j(12.5),e.fillStyle=A.muted,e.fillText(`${(this.byCat.get(n)?.length??0).toLocaleString()} apps`,s+18,c+52);let d=(this.byCat.get(n)??[]).slice(0,3);d.forEach((t,n)=>this.icon(e,t,s+o-18-(d.length-n)*30+2,c+23,32)),this.hit(l,s,c,o,78,()=>this.go({kind:`cat`,name:n}))}),i+Math.ceil(F_.length/a)*90}drawUpdates(e,t,n,r){let i=8,a=this.jobs.find(e=>e.kind===`check`||e.kind===`upgrade`),o=a&&a.state!==`failed`,s=this.updates?.length??0;e.fillStyle=A.surface2,e.beginPath(),e.roundRect(t,i,n,108,14),e.fill(),e.strokeStyle=A.line,e.lineWidth=1,e.stroke();let c=o?a.kind===`check`?`Checking for updates…`:`Updating…`:this.checked?s?`${s} update${s===1?``:`s`} available`:`VeilOS is up to date`:`Not checked yet`,l=o?`${a.status}${a.progress>0?` · ${Math.round(a.progress*100)}%`:``}`:a?.state===`failed`?`The last try failed: ${a.error}`:this.checked?`Last checked ${q_(this.checked)}. The Store checks once a day while it's open.`:`Updates come from Debian. The Store checks once a day while it's open.`;if(o?this.spinner(e,t+40,i+54,12,r):(e.strokeStyle=A.text,ac(e,s?`restart`:`apps`,t+28,i+54-12,24)),e.font=j(17,650),e.fillStyle=A.text,e.fillText(c,t+72,i+54-12),e.font=j(13),e.fillStyle=a?.state===`failed`&&!o?A.dark?`#ff9a9d`:`#c4373c`:A.muted,e.fillText(oc(e,l,n-72-300),t+72,i+54+13),o){let r=Math.min(260,n*.3);e.fillStyle=A.raised,e.beginPath(),e.roundRect(t+n-24-r,i+54-3,r,6,3),e.fill(),e.fillStyle=A.text,e.beginPath(),e.roundRect(t+n-24-r,i+54-3,Math.max(6,r*a.progress),6,3),e.fill()}else{let r=t+n-24;if(s){e.font=j(13,600);let t=e.measureText(`Update all`).width+36;r-=t,this.pill(e,`upgrade`,`Update all`,r,i+54-17,`primary`,()=>this.enqueue(`upgrade`,``,`System`),{w:t,h:34}),r-=10}e.font=j(13,600);let a=e.measureText(`Check now`).width+36;this.pill(e,`check`,`Check now`,r-a,i+54-17,`secondary`,()=>this.enqueue(`check`,``,`Updates`),{w:a,h:34})}if(i+=134,s&&this.updates){e.font=j(15,650),e.fillStyle=A.text,e.fillText(`Packages`,t,i),i+=18;let r=new Map(this.cat?.apps.map(e=>[e.p,e])??[]);this.updates.forEach((a,o)=>{let s=i+o*46;if(!this.visible(s,46))return;o&&(e.fillStyle=A.line,e.fillRect(t,s,n,1));let c=r.get(a.pkg);this.icon(e,c,t+4,s+9,28),e.font=j(13.5,600),e.fillStyle=A.text,e.fillText(oc(e,c?`${c.n}`:a.pkg,n*.45),t+46,s+23+.5),e.font=j(12.5),e.fillStyle=A.muted,e.textAlign=`right`,e.fillText(oc(e,`${a.from}  →  ${a.to}`,n*.48),t+n-4,s+23+.5),e.textAlign=`left`}),i+=this.updates.length*46}return i+=20,e.font=j(12.5),e.fillStyle=A.faint,e.fillText(oc(e,`VeilOS itself (its system image) updates with Veil: there's nothing to do here for that.`,n),t,i),i+20}drawApp(e,t,n,r){if(!r)return this.empty(e,t,n,`This app isn't in the catalog`,``);let i=12;this.icon(e,r,t,i,104);let a=t+132;e.font=j(26,700),e.fillStyle=A.text,e.fillText(oc(e,r.n,n-132),a,i+26),e.font=j(14),e.fillStyle=A.muted,e.fillText(oc(e,r.s,n-132),a,i+56);let o=i+88,s=this.action(e,r,a+120,o,!0),c=this.jobFor(r.p);this.installed?.has(r.p)&&!(c&&c.state!==`failed`)&&this.pill(e,`rm:${r.id}`,`Remove`,a+s+10,o-18,`danger`,()=>this.enqueue(`remove`,r.p,r.n),{h:36,w:104}),i+=140,c?.state===`failed`&&(e.fillStyle=`rgba(229, 72, 77, 0.08)`,e.beginPath(),e.roundRect(t,i,n,44,10),e.fill(),e.strokeStyle=`rgba(229, 72, 77, 0.3)`,e.lineWidth=1,e.stroke(),e.font=j(13),e.fillStyle=A.dark?`#ffb3b5`:`#c4373c`,e.fillText(oc(e,`Couldn't ${c.kind}: ${c.error??``}`,n-36),t+18,i+22.5),i+=62);let l=[[`Category`,r.c],[`Package`,r.p],[`Package size`,K_(r.z)],[`Source`,`Debian 13`]],u=(n-z_*(l.length-1))/l.length;l.forEach(([n,r],a)=>{let o=t+a*(u+z_);e.fillStyle=A.surface2,e.beginPath(),e.roundRect(o,i,u,62,12),e.fill(),e.strokeStyle=A.line,e.stroke(),e.font=j(12),e.fillStyle=A.faint,e.fillText(n,o+16,i+22),e.font=j(14,600),e.fillStyle=A.text,e.fillText(oc(e,r,u-32),o+16,i+43)}),i+=94,e.font=j(16,650),e.fillStyle=A.text,e.fillText(`About`,t,i),i+=28,e.font=j(14);let d=Math.min(n,760);for(let n of(r.d||r.s).split(`

`)){for(let r of Y_(e,n,d))this.visible(i-12,24)&&(e.fillStyle=r.startsWith(`• `)?A.text:A.dark?`#c9cad6`:`#3f3f46`,e.fillText(r,t,i)),i+=22;i+=12}return i}},Z_=class extends Error{output;constructor(e,t){super(e),this.output=t}};function Q_(e){return $g(P_,!0,e)}var $_={mode:null,accent:null};vd(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`),Fl();var ev={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},tv=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)};function nv(e){return e!=null}function rv(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??ev.width,a=e.size??e.height??ev.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?tv(...c):tv(`lucide`,...s,...c),u=t.strokeWidth??ev[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??ev.width)/Number(t.size??t.width??ev.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(ev).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&nv(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&nv(t.width)&&{[r(`width`)]:t.width},...`height`in t&&nv(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}var iv=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},av=Symbol(`lucide-context`),ov=()=>Xl(av),sv=new Set([`$$slots`,`$$events`,`$$legacy`,`color`,`size`,`width`,`height`,`strokeWidth`,`absoluteStrokeWidth`,`nonScalingStroke`,`iconNode`,`icon`,`class`,`children`]),cv=pm(`<svg><!><!></svg>`);function lv(e,t){Ql(t,!0);let n=ov()??{},r=tg(t,`color`,19,()=>n.color??`currentColor`),i=tg(t,`size`,19,()=>n.size??24),a=tg(t,`width`,19,i),o=tg(t,`height`,19,i),s=tg(t,`strokeWidth`,19,()=>n.strokeWidth??2),c=tg(t,`absoluteStrokeWidth`,19,()=>n.absoluteStrokeWidth??!1),l=tg(t,`nonScalingStroke`,19,()=>n.nonScalingStroke??!1),u=tg(t,`iconNode`,19,()=>[]),d=tg(t,`icon`,19,()=>({node:u(),aliases:[],size:24})),f=Qh(t,sv),p=F(()=>iv(f)),m=F(()=>rv(d(),{color:r(),width:a(),height:o(),strokeWidth:s(),absoluteStrokeWidth:c(),nonScalingStroke:l(),className:tv(`lucide-icon`,n.class),hasA11yProp:K(p),attributes:f})),h=F(()=>Fc(K(m),3)),g=F(()=>K(h)[1]),_=F(()=>Pc(K(h)[2],()=>[],!0)),v=F(()=>({...K(g),class:[...K(g).class.split(` `),t.class]}));var y=cv();Lh(y,()=>({...K(v)}));var b=z(y);Gm(b,17,()=>K(_),Lm,(e,t)=>{var n=F(()=>Fc(K(t),2));let r=()=>K(n)[0],i=()=>K(n)[1];var a=mm();fh(B(a),r,!0,(e,t)=>{Lh(e,()=>({...i()}))}),Y(e,a)}),Em(H(b),()=>t.children??Ac),P(y),Y(e,y),$l()}var uv={name:`app-window`,size:24,node:[[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`}],[`path`,{d:`M14 4v4`}],[`path`,{d:`M18 4v4`}],[`path`,{d:`M2 8h20`}]]};uv.node;var dv=new Set([`$$slots`,`$$events`,`$$legacy`]);function fv(e,t){let n=Qh(t,dv);lv(e,eg(()=>n,{get icon(){return uv}}))}var pv={name:`bell-off`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742`}],[`path`,{d:`m2 2 20 20`}],[`path`,{d:`M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05`}]]};pv.node;var mv=new Set([`$$slots`,`$$events`,`$$legacy`]);function hv(e,t){let n=Qh(t,mv);lv(e,eg(()=>n,{get icon(){return pv}}))}var gv={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`}]]};gv.node;var _v=new Set([`$$slots`,`$$events`,`$$legacy`]);function vv(e,t){let n=Qh(t,_v);lv(e,eg(()=>n,{get icon(){return gv}}))}var yv={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`}],[`path`,{d:`M16 2v3`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`}],[`path`,{d:`M3 9h18`}],[`path`,{d:`M8 13h.01`}],[`path`,{d:`M12 13h.01`}],[`path`,{d:`M16 13h.01`}],[`path`,{d:`M8 17h.01`}],[`path`,{d:`M12 17h.01`}],[`path`,{d:`M16 17h.01`}]]};yv.node;var bv=new Set([`$$slots`,`$$events`,`$$legacy`]);function xv(e,t){let n=Qh(t,bv);lv(e,eg(()=>n,{get icon(){return yv}}))}var Sv={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`}]]};Sv.node;var Cv=new Set([`$$slots`,`$$events`,`$$legacy`]);function wv(e,t){let n=Qh(t,Cv);lv(e,eg(()=>n,{get icon(){return Sv}}))}var Tv={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`}]]};Tv.node;var Ev=new Set([`$$slots`,`$$events`,`$$legacy`]);function Dv(e,t){let n=Qh(t,Ev);lv(e,eg(()=>n,{get icon(){return Tv}}))}var Ov={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]]};Ov.node;var kv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Av(e,t){let n=Qh(t,kv);lv(e,eg(()=>n,{get icon(){return Ov}}))}var jv={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]]};jv.node;var Mv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Nv(e,t){let n=Qh(t,Mv);lv(e,eg(()=>n,{get icon(){return jv}}))}var Pv={name:`ghost`,size:24,node:[[`path`,{d:`M15 10v1`}],[`path`,{d:`M7.528 20.472a1.6 1.6 0 012.277 0l1.057 1.056a1.6 1.6 0 002.276 0l1.057-1.056a1.6 1.6 0 012.277 0l1.114 1.114a1.4 1.4 0 002.414-1V10a8 8 0 00-16 0v10.586a1.4 1.4 0 002.414 1z`}],[`path`,{d:`M9 10v1`}]]};Pv.node;var Fv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Iv(e,t){let n=Qh(t,Fv);lv(e,eg(()=>n,{get icon(){return Pv}}))}var Lv={name:`hard-drive`,size:24,node:[[`path`,{d:`M10 16h.01`}],[`path`,{d:`M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z`}],[`path`,{d:`M21.946 12.013H2.054`}],[`path`,{d:`M6 16h.01`}]]};Lv.node;var Rv=new Set([`$$slots`,`$$events`,`$$legacy`]);function zv(e,t){let n=Qh(t,Rv);lv(e,eg(()=>n,{get icon(){return Lv}}))}var Bv={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`}]],aliases:[`home`]};Bv.node;var Vv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Hv(e,t){let n=Qh(t,Vv);lv(e,eg(()=>n,{get icon(){return Bv}}))}var Uv={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]]};Uv.node;var Wv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Gv(e,t){let n=Qh(t,Wv);lv(e,eg(()=>n,{get icon(){return Uv}}))}var Kv={name:`maximize`,size:24,node:[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]]};Kv.node;var qv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Jv(e,t){let n=Qh(t,qv);lv(e,eg(()=>n,{get icon(){return Kv}}))}var Yv={name:`minimize`,size:24,node:[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]]};Yv.node;var Xv=new Set([`$$slots`,`$$events`,`$$legacy`]);function Zv(e,t){let n=Qh(t,Xv);lv(e,eg(()=>n,{get icon(){return Yv}}))}var Qv={name:`monitor-smartphone`,size:24,node:[[`path`,{d:`M10 14v4`}],[`path`,{d:`M18 5a2 2 0 00-2-2H4a2 2 0 00-2 2v7a2 2 0 002 2h7`}],[`path`,{d:`M7 18h4`}],[`rect`,{x:`15`,y:`9`,width:`7`,height:`12`,rx:`2`}]]};Qv.node;var $v=new Set([`$$slots`,`$$events`,`$$legacy`]);function ey(e,t){let n=Qh(t,$v);lv(e,eg(()=>n,{get icon(){return Qv}}))}var ty={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]]};ty.node;var ny=new Set([`$$slots`,`$$events`,`$$legacy`]);function ry(e,t){let n=Qh(t,ny);lv(e,eg(()=>n,{get icon(){return ty}}))}var iy={name:`mouse`,size:24,node:[[`rect`,{x:`5`,y:`2`,width:`14`,height:`20`,rx:`7`}],[`path`,{d:`M12 6v4`}]]};iy.node;var ay=new Set([`$$slots`,`$$events`,`$$legacy`]);function oy(e,t){let n=Qh(t,ay);lv(e,eg(()=>n,{get icon(){return iy}}))}var sy={name:`paintbrush`,size:24,node:[[`path`,{d:`m14.622 17.897-10.68-2.913`}],[`path`,{d:`M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z`}],[`path`,{d:`M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15`}]]};sy.node;var cy=new Set([`$$slots`,`$$events`,`$$legacy`]);function ly(e,t){let n=Qh(t,cy);lv(e,eg(()=>n,{get icon(){return sy}}))}var uy={name:`panel-bottom`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M3 15h18`}]]};uy.node;var dy=new Set([`$$slots`,`$$events`,`$$legacy`]);function fy(e,t){let n=Qh(t,dy);lv(e,eg(()=>n,{get icon(){return uy}}))}var py={name:`panels-top-left`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M3 9h18`}],[`path`,{d:`M9 21V9`}]],aliases:[`layout`]};py.node;var my=new Set([`$$slots`,`$$events`,`$$legacy`]);function hy(e,t){let n=Qh(t,my);lv(e,eg(()=>n,{get icon(){return py}}))}var gy={name:`power`,size:24,node:[[`path`,{d:`M12 2v10`}],[`path`,{d:`M18.4 6.6a9 9 0 1 1-12.77.04`}]]};gy.node;var _y=new Set([`$$slots`,`$$events`,`$$legacy`]);function vy(e,t){let n=Qh(t,_y);lv(e,eg(()=>n,{get icon(){return gy}}))}var yy={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]]};yy.node;var by=new Set([`$$slots`,`$$events`,`$$legacy`]);function xy(e,t){let n=Qh(t,by);lv(e,eg(()=>n,{get icon(){return yy}}))}var Sy={name:`settings-2`,size:24,node:[[`path`,{d:`M14 17H5`}],[`path`,{d:`M19 7h-9`}],[`circle`,{cx:`17`,cy:`17`,r:`3`}],[`circle`,{cx:`7`,cy:`7`,r:`3`}]]};Sy.node;var Cy=new Set([`$$slots`,`$$events`,`$$legacy`]);function wy(e,t){let n=Qh(t,Cy);lv(e,eg(()=>n,{get icon(){return Sy}}))}var Ty={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]]};Ty.node;var Ey=new Set([`$$slots`,`$$events`,`$$legacy`]);function Dy(e,t){let n=Qh(t,Ey);lv(e,eg(()=>n,{get icon(){return Ty}}))}var Oy={name:`shopping-bag`,size:24,node:[[`path`,{d:`M16 10a4 4 0 0 1-8 0`}],[`path`,{d:`M3.103 6.034h17.794`}],[`path`,{d:`M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`}]]};Oy.node;var ky=new Set([`$$slots`,`$$events`,`$$legacy`]);function Ay(e,t){let n=Qh(t,ky);lv(e,eg(()=>n,{get icon(){return Oy}}))}var jy={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]]};jy.node;var My=new Set([`$$slots`,`$$events`,`$$legacy`]);function Ny(e,t){let n=Qh(t,My);lv(e,eg(()=>n,{get icon(){return jy}}))}var Py={name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`}],[`path`,{d:`M14 11v6`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`}],[`path`,{d:`M3 6h18`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`}]],aliases:[`trash-2`]};Py.node;var Fy=new Set([`$$slots`,`$$events`,`$$legacy`]);function Iy(e,t){let n=Qh(t,Fy);lv(e,eg(()=>n,{get icon(){return Py}}))}var Ly={name:`volume-2`,size:24,node:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]]};Ly.node;var Ry=new Set([`$$slots`,`$$events`,`$$legacy`]);function zy(e,t){let n=Qh(t,Ry);lv(e,eg(()=>n,{get icon(){return Ly}}))}var By={name:`wifi-off`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`}],[`path`,{d:`m2 2 20 20`}]]};By.node;var Vy=new Set([`$$slots`,`$$events`,`$$legacy`]);function Hy(e,t){let n=Qh(t,Vy);lv(e,eg(()=>n,{get icon(){return By}}))}var Uy={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}]]};Uy.node;var Wy=new Set([`$$slots`,`$$events`,`$$legacy`]);function Gy(e,t){let n=Qh(t,Wy);lv(e,eg(()=>n,{get icon(){return Uy}}))}var Ky={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]]};Ky.node;var qy=new Set([`$$slots`,`$$events`,`$$legacy`]);function Jy(e,t){let n=Qh(t,qy);lv(e,eg(()=>n,{get icon(){return Ky}}))}function Yy(e){let t=e-1;return t*t*t+1}function Xy(e){let t=typeof e==`string`&&e.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return t?[parseFloat(t[1]),t[2]||`px`]:[e,`px`]}function Zy(e,{delay:t=0,duration:n=400,easing:r=Yy,x:i=0,y:a=0,opacity:o=0}={}){let s=getComputedStyle(e),c=+s.opacity,l=s.transform===`none`?``:s.transform,u=c*(1-o),[d,f]=Xy(i),[p,m]=Xy(a);return{delay:t,duration:n,easing:r,css:(e,t)=>`
			transform: ${l} translate(${(1-e)*d}${f}, ${(1-e)*p}${m});
			opacity: ${c-u*t}`}}function Qy(e,{delay:t=0,duration:n=400,easing:r=Yy,start:i=0,opacity:a=0}={}){let o=getComputedStyle(e),s=+o.opacity,c=o.transform===`none`?``:o.transform,l=1-i,u=s*(1-a);return{delay:t,duration:n,easing:r,css:(e,t)=>`
			transform: ${c} scale(${1-l*t});
			opacity: ${s-u*t}
		`}}var $y,eb,tb=null,nb=0;function rb(){return $y||($y=document.createElement(`div`),$y.className=`tip`,$y.setAttribute(`role`,`tooltip`),document.body.append($y),$y)}var ib=0;function ab(){clearInterval(ib),ib=setInterval(()=>{tb&&tb.isConnected&&tb.matches(`:hover`)&&!tb.closest(`[inert]`)||lb()},200)}var ob=()=>(tb||$y?.classList.contains(`on`))&&lb();for(let e of[`pointerdown`,`wheel`,`keydown`,`blur`])addEventListener(e,ob,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,ob),document.documentElement.addEventListener(`pointerleave`,ob),addEventListener(`pointerout`,e=>!e.relatedTarget&&ob(),!0);function sb(e,t){if(!e.isConnected||!e.matches(`:hover`))return;let n=rb();ab(),n.replaceChildren();let r=document.createElement(`span`);if(r.textContent=t.label,n.append(r),t.keys){let e=document.createElement(`span`);e.className=`tip-keys`,e.textContent=t.keys,n.append(e)}n.style.left=`0px`,n.style.top=`0px`,n.classList.remove(`on`);let i=e.getBoundingClientRect(),a=n.getBoundingClientRect();if(t.side===`left`||t.side===`right`){n.style.left=`${Math.round(t.side===`left`?i.left-a.width-10:i.right+10)}px`,n.style.top=`${Math.round(i.top+i.height/2-a.height/2)}px`,n.dataset.side=t.side,cb(e);return}let o=i.left+i.width/2-a.width/2;o=Math.max(6,Math.min(o,innerWidth-a.width-6));let s=i.bottom+8+a.height<innerHeight,c=s?i.bottom+8:i.top-a.height-8;n.style.left=`${Math.round(o)}px`,n.style.top=`${Math.round(c)}px`,n.dataset.side=s?`below`:`above`,cb(e)}function cb(e){requestAnimationFrame(()=>tb===e&&e.matches(`:hover`)&&$y.classList.add(`on`))}function lb(){clearTimeout(eb),clearInterval(ib),tb&&(nb=performance.now()+400),tb=null,$y?.classList.remove(`on`)}function ub(e,t){let n=typeof t==`string`?{label:t}:t,r=()=>{if(!n?.label)return;clearTimeout(eb),tb=e;let t=performance.now()<nb?0:n.delay??550;eb=setTimeout(()=>tb===e&&sb(e,n),t)};e.addEventListener(`pointerenter`,r),e.addEventListener(`pointerleave`,lb),e.addEventListener(`pointerdown`,lb);let i=!e.getAttribute(`aria-label`);return i&&n?.label&&e.setAttribute(`aria-label`,n.label),{update(t){n=typeof t==`string`?{label:t}:t,i&&n?.label&&e.setAttribute(`aria-label`,n.label),tb===e&&$y?.classList.contains(`on`)&&sb(e,n)},destroy(){tb===e&&lb(),e.removeEventListener(`pointerenter`,r),e.removeEventListener(`pointerleave`,lb),e.removeEventListener(`pointerdown`,lb)}}}var db=J(`<button><img alt="" draggable="false" class="svelte-2jllsh"/> <span></span></button>`),fb=J(`<button class="item small svelte-2jllsh"><!></button>`),pb=J(`<span class="badge svelte-2jllsh"><!></span>`),mb=J(`<span class="d svelte-2jllsh"> </span>`),hb=J(`<div role="toolbar" tabindex="-1"><div class="main svelte-2jllsh"><button data-toggle=""><!></button> <button class="item svelte-2jllsh" data-toggle=""><!></button> <!></div> <div class="tray svelte-2jllsh"><!> <button data-toggle=""><!> <!> <!> <!></button> <button data-toggle=""><span class="t svelte-2jllsh"> </span> <!></button> <button class="peek svelte-2jllsh" aria-label="Show desktop"></button></div></div>`);function gb(e,t){Ql(t,!0);let n={};i_.entryRect=e=>n[e]?.getBoundingClientRect()??null;let r=F(()=>{$.clock;let e=new Date;return{t:e.toLocaleTimeString(void 0,{hour:`numeric`,minute:`2-digit`,...Q.clock24===null?{}:{hourCycle:Q.clock24?`h23`:`h12`}}),d:e.toLocaleDateString(void 0,{day:`numeric`,month:`numeric`,year:`numeric`})}});function i(e){return e.launching&&!e.wins.length?`Opening ${e.name}…`:e.wins.length>1?`${e.name} (${e.wins.length} windows)`:e.name}function a(e,t){t.preventDefault();let n=t.currentTarget.getBoundingClientRect();i_.entryMenu(e.key,n.left+n.width/2,n.top-8)}function o(e,t){t.button===1&&e.app&&i_.start(e.app)}let s=e=>{let t=!$[e];$.launcher=$.quick=$.calendar=!1,$.menu=null,$[e]=t,t||i_.refocus()},c=e=>Qy(e,{start:.6,duration:Q.reduceMotion?0:220});var l=hb();let u;var d=z(l),f=z(d);let p;Iv(z(f),{size:22,strokeWidth:1.8}),P(f),ph(f,(e,t)=>ub?.(e,t),()=>({label:`Start`,keys:`Alt`}));var m=H(f,2);xy(z(m),{size:19,strokeWidth:1.9}),P(m),ph(m,(e,t)=>ub?.(e,t),()=>`Search`),Gm(H(m,2),17,()=>$.dock,e=>e.key,(e,t)=>{var r=db();let s;var l=z(r),u=H(l,2);let d;P(r),Gh(r,(e,t)=>n[t.key]=e,e=>n?.[e.key],()=>[K(t)]),ph(r,(e,t)=>ub?.(e,t),()=>i(K(t))),U(()=>{s=hh(r,1,`item app svelte-2jllsh`,null,s,{running:K(t).wins.length>0,active:K(t).active,launching:K(t).launching&&!K(t).wins.length}),Fh(l,`src`,K(t).icon),d=hh(u,1,`run svelte-2jllsh`,null,d,{many:K(t).wins.length>1})}),q(`click`,r,()=>i_.activate(K(t).key)),tm(`auxclick`,r,e=>o(K(t),e)),q(`contextmenu`,r,e=>a(K(t),e)),uh(3,r,()=>c),Y(e,r)}),P(d);var h=H(d,2),g=z(h),_=e=>{var t=fb();hy(z(t),{size:17,strokeWidth:1.8}),P(t),ph(t,(e,t)=>ub?.(e,t),()=>({label:`Back to Veil`,keys:"Alt `"})),q(`click`,t,()=>i_.host(`shards`)),Y(e,t)};Z(g,e=>{$.host&&e(_)});var v=H(g,2);let y;var b=z(v),ee=e=>{var t=pb();Nv(z(t),{size:15,strokeWidth:2}),P(t),Y(e,t)};Z(b,e=>{$.updates&&e(ee)});var x=H(b,2),te=e=>{hv(e,{size:15,strokeWidth:2})};Z(x,e=>{Q.quiet&&e(te)});var ne=H(x,2),S=e=>{Gy(e,{size:16,strokeWidth:2})},re=e=>{Hy(e,{size:16,strokeWidth:2})};Z(ne,e=>{$.online?e(S):e(re,-1)}),zy(H(ne,2),{size:16,strokeWidth:2}),P(v),ph(v,(e,t)=>ub?.(e,t),()=>`Quick settings`);var ie=H(v,2);let ae;var oe=z(ie),se=V(oe,!0),C=H(oe,2),ce=e=>{var t=mb(),n=V(t,!0);U(()=>X(n,K(r).d)),Y(e,t)};Z(C,e=>{Q.clockDate&&e(ce)}),P(ie),ph(ie,(e,t)=>ub?.(e,t),()=>new Date($.clock).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`}));var le=H(ie,2);ph(le,(e,t)=>ub?.(e,t),()=>({label:`Show desktop`,keys:`Alt D`})),P(h),P(l),U(()=>{u=hh(l,1,`bar svelte-2jllsh`,null,u,{hidden:$.hidden,left:Q.taskbar===`left`}),p=hh(f,1,`item start svelte-2jllsh`,null,p,{on:$.launcher}),y=hh(v,1,`item status svelte-2jllsh`,null,y,{on:$.quick}),ae=hh(ie,1,`item clock svelte-2jllsh`,null,ae,{on:$.calendar}),X(se,K(r).t)}),q(`mousedown`,l,e=>e.preventDefault()),q(`click`,f,()=>s(`launcher`)),q(`click`,m,()=>s(`launcher`)),q(`click`,v,()=>s(`quick`)),q(`click`,ie,()=>s(`calendar`)),q(`click`,le,()=>i_.showDesktop()),Y(e,l),$l()}nm([`mousedown`,`click`,`contextmenu`]);var _b=e=>1-(1-e)**3.2;function vb(e,{origin:t=`bottom`,y:n=8,duration:r=200}={}){return Q.reduceMotion?{duration:0}:{duration:r,easing:_b,css:e=>`opacity:${Math.min(1,e*1.6)};transform-origin:${t};transform:translateY(${(1-e)*n}px) scale(${.96+.04*e})`}}function yb(e,{duration:t=320}={}){return Q.reduceMotion?{duration:0}:{duration:t,easing:_b,css:e=>`opacity:${e};transform:translateY(${(1-e)*24}px) scale(${.97+.03*e})`}}function bb(e,{duration:t=200}={}){return Q.reduceMotion?{duration:0}:{duration:t,css:e=>`opacity:${e}`}}function xb(e){requestAnimationFrame(()=>e.focus({preventScroll:!0}))}var Sb=J(`<button class="clr svelte-11rp7sw" aria-label="Clear"><!></button>`),Cb=J(`<h3 class="svelte-11rp7sw">Apps</h3>`),wb=J(`<em class="svelte-11rp7sw"> </em>`),Tb=J(`<button><img alt="" class="svelte-11rp7sw"/> <span class="txt svelte-11rp7sw"><b class="svelte-11rp7sw"> </b><!></span></button>`),Eb=J(`<h3 class="svelte-11rp7sw">Best match</h3> <button><img alt="" class="svelte-11rp7sw"/> <span class="txt svelte-11rp7sw"><b class="svelte-11rp7sw"> </b><em class="svelte-11rp7sw"> </em></span> <span class="open svelte-11rp7sw">Open</span></button> <!> <!>`,1),Db=J(`<p class="none svelte-11rp7sw"> </p>`),Ob=J(`<div class="pane"><!> <h3 class="svelte-11rp7sw">Store</h3> <button><span class="glyph svelte-11rp7sw"><!></span> <span class="txt svelte-11rp7sw"><b class="svelte-11rp7sw"> </b><em class="svelte-11rp7sw">Apps you don't have yet</em></span></button></div>`),kb=J(`<button><img alt="" draggable="false" class="svelte-11rp7sw"/> <span class="svelte-11rp7sw"> </span></button>`),Ab=J(`<p class="none svelte-11rp7sw">Your apps show up here once VeilOS has started.</p>`),jb=J(`<div class="pane"><div class="head svelte-11rp7sw"><h3 class="svelte-11rp7sw">Pinned</h3> <button class="more svelte-11rp7sw">All apps <!></button></div> <div class="grid svelte-11rp7sw"></div> <!></div>`),Mb=J(`<div class="letter svelte-11rp7sw"> </div>`),Nb=J(`<!> <button><img alt="" class="svelte-11rp7sw"/> <span class="txt svelte-11rp7sw"><b class="svelte-11rp7sw"> </b><!></span></button>`,1),Pb=J(`<div class="pane"><div class="head svelte-11rp7sw"><h3 class="svelte-11rp7sw">All apps</h3> <button class="more svelte-11rp7sw"><!> Back</button></div> <!></div>`),Fb=J(`<div role="dialog" aria-label="Start"><label class="search svelte-11rp7sw"><!> <input placeholder="Search apps, settings and the Store" spellcheck="false" autocomplete="off" class="svelte-11rp7sw"/> <!></label> <div class="body svelte-11rp7sw"><!></div> <footer class="svelte-11rp7sw"><div class="me svelte-11rp7sw"><span class="av svelte-11rp7sw"> </span> <span class="who svelte-11rp7sw"><b class="svelte-11rp7sw"> </b></span></div> <button class="icon-btn"><!></button> <button class="icon-btn" data-toggle=""><!></button></footer></div>`);function Ib(e,t){Ql(t,!0);let n=[`chromium`,`firefox-esr`,`firefox`,`thunar`,`foot`,`veil-store`,`veil-settings`,`org.xfce.mousepad`,`geany`,`galculator`,`org.gnome.Evince`,`mpv`,`org.xfce.ristretto`,`com.github.maoschanz.drawing`,`abiword`,`org.gnumeric.gnumeric`,`xfce4-taskmanager`,`xarchiver`],r=new Set([`footclient`,`foot-server`,`thunar-bulk-rename`,`thunar-settings`,`org.xfce.mousepad-settings`,`fish`,`vim`,`htop`,`micro`,`nano`]),i=L(``),a=L(`home`),o=L(0),s=L(!1),c=L(void 0),l=F(()=>new Map($.apps.map(e=>[e.app.id,e.icon]))),u=F(()=>$.apps.map(e=>e.app).filter(e=>(!e.id.startsWith(`veil-`)||e.id===`veil-store`||e.id===`veil-settings`)&&!r.has(e.id)&&!e.id.startsWith(`display-im`))),d=F(()=>[...K(u)].sort((e,t)=>e.name.localeCompare(t.name))),f=F(()=>{let e=e=>{let t=n.indexOf(e.id);return t<0?1e3:t};return[...K(u)].filter(e=>!e.terminal).sort((t,n)=>e(t)-e(n)||t.name.localeCompare(n.name)).slice(0,18)}),p=F(()=>!!K(i).trim()),m=F(()=>K(p)?i_.search(K(i).trim()):[]),h=F(()=>K(p)?K(m):K(a)===`home`?K(f):K(d)),g=e=>{let t=e.name[0]?.toUpperCase()??`#`;return/[A-Z]/.test(t)?t:`#`},_=F(()=>+!!K(p)),v=F(()=>!K(p)&&K(a)===`home`?6:1);ff(()=>{K(i),K(a),R(o,0)}),ff(()=>{K(s)&&K(c)&&K(c).querySelector(`[data-i="${K(o)}"]`)?.scrollIntoView({block:`nearest`})});function y(e){i_.start(e),l_()}function b(){i_.openStore(K(i).trim()),l_()}function ee(e){let t=K(h).length+K(_),n=K(o);if(e.key===`ArrowDown`)n=Math.min(t-1,K(o)+K(v));else if(e.key===`ArrowUp`)n=Math.max(0,K(o)-K(v));else if(e.key===`ArrowRight`&&K(v)>1)n=Math.min(t-1,K(o)+1);else if(e.key===`ArrowLeft`&&K(v)>1)n=Math.max(0,K(o)-1);else if(e.key===`Enter`){e.preventDefault(),K(o)<K(h).length?y(K(h)[K(o)]):K(p)&&b();return}else if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),K(i)?R(i,``):K(a)===`all`?R(a,`home`):(l_(),i_.refocus());return}else return;e.preventDefault(),R(s,!0),R(o,n,!0)}function x(e,t){t.preventDefault();let n=$.pins.includes(e.id),r=e=>Yg(e,16);o_({x:t.clientX,y:t.clientY,items:[{label:`Open`,icon:r(vg),action:()=>y(e)},{label:n?`Unpin from taskbar`:`Pin to taskbar`,icon:r(n?Ag:jg),action:()=>i_.pin(e.id,!n)}]})}function te(e){let t=e.currentTarget.getBoundingClientRect(),n=e=>Yg(e,16);o_({x:t.left+t.width/2,y:t.top-6,above:!0,items:[{label:`Restart`,icon:n(Pg),action:()=>i_.power(`restart`)},{label:`Shut down`,icon:n(Ng),danger:!0,action:()=>i_.power(`shutdown`)}]})}function ne(){l_(),$.settingsPage=`home`,$.sheet=`settings`}let S=(e,t)=>Zy(e,{x:40*t,duration:Q.reduceMotion?0:260,opacity:0});var re=Fb();let ie;var ae=z(re),oe=z(ae);xy(oe,{size:17,strokeWidth:1.9});var se=H(oe,2);Ph(se),gf(()=>Vh(se,()=>K(i),e=>R(i,e))),ph(se,e=>xb?.(e));var C=H(se,2),ce=e=>{var t=Sb();Jy(z(t),{size:14}),P(t),q(`click`,t,()=>R(i,``)),Y(e,t)};Z(C,e=>{K(i)&&e(ce)}),P(ae);var le=H(ae,2),ue=z(le),de=e=>{var t=Ob(),n=z(t),r=e=>{let t=F(()=>K(m)[0]);var n=Eb(),r=H(B(n),2);let i;Fh(r,`data-i`,0);var a=z(r),c=H(a,2),u=z(c),d=V(u,!0),f=V(H(u),!0);P(c),_l(2),P(r);var p=H(r,2),h=e=>{Y(e,Cb())};Z(p,e=>{K(m).length>1&&e(h)}),Gm(H(p,2),19,()=>K(m).slice(1),e=>e.id,(e,t,n)=>{var r=Tb();let i;var a=z(r),c=H(a,2),u=z(c),d=V(u,!0),f=H(u),p=e=>{var n=wb(),r=V(n,!0);U(()=>X(r,K(t).generic||K(t).comment)),Y(e,n)};Z(f,e=>{(K(t).generic||K(t).comment)&&e(p)}),P(c),P(r),U(e=>{i=hh(r,1,`row svelte-11rp7sw`,null,i,{sel:K(o)===K(n)+1}),Fh(r,`data-i`,K(n)+1),Fh(a,`src`,e),X(d,K(t).name)},[()=>K(l).get(K(t).id)]),q(`click`,r,()=>y(K(t))),q(`contextmenu`,r,e=>x(K(t),e)),tm(`pointerenter`,r,()=>!K(s)&&R(o,K(n)+1)),Y(e,r)}),U(e=>{i=hh(r,1,`best svelte-11rp7sw`,null,i,{sel:K(o)===0}),Fh(a,`src`,e),X(d,K(t).name),X(f,K(t).generic||K(t).comment||`App`)},[()=>K(l).get(K(t).id)]),q(`click`,r,()=>y(K(t))),q(`contextmenu`,r,e=>x(K(t),e)),tm(`pointerenter`,r,()=>!K(s)&&R(o,0)),Y(e,n)},a=e=>{var t=Db(),n=V(t);U(e=>X(n,`No installed app matches “${e??``}”.`),[()=>K(i).trim()]),Y(e,t)};Z(n,e=>{K(m).length?e(r):e(a,-1)});var c=H(n,4);let u;var d=z(c);Ay(z(d),{size:18,strokeWidth:1.8}),P(d);var f=H(d,2),p=V(z(f));_l(),P(f),P(c),P(t),U(e=>{u=hh(c,1,`row svelte-11rp7sw`,null,u,{sel:K(o)===K(m).length}),Fh(c,`data-i`,K(m).length),X(p,`Find “${e??``}” in the Store`)},[()=>K(i).trim()]),q(`click`,c,b),tm(`pointerenter`,c,()=>!K(s)&&R(o,K(m).length,!0)),Y(e,t)},fe=e=>{var t=jb(),n=z(t),r=H(z(n),2);Dv(H(z(r)),{size:14,strokeWidth:2}),P(r),P(n);var i=H(n,2);Gm(i,23,()=>K(f),e=>e.id,(e,t,n)=>{var r=kb();let i,a;var c=z(r),u=V(H(c,2),!0);P(r),ph(r,(e,t)=>ub?.(e,t),()=>K(t).generic||K(t).comment||K(t).name),U(e=>{i=hh(r,1,`tile svelte-11rp7sw`,null,i,{sel:K(s)&&K(o)===K(n)}),Fh(r,`data-i`,K(n)),a=_h(r,``,a,{"--i":K(n)}),Fh(c,`src`,e),X(u,K(t).name)},[()=>K(l).get(K(t).id)]),q(`click`,r,()=>y(K(t))),q(`contextmenu`,r,e=>x(K(t),e)),Y(e,r)}),P(i);var c=H(i,2),u=e=>{Y(e,Ab())};Z(c,e=>{K(f).length||e(u)}),P(t),q(`click`,r,()=>R(a,`all`)),uh(1,t,()=>S,()=>-1),Y(e,t)},pe=e=>{var t=Pb(),n=z(t),r=H(z(n),2);wv(z(r),{size:14,strokeWidth:2}),_l(),P(r),P(n),Gm(H(n,2),19,()=>K(d),e=>e.id,(e,t,n)=>{var r=Nb(),i=B(r),a=e=>{var n=Mb(),r=V(n,!0);U(e=>X(r,e),[()=>g(K(t))]),Y(e,n)},c=F(()=>K(n)===0||g(K(d)[K(n)-1])!==g(K(t)));Z(i,e=>{K(c)&&e(a)});var u=H(i,2);let f;var p=z(u),m=H(p,2),h=z(m),_=V(h,!0),v=H(h),b=e=>{var n=wb(),r=V(n,!0);U(()=>X(r,K(t).generic)),Y(e,n)};Z(v,e=>{K(t).generic&&K(t).generic!==K(t).name&&e(b)}),P(m),P(u),U(e=>{f=hh(u,1,`row svelte-11rp7sw`,null,f,{sel:K(s)&&K(o)===K(n)}),Fh(u,`data-i`,K(n)),Fh(p,`src`,e),X(_,K(t).name)},[()=>K(l).get(K(t).id)]),q(`click`,u,()=>y(K(t))),q(`contextmenu`,u,e=>x(K(t),e)),Y(e,r)}),P(t),q(`click`,r,()=>R(a,`home`)),uh(1,t,()=>S,()=>1),Y(e,t)};Z(ue,e=>{K(p)?e(de):K(a)===`home`?e(fe,1):e(pe,-1)}),P(le),Gh(le,e=>R(c,e),()=>K(c));var me=H(le,2),he=z(me),ge=z(he),_e=V(ge,!0),ve=H(ge,2),ye=V(z(ve),!0);P(ve),P(he);var be=H(he,2);Dy(z(be),{size:17,strokeWidth:1.8}),P(be),ph(be,(e,t)=>ub?.(e,t),()=>`Settings`);var xe=H(be,2);vy(z(xe),{size:17,strokeWidth:1.8}),P(xe),ph(xe,(e,t)=>ub?.(e,t),()=>`Power`),P(me),P(re),U(e=>{ie=hh(re,1,`pop start svelte-11rp7sw`,null,ie,{left:Q.taskbar===`left`}),X(_e,e),X(ye,$.fullName||$.user)},[()=>($.fullName||$.user).slice(0,1).toUpperCase()]),q(`keydown`,se,ee),q(`pointermove`,le,()=>R(s,!1)),q(`click`,be,ne),q(`click`,xe,te),uh(3,re,()=>vb,()=>({origin:Q.taskbar===`left`?`bottom left`:`bottom`,y:24,duration:260})),Y(e,re),$l()}nm([`keydown`,`click`,`pointermove`,`contextmenu`]);var Lb={dark:{dark:!0,c:{bg:`#0a0a0a`,bg2:`#111111`,surface:`#141414`,surface2:`#1b1b1b`,raised:`#232323`,line:`rgba(255,255,255,0.08)`,text:`#ededed`,muted:`#9b9b9b`,faint:`#5e5e5e`,accent:`#ededed`,onAccent:`#0a0a0a`}},light:{dark:!1,c:{bg:`#f4f4f5`,bg2:`#ececee`,surface:`#ffffff`,surface2:`#f4f4f5`,raised:`#ffffff`,line:`rgba(0,0,0,0.09)`,text:`#111113`,muted:`#6b6b72`,faint:`#a1a1aa`,accent:`#111113`,onAccent:`#ffffff`}}},Rb=[{id:`mono`,name:`Mono`,hex:null},{id:`blue`,name:`Blue`,hex:`#5b8cff`},{id:`violet`,name:`Violet`,hex:`#9b87ff`},{id:`teal`,name:`Teal`,hex:`#36bfc6`},{id:`green`,name:`Green`,hex:`#45c07f`},{id:`amber`,name:`Amber`,hex:`#eba23a`},{id:`red`,name:`Red`,hex:`#ef6b6b`},{id:`pink`,name:`Pink`,hex:`#ef79a8`}],zb=typeof matchMedia==`function`?matchMedia(`(prefers-color-scheme: dark)`):null;function Bb(e){return e===`light`?!1:e!==`system`||!zb||zb.matches}function Vb(e){zb?.addEventListener(`change`,e)}function Hb(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.split(``).map(e=>e+e).join(``):t,16);return[n>>16&255,n>>8&255,n&255]}function Ub(e,t){let[n,r,i]=Hb(e);return`rgba(${n},${r},${i},${t})`}function Wb(e){let[t,n,r]=Hb(e).map(e=>(e/=255,e<=.03928?e/12.92:((e+.055)/1.055)**2.4));return .2126*t+.7152*n+.0722*r>.45?`#0b0b10`:`#ffffff`}function Gb(e){return e.startsWith(`#`)?e:Rb.find(t=>t.id===e)?.hex??null}function Kb(e,t){let n=Bb(e),r={...(n?Lb.dark:Lb.light).c},i=Gb(t);i&&(r.accent=i,r.onAccent=Wb(i));let a=document.documentElement.style;for(let[e,t]of Object.entries(r))a.setProperty(`--${e}`,t);a.setProperty(`--accent-soft`,Ub(r.accent,n?.16:.12)),a.setProperty(`--accent-ring`,Ub(r.accent,.45)),a.setProperty(`--hover`,n?`rgba(255,255,255,0.055)`:`rgba(0,0,0,0.045)`),a.setProperty(`--press`,n?`rgba(255,255,255,0.09)`:`rgba(0,0,0,0.075)`),a.setProperty(`--glass`,Ub(r.surface,n?.72:.78)),a.setProperty(`--shadow`,n?`0 18px 50px -12px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.3)`:`0 18px 50px -14px rgba(20,20,30,0.18), 0 2px 8px rgba(20,20,30,0.06)`),document.documentElement.dataset.scheme=n?`dark`:`light`,Object.assign(A,{bg:r.bg,surface:r.surface,surface2:r.surface2,raised:r.raised,line:r.line,line2:n?`rgba(255,255,255,0.14)`:`rgba(0,0,0,0.14)`,text:r.text,muted:r.muted,faint:r.faint,hover:n?`rgba(255,255,255,0.055)`:`rgba(0,0,0,0.045)`,press:n?`rgba(255,255,255,0.09)`:`rgba(0,0,0,0.075)`,accent:r.accent,dark:n})}var qb=J(`<button><span class="ic svelte-zn3aqq"><!></span> <span class="tt svelte-zn3aqq"><b class="svelte-zn3aqq">Full screen</b><em class="svelte-zn3aqq"> </em></span></button>`),Jb=J(`<button class="tile svelte-zn3aqq"><span class="ic svelte-zn3aqq"><!></span> <span class="tt svelte-zn3aqq"><b class="svelte-zn3aqq">Updates</b><em class="svelte-zn3aqq"> </em></span></button>`),Yb=J(`<button role="radio"></button>`),Xb=J(`<span class="svelte-zn3aqq"> </span>`),Zb=J(`<div class="note svelte-zn3aqq"><b> </b><!></div>`),Qb=J(`<div class="notes svelte-zn3aqq"><div class="nh svelte-zn3aqq"><span>Notifications</span><button class="icon-btn sm"><!></button></div> <!></div>`),$b=J(`<footer class="svelte-zn3aqq"><button class="link svelte-zn3aqq"><!>Back to Veil</button> <button class="link svelte-zn3aqq">Virtual Machines</button></footer>`),ex=J(`<div class="pop quick svelte-zn3aqq" role="dialog" aria-label="Quick settings"><header class="svelte-zn3aqq"><span class="av svelte-zn3aqq"> </span> <span class="who svelte-zn3aqq"><b class="svelte-zn3aqq"> </b><em class="svelte-zn3aqq">VeilOS</em></span> <button class="icon-btn"><!></button> <button class="icon-btn" data-toggle=""><!></button></header> <button class="date svelte-zn3aqq"><span> </span> <!></button> <div class="tiles svelte-zn3aqq"><button><span class="ic svelte-zn3aqq"><!></span> <span class="tt svelte-zn3aqq"><b class="svelte-zn3aqq">Dark mode</b><em class="svelte-zn3aqq"> </em></span></button> <button><span class="ic svelte-zn3aqq"><!></span> <span class="tt svelte-zn3aqq"><b class="svelte-zn3aqq">Do not disturb</b><em class="svelte-zn3aqq"> </em></span></button> <div><span class="ic svelte-zn3aqq"><!></span> <span class="tt svelte-zn3aqq"><b class="svelte-zn3aqq">Internet</b><em class="svelte-zn3aqq"> </em></span></div> <!></div> <div class="accents svelte-zn3aqq" role="radiogroup" aria-label="Accent"><!> <button class="more svelte-zn3aqq">More</button></div> <!> <!></div>`);function tx(e,t){Ql(t,!0);let n=F(()=>Q.theme===`veil`?$_.mode??`dark`:Q.theme),r=F(()=>Bb(K(n)));function i(e=`home`){l_(),$.settingsPage=e,$.sheet=`settings`}function a(e){let t=e.currentTarget.getBoundingClientRect(),n=e=>Yg(e,16);o_({x:t.right,y:t.top-6,above:!0,align:`right`,items:[{label:`Restart`,icon:n(Pg),action:()=>i_.power(`restart`)},{label:`Shut down`,icon:n(Ng),danger:!0,action:()=>i_.power(`shutdown`)}]})}var o=ex(),s=z(o),c=z(s),l=V(c,!0),u=H(c,2),d=V(z(u),!0);_l(),P(u);var f=H(u,2);Dy(z(f),{size:17,strokeWidth:1.8}),P(f),ph(f,(e,t)=>ub?.(e,t),()=>`Settings`);var p=H(f,2);vy(z(p),{size:17,strokeWidth:1.8}),P(p),ph(p,(e,t)=>ub?.(e,t),()=>`Power`),P(s);var m=H(s,2),h=z(m),g=V(h,!0);xv(H(h,2),{size:15,strokeWidth:1.8}),P(m);var _=H(m,2),v=z(_);let y;var b=z(v),ee=z(b),x=e=>{ry(e,{size:17,strokeWidth:1.9})},te=e=>{Ny(e,{size:17,strokeWidth:1.9})};Z(ee,e=>{K(r)?e(x):e(te,-1)}),P(b);var ne=H(b,2),S=V(H(z(ne)),!0);P(ne),P(v);var re=H(v,2);let ie;var ae=z(re),oe=z(ae),se=e=>{hv(e,{size:17,strokeWidth:1.9})},C=e=>{vv(e,{size:17,strokeWidth:1.9})};Z(oe,e=>{Q.quiet?e(se):e(C,-1)}),P(ae);var ce=H(ae,2),le=V(H(z(ce)),!0);P(ce),P(re);var ue=H(re,2);let de;var fe=z(ue),pe=z(fe),me=e=>{Gy(e,{size:17,strokeWidth:1.9})},he=e=>{Hy(e,{size:17,strokeWidth:1.9})};Z(pe,e=>{$.online?e(me):e(he,-1)}),P(fe);var ge=H(fe,2),_e=V(H(z(ge)),!0);P(ge),P(ue);var ve=H(ue,2),ye=e=>{var t=qb();let n;var r=z(t),i=z(r),a=e=>{Zv(e,{size:17,strokeWidth:1.9})},o=e=>{Jv(e,{size:17,strokeWidth:1.9})};Z(i,e=>{$.hostFull?e(a):e(o,-1)}),P(r);var s=H(r,2),c=V(H(z(s)),!0);P(s),P(t),U(()=>{n=hh(t,1,`tile svelte-zn3aqq`,null,n,{on:$.hostFull}),X(c,$.hostFull?`On`:`Off`)}),q(`click`,t,()=>i_.host(`fullscreen`)),Y(e,t)},be=e=>{var t=Jb(),n=z(t);Nv(z(n),{size:17,strokeWidth:1.9}),P(n);var r=H(n,2),i=V(H(z(r)),!0);P(r),P(t),U(()=>X(i,$.updates?`${$.updates} ready`:`Up to date`)),q(`click`,t,()=>{l_(),i_.openStore()}),Y(e,t)};Z(ve,e=>{$.host?e(ye):e(be,-1)}),P(_);var xe=H(_,2),Se=z(xe);Gm(Se,17,()=>Rb,e=>e.id,(e,t)=>{var n=Yb();let r,i;ph(n,(e,t)=>ub?.(e,t),()=>K(t).name),U(()=>{r=hh(n,1,`sw svelte-zn3aqq`,null,r,{on:Q.accent===K(t).id}),Fh(n,`aria-checked`,Q.accent===K(t).id),i=_h(n,``,i,{"--c":K(t).hex??`var(--text)`})}),q(`click`,n,()=>og(`accent`,K(t).id)),Y(e,n)});var Ce=H(Se,2);P(xe);var we=H(xe,2),Te=e=>{var t=Qb(),n=z(t),r=H(z(n));Iy(z(r),{size:14}),P(r),ph(r,(e,t)=>ub?.(e,t),()=>`Clear all`),P(n),Gm(H(n,2),17,()=>[...$.missed].reverse(),e=>e.id,(e,t)=>{var n=Zb(),r=z(n),i=V(r,!0),a=H(r),o=e=>{var n=Xb(),r=V(n,!0);U(()=>X(r,K(t).body)),Y(e,n)};Z(a,e=>{K(t).body&&e(o)}),P(n),U(()=>X(i,K(t).title)),Y(e,n)}),P(t),q(`click`,r,()=>$.missed=[]),Y(e,t)};Z(we,e=>{$.missed.length&&e(Te)});var Ee=H(we,2),De=e=>{var t=$b(),n=z(t);hy(z(n),{size:15,strokeWidth:1.8}),_l(),P(n);var r=H(n,2);P(t),q(`click`,n,()=>{l_(),i_.host(`shards`)}),q(`click`,r,()=>{l_(),i_.host(`machines`)}),Y(e,t)};Z(Ee,e=>{$.host&&e(De)}),P(o),U((e,t)=>{X(l,e),X(d,$.fullName||$.user),X(g,t),y=hh(v,1,`tile svelte-zn3aqq`,null,y,{on:K(r)}),X(S,K(r)?`On`:`Off`),ie=hh(re,1,`tile svelte-zn3aqq`,null,ie,{on:Q.quiet}),X(le,Q.quiet?`On`:`Off`),de=hh(ue,1,`tile static svelte-zn3aqq`,null,de,{on:$.online}),X(_e,$.online?`Connected`:`Offline`)},[()=>($.fullName||$.user).slice(0,1).toUpperCase(),()=>new Date($.clock).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`})]),q(`click`,f,()=>i()),q(`click`,p,a),q(`click`,m,()=>{$.quick=!1,$.calendar=!0}),q(`click`,v,()=>og(`theme`,K(r)?`light`:`dark`)),q(`click`,re,()=>og(`quiet`,!Q.quiet)),q(`click`,Ce,()=>i(`appearance`)),uh(3,o,()=>vb,()=>({origin:`bottom right`,y:14,duration:240})),Y(e,o),$l()}nm([`click`]);var nx=J(`<button class="today svelte-1vdefsa">Today</button>`),rx=J(`<span class="wd svelte-1vdefsa"> </span>`),ix=J(`<span> </span>`),ax=J(`<div class="pop cal svelte-1vdefsa" role="dialog" aria-label="Calendar"><div class="now svelte-1vdefsa"><b class="svelte-1vdefsa"> </b> <span class="svelte-1vdefsa"> </span></div> <div class="head svelte-1vdefsa"><span class="m svelte-1vdefsa"> </span> <!> <button class="icon-btn" aria-label="Previous month"><!></button> <button class="icon-btn" aria-label="Next month"><!></button></div> <div class="grid svelte-1vdefsa"><!> <!></div></div>`);function ox(e,t){Ql(t,!0);let n=F(()=>new Date($.clock)),r=L(0),i=F(()=>new Date(K(n).getFullYear(),K(n).getMonth()+K(r),1)),a=F(()=>(new Intl.Locale(navigator.language).getWeekInfo?.()?.firstDay??1)%7),o=F(()=>{let e=(K(i).getDay()-K(a)+7)%7,t=new Date(K(i).getFullYear(),K(i).getMonth()+1,0).getDate(),n=Array(e).fill(null);for(let e=1;e<=t;e++)n.push(e);return n}),s=F(()=>Array.from({length:7},(e,t)=>new Date(2024,0,7+K(a)+t).toLocaleDateString(void 0,{weekday:`narrow`}))),c=e=>e!==null&&K(r)===0&&e===K(n).getDate(),l=F(()=>K(n).toLocaleTimeString(void 0,{hour:`numeric`,minute:`2-digit`,...Q.clock24===null?{}:{hourCycle:Q.clock24?`h23`:`h12`}}));var u=ax(),d=z(u),f=z(d),p=V(f,!0),m=V(H(f,2),!0);P(d);var h=H(d,2),g=z(h),_=V(g,!0),v=H(g,2),y=e=>{var t=nx();q(`click`,t,()=>R(r,0)),Y(e,t)};Z(v,e=>{K(r)&&e(y)});var b=H(v,2);wv(z(b),{size:16}),P(b);var ee=H(b,2);Dv(z(ee),{size:16}),P(ee),P(h);var x=H(h,2),te=z(x);Gm(te,17,()=>K(s),Lm,(e,t)=>{var n=rx(),r=V(n,!0);U(()=>X(r,K(t))),Y(e,n)}),Gm(H(te,2),17,()=>K(o),Lm,(e,t)=>{var n=ix();let r;var i=V(n,!0);U(e=>{r=hh(n,1,`d svelte-1vdefsa`,null,r,{on:e}),X(i,K(t)??``)},[()=>c(K(t))]),Y(e,n)}),P(x),P(u),U((e,t)=>{X(p,K(l)),X(m,e),X(_,t)},[()=>K(n).toLocaleDateString(void 0,{weekday:`long`,month:`long`,day:`numeric`,year:`numeric`}),()=>K(i).toLocaleDateString(void 0,{month:`long`,year:`numeric`})]),q(`click`,b,()=>cd(r,-1)),q(`click`,ee,()=>cd(r)),uh(3,u,()=>vb,()=>({origin:`bottom right`,y:14,duration:240})),Y(e,u),$l()}nm([`click`]);var sx=J(`<div class="sep svelte-srcbzk"></div>`),cx=J(`<div class="hd svelte-srcbzk"> </div>`),lx=J(`<span class="ck svelte-srcbzk"></span>`),ux=J(`<span class="kbd"> </span>`),dx=J(`<button role="menuitem"><span class="ic svelte-srcbzk"><!></span> <span class="lb svelte-srcbzk"> </span> <!> <!></button>`),fx=J(`<div class="pop menu svelte-srcbzk" role="menu" tabindex="-1"></div>`);function px(e,t){Ql(t,!0);let n=L(void 0),r=L(dd({x:-9999,y:-9999})),i=L(-1),a=F(()=>t.menu.items.map((e,t)=>({it:e,i:t})).filter(({it:e})=>e.label&&!e.disabled));ff(()=>{if(!K(n))return;let e=K(n).offsetWidth,i=K(n).offsetHeight,a=t.menu.align===`right`?t.menu.x-e:t.menu.x,o=t.menu.above?t.menu.y-i:t.menu.y;t.menu.above&&!t.menu.align&&(a-=e/2),a=Math.max(8,Math.min(a,innerWidth-e-8)),o=Math.max(8,Math.min(o,innerHeight-i-8)),R(r,{x:a,y:o},!0)});function o(e){let n=t.menu.items[e];n?.action&&!n.disabled&&(l_(),i_.refocus(),n.action())}function s(e){let t=K(a).findIndex(({i:e})=>e===K(i));if(e.key===`ArrowDown`)R(i,K(a)[(t+1)%K(a).length]?.i??-1,!0);else if(e.key===`ArrowUp`)R(i,K(a)[(t-1+K(a).length)%K(a).length]?.i??-1,!0);else if(e.key===`Enter`&&K(i)>=0)o(K(i));else return;e.preventDefault()}var c=fx();let l;Gm(c,21,()=>t.menu.items,Lm,(e,t,n)=>{var r=mm(),a=B(r),s=e=>{Y(e,sx())},c=e=>{var n=cx(),r=V(n,!0);U(()=>X(r,K(t).heading)),Y(e,n)},l=e=>{var r=dx();let a;var s=z(r),c=z(s),l=e=>{var n=mm();Zm(B(n),()=>K(t).icon),Y(e,n)};Z(c,e=>{K(t).icon&&e(l)}),P(s);var u=H(s,2),d=V(u,!0),f=H(u,2),p=e=>{Y(e,lx())};Z(f,e=>{K(t).checked&&e(p)});var m=H(f,2),h=e=>{var n=ux(),r=V(n,!0);U(()=>X(r,K(t).hint)),Y(e,n)};Z(m,e=>{K(t).hint&&e(h)}),P(r),U(()=>{a=hh(r,1,`it svelte-srcbzk`,null,a,{danger:K(t).danger,sel:K(i)===n}),r.disabled=K(t).disabled,X(d,K(t).label)}),tm(`pointerenter`,r,()=>R(i,n,!0)),q(`click`,r,()=>o(n)),Y(e,r)};Z(a,e=>{K(t).sep?e(s):K(t).heading?e(c,1):e(l,-1)}),Y(e,r)}),P(c),Gh(c,e=>R(n,e),()=>K(n)),ph(c,e=>xb?.(e)),U(()=>l=_h(c,``,l,{left:`${K(r).x??``}px`,top:`${K(r).y??``}px`})),q(`keydown`,c,s),q(`contextmenu`,c,e=>e.preventDefault()),uh(3,c,()=>vb,()=>({origin:t.menu.above?`bottom`:`top left`,y:t.menu.above?6:-6,duration:180})),Y(e,c),$l()}nm([`keydown`,`contextmenu`,`click`]);function mx(e){let t=e-1;return t*t*t+1}function hx(e,{from:t,to:n},r={}){var{delay:i=0,duration:a=e=>Math.sqrt(e)*120,easing:o=mx}=r,s=getComputedStyle(e),c=s.transform===`none`?``:s.transform,[l,u]=s.transformOrigin.split(` `).map(parseFloat);l/=e.clientWidth,u/=e.clientHeight;var d=gx(e),f=e.clientWidth/n.width/d,p=e.clientHeight/n.height/d,m=t.left+t.width*l,h=t.top+t.height*u,g=n.left+n.width*l,_=n.top+n.height*u,v=(m-g)*f,y=(h-_)*p,b=t.width/n.width,ee=t.height/n.height;return{delay:i,duration:typeof a==`function`?a(Math.sqrt(v*v+y*y)):a,easing:o,css:(e,t)=>`transform: ${c} translate(${t*v}px, ${t*y}px) scale(${e+t*b}, ${e+t*ee});`}}function gx(e){if(`currentCSSZoom`in e)return e.currentCSSZoom;for(var t=e,n=1;t!==null;)n*=+getComputedStyle(t).zoom,t=t.parentElement;return n}var _x=Jh(()=>$),vx=J(`<img alt="" class="svelte-1o9ims"/>`),yx=J(`<span class="svelte-1o9ims"> </span>`),bx=J(`<button class="btn"> </button>`),xx=J(`<div class="toast svelte-1o9ims"><!> <div class="tx svelte-1o9ims"><b class="svelte-1o9ims"> </b> <!></div> <!> <button class="x svelte-1o9ims" aria-label="Dismiss"><!></button></div>`),Sx=J(`<div class="toasts svelte-1o9ims"></div>`);function Cx(e,t){Ql(t,!1),Kh();var n=Sx();Gm(n,13,()=>_x().toasts,e=>e.id,(e,t)=>{var n=xx(),r=z(n),i=e=>{var n=vx();U(()=>Fh(n,`src`,K(t).icon)),Y(e,n)};Z(r,e=>{K(t).icon&&e(i)});var a=H(r,2),o=z(a),s=V(o,!0),c=H(o,2),l=e=>{var n=yx(),r=V(n,!0);U(()=>X(r,K(t).body)),Y(e,n)};Z(c,e=>{K(t).body&&e(l)}),P(a);var u=H(a,2),d=e=>{var n=bx(),r=V(n,!0);U(()=>X(r,K(t).action.label)),q(`click`,n,()=>{K(t).action.run(),_x(_x().toasts=_x().toasts.filter(e=>e.id!==K(t).id))}),Y(e,n)};Z(u,e=>{K(t).action&&e(d)});var f=H(u,2);Jy(z(f),{size:14}),P(f),P(n),U(()=>X(s,K(t).title)),q(`click`,f,()=>_x(_x().toasts=_x().toasts.filter(e=>e.id!==K(t).id))),lh(n,()=>hx,()=>({duration:240})),uh(3,n,()=>vb,()=>({origin:`top right`,y:-10,duration:260})),Y(e,n)}),P(n),Y(e,n),$l()}nm([`click`]);var wx=J(`<div class="gtitle svelte-3mpkii"> </div>`),Tx=J(`<div class="group svelte-3mpkii"><!> <div class="card svelte-3mpkii"><!></div></div>`);function Ex(e,t){let n=tg(t,`title`,3,``);var r=Tx(),i=z(r),a=e=>{var t=wx(),r=V(t,!0);U(()=>X(r,n())),Y(e,t)};Z(i,e=>{n()&&e(a)});var o=H(i,2);Em(z(o),()=>t.children),P(o),P(r),Y(e,r)}var Dx=J(`<div class="desc svelte-1yl78v3"> </div>`),Ox=J(`<div class="control svelte-1yl78v3"><!></div>`),kx=J(`<div><div class="text svelte-1yl78v3"><div class="label svelte-1yl78v3"> </div> <!></div> <!></div>`);function Ax(e,t){Ql(t,!0);let n=tg(t,`desc`,3,``),r=tg(t,`stack`,3,!1),i=Xl(`settings-filter`),a=F(()=>!!i?.q&&!(t.label+` `+n()).toLowerCase().includes(i.q.toLowerCase()));var o=kx();let s;var c=z(o),l=z(c),u=V(l,!0),d=H(l,2),f=e=>{var t=Dx(),r=V(t,!0);U(()=>X(r,n())),Y(e,t)};Z(d,e=>{n()&&e(f)}),P(c);var p=H(c,2),m=e=>{var n=Ox();Em(z(n),()=>t.children),P(n),Y(e,n)};Z(p,e=>{t.children&&e(m)}),P(o),U(()=>{s=hh(o,1,`row svelte-1yl78v3`,null,s,{stack:r(),hidden:K(a)}),X(u,t.label)}),Y(e,o),$l()}var jx=J(`<button role="radio"><!> </button>`),Mx=J(`<div class="seg svelte-nja3vn" role="radiogroup"><span class="ind svelte-nja3vn"></span> <!></div>`);function Nx(e,t){Ql(t,!0);let n=tg(t,`value`,15),r=L(void 0),i=L(dd({x:0,w:0}));ff(()=>{if(n(),t.options,!K(r))return;let e=K(r).querySelector(`[data-v="${CSS.escape(String(n()))}"]`);e&&R(i,{x:e.offsetLeft,w:e.offsetWidth},!0)});var a=Mx(),o=z(a);let s;Gm(H(o,2),17,()=>t.options,e=>e.value,(e,r)=>{var i=jx();let a;var o=z(i),s=e=>{var t=mm();Qm(B(t),()=>K(r).icon,(e,t)=>{t(e,{size:14,strokeWidth:1.9})}),Y(e,t)};Z(o,e=>{K(r).icon&&e(s)});var c=H(o);P(i),U(()=>{Fh(i,`data-v`,K(r).value),Fh(i,`aria-checked`,K(r).value===n()),a=hh(i,1,`svelte-nja3vn`,null,a,{on:K(r).value===n()}),X(c,` ${K(r).label??``}`)}),q(`click`,i,()=>{n(K(r).value),t.onchange?.(K(r).value)}),Y(e,i)}),P(a),Gh(a,e=>R(r,e),()=>K(r)),U(()=>s=_h(o,``,s,{transform:`translateX(${K(i).x??``}px)`,width:`${K(i).w??``}px`})),Y(e,a),$l()}nm([`click`]);var Px=J(`<button role="switch"><span class="knob svelte-9qrkpz"></span></button>`);function Fx(e,t){Ql(t,!0);let n=tg(t,`checked`,15,!1),r=tg(t,`label`,3,``);var i=Px();let a;U(()=>{a=hh(i,1,`switch svelte-9qrkpz`,null,a,{on:n()}),Fh(i,`aria-checked`,n()),Fh(i,`aria-label`,r())}),q(`click`,i,()=>{n(!n()),t.onchange?.(n())}),Y(e,i),$l()}nm([`click`]);var Ix=J(`<button><!></button>`),Lx=J(`<button></button>`),Rx=J(`<div class="accents svelte-1in9v14"><!> <!></div>`),zx=J(`<!> <!>`,1),Bx=J(`<img alt="" class="svelte-1in9v14"/>`),Vx=J(`<span class="ph svelte-1in9v14"></span>`),Hx=J(`<button><!> <span> </span></button>`),Ux=J(`<div class="walls svelte-1in9v14"></div>`),Wx=J(`<!> <!> <!>`,1);function Gx(e,t){Ql(t,!0);let n=$_.mode!==null,r=[...n?[{value:`veil`,label:`Veil`,icon:Iv}]:[],{value:`dark`,label:`Dark`,icon:ry},{value:`light`,label:`Light`,icon:Ny},{value:`system`,label:`Auto`,icon:ey}],i=L(dd(Q.theme===`veil`&&!n?`dark`:Q.theme)),a=[[`glow`,`Glow`],[`dusk`,`Dusk`],[`grid`,`Grid`],[`plain`,`Plain`]],o=L(dd({}));ff(()=>{Q.theme,Q.accent;let e=!1;return setTimeout(async()=>{let t={};for(let[e]of a)t[e]=URL.createObjectURL(await cc(192,120,2,e).convertToBlob());if(!e){for(let e of Object.values(K(o)))URL.revokeObjectURL(e);R(o,t,!0)}},30),()=>e=!0});var s=Wx(),c=B(s);Ex(c,{title:`Theme`,children:(e,t)=>{var a=zx(),o=B(a);{let e=F(()=>n?`Veil follows the theme you chose in Veil. Auto follows this device.`:`Auto follows this device, dark at night if it does.`);Ax(o,{label:`Mode`,get desc(){return K(e)},children:(e,t)=>{Nx(e,{get options(){return r},onchange:e=>og(`theme`,e),get value(){return K(i)},set value(e){R(i,e,!0)}})},$$slots:{default:!0}})}Ax(H(o,2),{label:`Accent colour`,desc:`Buttons, switches and highlights.`,stack:!0,children:(e,t)=>{var r=Rx(),i=z(r),a=e=>{var t=Ix();let n;Iv(z(t),{size:13,strokeWidth:2}),P(t),ph(t,(e,t)=>ub?.(e,t),()=>`As in Veil`),U(()=>n=hh(t,1,`sw veil svelte-1in9v14`,null,n,{on:Q.accent===`veil`})),q(`click`,t,()=>og(`accent`,`veil`)),Y(e,t)};Z(i,e=>{n&&e(a)}),Gm(H(i,2),17,()=>Rb,e=>e.id,(e,t)=>{var n=Lx();let r,i;ph(n,(e,t)=>ub?.(e,t),()=>K(t).name),U(()=>{r=hh(n,1,`sw svelte-1in9v14`,null,r,{on:Q.accent===K(t).id}),Fh(n,`aria-label`,K(t).name),i=_h(n,``,i,{"--c":K(t).hex??`var(--text)`})}),q(`click`,n,()=>og(`accent`,K(t).id)),Y(e,n)}),P(r),Y(e,r)},$$slots:{default:!0}}),Y(e,a)},$$slots:{default:!0}});var l=H(c,2);Ex(l,{title:`Wallpaper`,children:(e,t)=>{Ax(e,{label:`Background`,desc:`Behind your windows.`,stack:!0,children:(e,t)=>{var n=Ux();Gm(n,21,()=>a,([e,t])=>e,(e,t)=>{var n=F(()=>Fc(K(t),2));let r=()=>K(n)[0],i=()=>K(n)[1];var a=Hx();let s;var c=z(a),l=e=>{var t=Bx();U(()=>Fh(t,`src`,K(o)[r()])),Y(e,t)},u=e=>{Y(e,Vx())};Z(c,e=>{K(o)[r()]?e(l):e(u,-1)});var d=V(H(c,2),!0);P(a),U(()=>{s=hh(a,1,`wall svelte-1in9v14`,null,s,{on:Q.wallpaper===r()}),X(d,i())}),q(`click`,a,()=>og(`wallpaper`,r())),Y(e,a)}),P(n),Y(e,n)},$$slots:{default:!0}})},$$slots:{default:!0}}),Ex(H(l,2),{title:`Motion`,children:(e,t)=>{Ax(e,{label:`Reduce motion`,desc:`Windows and menus appear without animating.`,children:(e,t)=>{Fx(e,{get checked(){return Q.reduceMotion},onchange:e=>og(`reduceMotion`,e)})},$$slots:{default:!0}})},$$slots:{default:!0}}),Y(e,s),$l()}nm([`click`]);var Kx=J(`<button class="btn">Reset taskbar</button>`),qx=J(`<!> <!> <!>`,1),Jx=J(`<!> <!>`,1),Yx=J(`<button class="btn">Clear</button>`);function Xx(e,t){Ql(t,!0);let n=L(dd(Q.clock24===null?`auto`:Q.clock24?`24`:`12`)),r=L(dd(Q.taskbar)),i=e=>og(`clock24`,e===`auto`?null:e===`24`);var a=qx(),o=B(a);Ex(o,{title:`Taskbar`,children:(e,t)=>{var n=qx(),i=B(n);Ax(i,{label:`Alignment`,desc:`Where Start and your apps sit.`,children:(e,t)=>{Nx(e,{options:[{value:`center`,label:`Center`},{value:`left`,label:`Left`}],onchange:e=>og(`taskbar`,e),get value(){return K(r)},set value(e){R(r,e,!0)}})},$$slots:{default:!0}});var a=H(i,2);Ax(a,{label:`Pinned apps`,desc:`Right-click an app in the taskbar or Start to pin it or unpin it.`,children:(e,t)=>{var n=Kx();q(`click`,n,()=>i_.resetPins()),Y(e,n)},$$slots:{default:!0}}),Ax(H(a,2),{label:`Open Start with Alt`,desc:`Tap Alt on its own to open or close Start.`,children:(e,t)=>{Fx(e,{get checked(){return Q.altMenu},onchange:e=>og(`altMenu`,e)})},$$slots:{default:!0}}),Y(e,n)},$$slots:{default:!0}});var s=H(o,2);Ex(s,{title:`Clock`,children:(e,t)=>{var r=Jx(),a=B(r);Ax(a,{label:`Time format`,children:(e,t)=>{Nx(e,{options:[{value:`auto`,label:`Auto`},{value:`12`,label:`1:00 PM`},{value:`24`,label:`13:00`}],onchange:i,get value(){return K(n)},set value(e){R(n,e,!0)}})},$$slots:{default:!0}}),Ax(H(a,2),{label:`Show the date`,desc:`Under the time in the taskbar.`,children:(e,t)=>{Fx(e,{get checked(){return Q.clockDate},onchange:e=>og(`clockDate`,e)})},$$slots:{default:!0}}),Y(e,r)},$$slots:{default:!0}}),Ex(H(s,2),{title:`Notifications`,children:(e,t)=>{var n=Jx(),r=B(n);Ax(r,{label:`Do not disturb`,desc:`Notifications wait in quick settings instead of popping up.`,children:(e,t)=>{Fx(e,{get checked(){return Q.quiet},onchange:e=>og(`quiet`,e)})},$$slots:{default:!0}});var i=H(r,2),a=e=>{{let t=F(()=>`${$.missed.length} you haven't seen.`);Ax(e,{label:`Waiting notifications`,get desc(){return K(t)},children:(e,t)=>{var n=Yx();q(`click`,n,()=>$.missed=[]),Y(e,n)},$$slots:{default:!0}})}};Z(i,e=>{$.missed.length&&e(a)}),Y(e,n)},$$slots:{default:!0}}),Y(e,a),$l()}nm([`click`]);var Zx=J(`<div class="slider svelte-1rrbv9a"><input type="range" class="svelte-1rrbv9a"/> <span class="val svelte-1rrbv9a"> </span></div>`);function Qx(e,t){Ql(t,!0);let n=tg(t,`value`,15,0),r=tg(t,`min`,3,0),i=tg(t,`max`,3,1),a=tg(t,`step`,3,.01),o=tg(t,`format`,3,e=>e),s=F(()=>(n()-r())/(i()-r())*100);var c=Zx(),l=z(c);Ph(l);let u;var d=V(H(l,2),!0);P(c),U(e=>{Fh(l,`min`,r()),Fh(l,`max`,i()),Fh(l,`step`,a()),u=_h(l,``,u,{"--p":`${K(s)??``}%`}),X(d,e)},[()=>o()(n())]),Vh(l,n),Y(e,c),$l()}var $x=J(`<!> <!>`,1),eS=J(`<span class="kbd svelte-15yvnxa"> </span>`),tS=J(`<span class="keys svelte-15yvnxa"></span>`);function nS(e,t){Ql(t,!0);let n=L(dd(Q.scroll));ff(()=>og(`scroll`,Math.round(K(n)*100)/100));let r=[[`Alt`,`Open or close Start`],[`Alt Tab`,`Switch between windows`],[`Alt ← / →`,`Snap a window to half the screen`],[`Alt ↑`,`Maximize`],[`Alt ↓`,`Restore, then minimize`],[`Alt F4`,`Close the window`],[`Alt D`,`Show the desktop`],[`Alt E`,`Open Files`],[`Alt T`,`Open a terminal`],[`Alt + drag`,`Move a window from anywhere in it`],[`Alt + right-drag`,`Resize a window`]];var i=$x(),a=B(i);Ex(a,{title:`Scrolling`,children:(e,t)=>{var r=$x(),i=B(r);Ax(i,{label:`Natural scrolling`,desc:`Content moves the way your fingers do, as on a phone.`,children:(e,t)=>{Fx(e,{get checked(){return Q.natural},onchange:e=>og(`natural`,e)})},$$slots:{default:!0}}),Ax(H(i,2),{label:`Scroll speed`,children:(e,t)=>{Qx(e,{min:.5,max:2,step:.1,format:e=>`${e.toFixed(1)}×`,get value(){return K(n)},set value(e){R(n,e,!0)}})},$$slots:{default:!0}}),Y(e,r)},$$slots:{default:!0}}),Ex(H(a,2),{title:`Keyboard shortcuts`,children:(e,t)=>{var n=mm();Gm(B(n),17,()=>r,([e,t])=>e,(e,t)=>{var n=F(()=>Fc(K(t),2));let r=()=>K(n)[0],i=()=>K(n)[1];Ax(e,{get label(){return i()},children:(e,t)=>{var n=tS();Gm(n,21,()=>r().split(` `),Lm,(e,t)=>{var n=eS(),r=V(n,!0);U(()=>X(r,K(t))),Y(e,n)}),P(n),Y(e,n)},$$slots:{default:!0}})}),Y(e,n)},$$slots:{default:!0}}),Y(e,i),$l()}var rS=J(`<option> </option>`),iS=J(`<select class="field svelte-1uez7jf"><!><!></select>`),aS=J(`<button class="btn">Use it</button>`),oS=J(`<!> <!>`,1),sS=J(`<p class="note err"> </p>`);function cS(e,t){Ql(t,!0);let n=Intl.supportedValuesOf?.(`timeZone`)??[],r=Intl.DateTimeFormat().resolvedOptions().timeZone,i=L(``),a=L(!1),o=L(``);r_(`cat /etc/timezone 2>/dev/null || readlink /etc/localtime | sed "s#.*/zoneinfo/##"`).then(e=>R(i,e||`Etc/UTC`,!0)).catch(e=>R(o,String(e.message??e),!0));async function s(e){if(/^[A-Za-z0-9_+\-/]+$/.test(e)){R(a,!0),R(o,``);try{await r_(`[ -e "/usr/share/zoneinfo/$1" ] && ln -sf "/usr/share/zoneinfo/$1" /etc/localtime && echo "$1" > /etc/timezone`,{root:!0,args:[e]}),R(i,e,!0)}catch(e){R(o,String(e.message??e),!0)}R(a,!1)}}let c=e=>e.replace(/_/g,` `).replace(/\//g,` / `);var l=oS(),u=B(l);Ex(u,{title:`Time zone`,children:(e,t)=>{var o=oS(),l=B(o);Ax(l,{label:`Time zone`,desc:`The time the apps in VeilOS show. The taskbar's clock follows this device.`,children:(e,t)=>{var r=iS(),o=z(r),l=e=>{var t=rS(),n=V(t,!0),r={};U(e=>{X(n,e),r!==(r=K(i))&&(t.value=(t.__value=r)??``)},[()=>c(K(i))]),Y(e,t)},u=F(()=>K(i)&&!n.includes(K(i)));Z(o,e=>{K(u)&&e(l)}),Gm(H(o),16,()=>n,e=>e,(e,t)=>{var n=rS(),r=V(n,!0),i={};U(e=>{X(r,e),i!==(i=t)&&(n.value=(n.__value=i)??``)},[()=>c(t)]),Y(e,n)}),P(r);var d;Sh(r),U(()=>{r.disabled=K(a)||!K(i),d!==(d=K(i))&&(r.value=(r.__value=d)??``,xh(r,d))}),q(`change`,r,e=>s(e.currentTarget.value)),Y(e,r)},$$slots:{default:!0}});var u=H(l,2),d=e=>{{let t=F(()=>c(r));Ax(e,{get label(){return`This device is in ${K(t)??``}`},desc:`Use the same time zone in VeilOS.`,children:(e,t)=>{var n=aS();U(()=>n.disabled=K(a)),q(`click`,n,()=>s(r)),Y(e,n)},$$slots:{default:!0}})}};Z(u,e=>{r&&K(i)&&r!==K(i)&&e(d)}),Y(e,o)},$$slots:{default:!0}});var d=H(u,2),f=e=>{var t=sS(),n=V(t,!0);U(()=>X(n,K(o))),Y(e,t)};Z(d,e=>{K(o)&&e(f)}),Y(e,l),$l()}nm([`change`,`click`]);var lS=J(`<p class="note">Default apps need xdg-utils. Install it from the Store, or in a terminal: <code>sudo apt install xdg-utils</code></p>`),uS=J(`<option>Not set</option>`),dS=J(`<option> </option>`),fS=J(`<select class="field svelte-9t0dm1"><!><!><!></select>`),pS=J(`<p class="note err"> </p>`),mS=J(`<!> <!>`,1);function hS(e,t){Ql(t,!0);let n=[{id:`web`,label:`Web browser`,desc:`Links and web pages.`,mimes:[`x-scheme-handler/http`,`x-scheme-handler/https`,`text/html`],cats:[`WebBrowser`]},{id:`files`,label:`Files`,desc:`Folders.`,mimes:[`inode/directory`],cats:[`FileManager`]},{id:`text`,label:`Text editor`,desc:`Text files and code.`,mimes:[`text/plain`],cats:[`TextEditor`,`IDE`]},{id:`images`,label:`Pictures`,desc:`Photos and images.`,mimes:[`image/png`,`image/jpeg`,`image/gif`,`image/webp`],cats:[`Viewer`,`Graphics`,`Photography`]},{id:`video`,label:`Videos & music`,desc:`Video and audio files.`,mimes:[`video/mp4`,`video/webm`,`video/x-matroska`,`audio/mpeg`,`audio/ogg`,`audio/flac`],cats:[`Player`,`Video`,`Audio`,`AudioVideo`]},{id:`pdf`,label:`Documents`,desc:`PDFs.`,mimes:[`application/pdf`],cats:[`Viewer`,`Office`]}],r=L(dd({})),i=L(``),a=L(!1);r_(`command -v xdg-mime >/dev/null || exit 3; for m in ${n.map(e=>e.mimes[0]).join(` `)}; do printf '%s=%s\\n' "$m" "$(xdg-mime query default "$m")"; done`).then(e=>{let t=Object.fromEntries(e.split(`
`).map(e=>e.split(`=`)));R(r,Object.fromEntries(n.map(e=>[e.id,(t[e.mimes[0]]??``).replace(/\.desktop$/,``)])),!0)}).catch(e=>String(e.message).includes(`exit 3`)?R(a,!0):R(i,String(e.message??e),!0));let o=e=>$.apps.map(e=>e.app).filter(t=>!t.id.startsWith(`veil-`)&&t.categories.some(t=>e.includes(t)));async function s(e,t){R(i,``);try{await r_(`d="$1"; shift; xdg-mime default "$d.desktop" "$@"`,{args:[t,...e.mimes]}),R(r,{...K(r),[e.id]:t},!0)}catch(e){R(i,String(e.message??e),!0)}}var c=mS(),l=B(c),u=e=>{Y(e,lS())},d=e=>{Ex(e,{children:(e,t)=>{var i=mm();Gm(B(i),17,()=>n,e=>e.id,(e,t)=>{let n=F(()=>o(K(t).cats));Ax(e,{get label(){return K(t).label},get desc(){return K(t).desc},children:(e,i)=>{var a=fS(),o=z(a),c=e=>{var t=uS();t.value=t.__value=``,Y(e,t)};Z(o,e=>{K(r)[K(t).id]||e(c)});var l=H(o),u=e=>{var n=dS(),i=V(n,!0),a={};U(()=>{X(i,K(r)[K(t).id]),a!==(a=K(r)[K(t).id])&&(n.value=(n.__value=a)??``)}),Y(e,n)},d=F(()=>K(r)[K(t).id]&&!K(n).some(e=>e.id===K(r)[K(t).id]));Z(l,e=>{K(d)&&e(u)}),Gm(H(l),17,()=>K(n),e=>e.id,(e,t)=>{var n=dS(),r=V(n,!0),i={};U(()=>{X(r,K(t).name),i!==(i=K(t).id)&&(n.value=(n.__value=i)??``)}),Y(e,n)}),P(a);var f;Sh(a),U(()=>{a.disabled=!K(n).length,f!==(f=K(r)[K(t).id]??``)&&(a.value=(a.__value=f)??``,xh(a,f))}),q(`change`,a,e=>s(K(t),e.currentTarget.value)),Y(e,a)},$$slots:{default:!0}})}),Y(e,i)},$$slots:{default:!0}})};Z(l,e=>{K(a)?e(u):e(d,-1)});var f=H(l,2),p=e=>{var t=pS(),n=V(t,!0);U(()=>X(n,K(i))),Y(e,t)};Z(f,e=>{K(i)&&e(p)}),Y(e,c),$l()}nm([`change`]);var gS=J(`<div class="meter svelte-io1nal"><span class="svelte-io1nal"></span></div>`),_S=J(`<button class="btn">Clear</button>`),vS=J(`<button class="btn">Empty</button>`),yS=J(`<button class="btn">Remove</button>`),bS=J(`<!> <!> <!> <!>`,1),xS=J(`<p class="note"> </p>`),SS=J(`<p class="note err"> </p>`);function CS(e,t){Ql(t,!0);let n=L(null),r=L(dd({})),i=L(``),a=L(``);async function o(){try{let[e,...t]=(await r_(`
    df -B1 --output=size,used,avail / | tail -1
    for p in "$HOME/.cache" "$HOME/.local/share/Trash" /var/cache/apt/archives "$HOME/.var/app"; do
      printf '%s %s\\n' "$(du -sb "$p" 2>/dev/null | cut -f1)" "$p"
    done`)).split(`
`),[i,a,o]=e.trim().split(/\s+/).map(Number);R(n,{size:i,used:a,free:o},!0),R(r,Object.fromEntries(t.map(e=>{let t=e.indexOf(` `);return[e.slice(t+1).replace(/^.*\/(\.cache|Trash|archives|app)$/,`$1`),Number(e.slice(0,t))||0]})),!0)}catch(e){R(a,String(e.message??e),!0)}}o();let s=e=>e>=1e9?`${(e/1e9).toFixed(1)} GB`:e>=1e6?`${Math.round(e/1e6)} MB`:e>=1e3?`${Math.round(e/1e3)} KB`:`${e} B`;async function c(e,t,n=!1){R(i,e,!0),R(a,``);try{await r_(t,{root:n}),c_({title:`Cleaned up`,body:e}),await o()}catch(e){R(a,String(e.message??e),!0)}R(i,``)}var l=bS(),u=B(l);Ex(u,{title:`This computer`,children:(e,t)=>{var r=mm(),i=B(r),a=e=>{{let t=F(()=>s(K(n).used)),r=F(()=>s(K(n).free)),i=F(()=>s(K(n).size)),a=F(()=>$.info.saved?`Saved in this browser, so it stays when you close the tab.`:`Not saved: changes go away when the tab closes.`);Ax(e,{get label(){return`${K(t)??``} used`},get desc(){return`${K(r)??``} free of ${K(i)??``}. ${K(a)??``}`},stack:!0,children:(e,t)=>{var r=gS(),i=z(r);let a;P(r),U(e=>a=_h(i,``,a,{width:e}),[()=>`${Math.min(100,K(n).used/K(n).size*100)}%`]),Y(e,r)},$$slots:{default:!0}})}},o=e=>{Ax(e,{label:`Measuring…`})};Z(i,e=>{K(n)?e(a):e(o,-1)}),Y(e,r)},$$slots:{default:!0}});var d=H(u,2);Ex(d,{title:`Tidy up`,children:(e,t)=>{var n=bS(),a=B(n);{let e=F(()=>`${s(K(r)[`.cache`]??0)}. Apps make these again when they need them.`);Ax(a,{label:`Apps' temporary files`,get desc(){return K(e)},children:(e,t)=>{var n=_S();U(()=>n.disabled=!!K(i)||!K(r)[`.cache`]),q(`click`,n,()=>c(`Apps' temporary files`,`rm -rf "$HOME/.cache/"* 2>/dev/null; true`)),Y(e,n)},$$slots:{default:!0}})}var o=H(a,2);{let e=F(()=>`${s(K(r).Trash??0)} in the Trash.`);Ax(o,{label:`Trash`,get desc(){return K(e)},children:(e,t)=>{var n=vS();U(()=>n.disabled=!!K(i)||!K(r).Trash),q(`click`,n,()=>c(`Trash`,`rm -rf "$HOME/.local/share/Trash/files/"* "$HOME/.local/share/Trash/info/"* 2>/dev/null; true`)),Y(e,n)},$$slots:{default:!0}})}var l=H(o,2);{let e=F(()=>`${s(K(r).archives??0)} of packages the Store already installed.`);Ax(l,{label:`Downloaded installers`,get desc(){return K(e)},children:(e,t)=>{var n=yS();U(()=>n.disabled=!!K(i)||!K(r).archives),q(`click`,n,()=>c(`Downloaded installers`,`apt-get clean`,!0)),Y(e,n)},$$slots:{default:!0}})}Ax(H(l,2),{label:`Unused Flatpak runtimes`,desc:`Parts of Flatpak apps nothing uses any more.`,children:(e,t)=>{var n=yS();U(()=>n.disabled=!!K(i)),q(`click`,n,()=>c(`Unused Flatpak runtimes`,`command -v flatpak >/dev/null || exit 0; flatpak uninstall --unused -y --noninteractive`,!0)),Y(e,n)},$$slots:{default:!0}}),Y(e,n)},$$slots:{default:!0}});var f=H(d,2),p=e=>{var t=xS(),n=V(t);U(e=>X(n,`Cleaning up ${e??``}…`),[()=>K(i).toLowerCase()]),Y(e,t)};Z(f,e=>{K(i)&&e(p)});var m=H(f,2),h=e=>{var t=SS(),n=V(t,!0);U(()=>X(n,K(a))),Y(e,t)};Z(m,e=>{K(a)&&e(h)}),Y(e,l),$l()}nm([`click`]);var wS=J(`<span class="v svelte-64r5vh"> </span>`),TS=J(`<!> <!>`,1),ES=J(`<!> <!> <!> <!>`,1),DS=J(`<button class="btn">Open the Store</button>`),OS=J(`<button class="btn">Restart</button>`),kS=J(`<button class="btn danger">Shut down</button>`),AS=J(`<div class="hero svelte-64r5vh"><span class="logo svelte-64r5vh"><!></span> <div><h2 class="svelte-64r5vh">VeilOS</h2> <p class="svelte-64r5vh"> </p></div></div> <!> <!> <!>`,1);function jS(e,t){Ql(t,!0);let n=L(null);r_('. /etc/os-release; printf "%s\\n%s\\n" "${VERSION:-$VERSION_ID}" "${DEBIAN_VERSION_FULL:-$(cat /etc/debian_version 2>/dev/null)}"; uname -r').then(e=>{let[t,r,i]=e.split(`
`);R(n,{version:t??``,debian:r??``,kernel:i??``},!0)}).catch(()=>{});let r=F(()=>$.info.memMiB>=1024?`${($.info.memMiB/1024).toFixed($.info.memMiB%1024?1:0)} GB`:`${$.info.memMiB} MB`);var i=AS(),a=B(i),o=z(a);Iv(z(o),{size:34,strokeWidth:1.6}),P(o);var s=H(o,2),c=V(H(z(s),2),!0);P(s),P(a);var l=H(a,2);Ex(l,{title:`This computer`,children:(e,t)=>{var i=ES(),a=B(i);Ax(a,{label:`Processor`,desc:`ARM64, emulated in your browser.`,children:(e,t)=>{var n=wS(),r=V(n);U(()=>X(r,`${$.info.cpus??``} ${$.info.cpus===1?`core`:`cores`}`)),Y(e,n)},$$slots:{default:!0}});var o=H(a,2);Ax(o,{label:`Memory`,children:(e,t)=>{var n=wS(),i=V(n,!0);U(()=>X(i,K(r))),Y(e,n)},$$slots:{default:!0}});var s=H(o,2),c=e=>{var t=TS(),r=B(t);Ax(r,{label:`Based on`,children:(e,t)=>{var r=wS(),i=V(r);U(()=>X(i,`Debian ${K(n).debian??``}`)),Y(e,r)},$$slots:{default:!0}}),Ax(H(r,2),{label:`Linux`,children:(e,t)=>{var r=wS(),i=V(r,!0);U(()=>X(i,K(n).kernel)),Y(e,r)},$$slots:{default:!0}}),Y(e,t)};Z(s,e=>{K(n)&&e(c)});var l=H(s,2);{let e=F(()=>$.info.saved?`Kept in this browser between visits.`:`Not saved: open VeilOS in one tab only to keep changes.`);Ax(l,{label:`Your files`,get desc(){return K(e)}})}Y(e,i)},$$slots:{default:!0}});var u=H(l,2);Ex(u,{title:`Updates`,children:(e,t)=>{{let t=F(()=>$.updates?`${$.updates} updates ready`:`Apps and the system`);Ax(e,{get label(){return K(t)},desc:`The Store keeps your apps and VeilOS up to date.`,children:(e,t)=>{var n=DS();q(`click`,n,()=>{$.sheet=null,i_.openStore()}),Y(e,n)},$$slots:{default:!0}})}},$$slots:{default:!0}}),Ex(H(u,2),{title:`Power`,children:(e,t)=>{var n=TS(),r=B(n);Ax(r,{label:`Restart`,desc:`Closes every app and starts VeilOS again.`,children:(e,t)=>{var n=OS();q(`click`,n,()=>i_.power(`restart`)),Y(e,n)},$$slots:{default:!0}}),Ax(H(r,2),{label:`Shut down`,desc:`Closes every app and turns VeilOS off.`,children:(e,t)=>{var n=kS();q(`click`,n,()=>i_.power(`shutdown`)),Y(e,n)},$$slots:{default:!0}}),Y(e,n)},$$slots:{default:!0}}),U(()=>X(c,K(n)?`Version ${K(n).version}`:`A whole computer, in your browser`)),Y(e,i),$l()}nm([`click`]);var MS=J(`<button class="clr svelte-f55ww3" aria-label="Clear"><!></button>`),NS=J(`<button><!><span class="svelte-f55ww3"> </span></button>`),PS=J(`<section class="found svelte-f55ww3"><h2 class="svelte-f55ww3"> </h2><!></section>`),FS=J(`<header class="hd svelte-f55ww3"><div><h1 class="svelte-f55ww3">Results</h1><p class="svelte-f55ww3"> </p></div></header> <!>`,1),IS=J(`<header class="hd svelte-f55ww3"><span class="hi svelte-f55ww3"><!></span> <div><h1 class="svelte-f55ww3"> </h1><p class="svelte-f55ww3"> </p></div></header> <!>`,1),LS=J(`<button class="cardlink svelte-f55ww3"><span class="hi sm svelte-f55ww3"><!></span> <span class="ct svelte-f55ww3"><b class="svelte-f55ww3"> </b><em class="svelte-f55ww3"> </em></span> <!></button>`),RS=J(`<header class="hd welcome svelte-f55ww3"><span class="av svelte-f55ww3"> </span> <div><h1 class="svelte-f55ww3"> </h1><p class="svelte-f55ww3">Make VeilOS yours. Pick a section, or search above.</p></div></header> <div class="cards svelte-f55ww3"></div>`,1),zS=J(`<div class="content svelte-f55ww3"><!></div>`),BS=J(`<div class="scrim svelte-f55ww3" role="presentation"></div> <div class="sheet svelte-f55ww3" role="dialog" aria-label="Settings"><div class="bar svelte-f55ww3"><div class="lead svelte-f55ww3"><span class="brand svelte-f55ww3"><!></span> <span class="title svelte-f55ww3"> </span></div> <label class="s-search svelte-f55ww3"><!> <input placeholder="Search settings" spellcheck="false" class="svelte-f55ww3"/> <!></label> <div class="trail svelte-f55ww3"><button class="icon-btn"><!></button></div></div> <div class="body svelte-f55ww3"><nav class="side svelte-f55ww3"><button><!><span class="svelte-f55ww3">Home</span></button> <div class="s-div svelte-f55ww3"></div> <!></nav> <main class="stage svelte-f55ww3"><!></main></div></div>`,1);function VS(e,t){Ql(t,!0);let n=dd({q:``});Zl(`settings-filter`,n);let r={appearance:[`Appearance`,ly,Gx,`Dark or light, your accent colour, and the wallpaper.`],desktop:[`Taskbar & notifications`,fy,Xx,`The taskbar, the clock and what may interrupt you.`],input:[`Mouse & keyboard`,oy,nS,`Scrolling, and the keys the desktop listens for.`],datetime:[`Date & time`,Av,cS,`Your time zone.`],apps:[`Default apps`,fv,hS,`Which app opens links, folders, text and pictures.`],storage:[`Storage`,zv,CS,`What takes up space, and tidying it up.`],about:[`About`,Gv,jS,`This computer, updates, and power.`]},i={appearance:`#ef79a8`,desktop:`#5b8cff`,input:`#9b87ff`,datetime:`#eba23a`,apps:`#45c07f`,storage:`#f08a4b`,about:`#9aa3b5`},a=L(dd($.settingsPage in r?$.settingsPage:`home`));ff(()=>{let e=$.settingsPage;(e===`home`||e in r)&&R(a,e,!0)});let o=e=>{R(a,e,!0),$.settingsPage=e,n.q=``},s=F(()=>K(a)===`home`?null:r[K(a)]),c=F(()=>n.q.trim().length>0);function l(){$.sheet=null,i_.refocus()}var u=BS(),d=B(u),f=H(d,2),p=z(f),m=z(p),h=z(m);wy(z(h),{size:17,strokeWidth:1.8}),P(h);var g=V(H(h,2),!0);P(m);var _=H(m,2),v=z(_);xy(v,{size:15,strokeWidth:1.8});var y=H(v,2);Ph(y);var b=H(y,2),ee=e=>{var t=MS();Jy(z(t),{size:13}),P(t),q(`click`,t,()=>n.q=``),Y(e,t)};Z(b,e=>{K(c)&&e(ee)}),P(_);var x=H(_,2),te=z(x);Jy(z(te),{size:17,strokeWidth:1.8}),P(te),ph(te,(e,t)=>ub?.(e,t),()=>({label:`Close`,keys:`Esc`})),P(x),P(p);var ne=H(p,2),S=z(ne),re=z(S);let ie;Hv(z(re),{size:16,strokeWidth:1.8}),_l(),P(re),Gm(H(re,4),17,()=>Object.entries(r),([e,[t,n]])=>e,(e,t)=>{var n=F(()=>Fc(K(t),2)),r=F(()=>Fc(K(n)[1],2));let s=()=>K(n)[0],l=()=>K(r)[0],u=()=>K(r)[1];var d=NS();let f,p;var m=z(d);Qm(m,u,(e,t)=>{t(e,{size:16,strokeWidth:1.8})});var h=V(H(m),!0);P(d),U(()=>{f=hh(d,1,`s-item svelte-f55ww3`,null,f,{on:!K(c)&&K(a)===s()}),p=_h(d,``,p,{"--c":i[s()]}),X(h,l())}),q(`click`,d,()=>o(s())),Y(e,d)}),P(S);var ae=H(S,2);Om(z(ae),()=>K(c)?`?`:K(a),e=>{var t=zS(),l=z(t),u=e=>{var t=FS(),i=B(t),a=z(i),o=V(H(z(a)));P(a),P(i),Gm(H(i,2),17,()=>Object.entries(r),([e,[t,,n]])=>e,(e,t)=>{var n=F(()=>Fc(K(t),2)),r=F(()=>Fc(K(n)[1],3));let i=()=>K(r)[0],a=()=>K(r)[2];var o=PS(),s=z(o),c=V(s,!0);Qm(H(s),a,(e,t)=>{t(e,{})}),P(o),U(()=>X(c,i())),Y(e,o)}),U(e=>X(o,`Settings matching “${e??``}”.`),[()=>n.q.trim()]),Y(e,t)},d=e=>{let t=F(()=>K(s)[2]),n=F(()=>K(s)[1]);var r=IS(),o=B(r),c=z(o);let l;Qm(z(c),()=>K(n),(e,t)=>{t(e,{size:20,strokeWidth:1.7})}),P(c);var u=H(c,2),d=z(u),f=V(d,!0),p=V(H(d),!0);P(u),P(o),Qm(H(o,2),()=>K(t),(e,t)=>{t(e,{})}),U(()=>{l=_h(c,``,l,{"--c":i[K(a)]}),X(f,K(s)[0]),X(p,K(s)[3])}),Y(e,r)},f=e=>{var t=RS(),n=B(t),a=z(n),s=V(a,!0),c=H(a,2),l=V(z(c));_l(),P(c),P(n);var u=H(n,2);Gm(u,21,()=>Object.entries(r),([e,[t,n,,r]])=>e,(e,t)=>{var n=F(()=>Fc(K(t),2)),r=F(()=>Fc(K(n)[1],4));let a=()=>K(n)[0],s=()=>K(r)[0],c=()=>K(r)[1],l=()=>K(r)[3];var u=LS(),d=z(u);let f;Qm(z(d),c,(e,t)=>{t(e,{size:18,strokeWidth:1.7})}),P(d);var p=H(d,2),m=z(p),h=V(m,!0),g=V(H(m),!0);P(p),Dv(H(p,2),{size:16,strokeWidth:1.8}),P(u),U(()=>{f=_h(d,``,f,{"--c":i[a()]}),X(h,s()),X(g,l())}),q(`click`,u,()=>o(a())),Y(e,u)}),P(u),U((e,t)=>{X(s,e),X(l,`Hi, ${t??``}`)},[()=>($.fullName||$.user).slice(0,1).toUpperCase(),()=>($.fullName||$.user).split(` `)[0]]),Y(e,t)};Z(l,e=>{K(c)?e(u):K(s)?e(d,1):e(f,-1)}),P(t),uh(1,t,()=>Zy,()=>({y:12,duration:340,easing:mx})),Y(e,t)}),P(ae),P(ne),P(f),U(()=>{X(g,K(c)?`Search`:K(s)?.[0]??`Settings`),ie=hh(re,1,`s-item svelte-f55ww3`,null,ie,{on:!K(c)&&K(a)===`home`})}),q(`pointerdown`,d,l),uh(3,d,()=>bb,()=>({duration:220})),Vh(y,()=>n.q,e=>n.q=e),q(`click`,te,l),q(`click`,re,()=>o(`home`)),uh(3,f,()=>yb),Y(e,u),$l()}nm([`pointerdown`,`click`]);var HS=Jh(()=>$),US=J(`<!> <!> <!> <!> <!>`,1),WS=J(`<!> <!> <!>`,1);function GS(e,t){Ql(t,!1);function n(e){e.target?.closest?.(`.pop, [data-toggle]`)||(HS().launcher||HS().quick||HS().calendar||HS().menu)&&l_()}let r=!1;function i(e){e.key===`Alt`&&r&&HS().launcher&&!(e.target instanceof HTMLCanvasElement)&&(l_(),i_.refocus()),r=!1}function a(e){r=e.key===`Alt`&&!e.repeat,e.key===`Escape`&&(HS().menu||HS().launcher||HS().quick||HS().calendar?(l_(),i_.refocus(),e.stopPropagation()):HS().sheet&&!e.target?.closest?.(`input, select, textarea`)&&(HS(HS().sheet=null),i_.refocus()))}Kh();var o=WS();tm(`pointerdown`,md,n,!0),tm(`keydown`,md,a,!0),tm(`keyup`,md,i,!0);var s=B(o),c=e=>{var t=US(),n=B(t);gb(n,{});var r=H(n,2),i=e=>{Ib(e,{})};Z(r,e=>{HS().launcher&&e(i)});var a=H(r,2),o=e=>{tx(e,{})};Z(a,e=>{HS().quick&&e(o)});var s=H(a,2),c=e=>{ox(e,{})};Z(s,e=>{HS().calendar&&e(c)});var l=H(s,2),u=e=>{VS(e,{})};Z(l,e=>{HS().sheet===`settings`&&e(u)}),Y(e,t)};Z(s,e=>{HS().kiosk||e(c)});var l=H(s,2),u=e=>{var t=mm();Om(B(t),()=>HS().menu.key,e=>{px(e,{get menu(){return HS().menu}})}),Y(e,t)};Z(l,e=>{HS().menu&&e(u)}),Cx(H(l,2),{}),Y(e,o),$l()}function KS(){return{mode:Q.theme===`veil`?$_.mode??`dark`:Q.theme,accent:Q.accent===`veil`?$_.accent??`mono`:Q.accent}}function qS(e){let t=()=>{let t=KS();Kb(t.mode,t.accent),document.documentElement.dataset.motion=Q.reduceMotion?`none`:``,e()};t(),sg(e=>{(e===`theme`||e===`accent`||e===`reduceMotion`)&&t()}),Vb(()=>{KS().mode===`system`&&t()});let n=document.createElement(`div`);n.id=`shell`,document.body.append(n),xm(GS,{target:n})}function JS(){let e=new Worker(new URL(new URL(`shared-worker-7-ukDF8y.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`veil-shared`}),t=1,r=new Map;e.onmessage=e=>{let t=r.get(e.data.id);t&&(r.delete(e.data.id),e.data.error?t[1](new n(e.data.error)):t[0](e.data.value))};let i=(n,i,a={},o=[])=>new Promise((s,c)=>{let l=t++;r.set(l,[s,c]),e.postMessage({id:l,op:n,path:i,...a},o)}),a=async e=>{let t=await i(`stat`,e);return t.type===`dir`?{type:`dir`,mode:493}:{type:`file`,mode:420,size:t.size,mtimeMs:t.mtime,ctimeMs:t.mtime,version:0}},o=(e,t)=>({read:(t,n)=>i(`read`,e,{off:t,len:n}),...t?{write:(t,n)=>{let r=n.slice();return i(`write`,e,{off:t,data:r},[r.buffer])}}:{},getattr:()=>a(e),setattr:async t=>{t.size!==void 0&&await i(`truncate`,e,{size:t.size})},fsync:()=>i(`flush`,e)});return{getattr:a,readdir:async e=>(await i(`list`,e)).map(e=>({name:e.name,type:e.type})),open:async(e,t)=>{if((await a(e)).type===`dir`)throw new n(`EISDIR`);return t.truncate&&t.write&&await i(`truncate`,e,{size:0}),o(e,!0)},create:async e=>(await i(`create`,e),o(e,!0)),mkdir:e=>i(`mkdir`,e),remove:(e,t)=>i(`remove`,e,{dir:t}),rename:(e,t)=>i(`rename`,e,{to:t}),setattr:async(e,t)=>{t.size!==void 0&&await i(`truncate`,e,{size:t.size})},statfs:async()=>{let e=await i(`usage`,`/`),t=Math.floor(e.quota/4096);return{bsize:4096,blocks:t,bfree:Math.max(0,t-Math.ceil(e.usage/4096))}},close:()=>e.terminate()}}var YS=new URLSearchParams(location.search),XS=new URLSearchParams(location.hash.slice(1)),ZS=document.getElementById(`screen`),QS=document.getElementById(`status`),$S=e=>{console.log(e)},eC=e=>{QS.textContent=e},tC=(e,t,n)=>{parent!==window&&parent.postMessage({veilVm:e,detail:t,image:n},location.origin)},nC=XS.get(`theme`);(nC===`dark`||nC===`light`||nC===`system`)&&($_.mode=nC),$_.accent=XS.get(`accent`),addEventListener(`online`,()=>{oC.online=!0,oC.sync()}),addEventListener(`offline`,()=>{oC.online=!1,oC.sync()});var rC=new fc,iC=new j_(ZS),aC=null,oC=new T_(iC,ZS,{launch:e=>{aC&&Qs(aC,e.exec,e.terminal).catch(t=>$S(`launch ${e.id}: ${t}`))},run:(e,t)=>{aC&&Qs(aC,e,t).catch(e=>$S(`run: ${e}`))},power:e=>{e===`restart`?location.reload():(aC?.stop?.(),eC(`VeilOS is off. Reload the page to start it again.`),QS.hidden=!1,tC(`off`))},log:$S,...parent===window?{}:{host:e=>tC(`cmd`,e)}}),sC=(XS.get(`mode`)??YS.get(`mode`))===`cli`;oC.kiosk=sC,qS(()=>oC.themed()),await document.fonts.load(`500 13px "Geist Variable"`).catch(()=>{}),oC.resize(),ZS.focus();var cC=0,lC=0,uC=e=>{lC&&(cC=cC?cC*.9+(e-lC)*.1:e-lC),lC=e,oC.engine?.tick(e,Math.round(cC*100)/100),oC.render(e),requestAnimationFrame(uC)};requestAnimationFrame(uC),addEventListener(`message`,e=>{e.source===parent&&e.origin===location.origin&&(e.data?.veilVmShot&&dC(),typeof e.data?.veilVmFull==`boolean`&&(oC.hostFull=e.data.veilVmFull,oC.redraw()))});async function dC(){oC.redraw(),oC.render(performance.now());let e=await createImageBitmap(ZS),t=Math.round(640*e.height/e.width),n=new OffscreenCanvas(640,t);n.getContext(`2d`).drawImage(e,0,0,640,t),e.close(),tC(`shot`,void 0,await n.convertToBlob({type:`image/webp`,quality:.82}))}navigator.hardwareConcurrency;var fC=globalThis.crossOriginIsolated===!0,pC=Number(YS.get(`cpus`))||1,mC=YS.get(`distro`)??`veil`,hC=i.find(e=>e.name===mC)??i.find(e=>e.name===`debian`);if(!hC)throw tC(`error`,`no ${mC} image in this build`),rC.fail(`no ${mC} image in this build`),Error(`no ${mC} image in this build`);var gC=XS.get(`image`),_C=gC?new URL(hC.url.split(`/`).pop(),gC).href:new URL(hC.url,location.href).href,vC=navigator.deviceMemory,yC=Number(YS.get(`mem`))||Math.min(sC?2048:4096,!vC||vC>=8?4096:vC>=4?3072:1536),bC=sC?`veil-cli`:`veil`,xC=[],SC=fC&&typeof navigator.storage?.getDirectory==`function`?`opfs`:`idb`;if(YS.get(`data`)!==`0`&&typeof indexedDB<`u`){if((await Re(bC)).held){navigator.storage.persist?.();let t=await navigator.storage.estimate?.().catch(()=>void 0),n=Math.min(64,e(t));xC.push({kind:`data`,template:`bundled`,mode:`persistent`,backend:SC,name:bC,size:n*1073741824,optional:!0})}else $S(`[desk] another tab has VeilOS open: this one keeps its changes in memory`)}var CC=XS.get(`relay`),wC=XS.get(`carrier`),TC=XS.get(`transport`)??`auto`,EC=YS.get(`net`)===`0`?void 0:{kind:`net`,backend:{kind:`wisp`,servers:CC?TC===`https`&&wC?[]:[CC]:YS.getAll(`wisp`).length?YS.getAll(`wisp`):(await r(async()=>{let{DEFAULT_WISP_SERVERS:e}=await import(`./net-D_hoh0e0.js`);return{DEFAULT_WISP_SERVERS:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url)).DEFAULT_WISP_SERVERS.slice(),...CC&&wC&&TC!==`ws`?{carried:{module:wC,servers:[CC],relay:{wisp:CC,key:XS.get(`key`)??``}}}:{}}};location.hash&&history.replaceState(null,``,location.pathname+location.search);var DC=zs(XS.get(`user`)??YS.get(`user`)??``),OC=(XS.get(`name`)??``).replace(/[:,=\n]/g,` `).trim().slice(0,64);oC.userName=DC||`user`,$.fullName=OC,$.info={cpus:pC,memMiB:yC,isolated:fC,saved:xC.length>0,cli:sC},addEventListener(`unhandledrejection`,e=>{let t=String(e.reason?.message??e.reason);tC(`error`,t),rC.fail(t)}),aC=await o({kernel:pC>1?null:a,cpus:pC>1?pC:void 0,worker:fC,distro:_C,memoryMiB:yC,memoryFallbackMiB:[3072,2048,1024].filter(e=>e<yC),disks:xC,cmdline:`console=hvc0 rdinit=/init kw.wayland=1${DC?` kw.user=${DC}`:``}`,vsock:!0,gl:!sC,gpu:!sC,mounts:YS.get(`shared`)===`0`?void 0:{"/media/shared":{fs:JS(),timeout:12e4}},shm:!0,net:EC,log:$S,onOutput:rC.output,onProgress:rC.progress,...YS.has(`profile`)?{profile:!0}:{}});var kC=await Ae({link:le(aC.vsock.listen(Is)),wasm:Le,buffers:We(aC),...aC.gl?.gpu||aC.vk?{gpu:Ge(aC.gl?.gpu,aC.vk,$S)}:{},decorations:`server`,onEvent:e=>{oC.scene.handle(e),e.type===`open`?($S(`[desk] compositor open`),oC.output()):e.type===`error`&&$S(`[desk] wayland: ${e.detail}`)}});if(oC.engine=kC,oC.scene.engine=kC,oC.output(),kC.start(),n_.exec=async(e,t,n)=>{let r=await aC.exec(e,t,n),i=e=>typeof e==`string`?e:e?new TextDecoder().decode(e):``;return{stdout:i(r.stdout),stderr:i(r.stderr),exitCode:r.exitCode??-1}},tC(`ready`),DC?await Vs(aC,DC,OC).catch(e=>$S(`[desk] account: ${e}`)):await aC.exec(`true`,[]).catch(()=>{}),rC.set(sC?`Opening the terminal`:`Starting the desktop`,``,.9),aC.exec(`sh`,[`-c`,`[ -d /media/shared ] && { [ -e "$HOME/Shared" ] || [ -L "$HOME/Shared" ] || ln -s /media/shared "$HOME/Shared"; }`],{user:1e3}).catch(()=>{}),sC){Qs(aC,`foot`).catch(e=>$S(`[desk] terminal: ${e}`));let e=setInterval(()=>{[...oC.scene.wins.values()].some(e=>e.mapped)&&(clearInterval(e),rC.done())},100);Object.assign(globalThis,{veil:{vm:aC,desk:oC,engine:kC}}),await new Promise(()=>{})}var AC=async()=>{try{let e=await Js(aC);oC.apps=e;let t=[...new Set(e.map(e=>e.icon).filter(e=>e&&!oC.icons.has(e)))],n=await Xs(aC,t,Math.round(64*Math.min(devicePixelRatio||1,2)));for(let[e,t]of n)oC.icons.set(e,t);oC.redraw()}catch(e){$S(`[desk] apps: ${e}`)}};oC.addSheet(Hs,`settings`),oC.addShellApp(P_,await Q_(Math.round(64*Math.min(devicePixelRatio||1,2))),()=>new X_({vm:aC,apps:()=>oC.apps,open:e=>oC.start(e),refresh:AC,log:$S})),await AC(),rC.done(),setTimeout(()=>void ec(aC).catch(e=>$S(`[desk] prestart: ${e}`)),4e3),setInterval(AC,6e4),Object.assign(globalThis,{veil:{vm:aC,desk:oC,engine:kC,refresh:AC}});