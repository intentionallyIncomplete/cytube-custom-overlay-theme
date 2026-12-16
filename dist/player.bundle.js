/*! Quiglytube player bundle */
var BTFW = globalThis.BTFW;
(()=>{var gt=Object.defineProperty;var wt=(e,t)=>{for(var l in t)gt(e,l,{get:t[l],enumerable:!0})};BTFW.define("feature:player",[],async()=>{var _;let e=(y,M=document)=>M.querySelector(y),t=(y,M=document)=>Array.from(M.querySelectorAll(y)),l=((_=window.BTFW)==null?void 0:_.BASE)||"";function s(y){if(!y)return;let M=y.startsWith("http")?y:`${l}/${y.replace(/^\//,"")}`;if(Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(w=>w.getAttribute("href")===M||w.getAttribute("href")===y))return;let f=document.createElement("link");f.rel="stylesheet",window.BTFW&&window.BTFW.SRI&&window.BTFW.SRI[y]&&(f.integrity=window.BTFW.SRI[y],f.crossOrigin="anonymous"),f.href=M,document.head.appendChild(f)}function c(){let y=e("#videowrap");if(!y)return;s("dist/css/player.css"),y.classList.add("btfw-player-wrap");let M=y.querySelector("#controlsrow, .player-controls");M&&M.classList.add("btfw-player-controls"),v()}function v(){if(window.videojs)try{let y=document.querySelector(".video-js");y&&!y.classList.contains("btfw-vjs-enhanced")&&y.classList.add("btfw-vjs-enhanced")}catch(y){}}function a(){let y=e("#videowrap");if(!y)return;new MutationObserver(()=>{v()}).observe(y,{childList:!0,subtree:!0})}function g(){c(),a();try{let y=window.socket;y&&typeof y.on=="function"&&y.on("changeMedia",()=>{setTimeout(c,100)})}catch(y){}}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",g):g(),{name:"feature:player",applyPlayerLayoutEnhancements:c}});var Oe={};wt(Oe,{addMediaButtonHtml:()=>kt,addMediaPanelHtml:()=>St,panelUndockIconHtml:()=>Pe,panelsMenuButtonHtml:()=>Ae,playlistAddFormHtml:()=>Ie,playlistSearchButtonHtml:()=>xt,stackGroupHeaderHtml:()=>Ce});function vt(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Et(e,...t){var s;let l="";for(let c=0;c<e.length;c+=1)l+=(s=e[c])!=null?s:"",c<t.length&&(l+=vt(t[c]));return l}function St(){return`
        <div class="btfw-addmedia-panel__inner">
          <header class="btfw-addmedia-panel__header">
            <nav class="btfw-addmedia-tabs" role="tablist"></nav>
            <button type="button" class="btfw-addmedia-close" aria-label="Close add media">
              <span aria-hidden="true">&times;</span>
            </button>
          </header>
          <div class="btfw-addmedia-panel__body">
            <div class="btfw-addmedia-views"></div>
            <div class="btfw-addmedia-idrow" data-btfw-tmdbid-row>
              <label class="btfw-addmedia-idrow__label" for="btfw-addmedia-tmdbid">TMDB id</label>
              <input
                id="btfw-addmedia-tmdbid"
                class="btfw-addmedia-idrow__input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="603  \xB7  tv:1399  \xB7  tt0133093"
                aria-describedby="btfw-addmedia-tmdbid-state"
              />
              <button type="button" class="btfw-addmedia-idrow__clear" hidden>Clear</button>
              <span
                class="btfw-addmedia-idrow__state"
                id="btfw-addmedia-tmdbid-state"
                aria-live="polite"
              ></span>
            </div>
            <p class="btfw-addmedia-help">Queue media by URL or browse your library without leaving the playlist.</p>
          </div>
        </div>
      `}function Ce(e){return Et`
      <span class="btfw-stack-item__title">${e}</span>
      <div class="btfw-stack-header-toolbar">
        <span class="btfw-stack-header-actions"></span>
        <span class="btfw-stack-arrows">
          <button type="button" class="btfw-arrow btfw-up" aria-label="Move panel up">↑</button>
          <button type="button" class="btfw-arrow btfw-down" aria-label="Move panel down">↓</button>
        </span>
      </div>
    `}function Ae(){return'<span class="btfw-panels-menu-btn__label">Panels</span>'}function Pe(){return'<i class="fa fa-thumb-tack" aria-hidden="true"></i>'}function Ie(){return`
      <label class="btfw-panel-playlist__link-label">
        <span class="btfw-panel-playlist__link-caption">Link</span>
        <input type="url" class="btfw-panel-playlist__link-input input is-small" placeholder="https://..." autocomplete="off" required>
      </label>
      <div class="btfw-panel-playlist__add-actions">
        <button type="submit" class="button is-small is-primary btfw-panel-playlist__submit">Add to queue</button>
      </div>
    `}function kt(){return'<span data-btfw-icon-slot="stack-add-media" aria-hidden="true"><i class="fa fa-plus"></i></span><span>Add media</span>'}function xt(){return'<i class="fa fa-search" aria-hidden="true"></i>'}function be(e=document){return!e||typeof e.querySelector!="function"?!1:!!(e.querySelector("#pollwrap .well.active")||e.querySelector("#pollwrap .well.muted")||e.querySelector("#pollwrap .poll-menu"))}function ce(e,t){return e!=null?!!e:!!t}var xe=class extends Error{constructor(t){super(t),this.name="TimeoutError"}};function Ve(){let e=globalThis.MutationObserver;return typeof e=="function"?e:null}function je(){var t,l;let e=globalThis;return{setTimeoutFn:(t=e.setTimeout)!=null?t:null,clearTimeoutFn:(l=e.clearTimeout)!=null?l:null}}function Tt(e,t){if(t)return t;let l=e!=null?e:globalThis.document;return l&&typeof l.querySelector=="function"?s=>l.querySelector(s):()=>null}function Ke(e){if(e)try{e.disconnect()}catch(t){}}function he(e,t={}){let{root:l=null,timeoutMs:s,includeExisting:c=!0,observerClass:v}=t;return new Promise((a,g)=>{var U,D;let _=v!==void 0?v:Ve(),y=Tt(l,t.querySelector),M=je(),I=(U=t.setTimeoutFn)!=null?U:M.setTimeoutFn,f=(D=t.clearTimeoutFn)!=null?D:M.clearTimeoutFn,w=null,m=null,S=!1,k=R=>{S||(S=!0,Ke(w),w=null,m!==null&&f&&(f(m),m=null),R())},C=R=>{k(()=>a(R))},T=R=>{k(()=>g(R))},A=()=>{typeof s!="number"||!I||!f||(m=I(()=>{T(new xe(`waitForElement: "${e}" not found within ${s}ms`))},s))};if(c){let R=y(e);if(R){C(R);return}}if(!_){T(new Error("waitForElement: no MutationObserver implementation available"));return}w=new _(()=>{let R=y(e);R&&C(R)});let O=l!=null?l:globalThis.document;if(!O){T(new Error("waitForElement: no root available to observe"));return}w.observe(O,{childList:!0,subtree:!0}),A()})}function ge(e,t={}){let{root:l=null,timeoutMs:s,observerClass:c}=t;return new Promise((v,a)=>{var T,A;let g=c!==void 0?c:Ve(),_=je(),y=(T=t.setTimeoutFn)!=null?T:_.setTimeoutFn,M=(A=t.clearTimeoutFn)!=null?A:_.clearTimeoutFn,I=null,f=null,w=!1,m=O=>{w||(w=!0,Ke(I),I=null,f!==null&&M&&(M(f),f=null),O())},S=()=>{typeof s!="number"||!y||!M||(f=y(()=>{m(()=>a(new xe("waitForCondition: condition not met within timeout")))},s))},k=e();if(k){m(()=>v(k));return}if(!g){m(()=>a(new Error("waitForCondition: no MutationObserver implementation available")));return}let C=l!=null?l:globalThis.document;if(!C){m(()=>a(new Error("waitForCondition: no root available to observe")));return}I=new g(()=>{let O=e();O&&m(()=>v(O))}),I.observe(C,{childList:!0,subtree:!0,attributes:!0}),S()})}var _t=/[&<>"']/g,Lt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function oe(e){return e==null?"":String(e).replace(_t,t=>{var l;return(l=Lt[t])!=null?l:t})}function Mt(e){return e.replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Qe(e){return e.replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Ct=["a","b","strong","i","em","u","s","strike","small","p","br","hr","div","span","ul","ol","li","blockquote","code","pre","h1","h2","h3","h4","h5","h6","sub","sup","img","table","thead","tbody","tr","td","th","font"],At={"*":["class","title"],a:["href","target","rel"],img:["src","alt","width","height"],font:["color","size"],td:["colspan","rowspan","align"],th:["colspan","rowspan","align"]},Pt=["http","https","mailto"],It="<(/)?([a-zA-Z][a-zA-Z0-9]*)((?:\\s+[^<>]*?)?)\\s*(/)?>",Ot=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g,Nt=/^\s*([a-zA-Z][a-zA-Z0-9+.-]*):/,Rt={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",colon:":",nbsp:" "};function Bt(e){let t=e;for(let s=0;s<3;s+=1){let c=t.replace(/&#x([0-9a-fA-F]+);?/g,(v,a)=>{let g=Number.parseInt(a,16);if(!Number.isFinite(g)||g<0||g>1114111)return"";try{return String.fromCodePoint(g)}catch(_){return""}}).replace(/&#(\d+);?/g,(v,a)=>{let g=Number(a);if(!Number.isFinite(g)||g<0||g>1114111)return"";try{return String.fromCodePoint(g)}catch(_){return""}}).replace(/&([a-zA-Z]+);?/g,(v,a)=>{let g=Rt[a.toLowerCase()];return g!==void 0?g:v});if(c===t)break;t=c}let l="";for(let s=0;s<t.length;s+=1){let c=t.charCodeAt(s);c<=31||c===127||(l+=t[s])}return l.replace(/[\s\u00a0]+/g,"")}function qt(e){var c,v;let t=new Map,l=new RegExp(Ot.source,"g"),s;for(;(s=l.exec(e))!==null;){let a=((c=s[1])!=null?c:"").toLowerCase(),g=(v=s[2])!=null?v:"";(g.startsWith('"')&&g.endsWith('"')||g.startsWith("'")&&g.endsWith("'"))&&(g=g.slice(1,-1)),t.set(a,g),s[0].length===0&&(l.lastIndex+=1)}return t}function Ht(e,t){var v;let l=Bt(e);if(l.length===0)return!0;let s=Nt.exec(l);if(!s)return!0;let c=((v=s[1])!=null?v:"").toLowerCase();return t.includes(c)?c==="data"?/^data:image\//i.test(l):!0:!1}function Ft(e,t,l,s,c,v,a){var m,S;let g=t.toLowerCase();if(!c.has(g))return"";if(e)return`</${g}>`;let _=qt(l||""),y=(m=v["*"])!=null?m:[],M=(S=v[g])!=null?S:[],I=[];for(let[k,C]of _)k.startsWith("on")||!(y.includes(k)||M.includes(k))||(k==="href"||k==="src")&&!Ht(C,a)||I.push(`${k}="${Mt(C)}"`);g==="a"&&_.get("target")==="_blank"&&M.includes("rel")&&(I.some(k=>k.startsWith("rel="))||I.push('rel="noopener noreferrer"'));let f=I.length>0?` ${I.join(" ")}`:"";return`<${g}${f}${s?" /":""}>`}function we(e,t={}){var M,I,f;if(e==null)return"";let l=String(e).replace(/<!--[\s\S]*?-->/g,""),s=new Set(((M=t.allowedTags)!=null?M:Ct).map(w=>w.toLowerCase())),c=(I=t.allowedAttributes)!=null?I:At,v=(f=t.allowedSchemes)!=null?f:Pt,a=new RegExp(It,"g"),g="",_=0,y;for(;(y=a.exec(l))!==null;){let[w,m,S="",k="",C]=y;g+=Qe(l.slice(_,y.index)),g+=Ft(m,S,k,C,s,c,v),_=y.index+w.length}return g+=Qe(l.slice(_)),g}var Xe="btfw-stack-order",ve="btfw-stack-motd-open",Ne="btfw-stack-playlist-open",Re="btfw-stack-poll-open",Te={"motd-group":"btfw-stack-motd-docked","playlist-group":"btfw-stack-playlist-docked","poll-group":"btfw-stack-poll-docked"},Be={"motd-group":{short:"MOTD",title:"Message of the Day"},"playlist-group":{short:"PL",title:"Playlist"},"poll-group":{short:"Poll",title:"Polls & Voting"}},Ze={"motd-group":"MD","playlist-group":"PL","poll-group":"PV"},qe={"motd-group":1,"poll-group":2,"playlist-group":3},me=[{id:"motd-group",title:"Message of the Day",selectors:["#motdwrap","#motdrow","#motd","#announcements"],priority:1},{id:"playlist-group",title:"Playlist",selectors:["#playlistrow","#playlistwrap","#queuecontainer","#queue"],priority:2},{id:"poll-group",title:"Polls & Voting",selectors:["#pollwrap","#btfw-poll-parking","#btfw-poll-history"],priority:3}],He=["#main","#mainpage","#mainpane"];function de(e){try{let t=Array.from(e.children).map(l=>({id:l.dataset.bind,isGroup:l.dataset.group==="true"}));localStorage.setItem(Xe,JSON.stringify(t))}catch(t){}}function Je(){try{return JSON.parse(localStorage.getItem(Xe)||"[]")}catch(e){return[]}}function Ee(e){try{let t=localStorage.getItem(e);return t===null?null:t==="true"}catch(t){return null}}function Fe(e,t){try{localStorage.setItem(e,t?"true":"false")}catch(l){}}function De(e){try{let t=localStorage.getItem(e);if(t!==null)return t==="true";let l=e.replace("-docked","-hidden"),s=localStorage.getItem(l);return s!==null?s==="true":!1}catch(t){return!1}}function et(e,t){try{localStorage.setItem(e,t?"true":"false")}catch(l){}}function $e(e){return!!(e!=null&&e.closest(".btfw-panel-container__host"))}function _e(e,t,l){if(!e||$e(e))return;let s=Ee(t!=null?t:""),c=typeof l=="function"?l(s):s!==null?!!s:!0;e._btfwSetOpenState?e._btfwSetOpenState(c,{persist:!1}):(e.dataset.open=c?"true":"false",e.classList.toggle("is-open",c))}function We(){let e=Array.from(document.querySelectorAll("#btfw-stack .btfw-stack-item[data-group='true']")),t=e.filter(a=>a.dataset.docked!=="true"),l=e.length>0&&t.length===0,s=document.getElementById("btfw-stack"),c=document.getElementById("btfw-leftpad"),v=document.getElementById("btfw-grid");s&&(s.classList.toggle("btfw-stack--all-hidden",l),s.classList.toggle("btfw-stack--all-docked",l)),c&&c.classList.toggle("btfw-leftpad--stack-hidden",l),v&&v.classList.toggle("btfw-grid--stack-hidden",l),document.dispatchEvent(new CustomEvent("btfw:layout:stackVisibility",{detail:{allHidden:l,allDocked:l,visibleCount:t.length,totalCount:e.length}}))}function Ue(e=""){let t=String(e||"").trim();return t?!t.replace(/<br\s*\/?>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/gi," ").replace(/\u00a0/g," ").replace(/\s+/g," ").trim():!0}function tt(e=document){if(!e||typeof e.querySelector!="function")return!1;let t=ye(e);return t?!Ue(t.innerHTML||""):!1}function ye(e=document){if(!e||typeof e.getElementById!="function")return null;let t=e.getElementById("motdwrap");if(!t)return e.getElementById("motd");let l=t.querySelector(":scope > #motd");return l||t.querySelector("#motd")||e.getElementById("motd")}function ze(e=!1){let t=document.getElementById("motdwrap");if(!t)return null;if(!e&&t.dataset.btfwMotdNormalized==="1"){let v=t.querySelector(":scope > #motd");return v?{motdwrap:t,motd:v}:null}let l=document.getElementById("togglemotd");l&&l.closest("#motd")&&t.insertBefore(l,t.firstChild);let s=[];t.querySelectorAll(".btfw-motd-editrow").forEach(v=>{let a=(v.textContent||"").trim();a&&s.push(`<p>${a}</p>`),v.remove()}),t.querySelectorAll(".col-lg-12, .col-md-12, .clear").forEach(v=>{v.contains(t)||v===t||((v.querySelector("#motd")||v.classList.contains("btfw-motd-editrow"))&&v.querySelectorAll("#motd").forEach(a=>{(a.innerHTML||"").trim()&&s.push(a.innerHTML)}),v.remove())});let c=t.querySelector(":scope > #motd");if(c||(c=document.createElement("div"),c.id="motd",t.appendChild(c)),t.querySelectorAll("#motd").forEach(v=>{v!==c&&((v.innerHTML||"").trim()&&s.push(v.innerHTML),v.remove())}),c.querySelectorAll("#togglemotd, .clear, .col-lg-12, .col-md-12, .btfw-motd-editrow").forEach(v=>{v.remove()}),c.querySelectorAll("#motd").forEach(v=>{(v.innerHTML||"").trim()&&s.push(v.innerHTML),v.remove()}),document.querySelectorAll("#togglemotd").forEach((v,a)=>{a!==0&&v.remove()}),s.length){let v=s.join("").trim();v&&Ue(c.innerHTML)?c.innerHTML=we(v):v&&(c.innerHTML+=we(v))}return t.dataset.btfwMotdNormalized="1",{motdwrap:t,motd:c}}function nt(e){let t=null,l=!1,s=!1;function c(M){ze();let I=document.getElementById("motdwrap");if(!I)return;let f=M&&M.list;if(!f)return;let w=document.querySelector('.btfw-stack-item[data-bind="motd-group"]');if(w){let m=w.querySelector(".btfw-group-body");m&&!m.contains(I)&&m.appendChild(I)}else{let m=me.find(S=>S.id==="motd-group");if(!m)return;w=e.createGroupItem(m,[I]),w&&(f.appendChild(w),de(f))}v(w)}function v(M){let I=document.getElementById("motdwrap");if(!I)return;let f=tt();if(I.classList.toggle("btfw-motd-empty",!f),I.toggleAttribute("hidden",!f),I.setAttribute("aria-hidden",f?"false":"true"),f){I.style.removeProperty("display");let w=ye();w&&w.style.removeProperty("display")}if(M||(M=document.querySelector('.btfw-stack-item[data-bind="motd-group"]')),M&&f){let w=Ee(ve),m=ce(w,!0),S=M;S._btfwSetOpenState?S._btfwSetOpenState(m,{persist:!1}):(S.dataset.open=m?"true":"false",S.classList.toggle("is-open",m))}}function a(M){t&&clearTimeout(t),t=setTimeout(()=>{t=null,c(M)},50)}function g(M){let I=ye();I&&(l||(l=!0,new MutationObserver(()=>{a(M)}).observe(I,{childList:!0,subtree:!0,characterData:!0})))}function _(M){s||!window.socket||!window.socket.on||(s=!0,window.socket.on("setMotd",I=>{let f=typeof I=="string"?I:I&&typeof I=="object"&&typeof I.motd=="string"?I.motd:null,w=ye();if(w){let m=f!==null?f:w.innerHTML,S=we(m);w.innerHTML!==S&&(w.innerHTML=S)}a(M)}))}function y(M){let I=e.ensureStackRefs(),f=document.getElementById("motdwrap");f&&delete f.dataset.btfwMotdNormalized;let w=ze(!0),m=(w==null?void 0:w.motd)||ye();m&&typeof M=="string"&&(m.innerHTML=we(M));let S=document.getElementById("cs-motdtext");S&&typeof M=="string"&&(S.value=M),I&&a(I)}return{isMotdHtmlEmpty:Ue,hasMotdContent:tt,resolveMotdHost:ye,normalizeMotdStructure:ze,ensureMotdStackPanel:c,syncMotdWrapVisibility:v,scheduleMotdSync:a,wireMotdObservers:g,wireMotdSocket:_,applyMotdUpdate:y}}var Dt=[{id:"addfromurl",title:"From URL",default:!0},{id:"searchcontrol",title:"Library & YouTube"}];function $t(){var e;try{return(((e=document.querySelector("#currenttitle"))==null?void 0:e.textContent)||"").trim()}catch(t){return""}}async function Wt(e){let t=e.querySelector(".btfw-addmedia-idrow");if(!t||t.dataset.btfwWired==="1")return;let l=null;try{l=await window.BTFW.init("util:tmdb-id")}catch(g){t.hidden=!0;return}let s=t.querySelector(".btfw-addmedia-idrow__input"),c=t.querySelector(".btfw-addmedia-idrow__clear"),v=t.querySelector(".btfw-addmedia-idrow__state");if(!s||!c||!v)return;t.dataset.btfwWired="1";let a=(g="")=>{let _=l.getRef();!g&&document.activeElement!==s&&(s.value=_?l.format(_):""),t.classList.toggle("is-invalid",!!g),c.hidden=!_,v.textContent=g||(_?"pinned":"optional")};s.addEventListener("change",()=>{let g=s.value.trim();if(!g){l.clear(),a();return}let _=l.set(g,{title:$t()});if(!_.ok){a(_.error||"Not a TMDB or IMDb id");return}a()}),s.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),s.blur())}),c.addEventListener("click",()=>{l.clear(),a()}),document.addEventListener(l.CHANGE_EVENT,()=>a()),a()}function ot(e){let{tpl:t}=e;function l(m,S,k){if(!m||!S||!k)return null;let C=Dt.map($=>{let W=document.getElementById($.id);return W?{...$,el:W}:null}).filter(Boolean);if(!C.length){let $=document.getElementById("btfw-addmedia-panel");return $&&$.remove(),null}let T=document.getElementById("btfw-addmedia-panel");if(T||(T=document.createElement("section"),T.id="btfw-addmedia-panel",T.className="btfw-addmedia-panel",T.dataset.open="false",T.setAttribute("role","region"),T.setAttribute("aria-label","Add media controls"),T.setAttribute("aria-hidden","true"),T.setAttribute("hidden","hidden"),T.innerHTML=t.addMediaPanelHtml()),T.parentElement!==m){let $=S.parentElement===m?S.nextSibling:null;m.insertBefore(T,$)}let A=T.querySelector(".btfw-addmedia-tabs"),O=T.querySelector(".btfw-addmedia-views"),U=T.querySelector(".btfw-addmedia-close");if(!A||!O)return null;for(;A.firstChild;)A.removeChild(A.firstChild);for(;O.firstChild;)O.removeChild(O.firstChild);C.forEach(({id:$,title:W,el:q})=>{q.classList.remove("collapse","in","plcontrol-collapse"),q.style.removeProperty("display"),q.style.removeProperty("height"),q.removeAttribute("aria-expanded"),q.setAttribute("role","tabpanel"),q.setAttribute("data-btfw-addmedia","panel");let G=document.createElement("button");G.type="button",G.className="btfw-addmedia-tab",G.dataset.target=$,G.textContent=W,G.setAttribute("role","tab"),A.appendChild(G);let V=document.createElement("div");V.className="btfw-addmedia-view",V.dataset.target=$,V.setAttribute("role","tabpanel"),V.setAttribute("aria-hidden","true"),V.appendChild(q),O.appendChild(V)});let D=C.find($=>$.default)||C[0],R=$=>{let W=$||T.dataset.active||D.id;T.dataset.active=W,A.querySelectorAll(".btfw-addmedia-tab").forEach(q=>{let G=q.dataset.target===W;q.classList.toggle("is-active",G),q.setAttribute("aria-selected",G?"true":"false"),q.setAttribute("tabindex",G?"0":"-1")}),O.querySelectorAll(".btfw-addmedia-view").forEach(q=>{let G=q.dataset.target===W;q.classList.toggle("is-active",G),q.setAttribute("aria-hidden",G?"false":"true")})},j=$=>{let W=$!=null?!!$:T.dataset.open!=="true";return T.dataset.open=W?"true":"false",T.classList.toggle("is-open",W),T.setAttribute("aria-hidden",W?"false":"true"),W?(T.removeAttribute("hidden"),R(T.dataset.active||D.id)):T.setAttribute("hidden","hidden"),T.dispatchEvent(new CustomEvent("btfw:addmedia:state",{detail:{open:W}})),W};return T._btfwWired||(A.addEventListener("click",$=>{let W=$.target.closest(".btfw-addmedia-tab");W&&($.preventDefault(),R(W.dataset.target))}),U&&U.addEventListener("click",()=>j(!1)),T._btfwWired=!0),R(T.dataset.active||D.id),Wt(T),T._btfwToggle=j,T._btfwSetActive=R,(()=>{[{id:"showsearch",target:"searchcontrol"}].forEach(({id:W,target:q})=>{let G=document.getElementById(W);G&&G.dataset.btfwAddmedia!==q&&(G.dataset.btfwAddmedia=q,G.setAttribute("aria-controls","btfw-addmedia-panel"),G.addEventListener("click",V=>{V.preventDefault(),V.stopPropagation(),R(q),j(!0),G.blur()}))})})(),{panel:T,toggle:j,setActive:R}}function s(m,S,k){let C=m.querySelector(".btfw-plbar__search");if(!C||document.getElementById("btfw-pl-search-toggle"))return;C.id||(C.id="btfw-plbar-search"),C.hidden=!0;let T=document.createElement("button");T.type="button",T.id="btfw-pl-search-toggle",T.className="button is-dark is-small btfw-plbar__action-btn",T.innerHTML=t.playlistSearchButtonHtml(),T.title="Filter Playlist",T.setAttribute("aria-label","Filter Playlist"),T.setAttribute("aria-controls",C.id),T.setAttribute("aria-expanded","false"),k&&k.parentElement===S?k.after(T):S.prepend(T);let A=C.querySelector("input"),O=U=>{var D;if(C.hidden=!U,T.setAttribute("aria-expanded",U?"true":"false"),U){A==null||A.focus();return}A!=null&&A.value&&((D=C.querySelector("#btfw-pl-clear"))==null||D.click())};T.addEventListener("click",()=>O(T.getAttribute("aria-expanded")!=="true")),C.addEventListener("keydown",U=>{U.key==="Escape"&&(O(!1),T.focus())})}function c(){let m=document.getElementById("btfw-plbar");if((m==null?void 0:m.dataset.btfwMerged)==="1")return;let S=document.getElementById("controlsrow"),k=document.getElementById("rightcontrols"),C=document.getElementById("playlistwrap"),T=document.getElementById("queuecontainer"),A=document.getElementById("playlistrow"),O=document.querySelector('#btfw-stack .btfw-stack-item[data-bind="playlist-group"] .btfw-stack-item__body'),U=document.querySelectorAll(".btfw-controls-row"),D=A||C||T||O;if(!D)return;let R=m;R?R.classList.add("btfw-plbar"):(R=document.createElement("div"),R.id="btfw-plbar",R.className="btfw-plbar");let j=R.querySelector(".btfw-plbar__layout"),K,$;if(j)K=j.querySelector(".btfw-plbar__primary")||j,$=j.querySelector(".btfw-plbar__aside")||j;else{for(j=document.createElement("div"),j.className="btfw-plbar__layout",K=document.createElement("div"),K.className="btfw-plbar__primary",$=document.createElement("div"),$.className="btfw-plbar__aside",j.append(K,$);R.firstChild;)K.appendChild(R.firstChild);R.appendChild(j);let Y=K.querySelector(".field.has-addons");Y&&Y.classList.add("btfw-plbar__search");let Z=K.querySelector("#btfw-pl-count");Z&&(Z.classList.add("btfw-plbar__count"),$.appendChild(Z))}R.querySelectorAll("#showmediaurl, #btfw-pl-poll").forEach(Y=>Y.remove());let W=R.querySelector(".btfw-plbar__actions");W||(W=document.createElement("div"),W.className="btfw-plbar__actions",($||R).appendChild(W));let q=document.getElementById("btfw-addmedia-btn"),G=Y=>{if(!Y)return;if(Y.classList.add("btfw-plbar__action-btn"),Y.tagName==="BUTTON"||Y.tagName==="A")Y.classList.add("button","is-dark","is-small");else if(Y.tagName==="INPUT"){let X=(Y.type||"").toLowerCase();X==="button"||X==="submit"||X==="reset"?Y.classList.add("button","is-dark","is-small"):Y.classList.remove("button","is-dark","is-small")}let Z=(Y.textContent||"").trim().length>0;Y.classList.toggle("btfw-plbar__icon-btn",!Z)};R.parentElement!==D&&D.insertBefore(R,D.firstChild);let V=l(D,R,W);V?!q||!document.body.contains(q)?(q=document.createElement("button"),q.id="btfw-addmedia-btn",q.setAttribute("type","button"),q.className="button is-small",q.innerHTML=t.addMediaButtonHtml(),W.prepend(q)):W.contains(q)||W.prepend(q):q&&(q.parentElement&&q.parentElement.removeChild(q),q=null);let ie=Y=>{if(!Y)return;Array.from(Y.children||[]).forEach(X=>{X&&(X.classList.add("btfw-plbar__control"),W.appendChild(X))})};if(k&&(ie(k),k.remove()),S&&(ie(S),S.remove()),W.querySelectorAll("button, a.btn, input[type=button], input[type=submit], input[type=reset], select").forEach(G),V&&q){q.classList.remove("is-dark"),q.classList.add("is-primary"),q.dataset.iconified||(q.innerHTML=t.addMediaButtonHtml(),q.dataset.iconified="1"),q.setAttribute("aria-controls","btfw-addmedia-panel");let Y=X=>{q.setAttribute("aria-expanded",X?"true":"false")};q.dataset.btfwBound||(q.dataset.btfwBound="1",q.addEventListener("click",X=>{X.preventDefault();let te=document.getElementById("btfw-addmedia-panel"),ne=te&&te._btfwToggle,ae=typeof ne=="function"?ne():!1;Y(ae)}));let Z=V.panel||document.getElementById("btfw-addmedia-panel");Z&&(Y(Z.dataset.open==="true"),Z._btfwButtonSync||(Z.addEventListener("btfw:addmedia:state",X=>{Y(!!X.detail&&!!X.detail.open)}),Z._btfwButtonSync=!0))}s(R,W,q),U.forEach(Y=>{Y&&!D.contains(Y)&&(Y.style.cssText+=`
          margin-top: 8px;
          position: relative !important;
          bottom: auto !important;
          left: auto !important;
          right: auto !important;
          width: auto !important;
        `,Y.remove(),D.appendChild(Y),console.log("[stack] Moved floating controls row into playlist container"))}),D.contains(R)||D.insertBefore(R,D.firstChild),R.dataset.btfwMerged="1"}function v(m){if(!m)return null;let S=Array.from(m.classList).find(C=>C.startsWith("pluid-"));if(S)return S.slice(6);let k=window.jQuery||window.$;if(k){let C=k(m).data("uid");if(C!=null&&C!=="")return C}return m.dataset.uid||null}function a(m){if(m==null||m==="")return!1;let S=window.socket;if(S&&typeof S.emit=="function")return S.emit("jumpTo",m),!0;let k=document.querySelector(`#queue > .queue_entry.pluid-${m}`),C=k==null?void 0:k.querySelector(".qbtn-play");return C?(C.click(),!0):!1}function g(m){let S=(m||"").trim();if(!S)return!1;let k=document.getElementById("mediaurl"),C=document.getElementById("queue_next");if(k&&C&&(k.value=S,!C.disabled))return C.click(),!0;if(typeof window.queue=="function"&&k)return k.value=S,window.queue("next","url"),!0;let T=window.socket;if(T&&typeof parseMediaLink=="function")try{let A=parseMediaLink(S);if((A==null?void 0:A.id)!=null&&(A!=null&&A.type))return T.emit("queue",{id:A.id,type:A.type,pos:"next",temp:!1}),!0}catch(A){}return!1}let _=null,y=null;function M(){if(_){try{_.disconnect()}catch(m){}_=null}y=null}function I(m){if(!m||y===m)return;M();let S=document.getElementById("queue");S&&(y=m,_=new MutationObserver(()=>{m.isConnected&&e.getActiveFlyoutGroup()==="playlist-group"&&w(m)}),_.observe(S,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]}))}function f(m=5){let S=document.getElementById("queue");if(!S)return[];let k=Array.from(S.querySelectorAll(":scope > .queue_entry")),C=k.findIndex(A=>A.classList.contains("queue_active")||A.classList.contains("playing")),T=C>=0?C+1:0;return k.slice(T,T+m)}function w(m){if(!m)return;let S=f(5);if(m.replaceChildren(),!S.length){let k=document.createElement("p");k.className="btfw-panel-playlist__empty",k.textContent="No upcoming videos",m.appendChild(k);return}S.forEach(k=>{var D,R;let C=document.createElement("div");C.className="btfw-panel-playlist__item";let T=document.createElement("span");T.className="btfw-panel-playlist__title",T.textContent=(((D=k.querySelector(".qe_title"))==null?void 0:D.textContent)||"Untitled").trim();let A=document.createElement("span");A.className="btfw-panel-playlist__meta",A.textContent=(((R=k.querySelector(".qe_time"))==null?void 0:R.textContent)||"").trim();let O=document.createElement("div");O.className="btfw-panel-playlist__actions";let U=v(k);if(U!=null&&U!==""){let j=document.createElement("button");j.type="button",j.className="btfw-panel-playlist__play",j.textContent="Play",j.dataset.queueUid=String(U),!(k==null?void 0:k.querySelector(".qbtn-play"))&&!(window.socket&&typeof window.socket.emit=="function")&&(j.disabled=!0),O.appendChild(j)}C.append(T,A,O),m.appendChild(C)})}return{ensureAddMediaUI:l,mergePlaylistControls:c,getQueueEntryUid:v,playQueueEntry:a,queueMediaLink:g,disconnectQueuePreviewObserver:M,ensureQueuePreviewObserver:I,getUpcomingQueueEntries:f,renderPlaylistQueuePreview:w}}function it(e){let t=null,l=!1,s=!1;function c(){let f=document.getElementById("pollwrap");if(!f)return null;if(!f.closest('#playlistrow, #playlistwrap, #queuecontainer, [data-bind="playlist-group"]'))return f;let m=document.getElementById("btfw-poll-parking");return m||(m=document.createElement("div"),m.id="btfw-poll-parking",m.hidden=!0,m.setAttribute("aria-hidden","true"),document.body.appendChild(m)),m.appendChild(f),f}function v(f){let w=document.getElementById("pollwrap");if(!w)return;let m=w.dataset&&w.dataset.btfwPollOverlay,S=w.getAttribute&&w.getAttribute("data-btfw-poll-overlay");if(m==="video"||S==="video")return;c(),I();let k=f&&f.list;if(!k)return;let C=document.querySelector('.btfw-stack-item[data-bind="poll-group"]');if(!C){let O=me.find(U=>U.id==="poll-group");if(!O)return;C=e.createGroupItem(O,[w]),C&&(k.appendChild(C),de(k));return}let T=C.querySelector(".btfw-group-body");T&&!T.contains(w)&&T.appendChild(w);let A=document.querySelector('.btfw-stack-item[data-bind="playlist-group"]');A&&A.contains(w)&&T&&T.appendChild(w)}function a(f,w={}){v(f),M();let m=document.querySelector('.btfw-stack-item[data-bind="poll-group"]');m&&(m.hidden=!1,m.removeAttribute("hidden"),w.forceOpen&&m._btfwSetOpenState?m._btfwSetOpenState(!0,{persist:!1}):w.forceOpen&&(m.dataset.open="true",m.classList.add("is-open")))}function g(f,w={}){t&&clearTimeout(t),t=setTimeout(()=>{t=null,a(f,w)},50)}function _(f){if(l)return;let w=document.getElementById("pollwrap");if(!w)return;l=!0,new MutationObserver(()=>{g(f,{forceOpen:be()})}).observe(w,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]});let S=document.getElementById("newpollbtn");S&&!S.dataset.btfwPollSync&&(S.dataset.btfwPollSync="1",S.addEventListener("click",()=>{g(f,{forceOpen:!0})}))}function y(f){s||!window.socket||!window.socket.on||(s=!0,window.socket.on("newPoll",()=>g(f,{forceOpen:!0})),window.socket.on("closePoll",()=>g(f)))}function M(){let f=document.getElementById("pollwrap");if(!f)return;let w=!!f.closest(".btfw-panel-container__host"),m=!be();if(w&&!m){f.classList.remove("btfw-poll-idle"),f.removeAttribute("hidden"),f.setAttribute("aria-hidden","false");return}f.classList.toggle("btfw-poll-idle",m),f.toggleAttribute("hidden",m),f.setAttribute("aria-hidden",m?"true":"false")}function I(){let f=document.getElementById("leftcontrols"),w=document.getElementById("pollwrap");f&&w&&(f.querySelectorAll('button[onclick*="poll"], button[title*="poll"], .poll-btn, #newpollbtn').forEach(S=>{let k=w.querySelector(".poll-controls");k||(k=document.createElement("div"),k.className="poll-controls",w.insertBefore(k,w.firstChild)),S.parentElement!==k&&k.appendChild(S)}),f.children.length===0&&f.remove())}return{detachPollWrapFromPlaylist:c,movePollButton:I,ensurePollStackPanel:v,syncPollPanelVisibility:a,schedulePollSync:g,wirePollObservers:_,wirePollSocket:y,syncPollWrapVisibility:M}}BTFW.define("feature:stack",["feature:layout"],async({init:e})=>{let t=!1,l=null,s="",c=null,v={"motd-group":{storageKey:ve,getDefaultOpen:n=>ce(n,M()),toggleClass:"btfw-motd-toggle",ariaLabel:"Toggle message of the day visibility",openTitle:"Hide message of the day",closeTitle:"Show message of the day"},"playlist-group":{storageKey:Ne,getDefaultOpen:n=>ce(n,!0),toggleClass:"btfw-playlist-toggle",ariaLabel:"Toggle playlist visibility",openTitle:"Hide playlist (improves performance)",closeTitle:"Show playlist"},"poll-group":{storageKey:Re,getDefaultOpen:n=>ce(n,be()),toggleClass:"btfw-poll-toggle",ariaLabel:"Toggle poll panel visibility",openTitle:"Hide poll panel",closeTitle:"Show poll panel"}},a=!1,g=null,_=!1,y=nt({createGroupItem:m,ensureStackRefs:()=>w()}),M=y.hasMotdContent,I=ot({tpl:Oe,getActiveFlyoutGroup:()=>l}),f=it({createGroupItem:m});function w(){let n=document.getElementById("btfw-leftpad");if(!n)return null;let r=document.getElementById("btfw-stack");if(!r){r=document.createElement("div"),r.id="btfw-stack",r.className="btfw-stack";let o=document.getElementById("videowrap"),p=document.getElementById("btfw-video-overlay"),d=p&&o&&p.parentElement===o.parentElement?p:o;d&&d.parentElement?d.nextSibling?d.parentNode.insertBefore(r,d.nextSibling):d.parentNode.appendChild(r):n.appendChild(r);let i=document.createElement("div");i.className="btfw-stack-list",r.appendChild(i);let b=document.createElement("div");b.id="btfw-stack-footer",b.className="btfw-stack-footer",r.appendChild(b)}return{list:r.querySelector(".btfw-stack-list"),footer:r.querySelector("#btfw-stack-footer")}}function m(n,r){if(n.id==="motd-group"&&(y.normalizeMotdStructure(),r=[document.getElementById("motdwrap")].filter(Boolean)),n.id==="playlist-group"&&(f.detachPollWrapFromPlaylist(),I.mergePlaylistControls(),r=r.filter(u=>u&&u.id!=="rightcontrols"&&u.id!=="pollwrap").filter(u=>!u.querySelector||!u.querySelector("#pollwrap"))),n.id==="poll-group"&&(f.detachPollWrapFromPlaylist(),f.movePollButton(),r=[document.getElementById("pollwrap"),document.getElementById("btfw-poll-history")].filter(Boolean)),r.length===0)return null;let o=document.querySelector("#btfw-stack .btfw-stack-list");o&&(r=r.filter(u=>u&&!o.contains(u)&&!u.contains(o)));let p=document.createElement("section");p.className="btfw-stack-item btfw-group-item",p.dataset.bind=n.id,p.dataset.group="true";let d=document.createElement("header");d.className="btfw-stack-item__header",d.innerHTML=Ce(n.title);let i=document.createElement("div");i.className="btfw-stack-item__body btfw-group-body",r.forEach(u=>{if(u&&u.parentElement!==i&&!i.contains(u)&&!u.contains(i))try{i.appendChild(u)}catch(x){console.warn("[stack] Failed to move element:",u.id||u.className,x)}}),p.appendChild(d),p.appendChild(i);let b=v[n.id];return b&&ae(p,b),ne(p,n.id),p.querySelector(".btfw-up").onclick=function(){let u=p.parentElement,x=p.previousElementSibling;x&&u.insertBefore(p,x),de(u)},p.querySelector(".btfw-down").onclick=function(){let u=p.parentElement,x=p.nextElementSibling;x?u.insertBefore(x,p):u.appendChild(p),de(u)},p}function S(n){n&&(n.classList.remove("btfw-stack-item--in-drawer"),delete n.dataset.btfwInDrawer,n.classList.toggle("is-open",n.dataset.open!=="false"),f.syncPollWrapVisibility())}function k(n){S(n);let r=document.querySelector("#btfw-stack .btfw-stack-list");!r||!n||n.parentElement!==r&&r.appendChild(n)}function C(){var p;let n=document.getElementById("btfw-chat-actions");if(!n)return null;let r=document.getElementById("btfw-panels-menu-shell");if(!r){r=document.createElement("div"),r.id="btfw-panels-menu-shell",r.className="btfw-panels-menu-shell",r.setAttribute("aria-label","Docked channel panels");let d=document.createElement("div");d.id="btfw-panel-bar",d.className="btfw-panel-bar",d.setAttribute("role","toolbar"),d.setAttribute("aria-label","Docked panel shortcuts"),r.appendChild(d)}let o=r.querySelector("#btfw-panel-bar");return U(o),r.parentElement!==n&&n.insertBefore(r,n.firstChild),t||(ie(),t=!0),(p=document.getElementById("btfw-stack-drawer"))==null||p.remove(),r}function T(n){n.preventDefault(),n.stopPropagation(),q()}function A(){let n=C();if(!n)return null;let r=document.getElementById("btfw-panels-menu-btn");r?r.parentElement!==n&&n.appendChild(r):(r=document.createElement("button"),r.type="button",r.id="btfw-panels-menu-btn",r.className="button btfw-chatbtn btfw-panels-menu-btn",r.innerHTML=Ae(),r.title="Docked Panels",r.setAttribute("aria-expanded","false"),r.hidden=!0,n.appendChild(r)),r.title="Docked Panels";let o=r.querySelector(".btfw-panels-menu-btn__label");return o&&(o.textContent="Panels"),r.classList.remove("is-wide"),r.dataset.btfwPanelsWired||(r.addEventListener("click",T),r.dataset.btfwPanelsWired="1"),r}function O(n){w();let r=document.querySelector(`#btfw-stack .btfw-stack-item[data-bind="${n}"]`);r&&(c&&(clearTimeout(c),c=null),l=null,document.querySelectorAll(".btfw-panel-btn.is-active").forEach(o=>{o.classList.remove("is-active"),delete o.dataset.btfwFlyoutLocked}),document.documentElement.classList.remove("btfw-panels-flyout-open"),I.disconnectQueuePreviewObserver(),te(r,!1),requestAnimationFrame(()=>{try{r.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(o){}}))}function U(n){!n||n.dataset.btfwActionsWired||(n.dataset.btfwActionsWired="1",n.addEventListener("click",r=>{var i,b,u;let o=r.target.closest(".btfw-panel-undock");if(o){r.preventDefault(),r.stopPropagation();let x=o.dataset.panelGroup||((i=o.closest(".btfw-panel-btn"))==null?void 0:i.dataset.group);x&&O(x);return}let p=r.target.closest(".btfw-panel-playlist__play");if(p){r.preventDefault(),r.stopPropagation(),I.playQueueEntry(p.dataset.queueUid);return}let d=r.target.closest(".btfw-panel-playlist__add");if(d){r.preventDefault(),r.stopPropagation();let x=(b=d.closest(".btfw-panel-container"))==null?void 0:b.querySelector(".btfw-panel-playlist__add-form");if(!x)return;let B=x.hidden;x.hidden=!B,d.setAttribute("aria-expanded",B?"true":"false"),B&&((u=x.querySelector(".btfw-panel-playlist__link-input"))==null||u.focus())}}),n.addEventListener("submit",r=>{var b,u,x,B;let o=r.target.closest(".btfw-panel-playlist__add-form");if(!o)return;r.preventDefault(),r.stopPropagation();let p=o.querySelector(".btfw-panel-playlist__link-input"),d=(b=p==null?void 0:p.value)==null?void 0:b.trim();if(!d||!I.queueMediaLink(d))return;p.value="",o.hidden=!0,(x=(u=o.closest(".btfw-panel-container"))==null?void 0:u.querySelector(".btfw-panel-playlist__add"))==null||x.setAttribute("aria-expanded","false");let i=(B=o.closest(".btfw-panel-container"))==null?void 0:B.querySelector(".btfw-panel-playlist__queue");i&&I.renderPlaylistQueuePreview(i)}))}function D(n,r){let o=document.createElement("button");return o.type="button",o.className="btfw-panel-undock",o.dataset.panelGroup=n,o.setAttribute("aria-label",`Pin ${r.title} below video`),o.title="Pin below video",o.innerHTML=Pe(),o}function R(){let n=document.createElement("form");return n.className="btfw-panel-playlist__add-form",n.hidden=!0,n.innerHTML=Ie(),n}function j(n,r,o){let p=document.createElement("div");if(p.className="btfw-panel-container",o>0&&(p.style.bottom=`${-o*50}px`),n==="playlist-group"){p.classList.add("btfw-panel-container--playlist");let i=document.createElement("div");i.className="btfw-panel-playlist__toolbar";let b=document.createElement("button");b.type="button",b.className="btfw-panel-playlist__add",b.textContent="+Add",b.setAttribute("aria-expanded","false");let u=D(n,r);i.append(b,u);let x=R(),B=document.createElement("div");return B.className="btfw-panel-container__host btfw-panel-playlist__queue",p.append(i,x,B),p}p.classList.add("btfw-panel-container--dock-only");let d=document.createElement("div");return d.className="btfw-panel-container__dock-only",d.appendChild(D(n,r)),p.appendChild(d),p}function K(){c&&(clearTimeout(c),c=null),document.querySelectorAll(".btfw-panel-btn.is-active").forEach(n=>{n.classList.remove("is-active"),delete n.dataset.btfwFlyoutLocked}),document.querySelectorAll(".btfw-panel-container__host .btfw-stack-item").forEach(n=>{k(n)}),I.disconnectQueuePreviewObserver(),l=null,document.documentElement.classList.remove("btfw-panels-flyout-open")}function $(n){let r=document.getElementById("btfw-panel-bar"),o=document.getElementById("btfw-panels-menu-btn");r&&r.classList.toggle("open",n),document.documentElement.classList.toggle("btfw-panels-bar-open",n),o&&(o.classList.toggle("is-expanded",n),o.setAttribute("aria-expanded",n?"true":"false")),n||K()}function W(){$(!1)}function q(){C();let n=document.getElementById("btfw-panel-bar"),r=document.getElementById("btfw-panels-menu-btn");!n||!r||r.hidden||$(!n.classList.contains("open"))}function G(n){c&&clearTimeout(c),c=setTimeout(()=>{c=null;let r=document.querySelector(`.btfw-panel-btn[data-group="${n}"]`);r&&(r.matches(":hover")||r.querySelector(".btfw-panel-container:hover")||(r.classList.remove("is-active"),l===n&&(l=null,I.disconnectQueuePreviewObserver()),document.querySelector(".btfw-panel-btn.is-active")||document.documentElement.classList.remove("btfw-panels-flyout-open")))},140)}function V(n,r){if(r&&(c&&(clearTimeout(c),c=null),document.querySelectorAll(".btfw-panel-btn.is-active").forEach(o=>{o!==r&&o.classList.remove("is-active")}),l=n,r.classList.add("is-active"),document.documentElement.classList.add("btfw-panels-flyout-open"),n==="playlist-group")){let o=r.querySelector(".btfw-panel-playlist__queue");o&&(I.renderPlaylistQueuePreview(o),I.ensureQueuePreviewObserver(o))}}function ie(){document.documentElement.dataset.btfwPanelDismissWired||(document.documentElement.dataset.btfwPanelDismissWired="1",document.addEventListener("click",n=>{l&&(n.target.closest(".btfw-panel-btn, .btfw-panel-container, #btfw-panels-menu-btn, #btfw-panels-menu-shell")||(document.querySelectorAll(".btfw-panel-btn[data-btfw-flyout-locked]").forEach(r=>{delete r.dataset.btfwFlyoutLocked}),K()))}))}function Y(n,r){var p;if(!((p=document.getElementById("btfw-panel-bar"))!=null&&p.classList.contains("open")))return;if(c&&(clearTimeout(c),c=null),r.dataset.btfwFlyoutLocked==="true"&&r.classList.contains("is-active")){delete r.dataset.btfwFlyoutLocked,r.classList.remove("is-active"),l===n&&(l=null,I.disconnectQueuePreviewObserver()),document.querySelector(".btfw-panel-btn.is-active")||document.documentElement.classList.remove("btfw-panels-flyout-open");return}document.querySelectorAll(".btfw-panel-btn[data-btfw-flyout-locked]").forEach(d=>{d!==r&&delete d.dataset.btfwFlyoutLocked}),r.dataset.btfwFlyoutLocked="true",V(n,r)}function Z(n,r){let o=n.querySelector(".btfw-panel-container"),p=()=>{var d;(d=document.getElementById("btfw-panel-bar"))!=null&&d.classList.contains("open")&&(c&&(clearTimeout(c),c=null),V(r,n))};n.addEventListener("mouseenter",p),n.addEventListener("focusin",p),n.addEventListener("click",d=>{d.target.closest(".btfw-panel-container")||(d.preventDefault(),d.stopPropagation(),Y(r,n))}),n.addEventListener("keydown",d=>{d.key!=="Enter"&&d.key!==" "||(d.preventDefault(),Y(r,n))}),n.addEventListener("mouseleave",d=>{n.dataset.btfwFlyoutLocked!=="true"&&(o!=null&&o.contains(d.relatedTarget)||G(r))}),o==null||o.addEventListener("mouseenter",()=>{c&&(clearTimeout(c),c=null)}),o==null||o.addEventListener("mouseleave",d=>{n.dataset.btfwFlyoutLocked!=="true"&&(n.contains(d.relatedTarget)||G(r))})}function X(){let n=C();A();let r=n==null?void 0:n.querySelector("#btfw-panel-bar");if(!r)return;let o=Array.from(document.querySelectorAll('#btfw-stack .btfw-stack-item[data-docked="true"]')).sort((u,x)=>(qe[u.dataset.bind]||99)-(qe[x.dataset.bind]||99)),p=o.map(u=>u.dataset.bind).join("|"),d=document.getElementById("btfw-panels-menu-btn");if(d&&(d.hidden=o.length===0,o.length===0)){s="",W();return}if(p===s&&r.childElementCount===o.length)return;s=p;let i=r.classList.contains("open"),b=l;if(K(),r.replaceChildren(),r.style.setProperty("--btfw-panel-bar-count",String(Math.max(o.length,1))),o.forEach((u,x)=>{let B=u.dataset.bind,z=Be[B]||{short:"?",title:B},Q=document.createElement("div");Q.className="btfw-panel-btn",Q.dataset.group=B,Q.title=z.title,Q.setAttribute("role","button"),Q.setAttribute("aria-label",z.title),Q.tabIndex=0;let ee=document.createElement("span");ee.className="btfw-panel-btn__label",ee.textContent=Ze[B]||z.short,Q.appendChild(ee),Q.appendChild(j(B,z,x)),r.appendChild(Q),Z(Q,B)}),i&&($(!0),b&&o.some(x=>x.dataset.bind===b))){let x=r.querySelector(`.btfw-panel-btn[data-group="${b}"]`);x&&V(b,x)}}function te(n,r,o={}){if(!n)return;let p=!!r,d=o.persist===!1,i=n.dataset.bind,b=Te[i];n.dataset.docked=p?"true":"false",n.classList.toggle("btfw-stack-item--docked",p);let u=n.querySelector(".btfw-stack-dock-btn");u&&(u.setAttribute("aria-pressed",p?"true":"false"),u.title=p?"Pinned to panels menu":"Dock to panels menu"),p?$e(n)?k(n):l===i&&(l=null):(k(n),n._btfwSetOpenState?n._btfwSetOpenState(!0):(n.dataset.open="true",n.classList.add("is-open"))),!d&&b&&et(b,p),X(),We()}function ne(n,r){var x;let o=Te[r];if(!o)return;let p=n.querySelector(".btfw-stack-item__header"),d=p==null?void 0:p.querySelector(".btfw-stack-header-toolbar"),i=d==null?void 0:d.querySelector(".btfw-stack-arrows");if(!i||i.querySelector(".btfw-stack-dock-btn"))return;let b=De(o);n.dataset.docked=b?"true":"false",n.classList.toggle("btfw-stack-item--docked",b);let u=document.createElement("button");u.type="button",u.className="btfw-arrow btfw-stack-dock-btn",u.textContent="\u2AF7",u.setAttribute("aria-label",`Dock ${((x=Be[r])==null?void 0:x.title)||r} to panels menu`),u.setAttribute("aria-pressed",b?"true":"false"),u.title=b?"Pinned to panels menu":"Dock to panels menu",u.addEventListener("click",B=>{B.preventDefault(),B.stopPropagation(),n.dataset.docked!=="true"&&te(n,!0)}),i.insertBefore(u,i.firstChild)}function ae(n,r={}){let{storageKey:o,getDefaultOpen:p,toggleClass:d,ariaLabel:i="Toggle panel visibility",openTitle:b="Hide panel",closeTitle:u="Show panel"}=r,x=Ee(o),B=typeof p=="function"?p(x):x!==null?x:!0;n.hasAttribute("data-open")||(n.dataset.open=B?"true":"false"),n.classList.toggle("is-open",n.dataset.open!=="false");let z=n.querySelector(".btfw-stack-item__header"),Q=z&&z.querySelector(".btfw-stack-arrows");if(!Q||Q.querySelector(`.${d}`))return;let ee=document.createElement("button");ee.type="button",ee.className=`btfw-arrow ${d}`,ee.setAttribute("aria-label",i),ee.style.display="flex",ee.style.alignItems="center",ee.style.justifyContent="center";let fe=()=>{let J=n.dataset.open!=="false";ee.textContent=J?"\u{1F441}\uFE0F":"\u{1F441}\uFE0F\u200D\u{1F5E8}\uFE0F",ee.title=J?b:u,ee.setAttribute("aria-expanded",J?"true":"false"),n.classList.toggle("is-open",J)},ke=(J,re={})=>{let pe=!!J,Me=re.persist===!1;Me&&(n._btfwSuppressPersist=!0),n.dataset.open=pe?"true":"false",fe(),Me||Fe(o,pe),Me&&queueMicrotask(()=>{n._btfwSuppressPersist=!1})};ee.addEventListener("click",J=>{J.preventDefault(),J.stopPropagation(),ke(n.dataset.open==="false")}),fe(),new MutationObserver(J=>{for(let re of J)re.type==="attributes"&&(fe(),n._btfwSuppressPersist||Fe(o,n.dataset.open!=="false"))}).observe(n,{attributes:!0,attributeFilter:["data-open"]}),Q.insertBefore(ee,Q.firstChild),n._btfwSetOpenState=ke,ne(n,n.dataset.bind)}function se(n){return!!n.closest('.modal, [role="dialog"]')}function E(n){if(!n||n.querySelector("#btfw-footer"))return;let r=document.getElementById("btfw-footer");if(r&&r!==n&&!n.contains(r)){n.innerHTML="",n.appendChild(r);return}let o=document.getElementById("footer")||Array.from(document.querySelectorAll("footer")).find(p=>!se(p));o&&!n.contains(o)&&(o.classList.add("btfw-footer"),n.innerHTML="",n.appendChild(o))}function N(n){let r=document.querySelector(`.btfw-stack-item[data-bind="${n}"]`),o=r==null?void 0:r.querySelector(".btfw-stack-item__header");if(!o)return null;let p=o.querySelector(".btfw-stack-header-actions");if(!p){p=document.createElement("span"),p.className="btfw-stack-header-actions";let d=o.querySelector(".btfw-stack-header-toolbar"),i=(d==null?void 0:d.querySelector(".btfw-stack-arrows"))||o.querySelector(".btfw-stack-arrows");d&&i?d.insertBefore(p,i):i?o.insertBefore(p,i):o.appendChild(p)}return p}function F(n,r){n&&(n.classList.remove("btn","btn-sm","btn-default","button","is-small","is-link"),n.classList.add("btfw-stack-header-btn"),n.innerHTML!==r&&(n.innerHTML=r))}function h(){let n=N("poll-group"),r=document.getElementById("newpollbtn");if(n&&r){F(r,'<span data-btfw-icon-slot="stack-new-poll" aria-hidden="true"><i class="fa fa-plus"></i></span> New Poll'),r.parentElement!==n&&n.appendChild(r);let d=document.querySelector("#pollwrap > .poll-controls");d&&d.children.length===0&&d.remove()}let o=N("motd-group"),p=document.getElementById("btfw-motd-editbtn");if(o&&p){F(p,'<span data-btfw-icon-slot="stack-edit-motd" aria-hidden="true"><i class="fa fa-plus"></i></span> Edit MOTD'),p.parentElement!==o&&o.appendChild(p);let d=p.closest(".btfw-motd-editrow");d&&d.parentElement&&d.remove()}}function L(n){return me.every(r=>r.selectors.some(p=>{var i,b;if(He.includes(p))return!1;let d=document.querySelector(p);if(!d||n.contains(d)||d.contains(n))return!1;if(p==="#pollwrap"){let u=(i=d.dataset)==null?void 0:i.btfwPollOverlay,x=(b=d.getAttribute)==null?void 0:b.call(d,"data-btfw-poll-overlay");if(u==="video"||x==="video")return!1}return!0})?!!n.querySelector(`[data-bind="${r.id}"]`):!0)}function P(n){if(!a){a=!0;try{let r=n.list,o=n.footer;if(L(r)&&r.children.length>0){y.ensureMotdStackPanel(n),f.ensurePollStackPanel(n),f.syncPollWrapVisibility(),h(),E(o);return}f.movePollButton(),f.detachPollWrapFromPlaylist();let p=new Map;me.forEach(b=>{let u=[];b.selectors.forEach(x=>{let B=document.querySelector(x);if(B&&!(r.contains(B)||B.contains(r))&&!He.includes(x)){if(x==="#pollwrap"){let z=B.dataset&&B.dataset.btfwPollOverlay,Q=B.getAttribute&&B.getAttribute("data-btfw-poll-overlay");if(z==="video"||Q==="video")return}u.push(B)}}),u.length>0&&p.set(b.id,{group:b,elements:u})});let d=Je(),i=[];p.forEach(({group:b,elements:u},x)=>{if(!Array.from(r.children).find(z=>z.dataset.bind===x))try{let z=m(b,u);z&&i.push({item:z,id:x,priority:b.priority,isGroup:!0})}catch(z){console.warn("[stack] Failed to create group item:",x,z)}}),d.length>0?i.sort((b,u)=>{let x=d.findIndex(z=>z.id===b.id),B=d.findIndex(z=>z.id===u.id);return x>=0&&B>=0?x-B:x>=0?-1:B>=0?1:b.priority-u.priority}):i.sort((b,u)=>b.priority-u.priority),i.forEach(({item:b})=>{try{b&&!r.contains(b)&&!b.contains(r)&&r.appendChild(b)}catch(u){console.warn("[stack] Failed to add item to list:",u)}}),de(r),y.ensureMotdStackPanel(n),f.ensurePollStackPanel(n),f.syncPollWrapVisibility(),h(),E(o)}finally{a=!1}}}function H(){let n=w();if(!n||(P(n),y.wireMotdObservers(n),y.wireMotdSocket(n),f.wirePollObservers(n),f.wirePollSocket(n),_))return;_=!0;let r=new MutationObserver(()=>{g||(g=requestAnimationFrame(()=>{g=null,P(n)}))}),o=document.getElementById("btfw-leftpad"),p=document.getElementById("main");o&&r.observe(o,{childList:!0,subtree:!1}),p&&r.observe(p,{childList:!0,subtree:!1}),he("#btfw-stack .btfw-stack-item",{root:document}).then(()=>{let d=document.querySelector('.btfw-stack-item[data-bind="motd-group"]');d&&_e(d,ve,u=>ce(u,M()));let i=document.querySelector('.btfw-stack-item[data-bind="playlist-group"]');i&&_e(i,Ne,u=>u!==null?!!u:!0);let b=document.querySelector('.btfw-stack-item[data-bind="poll-group"]');b&&_e(b,Re,u=>ce(u,be())),document.querySelectorAll('#btfw-stack .btfw-stack-item[data-group="true"]').forEach(u=>{let x=Te[u.dataset.bind];x&&te(u,De(x),{persist:!1})}),C(),A(),X(),f.syncPollPanelVisibility(n),We(),P(n)}).catch(()=>{})}return document.addEventListener("btfw:layoutReady",H),document.addEventListener("btfw:chat:barsReady",()=>{C(),A(),X()}),setTimeout(H,1200),document.addEventListener("btfw:channelThemeTint",()=>{let n=w();n&&setTimeout(()=>P(n),100)}),document.addEventListener("btfw:motd:updated",n=>{var o;let r=(o=n==null?void 0:n.detail)==null?void 0:o.html;typeof r=="string"&&y.applyMotdUpdate(r)}),{name:"feature:stack",hasMotdContent:M,resolveMotdHost:y.resolveMotdHost,normalizeMotdStructure:y.normalizeMotdStructure,applyMotdUpdate:y.applyMotdUpdate}});BTFW.define("feature:videoOverlay",[],async()=>{let e=(h,L=document)=>L.querySelector(h),t=["#mediarefresh","#voteskip","#fullscreenbtn"],s={owner:["chanowner","owner","founder","admin","administrator"]};function c(){try{return window.CLIENT||window.client||null}catch(h){return null}}function v(){try{return window.CHANNEL||window.channel||null}catch(h){return null}}function a(){let h=v();if(h&&typeof h.perms=="object"&&h.perms)return h.perms;try{return window.CHANNEL_PERMS||window.channelPermissions||{}}catch(L){return{}}}function g(h=[]){let L=a();for(let P of h){let H=L==null?void 0:L[P];if(typeof H=="number")return H}}function _(){let h=g(s.owner);return typeof h=="number"?h:5}function y(h){if(!h)return!1;try{if(typeof h.hasPermission=="function"&&h.hasPermission("chanowner"))return!0}catch(L){}try{if(typeof window.hasPermission=="function"&&window.hasPermission("chanowner"))return!0}catch(L){}return!1}function M(){let h=c();if(!h)return!1;let L=Number(h.rank);return Number.isFinite(L)?!!(L>=_()||y(h)):!1}let I=0,f=0,w=0,m=2e3,S=8e3,k=45e3,C=12e4,T=S,A=!1,O=null;function U(){if(e("#btfw-vo-css"))return;let h=document.createElement("style");h.id="btfw-vo-css",h.textContent=`
      #btfw-video-overlay{
        position: static;
        display: block;
        width: 100%;
        pointer-events: auto;
        opacity: 1;
        margin: 8px 0 4px;
      }

      #btfw-video-overlay .btfw-vo-bar{
        position: static;
        display: flex;
        gap: 8px;
        pointer-events: auto;
        background: transparent;
      }

      #btfw-video-overlay .btfw-vo-section {
        display:flex;
        align-items:center;
        gap:8px;
        pointer-events:auto;
      }

      #btfw-video-overlay .btfw-vo-section--right {
        margin-left:auto;
      }

      #btfw-video-overlay .btfw-vo-btn,
      #btfw-video-overlay .btfw-vo-adopted{
        all: unset;
        box-sizing: border-box;
        display:inline-grid;
        place-items:center;
        min-width:44px;
        height:44px;
        padding:0;
        border-radius:22px;
        border:0;
        background:rgba(0, 0, 0, 0.42);
        color:#fff;
        cursor:pointer;
        font:600 14px/1.05 "Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
        letter-spacing: 0.01em;
        backdrop-filter: blur(12px) saturate(120%);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        text-decoration:none;
      }

      #btfw-video-overlay .btfw-vo-btn i,
      #btfw-video-overlay .btfw-vo-adopted i {
        transition: transform 0.2s ease;
        font-size: 16px;
      }

      #btfw-video-overlay .btfw-vo-btn:hover,
      #btfw-video-overlay .btfw-vo-adopted:hover{
        background: rgba(109, 77, 246, 0.82);
        transform: translateY(-1px);
        box-shadow: 0 4px 16px rgba(109, 77, 246, 0.36);
      }

      #btfw-video-overlay .btfw-vo-btn:hover i,
      #btfw-video-overlay .btfw-vo-adopted:hover i {
        transform: scale(1.08);
      }

      #btfw-video-overlay .btfw-vo-btn:active,
      #btfw-video-overlay .btfw-vo-adopted:active {
        transform: translateY(0);
      }

      #btfw-video-overlay .btfw-vo-btn:focus-visible,
      #btfw-video-overlay .btfw-vo-adopted:focus-visible {
        outline: 2px solid rgba(109, 77, 246, 0.95);
        outline-offset: 2px;
      }

      .btfw-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 12px;
        color: #ffffff;
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        backdrop-filter: blur(12px) saturate(120%);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        max-width: 300px;
      }

      .btfw-notification--show {
        transform: translateX(0);
        opacity: 1;
      }

      .btfw-notification--success {
        background: rgba(34, 197, 94, 0.9);
        border: 1px solid rgba(34, 197, 94, 0.3);
      }

      .btfw-notification--error {
        background: rgba(239, 68, 68, 0.9);
        border: 1px solid rgba(239, 68, 68, 0.3);
      }

      .btfw-notification--warning {
        background: rgba(245, 158, 11, 0.9);
        border: 1px solid rgba(245, 158, 11, 0.3);
      }

      .btfw-notification--info {
        background: rgba(59, 130, 246, 0.9);
        border: 1px solid rgba(59, 130, 246, 0.3);
      }

      #btfw-mini-toast{position:fixed;right:12px;bottom:12px;background:#111a;color:#fff;padding:8px 12px;border-radius:8px;font:12px/1.2 system-ui,Segoe UI,Arial;z-index:99999;pointer-events:none;opacity:0;transition:opacity .2s}

      @media (max-width: 768px) {
        #btfw-video-overlay .btfw-vo-bar {
          gap: 6px;
        }

        #btfw-video-overlay .btfw-vo-section {
          gap: 6px;
          flex-wrap: wrap;
        }

        #btfw-video-overlay .btfw-vo-btn,
        #btfw-video-overlay .btfw-vo-adopted {
          min-width: 40px;
          height: 40px;
          border-radius: 20px;
          font-size: 12px;
        }
      }
    `,document.head.appendChild(h)}function D(h){let L=e("#videowrap");!L||!h||((h.parentElement!==L.parentElement||h.previousElementSibling!==L)&&L.insertAdjacentElement("afterend",h),h.classList.add("btfw-vo-visible"))}function R(){if(!e("#videowrap"))return null;let L=e("#btfw-video-overlay");L||(L=document.createElement("div"),L.id="btfw-video-overlay",L.setAttribute("data-testid","btfw-video-overlay")),L.classList.add("btfw-video-overlay"),L.getAttribute("data-testid")||L.setAttribute("data-testid","btfw-video-overlay"),D(L);let P=L.querySelector("#btfw-vo-bar");P||(P=document.createElement("div"),P.className="btfw-vo-bar",P.id="btfw-vo-bar",L.appendChild(P));let H=K(L,P);return Y(H),Z(H),j(L),L}function j(h){h&&h.querySelectorAll("button").forEach(L=>{L.classList.contains("btfw-vo-btn")||L.classList.add("btfw-vo-btn")})}function K(h,L){let P="btfw-vo-left",H="btfw-vo-right",n=L.querySelector(`#${P}`);n||(n=document.createElement("div"),n.id=P,n.className="btfw-vo-section btfw-vo-section--left",L.insertBefore(n,L.firstChild));let r=L.querySelector(`#${H}`);return r||(r=document.createElement("div"),r.id=H,r.className="btfw-vo-section btfw-vo-section--right",L.appendChild(r)),Array.from(L.children).forEach(o=>{o===n||o===r||r.appendChild(o)}),h.dataset.leftSection=`#${P}`,h.dataset.rightSection=`#${H}`,L.dataset.leftSection=`#${P}`,L.dataset.rightSection=`#${H}`,{left:n,right:r}}function $(){return document.querySelector("#ytapiplayer video, video")}function W(h=$()){return h?typeof window.WebKitPlaybackTargetAvailabilityEvent!="undefined"||typeof h.webkitShowPlaybackTargetPicker=="function":!1}function q(){if(!O)return;let h=O._btfwAirplayHandler;if(h){try{O.removeEventListener("webkitplaybacktargetavailabilitychanged",h)}catch(L){}delete O._btfwAirplayHandler}O=null}function G(h){if(!h||typeof h.addEventListener!="function"){q();return}if(O===h)return;q();let L=P=>{let H=!P||P.availability==="available",n=e("#btfw-airplay");n&&(n.style.display=H?"":"none")};try{h.addEventListener("webkitplaybacktargetavailabilitychanged",L),h._btfwAirplayHandler=L,O=h}catch(P){}}function V(){let h=e("#btfw-airplay");if(!h)return;let L=$();if(!W(L)){h.style.display="none",q();return}h.style.display="",G(L)}function ie(h,L){L&&L.classList.add("btfw-vo-visible")}function Y(h){if(!(h!=null&&h.right)||!(h!=null&&h.left))return;let L=[];document.querySelector("#fullscreenbtn")||L.push({id:"btfw-fullscreen",icon:"fa fa-expand",tooltip:"Fullscreen",action:ne,section:"right"}),L.push({id:"btfw-airplay",icon:"fa fa-television",tooltip:"AirPlay",action:E,section:"right"}),L.forEach(P=>{let H=document.querySelector(`#${P.id}`),n=P.section==="left"?h.left:h.right;if(H)n&&H.parentElement!==n&&n.appendChild(H);else{H=document.createElement("button"),H.id=P.id,H.className="btfw-vo-btn";let r=document.createElement("i");r.className=P.icon,H.appendChild(r),H.title=P.tooltip,H.addEventListener("click",P.action),(n||h.right).appendChild(H)}}),V()}function Z(h){let L=h==null?void 0:h.right;L&&t.forEach(P=>{let H=document.querySelector(P);if(!H)return;if(H.dataset.btfwOverlay==="1"){H.parentElement!==L&&L.appendChild(H);return}let n=document.createElement("span");n.hidden=!0,n.setAttribute("data-btfw-ph",P);try{H.insertAdjacentElement("afterend",n)}catch(r){}if(H.classList.add("btfw-vo-adopted"),H.dataset.btfwOverlay="1",H.id==="mediarefresh"){let r=H.onclick;H.onclick=o=>{o.preventDefault();let p=!!(o&&o.isTrusted);te(()=>{if(typeof r=="function")try{return r.call(H,o),!0}catch(d){console.warn("[video-overlay] native refresh handler failed:",d)}return!1},{isUserAction:p})}}L.appendChild(H)})}function X(){try{if(window.socket)return socket.emit("playerReady"),!0}catch(h){console.warn("[video-overlay] Media refresh failed:",h)}return!1}function te(h,L={}){let{isUserAction:P=!1}=L,H=Date.now();if(w&&H-w>C&&(T=S,I=0),H<f){let d=Math.ceil((f-H)/1e3);return N(P?`Refresh available in ${d}s`:`Auto refresh paused. Next attempt in ${d}s`,"warning"),!1}let n=P?m:T;if(w&&H-w<n){let d=n-(H-w),i=Math.ceil(d/1e3);return f=H+d,N(P?`Refresh available in ${i}s`:`Auto refresh paused. Next attempt in ${i}s`,"warning"),!1}if(I++,I>=10)return f=H+3e4,I=0,N("Refresh limit reached. 30s cooldown active.","error"),!1;let r=P?6e3:Math.max(12e3,T+2e3);setTimeout(()=>{I>0&&I--},r);let o=!1;if(typeof h=="function")try{o=h()===!0}catch(d){console.warn("[video-overlay] Refresh handler error:",d)}return o||(o=X()),w=Date.now(),P?T=S:T=Math.min(k,Math.max(S,Math.round(T*(o?1.25:1.5)))),f=Math.max(f,w+(P?m:T)),!P&&o?N(`Auto refresh sent. Next attempt in ${Math.ceil(T/1e3)}s`,"info"):N(o?"Media refreshed":"Unable to refresh media",o?"success":"error"),o}function ne(){let h=e("#videowrap");h&&(document.fullscreenElement?document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen&&document.mozCancelFullScreen():h.requestFullscreen?h.requestFullscreen():h.webkitRequestFullscreen?h.webkitRequestFullscreen():h.mozRequestFullScreen&&h.mozRequestFullScreen())}function ae(h,L=!0){if(!h||!W(h))return!1;if(h.setAttribute("airplay","allow"),h.setAttribute("x-webkit-airplay","allow"),L&&typeof h.webkitShowPlaybackTargetPicker=="function")try{h.webkitShowPlaybackTargetPicker()}catch(P){console.warn("[video-overlay] AirPlay picker failed:",P)}return V(),!0}function se(){if(!(A||!window.socket)){A=!0;try{socket.on("changeMedia",()=>{setTimeout(()=>{let h=$();h&&(ae(h,!1),G(h)),V()},1e3)})}catch(h){console.warn("[video-overlay] Failed to attach AirPlay listener:",h)}}}function E(){let h=$();return W(h)?ae(h)?(N("AirPlay enabled","success"),se(),!0):(N("AirPlay not available","warning"),!1):(V(),N("AirPlay not available","warning"),!1)}function N(h,L="info"){let P=document.getElementById("btfw-notification");P||(P=document.createElement("div"),P.id="btfw-notification",P.className="btfw-notification",document.body.appendChild(P)),P.textContent=h,P.className=`btfw-notification btfw-notification--${L} btfw-notification--show`,clearTimeout(P._hideTimer),P._hideTimer=setTimeout(()=>{P.classList.remove("btfw-notification--show")},3e3)}function F(){U(),R();let h=[e("#videowrap"),e("#rightcontrols"),e("#leftcontrols"),document.body].filter(Boolean),L=new MutationObserver(()=>R());h.forEach(P=>L.observe(P,{childList:!0,subtree:!0}));try{window.socket&&typeof socket.on=="function"&&socket.on("changeMedia",()=>{setTimeout(()=>R(),0)})}catch(P){}}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F(),{name:"feature:videoOverlay",toggleFullscreen:ne,enableAirplay:E}});function rt(e,t){let l=t==null?"":String(t),s=e==null?"":String(e),c=l.replace(/^\uFEFF/,"");if(!s.toLowerCase().endsWith(".srt")&&c.startsWith("WEBVTT"))return l;let v=c.replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim()+`
