(function(){
 const block=document.getElementById('plc-demo-block');
 if(!block)return;
 const video=block.querySelector('video');
 if(!video)return;
 function show(){block.hidden=false;}
 video.addEventListener('loadedmetadata',show,{once:true});
 video.addEventListener('error',()=>{block.hidden=true;},{once:true});
 // The file is not shipped until its owner adds assets/Media2.mp4.
 // Browser video element can load from local files as well as GitHub Pages.
 video.load();
})();
