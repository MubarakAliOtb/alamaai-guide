/* ================= بطاقات الدليل: إخراج إنفوجرافي لكل نوع =================
   مستلهم من لوحتي «School» و«Figma» في Behance: لوح لوني لكل نوع، وعناوين عريضة، وملصق النوع بأيقونته،
   وأرقام كبيرة، وبلاطات «افعل / لا تفعل» بعلامتيهما. بهوية الدليل وألوانها الثلاثة ودرجاتها الفاتحة، بلا ظلال ولا تدرجات.
   لا يتغير نص بطاقة ولا ترتيبها: يُضاف إلى البطاقة نوعها (data-k) ورمز النوع، والباقي في cd.css. */
const CD_IC={idea:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',tool:'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',quiz:'M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.2-1.5 2.4M12 17.5v.5',dd:'M5 12l4 4 10-10',quote:'M7 7h4v4c0 3-2 5-4 6M15 7h4v4c0 3-2 5-4 6',stat:'M4 20V10M10 20V4M16 20v-7M22 20H2',dilemma:'M12 3v18M5 7h14M3 13l2-6 2 6a2 2 0 0 1-4 0zM17 13l2-6 2 6a2 2 0 0 1-4 0z',try:'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4',tmr:'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4'};
{const PH0=fdPostHTML;fdPostHTML=function(p){let h=PH0.apply(this,arguments);try{
  h=h.replace('<article class="post','<article data-k="'+(p.k||'')+'" class="post cd');
  const d=CD_IC[p.k];if(d)h=h.replace(/<span class="p-kind" style="([^"]*)">/,(m,st)=>`<span class="p-kind" style="${st}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`)}catch(e){}
  return h}}
