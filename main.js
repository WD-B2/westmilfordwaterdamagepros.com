(function(){
var BP=768;
var de=document.documentElement;
var burger=document.getElementById("burger");
var drawer=document.getElementById("mobdrawer");
var overlay=document.getElementById("moboverlay");
var closeBtn=document.getElementById("mobclose");
function openNav(){drawer.classList.add("open");overlay.classList.add("open");burger.setAttribute("aria-expanded","true");de.style.overflow="hidden";}
function closeNav(){drawer.classList.remove("open");overlay.classList.remove("open");burger.setAttribute("aria-expanded","false");de.style.overflow="";}
if(burger){burger.addEventListener("click",function(){drawer.classList.contains("open")?closeNav():openNav();});}
if(overlay){overlay.addEventListener("click",closeNav);}
if(closeBtn){closeBtn.addEventListener("click",closeNav);}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeNav();}});
window.addEventListener("resize",function(){if(window.innerWidth>BP){closeNav();}});
var qs=document.querySelectorAll(".faq-q");
for(var i=0;i<qs.length;i++){qs[i].addEventListener("click",function(){
var open=this.getAttribute("aria-expanded")==="true";
var a=document.getElementById(this.getAttribute("aria-controls"));
this.setAttribute("aria-expanded",open?"false":"true");
a.style.maxHeight=open?"0px":a.scrollHeight+"px";});}
})();
