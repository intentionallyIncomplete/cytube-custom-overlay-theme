/*! Quiglytube player bundle */
var BTFW = globalThis.BTFW;
(()=>{var qe=Object.defineProperty;var ze=(e,t)=>{for(var u in t)qe(e,u,{get:t[u],enumerable:!0})};BTFW.define("feature:player",[],async()=>{var g;let e=(n,C=document)=>C.querySelector(n),t=(n,C=document)=>Array.from(C.querySelectorAll(n)),u=((g=window.BTFW)==null?void 0:g.BASE)||"";function s(n){if(!n)return;let C=n.startsWith("http")?n:`${u}/${n.replace(/^\//,"")}`;if(Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(a=>a.getAttribute("href")===C||a.getAttribute("href")===n))return;let l=document.createElement("link");l.rel="stylesheet",window.BTFW&&window.BTFW.SRI&&window.BTFW.SRI[n]&&(l.integrity=window.BTFW.SRI[n],l.crossOrigin="anonymous"),l.href=C,document.head.appendChild(l)}function p(){let n=e("#videowrap");if(!n)return;s("dist/css/player.css"),n.classList.add("btfw-player-wrap");let C=n.querySelector("#controlsrow, .player-controls");C&&C.classList.add("btfw-player-controls"),E()}function E(){if(window.videojs)try{let n=document.querySelector(".video-js");n&&!n.classList.contains("btfw-vjs-enhanced")&&n.classList.add("btfw-vjs-enhanced")}catch(n){}}function o(){let n=e("#videowrap");if(!n)return;new MutationObserver(()=>{E()}).observe(n,{childList:!0,subtree:!0})}function m(){p(),o();try{let n=window.socket;n&&typeof n.on=="function"&&n.on("changeMedia",()=>{setTimeout(p,100)})}catch(n){}}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",m):m(),{name:"feature:player",applyPlayerLayoutEnhancements:p}});var ge={};ze(ge,{addMediaButtonHtml:()=>We,addMediaPanelHtml:()=>Ue,playlistSearchButtonHtml:()=>Ye});function Ue(){return`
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
            <p class="btfw-addmedia-help">Queue media by URL or browse your library without leaving the playlist.</p>
          </div>
        </div>
      `}function We(){return'<span data-btfw-icon-slot="stack-add-media" aria-hidden="true"><i class="fa fa-plus"></i></span><span>Add media</span>'}function Ye(){return'<i class="fa fa-search" aria-hidden="true"></i>'}var fe=class extends Error{constructor(t){super(t),this.name="TimeoutError"}};function ve(){let e=globalThis.MutationObserver;return typeof e=="function"?e:null}function Ee(){var t,u;let e=globalThis;return{setTimeoutFn:(t=e.setTimeout)!=null?t:null,clearTimeoutFn:(u=e.clearTimeout)!=null?u:null}}function je(e,t){if(t)return t;let u=e!=null?e:globalThis.document;return u&&typeof u.querySelector=="function"?s=>u.querySelector(s):()=>null}function xe(e){if(e)try{e.disconnect()}catch(t){}}function ce(e,t={}){let{root:u=null,timeoutMs:s,includeExisting:p=!0,observerClass:E}=t;return new Promise((o,m)=>{var B,F;let g=E!==void 0?E:ve(),n=je(u,t.querySelector),C=Ee(),O=(B=t.setTimeoutFn)!=null?B:C.setTimeoutFn,l=(F=t.clearTimeoutFn)!=null?F:C.clearTimeoutFn,a=null,f=null,w=!1,S=L=>{w||(w=!0,xe(a),a=null,f!==null&&l&&(l(f),f=null),L())},x=L=>{S(()=>o(L))},A=L=>{S(()=>m(L))},h=()=>{typeof s!="number"||!O||!l||(f=O(()=>{A(new fe(`waitForElement: "${e}" not found within ${s}ms`))},s))};if(p){let L=n(e);if(L){x(L);return}}if(!g){A(new Error("waitForElement: no MutationObserver implementation available"));return}a=new g(()=>{let L=n(e);L&&x(L)});let k=u!=null?u:globalThis.document;if(!k){A(new Error("waitForElement: no root available to observe"));return}a.observe(k,{childList:!0,subtree:!0}),h()})}function de(e,t={}){let{root:u=null,timeoutMs:s,observerClass:p}=t;return new Promise((E,o)=>{var A,h;let m=p!==void 0?p:ve(),g=Ee(),n=(A=t.setTimeoutFn)!=null?A:g.setTimeoutFn,C=(h=t.clearTimeoutFn)!=null?h:g.clearTimeoutFn,O=null,l=null,a=!1,f=k=>{a||(a=!0,xe(O),O=null,l!==null&&C&&(C(l),l=null),k())},w=()=>{typeof s!="number"||!n||!C||(l=n(()=>{f(()=>o(new fe("waitForCondition: condition not met within timeout")))},s))},S=e();if(S){f(()=>E(S));return}if(!m){f(()=>o(new Error("waitForCondition: no MutationObserver implementation available")));return}let x=u!=null?u:globalThis.document;if(!x){f(()=>o(new Error("waitForCondition: no root available to observe")));return}O=new m(()=>{let k=e();k&&f(()=>E(k))}),O.observe(x,{childList:!0,subtree:!0,attributes:!0}),w()})}var Ge=[{id:"addfromurl",title:"From URL",default:!0},{id:"searchcontrol",title:"Library & YouTube"}];function Ve(){var e;try{return(((e=document.querySelector("#currenttitle"))==null?void 0:e.textContent)||"").trim()}catch(t){return""}}async function Ke(e){let t=e.querySelector(".btfw-addmedia-idrow");if(!t||t.dataset.btfwWired==="1")return;let u=null;try{u=await window.BTFW.init("util:tmdb-id")}catch(m){t.hidden=!0;return}let s=t.querySelector(".btfw-addmedia-idrow__input"),p=t.querySelector(".btfw-addmedia-idrow__clear"),E=t.querySelector(".btfw-addmedia-idrow__state");if(!s||!p||!E)return;t.dataset.btfwWired="1";let o=(m="")=>{let g=u.getRef();!m&&document.activeElement!==s&&(s.value=g?u.format(g):""),t.classList.toggle("is-invalid",!!m),p.hidden=!g,E.textContent=m||(g?"pinned":"optional")};s.addEventListener("change",()=>{let m=s.value.trim();if(!m){u.clear(),o();return}let g=u.set(m,{title:Ve()});if(!g.ok){o(g.error||"Not a TMDB or IMDb id");return}o()}),s.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),s.blur())}),p.addEventListener("click",()=>{u.clear(),o()}),document.addEventListener(u.CHANGE_EVENT,()=>o()),o()}function Te(e){let{tpl:t}=e;function u(E,o,m){if(!E||!o||!m)return null;let g=Ge.map(x=>{let A=document.getElementById(x.id);return A?{...x,el:A}:null}).filter(Boolean);if(!g.length){let x=document.getElementById("btfw-addmedia-panel");return x&&x.remove(),null}let n=document.getElementById("btfw-addmedia-panel");if(n||(n=document.createElement("section"),n.id="btfw-addmedia-panel",n.className="btfw-addmedia-panel",n.dataset.open="false",n.setAttribute("role","region"),n.setAttribute("aria-label","Add media controls"),n.setAttribute("aria-hidden","true"),n.setAttribute("hidden","hidden"),n.innerHTML=t.addMediaPanelHtml()),n.parentElement!==E){let x=o.parentElement===E?o.nextSibling:null;E.insertBefore(n,x)}let C=n.querySelector(".btfw-addmedia-tabs"),O=n.querySelector(".btfw-addmedia-views"),l=n.querySelector(".btfw-addmedia-close");if(!C||!O)return null;for(;C.firstChild;)C.removeChild(C.firstChild);for(;O.firstChild;)O.removeChild(O.firstChild);g.forEach(({id:x,title:A,el:h})=>{h.classList.remove("collapse","in","plcontrol-collapse"),h.style.removeProperty("display"),h.style.removeProperty("height"),h.removeAttribute("aria-expanded"),h.setAttribute("role","tabpanel"),h.setAttribute("data-btfw-addmedia","panel");let k=document.createElement("button");k.type="button",k.className="btfw-addmedia-tab",k.dataset.target=x,k.textContent=A,k.setAttribute("role","tab"),C.appendChild(k);let B=document.createElement("div");B.className="btfw-addmedia-view",B.dataset.target=x,B.setAttribute("role","tabpanel"),B.setAttribute("aria-hidden","true"),B.appendChild(h),O.appendChild(B)});let a=g.find(x=>x.default)||g[0],f=x=>{let A=x||n.dataset.active||a.id;n.dataset.active=A,C.querySelectorAll(".btfw-addmedia-tab").forEach(h=>{let k=h.dataset.target===A;h.classList.toggle("is-active",k),h.setAttribute("aria-selected",k?"true":"false"),h.setAttribute("tabindex",k?"0":"-1")}),O.querySelectorAll(".btfw-addmedia-view").forEach(h=>{let k=h.dataset.target===A;h.classList.toggle("is-active",k),h.setAttribute("aria-hidden",k?"false":"true")})},w=x=>{let A=x!=null?!!x:n.dataset.open!=="true";return n.dataset.open=A?"true":"false",n.classList.toggle("is-open",A),n.setAttribute("aria-hidden",A?"false":"true"),A?(n.removeAttribute("hidden"),f(n.dataset.active||a.id)):n.setAttribute("hidden","hidden"),n.dispatchEvent(new CustomEvent("btfw:addmedia:state",{detail:{open:A}})),A};return n._btfwWired||(C.addEventListener("click",x=>{let A=x.target.closest(".btfw-addmedia-tab");A&&(x.preventDefault(),f(A.dataset.target))}),l&&l.addEventListener("click",()=>w(!1)),n._btfwWired=!0),f(n.dataset.active||a.id),Ke(n),n._btfwToggle=w,n._btfwSetActive=f,(()=>{[{id:"showsearch",target:"searchcontrol"}].forEach(({id:A,target:h})=>{let k=document.getElementById(A);k&&k.dataset.btfwAddmedia!==h&&(k.dataset.btfwAddmedia=h,k.setAttribute("aria-controls","btfw-addmedia-panel"),k.addEventListener("click",B=>{B.preventDefault(),B.stopPropagation(),f(h),w(!0),k.blur()}))})})(),{panel:n,toggle:w,setActive:f}}function s(E,o,m){let g=E.querySelector(".btfw-plbar__search");if(!g||document.getElementById("btfw-pl-search-toggle"))return;g.id||(g.id="btfw-plbar-search"),g.hidden=!0;let n=document.createElement("button");n.type="button",n.id="btfw-pl-search-toggle",n.className="button is-dark is-small btfw-plbar__action-btn",n.innerHTML=t.playlistSearchButtonHtml(),n.title="Filter Playlist",n.setAttribute("aria-label","Filter Playlist"),n.setAttribute("aria-controls",g.id),n.setAttribute("aria-expanded","false"),m&&m.parentElement===o?m.after(n):o.prepend(n);let C=g.querySelector("input"),O=l=>{var a;if(g.hidden=!l,n.setAttribute("aria-expanded",l?"true":"false"),l){C==null||C.focus();return}C!=null&&C.value&&((a=g.querySelector("#btfw-pl-clear"))==null||a.click())};n.addEventListener("click",()=>O(n.getAttribute("aria-expanded")!=="true")),g.addEventListener("keydown",l=>{l.key==="Escape"&&(O(!1),n.focus())})}function p(){let E=document.getElementById("btfw-plbar");if((E==null?void 0:E.dataset.btfwMerged)==="1")return;let o=document.getElementById("controlsrow"),m=document.getElementById("rightcontrols"),g=document.getElementById("playlistwrap"),n=document.getElementById("queuecontainer"),C=document.getElementById("playlistrow"),O=document.querySelector('#btfw-stack .btfw-stack-item[data-bind="playlist-group"] .btfw-stack-item__body'),l=document.querySelectorAll(".btfw-controls-row"),a=C||g||n||O;if(!a)return;let f=E;f?f.classList.add("btfw-plbar"):(f=document.createElement("div"),f.id="btfw-plbar",f.className="btfw-plbar");let w=f.querySelector(".btfw-plbar__layout"),S,x;if(w)S=w.querySelector(".btfw-plbar__primary")||w,x=w.querySelector(".btfw-plbar__aside")||w;else{for(w=document.createElement("div"),w.className="btfw-plbar__layout",S=document.createElement("div"),S.className="btfw-plbar__primary",x=document.createElement("div"),x.className="btfw-plbar__aside",w.append(S,x);f.firstChild;)S.appendChild(f.firstChild);f.appendChild(w);let L=S.querySelector(".field.has-addons");L&&L.classList.add("btfw-plbar__search");let z=S.querySelector("#btfw-pl-count");z&&(z.classList.add("btfw-plbar__count"),x.appendChild(z))}f.querySelectorAll("#showmediaurl, #btfw-pl-poll").forEach(L=>L.remove());let A=f.querySelector(".btfw-plbar__actions");A||(A=document.createElement("div"),A.className="btfw-plbar__actions",(x||f).appendChild(A));let h=document.getElementById("btfw-addmedia-btn"),k=L=>{if(!L)return;if(L.classList.add("btfw-plbar__action-btn"),L.tagName==="BUTTON"||L.tagName==="A")L.classList.add("button","is-dark","is-small");else if(L.tagName==="INPUT"){let $=(L.type||"").toLowerCase();$==="button"||$==="submit"||$==="reset"?L.classList.add("button","is-dark","is-small"):L.classList.remove("button","is-dark","is-small")}let z=(L.textContent||"").trim().length>0;L.classList.toggle("btfw-plbar__icon-btn",!z)};f.parentElement!==a&&a.insertBefore(f,a.firstChild);let B=u(a,f,A);B?!h||!document.body.contains(h)?(h=document.createElement("button"),h.id="btfw-addmedia-btn",h.setAttribute("type","button"),h.className="button is-small",h.innerHTML=t.addMediaButtonHtml(),A.prepend(h)):A.contains(h)||A.prepend(h):h&&(h.parentElement&&h.parentElement.removeChild(h),h=null);let F=L=>{if(!L)return;Array.from(L.children||[]).forEach($=>{$&&($.classList.add("btfw-plbar__control"),A.appendChild($))})};if(m&&(F(m),m.remove()),o&&(F(o),o.remove()),A.querySelectorAll("button, a.btn, input[type=button], input[type=submit], input[type=reset], select").forEach(k),B&&h){h.classList.remove("is-dark"),h.classList.add("is-primary"),h.dataset.iconified||(h.innerHTML=t.addMediaButtonHtml(),h.dataset.iconified="1"),h.setAttribute("aria-controls","btfw-addmedia-panel");let L=$=>{h.setAttribute("aria-expanded",$?"true":"false")};h.dataset.btfwBound||(h.dataset.btfwBound="1",h.addEventListener("click",$=>{$.preventDefault();let Y=document.getElementById("btfw-addmedia-panel"),G=Y&&Y._btfwToggle,V=typeof G=="function"?G():!1;L(V)}));let z=B.panel||document.getElementById("btfw-addmedia-panel");z&&(L(z.dataset.open==="true"),z._btfwButtonSync||(z.addEventListener("btfw:addmedia:state",$=>{L(!!$.detail&&!!$.detail.open)}),z._btfwButtonSync=!0))}s(f,A,h),l.forEach(L=>{L&&!a.contains(L)&&(L.style.cssText+=`
          margin-top: 8px;
          position: relative !important;
          bottom: auto !important;
          left: auto !important;
          right: auto !important;
          width: auto !important;
        `,L.remove(),a.appendChild(L),console.log("[stack] Moved floating controls row into playlist container"))}),a.contains(f)||a.insertBefore(f,a.firstChild),f.dataset.btfwMerged="1"}return{ensureAddMediaUI:u,mergePlaylistControls:p}}var _e=[{id:"playlist-group",title:"Playlist",selectors:["#playlistrow","#playlistwrap","#queuecontainer","#queue"],priority:1}],Se=["#main","#mainpage","#mainpane"];function ke(){let e=Array.from(document.querySelectorAll("#btfw-stack .btfw-stack-item[data-group='true']")),t=e.filter(o=>o.dataset.open!=="false").length,u=e.length>0&&t===0,s=document.getElementById("btfw-stack"),p=document.getElementById("btfw-leftpad"),E=document.getElementById("btfw-grid");s&&s.classList.toggle("btfw-stack--all-hidden",u),p&&p.classList.toggle("btfw-leftpad--stack-hidden",u),E&&E.classList.toggle("btfw-grid--stack-hidden",u),document.dispatchEvent(new CustomEvent("btfw:layout:stackVisibility",{detail:{allHidden:u,visibleCount:t,totalCount:e.length}}))}BTFW.define("feature:stack",["feature:layout"],async()=>{let e=!1,t=null,u=!1,s=_e.find(l=>l.id==="playlist-group"),p=Te({tpl:ge});function E(){let l=document.getElementById("btfw-leftpad");if(!l)return null;let a=document.getElementById("btfw-stack");if(!a){a=document.createElement("div"),a.id="btfw-stack",a.className="btfw-stack";let f=document.getElementById("videowrap"),w=document.getElementById("btfw-video-overlay"),S=w&&f&&w.parentElement===f.parentElement?w:f;S&&S.parentElement?S.nextSibling?S.parentNode.insertBefore(a,S.nextSibling):S.parentNode.appendChild(a):l.appendChild(a);let x=document.createElement("div");x.className="btfw-stack-list",a.appendChild(x);let A=document.createElement("div");A.id="btfw-stack-footer",A.className="btfw-stack-footer",a.appendChild(A)}return{list:a.querySelector(".btfw-stack-list"),footer:a.querySelector("#btfw-stack-footer")}}function o(l){if(!l.length)return null;p.mergePlaylistControls();let a=document.querySelector("#btfw-stack .btfw-stack-list"),f=l.filter(x=>x&&x.id!=="rightcontrols"&&x.id!=="pollwrap").filter(x=>!x.querySelector||!x.querySelector("#pollwrap")).filter(x=>!a||!a.contains(x)&&!x.contains(a));if(!f.length)return null;let w=document.createElement("section");w.className="btfw-stack-item btfw-group-item",w.dataset.bind="playlist-group",w.dataset.group="true";let S=document.createElement("div");return S.className="btfw-stack-item__body btfw-group-body",f.forEach(x=>{if(x&&x.parentElement!==S&&!S.contains(x)&&!x.contains(S))try{S.appendChild(x)}catch(A){console.warn("[stack] Failed to move element:",x.id||x.className,A)}}),w.appendChild(S),w}function m(l){return!!l.closest('.modal, [role="dialog"]')}function g(l){if(!l||l.querySelector("#btfw-footer"))return;let a=document.getElementById("btfw-footer");if(a&&a!==l&&!l.contains(a)){l.innerHTML="",l.appendChild(a);return}let f=document.getElementById("footer")||Array.from(document.querySelectorAll("footer")).find(w=>!m(w));f&&!l.contains(f)&&(f.classList.add("btfw-footer"),l.innerHTML="",l.appendChild(f))}function n(l){return s?s.selectors.filter(a=>!Se.includes(a)).map(a=>document.querySelector(a)).filter(a=>!a||l.contains(a)||a.contains(l)?!1:!(a.querySelector&&a.querySelector("#pollwrap"))):[]}function C(l){if(!e){e=!0;try{let a=l.list;if(!a)return;if(!a.querySelector('[data-bind="playlist-group"]')){let S=o(n(a));S&&!a.contains(S)&&a.appendChild(S)}let f=a.querySelector('[data-bind="playlist-group"] .btfw-stack-item__body'),w=document.getElementById("btfw-plbar");f&&w&&f.firstElementChild!==w&&f.insertBefore(w,f.firstElementChild),g(l.footer),ke()}finally{e=!1}}}function O(){let l=E();if(!l||(C(l),u))return;u=!0;let a=new MutationObserver(()=>{t||(t=requestAnimationFrame(()=>{t=null,C(l)}))}),f=document.getElementById("btfw-leftpad"),w=document.getElementById("main");f&&a.observe(f,{childList:!0,subtree:!1}),w&&a.observe(w,{childList:!0,subtree:!1}),ce("#btfw-stack .btfw-stack-list",{root:document}).then(()=>C(l)).catch(()=>{})}return document.addEventListener("btfw:layoutReady",O),setTimeout(O,1200),document.addEventListener("btfw:channelThemeTint",()=>{let l=E();l&&setTimeout(()=>C(l),100)}),{name:"feature:stack"}});BTFW.define("feature:videoOverlay",[],async()=>{let e=(r,y=document)=>y.querySelector(r),t=["#mediarefresh","#voteskip","#fullscreenbtn"],s={owner:["chanowner","owner","founder","admin","administrator"]};function p(){try{return window.CLIENT||window.client||null}catch(r){return null}}function E(){try{return window.CHANNEL||window.channel||null}catch(r){return null}}function o(){let r=E();if(r&&typeof r.perms=="object"&&r.perms)return r.perms;try{return window.CHANNEL_PERMS||window.channelPermissions||{}}catch(y){return{}}}function m(r=[]){let y=o();for(let _ of r){let I=y==null?void 0:y[_];if(typeof I=="number")return I}}function g(){let r=m(s.owner);return typeof r=="number"?r:5}function n(r){if(!r)return!1;try{if(typeof r.hasPermission=="function"&&r.hasPermission("chanowner"))return!0}catch(y){}try{if(typeof window.hasPermission=="function"&&window.hasPermission("chanowner"))return!0}catch(y){}return!1}function C(){let r=p();if(!r)return!1;let y=Number(r.rank);return Number.isFinite(y)?!!(y>=g()||n(r)):!1}let O=0,l=0,a=0,f=2e3,w=8e3,S=45e3,x=12e4,A=w,h=!1,k=null;function B(){if(e("#btfw-vo-css"))return;let r=document.createElement("style");r.id="btfw-vo-css",r.textContent=`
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
    `,document.head.appendChild(r)}function F(r){let y=e("#videowrap");!y||!r||((r.parentElement!==y.parentElement||r.previousElementSibling!==y)&&y.insertAdjacentElement("afterend",r),r.classList.add("btfw-vo-visible"))}function L(){if(!e("#videowrap"))return null;let y=e("#btfw-video-overlay");y||(y=document.createElement("div"),y.id="btfw-video-overlay",y.setAttribute("data-testid","btfw-video-overlay")),y.classList.add("btfw-video-overlay"),y.getAttribute("data-testid")||y.setAttribute("data-testid","btfw-video-overlay"),F(y);let _=y.querySelector("#btfw-vo-bar");_||(_=document.createElement("div"),_.className="btfw-vo-bar",_.id="btfw-vo-bar",y.appendChild(_));let I=$(y,_);return oe(I),Z(I),z(y),y}function z(r){r&&r.querySelectorAll("button").forEach(y=>{y.classList.contains("btfw-vo-btn")||y.classList.add("btfw-vo-btn")})}function $(r,y){let _="btfw-vo-left",I="btfw-vo-right",H=y.querySelector(`#${_}`);H||(H=document.createElement("div"),H.id=_,H.className="btfw-vo-section btfw-vo-section--left",y.insertBefore(H,y.firstChild));let U=y.querySelector(`#${I}`);return U||(U=document.createElement("div"),U.id=I,U.className="btfw-vo-section btfw-vo-section--right",y.appendChild(U)),Array.from(y.children).forEach(d=>{d===H||d===U||U.appendChild(d)}),r.dataset.leftSection=`#${_}`,r.dataset.rightSection=`#${I}`,y.dataset.leftSection=`#${_}`,y.dataset.rightSection=`#${I}`,{left:H,right:U}}function Y(){return document.querySelector("#ytapiplayer video, video")}function G(r=Y()){return r?typeof window.WebKitPlaybackTargetAvailabilityEvent!="undefined"||typeof r.webkitShowPlaybackTargetPicker=="function":!1}function V(){if(!k)return;let r=k._btfwAirplayHandler;if(r){try{k.removeEventListener("webkitplaybacktargetavailabilitychanged",r)}catch(y){}delete k._btfwAirplayHandler}k=null}function j(r){if(!r||typeof r.addEventListener!="function"){V();return}if(k===r)return;V();let y=_=>{let I=!_||_.availability==="available",H=e("#btfw-airplay");H&&(H.style.display=I?"":"none")};try{r.addEventListener("webkitplaybacktargetavailabilitychanged",y),r._btfwAirplayHandler=y,k=r}catch(_){}}function W(){let r=e("#btfw-airplay");if(!r)return;let y=Y();if(!G(y)){r.style.display="none",V();return}r.style.display="",j(y)}function ie(r,y){y&&y.classList.add("btfw-vo-visible")}function oe(r){if(!(r!=null&&r.right)||!(r!=null&&r.left))return;let y=[];document.querySelector("#fullscreenbtn")||y.push({id:"btfw-fullscreen",icon:"fa fa-expand",tooltip:"Fullscreen",action:ee,section:"right"}),y.push({id:"btfw-airplay",icon:"fa fa-television",tooltip:"AirPlay",action:c,section:"right"}),y.forEach(_=>{let I=document.querySelector(`#${_.id}`),H=_.section==="left"?r.left:r.right;if(I)H&&I.parentElement!==H&&H.appendChild(I);else{I=document.createElement("button"),I.id=_.id,I.className="btfw-vo-btn";let U=document.createElement("i");U.className=_.icon,I.appendChild(U),I.title=_.tooltip,I.addEventListener("click",_.action),(H||r.right).appendChild(I)}}),W()}function Z(r){let y=r==null?void 0:r.right;y&&t.forEach(_=>{let I=document.querySelector(_);if(!I)return;if(I.dataset.btfwOverlay==="1"){I.parentElement!==y&&y.appendChild(I);return}let H=document.createElement("span");H.hidden=!0,H.setAttribute("data-btfw-ph",_);try{I.insertAdjacentElement("afterend",H)}catch(U){}if(I.classList.add("btfw-vo-adopted"),I.dataset.btfwOverlay="1",I.id==="mediarefresh"){let U=I.onclick;I.onclick=d=>{d.preventDefault();let N=!!(d&&d.isTrusted);J(()=>{if(typeof U=="function")try{return U.call(I,d),!0}catch(v){console.warn("[video-overlay] native refresh handler failed:",v)}return!1},{isUserAction:N})}}y.appendChild(I)})}function re(){try{if(window.socket)return socket.emit("playerReady"),!0}catch(r){console.warn("[video-overlay] Media refresh failed:",r)}return!1}function J(r,y={}){let{isUserAction:_=!1}=y,I=Date.now();if(a&&I-a>x&&(A=w,O=0),I<l){let v=Math.ceil((l-I)/1e3);return M(_?`Refresh available in ${v}s`:`Auto refresh paused. Next attempt in ${v}s`,"warning"),!1}let H=_?f:A;if(a&&I-a<H){let v=H-(I-a),i=Math.ceil(v/1e3);return l=I+v,M(_?`Refresh available in ${i}s`:`Auto refresh paused. Next attempt in ${i}s`,"warning"),!1}if(O++,O>=10)return l=I+3e4,O=0,M("Refresh limit reached. 30s cooldown active.","error"),!1;let U=_?6e3:Math.max(12e3,A+2e3);setTimeout(()=>{O>0&&O--},U);let d=!1;if(typeof r=="function")try{d=r()===!0}catch(v){console.warn("[video-overlay] Refresh handler error:",v)}return d||(d=re()),a=Date.now(),_?A=w:A=Math.min(S,Math.max(w,Math.round(A*(d?1.25:1.5)))),l=Math.max(l,a+(_?f:A)),!_&&d?M(`Auto refresh sent. Next attempt in ${Math.ceil(A/1e3)}s`,"info"):M(d?"Media refreshed":"Unable to refresh media",d?"success":"error"),d}function ee(){let r=e("#videowrap");r&&(document.fullscreenElement?document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.mozCancelFullScreen&&document.mozCancelFullScreen():r.requestFullscreen?r.requestFullscreen():r.webkitRequestFullscreen?r.webkitRequestFullscreen():r.mozRequestFullScreen&&r.mozRequestFullScreen())}function ae(r,y=!0){if(!r||!G(r))return!1;if(r.setAttribute("airplay","allow"),r.setAttribute("x-webkit-airplay","allow"),y&&typeof r.webkitShowPlaybackTargetPicker=="function")try{r.webkitShowPlaybackTargetPicker()}catch(_){console.warn("[video-overlay] AirPlay picker failed:",_)}return W(),!0}function te(){if(!(h||!window.socket)){h=!0;try{socket.on("changeMedia",()=>{setTimeout(()=>{let r=Y();r&&(ae(r,!1),j(r)),W()},1e3)})}catch(r){console.warn("[video-overlay] Failed to attach AirPlay listener:",r)}}}function c(){let r=Y();return G(r)?ae(r)?(M("AirPlay enabled","success"),te(),!0):(M("AirPlay not available","warning"),!1):(W(),M("AirPlay not available","warning"),!1)}function M(r,y="info"){let _=document.getElementById("btfw-notification");_||(_=document.createElement("div"),_.id="btfw-notification",_.className="btfw-notification",document.body.appendChild(_)),_.textContent=r,_.className=`btfw-notification btfw-notification--${y} btfw-notification--show`,clearTimeout(_._hideTimer),_._hideTimer=setTimeout(()=>{_.classList.remove("btfw-notification--show")},3e3)}function P(){B(),L();let r=[e("#videowrap"),e("#rightcontrols"),e("#leftcontrols"),document.body].filter(Boolean),y=new MutationObserver(()=>L());r.forEach(_=>y.observe(_,{childList:!0,subtree:!0}));try{window.socket&&typeof socket.on=="function"&&socket.on("changeMedia",()=>{setTimeout(()=>L(),0)})}catch(_){}}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),{name:"feature:videoOverlay",toggleFullscreen:ee,enableAirplay:c}});function Ce(e,t){let u=t==null?"":String(t),s=e==null?"":String(e),p=u.replace(/^\uFEFF/,"");if(!s.toLowerCase().endsWith(".srt")&&p.startsWith("WEBVTT"))return u;let E=p.replace(/\r\n/g,`
`).replace(/\r/g,`
`).trim()+`
`;return E=E.replace(/^\d+\s*$\n/gm,""),E=E.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g,"$1.$2"),E=E.replace(/(\d{2}:\d{2}:\d{2}\.\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}\.\d{3})/g,"$1 --> $2"),`WEBVTT

`+E}var Me="btfw-vo-subs",Ae="btfw-vo-subs-input",Xe="btfw-vo-left",Ze="data-btfw-local-subs",ue=null,se=null,Le=0;window.BTFW.define("feature:local-subs",[],async()=>{function e(l,a){let f=window.BTFW_notify,w=f==null?void 0:f[l];if(typeof w!="function")return;let S=document.createElement("span");S.textContent=a,w({title:"Subtitles",html:S.outerHTML,timeout:l==="error"?5200:2600})}function t(){let l=document.querySelector("#videowrap video");return l instanceof HTMLVideoElement?l:null}function u(l){let a=l.closest(".video-js"),f=a==null?void 0:a.player;if(!f&&(a!=null&&a.id)){let S=window.videojs;try{f=typeof(S==null?void 0:S.getPlayer)=="function"?S.getPlayer(a.id):null}catch(x){f=null}}let w=f;return w&&typeof w.addRemoteTextTrack=="function"&&typeof w.textTracks=="function"?w:null}function s(){if(se){try{se.remove()}catch(l){}se=null}ue&&(URL.revokeObjectURL(ue),ue=null)}function p(l,a){for(let f=0;f<a.length;f++){let w=a[f];!w||w.kind!=="subtitles"&&w.kind!=="captions"||(w.mode=w===l?"showing":"disabled")}l.mode="showing"}function E(l,a){let f=l.track;p(f,a());let w=()=>{(se==null?void 0:se.track)===f&&(f.mode="disabled",p(f,a()))};l.readyState===2?w():l.addEventListener("load",w)}function o(l,a,f){let w=u(l);if(w){let x=w.addRemoteTextTrack({kind:"subtitles",src:a,label:f,srclang:"en",default:!0},!0);return!x||!x.track?!1:(se={track:x.track,remove:()=>w.removeRemoteTextTrack(x)},E(x,()=>w.textTracks()),!0)}let S=document.createElement("track");return S.kind="subtitles",S.label=f,S.srclang="en",S.src=a,S.default=!0,S.setAttribute(Ze,"1"),l.appendChild(S),se={track:S.track,remove:()=>S.remove()},E(S,()=>l.textTracks),!0}async function m(l){let a=t();if(!a){e("error","Local subtitles only work with direct video files.");return}try{let f=Ce(l.name,await l.text());s(),ue=URL.createObjectURL(new Blob([f],{type:"text/vtt"}));let w=l.name.replace(/\.[^.]+$/,"")||"Local";if(!o(a,ue,w))throw new Error("Player rejected the subtitle track");e("success",`Loaded ${l.name}`)}catch(f){console.error("[local-subs]",f),s(),e("error","Could not load that subtitle file.")}}function g(){let l=document.getElementById(Ae);l||(l=document.createElement("input"),l.type="file",l.id=Ae,l.accept=".vtt,.srt,text/vtt",l.hidden=!0,l.addEventListener("change",()=>{var f;let a=(f=l==null?void 0:l.files)==null?void 0:f[0];l&&(l.value=""),a&&m(a)}),document.body.appendChild(l)),l.click()}function n(){let l=document.getElementById(Xe);if(!l)return;let a=document.getElementById(Me);if(!a){a=document.createElement("button"),a.id=Me,a.setAttribute("type","button"),a.className="btfw-vo-btn",a.title="Load your own subtitles (.vtt/.srt)",a.setAttribute("aria-label","Load your own subtitles");let f=document.createElement("i");f.className="fa fa-cc",f.setAttribute("aria-hidden","true"),a.appendChild(f),a.addEventListener("click",w=>{w.preventDefault(),g()})}a.parentElement!==l&&l.insertBefore(a,l.firstChild),a.style.display=t()?"":"none"}function C(){window.clearTimeout(Le),Le=window.setTimeout(n,50)}function O(){n();let l=document.body;l&&l.dataset.btfwLocalSubsObs!=="1"&&(l.dataset.btfwLocalSubsObs="1",new MutationObserver(C).observe(l,{childList:!0,subtree:!0}));let a=window.socket;a&&typeof a.on=="function"&&a.on("changeMedia",()=>{s(),C()})}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",O,{once:!0}):O(),{name:"feature:local-subs"}});var Ne="https://audio-proxy-engine.ianbryanz.workers.dev/?url=";function ye(){return window.__btfwMediaSourceNodes||(window.__btfwMediaSourceNodes=new WeakMap),window.__btfwMediaSourceNodes}function me(){return Date.now()}var Ie=window.BTFW_AUDIO={audioContext:null,sourceNode:null,_sourceMediaElement:null,compressorNode:null,gainNode:null,splitterNode:null,monoMixGain:null,mergerNode:null,player:null,_sourceObserver:null,originalSrc:null,proxiedSrc:null,isProxied:!1,boostEnabled:!1,normalizationEnabled:!1,monoEnabled:!1,get CORS_PROXY(){var t,u,s;let e=typeof window!="undefined"&&(((t=window.BTFW_CONFIG)==null?void 0:t.corsVideoProxy)||((s=(u=window.BTFW_CONFIG)==null?void 0:u.integrations)==null?void 0:s.corsVideoProxy));if(typeof e=="string"&&e.trim()){let p=e.trim();if(p.includes("?"))return p;let E=p.endsWith("/")?"":"/";return`${p}${E}?url=`}return Ne},BOOST_MULTIPLIER:2.5,currentNormPreset:"youtube",_watchdogInterval:null,_mutationObserver:null,_watchdogPlayerHandlers:null,_visibilityHandler:null,_lastKnownSrc:null,_lastInternalSrcSetAt:0,_lastAutoReapplyAt:0,_rebuildInFlight:null,NORM_PRESETS:{gentle:{threshold:-12,knee:20,ratio:6,attack:.01,release:.5,label:"Gentle"},youtube:{threshold:-24,knee:30,ratio:12,attack:.003,release:.25,label:"YouTube"},aggressive:{threshold:-50,knee:40,ratio:12,attack:.001,release:.25,label:"Aggressive"}},_getCorsProxyOrigin(){try{return new URL(this.CORS_PROXY).origin.toLowerCase()}catch(e){try{return new URL(Ne).origin.toLowerCase()}catch(t){return""}}},_isTrusted(e){if(!e)return!1;if(String(e).includes(this.CORS_PROXY))return!0;try{let t=new URL(e),u=t.origin.toLowerCase(),s=this._getCorsProxyOrigin();return s&&u===s?!0:/^vidprox\./i.test(t.hostname)}catch(t){return!1}},_unwrapProxiedUrl(e){if(!e||!this._isTrusted(e))return e;try{return new URL(e).searchParams.get("url")||e}catch(t){return e}},_markInternalSrcSet(){this._lastInternalSrcSetAt=me()},_isInsideInternalWindow(){return me()-this._lastInternalSrcSetAt<=2e3},_shouldForceProxy(){return this.boostEnabled||this.normalizationEnabled||this.monoEnabled},_hasAnonymousCrossOrigin(){let e=this._getMediaElement();return e?e.crossOrigin==="anonymous"||e.getAttribute("crossorigin")==="anonymous":!1},_ensureAnonymousCrossOrigin(){var t;if(this._hasAnonymousCrossOrigin())return!1;let e=this._readCurrentSrc();if(e&&!this._isTrusted(e))return!1;try{return(t=this.player)==null||t.crossOrigin("anonymous"),!0}catch(u){return!1}},_clearMediaElementForCorsSwap(){let e=this._getMediaElement();if(e)try{for(e.removeAttribute("src"),e.removeAttribute("crossorigin");e.firstChild;)e.removeChild(e.firstChild);e.load()}catch(t){}},_same(e,t){return String(e||"")===String(t||"")},_readCurrentSrc(){var e,t,u;try{let s=((t=(e=this.player)==null?void 0:e.currentSrc)==null?void 0:t.call(e))||"";if(s)return s}catch(s){}return((u=this._getMediaElement())==null?void 0:u.currentSrc)||""},_getMediaElement(){var u;let e=(u=this.player)==null?void 0:u.tech_;if(e){try{let s=typeof e.el=="function"?e.el():null;if(s instanceof HTMLMediaElement&&s.isConnected)return s}catch(s){}if(e.el_ instanceof HTMLMediaElement&&e.el_.isConnected)return e.el_}let t=document.querySelector("#ytapiplayer video, #videowrap .video-js .vjs-tech");return t instanceof HTMLMediaElement&&t.isConnected?t:null},_hasIframeOnlyMedia(){return this._getMediaElement()?!1:!!document.querySelector("#ytapiplayer iframe")},disconnectChain(){if(this.sourceNode)try{this.sourceNode.disconnect()}catch(e){}if(this.compressorNode){try{this.compressorNode.disconnect()}catch(e){}this.compressorNode=null}if(this.gainNode){try{this.gainNode.disconnect()}catch(e){}this.gainNode=null}if(this.splitterNode){try{this.splitterNode.disconnect()}catch(e){}this.splitterNode=null}if(this.monoMixGain){try{this.monoMixGain.disconnect()}catch(e){}this.monoMixGain=null}if(this.mergerNode){try{this.mergerNode.disconnect()}catch(e){}this.mergerNode=null}},resetMediaBinding(){var t,u;this.disconnectChain();let e=this._getMediaElement();if(e&&this._syncFromRegistry(e)){((t=this.audioContext)==null?void 0:t.state)==="running"&&this.audioContext.suspend().catch(()=>{});return}this.sourceNode=null,this._sourceMediaElement=null,((u=this.audioContext)==null?void 0:u.state)==="running"&&this.audioContext.suspend().catch(()=>{})},_swapVideoTechElement(e){var o;let t=(o=this.player)==null?void 0:o.tech_;if(!(t!=null&&t.el_)||t.el_!==e)return null;let u=e.parentNode;if(!u)return null;let s=e.tagName.toLowerCase()==="audio"?"audio":"video",p=document.createElement(s);p.className=e.className,e.id&&(p.id=e.id),p.setAttribute("playsinline",""),p.setAttribute("webkit-playsinline",""),p.classList.contains("vjs-tech")||p.classList.add("vjs-tech");let E=e.crossOrigin||e.getAttribute("crossorigin");return E&&(p.crossOrigin=E,p.setAttribute("crossorigin",E)),u.replaceChild(p,e),t.el_=p,delete e.__btfwSourceNode,p},_syncFromRegistry(e){let t=ye().get(e)||e.__btfwSourceNode||null;return t?(ye().set(e,t),this.sourceNode=t,this._sourceMediaElement=e,t.context instanceof AudioContext&&t.context.state!=="closed"&&(this.audioContext=t.context),t):null},_getOrCreateSourceNode(e){let t=ye(),u=t.get(e)||e.__btfwSourceNode||null;if(u)return t.set(e,u),this.sourceNode=u,this._sourceMediaElement=e,u.context instanceof AudioContext&&u.context.state!=="closed"&&(this.audioContext=u.context),u;if(this.sourceNode&&this._sourceMediaElement===e)return t.set(e,this.sourceNode),e.__btfwSourceNode=this.sourceNode,this.sourceNode;(!this.audioContext||this.audioContext.state==="closed")&&(this.audioContext=new AudioContext);let s;try{s=this.audioContext.createMediaElementSource(e)}catch(p){if(!(p instanceof DOMException)||p.name!=="InvalidStateError")throw p;let E=this._syncFromRegistry(e);if(E)return E;let o=this._swapVideoTechElement(e);if(!o)throw p;let m=this._readCurrentSrc();if(m&&this.player){this._markInternalSrcSet(),this.player.src({src:m,type:"video/mp4"});try{this.player.load()}catch(g){}}return this._getOrCreateSourceNode(o)}return t.set(e,s),e.__btfwSourceNode=s,this.sourceNode=s,this._sourceMediaElement=e,s},_connectPassthrough(){if(!this.sourceNode||!this.audioContext)return!1;try{this.sourceNode.disconnect()}catch(e){}try{return this.sourceNode.connect(this.audioContext.destination),!0}catch(e){return!1}},_clearCrossOriginAttribute(){var t,u;let e=this._getMediaElement();if(e)try{e.crossOrigin=null,e.removeAttribute("crossorigin")}catch(s){}try{(u=(t=this.player)==null?void 0:t.crossOrigin)==null||u.call(t,null)}catch(s){}},cleanup(){this.disconnectChain();let e=this._getMediaElement();e&&(e.disableRemotePlayback=!1),this._connectPassthrough()||(this.sourceNode=null,this._sourceMediaElement=null,this.audioContext&&this.audioContext.state==="running"&&this.audioContext.suspend().catch(()=>{})),this.stopWatchdog()},async _disableAllProcessing(){this.cleanup();let e=this._readCurrentSrc();return this.sourceNode&&e&&!this._isTrusted(e)&&(await this.ensureProxy(),this._connectPassthrough()),!0},_restorePlayerSrc(e,{currentTime:t=0,wasPlaying:u=!1,clearCrossOrigin:s=!1}={}){if(!this.player||!e)return Promise.resolve(!1);let p=this.player;try{this.player.pause()}catch(E){}s&&this._clearCrossOriginAttribute(),this._markInternalSrcSet(),this.player.src({src:e,type:"video/mp4"});try{this.player.load()}catch(E){}return new Promise(E=>{let o=!1,m=()=>{if(o)return;o=!0;try{p.off("canplay",g)}catch(C){}try{p.off("loadeddata",g)}catch(C){}try{p.currentTime(t)}catch(C){}let n=u?p.play():Promise.resolve();Promise.resolve(n).catch(()=>{}).finally(()=>E(!0))},g=()=>m();try{p.one("canplay",g)}catch(n){try{p.on("canplay",g)}catch(C){}}try{p.one("loadeddata",g)}catch(n){}typeof p.ready=="function"&&p.ready(()=>{try{typeof p.readyState=="function"&&p.readyState()>=2&&m()}catch(n){}}),setTimeout(m,5e3)})},startWatchdog(){if(!this.player)return;let e=this.player;this.stopWatchdog();let t=this._getMediaElement();if(t&&typeof MutationObserver!="undefined"){this._mutationObserver=new MutationObserver(()=>{this._checkAndReapply("mutation")}),this._mutationObserver.observe(t,{attributes:!0,attributeFilter:["src","crossorigin"]});let u=new MutationObserver(()=>{this._checkAndReapply("sources")});u.observe(t,{childList:!0,subtree:!0}),this._sourceObserver=u}if(!this._watchdogPlayerHandlers){this._watchdogPlayerHandlers={sourceset:()=>this._checkAndReapply("sourceset"),loadstart:()=>this._checkAndReapply("loadstart"),loadedmetadata:()=>this._checkAndReapply("loadedmetadata"),stalled:()=>this._checkAndReapply("stalled"),error:()=>this._checkAndReapply("error")};try{Object.entries(this._watchdogPlayerHandlers).forEach(([u,s])=>{e.on(u,s)})}catch(u){}}(typeof document=="undefined"||!document.hidden)&&this._startWatchdogInterval(),!this._visibilityHandler&&typeof document!="undefined"&&(this._visibilityHandler=()=>this._onVisibilityChange(),document.addEventListener("visibilitychange",this._visibilityHandler)),this._lastKnownSrc=this._readCurrentSrc()},_startWatchdogInterval(){this._watchdogInterval||(this._watchdogInterval=setInterval(()=>this._checkAndReapply("interval"),800))},_stopWatchdogInterval(){this._watchdogInterval&&(clearInterval(this._watchdogInterval),this._watchdogInterval=null)},_onVisibilityChange(){typeof document!="undefined"&&(document.hidden?this._stopWatchdogInterval():this.player&&(this._startWatchdogInterval(),this._checkAndReapply("visibility-restore")))},stopWatchdog(){var t;this._stopWatchdogInterval();let e=this.player;if(this._mutationObserver){try{this._mutationObserver.disconnect()}catch(u){}try{(t=this._sourceObserver)==null||t.disconnect()}catch(u){}this._sourceObserver=null,this._mutationObserver=null}if(e&&this._watchdogPlayerHandlers){try{Object.entries(this._watchdogPlayerHandlers).forEach(([u,s])=>{e.off(u,s)})}catch(u){}this._watchdogPlayerHandlers=null}this._visibilityHandler&&typeof document!="undefined"&&(document.removeEventListener("visibilitychange",this._visibilityHandler),this._visibilityHandler=null)},_checkAndReapply(e){if(!this.player)return;let t=this._readCurrentSrc();if(t&&(this._lastKnownSrc=t,!this._isInsideInternalWindow())){if(this._isTrusted(t)){this.isProxied=!0,this.proxiedSrc=t,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(t)),this._shouldForceProxy()&&this._ensureAnonymousCrossOrigin();return}if(this._shouldForceProxy()){if(me()-this._lastAutoReapplyAt<800)return;this._lastAutoReapplyAt=me(),this._forceProxyPreservingState(t)}}},async _forceProxyPreservingState(e){if(!this.player)return!1;let t=this.player,u=t.currentTime(),s=!t.paused();if(this._isTrusted(e))return this.isProxied=!0,this.proxiedSrc=e,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(e)),this._ensureAnonymousCrossOrigin(),!0;this.originalSrc=this._unwrapProxiedUrl(e)||e,this.proxiedSrc=this.CORS_PROXY+encodeURIComponent(this.originalSrc);try{this.player.pause()}catch(p){}this._markInternalSrcSet(),this._clearMediaElementForCorsSwap();try{this.player.crossOrigin("anonymous")}catch(p){}this._markInternalSrcSet(),this.player.src({src:this.proxiedSrc,type:"video/mp4"});try{this.player.load()}catch(p){}return new Promise(p=>{let E=!1,o=()=>{if(!E){E=!0;try{t.off("canplay",m)}catch(g){}try{t.off("loadeddata",m)}catch(g){}try{t.currentTime(u)}catch(g){}this.isProxied=!0,s&&t.play().catch(()=>{}),p(!0)}},m=()=>o();try{t.one("canplay",m)}catch(g){try{t.on("canplay",m)}catch(n){}}try{t.one("loadeddata",m)}catch(g){}typeof t.ready=="function"&&t.ready(()=>{try{typeof t.readyState=="function"&&t.readyState()>=2&&o()}catch(g){}}),setTimeout(o,5e3)})},async ensureProxy(){if(!this.player)return!1;let e=this.player,t=this._readCurrentSrc();if(!t)return!1;if(this._isTrusted(t)){if(this.isProxied=!0,this.proxiedSrc=t,(!this.originalSrc||this._isTrusted(this.originalSrc))&&(this.originalSrc=this._unwrapProxiedUrl(t)),this._hasAnonymousCrossOrigin())return!0;let u=e.currentTime(),s=!e.paused();try{e.pause()}catch(p){}this._ensureAnonymousCrossOrigin(),this._markInternalSrcSet(),e.src({src:t,type:"video/mp4"});try{e.load()}catch(p){}return new Promise(p=>{e.ready(()=>{try{e.currentTime(u)}catch(E){}s&&e.play().catch(()=>{}),p(!0)})})}return await this._forceProxyPreservingState(t),!0},async rebuildAudioChain(){if(this._rebuildInFlight)return this._rebuildInFlight;this._rebuildInFlight=this._rebuildAudioChainImpl();try{return await this._rebuildInFlight}finally{this._rebuildInFlight=null}},async _rebuildAudioChainImpl(){var t,u;if(!this.player)return console.error("[BTFW_AUDIO] Player not ready"),!1;if(this._shouldForceProxy()){let s=this._readCurrentSrc();if(this._isTrusted(s))this._ensureAnonymousCrossOrigin();else if(!await this.ensureProxy()||!this._isTrusted(this._readCurrentSrc()))return console.error("[BTFW_AUDIO] Proxy required but currentSrc is not CORS-safe"),!1}if(!this.boostEnabled&&!this.normalizationEnabled&&!this.monoEnabled)return!0;this.disconnectChain();let e=this._getMediaElement();if(!e)return console.error("[BTFW_AUDIO] No HTMLMediaElement for Web Audio"),!1;try{((t=this.audioContext)==null?void 0:t.state)==="suspended"&&await this.audioContext.resume().catch(()=>{}),e.disableRemotePlayback=!0;let s=this._getOrCreateSourceNode(e),p=this.audioContext;if(!p)return!1;let E=s;if(this.normalizationEnabled){this.compressorNode=p.createDynamicsCompressor();let o=(u=this.NORM_PRESETS[this.currentNormPreset])!=null?u:this.NORM_PRESETS.youtube;this.compressorNode.threshold.setValueAtTime(o.threshold,p.currentTime),this.compressorNode.knee.setValueAtTime(o.knee,p.currentTime),this.compressorNode.ratio.setValueAtTime(o.ratio,p.currentTime),this.compressorNode.attack.setValueAtTime(o.attack,p.currentTime),this.compressorNode.release.setValueAtTime(o.release,p.currentTime),E.connect(this.compressorNode),E=this.compressorNode}return this.monoEnabled&&(this.splitterNode=p.createChannelSplitter(2),this.monoMixGain=p.createGain(),this.monoMixGain.gain.value=.5,this.mergerNode=p.createChannelMerger(2),E.connect(this.splitterNode),this.splitterNode.connect(this.monoMixGain,0),this.splitterNode.connect(this.monoMixGain,1),this.monoMixGain.connect(this.mergerNode,0,0),this.monoMixGain.connect(this.mergerNode,0,1),E=this.mergerNode),this.boostEnabled&&(this.gainNode=p.createGain(),this.gainNode.gain.value=this.BOOST_MULTIPLIER,E.connect(this.gainNode),E=this.gainNode),E.connect(p.destination),this.startWatchdog(),console.log("[BTFW_AUDIO] Chain rebuilt:",{normalization:this.normalizationEnabled,boost:this.boostEnabled,mono:this.monoEnabled,proxied:this.isProxied}),!0}catch(s){return console.error("[BTFW_AUDIO] Error building audio chain:",s),this.disconnectChain(),!1}},async enableBoost(){return this.boostEnabled=!0,await this.rebuildAudioChain()},async disableBoost(){if(this.boostEnabled=!1,this.normalizationEnabled||this.monoEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()},async enableNormalization(){return this.normalizationEnabled=!0,await this.rebuildAudioChain()},async setNormPreset(e){return this.NORM_PRESETS[e]?(this.currentNormPreset=e,this.normalizationEnabled?await this.rebuildAudioChain():!0):!1},async setBoostMultiplier(e){return this.BOOST_MULTIPLIER=e,this.boostEnabled?await this.rebuildAudioChain():!0},async disableNormalization(){if(this.normalizationEnabled=!1,this.boostEnabled||this.monoEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()},async enableMono(){return this.monoEnabled=!0,await this.rebuildAudioChain()},async disableMono(){if(this.monoEnabled=!1,this.boostEnabled||this.normalizationEnabled){let e=await this.rebuildAudioChain();return this._shouldForceProxy()||this.stopWatchdog(),e}return this._disableAllProcessing()}};(function(){"use strict";let e=typeof HTMLElement!="undefined"&&Object.hasOwn(HTMLElement.prototype,"popover"),t=typeof CSS!="undefined"&&typeof CSS.supports=="function"&&CSS.supports("position-anchor: --btfw-anchor-probe"),u="--btfw-boost-anchor",s="--btfw-norm-anchor";function p(o,m,g){if(t&&g){m.style.setProperty("anchor-name",g),o.style.setProperty("position-anchor",g),o.style.setProperty("top","anchor(bottom)"),o.style.setProperty("left","anchor(left)");return}let n=m.getBoundingClientRect();o.style.left=n.left+"px",o.style.top=n.bottom+"px"}function E(o){window.BTFW&&typeof BTFW.define=="function"?o():setTimeout(()=>E(o),0)}E(function(){BTFW.define("feature:audio",[],async()=>{let o=(d,N=document)=>N.querySelector(d),m=Ie,g=null,n=null,C=null,O=!1,l=!1,a=!1,f=null,w=null,S=null,x=null,A=[{multiplier:1.5,label:"150%"},{multiplier:2.5,label:"250%"},{multiplier:3.5,label:"350%"}];function h(d){g&&(d?(g.classList.add("active"),g.style.background="rgba(46, 213, 115, 0.3)",g.style.borderColor="#2ed573",g.style.color="#2ed573",g.style.boxShadow="0 0 12px rgba(46, 213, 115, 0.6)"):(g.classList.remove("active"),g.style.background="",g.style.borderColor="",g.style.color="",g.style.boxShadow=""))}function k(d,N="info"){let v=o("#btfw-audioboost-toast");v||(v=document.createElement("div"),v.id="btfw-audioboost-toast",v.style.cssText=`
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${N==="success"?"rgba(46, 213, 115, 0.9)":"rgba(235, 77, 75, 0.9)"};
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
          `,document.body.appendChild(v)),v.textContent=d,v.style.background=N==="success"?"rgba(46, 213, 115, 0.9)":"rgba(235, 77, 75, 0.9)",v.style.opacity="1",setTimeout(()=>{v.style.opacity="0"},2e3)}async function B(){if(await m.enableBoost()){O=!0;let N=Math.round(m.BOOST_MULTIPLIER*100);k(`Boosted by ${N}%`,"success"),h(!0)}else{let N=m._hasIframeOnlyMedia()?"Audio boost requires direct video playback":"Failed to activate boost";k(N,"error")}}async function F(){await m.disableBoost(),O=!1,h(!1)}function L(d){n&&(d?(n.classList.add("active"),n.style.background="rgba(52, 152, 219, 0.3)",n.style.borderColor="#3498db",n.style.color="#3498db",n.style.boxShadow="0 0 12px rgba(52, 152, 219, 0.6)"):(n.classList.remove("active"),n.style.background="",n.style.borderColor="",n.style.color="",n.style.boxShadow=""))}function z(d,N="info"){let v=o("#btfw-audionorm-toast");v||(v=document.createElement("div"),v.id="btfw-audionorm-toast",v.style.cssText=`
            position: fixed;
            top: 70px;
            right: 20px;
            background: ${N==="success"?"rgba(52, 152, 219, 0.9)":"rgba(235, 77, 75, 0.9)"};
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
          `,document.body.appendChild(v)),v.textContent=d,v.style.background=N==="success"?"rgba(52, 152, 219, 0.9)":"rgba(235, 77, 75, 0.9)",v.style.opacity="1",setTimeout(()=>{v.style.opacity="0"},2e3)}async function $(){if(await m.enableNormalization())l=!0,z("Normalization enabled","success"),L(!0);else{let N=m._hasIframeOnlyMedia()?"Audio normalization requires direct video playback":"Failed to activate";z(N,"error")}}async function Y(){await m.disableNormalization(),l=!1,L(!1)}function G(d){C&&(d?(C.classList.add("active"),C.style.background="rgba(155, 89, 182, 0.3)",C.style.borderColor="#9b59b6",C.style.color="#9b59b6",C.style.boxShadow="0 0 12px rgba(155, 89, 182, 0.6)"):(C.classList.remove("active"),C.style.background="",C.style.borderColor="",C.style.color="",C.style.boxShadow=""))}function V(d,N="info"){let v=o("#btfw-mono-toast");v||(v=document.createElement("div"),v.id="btfw-mono-toast",v.style.cssText=`
            position: fixed;
            top: 120px;
            right: 20px;
            background: ${N==="success"?"rgba(155, 89, 182, 0.9)":"rgba(235, 77, 75, 0.9)"};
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
          `,document.body.appendChild(v)),v.textContent=d,v.style.background=N==="success"?"rgba(155, 89, 182, 0.9)":"rgba(235, 77, 75, 0.9)",v.style.opacity="1",setTimeout(()=>{v.style.opacity="0"},2e3)}async function j(){if(await m.enableMono())a=!0,V("Stereo audio enabled","success"),G(!0);else{let N=m._hasIframeOnlyMedia()?"Mono audio requires direct video playback":"Failed to activate";V(N,"error")}}async function W(){await m.disableMono(),a=!1,G(!1)}function ie(){let d=document.createElement("button");d.id="btfw-vo-audioboost",d.className="btn btn-sm btn-default btfw-vo-adopted";let N=Math.round(m.BOOST_MULTIPLIER*100);d.title=`Toggle Audio Boost (${N}%)`,d.setAttribute("data-btfw-overlay","1");let v=document.createElement("i");return v.className="fa fa-bullhorn",d.appendChild(v),d.addEventListener("click",()=>{m.boostEnabled?F():B()}),d.addEventListener("mouseenter",()=>{S&&(clearTimeout(S),S=null),J()}),d.addEventListener("mouseleave",()=>{S=setTimeout(()=>ee(),150)}),d}function oe(){let d=document.createElement("button");d.id="btfw-vo-audionorm",d.className="btn btn-sm btn-default btfw-vo-adopted";let N=m.NORM_PRESETS[m.currentNormPreset].label;d.title=`Toggle Audio Normalization (${N})`,d.setAttribute("data-btfw-overlay","1");let v=document.createElement("i");return v.className="fa fa-sliders",d.appendChild(v),d.addEventListener("click",()=>{m.normalizationEnabled?Y():$()}),d.addEventListener("mouseenter",()=>{x&&(clearTimeout(x),x=null),c()}),d.addEventListener("mouseleave",()=>{x=setTimeout(()=>M(),150)}),d}function Z(){let d=document.createElement("button");d.id="btfw-vo-mono",d.className="btn btn-sm btn-default btfw-vo-adopted",d.title="Toggle Mono Audio (mix both channels to stereo)",d.setAttribute("data-btfw-overlay","1");let N=document.createElement("i");return N.className="fa fa-headphones",d.appendChild(N),d.addEventListener("click",()=>{m.monoEnabled?W():j()}),d}function re(){if(f)return f;let d=document.createElement("div");return d.id="btfw-boost-context-menu",e&&(d.popover="auto"),d.style.cssText=`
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
        `,A.forEach(N=>{let v=document.createElement("button");v.className="btfw-context-item",v.textContent=N.label,v.style.cssText=`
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
          `,m.BOOST_MULTIPLIER===N.multiplier&&(v.style.background="rgba(46, 213, 115, 0.2)",v.style.color="#2ed573"),v.addEventListener("mouseenter",()=>{m.BOOST_MULTIPLIER!==N.multiplier&&(v.style.background="rgba(109, 77, 246, 0.2)")}),v.addEventListener("mouseleave",()=>{m.BOOST_MULTIPLIER!==N.multiplier&&(v.style.background="transparent")}),v.addEventListener("click",async()=>{if(await m.setBoostMultiplier(N.multiplier),ae(),g){let i=Math.round(N.multiplier*100);g.title=`Toggle Audio Boost (${i}%)`}m.boostEnabled&&k(`Boost set to ${N.label}`,"success")}),d.appendChild(v)}),d.addEventListener("mouseenter",()=>{S&&(clearTimeout(S),S=null)}),d.addEventListener("mouseleave",()=>{S=setTimeout(()=>ee(),100)}),document.body.appendChild(d),f=d,d}function J(){if(!g)return;let d=re();p(d,g,u),e?d.matches(":popover-open")||d.showPopover():d.style.display="block"}function ee(){f&&(e?f.matches(":popover-open")&&f.hidePopover():f.style.display="none")}function ae(){if(!f)return;f.querySelectorAll(".btfw-context-item").forEach((N,v)=>{let i=A[v];m.BOOST_MULTIPLIER===i.multiplier?(N.style.background="rgba(46, 213, 115, 0.2)",N.style.color="#2ed573"):(N.style.background="transparent",N.style.color="#e0e0e0")})}function te(){if(w)return w;let d=document.createElement("div");return d.id="btfw-norm-context-menu",e&&(d.popover="auto"),d.style.cssText=`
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
        `,Object.keys(m.NORM_PRESETS).forEach(N=>{let v=m.NORM_PRESETS[N],i=document.createElement("button");i.className="btfw-context-item",i.textContent=v.label,i.style.cssText=`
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
          `,m.currentNormPreset===N&&(i.style.background="rgba(52, 152, 219, 0.2)",i.style.color="#3498db"),i.addEventListener("mouseenter",()=>{m.currentNormPreset!==N&&(i.style.background="rgba(109, 77, 246, 0.2)")}),i.addEventListener("mouseleave",()=>{m.currentNormPreset!==N&&(i.style.background="transparent")}),i.addEventListener("click",async()=>{await m.setNormPreset(N),P(),n&&(n.title=`Toggle Audio Normalization (${v.label})`),m.normalizationEnabled&&z(`Preset: ${v.label}`,"success")}),d.appendChild(i)}),d.addEventListener("mouseenter",()=>{x&&(clearTimeout(x),x=null)}),d.addEventListener("mouseleave",()=>{x=setTimeout(()=>M(),100)}),document.body.appendChild(d),w=d,d}function c(){if(!n)return;let d=te();p(d,n,s),e?d.matches(":popover-open")||d.showPopover():d.style.display="block"}function M(){w&&(e?w.matches(":popover-open")&&w.hidePopover():w.style.display="none")}function P(){if(!w)return;let d=w.querySelectorAll(".btfw-context-item");Object.keys(m.NORM_PRESETS).forEach((N,v)=>{let i=d[v];m.currentNormPreset===N?(i.style.background="rgba(52, 152, 219, 0.2)",i.style.color="#3498db"):(i.style.background="transparent",i.style.color="#e0e0e0")})}function r(){let d=o("#btfw-vo-left");if(!d)return!1;let N=o("#btfw-vo-audioboost");N&&N.remove();let v=o("#btfw-vo-audionorm");v&&v.remove();let i=o("#btfw-vo-mono");return i&&i.remove(),g=ie(),n=oe(),C=Z(),d.appendChild(g),d.appendChild(n),d.appendChild(C),!0}function y(d,N=20){let v=N*500;de(()=>o("#btfw-vo-left")?!0:null,{timeoutMs:v}).then(()=>{r(),d()}).catch(()=>{r()&&d()})}function _(){Promise.all([de(()=>typeof videojs!="undefined"?videojs:null),ce("#ytapiplayer")]).then(([d])=>{m.player=d("ytapiplayer"),m.originalSrc=m._readCurrentSrc(),m.startWatchdog()}).catch(()=>{})}function I(){setTimeout(()=>{m.resetMediaBinding(),m.boostEnabled=!1,m.normalizationEnabled=!1,m.monoEnabled=!1,m.isProxied=!1,h(!1),L(!1),G(!1),_(),O&&setTimeout(()=>{B()},1200),l&&setTimeout(()=>{$()},1200),a&&setTimeout(()=>{j()},1200)},600)}function H(){typeof socket=="undefined"||!socket.on||(socket.on("disconnect",()=>{}),socket.on("connect",()=>{setTimeout(()=>m._checkAndReapply("socket-connect"),500)}),socket.on("reconnect",()=>{setTimeout(()=>m._checkAndReapply("socket-reconnect"),500)}),socket.on("changeMedia",I))}function U(){y(()=>{_()}),H()}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",U):U(),{name:"feature:audio",activate:B,deactivate:F,isActive:()=>m.boostEnabled,activateNormalization:$,deactivateNormalization:Y,isNormalizationActive:()=>m.normalizationEnabled,activateMono:j,deactivateMono:W,isMonoActive:()=>m.monoEnabled}}),BTFW.define("feature:audioboost",["feature:audio"],async o=>o.init("feature:audio")),BTFW.define("feature:audio-boost",["feature:audio"],async o=>o.init("feature:audio")),BTFW.define("feature:audionorm",["feature:audio"],async o=>o.init("feature:audio")),BTFW.define("feature:monoaudio",["feature:audio"],async o=>o.init("feature:audio"))})})();var mt=Object.freeze({messagebuffer:"#messagebuffer",chatline:"#chatline",chatwrap:"#chatwrap",userlist:"#userlist",userlistItem:"#userlist li, #userlist .userlist_item, #userlist .user",videowrap:"#videowrap",pollwrap:"#pollwrap",motd:"#motd",motdwrap:"#motdwrap",chatMsg:".chat-msg, .message, [class*=message]",username:".username"}),we=Object.freeze({ready:"btfw:ready",layoutReady:"btfw:layoutReady",chatBarsReady:"btfw:chat:barsReady",themeSettingsApply:"btfw:themeSettings:apply",openThemeSettings:"btfw:openThemeSettings",layoutOrientation:"btfw:layout:orientation",layoutStackVisibility:"btfw:layout:stackVisibility",channelThemeTint:"btfw:channelThemeTint",chatAutoScrollChanged:"btfw:chat:autoScrollChanged",chatEmoteSizeChanged:"btfw:chat:emoteSizeChanged",chatMediaScaleChanged:"btfw:chat:mediaScaleChanged",chatImageHoverMagnifyChanged:"btfw:chat:imageHoverMagnifyChanged",chatGifAutoplayChanged:"btfw:chat:gifAutoplayChanged",chatJoinNoticesChanged:"btfw:chat:joinNoticesChanged",movieInfoChanged:"btfw:movieInfo:changed",layoutChatSideChanged:"btfw:layout:chatSideChanged",themeSettingsOpen:"btfw:themeSettings:open"}),Re=Object.freeze({chatTextPx:"btfw:chat:textSize",avatarsMode:"btfw:chat:avatars",emoteSize:"btfw:chat:emoteSize",mediaScale:"btfw:chat:mediaScale",gifAutoplay:"btfw:chat:gifAutoplay",chatAutoScroll:"btfw:chat:autoScroll",imageHoverMagnify:"btfw:chat:imageHoverMagnify",chatJoinNotices:"btfw:chat:joinNotices",layoutSide:"btfw:layout:chatSide",chatIgnore:"btfw:chat:ignore",chatUnameColors:"btfw:chat:unameColors",movieInfoEnabled:"btfw:movieInfo:enabled"});var Je="1";function Pe(e=localStorage){try{return e.getItem(Re.movieInfoEnabled)===Je}catch(t){return!1}}function Oe(e,t=document){let u=s=>{let p=s.detail;e((p==null?void 0:p.enabled)===!0)};return t.addEventListener(we.movieInfoChanged,u),()=>t.removeEventListener(we.movieInfoChanged,u)}var Be=/\bS(\d{1,2})\s*[.\-_ ]?\s*E(\d{1,3})\b/i,Fe=/\b(\d{1,2})x(\d{1,3})\b/;function $e(e){let t=String(e!=null?e:""),u=t.match(Be);if(u)return{season:Number(u[1]),episode:Number(u[2])};let s=t.match(Fe);return s?{season:Number(s[1]),episode:Number(s[2])}:null}function He(e){return String(e!=null?e:"").replace(Be," ").replace(Fe," ").replace(/[\s\-_.:,(]+$/g,"").replace(/\s{2,}/g," ").trim()}BTFW.define("feature:movie-info",["util:tmdb-proxy","util:tmdb-id"],async({init:e})=>{let t=await e("util:tmdb-proxy"),u=await e("util:tmdb-id"),s="movie-info",p={CONTAINER_ID:"btfw-movie-header",TITLE_SELECTOR:"#currenttitle",TOPBAR_SELECTOR:".btfw-chat-topbar",ENABLE_BACKDROP:!0,ENABLE_RATING:!0,SHOW_SUMMARY:!0},E="btfw-movie-info-style",o={isInitialized:!1,header:null,currentTitle:"",hideTimer:null,initTimer:null,socketRetryTimer:null,cleanup:[]},m=0,g=!1;function n(i){typeof i=="function"&&o.cleanup.push(i)}function C(){for(;o.cleanup.length;){let i=o.cleanup.pop();try{i()}catch(b){}}o.header&&(o.header.remove(),o.header=null)}function O(){o.hideTimer&&(clearTimeout(o.hideTimer),o.hideTimer=null),o.initTimer&&(clearTimeout(o.initTimer),o.initTimer=null),o.socketRetryTimer&&(clearTimeout(o.socketRetryTimer),o.socketRetryTimer=null),m=0,o.currentTitle="",o.isInitialized=!1,C()}let l=()=>Pe();function a(){g||(g=!0,Oe(()=>S()),document.addEventListener("btfw:ready",()=>S()))}function f(i=0){o.initTimer&&(clearTimeout(o.initTimer),o.initTimer=null),o.initTimer=window.setTimeout(()=>{o.initTimer=null,l()&&w()},Math.max(0,i))}function w(){if(o.isInitialized)return;let i=document.querySelector(p.TOPBAR_SELECTOR);if(!i){f(500);return}try{x(i),N(),h(),o.isInitialized=!0,setTimeout(()=>{V(),j()},120)}catch(b){f(800)}}function S(){l()?o.isInitialized?(V(),setTimeout(j,80)):f(0):O()}function x(i){if(!i&&(i=document.querySelector(p.TOPBAR_SELECTOR),!i))throw new Error("Chat topbar not found");let b=document.getElementById(p.CONTAINER_ID);b&&b.remove();let T=document.createElement("div");T.id=p.CONTAINER_ID,T.className="btfw-movie-header hide",T.dataset.module=s,i.insertAdjacentElement("afterend",T),o.header=T}function A(){try{return window.socket||window.SOCKET||null}catch(i){return null}}function h(){k(),z(),L();let i=d(V,250);window.addEventListener("resize",i),n(()=>window.removeEventListener("resize",i))}function k(){B(),F()}function B(){let i=document.querySelector(p.TITLE_SELECTOR);if(i){let b=()=>Y(),T=()=>G();i.addEventListener("mouseenter",b),i.addEventListener("mouseleave",T),n(()=>{i.removeEventListener("mouseenter",b),i.removeEventListener("mouseleave",T)})}else if(typeof MutationObserver=="function"){let b=new MutationObserver(()=>{document.querySelector(p.TITLE_SELECTOR)&&(b.disconnect(),B())});b.observe(document.body||document.documentElement,{childList:!0,subtree:!0}),n(()=>{try{b.disconnect()}catch(T){}})}}function F(){let i=o.header;if(!i)return;let b=()=>$(),T=()=>G();i.addEventListener("mouseenter",b),i.addEventListener("mouseleave",T),n(()=>{i.removeEventListener("mouseenter",b),i.removeEventListener("mouseleave",T)})}function L(){let i=()=>{!o.isInitialized||!o.currentTitle||W(o.currentTitle)};document.addEventListener(u.CHANGE_EVENT,i),n(()=>document.removeEventListener(u.CHANGE_EVENT,i))}function z(){let i=A();if(i&&typeof i.on=="function"){i.on("changeMedia",j),n(()=>{var b,T;try{(b=i.off)==null||b.call(i,"changeMedia",j)}catch(R){try{(T=i.removeListener)==null||T.call(i,"changeMedia",j)}catch(D){}}});return}de(()=>{if(!l())return null;let b=A();return b&&typeof b.on=="function"?b:null},{timeoutMs:1e4}).then(b=>{o.socketRetryTimer=null,b.on("changeMedia",j),n(()=>{var T,R;try{(T=b.off)==null||T.call(b,"changeMedia",j)}catch(D){try{(R=b.removeListener)==null||R.call(b,"changeMedia",j)}catch(q){}}})}).catch(()=>{o.socketRetryTimer=null}),n(()=>{o.socketRetryTimer&&(clearTimeout(o.socketRetryTimer),o.socketRetryTimer=null)})}function $(){o.hideTimer&&(clearTimeout(o.hideTimer),o.hideTimer=null)}function Y(){$(),o.header&&(o.header.classList.remove("hide"),o.header.classList.add("show"))}function G(){$(),o.hideTimer=window.setTimeout(()=>{o.header&&(o.header.classList.remove("show"),o.header.classList.add("hide"),setTimeout(()=>{o.header&&o.header.classList.contains("hide")&&o.header.classList.remove("hide")},320))},300)}function V(){if(!o.header)return;let i=window.innerWidth<=768;o.header.classList.toggle("btfw-mobile",i)}async function j(){var R;if(!o.isInitialized)return;let i=document.querySelector(p.TITLE_SELECTOR),b=o.header;if(!i||!b)return;let T=((R=i.textContent)==null?void 0:R.trim())||"";if(!T){o.currentTitle="",y();return}T!==o.currentTitle&&(o.currentTitle=T,await W(T))}async function W(i){let b=++m;P();try{let T=await ee(i);if(b!==m)return;I(T)}catch(T){if(b!==m)return;t.isAvailable()||console.warn("[movie-info] TMDB proxy unavailable. Deploy movies-storage worker with TMDB_API_KEY."),r()}}function ie(i){let b=["Extended","Director's Cut","Directors Cut","Unrated","Theatrical Cut"],T=i;return b.forEach(R=>{let D=new RegExp(`\\b${R}\\b`,"gi");T=T.replace(D,"")}),T.replace(/\s{2,}/g," ").trim()}function oe(i,b){return{title:b,backdrop:i.backdrop_path?`https://image.tmdb.org/t/p/w1280${i.backdrop_path}`:null,poster:i.poster_path?`https://image.tmdb.org/t/p/w500${i.poster_path}`:null,summary:i.overview||"",rating:i.vote_average||0,releaseDate:i.release_date||i.first_air_date||"",voteCount:i.vote_count||0}}function Z(i){return{title:i,backdrop:null,poster:null,summary:"",rating:0,releaseDate:"",voteCount:0}}async function re(i){var Q;let b=i.match(/(.+)\s*\((\d{4})\)/),T=b?b[1].trim():i,R=b?b[2]:"";R||(b=i.match(/(.+?)\s+(\d{4})\s*$/),b&&(T=b[1].trim(),R=b[2]));let D=ie(T),q=await t.tmdbFetch("search/movie",{query:D,year:R});return((Q=q==null?void 0:q.results)==null?void 0:Q.length)>0?oe(q.results[0],i):null}async function J(i){let b=u.getRef();if(!b)return null;try{let T=null;if(b.kind==="imdb"){let R=await t.tmdbFetch(`find/${encodeURIComponent(b.id)}`,{external_source:"imdb_id",language:"en-US"});T=((R==null?void 0:R.movie_results)||[])[0]||((R==null?void 0:R.tv_results)||[])[0]||null}else T=await t.tmdbFetch(`${b.mediaType}/${encodeURIComponent(b.id)}`,{language:"en-US"});return!T||T.success===!1?null:oe(T,i)}catch(T){return console.warn("[movie-info] Pinned TMDB ref lookup failed:",T),null}}async function ee(i){if(!t.isAvailable())throw new Error(t.MISSING_PROXY_MSG);let b=u.getRef(),T=(b==null?void 0:b.episode)||$e(i);if(T)return await M(i,T,b)||Z(i);let R=await re(i);if(R)return R;let D=await J(i);return D||Z(i)}function ae(i,b,T){let R=`S${String(T.season).padStart(2,"0")}E${String(T.episode).padStart(2,"0")}`,D=i.still_path?`https://image.tmdb.org/t/p/w780${i.still_path}`:null;return{title:b,episodeLabel:i.name?`${R} \xB7 ${i.name}`:R,backdrop:D,poster:i.still_path?`https://image.tmdb.org/t/p/w500${i.still_path}`:null,summary:i.overview||"",rating:i.vote_average||0,releaseDate:i.air_date||"",voteCount:i.vote_count||0}}async function te(i){var b,T;if(i&&i.mediaType==="tv"){if(i.kind==="tmdb")return i.id;let R=await t.tmdbFetch(`find/${encodeURIComponent(i.id)}`,{external_source:"imdb_id",language:"en-US"});return(T=(b=((R==null?void 0:R.tv_results)||[])[0]||null)==null?void 0:b.id)!=null?T:null}return null}async function c(i){var R,D;let b=ie(He(i));if(!b)return null;let T=await t.tmdbFetch("search/tv",{query:b,language:"en-US"});return(D=(R=((T==null?void 0:T.results)||[])[0])==null?void 0:R.id)!=null?D:null}async function M(i,b,T){try{let R=await te(T)||await c(i);if(!R)return null;let D=await t.tmdbFetch(`tv/${encodeURIComponent(R)}/season/${b.season}/episode/${b.episode}`,{language:"en-US"});return!D||D.success===!1||!D.id?null:ae(D,i,b)}catch(R){return console.warn("[movie-info] Episode lookup failed:",R),null}}function P(){if(!o.header)return;_();let i=document.createElement("div");i.className="btfw-movie-content";let b=document.createElement("div");b.className="btfw-movie-loading";let T=document.createElement("i");T.className="fa fa-spinner fa-spin";let R=document.createElement("p");R.textContent="Loading movie information...",b.append(T,R),i.appendChild(b),o.header.replaceChildren(i)}function r(){if(!o.header)return;_();let i=document.createElement("div");i.className="btfw-movie-content";let b=document.createElement("div");b.className="btfw-movie-error";let T=document.createElement("i");T.className="fa fa-exclamation-triangle";let R=document.createElement("p");R.textContent="Unable to fetch movie information";let D=document.createElement("small");D.textContent="Check TMDB API key in Theme Settings",b.append(T,R,D),i.appendChild(b),o.header.replaceChildren(i)}function y(){if(!o.header)return;_();let i=document.createElement("div");i.className="btfw-movie-content";let b=document.createElement("p");b.textContent="No movie information available",i.appendChild(b),o.header.replaceChildren(i)}function _(){o.header&&(o.header.style.backgroundImage="",o.header.style.backgroundColor="")}function I(i){if(!o.header)return;o.header.replaceChildren(),p.ENABLE_BACKDROP&&i.backdrop?(o.header.style.backgroundImage=`url(${i.backdrop})`,o.header.style.backgroundSize="cover",o.header.style.backgroundPosition="center"):_();let b=document.createElement("div");b.className="btfw-movie-overlay",o.header.appendChild(b);let T=document.createElement("div");if(T.className="btfw-movie-content",o.header.appendChild(T),i.poster){let q=document.createElement("img");q.src=i.poster,q.alt=`${i.title} Poster`,q.className="btfw-movie-poster",T.appendChild(q)}let R=document.createElement("div");R.className="btfw-movie-details",T.appendChild(R);let D=document.createElement("h2");if(D.textContent=i.title,D.className="btfw-movie-title",R.appendChild(D),i.episodeLabel){let q=document.createElement("div");q.className="btfw-movie-episode",q.textContent=i.episodeLabel,R.appendChild(q)}if(p.SHOW_SUMMARY&&i.summary){let q=document.createElement("p");q.textContent=i.summary,q.className="btfw-movie-summary",R.appendChild(q)}if(p.ENABLE_RATING&&i.rating>0){let q=H(i.rating,i.voteCount);T.appendChild(q)}}function H(i,b){let T=document.createElement("div");T.className="btfw-movie-rating";let R=Math.round(i*10),D=U(R),q="http://www.w3.org/2000/svg",Q=document.createElementNS(q,"svg");Q.setAttribute("width","60"),Q.setAttribute("height","60"),Q.setAttribute("viewBox","0 0 60 60");let pe=25,be=2*Math.PI*pe,De=be-i/10*be,le=document.createElementNS(q,"circle");le.setAttribute("cx","30"),le.setAttribute("cy","30"),le.setAttribute("r",pe.toString()),le.setAttribute("stroke","#2a2a2a"),le.setAttribute("stroke-width","4"),le.setAttribute("fill","#1a1a1a"),Q.appendChild(le);let X=document.createElementNS(q,"circle");X.setAttribute("cx","30"),X.setAttribute("cy","30"),X.setAttribute("r",pe.toString()),X.setAttribute("stroke",D),X.setAttribute("stroke-width","3"),X.setAttribute("fill","none"),X.setAttribute("stroke-dasharray",be.toString()),X.setAttribute("stroke-dashoffset",De.toString()),X.setAttribute("transform","rotate(-90 30 30)"),X.setAttribute("stroke-linecap","round"),Q.appendChild(X);let ne=document.createElementNS(q,"text");if(ne.setAttribute("x","50%"),ne.setAttribute("y","50%"),ne.setAttribute("text-anchor","middle"),ne.setAttribute("dominant-baseline","central"),ne.setAttribute("fill","#fff"),ne.setAttribute("font-size","10"),ne.setAttribute("font-weight","bold"),ne.textContent=`${R}%`,Q.appendChild(ne),T.appendChild(Q),b>0){let he=document.createElement("div");he.className="btfw-movie-votes",he.textContent=`${b.toLocaleString()} votes`,T.appendChild(he)}return T}function U(i){let b=Math.max(0,Math.min(i,100));return b>=70?"#4caf50":b>=50?"#ff9800":"#f44336"}function d(i,b){let T=null;return function(...D){T&&clearTimeout(T),T=setTimeout(()=>{T=null,i(...D)},b)}}function N(){if(document.getElementById(E))return;let i=`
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
      ${p.TITLE_SELECTOR}:hover {
        color: #4fc3f7 !important;
        transition: color 0.2s ease;
      }
    `,b=document.createElement("style");b.id=E,b.textContent=i,document.head.appendChild(b)}function v(){a(),S()}return document.readyState==="loading"?document.addEventListener("DOMContentLoaded",v,{once:!0}):v(),{name:"feature:movie-info",refresh:S,cleanup:O}});BTFW.define("feature:monkeyPaw",[],async()=>{let e="btfw-monkey-paw-styles",t="btfw-monkey-paw-overlay",u="/src/assets/monkey-paw/paw.svg",s={"f-pinky":{root:"rotate(-8deg) scaleY(0.3)",tip:"rotate(0deg) scaleY(0)"},"f-ring":{root:"rotate(-4deg) scaleY(0.28)",tip:"rotate(0deg) scaleY(0)"},"f-index":{root:"rotate(5deg) scaleY(0.3)",tip:"rotate(0deg) scaleY(0)"},"f-thumb":{root:"rotate(80deg) scaleY(1)",tip:"rotate(70deg) scaleY(1)"}},p={"f-pinky":0,"f-ring":90,"f-index":190,"f-thumb":300},E={"f-pinky":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-ring":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-index":{root:"rotate(0deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"},"f-thumb":{root:"rotate(-18deg) scaleY(1)",tip:"rotate(0deg) scaleY(1)"}},o=null,m=null,g=/<\s*(script|foreignobject|iframe|embed|object)\b|on\w+\s*=|(?:xlink:href|href)\s*=\s*["']?\s*(?:javascript|data):/i;function n(h){let k=String(h||"").trim();return/^<svg[\s>]/i.test(k)?!g.test(k):!1}function C(h){return new Promise(k=>setTimeout(k,h))}function O(){try{let h=typeof window!="undefined"?window.BTFW:null;return h&&(h.BASE||h.DEV_CDN)||""}catch(h){return""}}function l(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(h){return!1}}function a(){if(typeof document=="undefined"||document.getElementById(e))return;let h=document.createElement("style");h.id=e,h.textContent=`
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
    `,document.head.appendChild(h)}async function f(){if(o)return o;let k=`${O()}${u}`,B=await fetch(k,{credentials:"omit"});if(!B.ok)throw new Error(`Monkey paw SVG failed to load (${B.status})`);let F=await B.text();if(!n(F))throw new Error("Monkey paw SVG failed integrity check (unexpected markup)");return o=F,o}function w(h){Object.entries(E).forEach(([k,B])=>{let F=h.querySelector(`#${k}`),L=h.querySelector(`#${k}-tip`);F&&(F.style.transform=B.root),L&&(L.style.transform=B.tip)})}function S(h){Object.entries(s).forEach(([k,B])=>{window.setTimeout(()=>{let F=h.querySelector(`#${k}`),L=h.querySelector(`#${k}-tip`);F&&(F.style.transform=B.root),L&&window.setTimeout(()=>{L.style.transform=B.tip},120)},p[k])})}function x(h){return`
      <div class="btfw-monkey-paw-scene" role="dialog" aria-modal="true" aria-labelledby="btfw-monkey-paw-title">
        <h2 class="btfw-monkey-paw-title" id="btfw-monkey-paw-title">The Monkey Paw</h2>
        <div class="btfw-monkey-paw-stage">${h}</div>
        <p class="btfw-monkey-paw-msg" id="btfw-monkey-paw-msg">Your wish is granted.</p>
      </div>
    `}async function A(h={}){if(m)return m;if(typeof document!="undefined")return m=(async()=>{var z,$;if(a(),l()){await C((z=h.reducedMotionMs)!=null?z:450);return}let k=document.getElementById(t);k||(k=document.createElement("div"),k.id=t,document.body.appendChild(k));let B;try{B=await f()}catch(Y){console.warn("[monkey-paw] SVG load failed:",Y),await C(300);return}k.innerHTML=x(B),w(k);let F=k.querySelector("#paw"),L=k.querySelector("#btfw-monkey-paw-msg");k.classList.remove("is-cursed"),L==null||L.classList.remove("is-visible"),requestAnimationFrame(()=>k.classList.add("is-active")),S(k),await C(980),F==null||F.classList.add("btfw-monkey-paw-shaking"),await C(720),F==null||F.classList.remove("btfw-monkey-paw-shaking"),k.classList.add("is-cursed"),L==null||L.classList.add("is-visible"),await C(($=h.holdMs)!=null?$:1100),k.classList.remove("is-active"),await C(320),k.remove()})().finally(()=>{m=null}),m}return{name:"feature:monkeyPaw",play:A}});var Qe=/[&<>"']/g,et={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function K(e){return e==null?"":String(e).replace(Qe,t=>{var u;return(u=et[t])!=null?u:t})}BTFW.define("ext:movie-suggestion",["util:tmdb-proxy","feature:monkeyPaw"],async({init:e})=>{let t=await e("util:tmdb-proxy"),u=await e("feature:monkeyPaw"),s=(c,M=document)=>M.querySelector(c),p=(c,M=document)=>Array.from(M.querySelectorAll(c)),E=null,o=null,m=null,g=null,n={query:"",page:1,totalPages:1,sortBy:"popularity.desc",genreId:"",year:"",minRating:"",loading:!1},C=null,O=null,l="[movie-suggestion]";function a(...c){console.log(l,...c)}function f(...c){console.error(l,...c)}function w(c){var M;try{if((M=window.socket)!=null&&M.emit)return window.socket.emit("chatMsg",{msg:c}),!0}catch(P){}return!1}async function S(c,M={}){return t.workerFetch(c,M)}function x(){if(document.getElementById("btfw-movie-suggest-styles"))return;let c=document.createElement("style");c.id="btfw-movie-suggest-styles",c.textContent=`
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
    `,document.head.appendChild(c)}let A=(CLIENT==null?void 0:CLIENT.rank)||0;function h(){let c=s("a[href*='donate'], #donate-btn, .donate-btn");if(c){let P=c.closest("ul");if(P)return{ul:P,insertAfter:c.parentElement}}let M=s("#btfw-theme-btn-nav");if(M){let P=M.closest("ul");if(P)return{ul:P,insertAfter:null}}return{ul:s(".navbar .nav.navbar-nav")||s(".navbar-nav")||s(".btfw-navbar ul")||s(".navbar ul"),insertAfter:null}}function k(){if(s("#btfw-movie-suggest-btn"))return!0;let c=h();if(!c.ul)return!1;let M=document.createElement("li"),P=document.createElement("a");return P.href="javascript:void(0)",P.className="btfw-nav-pill",P.id="btfw-movie-suggest-btn",P.innerHTML=`
      <span class="btfw-nav-pill__icon" data-btfw-icon-slot="nav-movie-request" aria-hidden="true"><i class="fa fa-film"></i></span>
      <span class="btfw-nav-pill__label">Request</span>
    `,M.appendChild(P),c.insertAfter?c.insertAfter.after(M):c.ul.insertBefore(M,c.ul.firstChild),P.addEventListener("click",re),!0}function B(){var r,y,_,I,H,U;if(s("#btfw-movie-suggest-modal"))return;let c=document.createElement("div");c.id="btfw-movie-suggest-modal",c.className="modal",c.innerHTML=`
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
                     placeholder="${A===0?"Please register to search and suggest movies":"Search for a movie..."}"
                     ${A===0?"disabled":""}>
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
    `,document.body.appendChild(c);let M=s(".modal-background",c),P=s(".delete",c);if(M.addEventListener("click",J),P.addEventListener("click",J),c.addEventListener("click",d=>{var v,i;let N=(i=(v=d.target).closest)==null?void 0:i.call(v,".movie-tmdb-id");N&&(d.preventDefault(),d.stopPropagation(),G(N))},!0),(r=s("#btfw-movie-prev",c))==null||r.addEventListener("click",()=>{n.page>1&&(n.page-=1,W())}),(y=s("#btfw-movie-next",c))==null||y.addEventListener("click",()=>{n.page<n.totalPages&&(n.page+=1,W())}),A===0){let d=s("#btfw-movie-search",c);d.addEventListener("focus",()=>{alert("You need to be registered to search and suggest movies."),d.blur()})}else{let d,N=s("#btfw-movie-search",c);N.addEventListener("input",()=>{clearTimeout(d),n.query=N.value.trim(),n.page=1,d=setTimeout(()=>W(),400)}),(_=s("#btfw-movie-sort",c))==null||_.addEventListener("change",v=>{n.sortBy=v.target.value,n.page=1,W()}),(I=s("#btfw-movie-genre",c))==null||I.addEventListener("change",v=>{n.genreId=v.target.value,n.page=1,W()}),(H=s("#btfw-movie-year",c))==null||H.addEventListener("change",v=>{n.year=v.target.value.trim(),n.page=1,W()}),(U=s("#btfw-movie-rating",c))==null||U.addEventListener("change",v=>{n.minRating=v.target.value.trim(),n.page=1,W()})}}function F(){if(s("#btfw-movie-confirm-modal"))return;let c=document.createElement("div");c.id="btfw-movie-confirm-modal",c.className="modal",c.innerHTML=`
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
    `,document.body.appendChild(c);let M=s(".modal-background",c),P=s(".delete",c),r=s("#btfw-movie-cancel",c),y=s("#btfw-movie-confirm",c),_=()=>Z();M.addEventListener("click",_),P.addEventListener("click",_),r.addEventListener("click",_),y.addEventListener("click",ae)}async function L(){if(C&&O)return;let[c,M]=await Promise.all([S("/api/meta"),S("/api/genres")]);C=c,O=M;let P=s("#btfw-movie-suggest-modal");if(!P)return;let r=s("#btfw-movie-sort",P);if(r&&r.options.length===0){for(let _ of c.sortOptions||[]){let I=document.createElement("option");I.value=_.value,I.textContent=_.label,r.appendChild(I)}r.value=n.sortBy}let y=s("#btfw-movie-genre",P);if(y&&y.options.length<=1)for(let _ of M.genres||[]){let I=document.createElement("option");I.value=String(_.id),I.textContent=_.name,y.appendChild(I)}}function z(){let c={page:n.page,sort_by:n.sortBy};return n.query?(c.query=n.query,n.year&&(c.primary_release_year=n.year,c.year=n.year)):(n.genreId&&(c.with_genres=n.genreId),n.year&&(c.primary_release_year=n.year),n.minRating&&(c["vote_average.gte"]=n.minRating)),c}function $(c){return!c||c==="null"?"https://via.placeholder.com/154x231?text=No+Image":`https://image.tmdb.org/t/p/w154${c}`}function Y(c){let M=String(c!=null?c:"").trim();return/^\d+$/.test(M)?`<button type="button" class="movie-tmdb-id" data-tmdb-id="${M}"
                    title="Copy TMDB ID (use with !summary ${M} or !cast ${M})">TMDB ${M}</button>`:""}async function G(c){let M=c.dataset.tmdbId;try{await navigator.clipboard.writeText(M),c.textContent="Copied!"}catch(P){f("copy TMDB id failed:",P),c.textContent=`ID ${M}`}setTimeout(()=>{c.textContent=`TMDB ${M}`},1200)}function V(){let c=s("#btfw-movie-suggest-modal");if(!c)return;let M=s("#btfw-movie-prev",c),P=s("#btfw-movie-next",c),r=s("#btfw-movie-page-label",c);r&&(r.textContent=`Page ${n.page} of ${n.totalPages}`),M&&(M.disabled=n.page<=1||n.loading),P&&(P.disabled=n.page>=n.totalPages||n.loading)}function j(c){let M=s("#btfw-movie-suggest-modal");if(!M)return;let P=s(".btfw-movie-results",M);if(!c.length){P.innerHTML='<p style="opacity:0.75;padding:8px 0;">No movies found. Try another search or filter.</p>';return}P.innerHTML=c.map(r=>`
      <div class="movie-result"
           data-id="${K(r.id)}"
           data-title="${K(r.title)}"
           data-poster="${K(r.posterPath||"")}"
           data-year="${K(r.releaseYear||"")}">
        <div class="movie-result__poster">
          <img src="${K($(r.posterPath))}" alt="${K(r.title)}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/154x231?text=No+Image'">
        </div>
        <div class="movie-result__info">
          <div class="movie-result__title">${K(r.title)}</div>
          <small style="opacity:0.7;">${K(r.releaseYear||"N/A")}</small>
          ${Y(r.id)}
        </div>
      </div>
    `).join(""),p(".movie-result",P).forEach(r=>{r.addEventListener("click",()=>{E=r.dataset.id,o=r.dataset.title,m=r.dataset.poster,g=r.dataset.year||null;let y=s("#btfw-movie-confirm-modal");if(!y)return;let _=g?` (${g})`:"";s("#btfw-confirm-movie-title",y).textContent=`${o}${_}`,oe()})})}async function W(){let c=s("#btfw-movie-suggest-modal");if(!c||n.loading)return;n.loading=!0,V();let M=s(".btfw-movie-results",c);M.innerHTML='<p style="opacity:0.75;padding:8px 0;">Searching\u2026</p>';try{await L();let P=await S("/api/search",{params:z()});n.totalPages=Math.max(1,P.totalPages||1),j(P.results||[]),a("runSearch",{page:n.page,totalPages:n.totalPages,count:(P.results||[]).length})}catch(P){f("runSearch failed:",P),M.innerHTML='<p style="opacity:0.75;padding:8px 0;">Search failed. Try again in a moment.</p>'}finally{n.loading=!1,V()}}async function ie(){let c=s("#btfw-movie-history");if(c){c.innerHTML='<p style="opacity:0.75;">Loading\u2026</p>';try{let P=(await S("/api/history",{params:{page:1,limit:10}})).results||[];if(!P.length){c.innerHTML='<p style="opacity:0.75;">No requests yet.</p>';return}c.innerHTML=P.map(r=>{let y=r.releaseYear?` (${K(r.releaseYear)})`:"";return`
          <div class="history-item">
            <img src="${K($(r.posterPath).replace("w154","w92"))}" alt="${K(r.movieTitle)}" loading="lazy"
                 onerror="this.src='https://via.placeholder.com/92x138?text=No+Image'">
            <div>
              <div class="history-item__title">${K(r.movieTitle)}${y}</div>
              <div class="history-item__meta">Requested by ${K(r.username)}</div>
              ${Y(r.movieId)}
            </div>
          </div>
        `}).join("")}catch(M){f("loadHistory failed:",M),c.innerHTML='<p style="opacity:0.75;">Could not load recent requests.</p>'}}}function oe(){let c=s("#btfw-movie-suggest-modal"),M=s("#btfw-movie-confirm-modal");M&&(c&&c.classList.add("btfw-movie-suggest-pending"),M.classList.add("is-active"))}function Z(){let c=s("#btfw-movie-suggest-modal"),M=s("#btfw-movie-confirm-modal");c&&c.classList.remove("btfw-movie-suggest-pending"),M&&M.classList.remove("is-active")}async function re(){let c=s("#btfw-movie-suggest-modal");if(c){a("openModal",{userRank:A}),c.classList.remove("btfw-movie-suggest-pending"),c.classList.add("is-active");try{await L(),await Promise.all([W(),ie()])}catch(M){f("openModal bootstrap failed:",M)}}}function J(){let c=s("#btfw-movie-suggest-modal");c&&(Z(),a("closeModal"),c.classList.remove("is-active"),s("#btfw-movie-search",c).value="",s(".btfw-movie-results",c).innerHTML="",n.query="",n.page=1,n.totalPages=1,E=null,o=null,m=null,g=null)}function ee(c,M,P){let r=P?` (${P})`:"";return`\u{1F3AC} Movie request: ${M}${r} \u2014 suggested by ${c}`}async function ae(){if(!E||!o)return;let c=(CLIENT==null?void 0:CLIENT.name)||"Anonymous";a("confirmSuggestion",{movieId:E,movieTitle:o}),Z();try{await u.play(),await S("/api/suggestions",{method:"POST",body:{movieId:Number(E),movieTitle:o,username:c,posterPath:m||null,releaseYear:g||null}}),w(ee(c,o,g)),await ie(),J()}catch(M){f("confirmSuggestion failed:",M),alert("Could not save your movie request. Please try again.")}}function te(){a("boot: start",{workerBase:t.getWorkerBase()}),x(),B(),F(),ce(".navbar, .navbar-nav, #nav-collapsible",{timeoutMs:5e3}).catch(()=>{}).then(()=>{k()?a("Button added successfully"):console.warn(l,"Failed to add nav button")})}return document.addEventListener("btfw:layoutReady",()=>{setTimeout(te,100)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{setTimeout(te,200)}):setTimeout(te,200),{name:"ext:movie-suggestion",open:re,close:J,getWorkerBase:t.getWorkerBase}});BTFW.define("feature:movie-suggestions",["ext:movie-suggestion"],async e=>e.init("ext:movie-suggestion"));})();
