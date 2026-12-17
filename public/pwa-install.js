(function(){
  if(!("serviceWorker" in navigator)) return;
  var registration=null;
  navigator.serviceWorker.register("/sw.js").then(function(reg){registration=reg;checkWaiting(reg);reg.addEventListener("updatefound",function(){var worker=reg.installing;if(!worker)return;worker.addEventListener("statechange",function(){if(worker.state==="installed"&&navigator.serviceWorker.controller){showUpdate();}});});}).catch(function(){});
  var standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
  var ua=navigator.userAgent||"";
  var isIOS=/iPad|iPhone|iPod/.test(ua)&&!window.MSStream;
  var deferredPrompt=null;
  var card=null;
  var style=document.createElement("style");
  style.textContent="#speedyInstallCard{position:fixed;z-index:99999;left:14px;right:14px;bottom:16px;max-width:480px;margin:auto;padding:17px 18px;border:1px solid #ffd43b;border-radius:16px;background:#102b50;color:#fff;font:14px Arial,sans-serif;box-shadow:0 12px 38px #0009}#speedyInstallCard strong{display:block;font-size:16px;margin:0 28px 7px 0}#speedyInstallCard p{margin:0 0 12px;color:#d6e5fa;line-height:1.5;font-size:13px}#speedyInstallCard button{border:0;border-radius:9px;padding:11px 14px;background:#ffd43b;color:#10213b;font-weight:800}#speedyInstallCard .speedy-close{position:absolute;right:10px;top:9px;background:transparent;color:#fff;font-size:20px;padding:2px 7px}#speedyInstallCard .speedy-actions{display:flex;gap:9px;align-items:center;flex-wrap:wrap}#speedyInstallCard .speedy-later{background:#294768;color:#fff}";
  document.head.appendChild(style);
  function removeCard(){if(card){card.remove();card=null;}}
  function show(title,message,buttonText,action,secondary){
    removeCard();card=document.createElement("section");card.id="speedyInstallCard";card.setAttribute("role","dialog");card.setAttribute("aria-label",title);
    var close=document.createElement("button");close.className="speedy-close";close.type="button";close.setAttribute("aria-label","Close");close.textContent="×";close.onclick=removeCard;
    var h=document.createElement("strong");h.textContent=title;var p=document.createElement("p");p.textContent=message;
    var row=document.createElement("div");row.className="speedy-actions";
    var main=document.createElement("button");main.type="button";main.textContent=buttonText;main.onclick=action;row.appendChild(main);
    if(secondary){var later=document.createElement("button");later.type="button";later.className="speedy-later";later.textContent="Not now";later.onclick=removeCard;row.appendChild(later);}
    card.append(close,h,p,row);document.body.appendChild(card);
  }
  function showInstall(){
    if(standalone)return;
    if(isIOS){show("Install Speedy.ng","Add Speedy.ng to your iPhone: tap Share in Safari, choose “Add to Home Screen”, then tap Add.","How to install",function(){var p=card&&card.querySelector("p");if(p)p.textContent="In Safari, tap the Share icon, scroll down to Add to Home Screen, then tap Add.";},true);return;}
    show("Install Speedy.ng","Keep Speedy.ng on your phone's home screen for quick access.","Install App",async function(){
      if(deferredPrompt){deferredPrompt.prompt();try{await deferredPrompt.userChoice;}catch(e){}deferredPrompt=null;removeCard();}
      else{var p=card&&card.querySelector("p");if(p)p.textContent="Chrome has not made its install button available yet. Open Chrome's menu (⋮) and choose “Install app” or “Add to Home screen”. If neither appears, Chrome may not consider the site install-ready yet.";}
    },true);
  }
  function checkWaiting(reg){if(reg&&reg.waiting&&navigator.serviceWorker.controller)showUpdate();}
  function showUpdate(){if(!standalone)return;show("Speedy.ng update available","A newer version is ready. Update now to use the latest version.","Update now",function(){if(registration&&registration.waiting)registration.waiting.postMessage({type:"SKIP_WAITING"});},false);}
  navigator.serviceWorker.addEventListener("controllerchange",function(){window.location.reload();});
  window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredPrompt=e;if(!standalone&&!isIOS){if(card){var p=card.querySelector("p");if(p)p.textContent="Install Speedy.ng on your phone for quick access.";var b=card.querySelector(".speedy-actions button");if(b)b.textContent="Install App";}}});
  window.addEventListener("appinstalled",function(){standalone=true;removeCard();});
  window.addEventListener("load",function(){if(!standalone)showInstall();});
})();