`;return v=v.replace(/^\d+\s*$\n/gm,""),v=v.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g,"$1.$2"),v=v.replace(/(\d{2}:\d{2}:\d{2}\.\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}\.\d{3})/g,"$1 --> $2"),`WEBVTT

`+v}var at="btfw-vo-subs",st="btfw-vo-subs-input",zt="btfw-vo-left",Ut="data-btfw-local-subs",Se=null,ue=null,lt=0;window.BTFW.define("feature:local-subs",[],async()=>{function e(f,w){let m=window.BTFW_notify,S=m==null?void 0:m[f];if(typeof S!="function")return;let k=document.createElement("span");k.textContent=w,S({title:"Subtitles",html:k.outerHTML,timeout:f==="error"?5200:2600})}function t(){let f=document.querySelector("#videowrap video");return f instanceof HTMLVideoElement?f:null}function l(f){let w=f.closest(".video-js"),m=w==null?void 0:w.player;if(!m&&(w!=null&&w.id)){let k=window.videojs;try{m=typeof(k==null?void 0:k.getPlayer)=="function"?k.getPlayer(w.id):null}catch(C){m=null}}let S=m;return S&&typeof S.addRemoteTextTrack=="function"&&typeof S.textTracks=="function"?S:null}function s(){if(ue){try{ue.remove()}catch(f){}ue=null}Se&&(URL.revokeObjectURL(Se),Se=null)}function c(f,w){for(let m=0;m<w.length;m++){let S=w[m];!S||S.kind!=="subtitles"&&S.kind!=="captions"||(S.mode=S===f?"showing":"disabled")}f.mode="showing"}function v(f,w){let m=f.track;c(m,w());let S=()=>{(ue==null?void 0:ue.track)===m&&(m.mode="disabled",c(m,w()))};f.readyState===2?S():f.addEventListener("load",S)}function a(f,w,m){let S=l(f);if(S){let C=S.addRemoteTextTrack({kind:"subtitles",src:w,label:m,srclang:"en",default:!0},!0);return!C||!C.track?!1:(ue={track:C.track,remove:()=>S.removeRemoteTextTrack(C)},v(C,()=>S.textTracks()),!0)}let k=document.createElement("track");return k.kind="subtitles",k.label=m,k.srclang="en",k.src=w,k.default=!0,k.setAttribute(Ut,"1"),f.appendChild(k),ue={track:k.track,remove:()=>k.remove()},v(k,()=>f.textTracks),!0}async function g(f){let w=t();if(!w){e("error","Local subtitles only work with direct video files.");return}try{let m=rt(f.name,await f.text());s(),Se=URL.createObjectURL(new Blob([m],{type:"text/vtt"}));let S=f.name.replace(/\.[^.]+$/,"")||"Local";if(!a(w,Se,S))throw new Error("Player rejected the subtitle track");e("success",`Loaded ${f.name}`)}catch(m){console.error("[local-subs]",m),s(),e("error","Could not load that subtitle file.")}}function _(){let f=document.getElementById(st);f||(f=document.createElement("input"),f.type="file",f.id=st,f.accept=".vtt,.srt,text/vtt",f.hidden=!0,f.addEventListener("change",()=>{var m;let w=(m=f==null?void 0:f.files)==null?void 0:m[0];f&&(f.value=""),w&&g(w)}),document.body.appendChild(f)),f.click()}function y(){let f=document.getElementById(zt);if(!f)return;let w=document.getElementById(at);if(!w){w=document.createElement("button"),w.id=at,w.setAttribute("type","button"),w.className="btfw-vo-btn",w.title="Load your own subtitles (.vtt/.srt)",w.setAttribute("aria-label","Load your own subtitles");let m=document.createElement("i");m.className="fa fa-cc",m.setAttribute("aria-hidden","true"),w.appendChild(m),w.addEventListener("click",S=>{S.preventDefault(),_()})}w.parentElement!==f&&f.insertBefore(w,f.firstChild),w.style.display=t()?"":"none"}function M(){window.clearTimeout(lt),lt=window.setTimeout(y,50)}function I(){y();let f=document.body;f&&f.dataset.btfwLocalSubsObs!=="1"&&(f.dataset.btfwLocalSubsObs="1",new MutationObserver(M).observe(f,{childList:!0,subtree:!0}));let w=window.socket;w&&typeof w.on=="function"&&w.on("changeMedia",()=>{s(),M()})}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",I,{once:!0}):I(),{name:"feature:local-subs"}});var ct="https://vidprox.movies-storage-a.workers.dev/?url=";function Ge(){return window.__btfwMediaSourceNodes||(window.__btfwMediaSourceNodes=new WeakMap),window.__btfwMediaSourceNodes}function Le(){return Date.now()}var dt=window.BTFW_AUDIO={audioContext:null,sourceNode:null,_sourceMediaElement:null,compressorNode:null,gainNode:null,splitterNode:null,monoMixGain:null,mergerNode:null,player:null,_sourceObserver:null,originalSrc:null,proxiedSrc:null,isProxied:!1,boostEnabled:!1,normalizationEnabled:!1,monoEnabled:!1,get CORS_PROXY(){var t,l,s;let e=typeof window!="undefined"&&(((t=window.BTFW_CONFIG)==null?void 0:t.corsVideoProxy)||((s=(l=window.BTFW_CONFIG)==null?void 0:l.integrations)==null?void 0:s.corsVideoProxy));if(typeof e=="string"&&e.trim()){let c=e.trim();if(c.includes("?"))return c;let v=c.endsWith("/")?"":"/";return`${c}${v}?url=`}return ct},BOOST_MULTIPLIER:2.5,currentNormPreset:"youtube",_watchdogInterval:null,_mutationObserver:null,_watchdogPlayerHandlers:null,_visibilityHandler:null,_lastKnownSrc:null,_lastInternalSrcSetAt:0,_lastAutoReapplyAt:0,_rebuildInFlight:null,NORM_PRESETS:{gentle:{threshold:-12,knee:20,ratio:6,attack:.01,release:.5,label:"Gentle"},youtube:{threshold:-24,knee:30,ratio:12,attack:.003,release:.25,label:"YouTube"},aggressive:{threshold:-50,knee:40,ratio:12,attack:.001,release:.25,label:"Aggressive"}},_getCorsProxyOrigin(){try{return new URL(this.CORS_PROXY).origin.toLowerCase()}catch(e){try{return new URL(ct).origin.toLowerCase()}catch(t){return""}}},_isTrusted(e){if(!e)return!1;if(String(e).includes(this.CORS_PROXY))return!0;try{let t=new URL(e),l=t.origin.toLowerCase(),s=this._getCorsProxyOrigin();return s&&l===s?!0:/^vidprox\./i.test(t.hostname)}catch(t){return!1}},_unwrapProxiedUrl(e){if(!e||!this._isTrusted(e))return e;try{return new URL(e).searchParams.get("url")||e}catch(t){return e}},_markInternalSrcSet(){this._lastInternalSrcSetAt=Le()},_isInsideInternalWindow(){return Le()-this._lastInternalSrcSetAt<=2e3},_shouldForceProxy(){return this.boostEnabled||this.normalizationEnabled||this.monoEnabled},_hasAnonymousCrossOrigin(){let e=this._getMediaElement();return e?e.crossOrigin==="anonymous"||e.getAttribute("crossorigin")==="anonymous":!1},_ensureAnonymousCrossOrigin(){var t;if(this._hasAnonymousCrossOrigin())return!1;let e=this._readCurrentSrc();if(e&&!this._isTrusted(e))return!1;try{return(t=this.player)==null||t.crossOrigin("anonymous"),!0}catch(l){return!1}},_clearMediaElementForCorsSwap(){let e=this._getMediaElement();if(e)try{for(e.removeAttribute("src"),e.removeAttribute("crossorigin");e.firstChild;)e.removeChild(e.firstChild);e.load()}catch(t){}},_same(e,t){return String(e||"")===String(t||"")},_readCurrentSrc(){var e,t,l;try{let s=((t=(e=this.player)==null?void 0:e.currentSrc)==null?void 0:t.call(e))||"";if(s)return s}catch(s){}return((l=this._getMediaElement())==null?void 0:l.currentSrc)||""},_getMediaElement(){var l;let e=(l=this.player)==null?void 0:l.tech_;if(e){try{let s=typeof e.el=="function"?e.el():null;if(s instanceof HTMLMediaElement&&s.isConnected)return s}catch(s){}if(e.el_ instanceof HTMLMediaElement&&e.el_.isConnected)return e.el_}let t=document.querySelector("#ytapiplayer video, #videowrap .video-js .vjs-tech");return t instanceof HTMLMediaElement&&t.isConnected?t:null},_hasIframeOnlyMedia(){return this._getMediaElement()?!1:!!document.querySelector("#ytapiplayer iframe")},disconnectChain(){if(this.sourceNode)try{this.sourceNode.disconnect()}catch(e){}if(this.compressorNode){try{this.compressorNode.disconnect()}catch(e){}this.compressorNode=null}if(this.gainNode){try{this.gainNode.disconnect()}catch(e){}this.gainNode=null}if(this.splitterNode){try{this.splitterNode.disconnect()}catch(e){}this.splitterNode=null}if(this.monoMixGain){try{this.monoMixGain.disconnect()}catch(e){}this.monoMixGain=null}if(this.mergerNode){try{this.mergerNode.disconnect()}catch(e){}this.mergerNode=null}},resetMediaBinding(){var t,l;this.disconnectChain();let e=this._getMediaElement();if(e&&this._syncFromRegistry(e)){((t=this.audioContext)==null?void 0:t.state)==="running"&&this.audioContext.suspend().catch(()=>{});return}this.sourceNode=null,this._sourceMediaElement=null,((l=this.audioContext)==null?void 0:l.state)==="running"&&this.audioContext.suspend().catch(()=>{})},_swapVideoTechElement(e){var a;let t=(a=this.player)==null?void 0:a.tech_;if(!(t!=null&&t.el_)||t.el_!==e)return null;let l=e.parentNode;if(!l)return null;let s=e.tagName.toLowerCase()==="audio"?"audio":"video",c=document.createElement(s);c.className=e.className,e.id&&(c.id=e.id),c.setAttribute("playsinline",""),c.setAttribute("webkit-playsinline",""),c.classList.contains("vjs-tech")||c.classList.add("vjs-tech");let v=e.crossOrigin||e.getAttribute("crossorigin");return v&&(c.crossOrigin=v,c.setAttribute("crossorigin",v)),l.replaceChild(c,e),t.el_=c,delete e.__btfwSourceNode,c},_syncFromRegistry(e){let t=Ge().get(e)||e.__btfwSourceNode||null;return t?(Ge().set(e,t),this.sourceNode=t,this._sourceMediaElement=e,t.context instanceof AudioContext&&t.context.state!=="closed"&&(this.audioContext=t.context),t):null},_getOrCreateSourceNode(e){let t=Ge(),l=t.get(e)||e.__btfwSourceNode||null;if(l)return t.set(e,l),this.sourceNode=l,this._sourceMediaElement=e,l.context instanceof AudioContext&&l.context.state!=="closed"&&(this.audioContext=l.context),l;if(this.sourceNode&&this._sourceMediaElement===e)return t.set(e,this.sourceNode),e.__btfwSourceNode=this.sourceNode,this.sourceNode;(!this.audioContext||this.audioContext.state==="closed")&&(this.audioContext=new AudioContext);let s;try{s=this.audioContext.createMediaElementSource(e)}catch(c){if(!(c instanceof DOMException)||c.name!=="InvalidStateError")throw c;let v=this._syncFromRegistry(e);if(v)return v;let a=this._swapVideoTechElement(e);if(!a)throw c;let g=this._readCurrentSrc();if(g&&this.player){this._markInternalSrcSet(),this.player.src({src:g,type:"video/mp4"});try{this.player.load()}catch(_){}}return this._getOrCreateSourceNode(a)}return t.set(e,s),e.__btfwSourceNode=s,this.sourceNode=s,this._sourceMediaElement=e,s},_connectPassthrough(){if(!this.sourceNode||!this.audioContext)return!1;try{this.sourceNode.disconnect()}catch(e){}try{return this.sourceNode.connect(this.audioContext.destination),!0}catch(e){return!1}},_clearCrossOriginAttribute(){var t,l;let e=this._getMediaElement();if(e)try{e.crossOrigin=null,e.removeAttribute("crossorigin")}catch(s){}try{(l=(t=this.player)==null?void 0:t.crossOrigin)==null||l.call(t,null)}catch(s){}},cleanup(){this.disconnectChain();let e=this._getMediaElement();e&&(e.disableRemotePlayback=!1),this._connectPassthrough()||(this.sourceNode=null,this._sourceMediaElement=null,this.audioContext&&this.audioContext.state==="running"&&this.audioContext.suspend().catch(()=>{})),this.stopWatchdog()},async _disableAllProcessing(){this.cleanup();let e=this._readCurrentSrc();return this.sourceNode&&e&&!this._isTrusted(e)&&(await this.ensureProxy(),this._connectPassthrough()),!0},_restorePlayerSrc(e,{currentTime:t=0,wasPlaying:l=!1,clearCrossOrigin:s=!1}={}){if(!this.player||!e)return Promise.resolve(!1);let c=this.player;try{this.player.pause()}catch(v){}s&&this._clearCrossOriginAttribute(),this._markInternalSrcSet(),this.player.src({src:e,type:"video/mp4"});try{this.player.load()}catch(v){}return new Promise(v=>{let a=!1,g=()=>{if(a)return;a=!0;try{c.off("canplay",_)}catch(M){}try{c.off("loadeddata",_)}catch(M){}try{c.currentTime(t)}catch(M){}let y=l?c.play():Promise.resolve();Promise.resolve(y).catch(()=>{}).finally(()=>v(!0))},_=()=>g();try{c.one("canplay",_)}catch(y){try{c.on("canplay",_)}catch(M){}}try{c.one("loadeddata",_)}catch(y){}typeof c.ready=="function"&&c.ready(()=>{try{typeof c.readyState=="function"&&c.readyState()>=2&&g()}catch(y){}}),setTimeout(g,5e3)})},startWatchdog(){if(!this.player)return;let e=this.player;this.stopWatchdog();let t=this._getMediaElement();if(t&&typeof MutationObserver!="undefined"){this._mutationObserver=new MutationObserver(()=>{this._checkAndReapply("mutation")}),this._mutationObserver.observe(t,{attributes:!0,attributeFilter:["src","crossorigin"]});let l=new MutationObserver(()=>{this._checkAndReapply("sources")});l.observe(t,{childList:!0,subtree:!0}),this._sourceObserver=l}if(!this._watchdogPlayerHandlers){this._watchdogPlayerHandlers={sourceset:()=>this._checkAndReapply("sourceset"),loadstart:()=>this._checkAndReapply("loadstart"),loadedmetadata:()=>this._checkAndReapply("loadedmetadata"),stalled:()=>this._checkAndReapply("stalled"),error:()=>this._checkAndReapply("error")};try{Object.entries(this._watchdogPlayerHandlers).forEach(([l,s])=>{e.on(l,s)})}catch(l){}}(typeof document=="undefined"||!document.hidden)&&this._startWatchdogInterval(),!this._visibilityHandler&&typeof document!="undefined"&&(this._visibilityHandler=()=>this._onVisibilityChange(),document.addEventListener("visibilitychange",this._visibilityHandler)),this._lastKnownSrc=this._readCurrentSrc()},_startWatchdogInterval(){this._watchdogInterval||(this._watchdogInterval=setInterval(()=>this._checkAndReapply("interval"),800))},_stopWatchdogInterval(){this._watchdogInterval&&(clearInterval(this._watchdogInterval),this._watchdogInterval=null)},_onVisibilityChange(){typeof document!="undefined"&&(document.hidden?this._stopWatchdogInterval():this.player&&(this._startWatchdogInterval(),this._checkAndReapply("visibility-restore")))},stopWatchdog(){var t;this._stopWatchdogInterval();let e=this.player;if(this._mutationObserver){try{this._mutationObserver.disconnect()}catch(l){}try{(t=this._sourceObserver)==null||t.disconnect()}catch(l){}this._sourceObserver=null,this._mutationObserver=null}if(e&&this._watchdogPlayerHandlers){try{Object.entries(this._watchdogPlayerHandlers).forEach(([l,s])=>{e.off(l,s)})}catch(l){}this._watchdogPlayerHandlers=null}this._visibilityHandler&&typeof document!="undefined"&&(document.removeEventListener("visibilitychange",this._visibilityHandler),this._visibilityHandler=null)},_checkAndReapply(e){if(!this.player)return;let t=this._readCurrentSrc();if(t&&(this._lastKnownSrc=t,!this._isInsideInternalWindow())){if(this._isTrusted(t)){this.isProxied=!0,this.proxiedSrc=t,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(t)),this._shouldForceProxy()&&this._ensureAnonymousCrossOrigin();return}if(this._shouldForceProxy()){if(Le()-this._lastAutoReapplyAt<800)return;this._lastAutoReapplyAt=Le(),this._forceProxyPreservingState(t)}}},async _forceProxyPreservingState(e){if(!this.player)return!1;let t=this.player,l=t.currentTime(),s=!t.paused();if(this._isTrusted(e))return this.isProxied=!0,this.proxiedSrc=e,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(e)),this._ensureAnonymousCrossOrigin(),!0;this.originalSrc=this._unwrapProxiedUrl(e)||e,this.proxiedSrc=this.CORS_PROXY+encodeURIComponent(this.originalSrc);try{this.player.pause()}catch(c){}this._markInternalSrcSet(),this._clearMediaElementForCorsSwap();try{this.player.crossOrigin("anonymous")}catch(c){}this._markInternalSrcSet(),this.player.src({src:this.proxiedSrc,type:"video/mp4"});try{this.player.load()}catch(c){}return new Promise(c=>{let v=!1,a=()=>{if(!v){v=!0;try{t.off("canplay",g)}catch(_){}try{t.off("loadeddata",g)}catch(_){}try{t.currentTime(l)}catch(_){}this.isProxied=!0,s&&t.play().catch(()=>{}),c(!0)}},g=()=>a();try{t.one("canplay",g)}catch(_){try{t.on("canplay",g)}catch(y){}}try{t.one("loadeddata",g)}catch(_){}typeof t.ready=="function"&&t.ready(()=>{try{typeof t.readyState=="function"&&t.readyState()>=2&&a()}catch(_){}}),setTimeout(a,5e3)})},async ensureProxy(){if(!this.player)return!1;let e=this.player,t=this._readCurrentSrc();if(!t)return!1;if(this._isTrusted(t)){if(this.isProxied=!0,this.proxiedSrc=t,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(t)),this._hasAnonymousCrossOrigin())return!0;let l=e.currentTime(),s=!e.paused();try{e.pause()}catch(c){}this._ensureAnonymousCrossOrigin(),this._markInternalSrcSet(),e.src({src:t,type:"video/mp4"});try{e.load()}catch(c){}return new Promise(c=>{e.ready(()=>{try{e.currentTime(l)}catch(v){}s&&e.play().catch(()=>{}),c(!0)})})}return await this._forceProxyPreservingState(t),!0},async rebuildAudioChain(){if(this._rebuildInFlight)return this._rebuildInFlight;this._rebuildInFlight=this._rebuildAudioChainImpl();try{return await this._rebuildInFlight}finally{this._rebuildInFlight=null}},async _rebuildAudioChainImpl(){var t,l;if(!this.player)return console.error("[BTFW_AUDIO] Player not ready"),!1;if(this._shouldForceProxy()){let s=this._readCurrentSrc();if(this._isTrusted(s))this._ensureAnonymousCrossOrigin();else if(!await this.ensureProxy()||!this._isTrusted(this._readCurrentSrc()))return console.error("[BTFW_AUDIO] Proxy required but currentSrc is not CORS-safe"),!1}if(!this.boostEnabled&&!this.normalizationEnabled&&!this.monoEnabled)return!0;this.disconnectChain();let e=this._getMediaElement();if(!e)return console.error("[BTFW_AUDIO] No HTMLMediaElement for Web Audio"),!1;try{((t=this.audioContext)==null?void 0:t.state)==="suspended"&&await this.audioContext.resume().catch(()=>{}),e.disableRemotePlayback=!0;let s=this._getOrCreateSourceNode(e),c=this.audioContext;if(!c)return!1;let v=s;if(this.normalizationEnabled){this.compressorNode=c.createDynamicsCompressor();let a=(l=this.NORM_PRESETS[this.currentNormPreset])!=null?l:this.NORM_PRESETS.youtube;this.compressorNode.threshold.setValueAtTime(a.threshold,c.currentTime),this.compressorNode.knee.setValueAtTime(a.knee,c.currentTime),this.compressorNode.ratio.setValueAtTime(a.ratio,c.currentTime),this.compressorNode.attack.setValueAtTime(a.attack,c.currentTime),this.compressorNode.release.setValueAtTime(a.release,c.currentTime),v.connect(this.compressorNode),v=this.compressorNode}return this.monoEnabled&&(this.splitterNode=c.createChannelSplitter(2),this.monoMixGain=c.createGain(),this.monoMixGain.gain.value=.5,this.mergerNode=c.createChannelMerger(2),v.connect(this.splitterNode),this.splitterNode.connect(this.monoMixGain,0),this.splitterNode.connect(this.monoMixGain,1),this.monoMixGain.connect(this.mergerNode,0,0),this.monoMixGain.connect(this.mergerNode,0,1),v=this.mergerNode),this.boostEnabled&&(this.gainNode=c.createGain(),this.gainNode.gain.value=this.BOOST_MULTIPLIER,v.connect(this.gainNode),v=this.gainNode),v.connect(c.destination),this.startWatchdog(),console.log("[BTFW_AUDIO] Chain rebuilt:",{normalization:this.normalizationEnabled,boost:this.boostEnabled,mono:this.monoEnabled,proxied:this.isProxied}),!0}catch(s){return console.error("[BTFW_AUDIO] Error building audio chain:",s),this.disconnectChain(),!1}},async enableBoost(){return this.boostEnabled=!0,await this.rebuildAudioChain()},async disableBoost(){if(this.boostEnabled=!1,this.normalizationEnabled||this.monoEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()},async enableNormalization(){return this.normalizationEnabled=!0,await this.rebuildAudioChain()},async setNormPreset(e){return this.NORM_PRESETS[e]?(this.currentNormPreset=e,this.normalizationEnabled?await this.rebuildAudioChain():!0):!1},async setBoostMultiplier(e){return this.BOOST_MULTIPLIER=e,this.boostEnabled?await this.rebuildAudioChain():!0},async disableNormalization(){if(this.normalizationEnabled=!1,this.boostEnabled||this.monoEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()},async enableMono(){return this.monoEnabled=!0,await this.rebuildAudioChain()},async disableMono(){if(this.monoEnabled=!1,this.boostEnabled||this.normalizationEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()}};(function(){"use strict";let e=typeof HTMLElement!="undefined"&&Object.hasOwn(HTMLElement.prototype,"popover"),t=typeof CSS!="undefined"&&typeof CSS.supports=="function"&&CSS.supports("position-anchor: --btfw-anchor-probe"),l="--btfw-boost-anchor",s="--btfw-norm-anchor";function c(a,g,_){if(t&&_){g.style.setProperty("anchor-name",_),a.style.setProperty("position-anchor",_),a.style.setProperty("top","anchor(bottom)"),a.style.setProperty("left","anchor(left)");return}let y=g.getBoundingClientRect();a.style.left=y.left+"px",a.style.top=y.bottom+"px"}function v(a){window.BTFW&&typeof BTFW.define=="function"?a():setTimeout(()=>v(a),0)}v(function(){BTFW.define("feature:audio",[],async()=>{let a=(o,p=document)=>p.querySelector(o),g=dt,_=null,y=null,M=null,I=!1,f=!1,w=!1,m=null,S=null,k=null,C=null,T=[{multiplier:1.5,label:"150%"},{multiplier:2.5,label:"250%"},{multiplier:3.5,label:"350%"}];function A(o){_&&(o?(_.classList.add("active"),_.style.background="rgba(46, 213, 115, 0.3)",_.style.borderColor="#2ed573",_.style.color="#2ed573",_.style.boxShadow="0 0 12px rgba(46, 213, 115, 0.6)"):(_.classList.remove("active"),_.style.background="",_.style.borderColor="",_.style.color="",_.style.boxShadow=""))}function O(o,p="info"){let d=a("#btfw-audioboost-toast");d||(d=document.createElement("div"),d.id="btfw-audioboost-toast",d.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${p==="success"?"rgba(46, 213, 115, 0.9)":"rgba(235, 77, 75, 0.9)"};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-family: system-ui, -apple-system, sans-serif;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
          `,document.body.appendChild(d)),d.textContent=o,d.style.background=p==="success"?"rgba(46, 213, 115, 0.9)":"rgba(235, 77, 75, 0.9)",d.style.opacity="1",setTimeout(()=>{d.style.opacity="0"},2e3)}async function U(){if(await g.enableBoost()){I=!0;let p=Math.round(g.BOOST_MULTIPLIER*100);O(`Boosted by ${p}%`,"success"),A(!0)}else{let p=g._hasIframeOnlyMedia()?"Audio boost requires direct video playback":"Failed to activate boost";O(p,"error")}}async function D(){await g.disableBoost(),I=!1,A(!1)}function R(o){y&&(o?(y.classList.add("active"),y.style.background="rgba(52, 152, 219, 0.3)",y.style.borderColor="#3498db",y.style.color="#3498db",y.style.boxShadow="0 0 12px rgba(52, 152, 219, 0.6)"):(y.classList.remove("active"),y.style.background="",y.style.borderColor="",y.style.color="",y.style.boxShadow=""))}function j(o,p="info"){let d=a("#btfw-audionorm-toast");d||(d=document.createElement("div"),d.id="btfw-audionorm-toast",d.style.cssText=`
            position: fixed;
            top: 70px;
            right: 20px;
            background: ${p==="success"?"rgba(52, 152, 219, 0.9)":"rgba(235, 77, 75, 0.9)"};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-family: system-ui, -apple-system, sans-serif;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
          `,document.body.appendChild(d)),d.textContent=o,d.style.background=p==="success"?"rgba(52, 152, 219, 0.9)":"rgba(235, 77, 75, 0.9)",d.style.opacity="1",setTimeout(()=>{d.style.opacity="0"},2e3)}async function K(){if(await g.enableNormalization())f=!0,j("Normalization enabled","success"),R(!0);else{let p=g._hasIframeOnlyMedia()?"Audio normalization requires direct video playback":"Failed to activate";j(p,"error")}}async function $(){await g.disableNormalization(),f=!1,R(!1)}function W(o){M&&(o?(M.classList.add("active"),M.style.background="rgba(155, 89, 182, 0.3)",M.style.borderColor="#9b59b6",M.style.color="#9b59b6",M.style.boxShadow="0 0 12px rgba(155, 89, 182, 0.6)"):(M.classList.remove("active"),M.style.background="",M.style.borderColor="",M.style.color="",M.style.boxShadow=""))}function q(o,p="info"){let d=a("#btfw-mono-toast");d||(d=document.createElement("div"),d.id="btfw-mono-toast",d.style.cssText=`
            position: fixed;
            top: 120px;
            right: 20px;
            background: ${p==="success"?"rgba(155, 89, 182, 0.9)":"rgba(235, 77, 75, 0.9)"};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-family: system-ui, -apple-system, sans-serif;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
          `,document.body.appendChild(d)),d.textContent=o,d.style.background=p==="success"?"rgba(155, 89, 182, 0.9)":"rgba(235, 77, 75, 0.9)",d.style.opacity="1",setTimeout(()=>{d.style.opacity="0"},2e3)}async function G(){if(await g.enableMono())w=!0,q("Stereo audio enabled","success"),W(!0);else{let p=g._hasIframeOnlyMedia()?"Mono audio requires direct video playback":"Failed to activate";q(p,"error")}}async function V(){await g.disableMono(),w=!1,W(!1)}function ie(){let o=document.createElement("button");o.id="btfw-vo-audioboost",o.className="btn btn-sm btn-default btfw-vo-adopted";let p=Math.round(g.BOOST_MULTIPLIER*100);o.title=`Toggle Audio Boost (${p}%)`,o.setAttribute("data-btfw-overlay","1");let d=document.createElement("i");return d.className="fa fa-bullhorn",o.appendChild(d),o.addEventListener("click",()=>{g.boostEnabled?D():U()}),o.addEventListener("mouseenter",()=>{k&&(clearTimeout(k),k=null),te()}),o.addEventListener("mouseleave",()=>{k=setTimeout(()=>ne(),150)}),o}function Y(){let o=document.createElement("button");o.id="btfw-vo-audionorm",o.className="btn btn-sm btn-default btfw-vo-adopted";let p=g.NORM_PRESETS[g.currentNormPreset].label;o.title=`Toggle Audio Normalization (${p})`,o.setAttribute("data-btfw-overlay","1");let d=document.createElement("i");return d.className="fa fa-sliders",o.appendChild(d),o.addEventListener("click",()=>{g.normalizationEnabled?$():K()}),o.addEventListener("mouseenter",()=>{C&&(clearTimeout(C),C=null),E()}),o.addEventListener("mouseleave",()=>{C=setTimeout(()=>N(),150)}),o}function Z(){let o=document.createElement("button");o.id="btfw-vo-mono",o.className="btn btn-sm btn-default btfw-vo-adopted",o.title="Toggle Mono Audio (mix both channels to stereo)",o.setAttribute("data-btfw-overlay","1");let p=document.createElement("i");return p.className="fa fa-headphones",o.appendChild(p),o.addEventListener("click",()=>{g.monoEnabled?V():G()}),o}function X(){if(m)return m;let o=document.createElement("div");return o.id="btfw-boost-context-menu",e&&(o.popover="auto"),o.style.cssText=`
          position: fixed;
          background: rgba(20, 31, 54, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(109, 77, 246, 0.3);
          border-radius: 8px;
          padding: 6px;
          margin: 0;
          z-index: 10000;
          min-width: 100px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          ${e?"":"display: none;"}
        `,T.forEach(p=>{let d=document.createElement("button");d.className="btfw-context-item",d.textContent=p.label,d.style.cssText=`
            display: block;
            width: 100%;
            padding: 6px 12px;
            background: transparent;
            border: none;
            color: #e0e0e0;
            text-align: left;
            cursor: pointer;
            border-radius: 4px;
            font-size: 13px;
            transition: all 0.2s ease;
          `,g.BOOST_MULTIPLIER===p.multiplier&&(d.style.background="rgba(46, 213, 115, 0.2)",d.style.color="#2ed573"),d.addEventListener("mouseenter",()=>{g.BOOST_MULTIPLIER!==p.multiplier&&(d.style.background="rgba(109, 77, 246, 0.2)")}),d.addEventListener("mouseleave",()=>{g.BOOST_MULTIPLIER!==p.multiplier&&(d.style.background="transparent")}),d.addEventListener("click",async()=>{if(await g.setBoostMultiplier(p.multiplier),ae(),_){let i=Math.round(p.multiplier*100);_.title=`Toggle Audio Boost (${i}%)`}g.boostEnabled&&O(`Boost set to ${p.label}`,"success")}),o.appendChild(d)}),o.addEventListener("mouseenter",()=>{k&&(clearTimeout(k),k=null)}),o.addEventListener("mouseleave",()=>{k=setTimeout(()=>ne(),100)}),document.body.appendChild(o),m=o,o}function te(){if(!_)return;let o=X();c(o,_,l),e?o.matches(":popover-open")||o.showPopover():o.style.display="block"}function ne(){m&&(e?m.matches(":popover-open")&&m.hidePopover():m.style.display="none")}function ae(){if(!m)return;m.querySelectorAll(".btfw-context-item").forEach((p,d)=>{let i=T[d];g.BOOST_MULTIPLIER===i.multiplier?(p.style.background="rgba(46, 213, 115, 0.2)",p.style.color="#2ed573"):(p.style.background="transparent",p.style.color="#e0e0e0")})}function se(){if(S)return S;let o=document.createElement("div");return o.id="btfw-norm-context-menu",e&&(o.popover="auto"),o.style.cssText=`
          position: fixed;
          background: rgba(20, 31, 54, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(52, 152, 219, 0.3);
          border-radius: 8px;
          padding: 6px;
          margin: 0;
          z-index: 10000;
          min-width: 110px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          ${e?"":"display: none;"}
        `,Object.keys(g.NORM_PRESETS).forEach(p=>{let d=g.NORM_PRESETS[p],i=document.createElement("button");i.className="btfw-context-item",i.textContent=d.label,i.style.cssText=`
            display: block;
            width: 100%;
            padding: 6px 12px;
            background: transparent;
            border: none;
            color: #e0e0e0;
            text-align: left;
            cursor: pointer;
            border-radius: 4px;
            font-size: 13px;
            transition: all 0.2s ease;
          `,g.currentNormPreset===p&&(i.style.background="rgba(52, 152, 219, 0.2)",i.style.color="#3498db"),i.addEventListener("mouseenter",()=>{g.currentNormPreset!==p&&(i.style.background="rgba(109, 77, 246, 0.2)")}),i.addEventListener("mouseleave",()=>{g.currentNormPreset!==p&&(i.style.background="transparent")}),i.addEventListener("click",async()=>{await g.setNormPreset(p),F(),y&&(y.title=`Toggle Audio Normalization (${d.label})`),g.normalizationEnabled&&j(`Preset: ${d.label}`,"success")}),o.appendChild(i)}),o.addEventListener("mouseenter",()=>{C&&(clearTimeout(C),C=null)}),o.addEventListener("mouseleave",()=>{C=setTimeout(()=>N(),100)}),document.body.appendChild(o),S=o,o}function E(){if(!y)return;let o=se();c(o,y,s),e?o.matches(":popover-open")||o.showPopover():o.style.display="block"}function N(){S&&(e?S.matches(":popover-open")&&S.hidePopover():S.style.display="none")}function F(){if(!S)return;let o=S.querySelectorAll(".btfw-context-item");Object.keys(g.NORM_PRESETS).forEach((p,d)=>{let i=o[d];g.currentNormPreset===p?(i.style.background="rgba(52, 152, 219, 0.2)",i.style.color="#3498db"):(i.style.background="transparent",i.style.color="#e0e0e0")})}function h(){let o=a("#btfw-vo-left");if(!o)return!1;let p=a("#btfw-vo-audioboost");p&&p.remove();let d=a("#btfw-vo-audionorm");d&&d.remove();let i=a("#btfw-vo-mono");return i&&i.remove(),_=ie(),y=Y(),M=Z(),o.appendChild(_),o.appendChild(y),o.appendChild(M),!0}function L(o,p=20){let d=p*500;ge(()=>a("#btfw-vo-left")?!0:null,{timeoutMs:d}).then(()=>{h(),o()}).catch(()=>{h()&&o()})}function P(){Promise.all([ge(()=>typeof videojs!="undefined"?videojs:null),he("#ytapiplayer")]).then(([o])=>{g.player=o("ytapiplayer"),g.originalSrc=g._readCurrentSrc(),g.startWatchdog()}).catch(()=>{})}function H(){setTimeout(()=>{g.resetMediaBinding(),g.boostEnabled=!1,g.normalizationEnabled=!1,g.monoEnabled=!1,g.isProxied=!1,A(!1),R(!1),W(!1),P(),I&&setTimeout(()=>{U()},1200),f&&setTimeout(()=>{K()},1200),w&&setTimeout(()=>{G()},1200)},600)}function n(){typeof socket=="undefined"||!socket.on||(socket.on("disconnect",()=>{}),socket.on("connect",()=>{setTimeout(()=>g._checkAndReapply("socket-connect"),500)}),socket.on("reconnect",()=>{setTimeout(()=>g._checkAndReapply("socket-reconnect"),500)}),socket.on("changeMedia",H))}function r(){L(()=>{P()}),n()}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",r):r(),{name:"feature:audio",activate:U,deactivate:D,isActive:()=>g.boostEnabled,activateNormalization:K,deactivateNormalization:$,isNormalizationActive:()=>g.normalizationEnabled,activateMono:G,deactivateMono:V,isMonoActive:()=>g.monoEnabled}}),BTFW.define("feature:audioboost",["feature:audio"],async a=>a.init("feature:audio")),BTFW.define("feature:audio-boost",["feature:audio"],async a=>a.init("feature:audio")),BTFW.define("feature:audionorm",["feature:audio"],async a=>a.init("feature:audio")),BTFW.define("feature:monoaudio",["feature:audio"],async a=>a.init("feature:audio"))})})();var yn=Object.freeze({messagebuffer:"#messagebuffer",chatline:"#chatline",chatwrap:"#chatwrap",userlist:"#userlist",userlistItem:"#userlist li, #userlist .userlist_item, #userlist .user",videowrap:"#videowrap",pollwrap:"#pollwrap",motd:"#motd",motdwrap:"#motdwrap",chatMsg:".chat-msg, .message, [class*=message]",username:".username"}),Ye=Object.freeze({ready:"btfw:ready",layoutReady:"btfw:layoutReady",chatBarsReady:"btfw:chat:barsReady",themeSettingsApply:"btfw:themeSettings:apply",openThemeSettings:"btfw:openThemeSettings",layoutOrientation:"btfw:layout:orientation",layoutStackVisibility:"btfw:layout:stackVisibility",channelThemeTint:"btfw:channelThemeTint",chatAutoScrollChanged:"btfw:chat:autoScrollChanged",chatEmoteSizeChanged:"btfw:chat:emoteSizeChanged",chatMediaScaleChanged:"btfw:chat:mediaScaleChanged",chatImageHoverMagnifyChanged:"btfw:chat:imageHoverMagnifyChanged",chatGifAutoplayChanged:"btfw:chat:gifAutoplayChanged",chatJoinNoticesChanged:"btfw:chat:joinNoticesChanged",movieInfoChanged:"btfw:movieInfo:changed",layoutChatSideChanged:"btfw:layout:chatSideChanged",themeSettingsOpen:"btfw:themeSettings:open"}),ut=Object.freeze({chatTextPx:"btfw:chat:textSize",avatarsMode:"btfw:chat:avatars",emoteSize:"btfw:chat:emoteSize",mediaScale:"btfw:chat:mediaScale",gifAutoplay:"btfw:chat:gifAutoplay",chatAutoScroll:"btfw:chat:autoScroll",imageHoverMagnify:"btfw:chat:imageHoverMagnify",chatJoinNotices:"btfw:chat:joinNotices",layoutSide:"btfw:layout:chatSide",chatIgnore:"btfw:chat:ignore",chatUnameColors:"btfw:chat:unameColors",movieInfoEnabled:"btfw:movieInfo:enabled"});var Gt="1";function ft(e=localStorage){try{return e.getItem(ut.movieInfoEnabled)===Gt}catch(t){return!1}}function mt(e,t=document){let l=s=>{let c=s.detail;e((c==null?void 0:c.enabled)===!0)};return t.addEventListener(Ye.movieInfoChanged,l),()=>t.removeEventListener(Ye.movieInfoChanged,l)}var pt=/\bS(\d{1,2})\s*[.\-_ ]?\s*E(\d{1,3})\b/i,bt=/\b(\d{1,2})x(\d{1,3})\b/;function ht(e){let t=String(e!=null?e:""),l=t.match(pt);if(l)return{season:Number(l[1]),episode:Number(l[2])};let s=t.match(bt);return s?{season:Number(s[1]),episode:Number(s[2])}:null}function yt(e){return String(e!=null?e:"").replace(pt," ").replace(bt," ").replace(/[\s\-_.:,(]+$/g,"").replace(/\s{2,}/g," ").trim()}BTFW.define("feature:movie-info",["util:tmdb-proxy","util:tmdb-id"],async({init:e})=>{let t=await e("util:tmdb-proxy"),l=await e("util:tmdb-id"),s="movie-info",c={CONTAINER_ID:"btfw-movie-header",TITLE_SELECTOR:"#currenttitle",TOPBAR_SELECTOR:".btfw-chat-topbar",ENABLE_BACKDROP:!0,ENABLE_RATING:!0,SHOW_SUMMARY:!0},v="btfw-movie-info-style",a={isInitialized:!1,header:null,currentTitle:"",hideTimer:null,initTimer:null,socketRetryTimer:null,cleanup:[]},g=0,_=!1;function y(i){typeof i=="function"&&a.cleanup.push(i)}function M(){for(;a.cleanup.length;){let i=a.cleanup.pop();try{i()}catch(b){}}a.header&&(a.header.remove(),a.header=null)}function I(){a.hideTimer&&(clearTimeout(a.hideTimer),a.hideTimer=null),a.initTimer&&(clearTimeout(a.initTimer),a.initTimer=null),a.socketRetryTimer&&(clearTimeout(a.socketRetryTimer),a.socketRetryTimer=null),g=0,a.currentTitle="",a.isInitialized=!1,M()}let f=()=>ft();function w(){_||(_=!0,mt(()=>k()),document.addEventListener("btfw:ready",()=>k()))}function m(i=0){a.initTimer&&(clearTimeout(a.initTimer),a.initTimer=null),a.initTimer=window.setTimeout(()=>{a.initTimer=null,f()&&S()},Math.max(0,i))}function S(){if(a.isInitialized)return;let i=document.querySelector(c.TOPBAR_SELECTOR);if(!i){m(500);return}try{C(i),p(),A(),a.isInitialized=!0,setTimeout(()=>{q(),G()},120)}catch(b){m(800)}}function k(){f()?a.isInitialized?(q(),setTimeout(G,80)):m(0):I()}function C(i){if(!i&&(i=document.querySelector(c.TOPBAR_SELECTOR),!i))throw new Error("Chat topbar not found");let b=document.getElementById(c.CONTAINER_ID);b&&b.remove();let u=document.createElement("div");u.id=c.CONTAINER_ID,u.className="btfw-movie-header hide",u.dataset.module=s,i.insertAdjacentElement("afterend",u),a.header=u}function T(){try{return window.socket||window.SOCKET||null}catch(i){return null}}function A(){O(),j(),R();let i=o(q,250);window.addEventListener("resize",i),y(()=>window.removeEventListener("resize",i))}function O(){U(),D()}function U(){let i=document.querySelector(c.TITLE_SELECTOR);if(i){let b=()=>$(),u=()=>W();i.addEventListener("mouseenter",b),i.addEventListener("mouseleave",u),y(()=>{i.removeEventListener("mouseenter",b),i.removeEventListener("mouseleave",u)})}else if(typeof MutationObserver=="function"){let b=new MutationObserver(()=>{document.querySelector(c.TITLE_SELECTOR)&&(b.disconnect(),U())});b.observe(document.body||document.documentElement,{childList:!0,subtree:!0}),y(()=>{try{b.disconnect()}catch(u){}})}}function D(){let i=a.header;if(!i)return;let b=()=>K(),u=()=>W();i.addEventListener("mouseenter",b),i.addEventListener("mouseleave",u),y(()=>{i.removeEventListener("mouseenter",b),i.removeEventListener("mouseleave",u)})}function R(){let i=()=>{!a.isInitialized||!a.currentTitle||V(a.currentTitle)};document.addEventListener(l.CHANGE_EVENT,i),y(()=>document.removeEventListener(l.CHANGE_EVENT,i))}function j(){let i=T();if(i&&typeof i.on=="function"){i.on("changeMedia",G),y(()=>{var b,u;try{(b=i.off)==null||b.call(i,"changeMedia",G)}catch(x){try{(u=i.removeListener)==null||u.call(i,"changeMedia",G)}catch(B){}}});return}ge(()=>{if(!f())return null;let b=T();return b&&typeof b.on=="function"?b:null},{timeoutMs:1e4}).then(b=>{a.socketRetryTimer=null,b.on("changeMedia",G),y(()=>{var u,x;try{(u=b.off)==null||u.call(b,"changeMedia",G)}catch(B){try{(x=b.removeListener)==null||x.call(b,"changeMedia",G)}catch(z){}}})}).catch(()=>{a.socketRetryTimer=null}),y(()=>{a.socketRetryTimer&&(clearTimeout(a.socketRetryTimer),a.socketRetryTimer=null)})}function K(){a.hideTimer&&(clearTimeout(a.hideTimer),a.hideTimer=null)}function $(){K(),a.header&&(a.header.classList.remove("hide"),a.header.classList.add("show"))}function W(){K(),a.hideTimer=window.setTimeout(()=>{a.header&&(a.header.classList.remove("show"),a.header.classList.add("hide"),setTimeout(()=>{a.header&&a.header.classList.contains("hide")&&a.header.classList.remove("hide")},320))},300)}function q(){if(!a.header)return;let i=window.innerWidth<=768;a.header.classList.toggle("btfw-mobile",i)}async function G(){var x;if(!a.isInitialized)return;let i=document.querySelector(c.TITLE_SELECTOR),b=a.header;if(!i||!b)return;let u=((x=i.textContent)==null?void 0:x.trim())||"";if(!u){a.currentTitle="",L();return}u!==a.currentTitle&&(a.currentTitle=u,await V(u))}async function V(i){let b=++g;F();try{let u=await ne(i);if(b!==g)return;H(u)}catch(u){if(b!==g)return;t.isAvailable()||console.warn("[movie-info] TMDB proxy unavailable. Deploy movies-storage worker with TMDB_API_KEY."),h()}}function ie(i){let b=["Extended","Director's Cut","Directors Cut","Unrated","Theatrical Cut"],u=i;return b.forEach(x=>{let B=new RegExp(`\\b${x}\\b`,"gi");u=u.replace(B,"")}),u.replace(/\s{2,}/g," ").trim()}function Y(i,b){return{title:b,backdrop:i.backdrop_path?`https://image.tmdb.org/t/p/w1280${i.backdrop_path}`:null,poster:i.poster_path?`https://image.tmdb.org/t/p/w500${i.poster_path}`:null,summary:i.overview||"",rating:i.vote_average||0,releaseDate:i.release_date||i.first_air_date||"",voteCount:i.vote_count||0}}function Z(i){return{title:i,backdrop:null,poster:null,summary:"",rating:0,releaseDate:"",voteCount:0}}async function X(i){var Q;let b=i.match(/(.+)\s*\((\d{4})\)/),u=b?b[1].trim():i,x=b?b[2]:"";x||(b=i.match(/(.+?)\s+(\d{4})\s*$/),b&&(u=b[1].trim(),x=b[2]));let B=ie(u),z=await t.tmdbFetch("search/movie",{query:B,year:x});return((Q=z==null?void 0:z.results)==null?void 0:Q.length)>0?Y(z.results[0],i):null}async function te(i){let b=l.getRef();if(!b)return null;try{let u=null;if(b.kind==="imdb"){let x=await t.tmdbFetch(`find/${encodeURIComponent(b.id)}`,{external_source:"imdb_id",language:"en-US"});u=((x==null?void 0:x.movie_results)||[])[0]||((x==null?void 0:x.tv_results)||[])[0]||null}else u=await t.tmdbFetch(`${b.mediaType}/${encodeURIComponent(b.id)}`,{language:"en-US"});return!u||u.success===!1?null:Y(u,i)}catch(u){return console.warn("[movie-info] Pinned TMDB ref lookup failed:",u),null}}async function ne(i){if(!t.isAvailable())throw new Error(t.MISSING_PROXY_MSG);let b=l.getRef(),u=(b==null?void 0:b.episode)||ht(i);if(u)return await N(i,u,b)||Z(i);let x=await X(i);if(x)return x;let B=await te(i);return B||Z(i)}function ae(i,b,u){let x=`S${String(u.season).padStart(2,"0")}E${String(u.episode).padStart(2,"0")}`,B=i.still_path?`https://image.tmdb.org/t/p/w780${i.still_path}`:null;return{title:b,episodeLabel:i.name?`${x} \xB7 ${i.name}`:x,backdrop:B,poster:i.still_path?`https://image.tmdb.org/t/p/w500${i.still_path}`:null,summary:i.overview||"",rating:i.vote_average||0,releaseDate:i.air_date||"",voteCount:i.vote_count||0}}async function se(i){var b,u;if(i&&i.mediaType==="tv"){if(i.kind==="tmdb")return i.id;let x=await t.tmdbFetch(`find/${encodeURIComponent(i.id)}`,{external_source:"imdb_id",language:"en-US"});return(u=(b=((x==null?void 0:x.tv_results)||[])[0]||null)==null?void 0:b.id)!=null?u:null}return null}async function E(i){var x,B;let b=ie(yt(i));if(!b)return null;let u=await t.tmdbFetch("search/tv",{query:b,language:"en-US"});return(B=(x=((u==null?void 0:u.results)||[])[0])==null?void 0:x.id)!=null?B:null}async function N(i,b,u){try{let x=await se(u)||await E(i);if(!x)return null;let B=await t.tmdbFetch(`tv/${encodeURIComponent(x)}/season/${b.season}/episode/${b.episode}`,{language:"en-US"});return!B||B.success===!1||!B.id?null:ae(B,i,b)}catch(x){return console.warn("[movie-info] Episode lookup failed:",x),null}}function F(){if(!a.header)return;P();let i=document.createElement("div");i.className="btfw-movie-content";let b=document.createElement("div");b.className="btfw-movie-loading";let u=document.createElement("i");u.className="fa fa-spinner fa-spin";let x=document.createElement("p");x.textContent="Loading movie information...",b.append(u,x),i.appendChild(b),a.header.replaceChildren(i)}function h(){if(!a.header)return;P();let i=document.createElement("div");i.className="btfw-movie-content";let b=document.createElement("div");b.className="btfw-movie-error";let u=document.createElement("i");u.className="fa fa-exclamation-triangle";let x=document.createElement("p");x.textContent="Unable to fetch movie information";let B=document.createElement("small");B.textContent="Check TMDB API key in Theme Settings",b.append(u,x,B),i.appendChild(b),a.header.replaceChildren(i)}function L(){if(!a.header)return;P();let i=document.createElement("div");i.className="btfw-movie-content";let b=document.createElement("p");b.textContent="No movie information available",i.appendChild(b),a.header.replaceChildren(i)}function P(){a.header&&(a.header.style.backgroundImage="",a.header.style.backgroundColor="")}function H(i){if(!a.header)return;a.header.replaceChildren(),c.ENABLE_BACKDROP&&i.backdrop?(a.header.style.backgroundImage=`url(${i.backdrop})`,a.header.style.backgroundSize="cover",a.header.style.backgroundPosition="center"):P();let b=document.createElement("div");b.className="btfw-movie-overlay",a.header.appendChild(b);let u=document.createElement("div");if(u.className="btfw-movie-content",a.header.appendChild(u),i.poster){let z=document.createElement("img");z.src=i.poster,z.alt=`${i.title} Poster`,z.className="btfw-movie-poster",u.appendChild(z)}let x=document.createElement("div");x.className="btfw-movie-details",u.appendChild(x);let B=document.createElement("h2");if(B.textContent=i.title,B.className="btfw-movie-title",x.appendChild(B),i.episodeLabel){let z=document.createElement("div");z.className="btfw-movie-episode",z.textContent=i.episodeLabel,x.appendChild(z)}if(c.SHOW_SUMMARY&&i.summary){let z=document.createElement("p");z.textContent=i.summary,z.className="btfw-movie-summary",x.appendChild(z)}if(c.ENABLE_RATING&&i.rating>0){let z=n(i.rating,i.voteCount);u.appendChild(z)}}function n(i,b){let u=document.createElement("div");u.className="btfw-movie-rating";let x=Math.round(i*10),B=r(x),z="http://www.w3.org/2000/svg",Q=document.createElementNS(z,"svg");Q.setAttribute("width","60"),Q.setAttribute("height","60"),Q.setAttribute("viewBox","0 0 60 60");let ee=25,fe=2*Math.PI*ee,ke=fe-i/10*fe,le=document.createElementNS(z,"circle");le.setAttribute("cx","30"),le.setAttribute("cy","30"),le.setAttribute("r",ee.toString()),le.setAttribute("stroke","#2a2a2a"),le.setAttribute("stroke-width","4"),le.setAttribute("fill","#1a1a1a"),Q.appendChild(le);let J=document.createElementNS(z,"circle");J.setAttribute("cx","30"),J.setAttribute("cy","30"),J.setAttribute("r",ee.toString()),J.setAttribute("stroke",B),J.setAttribute("stroke-width","3"),J.setAttribute("fill","none"),J.setAttribute("stroke-dasharray",fe.toString()),J.setAttribute("stroke-dashoffset",ke.toString()),J.setAttribute("transform","rotate(-90 30 30)"),J.setAttribute("stroke-linecap","round"),Q.appendChild(J);let re=document.createElementNS(z,"text");if(re.setAttribute("x","50%"),re.setAttribute("y","50%"),re.setAttribute("text-anchor","middle"),re.setAttribute("dominant-baseline","central"),re.setAttribute("fill","#fff"),re.setAttribute("font-size","10"),re.setAttribute("font-weight","bold"),re.textContent=`${x}%`,Q.appendChild(re),u.appendChild(Q),b>0){let pe=document.createElement("div");pe.className="btfw-movie-votes",pe.textContent=`${b.toLocaleString()} votes`,u.appendChild(pe)}return u}function r(i){let b=Math.max(0,Math.min(i,100));return b>=70?"#4caf50":b>=50?"#ff9800":"#f44336"}function o(i,b){let u=null;return function(...B){u&&clearTimeout(u),u=setTimeout(()=>{u=null,i(...B)},b)}}function p(){if(document.getElementById(v))return;let i=`
      .btfw-movie-header {
        position: absolute;
        top: 44px;
        right: 0;
        height: auto;
        width: 100%;
        max-width: 90vw;
        background: rgba(20, 20, 20, 0.95);
        border-radius: 0 0 12px 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        z-index: 1000;
        overflow: hidden;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        opacity: 0;
        transform: translateY(-20px) scale(0.95);
        pointer-events: none;
      }
      .btfw-movie-header.show {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
        animation: slideInDown 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
      }
      .btfw-movie-header.hide {
        animation: slideOutUp 0.3s cubic-bezier(0.55, 0.055, 0.675, 0.19) forwards;
      }
      @keyframes slideInDown {
        0% {
          opacity: 0;
          transform: translateY(-30px) scale(0.9);
        }
        60% {
          opacity: 0.8;
          transform: translateY(5px) scale(1.02);
        }
        100% {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      @keyframes slideOutUp {
        0% {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        100% {
          opacity: 0;
          transform: translateY(-25px) scale(0.95);
        }
      }
      .btfw-movie-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.8) 100%);
        z-index: 1;
      }
      .btfw-movie-content {
        position: relative;
        z-index: 2;
        padding: 10px;
        display: flex;
        gap: 15px;
        min-height: 160px;
      }
      .btfw-movie-poster {
        width: 100px;
        height: auto;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        flex-shrink: 0;
      }
      .btfw-movie-details {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .btfw-movie-title {
        color: #fff;
        font-size: 1.2em;
        font-weight: 600;
        margin: 0;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
        line-height: 1.3;
      }
      .btfw-movie-summary {
        color: #e0e0e0;
        font-size: 0.85em;
        line-height: 1.5;
        margin: 0;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .btfw-movie-episode {
        color: #cfcfcf;
        font-size: 0.78em;
        letter-spacing: 0.02em;
        font-variant-numeric: tabular-nums;
        margin: -6px 0 0;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
      }
      .btfw-movie-rating {
        position: sticky;
        bottom: 16px;
        right: 16px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        justify-content: flex-end;
      }
      .btfw-movie-votes {
        color: #ccc;
        font-size: 0.7em;
        text-align: center;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
      }
      .btfw-movie-loading,
      .btfw-movie-error {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        color: #ccc;
        text-align: center;
        min-height: 120px;
      }
      .btfw-movie-loading i,
      .btfw-movie-error i {
        font-size: 2em;
        opacity: 0.7;
      }
      .btfw-movie-error i {
        color: #ff6b6b;
      }
      .btfw-movie-error small {
        font-size: 0.8em;
        color: #aaa;
      }
      @media (max-width: 768px) {
        .btfw-movie-header {
          width: 100%;
          right: 0;
          left: 0;
          border-radius: 0;
        }
        .btfw-movie-content {
          padding: 16px;
          flex-direction: column;
          min-height: auto;
        }
        .btfw-movie-poster {
          width: 80px;
          align-self: center;
        }
        .btfw-movie-rating {
          position: static;
          align-self: center;
          margin-top: 12px;
        }
        .btfw-movie-summary {
          -webkit-line-clamp: 3;
        }
      }
      ${c.TITLE_SELECTOR}:hover {
        color: #4fc3f7 !important;
        transition: color 0.2s ease;
      }
    `,b=document.createElement("style");b.id=v,b.textContent=i,document.head.appendChild(b)}function d(){w(),k()}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",d,{once:!0}):d(),{name:"feature:movie-info",refresh:k,cleanup:I}});BTFW.define("feature:monkeyPaw",[],async()=>{let e="btfw-monkey-paw-styles",t="btfw-monkey-paw-overlay",l="/src/assets/monkey-paw/paw.svg",s={"f-pinky":{root:"rotate(-8deg) scaleY(0.3)",tip:"rotate(0deg) scaleY(0)"},"f-ring":{root:"rotate(-4deg) scaleY(0.28)",tip:"rotate(0deg) scaleY(0)"},"f-index":{root:"rotate(5deg) scaleY(0.3)",tip:"rotate(0deg) scaleY(0)"},"f-thumb":{root:"rotate(80deg) scaleY(1)",tip:"rotate(70deg) scaleY(1)"}},c={"f-pinky":0,"f-ring":90,"f-index":190,"f-thumb":300},v={"f-pinky":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-ring":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-index":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-thumb":{root:"rotate(-18deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"}},a=null,g=null,_=/<\s*(script|foreignobject|iframe|embed|object)\b|on\w+\s*=|(?:xlink:href|href)\s*=\s*["']?\s*(?:javascript|data):/i;function y(A){let O=String(A||"").trim();return/^<svg[\s>]/i.test(O)?!_.test(O):!1}function M(A){return new Promise(O=>setTimeout(O,A))}function I(){try{let A=typeof window!="undefined"?window.BTFW:null;return A&&(A.BASE||A.DEV_CDN)||""}catch(A){return""}}function f(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(A){return!1}}function w(){if(typeof document=="undefined"||document.getElementById(e))return;let A=document.createElement("style");A.id=e,A.textContent=`
      #${t} {
        position: fixed;
        inset: 0;
        z-index: 6200;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(10, 8, 6, 0.92);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.35s ease;
        font-family: Georgia, "Times New Roman", serif;
        overflow: hidden;
      }

      #${t}.is-active {
        opacity: 1;
        pointer-events: auto;
      }

      #${t}::before {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at 50% 60%, rgba(60, 28, 8, 0.45) 0%, transparent 70%);
        pointer-events: none;
        transition: background 1.4s ease;
      }

      #${t}.is-cursed::before {
        background: radial-gradient(ellipse at 50% 60%, rgba(120, 15, 15, 0.55) 0%, transparent 70%);
      }

      #${t} .btfw-monkey-paw-scene {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        padding: 24px 20px;
        max-width: min(92vw, 420px);
      }

      #${t} .btfw-monkey-paw-title {
        color: #7a4c22;
        font-size: 0.95rem;
        font-weight: normal;
        letter-spacing: 0.3em;
        text-transform: uppercase;
        margin: 0;
        opacity: 0;
        animation: btfwMonkeyPawFadeIn 1.2s 0.15s forwards;
      }

      @keyframes btfwMonkeyPawFadeIn {
        to { opacity: 1; }
      }

      #${t} .btfw-monkey-paw-stage {
        position: relative;
        width: min(72vw, 300px);
        height: min(78vw, 380px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #${t} #paw {
        width: 100%;
        height: 100%;
        overflow: visible;
        filter: drop-shadow(0 16px 48px rgba(0, 0, 0, 0.9)) drop-shadow(0 4px 12px rgba(80, 30, 0, 0.6));
      }

      #${t} .f-root {
        transition: transform 0.65s cubic-bezier(0.4, 0, 0.15, 1);
      }

      #${t} .f-tip {
        transition: transform 0.55s 0.12s cubic-bezier(0.4, 0, 0.15, 1);
      }

      @keyframes btfwMonkeyPawShake {
        0%, 100% { transform: rotate(0deg) translateY(0); }
        15% { transform: rotate(-4deg) translateY(-4px); }
        30% { transform: rotate(5deg) translateY(-6px); }
        45% { transform: rotate(-4deg) translateY(-3px); }
        60% { transform: rotate(4deg) translateY(-5px); }
        75% { transform: rotate(-3deg) translateY(-2px); }
        90% { transform: rotate(2deg) translateY(-1px); }
      }

      #${t} #paw.btfw-monkey-paw-shaking {
        animation: btfwMonkeyPawShake 0.7s cubic-bezier(0.36, 0.07, 0.19, 0.97);
      }

      #${t} .btfw-monkey-paw-msg {
        font-size: 0.78rem;
        letter-spacing: 0.15em;
        color: #c0392b;
        opacity: 0;
        transition: opacity 0.8s;
        text-transform: uppercase;
        text-align: center;
        margin: 0;
      }

      #${t} .btfw-monkey-paw-msg.is-visible {
        opacity: 1;
      }

      @media (prefers-reduced-motion: reduce) {
        #${t} .f-root,
        #${t} .f-tip,
        #${t} #paw.btfw-monkey-paw-shaking {
          transition: none;
          animation: none;
        }
      }
    `,document.head.appendChild(A)}async function m(){if(a)return a;let O=`${I()}${l}`,U=await fetch(O,{credentials:"omit"});if(!U.ok)throw new Error(`Monkey paw SVG failed to load (${U.status})`);let D=await U.text();if(!y(D))throw new Error("Monkey paw SVG failed integrity check (unexpected markup)");return a=D,a}function S(A){Object.entries(v).forEach(([O,U])=>{let D=A.querySelector(`#${O}`),R=A.querySelector(`#${O}-tip`);D&&(D.style.transform=U.root),R&&(R.style.transform=U.tip)})}function k(A){Object.entries(s).forEach(([O,U])=>{window.setTimeout(()=>{let D=A.querySelector(`#${O}`),R=A.querySelector(`#${O}-tip`);D&&(D.style.transform=U.root),R&&window.setTimeout(()=>{R.style.transform=U.tip},120)},c[O])})}function C(A){return`
      <div class="btfw-monkey-paw-scene" role="dialog" aria-modal="true" aria-labelledby="btfw-monkey-paw-title">
        <h2 class="btfw-monkey-paw-title" id="btfw-monkey-paw-title">The Monkey Paw</h2>
        <div class="btfw-monkey-paw-stage">${A}</div>
        <p class="btfw-monkey-paw-msg" id="btfw-monkey-paw-msg">Your wish is granted.</p>
      </div>
    `}async function T(A={}){if(g)return g;if(typeof document!="undefined")return g=(async()=>{var j,K;if(w(),f()){await M((j=A.reducedMotionMs)!=null?j:450);return}let O=document.getElementById(t);O||(O=document.createElement("div"),O.id=t,document.body.appendChild(O));let U;try{U=await m()}catch($){console.warn("[monkey-paw] SVG load failed:",$),await M(300);return}O.innerHTML=C(U),S(O);let D=O.querySelector("#paw"),R=O.querySelector("#btfw-monkey-paw-msg");O.classList.remove("is-cursed"),R==null||R.classList.remove("is-visible"),requestAnimationFrame(()=>O.classList.add("is-active")),k(O),await M(980),D==null||D.classList.add("btfw-monkey-paw-shaking"),await M(720),D==null||D.classList.remove("btfw-monkey-paw-shaking"),O.classList.add("is-cursed"),R==null||R.classList.add("is-visible"),await M((K=A.holdMs)!=null?K:1100),O.classList.remove("is-active"),await M(320),O.remove()})().finally(()=>{g=null}),g}return{name:"feature:monkeyPaw",play:T}});BTFW.define("ext:movie-suggestion",["util:tmdb-proxy","feature:monkeyPaw"],async({init:e})=>{let t=await e("util:tmdb-proxy"),l=await e("feature:monkeyPaw"),s=(E,N=document)=>N.querySelector(E),c=(E,N=document)=>Array.from(N.querySelectorAll(E)),v=null,a=null,g=null,_=null,y={query:"",page:1,totalPages:1,sortBy:"popularity.desc",genreId:"",year:"",minRating:"",loading:!1},M=null,I=null,f="[movie-suggestion]";function w(...E){console.log(f,...E)}function m(...E){console.error(f,...E)}function S(E){var N;try{if((N=window.socket)!=null&&N.emit)return window.socket.emit("chatMsg",{msg:E}),!0}catch(F){}return!1}async function k(E,N={}){return t.workerFetch(E,N)}function C(){if(document.getElementById("btfw-movie-suggest-styles"))return;let E=document.createElement("style");E.id="btfw-movie-suggest-styles",E.textContent=`
      #btfw-movie-suggest-modal.is-active,
      #btfw-movie-confirm-modal.is-active {
        display: flex !important;
        align-items: center;
        justify-content: center;
        padding: 12px;
        box-sizing: border-box;
      }

      #btfw-movie-suggest-modal .modal-card,
      #btfw-movie-confirm-modal .modal-card {
        width: min(720px, calc(100vw - 24px));
        max-width: calc(100vw - 24px);
        max-height: calc(100dvh - 24px);
        margin: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }

      #btfw-movie-suggest-modal .modal-card-head,
      #btfw-movie-suggest-modal .modal-card-foot {
        flex-shrink: 0;
      }

      #btfw-movie-suggest-modal .modal-card-title {
        font-size: clamp(0.95rem, 2.8vw, 1.15rem);
        line-height: 1.25;
      }

      #btfw-movie-confirm-modal.is-active {
        z-index: 6100 !important;
      }

      #btfw-movie-suggest-modal.btfw-movie-suggest-pending .modal-card {
        pointer-events: none;
        opacity: 0.4;
      }

      #btfw-movie-suggest-modal .modal-card-body {
        flex: 1 1 auto;
        min-height: 0;
        max-height: calc(100dvh - 148px);
        overflow-y: auto;
        scrollbar-gutter: stable;
      }

      #btfw-movie-suggest-modal .btfw-movie-filters {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-top: 12px;
      }

      @media (max-width: 768px) {
        #btfw-movie-suggest-modal .btfw-movie-filters {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      #btfw-movie-suggest-modal .btfw-movie-filters .label {
        font-size: 0.75rem;
        margin-bottom: 4px;
        opacity: 0.8;
      }

      #btfw-movie-suggest-modal .btfw-movie-results {
        display: flex;
        flex-wrap: nowrap;
        gap: 12px;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-gutter: stable;
        margin-top: 16px;
        padding-bottom: 4px;
        min-height: min(230px, 32dvh);
      }

      @media (max-width: 900px) {
        #btfw-movie-suggest-modal .btfw-movie-results {
          min-height: min(200px, 28dvh);
        }

        #btfw-movie-suggest-modal .movie-result {
          flex: 0 0 120px;
          width: 120px;
        }

        #btfw-movie-suggest-modal .btfw-movie-history {
          margin-top: 16px;
        }
      }

      #btfw-movie-suggest-modal .movie-result {
        flex: 0 0 150px;
        width: 150px;
        cursor: pointer;
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 8px;
        overflow: hidden;
        transition: border-color 0.15s ease, background-color 0.15s ease;
      }

      #btfw-movie-suggest-modal .movie-result:hover {
        border-color: var(--btfw-color-accent, #6d4df6);
      }

      #btfw-movie-suggest-modal .movie-result__poster {
        aspect-ratio: 2 / 3;
        background: rgba(255,255,255,0.06);
        overflow: hidden;
      }

      #btfw-movie-suggest-modal .movie-result img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      #btfw-movie-suggest-modal .movie-result__info {
        padding: 8px;
      }

      #btfw-movie-suggest-modal .movie-result__title {
        font-weight: 600;
        font-size: 0.85rem;
      }

      #btfw-movie-suggest-modal .btfw-movie-pager {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin-top: 12px;
      }

      #btfw-movie-suggest-modal .btfw-movie-history {
        margin-top: 24px;
      }

      #btfw-movie-suggest-modal .btfw-movie-history__title {
        font-weight: 600;
        margin-bottom: 12px;
      }

      #btfw-movie-suggest-modal .history-item {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
        padding: 8px;
        border-radius: 8px;
        background: rgba(255,255,255,0.03);
      }

      #btfw-movie-suggest-modal .history-item img {
        width: 46px;
        height: 69px;
        border-radius: 4px;
        object-fit: cover;
        flex-shrink: 0;
      }

      #btfw-movie-suggest-modal .history-item__title {
        font-weight: 600;
      }

      #btfw-movie-suggest-modal .history-item__meta {
        opacity: 0.7;
        font-size: 0.85rem;
      }

      #btfw-movie-suggest-modal .movie-tmdb-id {
        display: inline-block;
        margin-top: 4px;
        padding: 1px 6px;
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 4px;
        background: rgba(255,255,255,0.06);
        color: inherit;
        font: 600 0.7rem/1.4 ui-monospace, SFMono-Regular, Consolas, monospace;
        cursor: copy;
      }

      #btfw-movie-suggest-modal .movie-tmdb-id:hover,
      #btfw-movie-suggest-modal .movie-tmdb-id:focus-visible {
        border-color: var(--btfw-color-accent, #6d4df6);
      }

      #btfw-movie-suggest-modal .movie-result__info small {
        display: block;
      }

      .button.btfw-nav-pill#btfw-movie-suggest-btn:hover {
        background-color: var(--btfw-color-accent, #6d4df6);
      }

      #btfw-movie-confirm-modal .modal-card {
        display: flex;
        flex-direction: column;
        overflow: visible;
      }

      #btfw-movie-confirm-modal .btfw-movie-confirm-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 20px;
        padding-top: 16px;
        border-top: 1px solid var(--btfw-surface-divider, rgba(255,255,255,0.12));
      }

      #btfw-movie-confirm-modal .btfw-movie-confirm-actions .button {
        min-width: 4.5rem;
      }
    `,document.head.appendChild(E)}let T=(CLIENT==null?void 0:CLIENT.rank)||0;function A(){let E=s("a[href*='donate'], #donate-btn, .donate-btn");if(E){let F=E.closest("ul");if(F)return{ul:F,insertAfter:E.parentElement}}let N=s("#btfw-theme-btn-nav");if(N){let F=N.closest("ul");if(F)return{ul:F,insertAfter:null}}return{ul:s(".navbar .nav.navbar-nav")||s(".navbar-nav")||s(".btfw-navbar ul")||s(".navbar ul"),insertAfter:null}}function O(){if(s("#btfw-movie-suggest-btn"))return!0;let E=A();if(!E.ul)return!1;let N=document.createElement("li"),F=document.createElement("a");return F.href="javascript:void(0)",F.className="btfw-nav-pill",F.id="btfw-movie-suggest-btn",F.innerHTML=`
      <span class="btfw-nav-pill__icon" data-btfw-icon-slot="nav-movie-request" aria-hidden="true"><i class="fa fa-film"></i></span>
      <span class="btfw-nav-pill__label">Request</span>
    `,N.appendChild(F),E.insertAfter?E.insertAfter.after(N):E.ul.insertBefore(N,E.ul.firstChild),F.addEventListener("click",X),!0}function U(){var h,L,P,H,n,r;if(s("#btfw-movie-suggest-modal"))return;let E=document.createElement("div");E.id="btfw-movie-suggest-modal",E.className="modal",E.innerHTML=`
      <div class="modal-background"></div>
      <div class="modal-card btfw-modal">
        <header class="modal-card-head">
          <p class="modal-card-title">Suggest a movie for the playlist</p>
          <button class="delete" aria-label="close"></button>
        </header>
        <section class="modal-card-body">
          <div class="field">
            <div class="control">
              <input type="text" id="btfw-movie-search" class="input"
                     placeholder="${T===0?"Please register to search and suggest movies":"Search for a movie..."}"
                     ${T===0?"disabled":""}>
            </div>
          </div>
          <div class="btfw-movie-filters">
            <div class="field">
              <label class="label" for="btfw-movie-sort">Sort</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select id="btfw-movie-sort" class="input"></select>
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label" for="btfw-movie-genre">Genre</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select id="btfw-movie-genre" class="input">
                    <option value="">Any genre</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label" for="btfw-movie-year">Year</label>
              <div class="control">
                <input type="number" id="btfw-movie-year" class="input" min="1900" max="2100" placeholder="Any">
              </div>
            </div>
            <div class="field">
              <label class="label" for="btfw-movie-rating">Min rating</label>
              <div class="control">
                <input type="number" id="btfw-movie-rating" class="input" min="0" max="10" step="0.5" placeholder="Any">
              </div>
            </div>
          </div>
          <div class="btfw-movie-results" aria-live="polite"></div>
          <nav class="btfw-movie-pager" aria-label="Search pages">
            <button type="button" class="button is-small" id="btfw-movie-prev" disabled>Prev</button>
            <span id="btfw-movie-page-label">Page 1</span>
            <button type="button" class="button is-small" id="btfw-movie-next" disabled>Next</button>
          </nav>
          <div class="btfw-movie-history">
            <h6 class="btfw-movie-history__title">Recent requests</h6>
            <div id="btfw-movie-history"></div>
          </div>
        </section>
      </div>
    `,document.body.appendChild(E);let N=s(".modal-background",E),F=s(".delete",E);if(N.addEventListener("click",te),F.addEventListener("click",te),E.addEventListener("click",o=>{var d,i;let p=(i=(d=o.target).closest)==null?void 0:i.call(d,".movie-tmdb-id");p&&(o.preventDefault(),o.stopPropagation(),W(p))},!0),(h=s("#btfw-movie-prev",E))==null||h.addEventListener("click",()=>{y.page>1&&(y.page-=1,V())}),(L=s("#btfw-movie-next",E))==null||L.addEventListener("click",()=>{y.page<y.totalPages&&(y.page+=1,V())}),T===0){let o=s("#btfw-movie-search",E);o.addEventListener("focus",()=>{alert("You need to be registered to search and suggest movies."),o.blur()})}else{let o,p=s("#btfw-movie-search",E);p.addEventListener("input",()=>{clearTimeout(o),y.query=p.value.trim(),y.page=1,o=setTimeout(()=>V(),400)}),(P=s("#btfw-movie-sort",E))==null||P.addEventListener("change",d=>{y.sortBy=d.target.value,y.page=1,V()}),(H=s("#btfw-movie-genre",E))==null||H.addEventListener("change",d=>{y.genreId=d.target.value,y.page=1,V()}),(n=s("#btfw-movie-year",E))==null||n.addEventListener("change",d=>{y.year=d.target.value.trim(),y.page=1,V()}),(r=s("#btfw-movie-rating",E))==null||r.addEventListener("change",d=>{y.minRating=d.target.value.trim(),y.page=1,V()})}}function D(){if(s("#btfw-movie-confirm-modal"))return;let E=document.createElement("div");E.id="btfw-movie-confirm-modal",E.className="modal",E.innerHTML=`
      <div class="modal-background"></div>
      <div class="modal-card btfw-modal">
        <header class="modal-card-head">
          <p class="modal-card-title">Confirm Suggestion</p>
          <button class="delete" aria-label="close"></button>
        </header>
        <section class="modal-card-body">
          <p>Are you sure you want to suggest <strong id="btfw-confirm-movie-title"></strong>?</p>
          <div class="btfw-movie-confirm-actions">
            <button type="button" class="button" id="btfw-movie-cancel">No</button>
            <button type="button" class="button is-link" id="btfw-movie-confirm">Yes</button>
          </div>
        </section>
      </div>
    `,document.body.appendChild(E);let N=s(".modal-background",E),F=s(".delete",E),h=s("#btfw-movie-cancel",E),L=s("#btfw-movie-confirm",E),P=()=>Z();N.addEventListener("click",P),F.addEventListener("click",P),h.addEventListener("click",P),L.addEventListener("click",ae)}async function R(){if(M&&I)return;let[E,N]=await Promise.all([k("/api/meta"),k("/api/genres")]);M=E,I=N;let F=s("#btfw-movie-suggest-modal");if(!F)return;let h=s("#btfw-movie-sort",F);if(h&&h.options.length===0){for(let P of E.sortOptions||[]){let H=document.createElement("option");H.value=P.value,H.textContent=P.label,h.appendChild(H)}h.value=y.sortBy}let L=s("#btfw-movie-genre",F);if(L&&L.options.length<=1)for(let P of N.genres||[]){let H=document.createElement("option");H.value=String(P.id),H.textContent=P.name,L.appendChild(H)}}function j(){let E={page:y.page,sort_by:y.sortBy};return y.query?(E.query=y.query,y.year&&(E.primary_release_year=y.year,E.year=y.year)):(y.genreId&&(E.with_genres=y.genreId),y.year&&(E.primary_release_year=y.year),y.minRating&&(E["vote_average.gte"]=y.minRating)),E}function K(E){return!E||E==="null"?"https://via.placeholder.com/154x231?text=No+Image":`https://image.tmdb.org/t/p/w154${E}`}function $(E){let N=String(E!=null?E:"").trim();return/^\d+$/.test(N)?`<button type="button" class="movie-tmdb-id" data-tmdb-id="${N}"
                    title="Copy TMDB ID (use with !summary ${N} or !cast ${N})">TMDB ${N}</button>`:""}async function W(E){let N=E.dataset.tmdbId;try{await navigator.clipboard.writeText(N),E.textContent="Copied!"}catch(F){m("copy TMDB id failed:",F),E.textContent=`ID ${N}`}setTimeout(()=>{E.textContent=`TMDB ${N}`},1200)}function q(){let E=s("#btfw-movie-suggest-modal");if(!E)return;let N=s("#btfw-movie-prev",E),F=s("#btfw-movie-next",E),h=s("#btfw-movie-page-label",E);h&&(h.textContent=`Page ${y.page} of ${y.totalPages}`),N&&(N.disabled=y.page<=1||y.loading),F&&(F.disabled=y.page>=y.totalPages||y.loading)}function G(E){let N=s("#btfw-movie-suggest-modal");if(!N)return;let F=s(".btfw-movie-results",N);if(!E.length){F.innerHTML='<p style="opacity:0.75;padding:8px 0;">No movies found. Try another search or filter.</p>';return}F.innerHTML=E.map(h=>`
      <div class="movie-result"
           data-id="${oe(h.id)}"
           data-title="${oe(h.title)}"
           data-poster="${oe(h.posterPath||"")}"
           data-year="${oe(h.releaseYear||"")}">
        <div class="movie-result__poster">
          <img src="${oe(K(h.posterPath))}" alt="${oe(h.title)}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/154x231?text=No+Image'">
        </div>
        <div class="movie-result__info">
          <div class="movie-result__title">${oe(h.title)}</div>
          <small style="opacity:0.7;">${oe(h.releaseYear||"N/A")}</small>
          ${$(h.id)}
        </div>
      </div>
    `).join(""),c(".movie-result",F).forEach(h=>{h.addEventListener("click",()=>{v=h.dataset.id,a=h.dataset.title,g=h.dataset.poster,_=h.dataset.year||null;let L=s("#btfw-movie-confirm-modal");if(!L)return;let P=_?` (${_})`:"";s("#btfw-confirm-movie-title",L).textContent=`${a}${P}`,Y()})})}async function V(){let E=s("#btfw-movie-suggest-modal");if(!E||y.loading)return;y.loading=!0,q();let N=s(".btfw-movie-results",E);N.innerHTML='<p style="opacity:0.75;padding:8px 0;">Searching\u2026</p>';try{await R();let F=await k("/api/search",{params:j()});y.totalPages=Math.max(1,F.totalPages||1),G(F.results||[]),w("runSearch",{page:y.page,totalPages:y.totalPages,count:(F.results||[]).length})}catch(F){m("runSearch failed:",F),N.innerHTML='<p style="opacity:0.75;padding:8px 0;">Search failed. Try again in a moment.</p>'}finally{y.loading=!1,q()}}async function ie(){let E=s("#btfw-movie-history");if(E){E.innerHTML='<p style="opacity:0.75;">Loading\u2026</p>';try{let F=(await k("/api/history",{params:{page:1,limit:10}})).results||[];if(!F.length){E.innerHTML='<p style="opacity:0.75;">No requests yet.</p>';return}E.innerHTML=F.map(h=>{let L=h.releaseYear?` (${oe(h.releaseYear)})`:"";return`
          <div class="history-item">
            <img src="${oe(K(h.posterPath).replace("w154","w92"))}" alt="${oe(h.movieTitle)}" loading="lazy"
                 onerror="this.src='https://via.placeholder.com/92x138?text=No+Image'">
            <div>
              <div class="history-item__title">${oe(h.movieTitle)}${L}</div>
              <div class="history-item__meta">Requested by ${oe(h.username)}</div>
              ${$(h.movieId)}
            </div>
          </div>
        `}).join("")}catch(N){m("loadHistory failed:",N),E.innerHTML='<p style="opacity:0.75;">Could not load recent requests.</p>'}}}function Y(){let E=s("#btfw-movie-suggest-modal"),N=s("#btfw-movie-confirm-modal");N&&(E&&E.classList.add("btfw-movie-suggest-pending"),N.classList.add("is-active"))}function Z(){let E=s("#btfw-movie-suggest-modal"),N=s("#btfw-movie-confirm-modal");E&&E.classList.remove("btfw-movie-suggest-pending"),N&&N.classList.remove("is-active")}async function X(){let E=s("#btfw-movie-suggest-modal");if(E){w("openModal",{userRank:T}),E.classList.remove("btfw-movie-suggest-pending"),E.classList.add("is-active");try{await R(),await Promise.all([V(),ie()])}catch(N){m("openModal bootstrap failed:",N)}}}function te(){let E=s("#btfw-movie-suggest-modal");E&&(Z(),w("closeModal"),E.classList.remove("is-active"),s("#btfw-movie-search",E).value="",s(".btfw-movie-results",E).innerHTML="",y.query="",y.page=1,y.totalPages=1,v=null,a=null,g=null,_=null)}function ne(E,N,F){let h=F?` (${F})`:"";return`\u{1F3AC} Movie request: ${N}${h} \u2014 suggested by ${E}`}async function ae(){if(!v||!a)return;let E=(CLIENT==null?void 0:CLIENT.name)||"Anonymous";w("confirmSuggestion",{movieId:v,movieTitle:a}),Z();try{await l.play(),await k("/api/suggestions",{method:"POST",body:{movieId:Number(v),movieTitle:a,username:E,posterPath:g||null,releaseYear:_||null}}),S(ne(E,a,_)),await ie(),te()}catch(N){m("confirmSuggestion failed:",N),alert("Could not save your movie request. Please try again.")}}function se(){w("boot: start",{workerBase:t.getWorkerBase()}),C(),U(),D(),he(".navbar, .navbar-nav, #nav-collapsible",{timeoutMs:5e3}).catch(()=>{}).then(()=>{O()?w("Button added successfully"):console.warn(f,"Failed to add nav button")})}return document.addEventListener("btfw:layoutReady",()=>{setTimeout(se,100)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{setTimeout(se,200)}):setTimeout(se,200),{name:"ext:movie-suggestion",open:X,close:te,getWorkerBase:t.getWorkerBase}});BTFW.define("feature:movie-suggestions",["ext:movie-suggestion"],async e=>e.init("ext:movie-suggestion"));})();
