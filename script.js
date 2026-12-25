(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var P=[
{f:"01-aurelia-perfume",s:"aurelia",n:4,c:"Perfume & Luxury",t:"AURELIA — Luxury Fragrance Visuals & Ad",d:"Concept commercial campaign for a luxury botanical fragrance house. Warm amber lighting, sculpted glass reflections, and a 10-second sensory motion spot."},
{f:"02-vera-botanica",s:"vera-botanica",n:4,c:"Cosmetics & Skincare",t:"VERA BOTANICA — Organic Skincare Campaign",d:"Editorial skincare visual suite featuring botanical textures, natural stone surfaces, and a 10-second commercial video ad designed for clean beauty brands."},
{f:"03-olivara-skincare",s:"olivara",n:4,c:"Cosmetics & Skincare",t:"OLIVARA — Natural Soap & Body Butter Visuals",d:"Tactile product photography and 10-second motion showcase highlighting rich organic textures, warm sunlight shadows, and minimalist packaging."},
{f:"04-nova-supplement",s:"nova",n:4,c:"Food & Drinks",t:"NOVA — Plant-Based Supplement Jar Visuals",d:"Clean commercial product suite and 10-second promo video for a modern wellness supplement brand, engineered for e-commerce listings and launch ads."},
{f:"05-velora-drink",s:"velora",n:4,c:"Food & Drinks",t:"VELORA — Sparkling Botanical Drink Campaign",d:"Crisp, refreshing beverage visuals with condensation details, natural ingredients, and an energetic 10-second product commercial."},
{f:"06-kavello-coffee",s:"kavello",n:4,c:"Food & Drinks",t:"KAVELLO — Artisan Coffee Packaging & Ad",d:"Rich roasted coffee brand storytelling combining moody studio lighting, packaging consistency, and a 10-second atmospheric promo video."},
{f:"07-chinese-garden",s:"chinese-garden",n:4,v:2,c:"Ambient Loops 16:9",t:"Chinese Garden — 16:9 Atmospheric Visual Loop",d:"Serene 16:9 widescreen architectural and nature visual loop crafted for relaxation channels, digital displays, and ambient brand environments."},
{f:"08-cozy-fireplace",s:"cozy-fireplace",n:4,c:"Ambient Loops 16:9",t:"Cozy Winter Fireplace — 16:9 Ambience Loop",d:"Warm, cinema-grade 16:9 cabin hearth visual loop with realistic firelight glow, gentle snowfall outside, and immersive ambient atmosphere."},
{f:"09-aerox-audio",s:"aerox",n:5,c:"Tech & Audio",t:"AEROX — Wireless Studio Headphones Commercial Ad",d:"Multi-colorway commercial campaign and 20-second 180-degree orbital product video for flagship wireless headphones, featuring wet volcanic stone, carbon-fiber details, and studio rim lighting."},
{f:"10-noire-chocolate",s:"noire",n:4,c:"Food & Drinks",t:"NOIRÉ — Artisan Dark & White Chocolate Campaign",d:"Rich gourmet chocolate visual suite featuring dark sea-salt and white chocolate bars, raw cacao pods, warm golden lighting, and a sensory commercial video ad."},{f:"11-cedre-blanc",s:"cedre-blanc",n:4,c:"Perfume & Luxury",t:"CÈDRE BLANC — Niche Botanical Fragrance",d:"Architectural cold-slate studio photography and atmospheric mist commercial ad for a niche woody fragrance."},{f:"12-sonic-pods",s:"sonic-pods",n:4,c:"Tech & Audio",t:"SONIC PODS — Wireless Studio Earbuds",d:"Matte graphite true-wireless earbuds studio campaign, desktop lifestyle visuals, and 3D motion commercial."},{f:"13-maris-soap",s:"maris-soap",n:4,c:"Cosmetics & Skincare",t:"MARIS — Artisan Mineral Soap",d:"Handcrafted sea salt & mineral clay soap photography, spa lifestyle visuals, and 3D motion commercial."},{f:"14-nocturne-bleu",s:"nocturne-bleu",n:4,c:"Perfume & Luxury",t:"NOCTURNE BLEU — Luxury Eau de Parfum",d:"Midnight-sapphire glass fragrance campaign, Parisian golden-hour visuals, and high-speed water-impact motion ad."},{f:"15-velvet-bloom",s:"velvet-bloom",n:4,c:"Perfume & Luxury",t:"VELVET BLOOM — Feminine Eau de Parfum",d:"Haute-parfumerie rose flacon campaign, filigree gold cap macro details, and slow-motion mist spray commercial."},{f:"16-saffron-gold",s:"saffron-gold",n:4,c:"Cosmetics & Skincare",t:"SAFFRON & GOLD — Botanical Amber Soap",d:"Translucent amber-honey artisan soap with Damascus rose petals, saffron threads, 24k gold leaf, and slow-motion lather commercial."},{f:"17-winter-noel",s:"winter-noel",n:4,c:"Cosmetics & Skincare",t:"WINTER NOËL — Holiday Soap Gift Set",d:"Luxury emerald holiday gift box with handcrafted winter soaps, botanical bath oil, beechwood brush, and candlelit motion ad."},{f:"18-passion-noir",s:"passion-noir",n:4,c:"Perfume & Luxury",t:"PASSION NOIR — Niche Eau de Parfum",d:"Faceted ruby-garnet crystal flacon with passionfruit & dark cherry notes, plus viral 9:16 AI ASMR ice-breaking commercial."},{f:"19-pistache-noire",s:"pistache-noire",n:4,c:"Perfume & Luxury",t:"PISTACHE NOIR — Niche Eau de Parfum",d:"Faceted ruby-amber flacon with golden leaf cap, roasted pistachio & dark cherry notes, plus pistachio-shell reveal motion ad."},{f:"20-volt-speaker",s:"volt-speaker",n:3,c:"Tech & Audio",t:"VOLT — Portable Bass Speaker",d:"IP67 waterproof rugged Bluetooth speaker in 2027 Aqua Splash colorway, featuring bullet-time bass water-droplet slow-motion commercial."},{f:"21-brevo-espresso",s:"brevo-espresso",n:3,c:"Tech & Audio",t:"BREVO — Portable Travel Espresso",d:"Cordless battery-powered 20-bar travel espresso maker for alpine camping and road trips, featuring real-time crema extraction video."}
];
var FAQ=[
["How do I send you my product if I am located overseas?","No physical shipping is required. Simply take 2–3 clear photos of your product packaging on a smartphone in good natural light and send them via email or a Google Drive / Dropbox link."],
["Will my brand logo and label text remain accurate?","Yes. We preserve your exact packaging shape, brand colors, logo, and label typography so your real product integrates seamlessly into a high-end studio environment without distortion."],
["What file formats and resolutions will I receive?","All product images are delivered in high-resolution PNG/JPG formats ready for Amazon, Shopify, and digital ads. Commercial videos are delivered in crisp Full HD MP4 format with custom sound design."],
["What is your typical turnaround time and are revisions included?","Static photo suites are delivered within 2–3 business days, and complete photo + video ad packages take 4 days. Every package includes 1 to 2 rounds of revisions to ensure the visuals match your exact brand vision."],
["How do payment and commercial usage rights work?","Once we confirm your project scope via email, we lock in the timeline and package. Final files are delivered via a private cloud download link with full commercial usage rights for your brand."]];
var EXT=["png","jpg","jpeg","webp"],known={};
function getNames(f,base){
 var alt=f.replace(/^\d+-/,"");
 var list=[base];
 if(alt&&alt!==base){
  var m=base.match(/(-0\d+|-video(?:-0\d+)?)$/);
  if(m)list.push(alt+m[1]);
 }
 return list;
}
function setImg(img,f,name){
 var names=getNames(f,name);
 var exts=known[f]?[known[f]].concat(EXT.filter(function(e){return e!==known[f]})):EXT;
 var combos=[];
 names.forEach(function(nm){exts.forEach(function(ex){combos.push({nm:nm,ex:ex})})});
 var i=0;
 function go(){
  if(i>=combos.length){img.dispatchEvent(new Event("missing"));return}
  img.src=f+"/"+combos[i].nm+"."+combos[i].ex;
 }
 img.onerror=function(){i++;go()};
 img.onload=function(){known[f]=combos[i].ex;img.classList.add("ok")};
 go();
}
function setVid(vid,f,base,onReady){
 var names=getNames(f,base),i=0;
 function go(){
  if(i>=names.length){vid.dispatchEvent(new Event("vidmissing"));return}
  vid.src=f+"/"+names[i]+".mp4";
 }
 vid.onerror=function(){i++;go()};
 if(onReady)vid.addEventListener("loadeddata",onReady,{once:true});
 go();
}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove("show")},2200)}
var root=document.documentElement;
function theme(m){root.setAttribute("data-theme",m);var n=m==="dark";$("#themeLbl").textContent=n?"Day":"Night";$(".ico").textContent=n?"☀":"☾";$("#theme").setAttribute("aria-label",n?"Switch to day mode":"Switch to night mode");try{localStorage.setItem("zv-theme",m)}catch(e){}}
var saved=null;try{saved=localStorage.getItem("zv-theme")}catch(e){}
theme(saved==="dark"?"dark":"light");
$("#theme").addEventListener("click",function(){theme(root.getAttribute("data-theme")==="dark"?"light":"dark")});
$("#menu").addEventListener("click",function(){var o=$("#nav").classList.toggle("open");this.setAttribute("aria-expanded",o)});
$$("#nav a").forEach(function(a){a.addEventListener("click",function(){$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false")})});
$$("[data-img]").forEach(function(im){var p=im.getAttribute("data-img").split("/");setImg(im,p[0],p[1])});
var rv=$("#reel video");
if(rv){
 rv.addEventListener("playing",function(){rv.classList.add("on")});
 setVid(rv,"01-aurelia-perfume","aurelia-video",function(){var pp=rv.play&&rv.play();if(pp&&pp.catch)pp.catch(function(){})});
 rv.addEventListener("vidmissing",function(){rv.remove()});
}
var cats=["All","Perfume & Luxury","Cosmetics & Skincare","Food & Drinks","Tech & Audio","Ambient Loops 16:9"],grid=$("#grid");
$("#filters").innerHTML=cats.map(function(c,i){return '<button type="button" data-c="'+esc(c)+'" aria-pressed="'+(i===0)+'">'+esc(c)+"</button>"}).join("");
grid.innerHTML=P.map(function(p,i){var h=p.t.split(" — ");return '<article class="card rv" data-i="'+i+'" data-c="'+esc(p.c)+'" tabindex="0" role="button" aria-label="Open project: '+esc(p.t)+'"><div class="media"><img alt="'+esc(p.t)+'" loading="lazy"><video muted loop playsinline preload="none" aria-hidden="true"></video></div><span class="badge">'+esc(p.c)+"</span><h3>"+esc(h[0])+"</h3><p>"+esc(h[1])+'</p><span class="more">View project</span></article>'}).join("");
$$(".card").forEach(function(card){
 var p=P[card.getAttribute("data-i")],v=$("video",card),im=$("img",card),playing=false;
 setImg(im,p.f,p.s+"-01");
 im.addEventListener("missing",function(){card.hidden=true});
 function startPlay(){var r=v.play();if(r&&r.then)r.then(function(){if(playing)v.classList.add("on")}).catch(function(){})}
 function on(){
  playing=true;
  if(!v.getAttribute("src")){
   var vBase=p.v>1?p.s+"-video-01":p.s+"-video";
   setVid(v,p.f,vBase,function(){if(playing)startPlay()});
  }else{
   startPlay();
  }
 }
 function off(){playing=false;v.classList.remove("on");v.pause();try{v.currentTime=0}catch(e){}}
 if(window.matchMedia("(hover:hover)").matches){card.addEventListener("mouseenter",on);card.addEventListener("mouseleave",off)}
 card.addEventListener("click",function(){off();openP(p,im.currentSrc||im.src)});
 card.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();card.click()}});
});
$("#filters").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var c=b.getAttribute("data-c");
 $$("#filters button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
 $$(".card").forEach(function(k){k.hidden=!(c==="All"||k.getAttribute("data-c")===c)})});
