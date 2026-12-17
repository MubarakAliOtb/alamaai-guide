/* ============ نظام الصور في الصفحتين التابعتين (m2/band.js) ============
   v158: رأس الصفحة ورقي والصورة مطبوعة بجانب النص، فلا يُرفع الرأس تحت الشريط العلوي ولا يتبدل لون الشريط.
   BX_SYNC تبقى لأن الصفحتين تناديانها بعد تبديل العرض أو الدور؛ وهي تزيل ما قد يكون بقي من الأصناف القديمة. */
(function(){
  if(window.BX_SYNC)return;
  function sync(){try{var D=document.documentElement,T=document.querySelector('body>header.top');D.classList.remove('bnd-hd');if(T)T.classList.remove('bnd-hd-clear','bnd-hd-tint');
    var a=document.querySelectorAll('.bnd-top');for(var i=0;i<a.length;i++)a[i].style.removeProperty('--bnd-up')}catch(e){}}
  window.BX_SYNC=sync;
  if(document.readyState!=='loading')sync();else document.addEventListener('DOMContentLoaded',sync);
})();
