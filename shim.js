(function(){
var B="__API__";
var LOCAL=/^\/(static\/|shim\.js|index\.html|app\.html|dashboard\.html|op\.html)/;
function fix(u){return (typeof u==="string"&&u.charAt(0)==="/"&&u.charAt(1)!=="/"&&!LOCAL.test(u))?B+u:u}
var f=window.fetch;
window.fetch=function(u,o){return f.call(this,fix(u),o)};
var xo=XMLHttpRequest.prototype.open;
XMLHttpRequest.prototype.open=function(){arguments[1]=fix(arguments[1]);return xo.apply(this,arguments)};
try{delete Navigator.prototype.serviceWorker}catch(e){}
function imgs(root){(root.querySelectorAll?root.querySelectorAll('img[src^="/"],source[src^="/"]'):[]).forEach(function(i){var s=i.getAttribute("src");if(s&&!LOCAL.test(s)&&s.charAt(1)!=="/")i.setAttribute("src",B+s)})}
document.addEventListener("DOMContentLoaded",function(){imgs(document);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.tagName==="IMG"&&n.getAttribute("src")&&n.getAttribute("src").charAt(0)==="/"&&!LOCAL.test(n.getAttribute("src")))n.setAttribute("src",B+n.getAttribute("src"));imgs(n)}});if(m.type==="attributes"&&m.target.tagName==="IMG"){var s=m.target.getAttribute("src");if(s&&s.charAt(0)==="/"&&s.charAt(1)!=="/"&&!LOCAL.test(s))m.target.setAttribute("src",B+s)}})}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]})});
})();