var dlg=$("#modal"),body=$("#mBody"),zoom=$("#zoom");
function openP(p,poster){
 var g="";for(var i=1;i<=p.n;i++)g+='<img alt="'+esc(p.t)+" — image "+i+'" data-n="'+p.s+"-0"+i+'">';
 var vCount=p.v||1,vHtml="";
 for(var vi=1;vi<=vCount;vi++){
  var vb=vCount>1?p.s+"-video-0"+vi:p.s+"-video";
  vHtml+='<video controls playsinline preload="metadata"'+(vi===1?' poster="'+esc(poster)+'"':'')+' data-vb="'+vb+'"></video>';
 }
 body.innerHTML='<div class="mb"><span class="badge">'+esc(p.c)+"</span><h2>"+esc(p.t)+'</h2><p class="sub">'+esc(p.d)+"</p>"+vHtml+'<div class="gal">'+g+"</div></div>";
 $$("video",body).forEach(function(mv){
  setVid(mv,p.f,mv.getAttribute("data-vb"));
  mv.addEventListener("vidmissing",function(){mv.remove()});
 });
 $$(".gal img",body).forEach(function(im){setImg(im,p.f,im.getAttribute("data-n"));im.addEventListener("missing",function(){im.remove()});im.addEventListener("click",function(){$("img",zoom).src=im.src;zoom.hidden=false})});
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");
 dlg.scrollTop=0;document.body.style.overflow="hidden";
}
function closeP(){$$("video",body).forEach(function(v){v.pause()});zoom.hidden=true;if(dlg.close)dlg.close();else dlg.removeAttribute("open");body.innerHTML="";document.body.style.overflow=""}
$("#close").addEventListener("click",closeP);
dlg.addEventListener("cancel",function(e){e.preventDefault();if(!zoom.hidden)zoom.hidden=true;else closeP()});
zoom.addEventListener("click",function(){zoom.hidden=true});
$("#faqList").innerHTML=FAQ.map(function(q,i){return '<div class="fq"><button type="button" id="q'+i+'" aria-expanded="false" aria-controls="a'+i+'">'+esc(q[0])+'</button><div class="fa" id="a'+i+'" role="region" aria-labelledby="q'+i+'"><div><p>'+esc(q[1])+"</p></div></div></div>"}).join("");
$("#faqList").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var o=b.getAttribute("aria-expanded")==="true";b.setAttribute("aria-expanded",!o);$("#"+b.getAttribute("aria-controls")).classList.toggle("open",!o)});
$$("[data-pick]").forEach(function(a){a.addEventListener("click",function(){$("#pkg").value=a.getAttribute("data-pick")})});
var addr=["hello.zenvistastudio","gmail.com"].join("@");
$("#addr").textContent=addr;
$("#copy").addEventListener("click",function(){
 function ok(){toast("Copied to clipboard!")}
 function old(){var t=document.createElement("textarea");t.value=addr;t.setAttribute("readonly","");t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();try{document.execCommand("copy");ok()}catch(e){toast(addr)}document.body.removeChild(t)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(addr).then(ok,old);else old();
});
var form=$("#form"),msg=$("#fmsg");
form.addEventListener("submit",function(e){
 e.preventDefault();var d=new FormData(form),btn=$("button[type=submit]",form);btn.disabled=true;msg.textContent="Sending…";
 function done(t){msg.textContent=t;btn.disabled=false}
 fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(d).toString()})
 .then(function(r){if(!r.ok)throw 0;form.reset();done("Thank you! Your inquiry was sent. I’ll reply by email within one business day.")})
 .catch(function(){var b="Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\nPackage: "+d.get("package")+"\n\n"+d.get("details");location.href="mailto:"+addr+"?subject="+encodeURIComponent("Project inquiry: "+d.get("package"))+"&body="+encodeURIComponent(b);done("Your email app should open with the message ready. If it doesn’t, use the Copy Email button above.")});
});
var rs=$$(".rv");
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});rs.forEach(function(r){io.observe(r)})}else rs.forEach(function(r){r.classList.add("in")});
})();














