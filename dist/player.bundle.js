/*! Quiglytube player bundle */
var BTFW = globalThis.BTFW;
(()=>{var ze=Object.defineProperty;var qe=(e,t)=>{for(var d in t)ze(e,d,{get:t[d],enumerable:!0})};BTFW.define("feature:player",[],async()=>{var u;let e=(f,r=document)=>r.querySelector(f),t=((u=window.BTFW)==null?void 0:u.BASE)||"";function d(f){if(!f)return;let r=f.startsWith("http")?f:`${t}/${f.replace(/^\//,"")}`;if(Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(c=>c.getAttribute("href")===r||c.getAttribute("href")===f))return;let P=document.createElement("link");P.rel="stylesheet",window.BTFW&&window.BTFW.SRI&&window.BTFW.SRI[f]&&(P.integrity=window.BTFW.SRI[f],P.crossOrigin="anonymous"),P.href=r,document.head.appendChild(P)}function a(){let f=e("#videowrap");if(!f)return;d("dist/css/player.css"),f.classList.add("btfw-player-wrap");let r=f.querySelector("#controlsrow, .player-controls");r&&r.classList.add("btfw-player-controls"),m()}function m(){if(window.videojs)try{let f=document.querySelector(".video-js");f&&!f.classList.contains("btfw-vjs-enhanced")&&f.classList.add("btfw-vjs-enhanced")}catch(f){}}function x(){let f=e("#videowrap");if(!f)return;new MutationObserver(()=>{m()}).observe(f,{childList:!0,subtree:!0})}function i(){a(),x();try{let f=window.socket;f&&typeof f.on=="function"&&f.on("changeMedia",()=>{setTimeout(a,100)})}catch(f){}}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",i):i(),{name:"feature:player",applyPlayerLayoutEnhancements:a}});var ge={};qe(ge,{addMediaButtonHtml:()=>We,addMediaPanelHtml:()=>Ue,playlistSearchButtonHtml:()=>Ye});function Ue(){return`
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
                placeholder="Optional \u2014 TMDB id 603, a show as tv:1399, or IMDb tt0133093"
                title="Optional. Paste a TMDB id (603), a TV show as tv:1399, or an IMDb id (tt0133093) for the current video. It is only used when the title lookup finds nothing. Find ids on themoviedb.org \u2014 the id is in the page URL."
                aria-describedby="btfw-addmedia-tmdbid-state btfw-addmedia-tmdbid-help"
              />
              <button type="button" class="btfw-addmedia-idrow__clear" hidden>Clear</button>
              <span
                class="btfw-addmedia-idrow__state"
                id="btfw-addmedia-tmdbid-state"
                aria-live="polite"
              ></span>
            </div>
            <p class="btfw-addmedia-help" id="btfw-addmedia-tmdbid-help">
              The TMDB id is optional and only used when the title search can\u2019t find the video.
              Enter a TMDB id as <code>603</code>, a TV show as <code>tv:1399</code>, or an IMDb id as
              <code>tt0133093</code> \u2014 find any of them on themoviedb.org, where the id is the number
              in the page URL.
            </p>
          </div>
        </div>
      `}function We(){return'<span data-btfw-icon-slot="stack-add-media" aria-hidden="true"><i class="fa fa-plus"></i></span><span>Add media</span>'}function Ye(){return'<i class="fa fa-search" aria-hidden="true"></i>'}var fe=class extends Error{constructor(t){super(t),this.name="TimeoutError"}};function ve(){let e=globalThis.MutationObserver;return typeof e=="function"?e:null}function Ee(){var t,d;let e=globalThis;return{setTimeoutFn:(t=e.setTimeout)!=null?t:null,clearTimeoutFn:(d=e.clearTimeout)!=null?d:null}}function je(e,t){if(t)return t;let d=e!=null?e:globalThis.document;return d&&typeof d.querySelector=="function"?a=>d.querySelector(a):()=>null}function xe(e){if(e)try{e.disconnect()}catch(t){}}function ce(e,t={}){let{root:d=null,timeoutMs:a,includeExisting:m=!0,observerClass:x}=t;return new Promise((i,u)=>{var O,F;let f=x!==void 0?x:ve(),r=je(d,t.querySelector),A=Ee(),P=(O=t.setTimeoutFn)!=null?O:A.setTimeoutFn,c=(F=t.clearTimeoutFn)!=null?F:A.clearTimeoutFn,s=null,l=null,v=!1,E=M=>{v||(v=!0,xe(s),s=null,l!==null&&c&&(c(l),l=null),M())},w=M=>{E(()=>i(M))},L=M=>{E(()=>u(M))},y=()=>{typeof a!="number"||!P||!c||(l=P(()=>{L(new fe(`waitForElement: "${e}" not found within ${a}ms`))},a))};if(m){let M=r(e);if(M){w(M);return}}if(!f){L(new Error("waitForElement: no MutationObserver implementation available"));return}s=new f(()=>{let M=r(e);M&&w(M)});let S=d!=null?d:globalThis.document;if(!S){L(new Error("waitForElement: no root available to observe"));return}s.observe(S,{childList:!0,subtree:!0}),y()})}function de(e,t={}){let{root:d=null,timeoutMs:a,observerClass:m}=t;return new Promise((x,i)=>{var L,y;let u=m!==void 0?m:ve(),f=Ee(),r=(L=t.setTimeoutFn)!=null?L:f.setTimeoutFn,A=(y=t.clearTimeoutFn)!=null?y:f.clearTimeoutFn,P=null,c=null,s=!1,l=S=>{s||(s=!0,xe(P),P=null,c!==null&&A&&(A(c),c=null),S())},v=()=>{typeof a!="number"||!r||!A||(c=r(()=>{l(()=>i(new fe("waitForCondition: condition not met within timeout")))},a))},E=e();if(E){l(()=>x(E));return}if(!u){l(()=>i(new Error("waitForCondition: no MutationObserver implementation available")));return}let w=d!=null?d:globalThis.document;if(!w){l(()=>i(new Error("waitForCondition: no root available to observe")));return}P=new u(()=>{let S=e();S&&l(()=>x(S))}),P.observe(w,{childList:!0,subtree:!0,attributes:!0}),v()})}var Ge=[{id:"addfromurl",title:"From URL",default:!0},{id:"searchcontrol",title:"Library & YouTube"}];function Ve(){var e;try{return(((e=document.querySelector("#currenttitle"))==null?void 0:e.textContent)||"").trim()}catch(t){return""}}async function Ke(e){let t=e.querySelector(".btfw-addmedia-idrow");if(!t||t.dataset.btfwWired==="1")return;let d=null;try{d=await window.BTFW.init("util:tmdb-id")}catch(u){t.hidden=!0;return}let a=t.querySelector(".btfw-addmedia-idrow__input"),m=t.querySelector(".btfw-addmedia-idrow__clear"),x=t.querySelector(".btfw-addmedia-idrow__state");if(!a||!m||!x)return;t.dataset.btfwWired="1";let i=(u="")=>{let f=d.getRef();!u&&document.activeElement!==a&&(a.value=f?d.format(f):""),t.classList.toggle("is-invalid",!!u),m.hidden=!f,x.textContent=u||(f?"pinned":"optional")};a.addEventListener("change",()=>{let u=a.value.trim();if(!u){d.clear(),i();return}let f=d.set(u,{title:Ve()});if(!f.ok){i(f.error||"Not a TMDB or IMDb id");return}i()}),a.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),a.blur())}),m.addEventListener("click",()=>{d.clear(),i()}),document.addEventListener(d.CHANGE_EVENT,()=>i()),i()}function Te(e){let{tpl:t}=e;function d(x,i,u){if(!x||!i||!u)return null;let f=Ge.map(w=>{let L=document.getElementById(w.id);return L?{...w,el:L}:null}).filter(Boolean);if(!f.length){let w=document.getElementById("btfw-addmedia-panel");return w&&w.remove(),null}let r=document.getElementById("btfw-addmedia-panel");if(r||(r=document.createElement("section"),r.id="btfw-addmedia-panel",r.className="btfw-addmedia-panel",r.dataset.open="false",r.setAttribute("role","region"),r.setAttribute("aria-label","Add media controls"),r.setAttribute("aria-hidden","true"),r.setAttribute("hidden","hidden"),r.innerHTML=t.addMediaPanelHtml()),r.parentElement!==x){let w=i.parentElement===x?i.nextSibling:null;x.insertBefore(r,w)}let A=r.querySelector(".btfw-addmedia-tabs"),P=r.querySelector(".btfw-addmedia-views"),c=r.querySelector(".btfw-addmedia-close");if(!A||!P)return null;for(;A.firstChild;)A.removeChild(A.firstChild);for(;P.firstChild;)P.removeChild(P.firstChild);f.forEach(({id:w,title:L,el:y})=>{y.classList.remove("collapse","in","plcontrol-collapse"),y.style.removeProperty("display"),y.style.removeProperty("height"),y.removeAttribute("aria-expanded"),y.setAttribute("role","tabpanel"),y.setAttribute("data-btfw-addmedia","panel");let S=document.createElement("button");S.type="button",S.className="btfw-addmedia-tab",S.dataset.target=w,S.textContent=L,S.setAttribute("role","tab"),A.appendChild(S);let O=document.createElement("div");O.className="btfw-addmedia-view",O.dataset.target=w,O.setAttribute("role","tabpanel"),O.setAttribute("aria-hidden","true"),O.appendChild(y),P.appendChild(O)});let s=f.find(w=>w.default)||f[0],l=w=>{let L=w||r.dataset.active||s.id;r.dataset.active=L,A.querySelectorAll(".btfw-addmedia-tab").forEach(y=>{let S=y.dataset.target===L;y.classList.toggle("is-active",S),y.setAttribute("aria-selected",S?"true":"false"),y.setAttribute("tabindex",S?"0":"-1")}),P.querySelectorAll(".btfw-addmedia-view").forEach(y=>{let S=y.dataset.target===L;y.classList.toggle("is-active",S),y.setAttribute("aria-hidden",S?"false":"true")})},v=w=>{let L=w!=null?!!w:r.dataset.open!=="true";return r.dataset.open=L?"true":"false",r.classList.toggle("is-open",L),r.setAttribute("aria-hidden",L?"false":"true"),L?(r.removeAttribute("hidden"),l(r.dataset.active||s.id)):r.setAttribute("hidden","hidden"),r.dispatchEvent(new CustomEvent("btfw:addmedia:state",{detail:{open:L}})),L};return r._btfwWired||(A.addEventListener("click",w=>{let L=w.target.closest(".btfw-addmedia-tab");L&&(w.preventDefault(),l(L.dataset.target))}),c&&c.addEventListener("click",()=>v(!1)),r._btfwWired=!0),l(r.dataset.active||s.id),Ke(r),r._btfwToggle=v,r._btfwSetActive=l,[{id:"showsearch",target:"searchcontrol"}].forEach(({id:L,target:y})=>{let S=document.getElementById(L);S&&S.dataset.btfwAddmedia!==y&&(S.dataset.btfwAddmedia=y,S.setAttribute("aria-controls","btfw-addmedia-panel"),S.addEventListener("click",O=>{O.preventDefault(),O.stopPropagation(),l(y),v(!0),S.blur()}))}),{panel:r,toggle:v,setActive:l}}function a(x,i,u){let f=x.querySelector(".btfw-plbar__search");if(!f||document.getElementById("btfw-pl-search-toggle"))return;f.id||(f.id="btfw-plbar-search"),f.hidden=!0;let r=document.createElement("button");r.type="button",r.id="btfw-pl-search-toggle",r.className="button is-dark is-small btfw-plbar__action-btn",r.innerHTML=t.playlistSearchButtonHtml(),r.title="Filter Playlist",r.setAttribute("aria-label","Filter Playlist"),r.setAttribute("aria-controls",f.id),r.setAttribute("aria-expanded","false"),u&&u.parentElement===i?u.after(r):i.prepend(r);let A=f.querySelector("input"),P=c=>{var s;if(f.hidden=!c,r.setAttribute("aria-expanded",c?"true":"false"),c){A==null||A.focus();return}A!=null&&A.value&&((s=f.querySelector("#btfw-pl-clear"))==null||s.click())};r.addEventListener("click",()=>P(r.getAttribute("aria-expanded")!=="true")),f.addEventListener("keydown",c=>{c.key==="Escape"&&(P(!1),r.focus())})}function m(){let x=document.getElementById("btfw-plbar");if((x==null?void 0:x.dataset.btfwMerged)==="1")return;let i=document.getElementById("controlsrow"),u=document.getElementById("rightcontrols"),f=document.getElementById("playlistwrap"),r=document.getElementById("queuecontainer"),A=document.getElementById("playlistrow"),P=document.querySelector('#btfw-stack .btfw-stack-item[data-bind="playlist-group"] .btfw-stack-item__body'),c=document.querySelectorAll(".btfw-controls-row"),s=A||f||r||P;if(!s)return;let l=x;l?l.classList.add("btfw-plbar"):(l=document.createElement("div"),l.id="btfw-plbar",l.className="btfw-plbar");let v=l.querySelector(".btfw-plbar__layout"),E,w;if(v)E=v.querySelector(".btfw-plbar__primary")||v,w=v.querySelector(".btfw-plbar__aside")||v;else{for(v=document.createElement("div"),v.className="btfw-plbar__layout",E=document.createElement("div"),E.className="btfw-plbar__primary",w=document.createElement("div"),w.className="btfw-plbar__aside",v.append(E,w);l.firstChild;)E.appendChild(l.firstChild);l.appendChild(v);let M=E.querySelector(".field.has-addons");M&&M.classList.add("btfw-plbar__search");let D=E.querySelector("#btfw-pl-count");D&&(D.classList.add("btfw-plbar__count"),w.appendChild(D))}l.querySelectorAll("#showmediaurl, #btfw-pl-poll").forEach(M=>M.remove());let L=l.querySelector(".btfw-plbar__actions");L||(L=document.createElement("div"),L.className="btfw-plbar__actions",(w||l).appendChild(L));let y=document.getElementById("btfw-addmedia-btn"),S=M=>{if(!M)return;if(M.classList.add("btfw-plbar__action-btn"),M.tagName==="BUTTON"||M.tagName==="A")M.classList.add("button","is-dark","is-small");else if(M.tagName==="INPUT"){let $=(M.type||"").toLowerCase();$==="button"||$==="submit"||$==="reset"?M.classList.add("button","is-dark","is-small"):M.classList.remove("button","is-dark","is-small")}let D=(M.textContent||"").trim().length>0;M.classList.toggle("btfw-plbar__icon-btn",!D)};l.parentElement!==s&&s.insertBefore(l,s.firstChild);let O=d(s,l,L);O?!y||!document.body.contains(y)?(y=document.createElement("button"),y.id="btfw-addmedia-btn",y.setAttribute("type","button"),y.className="button is-small",y.innerHTML=t.addMediaButtonHtml(),L.prepend(y)):L.contains(y)||L.prepend(y):y&&(y.parentElement&&y.parentElement.removeChild(y),y=null);let F=M=>{if(!M)return;Array.from(M.children||[]).forEach($=>{$&&($.classList.add("btfw-plbar__control"),L.appendChild($))})};if(u&&(F(u),u.remove()),i&&(F(i),i.remove()),L.querySelectorAll("button, a.btn, input[type=button], input[type=submit], input[type=reset], select").forEach(S),O&&y){y.classList.remove("is-dark"),y.classList.add("is-primary"),y.dataset.iconified||(y.innerHTML=t.addMediaButtonHtml(),y.dataset.iconified="1"),y.setAttribute("aria-controls","btfw-addmedia-panel");let M=$=>{y.setAttribute("aria-expanded",$?"true":"false")};y.dataset.btfwBound||(y.dataset.btfwBound="1",y.addEventListener("click",$=>{$.preventDefault();let W=document.getElementById("btfw-addmedia-panel"),K=W&&W._btfwToggle,X=typeof K=="function"?K():!1;M(X)}));let D=O.panel||document.getElementById("btfw-addmedia-panel");D&&(M(D.dataset.open==="true"),D._btfwButtonSync||(D.addEventListener("btfw:addmedia:state",$=>{M(!!$.detail&&!!$.detail.open)}),D._btfwButtonSync=!0))}a(l,L,y),c.forEach(M=>{M&&!s.contains(M)&&(M.style.cssText+=`
          margin-top: 8px;
          position: relative !important;
          bottom: auto !important;
          left: auto !important;
          right: auto !important;
          width: auto !important;
        `,M.remove(),s.appendChild(M),console.log("[stack] Moved floating controls row into playlist container"))}),s.contains(l)||s.insertBefore(l,s.firstChild),l.dataset.btfwMerged="1"}return{ensureAddMediaUI:d,mergePlaylistControls:m}}var _e=[{id:"playlist-group",title:"Playlist",selectors:["#playlistrow","#playlistwrap","#queuecontainer","#queue"],priority:1}],Se=["#main","#mainpage","#mainpane"];function ke(){let e=Array.from(document.querySelectorAll("#btfw-stack .btfw-stack-item[data-group='true']")),t=e.filter(i=>i.dataset.open!=="false").length,d=e.length>0&&t===0,a=document.getElementById("btfw-stack"),m=document.getElementById("btfw-leftpad"),x=document.getElementById("btfw-grid");a&&a.classList.toggle("btfw-stack--all-hidden",d),m&&m.classList.toggle("btfw-leftpad--stack-hidden",d),x&&x.classList.toggle("btfw-grid--stack-hidden",d),document.dispatchEvent(new CustomEvent("btfw:layout:stackVisibility",{detail:{allHidden:d,visibleCount:t,totalCount:e.length}}))}BTFW.define("feature:stack",["feature:layout"],async()=>{let e=!1,t=null,d=!1,a=_e.find(c=>c.id==="playlist-group"),m=Te({tpl:ge});function x(){let c=document.getElementById("btfw-leftpad");if(!c)return null;let s=document.getElementById("btfw-stack");if(!s){s=document.createElement("div"),s.id="btfw-stack",s.className="btfw-stack";let l=document.getElementById("videowrap"),v=document.getElementById("btfw-video-overlay"),E=v&&l&&v.parentElement===l.parentElement?v:l;E&&E.parentElement?E.nextSibling?E.parentNode.insertBefore(s,E.nextSibling):E.parentNode.appendChild(s):c.appendChild(s);let w=document.createElement("div");w.className="btfw-stack-list",s.appendChild(w);let L=document.createElement("div");L.id="btfw-stack-footer",L.className="btfw-stack-footer",s.appendChild(L)}return{list:s.querySelector(".btfw-stack-list"),footer:s.querySelector("#btfw-stack-footer")}}function i(c){if(!c.length)return null;m.mergePlaylistControls();let s=document.querySelector("#btfw-stack .btfw-stack-list"),l=c.filter(w=>w&&w.id!=="rightcontrols"&&w.id!=="pollwrap").filter(w=>!w.querySelector||!w.querySelector("#pollwrap")).filter(w=>!s||!s.contains(w)&&!w.contains(s));if(!l.length)return null;let v=document.createElement("section");v.className="btfw-stack-item btfw-group-item",v.dataset.bind="playlist-group",v.dataset.group="true";let E=document.createElement("div");return E.className="btfw-stack-item__body btfw-group-body",l.forEach(w=>{if(w&&w.parentElement!==E&&!E.contains(w)&&!w.contains(E))try{E.appendChild(w)}catch(L){console.warn("[stack] Failed to move element:",w.id||w.className,L)}}),v.appendChild(E),v}function u(c){return!!c.closest('.modal, [role="dialog"]')}function f(c){if(!c||c.querySelector("#btfw-footer"))return;let s=document.getElementById("btfw-footer");if(s&&s!==c&&!c.contains(s)){c.innerHTML="",c.appendChild(s);return}let l=document.getElementById("footer")||Array.from(document.querySelectorAll("footer")).find(v=>!u(v));l&&!c.contains(l)&&(l.classList.add("btfw-footer"),c.innerHTML="",c.appendChild(l))}function r(c){return a?a.selectors.filter(s=>!Se.includes(s)).map(s=>document.querySelector(s)).filter(s=>!s||c.contains(s)||s.contains(c)?!1:!(s.querySelector&&s.querySelector("#pollwrap"))):[]}function A(c){if(!e){e=!0;try{let s=c.list;if(!s)return;if(!s.querySelector('[data-bind="playlist-group"]')){let w=i(r(s));w&&!s.contains(w)&&s.appendChild(w)}let l=s.querySelector('[data-bind="playlist-group"] .btfw-stack-item__body'),v=document.getElementById("btfw-plbar");l&&v&&l.firstElementChild!==v&&l.insertBefore(v,l.firstElementChild);let E=document.getElementById("btfw-addmedia-panel");if(l&&E){let w=v&&v.parentElement===l?v:null,L=w?w.nextSibling:l.firstElementChild;(E.parentElement!==l||E.previousElementSibling!==w)&&l.insertBefore(E,L)}f(c.footer),ke()}finally{e=!1}}}function P(){let c=x();if(!c||(A(c),d))return;d=!0;let s=new MutationObserver(()=>{t||(t=requestAnimationFrame(()=>{t=null,A(c)}))}),l=document.getElementById("btfw-leftpad"),v=document.getElementById("main");l&&s.observe(l,{childList:!0,subtree:!1}),v&&s.observe(v,{childList:!0,subtree:!1}),ce("#btfw-stack .btfw-stack-list",{root:document}).then(()=>A(c)).catch(()=>{})}return document.addEventListener("btfw:layoutReady",P),setTimeout(P,1200),document.addEventListener("btfw:channelThemeTint",()=>{let c=x();c&&setTimeout(()=>A(c),100)}),{name:"feature:stack"}});BTFW.define("feature:videoOverlay",[],async()=>{let e=(h,k=document)=>k.querySelector(h),t=["#mediarefresh","#voteskip","#fullscreenbtn"],a={owner:["chanowner","owner","founder","admin","administrator"]};function m(){try{return window.CHANNEL||window.channel||null}catch(h){return null}}function x(){let h=m();if(h&&typeof h.perms=="object"&&h.perms)return h.perms;try{return window.CHANNEL_PERMS||window.channelPermissions||{}}catch(k){return{}}}function i(h=[]){let k=x();for(let n of h){let p=k==null?void 0:k[n];if(typeof p=="number")return p}}let u=0,f=0,r=0,A=2e3,P=8e3,c=45e3,s=12e4,l=P,v=!1,E=null;function w(){if(e("#btfw-vo-css"))return;let h=document.createElement("style");h.id="btfw-vo-css",h.textContent=`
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
    `,document.head.appendChild(h)}function L(h){let k=e("#videowrap");!k||!h||((h.parentElement!==k.parentElement||h.previousElementSibling!==k)&&k.insertAdjacentElement("afterend",h),h.classList.add("btfw-vo-visible"))}function y(){if(!e("#videowrap"))return null;let k=e("#btfw-video-overlay");k||(k=document.createElement("div"),k.id="btfw-video-overlay",k.setAttribute("data-testid","btfw-video-overlay")),k.classList.add("btfw-video-overlay"),k.getAttribute("data-testid")||k.setAttribute("data-testid","btfw-video-overlay"),L(k);let n=k.querySelector("#btfw-vo-bar");n||(n=document.createElement("div"),n.className="btfw-vo-bar",n.id="btfw-vo-bar",k.appendChild(n));let p=O(k,n);return K(p),X(p),S(k),k}function S(h){h&&h.querySelectorAll("button").forEach(k=>{k.classList.contains("btfw-vo-btn")||k.classList.add("btfw-vo-btn")})}function O(h,k){let n="btfw-vo-left",p="btfw-vo-right",C=k.querySelector(`#${n}`);C||(C=document.createElement("div"),C.id=n,C.className="btfw-vo-section btfw-vo-section--left",k.insertBefore(C,k.firstChild));let N=k.querySelector(`#${p}`);return N||(N=document.createElement("div"),N.id=p,N.className="btfw-vo-section btfw-vo-section--right",k.appendChild(N)),Array.from(k.children).forEach(B=>{B===C||B===N||N.appendChild(B)}),h.dataset.leftSection=`#${n}`,h.dataset.rightSection=`#${p}`,k.dataset.leftSection=`#${n}`,k.dataset.rightSection=`#${p}`,{left:C,right:N}}function F(){return document.querySelector("#ytapiplayer video, video")}function M(h=F()){return h?typeof window.WebKitPlaybackTargetAvailabilityEvent!="undefined"||typeof h.webkitShowPlaybackTargetPicker=="function":!1}function D(){if(!E)return;let h=E._btfwAirplayHandler;if(h){try{E.removeEventListener("webkitplaybacktargetavailabilitychanged",h)}catch(k){}delete E._btfwAirplayHandler}E=null}function $(h){if(!h||typeof h.addEventListener!="function"){D();return}if(E===h)return;D();let k=n=>{let p=!n||n.availability==="available",C=e("#btfw-airplay");C&&(C.style.display=p?"":"none")};try{h.addEventListener("webkitplaybacktargetavailabilitychanged",k),h._btfwAirplayHandler=k,E=h}catch(n){}}function W(){let h=e("#btfw-airplay");if(!h)return;let k=F();if(!M(k)){h.style.display="none",D();return}h.style.display="",$(k)}function K(h){if(!(h!=null&&h.right)||!(h!=null&&h.left))return;let k=[];document.querySelector("#fullscreenbtn")||k.push({id:"btfw-fullscreen",icon:"fa fa-expand",tooltip:"Fullscreen",action:J,section:"right"}),k.push({id:"btfw-airplay",icon:"fa fa-television",tooltip:"AirPlay",action:ne,section:"right"}),k.forEach(n=>{let p=document.querySelector(`#${n.id}`),C=n.section==="left"?h.left:h.right;if(p)C&&p.parentElement!==C&&C.appendChild(p);else{p=document.createElement("button"),p.id=n.id,p.className="btfw-vo-btn";let N=document.createElement("i");N.className=n.icon,p.appendChild(N),p.title=n.tooltip,p.addEventListener("click",n.action),(C||h.right).appendChild(p)}}),W()}function X(h){let k=h==null?void 0:h.right;k&&t.forEach(n=>{let p=document.querySelector(n);if(!p)return;if(p.dataset.btfwOverlay==="1"){p.parentElement!==k&&k.appendChild(p);return}let C=document.createElement("span");C.hidden=!0,C.setAttribute("data-btfw-ph",n);try{p.insertAdjacentElement("afterend",C)}catch(N){}if(p.classList.add("btfw-vo-adopted"),p.dataset.btfwOverlay="1",p.id==="mediarefresh"){let N=p.onclick;p.onclick=B=>{B.preventDefault();let z=!!(B&&B.isTrusted);G(()=>{if(typeof N=="function")try{return N.call(p,B),!0}catch(U){console.warn("[video-overlay] native refresh handler failed:",U)}return!1},{isUserAction:z})}}k.appendChild(p)})}function j(){try{if(window.socket)return socket.emit("playerReady"),!0}catch(h){console.warn("[video-overlay] Media refresh failed:",h)}return!1}function G(h,k={}){let{isUserAction:n=!1}=k,p=Date.now();if(r&&p-r>s&&(l=P,u=0),p<f){let U=Math.ceil((f-p)/1e3);return Y(n?`Refresh available in ${U}s`:`Auto refresh paused. Next attempt in ${U}s`,"warning"),!1}let C=n?A:l;if(r&&p-r<C){let U=C-(p-r),oe=Math.ceil(U/1e3);return f=p+U,Y(n?`Refresh available in ${oe}s`:`Auto refresh paused. Next attempt in ${oe}s`,"warning"),!1}if(u++,u>=10)return f=p+3e4,u=0,Y("Refresh limit reached. 30s cooldown active.","error"),!1;let N=n?6e3:Math.max(12e3,l+2e3);setTimeout(()=>{u>0&&u--},N);let B=!1;if(typeof h=="function")try{B=h()===!0}catch(U){console.warn("[video-overlay] Refresh handler error:",U)}return B||(B=j()),r=Date.now(),n?l=P:l=Math.min(c,Math.max(P,Math.round(l*(B?1.25:1.5)))),f=Math.max(f,r+(n?A:l)),!n&&B?Y(`Auto refresh sent. Next attempt in ${Math.ceil(l/1e3)}s`,"info"):Y(B?"Media refreshed":"Unable to refresh media",B?"success":"error"),B}function J(){let h=e("#videowrap");h&&(document.fullscreenElement?document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen&&document.mozCancelFullScreen():h.requestFullscreen?h.requestFullscreen():h.webkitRequestFullscreen?h.webkitRequestFullscreen():h.mozRequestFullScreen&&h.mozRequestFullScreen())}function te(h,k=!0){if(!h||!M(h))return!1;if(h.setAttribute("airplay","allow"),h.setAttribute("x-webkit-airplay","allow"),k&&typeof h.webkitShowPlaybackTargetPicker=="function")try{h.webkitShowPlaybackTargetPicker()}catch(n){console.warn("[video-overlay] AirPlay picker failed:",n)}return W(),!0}function Q(){if(!(v||!window.socket)){v=!0;try{socket.on("changeMedia",()=>{setTimeout(()=>{let h=F();h&&(te(h,!1),$(h)),W()},1e3)})}catch(h){console.warn("[video-overlay] Failed to attach AirPlay listener:",h)}}}function ne(){let h=F();return M(h)?te(h)?(Y("AirPlay enabled","success"),Q(),!0):(Y("AirPlay not available","warning"),!1):(W(),Y("AirPlay not available","warning"),!1)}function Y(h,k="info"){let n=document.getElementById("btfw-notification");n||(n=document.createElement("div"),n.id="btfw-notification",n.className="btfw-notification",document.body.appendChild(n)),n.textContent=h,n.className=`btfw-notification btfw-notification--${k} btfw-notification--show`,clearTimeout(n._hideTimer),n._hideTimer=setTimeout(()=>{n.classList.remove("btfw-notification--show")},3e3)}function ie(){w(),y();let h=[e("#videowrap"),e("#rightcontrols"),e("#leftcontrols"),document.body].filter(Boolean),k=new MutationObserver(()=>y());h.forEach(n=>k.observe(n,{childList:!0,subtree:!0}));try{window.socket&&typeof socket.on=="function"&&socket.on("changeMedia",()=>{setTimeout(()=>y(),0)})}catch(n){}}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ie):ie(),{name:"feature:videoOverlay",toggleFullscreen:J,enableAirplay:ne}});function Ce(e,t){let d=t==null?"":String(t),a=e==null?"":String(e),m=d.replace(/^\uFEFF/,"");if(!a.toLowerCase().endsWith(".srt")&&m.startsWith("WEBVTT"))return d;let x=m.replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim()+`
`;return x=x.replace(/^\d+\s*$\n/gm,""),x=x.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g,"$1.$2"),x=x.replace(/(\d{2}:\d{2}:\d{2}\.\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}\.\d{3})/g,"$1 --> $2"),`WEBVTT

`+x}var Me="btfw-vo-subs",Ae="btfw-vo-subs-input",Xe="btfw-vo-left",Ze="data-btfw-local-subs",ue=null,ae=null,Le=0;window.BTFW.define("feature:local-subs",[],async()=>{function e(c,s){let l=window.BTFW_notify,v=l==null?void 0:l[c];if(typeof v!="function")return;let E=document.createElement("span");E.textContent=s,v({title:"Subtitles",html:E.outerHTML,timeout:c==="error"?5200:2600})}function t(){let c=document.querySelector("#videowrap video");return c instanceof HTMLVideoElement?c:null}function d(c){let s=c.closest(".video-js"),l=s==null?void 0:s.player;if(!l&&(s!=null&&s.id)){let E=window.videojs;try{l=typeof(E==null?void 0:E.getPlayer)=="function"?E.getPlayer(s.id):null}catch(w){l=null}}let v=l;return v&&typeof v.addRemoteTextTrack=="function"&&typeof v.textTracks=="function"?v:null}function a(){if(ae){try{ae.remove()}catch(c){}ae=null}ue&&(URL.revokeObjectURL(ue),ue=null)}function m(c,s){for(let l=0;l<s.length;l++){let v=s[l];!v||v.kind!=="subtitles"&&v.kind!=="captions"||(v.mode=v===c?"showing":"disabled")}c.mode="showing"}function x(c,s){let l=c.track;m(l,s());let v=()=>{(ae==null?void 0:ae.track)===l&&(l.mode="disabled",m(l,s()))};c.readyState===2?v():c.addEventListener("load",v)}function i(c,s,l){let v=d(c);if(v){let w=v.addRemoteTextTrack({kind:"subtitles",src:s,label:l,srclang:"en",default:!0},!0);return!w||!w.track?!1:(ae={track:w.track,remove:()=>v.removeRemoteTextTrack(w)},x(w,()=>v.textTracks()),!0)}let E=document.createElement("track");return E.kind="subtitles",E.label=l,E.srclang="en",E.src=s,E.default=!0,E.setAttribute(Ze,"1"),c.appendChild(E),ae={track:E.track,remove:()=>E.remove()},x(E,()=>c.textTracks),!0}async function u(c){let s=t();if(!s){e("error","Local subtitles only work with direct video files.");return}try{let l=Ce(c.name,await c.text());a(),ue=URL.createObjectURL(new Blob([l],{type:"text/vtt"}));let v=c.name.replace(/\.[^.]+$/,"")||"Local";if(!i(s,ue,v))throw new Error("Player rejected the subtitle track");e("success",`Loaded ${c.name}`)}catch(l){console.error("[local-subs]",l),a(),e("error","Could not load that subtitle file.")}}function f(){let c=document.getElementById(Ae);c||(c=document.createElement("input"),c.type="file",c.id=Ae,c.accept=".vtt,.srt,text/vtt",c.hidden=!0,c.addEventListener("change",()=>{var l;let s=(l=c==null?void 0:c.files)==null?void 0:l[0];c&&(c.value=""),s&&u(s)}),document.body.appendChild(c)),c.click()}function r(){let c=document.getElementById(Xe);if(!c)return;let s=document.getElementById(Me);if(!s){s=document.createElement("button"),s.id=Me,s.setAttribute("type","button"),s.className="btfw-vo-btn",s.title="Load your own subtitles (.vtt/.srt)",s.setAttribute("aria-label","Load your own subtitles");let l=document.createElement("i");l.className="fa fa-cc",l.setAttribute("aria-hidden","true"),s.appendChild(l),s.addEventListener("click",v=>{v.preventDefault(),f()})}s.parentElement!==c&&c.insertBefore(s,c.firstChild),s.style.display=t()?"":"none"}function A(){window.clearTimeout(Le),Le=window.setTimeout(r,50)}function P(){r();let c=document.body;c&&c.dataset.btfwLocalSubsObs!=="1"&&(c.dataset.btfwLocalSubsObs="1",new MutationObserver(A).observe(c,{childList:!0,subtree:!0}));let s=window.socket;s&&typeof s.on=="function"&&s.on("changeMedia",()=>{a(),A()})}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P,{once:!0}):P(),{name:"feature:local-subs"}});var Ne="https://audio-proxy-engine.ianbryanz.workers.dev/?url=";function ye(){return window.__btfwMediaSourceNodes||(window.__btfwMediaSourceNodes=new WeakMap),window.__btfwMediaSourceNodes}function me(){return Date.now()}var Ie=window.BTFW_AUDIO={audioContext:null,sourceNode:null,_sourceMediaElement:null,compressorNode:null,gainNode:null,splitterNode:null,monoMixGain:null,mergerNode:null,player:null,_sourceObserver:null,originalSrc:null,proxiedSrc:null,isProxied:!1,boostEnabled:!1,normalizationEnabled:!1,monoEnabled:!1,get CORS_PROXY(){var t,d,a;let e=typeof window!="undefined"&&(((t=window.BTFW_CONFIG)==null?void 0:t.corsVideoProxy)||((a=(d=window.BTFW_CONFIG)==null?void 0:d.integrations)==null?void 0:a.corsVideoProxy));if(typeof e=="string"&&e.trim()){let m=e.trim();if(m.includes("?"))return m;let x=m.endsWith("/")?"":"/";return`${m}${x}?url=`}return Ne},BOOST_MULTIPLIER:2.5,currentNormPreset:"youtube",_watchdogInterval:null,_mutationObserver:null,_watchdogPlayerHandlers:null,_visibilityHandler:null,_lastKnownSrc:null,_lastInternalSrcSetAt:0,_lastAutoReapplyAt:0,_rebuildInFlight:null,NORM_PRESETS:{gentle:{threshold:-12,knee:20,ratio:6,attack:.01,release:.5,label:"Gentle"},youtube:{threshold:-24,knee:30,ratio:12,attack:.003,release:.25,label:"YouTube"},aggressive:{threshold:-50,knee:40,ratio:12,attack:.001,release:.25,label:"Aggressive"}},_getCorsProxyOrigin(){try{return new URL(this.CORS_PROXY).origin.toLowerCase()}catch(e){try{return new URL(Ne).origin.toLowerCase()}catch(t){return""}}},_isTrusted(e){if(!e)return!1;if(String(e).includes(this.CORS_PROXY))return!0;try{let t=new URL(e),d=t.origin.toLowerCase(),a=this._getCorsProxyOrigin();return a&&d===a?!0:/^vidprox\./i.test(t.hostname)}catch(t){return!1}},_unwrapProxiedUrl(e){if(!e||!this._isTrusted(e))return e;try{return new URL(e).searchParams.get("url")||e}catch(t){return e}},_markInternalSrcSet(){this._lastInternalSrcSetAt=me()},_isInsideInternalWindow(){return me()-this._lastInternalSrcSetAt<=2e3},_shouldForceProxy(){return this.boostEnabled||this.normalizationEnabled||this.monoEnabled},_hasAnonymousCrossOrigin(){let e=this._getMediaElement();return e?e.crossOrigin==="anonymous"||e.getAttribute("crossorigin")==="anonymous":!1},_ensureAnonymousCrossOrigin(){var t;if(this._hasAnonymousCrossOrigin())return!1;let e=this._readCurrentSrc();if(e&&!this._isTrusted(e))return!1;try{return(t=this.player)==null||t.crossOrigin("anonymous"),!0}catch(d){return!1}},_clearMediaElementForCorsSwap(){let e=this._getMediaElement();if(e)try{for(e.removeAttribute("src"),e.removeAttribute("crossorigin");e.firstChild;)e.removeChild(e.firstChild);e.load()}catch(t){}},_same(e,t){return String(e||"")===String(t||"")},_readCurrentSrc(){var e,t,d;try{let a=((t=(e=this.player)==null?void 0:e.currentSrc)==null?void 0:t.call(e))||"";if(a)return a}catch(a){}return((d=this._getMediaElement())==null?void 0:d.currentSrc)||""},_getMediaElement(){var d;let e=(d=this.player)==null?void 0:d.tech_;if(e){try{let a=typeof e.el=="function"?e.el():null;if(a instanceof HTMLMediaElement&&a.isConnected)return a}catch(a){}if(e.el_ instanceof HTMLMediaElement&&e.el_.isConnected)return e.el_}let t=document.querySelector("#ytapiplayer video, #videowrap .video-js .vjs-tech");return t instanceof HTMLMediaElement&&t.isConnected?t:null},_hasIframeOnlyMedia(){return this._getMediaElement()?!1:!!document.querySelector("#ytapiplayer iframe")},disconnectChain(){if(this.sourceNode)try{this.sourceNode.disconnect()}catch(e){}if(this.compressorNode){try{this.compressorNode.disconnect()}catch(e){}this.compressorNode=null}if(this.gainNode){try{this.gainNode.disconnect()}catch(e){}this.gainNode=null}if(this.splitterNode){try{this.splitterNode.disconnect()}catch(e){}this.splitterNode=null}if(this.monoMixGain){try{this.monoMixGain.disconnect()}catch(e){}this.monoMixGain=null}if(this.mergerNode){try{this.mergerNode.disconnect()}catch(e){}this.mergerNode=null}},resetMediaBinding(){var t,d;this.disconnectChain();let e=this._getMediaElement();if(e&&this._syncFromRegistry(e)){((t=this.audioContext)==null?void 0:t.state)==="running"&&this.audioContext.suspend().catch(()=>{});return}this.sourceNode=null,this._sourceMediaElement=null,((d=this.audioContext)==null?void 0:d.state)==="running"&&this.audioContext.suspend().catch(()=>{})},_swapVideoTechElement(e){var i;let t=(i=this.player)==null?void 0:i.tech_;if(!(t!=null&&t.el_)||t.el_!==e)return null;let d=e.parentNode;if(!d)return null;let a=e.tagName.toLowerCase()==="audio"?"audio":"video",m=document.createElement(a);m.className=e.className,e.id&&(m.id=e.id),m.setAttribute("playsinline",""),m.setAttribute("webkit-playsinline",""),m.classList.contains("vjs-tech")||m.classList.add("vjs-tech");let x=e.crossOrigin||e.getAttribute("crossorigin");return x&&(m.crossOrigin=x,m.setAttribute("crossorigin",x)),d.replaceChild(m,e),t.el_=m,delete e.__btfwSourceNode,m},_syncFromRegistry(e){let t=ye().get(e)||e.__btfwSourceNode||null;return t?(ye().set(e,t),this.sourceNode=t,this._sourceMediaElement=e,t.context instanceof AudioContext&&t.context.state!=="closed"&&(this.audioContext=t.context),t):null},_getOrCreateSourceNode(e){let t=ye(),d=t.get(e)||e.__btfwSourceNode||null;if(d)return t.set(e,d),this.sourceNode=d,this._sourceMediaElement=e,d.context instanceof AudioContext&&d.context.state!=="closed"&&(this.audioContext=d.context),d;if(this.sourceNode&&this._sourceMediaElement===e)return t.set(e,this.sourceNode),e.__btfwSourceNode=this.sourceNode,this.sourceNode;(!this.audioContext||this.audioContext.state==="closed")&&(this.audioContext=new AudioContext);let a;try{a=this.audioContext.createMediaElementSource(e)}catch(m){if(!(m instanceof DOMException)||m.name!=="InvalidStateError")throw m;let x=this._syncFromRegistry(e);if(x)return x;let i=this._swapVideoTechElement(e);if(!i)throw m;let u=this._readCurrentSrc();if(u&&this.player){this._markInternalSrcSet(),this.player.src({src:u,type:"video/mp4"});try{this.player.load()}catch(f){}}return this._getOrCreateSourceNode(i)}return t.set(e,a),e.__btfwSourceNode=a,this.sourceNode=a,this._sourceMediaElement=e,a},_connectPassthrough(){if(!this.sourceNode||!this.audioContext)return!1;try{this.sourceNode.disconnect()}catch(e){}try{return this.sourceNode.connect(this.audioContext.destination),!0}catch(e){return!1}},_clearCrossOriginAttribute(){var t,d;let e=this._getMediaElement();if(e)try{e.crossOrigin=null,e.removeAttribute("crossorigin")}catch(a){}try{(d=(t=this.player)==null?void 0:t.crossOrigin)==null||d.call(t,null)}catch(a){}},cleanup(){this.disconnectChain();let e=this._getMediaElement();e&&(e.disableRemotePlayback=!1),this._connectPassthrough()||(this.sourceNode=null,this._sourceMediaElement=null,this.audioContext&&this.audioContext.state==="running"&&this.audioContext.suspend().catch(()=>{})),this.stopWatchdog()},async _disableAllProcessing(){this.cleanup();let e=this._readCurrentSrc();return this.sourceNode&&e&&!this._isTrusted(e)&&(await this.ensureProxy(),this._connectPassthrough()),!0},_restorePlayerSrc(e,{currentTime:t=0,wasPlaying:d=!1,clearCrossOrigin:a=!1}={}){if(!this.player||!e)return Promise.resolve(!1);let m=this.player;try{this.player.pause()}catch(x){}a&&this._clearCrossOriginAttribute(),this._markInternalSrcSet(),this.player.src({src:e,type:"video/mp4"});try{this.player.load()}catch(x){}return new Promise(x=>{let i=!1,u=()=>{if(i)return;i=!0;try{m.off("canplay",f)}catch(A){}try{m.off("loadeddata",f)}catch(A){}try{m.currentTime(t)}catch(A){}let r=d?m.play():Promise.resolve();Promise.resolve(r).catch(()=>{}).finally(()=>x(!0))},f=()=>u();try{m.one("canplay",f)}catch(r){try{m.on("canplay",f)}catch(A){}}try{m.one("loadeddata",f)}catch(r){}typeof m.ready=="function"&&m.ready(()=>{try{typeof m.readyState=="function"&&m.readyState()>=2&&u()}catch(r){}}),setTimeout(u,5e3)})},startWatchdog(){if(!this.player)return;let e=this.player;this.stopWatchdog();let t=this._getMediaElement();if(t&&typeof MutationObserver!="undefined"){this._mutationObserver=new MutationObserver(()=>{this._checkAndReapply("mutation")}),this._mutationObserver.observe(t,{attributes:!0,attributeFilter:["src","crossorigin"]});let d=new MutationObserver(()=>{this._checkAndReapply("sources")});d.observe(t,{childList:!0,subtree:!0}),this._sourceObserver=d}if(!this._watchdogPlayerHandlers){this._watchdogPlayerHandlers={sourceset:()=>this._checkAndReapply("sourceset"),loadstart:()=>this._checkAndReapply("loadstart"),loadedmetadata:()=>this._checkAndReapply("loadedmetadata"),stalled:()=>this._checkAndReapply("stalled"),error:()=>this._checkAndReapply("error")};try{Object.entries(this._watchdogPlayerHandlers).forEach(([d,a])=>{e.on(d,a)})}catch(d){}}(typeof document=="undefined"||!document.hidden)&&this._startWatchdogInterval(),!this._visibilityHandler&&typeof document!="undefined"&&(this._visibilityHandler=()=>this._onVisibilityChange(),document.addEventListener("visibilitychange",this._visibilityHandler)),this._lastKnownSrc=this._readCurrentSrc()},_startWatchdogInterval(){this._watchdogInterval||(this._watchdogInterval=setInterval(()=>this._checkAndReapply("interval"),800))},_stopWatchdogInterval(){this._watchdogInterval&&(clearInterval(this._watchdogInterval),this._watchdogInterval=null)},_onVisibilityChange(){typeof document!="undefined"&&(document.hidden?this._stopWatchdogInterval():this.player&&(this._startWatchdogInterval(),this._checkAndReapply("visibility-restore")))},stopWatchdog(){var t;this._stopWatchdogInterval();let e=this.player;if(this._mutationObserver){try{this._mutationObserver.disconnect()}catch(d){}try{(t=this._sourceObserver)==null||t.disconnect()}catch(d){}this._sourceObserver=null,this._mutationObserver=null}if(e&&this._watchdogPlayerHandlers){try{Object.entries(this._watchdogPlayerHandlers).forEach(([d,a])=>{e.off(d,a)})}catch(d){}this._watchdogPlayerHandlers=null}this._visibilityHandler&&typeof document!="undefined"&&(document.removeEventListener("visibilitychange",this._visibilityHandler),this._visibilityHandler=null)},_checkAndReapply(e){if(!this.player)return;let t=this._readCurrentSrc();if(t&&(this._lastKnownSrc=t,!this._isInsideInternalWindow())){if(this._isTrusted(t)){this.isProxied=!0,this.proxiedSrc=t,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(t)),this._shouldForceProxy()&&this._ensureAnonymousCrossOrigin();return}if(this._shouldForceProxy()){if(me()-this._lastAutoReapplyAt<800)return;this._lastAutoReapplyAt=me(),this._forceProxyPreservingState(t)}}},async _forceProxyPreservingState(e){if(!this.player)return!1;let t=this.player,d=t.currentTime(),a=!t.paused();if(this._isTrusted(e))return this.isProxied=!0,this.proxiedSrc=e,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(e)),this._ensureAnonymousCrossOrigin(),!0;this.originalSrc=this._unwrapProxiedUrl(e)||e,this.proxiedSrc=this.CORS_PROXY+encodeURIComponent(this.originalSrc);try{this.player.pause()}catch(m){}this._markInternalSrcSet(),this._clearMediaElementForCorsSwap();try{this.player.crossOrigin("anonymous")}catch(m){}this._markInternalSrcSet(),this.player.src({src:this.proxiedSrc,type:"video/mp4"});try{this.player.load()}catch(m){}return new Promise(m=>{let x=!1,i=()=>{if(!x){x=!0;try{t.off("canplay",u)}catch(f){}try{t.off("loadeddata",u)}catch(f){}try{t.currentTime(d)}catch(f){}this.isProxied=!0,a&&t.play().catch(()=>{}),m(!0)}},u=()=>i();try{t.one("canplay",u)}catch(f){try{t.on("canplay",u)}catch(r){}}try{t.one("loadeddata",u)}catch(f){}typeof t.ready=="function"&&t.ready(()=>{try{typeof t.readyState=="function"&&t.readyState()>=2&&i()}catch(f){}}),setTimeout(i,5e3)})},async ensureProxy(){if(!this.player)return!1;let e=this.player,t=this._readCurrentSrc();if(!t)return!1;if(this._isTrusted(t)){if(this.isProxied=!0,this.proxiedSrc=t,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(t)),this._hasAnonymousCrossOrigin())return!0;let d=e.currentTime(),a=!e.paused();try{e.pause()}catch(m){}this._ensureAnonymousCrossOrigin(),this._markInternalSrcSet(),e.src({src:t,type:"video/mp4"});try{e.load()}catch(m){}return new Promise(m=>{e.ready(()=>{try{e.currentTime(d)}catch(x){}a&&e.play().catch(()=>{}),m(!0)})})}return await this._forceProxyPreservingState(t),!0},async rebuildAudioChain(){if(this._rebuildInFlight)return this._rebuildInFlight;this._rebuildInFlight=this._rebuildAudioChainImpl();try{return await this._rebuildInFlight}finally{this._rebuildInFlight=null}},async _rebuildAudioChainImpl(){var t,d;if(!this.player)return console.error("[BTFW_AUDIO] Player not ready"),!1;if(this._shouldForceProxy()){let a=this._readCurrentSrc();if(this._isTrusted(a))this._ensureAnonymousCrossOrigin();else if(!await this.ensureProxy()||!this._isTrusted(this._readCurrentSrc()))return console.error("[BTFW_AUDIO] Proxy required but currentSrc is not CORS-safe"),!1}if(!this.boostEnabled&&!this.normalizationEnabled&&!this.monoEnabled)return!0;this.disconnectChain();let e=this._getMediaElement();if(!e)return console.error("[BTFW_AUDIO] No HTMLMediaElement for Web Audio"),!1;try{((t=this.audioContext)==null?void 0:t.state)==="suspended"&&await this.audioContext.resume().catch(()=>{}),e.disableRemotePlayback=!0;let a=this._getOrCreateSourceNode(e),m=this.audioContext;if(!m)return!1;let x=a;if(this.normalizationEnabled){this.compressorNode=m.createDynamicsCompressor();let i=(d=this.NORM_PRESETS[this.currentNormPreset])!=null?d:this.NORM_PRESETS.youtube;this.compressorNode.threshold.setValueAtTime(i.threshold,m.currentTime),this.compressorNode.knee.setValueAtTime(i.knee,m.currentTime),this.compressorNode.ratio.setValueAtTime(i.ratio,m.currentTime),this.compressorNode.attack.setValueAtTime(i.attack,m.currentTime),this.compressorNode.release.setValueAtTime(i.release,m.currentTime),x.connect(this.compressorNode),x=this.compressorNode}return this.monoEnabled&&(this.splitterNode=m.createChannelSplitter(2),this.monoMixGain=m.createGain(),this.monoMixGain.gain.value=.5,this.mergerNode=m.createChannelMerger(2),x.connect(this.splitterNode),this.splitterNode.connect(this.monoMixGain,0),this.splitterNode.connect(this.monoMixGain,1),this.monoMixGain.connect(this.mergerNode,0,0),this.monoMixGain.connect(this.mergerNode,0,1),x=this.mergerNode),this.boostEnabled&&(this.gainNode=m.createGain(),this.gainNode.gain.value=this.BOOST_MULTIPLIER,x.connect(this.gainNode),x=this.gainNode),x.connect(m.destination),this.startWatchdog(),console.log("[BTFW_AUDIO] Chain rebuilt:",{normalization:this.normalizationEnabled,boost:this.boostEnabled,mono:this.monoEnabled,proxied:this.isProxied}),!0}catch(a){return console.error("[BTFW_AUDIO] Error building audio chain:",a),this.disconnectChain(),!1}},async enableBoost(){return this.boostEnabled=!0,await this.rebuildAudioChain()},async disableBoost(){if(this.boostEnabled=!1,this.normalizationEnabled||this.monoEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()},async enableNormalization(){return this.normalizationEnabled=!0,await this.rebuildAudioChain()},async setNormPreset(e){return this.NORM_PRESETS[e]?(this.currentNormPreset=e,this.normalizationEnabled?await this.rebuildAudioChain():!0):!1},async setBoostMultiplier(e){return this.BOOST_MULTIPLIER=e,this.boostEnabled?await this.rebuildAudioChain():!0},async disableNormalization(){if(this.normalizationEnabled=!1,this.boostEnabled||this.monoEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()},async enableMono(){return this.monoEnabled=!0,await this.rebuildAudioChain()},async disableMono(){if(this.monoEnabled=!1,this.boostEnabled||this.normalizationEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()}};(function(){"use strict";let e=typeof HTMLElement!="undefined"&&Object.hasOwn(HTMLElement.prototype,"popover"),t=typeof CSS!="undefined"&&typeof CSS.supports=="function"&&CSS.supports("position-anchor: --btfw-anchor-probe"),d="--btfw-boost-anchor",a="--btfw-norm-anchor";function m(i,u,f){if(t&&f){u.style.setProperty("anchor-name",f),i.style.setProperty("position-anchor",f),i.style.setProperty("top","anchor(bottom)"),i.style.setProperty("left","anchor(left)");return}let r=u.getBoundingClientRect();i.style.left=r.left+"px",i.style.top=r.bottom+"px"}function x(i){window.BTFW&&typeof BTFW.define=="function"?i():setTimeout(()=>x(i),0)}x(function(){BTFW.define("feature:audio",[],async()=>{let i=(b,I=document)=>I.querySelector(b),u=Ie,f=null,r=null,A=null,P=!1,c=!1,s=!1,l=null,v=null,E=null,w=null,L=[{multiplier:1.5,label:"150%"},{multiplier:2.5,label:"250%"},{multiplier:3.5,label:"350%"}];function y(b){f&&(b?(f.classList.add("active"),f.style.background="rgba(46, 213, 115, 0.3)",f.style.borderColor="#2ed573",f.style.color="#2ed573",f.style.boxShadow="0 0 12px rgba(46, 213, 115, 0.6)"):(f.classList.remove("active"),f.style.background="",f.style.borderColor="",f.style.color="",f.style.boxShadow=""))}function S(b,I="info"){let _=i("#btfw-audioboost-toast");_||(_=document.createElement("div"),_.id="btfw-audioboost-toast",_.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${I==="success"?"rgba(46, 213, 115, 0.9)":"rgba(235, 77, 75, 0.9)"};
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
          `,document.body.appendChild(_)),_.textContent=b,_.style.background=I==="success"?"rgba(46, 213, 115, 0.9)":"rgba(235, 77, 75, 0.9)",_.style.opacity="1",setTimeout(()=>{_.style.opacity="0"},2e3)}async function O(){if(await u.enableBoost()){P=!0;let I=Math.round(u.BOOST_MULTIPLIER*100);S(`Boosted by ${I}%`,"success"),y(!0)}else{let I=u._hasIframeOnlyMedia()?"Audio boost requires direct video playback":"Failed to activate boost";S(I,"error")}}async function F(){await u.disableBoost(),P=!1,y(!1)}function M(b){r&&(b?(r.classList.add("active"),r.style.background="rgba(52, 152, 219, 0.3)",r.style.borderColor="#3498db",r.style.color="#3498db",r.style.boxShadow="0 0 12px rgba(52, 152, 219, 0.6)"):(r.classList.remove("active"),r.style.background="",r.style.borderColor="",r.style.color="",r.style.boxShadow=""))}function D(b,I="info"){let _=i("#btfw-audionorm-toast");_||(_=document.createElement("div"),_.id="btfw-audionorm-toast",_.style.cssText=`
            position: fixed;
            top: 70px;
            right: 20px;
            background: ${I==="success"?"rgba(52, 152, 219, 0.9)":"rgba(235, 77, 75, 0.9)"};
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
          `,document.body.appendChild(_)),_.textContent=b,_.style.background=I==="success"?"rgba(52, 152, 219, 0.9)":"rgba(235, 77, 75, 0.9)",_.style.opacity="1",setTimeout(()=>{_.style.opacity="0"},2e3)}async function $(){if(await u.enableNormalization())c=!0,D("Normalization enabled","success"),M(!0);else{let I=u._hasIframeOnlyMedia()?"Audio normalization requires direct video playback":"Failed to activate";D(I,"error")}}async function W(){await u.disableNormalization(),c=!1,M(!1)}function K(b){A&&(b?(A.classList.add("active"),A.style.background="rgba(155, 89, 182, 0.3)",A.style.borderColor="#9b59b6",A.style.color="#9b59b6",A.style.boxShadow="0 0 12px rgba(155, 89, 182, 0.6)"):(A.classList.remove("active"),A.style.background="",A.style.borderColor="",A.style.color="",A.style.boxShadow=""))}function X(b,I="info"){let _=i("#btfw-mono-toast");_||(_=document.createElement("div"),_.id="btfw-mono-toast",_.style.cssText=`
            position: fixed;
            top: 120px;
            right: 20px;
            background: ${I==="success"?"rgba(155, 89, 182, 0.9)":"rgba(235, 77, 75, 0.9)"};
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
          `,document.body.appendChild(_)),_.textContent=b,_.style.background=I==="success"?"rgba(155, 89, 182, 0.9)":"rgba(235, 77, 75, 0.9)",_.style.opacity="1",setTimeout(()=>{_.style.opacity="0"},2e3)}async function j(){if(await u.enableMono())s=!0,X("Stereo audio enabled","success"),K(!0);else{let I=u._hasIframeOnlyMedia()?"Mono audio requires direct video playback":"Failed to activate";X(I,"error")}}async function G(){await u.disableMono(),s=!1,K(!1)}function J(){let b=document.createElement("button");b.id="btfw-vo-audioboost",b.className="btn btn-sm btn-default btfw-vo-adopted";let I=Math.round(u.BOOST_MULTIPLIER*100);b.title=`Toggle Audio Boost (${I}%)`,b.setAttribute("data-btfw-overlay","1");let _=document.createElement("i");return _.className="fa fa-bullhorn",b.appendChild(_),b.addEventListener("click",()=>{u.boostEnabled?F():O()}),b.addEventListener("mouseenter",()=>{E&&(clearTimeout(E),E=null),Y()}),b.addEventListener("mouseleave",()=>{E=setTimeout(()=>ie(),150)}),b}function te(){let b=document.createElement("button");b.id="btfw-vo-audionorm",b.className="btn btn-sm btn-default btfw-vo-adopted";let I=u.NORM_PRESETS[u.currentNormPreset].label;b.title=`Toggle Audio Normalization (${I})`,b.setAttribute("data-btfw-overlay","1");let _=document.createElement("i");return _.className="fa fa-sliders",b.appendChild(_),b.addEventListener("click",()=>{u.normalizationEnabled?W():$()}),b.addEventListener("mouseenter",()=>{w&&(clearTimeout(w),w=null),n()}),b.addEventListener("mouseleave",()=>{w=setTimeout(()=>p(),150)}),b}function Q(){let b=document.createElement("button");b.id="btfw-vo-mono",b.className="btn btn-sm btn-default btfw-vo-adopted",b.title="Toggle Mono Audio (mix both channels to stereo)",b.setAttribute("data-btfw-overlay","1");let I=document.createElement("i");return I.className="fa fa-headphones",b.appendChild(I),b.addEventListener("click",()=>{u.monoEnabled?G():j()}),b}function ne(){if(l)return l;let b=document.createElement("div");return b.id="btfw-boost-context-menu",e&&(b.popover="auto"),b.style.cssText=`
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
        `,L.forEach(I=>{let _=document.createElement("button");_.className="btfw-context-item",_.textContent=I.label,_.style.cssText=`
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
          `,u.BOOST_MULTIPLIER===I.multiplier&&(_.style.background="rgba(46, 213, 115, 0.2)",_.style.color="#2ed573"),_.addEventListener("mouseenter",()=>{u.BOOST_MULTIPLIER!==I.multiplier&&(_.style.background="rgba(109, 77, 246, 0.2)")}),_.addEventListener("mouseleave",()=>{u.BOOST_MULTIPLIER!==I.multiplier&&(_.style.background="transparent")}),_.addEventListener("click",async()=>{if(await u.setBoostMultiplier(I.multiplier),h(),f){let o=Math.round(I.multiplier*100);f.title=`Toggle Audio Boost (${o}%)`}u.boostEnabled&&S(`Boost set to ${I.label}`,"success")}),b.appendChild(_)}),b.addEventListener("mouseenter",()=>{E&&(clearTimeout(E),E=null)}),b.addEventListener("mouseleave",()=>{E=setTimeout(()=>ie(),100)}),document.body.appendChild(b),l=b,b}function Y(){if(!f)return;let b=ne();m(b,f,d),e?b.matches(":popover-open")||b.showPopover():b.style.display="block"}function ie(){l&&(e?l.matches(":popover-open")&&l.hidePopover():l.style.display="none")}function h(){if(!l)return;l.querySelectorAll(".btfw-context-item").forEach((I,_)=>{let o=L[_];u.BOOST_MULTIPLIER===o.multiplier?(I.style.background="rgba(46, 213, 115, 0.2)",I.style.color="#2ed573"):(I.style.background="transparent",I.style.color="#e0e0e0")})}function k(){if(v)return v;let b=document.createElement("div");return b.id="btfw-norm-context-menu",e&&(b.popover="auto"),b.style.cssText=`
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
        `,Object.keys(u.NORM_PRESETS).forEach(I=>{let _=u.NORM_PRESETS[I],o=document.createElement("button");o.className="btfw-context-item",o.textContent=_.label,o.style.cssText=`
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
          `,u.currentNormPreset===I&&(o.style.background="rgba(52, 152, 219, 0.2)",o.style.color="#3498db"),o.addEventListener("mouseenter",()=>{u.currentNormPreset!==I&&(o.style.background="rgba(109, 77, 246, 0.2)")}),o.addEventListener("mouseleave",()=>{u.currentNormPreset!==I&&(o.style.background="transparent")}),o.addEventListener("click",async()=>{await u.setNormPreset(I),C(),r&&(r.title=`Toggle Audio Normalization (${_.label})`),u.normalizationEnabled&&D(`Preset: ${_.label}`,"success")}),b.appendChild(o)}),b.addEventListener("mouseenter",()=>{w&&(clearTimeout(w),w=null)}),b.addEventListener("mouseleave",()=>{w=setTimeout(()=>p(),100)}),document.body.appendChild(b),v=b,b}function n(){if(!r)return;let b=k();m(b,r,a),e?b.matches(":popover-open")||b.showPopover():b.style.display="block"}function p(){v&&(e?v.matches(":popover-open")&&v.hidePopover():v.style.display="none")}function C(){if(!v)return;let b=v.querySelectorAll(".btfw-context-item");Object.keys(u.NORM_PRESETS).forEach((I,_)=>{let o=b[_];u.currentNormPreset===I?(o.style.background="rgba(52, 152, 219, 0.2)",o.style.color="#3498db"):(o.style.background="transparent",o.style.color="#e0e0e0")})}function N(){let b=i("#btfw-vo-left");if(!b)return!1;let I=i("#btfw-vo-audioboost");I&&I.remove();let _=i("#btfw-vo-audionorm");_&&_.remove();let o=i("#btfw-vo-mono");return o&&o.remove(),f=J(),r=te(),A=Q(),b.appendChild(f),b.appendChild(r),b.appendChild(A),!0}function B(b,I=20){let _=I*500;de(()=>i("#btfw-vo-left")?!0:null,{timeoutMs:_}).then(()=>{N(),b()}).catch(()=>{N()&&b()})}function z(){Promise.all([de(()=>typeof videojs!="undefined"?videojs:null),ce("#ytapiplayer")]).then(([b])=>{u.player=b("ytapiplayer"),u.originalSrc=u._readCurrentSrc(),u.startWatchdog()}).catch(()=>{})}function U(){setTimeout(()=>{u.resetMediaBinding(),u.boostEnabled=!1,u.normalizationEnabled=!1,u.monoEnabled=!1,u.isProxied=!1,y(!1),M(!1),K(!1),z(),P&&setTimeout(()=>{O()},1200),c&&setTimeout(()=>{$()},1200),s&&setTimeout(()=>{j()},1200)},600)}function oe(){typeof socket=="undefined"||!socket.on||(socket.on("disconnect",()=>{}),socket.on("connect",()=>{setTimeout(()=>u._checkAndReapply("socket-connect"),500)}),socket.on("reconnect",()=>{setTimeout(()=>u._checkAndReapply("socket-reconnect"),500)}),socket.on("changeMedia",U))}function se(){B(()=>{z()}),oe()}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",se):se(),{name:"feature:audio",activate:O,deactivate:F,isActive:()=>u.boostEnabled,activateNormalization:$,deactivateNormalization:W,isNormalizationActive:()=>u.normalizationEnabled,activateMono:j,deactivateMono:G,isMonoActive:()=>u.monoEnabled}}),BTFW.define("feature:audioboost",["feature:audio"],async i=>i.init("feature:audio")),BTFW.define("feature:audio-boost",["feature:audio"],async i=>i.init("feature:audio")),BTFW.define("feature:audionorm",["feature:audio"],async i=>i.init("feature:audio")),BTFW.define("feature:monoaudio",["feature:audio"],async i=>i.init("feature:audio"))})})();var mt=Object.freeze({messagebuffer:"#messagebuffer",chatline:"#chatline",chatwrap:"#chatwrap",userlist:"#userlist",userlistItem:"#userlist li, #userlist .userlist_item, #userlist .user",videowrap:"#videowrap",pollwrap:"#pollwrap",motd:"#motd",motdwrap:"#motdwrap",chatMsg:".chat-msg, .message, [class*=message]",username:".username"}),we=Object.freeze({ready:"btfw:ready",layoutReady:"btfw:layoutReady",chatBarsReady:"btfw:chat:barsReady",themeSettingsApply:"btfw:themeSettings:apply",openThemeSettings:"btfw:openThemeSettings",layoutOrientation:"btfw:layout:orientation",layoutStackVisibility:"btfw:layout:stackVisibility",channelThemeTint:"btfw:channelThemeTint",chatAutoScrollChanged:"btfw:chat:autoScrollChanged",chatEmoteSizeChanged:"btfw:chat:emoteSizeChanged",chatMediaScaleChanged:"btfw:chat:mediaScaleChanged",chatImageHoverMagnifyChanged:"btfw:chat:imageHoverMagnifyChanged",chatGifAutoplayChanged:"btfw:chat:gifAutoplayChanged",chatJoinNoticesChanged:"btfw:chat:joinNoticesChanged",chatConnectionNoticesChanged:"btfw:chat:connectionNoticesChanged",movieInfoChanged:"btfw:movieInfo:changed",layoutChatSideChanged:"btfw:layout:chatSideChanged",themeSettingsOpen:"btfw:themeSettings:open"}),Re=Object.freeze({chatTextPx:"btfw:chat:textSize",avatarsMode:"btfw:chat:avatars",emoteSize:"btfw:chat:emoteSize",mediaScale:"btfw:chat:mediaScale",gifAutoplay:"btfw:chat:gifAutoplay",chatAutoScroll:"btfw:chat:autoScroll",imageHoverMagnify:"btfw:chat:imageHoverMagnify",chatJoinNotices:"btfw:chat:joinNotices",chatHideConnectionNotices:"btfw:chat:hideConnectionNotices",layoutSide:"btfw:layout:chatSide",chatIgnore:"btfw:chat:ignore",chatUnameColors:"btfw:chat:unameColors",movieInfoEnabled:"btfw:movieInfo:enabled"});var Je="1";function Pe(e=localStorage){try{return e.getItem(Re.movieInfoEnabled)===Je}catch(t){return!1}}function Oe(e,t=document){let d=a=>{let m=a.detail;e((m==null?void 0:m.enabled)===!0)};return t.addEventListener(we.movieInfoChanged,d),()=>t.removeEventListener(we.movieInfoChanged,d)}var Be=/\bS(\d{1,2})\s*[.\-_ ]?\s*E(\d{1,3})\b/i,Fe=/\b(\d{1,2})x(\d{1,3})\b/;function $e(e){let t=String(e!=null?e:""),d=t.match(Be);if(d)return{season:Number(d[1]),episode:Number(d[2])};let a=t.match(Fe);return a?{season:Number(a[1]),episode:Number(a[2])}:null}function He(e){return String(e!=null?e:"").replace(Be," ").replace(Fe," ").replace(/[\s\-_.:,(]+$/g,"").replace(/\s{2,}/g," ").trim()}BTFW.define("feature:movie-info",["util:tmdb-proxy","util:tmdb-id"],async({init:e})=>{let t=await e("util:tmdb-proxy"),d=await e("util:tmdb-id"),a="movie-info",m={CONTAINER_ID:"btfw-movie-header",TITLE_SELECTOR:"#currenttitle",TOPBAR_SELECTOR:".btfw-chat-topbar",ENABLE_BACKDROP:!0,ENABLE_RATING:!0,SHOW_SUMMARY:!0},x="btfw-movie-info-style",i={isInitialized:!1,header:null,currentTitle:"",hideTimer:null,initTimer:null,socketRetryTimer:null,cleanup:[]},u=0,f=!1;function r(o){typeof o=="function"&&i.cleanup.push(o)}function A(){for(;i.cleanup.length;){let o=i.cleanup.pop();try{o()}catch(g){}}i.header&&(i.header.remove(),i.header=null)}function P(){i.hideTimer&&(clearTimeout(i.hideTimer),i.hideTimer=null),i.initTimer&&(clearTimeout(i.initTimer),i.initTimer=null),i.socketRetryTimer&&(clearTimeout(i.socketRetryTimer),i.socketRetryTimer=null),u=0,i.currentTitle="",i.isInitialized=!1,A()}let c=()=>Pe();function s(){f||(f=!0,Oe(()=>E()),document.addEventListener("btfw:ready",()=>E()))}function l(o=0){i.initTimer&&(clearTimeout(i.initTimer),i.initTimer=null),i.initTimer=window.setTimeout(()=>{i.initTimer=null,c()&&v()},Math.max(0,o))}function v(){if(i.isInitialized)return;let o=document.querySelector(m.TOPBAR_SELECTOR);if(!o){l(500);return}try{w(o),I(),y(),i.isInitialized=!0,setTimeout(()=>{X(),j()},120)}catch(g){l(800)}}function E(){c()?i.isInitialized?(X(),setTimeout(j,80)):l(0):P()}function w(o){if(!o&&(o=document.querySelector(m.TOPBAR_SELECTOR),!o))throw new Error("Chat topbar not found");let g=document.getElementById(m.CONTAINER_ID);g&&g.remove();let T=document.createElement("div");T.id=m.CONTAINER_ID,T.className="btfw-movie-header hide",T.dataset.module=a,o.insertAdjacentElement("afterend",T),i.header=T}function L(){try{return window.socket||window.SOCKET||null}catch(o){return null}}function y(){S(),D(),M();let o=b(X,250);window.addEventListener("resize",o),r(()=>window.removeEventListener("resize",o))}function S(){O(),F()}function O(){let o=document.querySelector(m.TITLE_SELECTOR);if(o){let g=()=>W(),T=()=>K();o.addEventListener("mouseenter",g),o.addEventListener("mouseleave",T),r(()=>{o.removeEventListener("mouseenter",g),o.removeEventListener("mouseleave",T)})}else if(typeof MutationObserver=="function"){let g=new MutationObserver(()=>{document.querySelector(m.TITLE_SELECTOR)&&(g.disconnect(),O())});g.observe(document.body||document.documentElement,{childList:!0,subtree:!0}),r(()=>{try{g.disconnect()}catch(T){}})}}function F(){let o=i.header;if(!o)return;let g=()=>$(),T=()=>K();o.addEventListener("mouseenter",g),o.addEventListener("mouseleave",T),r(()=>{o.removeEventListener("mouseenter",g),o.removeEventListener("mouseleave",T)})}function M(){let o=()=>{!i.isInitialized||!i.currentTitle||G(i.currentTitle)};document.addEventListener(d.CHANGE_EVENT,o),r(()=>document.removeEventListener(d.CHANGE_EVENT,o))}function D(){let o=L();if(o&&typeof o.on=="function"){o.on("changeMedia",j),r(()=>{var g,T;try{(g=o.off)==null||g.call(o,"changeMedia",j)}catch(R){try{(T=o.removeListener)==null||T.call(o,"changeMedia",j)}catch(H){}}});return}de(()=>{if(!c())return null;let g=L();return g&&typeof g.on=="function"?g:null},{timeoutMs:1e4}).then(g=>{i.socketRetryTimer=null,g.on("changeMedia",j),r(()=>{var T,R;try{(T=g.off)==null||T.call(g,"changeMedia",j)}catch(H){try{(R=g.removeListener)==null||R.call(g,"changeMedia",j)}catch(q){}}})}).catch(()=>{i.socketRetryTimer=null}),r(()=>{i.socketRetryTimer&&(clearTimeout(i.socketRetryTimer),i.socketRetryTimer=null)})}function $(){i.hideTimer&&(clearTimeout(i.hideTimer),i.hideTimer=null)}function W(){$(),i.header&&(i.header.classList.remove("hide"),i.header.classList.add("show"))}function K(){$(),i.hideTimer=window.setTimeout(()=>{i.header&&(i.header.classList.remove("show"),i.header.classList.add("hide"),setTimeout(()=>{i.header&&i.header.classList.contains("hide")&&i.header.classList.remove("hide")},320))},300)}function X(){if(!i.header)return;let o=window.innerWidth<=768;i.header.classList.toggle("btfw-mobile",o)}async function j(){var R;if(!i.isInitialized)return;let o=document.querySelector(m.TITLE_SELECTOR),g=i.header;if(!o||!g)return;let T=((R=o.textContent)==null?void 0:R.trim())||"";if(!T){i.currentTitle="",B();return}T!==i.currentTitle&&(i.currentTitle=T,await G(T))}async function G(o){let g=++u;C();try{let T=await ie(o);if(g!==u)return;U(T)}catch(T){if(g!==u)return;t.isAvailable()||console.warn("[movie-info] TMDB proxy unavailable. Deploy movies-storage worker with TMDB_API_KEY."),N()}}function J(o){let g=["Extended","Director's Cut","Directors Cut","Unrated","Theatrical Cut"],T=o;return g.forEach(R=>{let H=new RegExp(`\\b${R}\\b`,"gi");T=T.replace(H,"")}),T.replace(/\s{2,}/g," ").trim()}function te(o,g){return{title:g,backdrop:o.backdrop_path?`https://image.tmdb.org/t/p/w1280${o.backdrop_path}`:null,poster:o.poster_path?`https://image.tmdb.org/t/p/w500${o.poster_path}`:null,summary:o.overview||"",rating:o.vote_average||0,releaseDate:o.release_date||o.first_air_date||"",voteCount:o.vote_count||0}}function Q(o){return{title:o,backdrop:null,poster:null,summary:"",rating:0,releaseDate:"",voteCount:0}}async function ne(o){var ee;let g=o.match(/(.+)\s*\((\d{4})\)/),T=g?g[1].trim():o,R=g?g[2]:"";R||(g=o.match(/(.+?)\s+(\d{4})\s*$/),g&&(T=g[1].trim(),R=g[2]));let H=J(T),q=await t.tmdbFetch("search/movie",{query:H,year:R});return((ee=q==null?void 0:q.results)==null?void 0:ee.length)>0?te(q.results[0],o):null}async function Y(o){let g=d.getRef();if(!g)return null;try{let T=null;if(g.kind==="imdb"){let R=await t.tmdbFetch(`find/${encodeURIComponent(g.id)}`,{external_source:"imdb_id",language:"en-US"});T=((R==null?void 0:R.movie_results)||[])[0]||((R==null?void 0:R.tv_results)||[])[0]||null}else T=await t.tmdbFetch(`${g.mediaType}/${encodeURIComponent(g.id)}`,{language:"en-US"});return!T||T.success===!1?null:te(T,o)}catch(T){return console.warn("[movie-info] Pinned TMDB ref lookup failed:",T),null}}async function ie(o){if(!t.isAvailable())throw new Error(t.MISSING_PROXY_MSG);let g=d.getRef(),T=(g==null?void 0:g.episode)||$e(o);if(T)return await p(o,T,g)||Q(o);let R=await ne(o);if(R)return R;let H=await Y(o);return H||Q(o)}function h(o,g,T){let R=`S${String(T.season).padStart(2,"0")}E${String(T.episode).padStart(2,"0")}`,H=o.still_path?`https://image.tmdb.org/t/p/w780${o.still_path}`:null;return{title:g,episodeLabel:o.name?`${R} \xB7 ${o.name}`:R,backdrop:H,poster:o.still_path?`https://image.tmdb.org/t/p/w500${o.still_path}`:null,summary:o.overview||"",rating:o.vote_average||0,releaseDate:o.air_date||"",voteCount:o.vote_count||0}}async function k(o){var g,T;if(o&&o.mediaType==="tv"){if(o.kind==="tmdb")return o.id;let R=await t.tmdbFetch(`find/${encodeURIComponent(o.id)}`,{external_source:"imdb_id",language:"en-US"});return(T=(g=((R==null?void 0:R.tv_results)||[])[0]||null)==null?void 0:g.id)!=null?T:null}return null}async function n(o){var R,H;let g=J(He(o));if(!g)return null;let T=await t.tmdbFetch("search/tv",{query:g,language:"en-US"});return(H=(R=((T==null?void 0:T.results)||[])[0])==null?void 0:R.id)!=null?H:null}async function p(o,g,T){try{let R=await k(T)||await n(o);if(!R)return null;let H=await t.tmdbFetch(`tv/${encodeURIComponent(R)}/season/${g.season}/episode/${g.episode}`,{language:"en-US"});return!H||H.success===!1||!H.id?null:h(H,o,g)}catch(R){return console.warn("[movie-info] Episode lookup failed:",R),null}}function C(){if(!i.header)return;z();let o=document.createElement("div");o.className="btfw-movie-content";let g=document.createElement("div");g.className="btfw-movie-loading";let T=document.createElement("i");T.className="fa fa-spinner fa-spin";let R=document.createElement("p");R.textContent="Loading movie information...",g.append(T,R),o.appendChild(g),i.header.replaceChildren(o)}function N(){if(!i.header)return;z();let o=document.createElement("div");o.className="btfw-movie-content";let g=document.createElement("div");g.className="btfw-movie-error";let T=document.createElement("i");T.className="fa fa-exclamation-triangle";let R=document.createElement("p");R.textContent="Unable to fetch movie information";let H=document.createElement("small");H.textContent="Check TMDB API key in Theme Settings",g.append(T,R,H),o.appendChild(g),i.header.replaceChildren(o)}function B(){if(!i.header)return;z();let o=document.createElement("div");o.className="btfw-movie-content";let g=document.createElement("p");g.textContent="No movie information available",o.appendChild(g),i.header.replaceChildren(o)}function z(){i.header&&(i.header.style.backgroundImage="",i.header.style.backgroundColor="")}function U(o){if(!i.header)return;i.header.replaceChildren(),m.ENABLE_BACKDROP&&o.backdrop?(i.header.style.backgroundImage=`url(${o.backdrop})`,i.header.style.backgroundSize="cover",i.header.style.backgroundPosition="center"):z();let g=document.createElement("div");g.className="btfw-movie-overlay",i.header.appendChild(g);let T=document.createElement("div");if(T.className="btfw-movie-content",i.header.appendChild(T),o.poster){let q=document.createElement("img");q.src=o.poster,q.alt=`${o.title} Poster`,q.className="btfw-movie-poster",T.appendChild(q)}let R=document.createElement("div");R.className="btfw-movie-details",T.appendChild(R);let H=document.createElement("h2");if(H.textContent=o.title,H.className="btfw-movie-title",R.appendChild(H),o.episodeLabel){let q=document.createElement("div");q.className="btfw-movie-episode",q.textContent=o.episodeLabel,R.appendChild(q)}if(m.SHOW_SUMMARY&&o.summary){let q=document.createElement("p");q.textContent=o.summary,q.className="btfw-movie-summary",R.appendChild(q)}if(m.ENABLE_RATING&&o.rating>0){let q=oe(o.rating,o.voteCount);T.appendChild(q)}}function oe(o,g){let T=document.createElement("div");T.className="btfw-movie-rating";let R=Math.round(o*10),H=se(R),q="http://www.w3.org/2000/svg",ee=document.createElementNS(q,"svg");ee.setAttribute("width","60"),ee.setAttribute("height","60"),ee.setAttribute("viewBox","0 0 60 60");let pe=25,be=2*Math.PI*pe,De=be-o/10*be,le=document.createElementNS(q,"circle");le.setAttribute("cx","30"),le.setAttribute("cy","30"),le.setAttribute("r",pe.toString()),le.setAttribute("stroke","#2a2a2a"),le.setAttribute("stroke-width","4"),le.setAttribute("fill","#1a1a1a"),ee.appendChild(le);let Z=document.createElementNS(q,"circle");Z.setAttribute("cx","30"),Z.setAttribute("cy","30"),Z.setAttribute("r",pe.toString()),Z.setAttribute("stroke",H),Z.setAttribute("stroke-width","3"),Z.setAttribute("fill","none"),Z.setAttribute("stroke-dasharray",be.toString()),Z.setAttribute("stroke-dashoffset",De.toString()),Z.setAttribute("transform","rotate(-90 30 30)"),Z.setAttribute("stroke-linecap","round"),ee.appendChild(Z);let re=document.createElementNS(q,"text");if(re.setAttribute("x","50%"),re.setAttribute("y","50%"),re.setAttribute("text-anchor","middle"),re.setAttribute("dominant-baseline","central"),re.setAttribute("fill","#fff"),re.setAttribute("font-size","10"),re.setAttribute("font-weight","bold"),re.textContent=`${R}%`,ee.appendChild(re),T.appendChild(ee),g>0){let he=document.createElement("div");he.className="btfw-movie-votes",he.textContent=`${g.toLocaleString()} votes`,T.appendChild(he)}return T}function se(o){let g=Math.max(0,Math.min(o,100));return g>=70?"#4caf50":g>=50?"#ff9800":"#f44336"}function b(o,g){let T=null;return function(...H){T&&clearTimeout(T),T=setTimeout(()=>{T=null,o(...H)},g)}}function I(){if(document.getElementById(x))return;let o=`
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
      ${m.TITLE_SELECTOR}:hover {
        color: #4fc3f7 !important;
        transition: color 0.2s ease;
      }
    `,g=document.createElement("style");g.id=x,g.textContent=o,document.head.appendChild(g)}function _(){s(),E()}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_,{once:!0}):_(),{name:"feature:movie-info",refresh:E,cleanup:P}});BTFW.define("feature:monkeyPaw",[],async()=>{let e="btfw-monkey-paw-styles",t="btfw-monkey-paw-overlay",d="/src/assets/monkey-paw/paw.svg",a={"f-pinky":{root:"rotate(-8deg) scaleY(0.3)",tip:"rotate(0deg) scaleY(0)"},"f-ring":{root:"rotate(-4deg) scaleY(0.28)",tip:"rotate(0deg) scaleY(0)"},"f-index":{root:"rotate(5deg) scaleY(0.3)",tip:"rotate(0deg) scaleY(0)"},"f-thumb":{root:"rotate(80deg) scaleY(1)",tip:"rotate(70deg) scaleY(1)"}},m={"f-pinky":0,"f-ring":90,"f-index":190,"f-thumb":300},x={"f-pinky":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-ring":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-index":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-thumb":{root:"rotate(-18deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"}},i=null,u=null,f=/<\s*(script|foreignobject|iframe|embed|object)\b|on\w+\s*=|(?:xlink:href|href)\s*=\s*["']?\s*(?:javascript|data):/i;function r(y){let S=String(y||"").trim();return/^<svg[\s>]/i.test(S)?!f.test(S):!1}function A(y){return new Promise(S=>setTimeout(S,y))}function P(){try{let y=typeof window!="undefined"?window.BTFW:null;return y&&(y.BASE||y.DEV_CDN)||""}catch(y){return""}}function c(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(y){return!1}}function s(){if(typeof document=="undefined"||document.getElementById(e))return;let y=document.createElement("style");y.id=e,y.textContent=`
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
    `,document.head.appendChild(y)}async function l(){if(i)return i;let S=`${P()}${d}`,O=await fetch(S,{credentials:"omit"});if(!O.ok)throw new Error(`Monkey paw SVG failed to load (${O.status})`);let F=await O.text();if(!r(F))throw new Error("Monkey paw SVG failed integrity check (unexpected markup)");return i=F,i}function v(y){Object.entries(x).forEach(([S,O])=>{let F=y.querySelector(`#${S}`),M=y.querySelector(`#${S}-tip`);F&&(F.style.transform=O.root),M&&(M.style.transform=O.tip)})}function E(y){Object.entries(a).forEach(([S,O])=>{window.setTimeout(()=>{let F=y.querySelector(`#${S}`),M=y.querySelector(`#${S}-tip`);F&&(F.style.transform=O.root),M&&window.setTimeout(()=>{M.style.transform=O.tip},120)},m[S])})}function w(y){return`
      <div class="btfw-monkey-paw-scene" role="dialog" aria-modal="true" aria-labelledby="btfw-monkey-paw-title">
        <h2 class="btfw-monkey-paw-title" id="btfw-monkey-paw-title">The Monkey Paw</h2>
        <div class="btfw-monkey-paw-stage">${y}</div>
        <p class="btfw-monkey-paw-msg" id="btfw-monkey-paw-msg">Your wish is granted.</p>
      </div>
    `}async function L(y={}){if(u)return u;if(typeof document!="undefined")return u=(async()=>{var D,$;if(s(),c()){await A((D=y.reducedMotionMs)!=null?D:450);return}let S=document.getElementById(t);S||(S=document.createElement("div"),S.id=t,document.body.appendChild(S));let O;try{O=await l()}catch(W){console.warn("[monkey-paw] SVG load failed:",W),await A(300);return}S.innerHTML=w(O),v(S);let F=S.querySelector("#paw"),M=S.querySelector("#btfw-monkey-paw-msg");S.classList.remove("is-cursed"),M==null||M.classList.remove("is-visible"),requestAnimationFrame(()=>S.classList.add("is-active")),E(S),await A(980),F==null||F.classList.add("btfw-monkey-paw-shaking"),await A(720),F==null||F.classList.remove("btfw-monkey-paw-shaking"),S.classList.add("is-cursed"),M==null||M.classList.add("is-visible"),await A(($=y.holdMs)!=null?$:1100),S.classList.remove("is-active"),await A(320),S.remove()})().finally(()=>{u=null}),u}return{name:"feature:monkeyPaw",play:L}});var Qe=/[&<>"']/g,et={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function V(e){return e==null?"":String(e).replace(Qe,t=>{var d;return(d=et[t])!=null?d:t})}BTFW.define("ext:movie-suggestion",["util:tmdb-proxy","feature:monkeyPaw"],async({init:e})=>{let t=await e("util:tmdb-proxy"),d=await e("feature:monkeyPaw"),a=(n,p=document)=>p.querySelector(n),m=(n,p=document)=>Array.from(p.querySelectorAll(n)),x=null,i=null,u=null,f=null,r={query:"",page:1,totalPages:1,sortBy:"popularity.desc",genreId:"",year:"",minRating:"",loading:!1},A=null,P=null,c="[movie-suggestion]";function s(...n){console.log(c,...n)}function l(...n){console.error(c,...n)}function v(n){var p;try{if((p=window.socket)!=null&&p.emit)return window.socket.emit("chatMsg",{msg:n}),!0}catch(C){}return!1}async function E(n,p={}){return t.workerFetch(n,p)}function w(){if(document.getElementById("btfw-movie-suggest-styles"))return;let n=document.createElement("style");n.id="btfw-movie-suggest-styles",n.textContent=`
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
    `,document.head.appendChild(n)}let L=(CLIENT==null?void 0:CLIENT.rank)||0;function y(){let n=a("a[href*='donate'], #donate-btn, .donate-btn");if(n){let C=n.closest("ul");if(C)return{ul:C,insertAfter:n.parentElement}}let p=a("#btfw-theme-btn-nav");if(p){let C=p.closest("ul");if(C)return{ul:C,insertAfter:null}}return{ul:a(".navbar .nav.navbar-nav")||a(".navbar-nav")||a(".btfw-navbar ul")||a(".navbar ul"),insertAfter:null}}function S(){if(a("#btfw-movie-suggest-btn"))return!0;let n=y();if(!n.ul)return!1;let p=document.createElement("li"),C=document.createElement("a");return C.href="javascript:void(0)",C.className="btfw-nav-pill",C.id="btfw-movie-suggest-btn",C.innerHTML=`
      <span class="btfw-nav-pill__icon" data-btfw-icon-slot="nav-movie-request" aria-hidden="true"><i class="fa fa-film"></i></span>
      <span class="btfw-nav-pill__label">Request</span>
    `,p.appendChild(C),n.insertAfter?n.insertAfter.after(p):n.ul.insertBefore(p,n.ul.firstChild),C.addEventListener("click",ne),!0}function O(){var N,B,z,U,oe,se;if(a("#btfw-movie-suggest-modal"))return;let n=document.createElement("div");n.id="btfw-movie-suggest-modal",n.className="modal",n.innerHTML=`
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
                     placeholder="${L===0?"Please register to search and suggest movies":"Search for a movie..."}"
                     ${L===0?"disabled":""}>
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
    `,document.body.appendChild(n);let p=a(".modal-background",n),C=a(".delete",n);if(p.addEventListener("click",Y),C.addEventListener("click",Y),n.addEventListener("click",b=>{var _,o;let I=(o=(_=b.target).closest)==null?void 0:o.call(_,".movie-tmdb-id");I&&(b.preventDefault(),b.stopPropagation(),K(I))},!0),(N=a("#btfw-movie-prev",n))==null||N.addEventListener("click",()=>{r.page>1&&(r.page-=1,G())}),(B=a("#btfw-movie-next",n))==null||B.addEventListener("click",()=>{r.page<r.totalPages&&(r.page+=1,G())}),L===0){let b=a("#btfw-movie-search",n);b.addEventListener("focus",()=>{alert("You need to be registered to search and suggest movies."),b.blur()})}else{let b,I=a("#btfw-movie-search",n);I.addEventListener("input",()=>{clearTimeout(b),r.query=I.value.trim(),r.page=1,b=setTimeout(()=>G(),400)}),(z=a("#btfw-movie-sort",n))==null||z.addEventListener("change",_=>{r.sortBy=_.target.value,r.page=1,G()}),(U=a("#btfw-movie-genre",n))==null||U.addEventListener("change",_=>{r.genreId=_.target.value,r.page=1,G()}),(oe=a("#btfw-movie-year",n))==null||oe.addEventListener("change",_=>{r.year=_.target.value.trim(),r.page=1,G()}),(se=a("#btfw-movie-rating",n))==null||se.addEventListener("change",_=>{r.minRating=_.target.value.trim(),r.page=1,G()})}}function F(){if(a("#btfw-movie-confirm-modal"))return;let n=document.createElement("div");n.id="btfw-movie-confirm-modal",n.className="modal",n.innerHTML=`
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
    `,document.body.appendChild(n);let p=a(".modal-background",n),C=a(".delete",n),N=a("#btfw-movie-cancel",n),B=a("#btfw-movie-confirm",n),z=()=>Q();p.addEventListener("click",z),C.addEventListener("click",z),N.addEventListener("click",z),B.addEventListener("click",h)}async function M(){if(A&&P)return;let[n,p]=await Promise.all([E("/api/meta"),E("/api/genres")]);A=n,P=p;let C=a("#btfw-movie-suggest-modal");if(!C)return;let N=a("#btfw-movie-sort",C);if(N&&N.options.length===0){for(let z of n.sortOptions||[]){let U=document.createElement("option");U.value=z.value,U.textContent=z.label,N.appendChild(U)}N.value=r.sortBy}let B=a("#btfw-movie-genre",C);if(B&&B.options.length<=1)for(let z of p.genres||[]){let U=document.createElement("option");U.value=String(z.id),U.textContent=z.name,B.appendChild(U)}}function D(){let n={page:r.page,sort_by:r.sortBy};return r.query?(n.query=r.query,r.year&&(n.primary_release_year=r.year,n.year=r.year)):(r.genreId&&(n.with_genres=r.genreId),r.year&&(n.primary_release_year=r.year),r.minRating&&(n["vote_average.gte"]=r.minRating)),n}function $(n){return!n||n==="null"?"https://via.placeholder.com/154x231?text=No+Image":`https://image.tmdb.org/t/p/w154${n}`}function W(n){let p=String(n!=null?n:"").trim();return/^\d+$/.test(p)?`<button type="button" class="movie-tmdb-id" data-tmdb-id="${p}"
                    title="Copy TMDB ID (use with !summary ${p} or !cast ${p})">TMDB ${p}</button>`:""}async function K(n){let p=n.dataset.tmdbId;try{await navigator.clipboard.writeText(p),n.textContent="Copied!"}catch(C){l("copy TMDB id failed:",C),n.textContent=`ID ${p}`}setTimeout(()=>{n.textContent=`TMDB ${p}`},1200)}function X(){let n=a("#btfw-movie-suggest-modal");if(!n)return;let p=a("#btfw-movie-prev",n),C=a("#btfw-movie-next",n),N=a("#btfw-movie-page-label",n);N&&(N.textContent=`Page ${r.page} of ${r.totalPages}`),p&&(p.disabled=r.page<=1||r.loading),C&&(C.disabled=r.page>=r.totalPages||r.loading)}function j(n){let p=a("#btfw-movie-suggest-modal");if(!p)return;let C=a(".btfw-movie-results",p);if(!n.length){C.innerHTML='<p style="opacity:0.75;padding:8px 0;">No movies found. Try another search or filter.</p>';return}C.innerHTML=n.map(N=>`
      <div class="movie-result"
           data-id="${V(N.id)}"
           data-title="${V(N.title)}"
           data-poster="${V(N.posterPath||"")}"
           data-year="${V(N.releaseYear||"")}">
        <div class="movie-result__poster">
          <img src="${V($(N.posterPath))}" alt="${V(N.title)}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/154x231?text=No+Image'">
        </div>
        <div class="movie-result__info">
          <div class="movie-result__title">${V(N.title)}</div>
          <small style="opacity:0.7;">${V(N.releaseYear||"N/A")}</small>
          ${W(N.id)}
        </div>
      </div>
    `).join(""),m(".movie-result",C).forEach(N=>{N.addEventListener("click",()=>{x=N.dataset.id,i=N.dataset.title,u=N.dataset.poster,f=N.dataset.year||null;let B=a("#btfw-movie-confirm-modal");if(!B)return;let z=f?` (${f})`:"";a("#btfw-confirm-movie-title",B).textContent=`${i}${z}`,te()})})}async function G(){let n=a("#btfw-movie-suggest-modal");if(!n||r.loading)return;r.loading=!0,X();let p=a(".btfw-movie-results",n);p.innerHTML='<p style="opacity:0.75;padding:8px 0;">Searching\u2026</p>';try{await M();let C=await E("/api/search",{params:D()});r.totalPages=Math.max(1,C.totalPages||1),j(C.results||[]),s("runSearch",{page:r.page,totalPages:r.totalPages,count:(C.results||[]).length})}catch(C){l("runSearch failed:",C),p.innerHTML='<p style="opacity:0.75;padding:8px 0;">Search failed. Try again in a moment.</p>'}finally{r.loading=!1,X()}}async function J(){let n=a("#btfw-movie-history");if(n){n.innerHTML='<p style="opacity:0.75;">Loading\u2026</p>';try{let C=(await E("/api/history",{params:{page:1,limit:10}})).results||[];if(!C.length){n.innerHTML='<p style="opacity:0.75;">No requests yet.</p>';return}n.innerHTML=C.map(N=>{let B=N.releaseYear?` (${V(N.releaseYear)})`:"";return`
          <div class="history-item">
            <img src="${V($(N.posterPath).replace("w154","w92"))}" alt="${V(N.movieTitle)}" loading="lazy"
                 onerror="this.src='https://via.placeholder.com/92x138?text=No+Image'">
            <div>
              <div class="history-item__title">${V(N.movieTitle)}${B}</div>
              <div class="history-item__meta">Requested by ${V(N.username)}</div>
              ${W(N.movieId)}
            </div>
          </div>
        `}).join("")}catch(p){l("loadHistory failed:",p),n.innerHTML='<p style="opacity:0.75;">Could not load recent requests.</p>'}}}function te(){let n=a("#btfw-movie-suggest-modal"),p=a("#btfw-movie-confirm-modal");p&&(n&&n.classList.add("btfw-movie-suggest-pending"),p.classList.add("is-active"))}function Q(){let n=a("#btfw-movie-suggest-modal"),p=a("#btfw-movie-confirm-modal");n&&n.classList.remove("btfw-movie-suggest-pending"),p&&p.classList.remove("is-active")}async function ne(){let n=a("#btfw-movie-suggest-modal");if(n){s("openModal",{userRank:L}),n.classList.remove("btfw-movie-suggest-pending"),n.classList.add("is-active");try{await M(),await Promise.all([G(),J()])}catch(p){l("openModal bootstrap failed:",p)}}}function Y(){let n=a("#btfw-movie-suggest-modal");n&&(Q(),s("closeModal"),n.classList.remove("is-active"),a("#btfw-movie-search",n).value="",a(".btfw-movie-results",n).innerHTML="",r.query="",r.page=1,r.totalPages=1,x=null,i=null,u=null,f=null)}function ie(n,p,C){let N=C?` (${C})`:"";return`\u{1F3AC} Movie request: ${p}${N} \u2014 suggested by ${n}`}async function h(){if(!x||!i)return;let n=(CLIENT==null?void 0:CLIENT.name)||"Anonymous";s("confirmSuggestion",{movieId:x,movieTitle:i}),Q();try{await d.play(),await E("/api/suggestions",{method:"POST",body:{movieId:Number(x),movieTitle:i,username:n,posterPath:u||null,releaseYear:f||null}}),v(ie(n,i,f)),await J(),Y()}catch(p){l("confirmSuggestion failed:",p),alert("Could not save your movie request. Please try again.")}}function k(){s("boot: start",{workerBase:t.getWorkerBase()}),w(),O(),F(),ce(".navbar, .navbar-nav, #nav-collapsible",{timeoutMs:5e3}).catch(()=>{}).then(()=>{S()?s("Button added successfully"):console.warn(c,"Failed to add nav button")})}return document.addEventListener("btfw:layoutReady",()=>{setTimeout(k,100)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{setTimeout(k,200)}):setTimeout(k,200),{name:"ext:movie-suggestion",open:ne,close:Y,getWorkerBase:t.getWorkerBase}});BTFW.define("feature:movie-suggestions",["ext:movie-suggestion"],async e=>e.init("ext:movie-suggestion"));})();
