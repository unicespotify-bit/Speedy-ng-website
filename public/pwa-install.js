(function(){
  if(!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/sw.js").catch(function(){});
  var standalone=window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone===true;
  if(standalone) return;
  var ua=navigator.userAgent||"";
  var isIOS=/iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  var deferredPrompt=null;
  var dismissed=localStorage.getItem("speedy_pwa_prompt_dismissed")==="1";
  var style=document.createElement("style");
  style.textContent="#speedyInstallCard{position:fixed;z-index:9999;left:14px;right:14px;bottom:16px;max-width:480px;margin:auto;padding:16px 18px;border:1px solid #ffd43b;border-radius:16px;background:#102b50;color:#fff;font:14px Arial,sans-serif;box-shadow:0 12px 38px #0009}#speedyInstallCard strong{display:block;font-size:15px;margin:0 28px 7px 0}#speedyInstallCard p{margin:0 0 12px;color:#d6e5fa;line-height:1.5;font-size:12px}#speedyInstallCard button{border:0;border-radius:9px;padding:10px 14px;background:#ffd43b;color:#10213b;font-weight:800}#speedyInstallCard .speedy-close{position:absolute;right:10px;top:9px;background:transparent;color:#fff;font-size:20px;padding:2px 7px}#speedyInstallCard .speedy-actions{display:flex;gap:9px;align-items:center}#speedyInstallCard .speedy-later{background:#294768;color:#fff}";
  document.head.appendChild(style);
  function showCard(title,message,buttonText,action){
    if(dismissed||document.getElementById("speedyInstallCard")) return;
    var card=document.createElement("section");card.id="speedyInstallCard";card.setAttribute("role","dialog");card.setAttribute("aria-label","Install Speedy.ng");
    var close=document.createElement("button");close.className="speedy-close";close.type="button";close.setAttribute("aria-label","Close");close.textContent="×";
    var heading=document.createElement("strong");heading.textContent=title;
    var para=document.createElement("p");para.textContent=message;
    var actions=document.createElement("div");actions.className="speedy-actions";
    var primary=document.createElement("button");primary.type="button";primary.textContent=buttonText;primary.addEventListener("click",action);
    var later=document.createElement("button");later.type="button";later.className="speedy-later";later.textContent="Not now";later.addEventListener("click",dismiss);
    close.addEventListener("click",dismiss);actions.append(primary,later);card.append(close,heading,para,actions);document.body.appendChild(card);
  }
  function dismiss(){var card=document.getElementById("speedyInstallCard");if(card)card.remove();localStorage.setItem("speedy_pwa_prompt_dismissed","1");dismissed=true;}
  if(isIOS){
    window.addEventListener("load",function(){showCard("Add Speedy.ng to your iPhone","Open this website in Safari, tap the Share button, then choose “Add to Home Screen” and tap Add.","How to install",function(){var p=document.querySelector("#speedyInstallCard p");if(p)p.textContent="In Safari: tap Share (the square with an arrow), select Add to Home Screen, then tap Add.";});});
    return;
  }
  window.addEventListener("beforeinstallprompt",function(event){event.preventDefault();deferredPrompt=event;if(!dismissed)showCard("Install Speedy.ng","Add Speedy.ng to your home screen for quick, app-like access.","Install App",async function(){if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;var card=document.getElementById("speedyInstallCard");if(card)card.remove();});});
  window.addEventListener("appinstalled",function(){var card=document.getElementById("speedyInstallCard");if(card)card.remove();localStorage.setItem("speedy_pwa_prompt_dismissed","1");});
})();
