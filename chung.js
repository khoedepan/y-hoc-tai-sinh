/* nối 2 chữ cuối bằng khoảng trắng không ngắt, để dòng cuối không còn 1 chữ lẻ */
document.querySelectorAll("h1,h2,h3,h4,p,li,blockquote,cite,figcaption,td,.the-ten,.sp b,.sp i,.o .so,.nen-tang b,.cam-ket b,.cach-lam b").forEach(function(el){
  var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,last=null;
  while(n=w.nextNode()){if(n.nodeValue.trim())last=n;}
  if(!last)return;
  var t=last.nodeValue.replace(/\s+$/,""),i=t.lastIndexOf(" ");
  if(i>0&&t.length-i<=16)last.nodeValue=t.slice(0,i)+"\u00a0"+t.slice(i+1)+last.nodeValue.slice(t.length);
});

/* menu điện thoại */
var nm=document.querySelector(".mo-menu"),nv=document.querySelector(".dau nav");
nm.addEventListener("click",function(){var m=nv.classList.toggle("mo");nm.setAttribute("aria-expanded",m);nm.textContent=m?"Đóng":"Menu";});
/* bấm vào giấy để xem to */
var ds=document.querySelectorAll(".giay button");
if(ds.length){
  var d=document.createElement("dialog");d.className="xem-to";d.innerHTML='<button type="button">Đóng</button><img alt="">';document.body.appendChild(d);
  ds.forEach(function(b){b.addEventListener("click",function(){var i=b.querySelector("img");d.querySelector("img").src=i.src;d.querySelector("img").alt=i.alt;d.showModal();});});
  d.addEventListener("click",function(e){if(e.target.tagName!=="IMG")d.close();});
}
/* link cũ dạng #hop-tac thì đưa sang trang mới */
(function(){
  var m={"#dau-hieu":"tuoi-chuyen-giao.html","#loi-song":"loi-song.html","#nhip-ngay":"loi-song.html","#triet-ly":"loi-song.html","#bai-viet":"bai-viet.html","#thao-duoc":"san-pham.html","#ve-an":"ve-an.html","#hop-tac":"hop-tac.html","#hoi-dap":"tuoi-chuyen-giao.html"}[location.hash];
  if(m&&!document.querySelector(location.hash))location.replace(m);
})();
