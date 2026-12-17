const path={
 grid:'M3 5q0-2 2-2h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2ZM14 5q0-2 2-2h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2ZM3 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2H5q-2 0-2-2ZM14 16q0-2 2-2h3q2 0 2 2v3q0 2-2 2h-3q-2 0-2-2Z',
 hand:'M2 18v-6h4v8H2v-2m4-4 3-2h5a2 2 0 0 1 0 4h-3m4 0 4-3c2-1.5 4 1 2.3 2.7L16 20a4 4 0 0 1-3 .7L6 19M14 10l-4.1-4.1a2.8 2.8 0 0 1 4-3.8l.1.2.3-.2a2.7 2.7 0 0 1 3.9 3.8Z',
 heart:'M12 21 3.9 13C-2 6.5 6 .2 11 5.3L12 6.4 13.3 5C18.6.3 26 7 20.1 13Z',
 chat:'M12 3C6 3 2 6.5 2 11c0 2.5 1 4.5 3.4 6L4 21l5.7-1.8c7.6 1.2 12.3-3 12.3-8.2 0-4.4-4.5-8-10-8ZM8 11h.1m3.9 0h.1m3.9 0h.1',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5.5-6 14.5 0 20 6-5.5 6-14.5 0-20',
 down:'m6 9 6 6 6-6',close:'M5 5l14 14M5 19 19 5',check:'m4 13 5 5L20 6',menu:'M4 6h16M4 12h16M4 18h16',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 door:'M3 21h18M6 21V4h12v17M6 4l9-2v20l-9-1M12 12h.1',
 laptop:'M4 16V5q0-1 1-1h14q1 0 1 1v11m-16 0h16l2 4H2ZM10 8c-1 0-1.8 1.3-.7 2.4L12 13l2.7-2.6c1.5-1.6-.7-3.3-2.7-1.6-.8-.6-1.4-.8-2-.8',
 plant:'M12 21v-6Q3 15 3 6q8 0 9 9m0-2Q12 3 21 3q0 10-9 10M7 21h10',
 org:'M3 21h18M5 21V4l10-2v19m0-13h5v13M9 7h2M9 11h2M9 15h2',
 people:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20c0-7 15-7 15 0M17 5c4 1 4 6 0 7m1 3q4 1 4 5',
 sound:'M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8M19 5q7 7 0 14',plus:'M12 4v16M4 12h16',
 calendar:'M4 5h16v16H4ZM8 3v4m8-4v4M4 10h16m-12 5h2m4 0h2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
 copy:'M8 8h12v13H8zM4 16V4h12',play:'M7 4l13 8-13 8Z',pause:'M8 5v14m8-14v14',
 reset:'M3 11a9 9 0 1 1 2 7M3 5v6h6',pin:'M12 22C8 17 4 14 4 9a8 8 0 1 1 16 0c0 5-4 8-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'
}
function icon(name,size=20){return '<svg class="ico" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="'+path[name]+'"/></svg>'}
// Original rounded lettering. Common geometry for the wordmark and masthead.
const glyph={
 M:[79,'M10 73V10L39 51 69 10V73'],d:[55,'M46 9V73M46 51C46 22 9 22 9 51S46 80 46 51'],r:[36,'M10 31V73M10 50Q10 31 30 31'],
 H:[66,'M10 9V73M56 9V73M10 40H56'],e:[54,'M10 51H45C45 21 9 21 9 50C9 71 29 77 43 67'],
 l:[20,'M10 7V73'],p:[57,'M10 31V92M10 51C10 22 48 22 48 51C48 81 10 81 10 51'],
 c:[50,'M42 34C32 25 9 28 9 51C9 72 31 79 43 67'],o:[56,'M9 51C9 21 47 21 47 51C47 81 9 81 9 51Z'],
 m:[80,'M10 31V73M10 46C10 25 40 21 40 45V73M40 47C40 26 70 20 70 45V73'],
 s:[49,'M38 34C28 26 10 29 10 39C10 54 40 47 40 62C40 75 21 76 9 68'],
 i:[20,'M10 31V73M10 8v.4'],n:[56,'M10 31V73M10 48C10 26 46 20 46 47V73'],
 a:[57,'M47 31V73M47 51C47 22 9 22 9 51C9 81 47 81 47 51'],
 y:[53,'M8 31L26 72M45 31 19 92'],h:[56,'M10 7V73M10 48C10 26 46 20 46 47V73'],
 '.':[23,'M11 72v.4'],' ':[22,''],G:[73,'M60 18C43 0 9 7 9 41S54 82 64 62V45H45'],
 v:[53,'M8 31L26 73 45 31'],A:[68,'M8 73 32 10Q34 5 36 10L60 73M16 54H52'],b:[57,'M10 7V73M10 51C10 22 48 22 48 51C48 81 10 81 10 51'],
 t:[39,'M17 16V57Q17 74 32 72M6 32H31']
}
function lettering(words,accent,weight=16,space=3){
 let x=1,d=''; for(let i=0;i<words.length;i++){const [w,s]=glyph[words[i]];d+='<path transform="translate('+x+' 3)" '+(i>=accent?'stroke="var(--violet)" ':'')+'d="'+s+'"/>';x+=w+space}
 return '<svg aria-hidden="true" class="lettering" viewBox="0 0 '+(x+1)+' 106" fill="none" stroke="currentColor" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'
}
const gifts=['clock','chat','door','laptop','plant'],colors=['#85cbff','#c4a3fc','#ffda63','#ff9484','#90dfb9']
function heart(){return '<img draggable="false" class="heart" alt="" src="'+art[5]+'">'}
function body(i,hero=false){
 return '<span aria-hidden="true" class="body b'+i+'" style="--body:url('+art[i]+');--color:'+colors[i]+'"><span class="face"><span class="eyes"><i><b></b></i><i><b></b></i></span><span class="smile"></span></span>'+(hero?'<span class="charm">'+icon(gifts[i],42)+'</span>':'')+'</span>'
}
function portrait(i){return '<span class="portrait" style="background:'+colors[i]+'36">'+body(i)+'</span>'}
function brand(){return '<a class="brand" href="#home" aria-label="GiveAbility">'+heart()+lettering('GiveAbility',500,15,2)+'</a>'}
