(function(){
  var v=document.getElementById('viewer'); if(!v) return;
  var q=new URLSearchParams(location.search), p=q.get('p'), hash=p?'#page='+p:'';
  function wire(url){
    v.src=url+hash;
    [].forEach.call(document.querySelectorAll('[data-dl]'),function(a){a.href=url;a.setAttribute('download',v.dataset.file);});
    [].forEach.call(document.querySelectorAll('[data-open]'),function(a){a.href=url+hash;});
    if(q.get('dl')==='1'){var a=document.querySelector('[data-dl]'); if(a) a.click();}
  }
  if(window.PDF_B64){ // deployed: PDF lives inside the encrypted page
    var b=atob(window.PDF_B64), u=new Uint8Array(b.length);
    for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i);
    wire(URL.createObjectURL(new Blob([u],{type:'application/pdf'})));
  } else wire(v.dataset.pdf); // local mockup
})();
