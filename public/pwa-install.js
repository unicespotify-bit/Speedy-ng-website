(function(){
  var standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
  var ua=navigator.userAgent||"";
  var isIOS=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var deferredPrompt=null,card=null,registration=null;
  function removeCard(){if(card){card.remove();card=null;}}
  var style=document.createElement("style");
  style.textContent="#speedyInstallCard{position:fixed;z-index:99999;left:14px;right:14px;bottom:16px;max-width:480px;margin:auto;padding:17px 18px;border:1px solid #ffd43b;border-radius:16px;background:#102b50;color:#fff;font:14px Arial,sans-serif;box-shadow:0 12px 38px #0009}#speedyInstallCard strong{display:block;font-size:16px;margin:0 28px 7px 0}#speedyInstallCard p{margin:0 0 12px;color:#d6e5fa;line-height:1.5;font-size:13px}#speedyInstallCard button{border:0;border-radius:9px;padding:11px 14px;background:#ffd43b;color:#10213b;font-weight:800}#speedyInstallCard .speedy-close{position:absolute;right:10px;top:9px;background:transparent;color:#fff;font-size:20px;padding:2px 7px}#speedyInstallCard .speedy-actions{display:flex;gap:9px;align-items:center;flex-wrap:wrap}#speedyInstallCard .speedy-later{background:#294768;color:#fff}";
  document.head.appendChild(style);
  function show(title,message,buttonText,action,secondary){
    removeCard();card=document.createElement("section");card.id="speedyInstallCard";card.setAttribute("role","dialog");card.setAttribute("aria-label",title);
    var close=document.createElement("button");close.className="speedy-close";close.type="button";close.setAttribute("aria-label","Close");close.textContent="×";close.onclick=removeCard;
    var h=document.createElement("strong");h.textContent=title;var p=document.createElement("p");p.textContent=message;
    var row=document.createElement("div");row.className="speedy-actions";var main=document.createElement("button");main.type="button";main.textContent=buttonText;main.onclick=action;row.appendChild(main);
    if(secondary){var later=document.createElement("button");later.type="button";later.className="speedy-later";later.textContent="Not now";later.onclick=removeCard;row.appendChild(later);}
    card.append(close,h,p,row);document.body.appendChild(card);
  }
  function showInstall(){
    if(standalone||localStorage.getItem("speedy_pwa_installed")==="yes")return;
    if(isIOS){show("Install Speedy.ng","On iPhone or iPad, open this page in Safari, tap Share, choose Add to Home Screen, then tap Add.","How to install",function(){var p=card&&card.querySelector("p");if(p)p.textContent="In Safari, tap the Share icon, scroll down to Add to Home Screen, then tap Add.";},true);return;}
    show("Install Speedy.ng","Add Speedy.ng to your home screen for quick access.","Install App",async function(){
      if(!deferredPrompt){var p=card&&card.querySelector("p");if(p)p.textContent="Chrome is preparing the install option. If it does not appear, this browser may not currently allow website installation.";return;}
      var promptEvent=deferredPrompt;deferredPrompt=null;try{await promptEvent.prompt();await promptEvent.userChoice;}catch(e){}removeCard();
    },true);
  }
  function showUpdate(){if(!standalone)return;show("Speedy.ng update available","A newer version is ready. Update now to use the latest version.","Update now",function(){if(registration&&registration.waiting)registration.waiting.postMessage({type:"SKIP_WAITING"});},false);}
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("/sw.js").then(function(reg){registration=reg;if(reg.waiting&&navigator.serviceWorker.controller)showUpdate();reg.addEventListener("updatefound",function(){var worker=reg.installing;if(!worker)return;worker.addEventListener("statechange",function(){if(worker.state==="installed"&&navigator.serviceWorker.controller)showUpdate();});});}).catch(function(){});
    navigator.serviceWorker.addEventListener("controllerchange",function(){window.location.reload();});
  }
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredPrompt=e;});
  window.addEventListener("appinstalled",function(){standalone=true;localStorage.setItem("speedy_pwa_installed","yes");removeCard();});
  window.addEventListener("load",showInstall);
})();