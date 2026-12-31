import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Heart, Stars, Music2, ChevronRight, ChevronLeft, Play, Pause, Sparkles, MailOpen, Volume2 } from 'lucide-react';
import './style.css';

const photos = Array.from({length:17},(_,i)=>`/photos/memory-${String(i+1).padStart(2,'0')}.webp`);
const captions = [
  'A thousand little things I never want to forget.',
  'Your smile has a way of making ordinary days feel special.',
  'Some of my favourite places are simply wherever you are.',
  'Thank you for being part of the little chapters of my year.',
  'Even the simplest moments became memories with you.'
];
const pages = ['A little universe','Our memories','A year in moments','Little things','A letter for you','One last thing'];

function App(){
  const [page,setPage]=useState(0);
  const [slide,setSlide]=useState(0);
  const [letterOpen,setLetterOpen]=useState(false);
  const [noCount,setNoCount]=useState(0);
  const [answer,setAnswer]=useState('');
  const [playing,setPlaying]=useState(false);
  const [musicReady,setMusicReady]=useState(false);
  const chann=useRef(null), alfaz=useRef(null);
  const [stars] = useState(()=>Array.from({length:95},(_,i)=>({left:`${(i*37.17)%100}%`,top:`${(i*61.31)%100}%`,delay:`${(i%9)*-.7}s`,size:i%8===0?3:1.5}))); 

  const pauseAll=()=>{[chann.current,alfaz.current].forEach(a=>{if(a){a.pause();a.currentTime=0}});setPlaying(false)};
  const changePage=(n)=>{pauseAll();setPage(Math.max(0,Math.min(5,n)));if(n===2)setSlide(0);};
  const playForPage=(n)=>{
    const audio=n===2?chann.current:n===5?alfaz.current:null;
    if(!audio){setPlaying(false);return;}
    pauseAll();audio.play().then(()=>setPlaying(true)).catch(()=>{setPlaying(false);setMusicReady(false)});
  };
  const toggleMusic=()=>{
    const audio=page===2?chann.current:page===5?alfaz.current:null;
    if(!audio)return;
    if(audio.paused){audio.play().then(()=>setPlaying(true)).catch(()=>setMusicReady(false));}else{audio.pause();setPlaying(false)}
  };
  useEffect(()=>{if(page===2){const t=setInterval(()=>setSlide(s=>(s+1)%photos.length),4300);return()=>clearInterval(t)}},[page]);
  const next=()=>changePage(page+1),prev=()=>changePage(page-1);
  const start=()=>{changePage(1);};

  return <div className="site-shell">
    <div className="sky" aria-hidden="true">{stars.map((s,i)=><i key={i} className="star" style={{left:s.left,top:s.top,animationDelay:s.delay,width:s.size,height:s.size}}/>)}<div className="nebula n1"/><div className="nebula n2"/></div>
    <audio ref={chann} src="/music/chann-song.mp3" preload="metadata" onEnded={()=>setPlaying(false)} />
    <audio ref={alfaz} src="/music/alfaz-song.mp3" preload="metadata" onEnded={()=>setPlaying(false)} />
    <header className="topbar"><a className="brand" href="#home" onClick={e=>{e.preventDefault();changePage(0)}}><span className="brand-icon">✦</span> a year of us</a><div className="progress">{pages.map((p,i)=><button key={p} aria-label={`Go to ${p}`} className={i===page?'active':''} onClick={()=>changePage(i)} />)}</div><span className="page-count">{String(page+1).padStart(2,'0')} / 06</span></header>
    <main className="main-content">
      {page===0&&<section className="hero page-enter" id="home"><div className="eyebrow"><Stars size={15}/> A LITTLE NOTE BEFORE THE YEAR ENDS</div><p className="small-kicker">for the girl who made this year brighter</p><h1>My favourite<br/><em>part of the year</em><span className="title-star"> ✧</span></h1><p className="hero-copy">If I could gather all the moments that made this year beautiful, so many of them would have you in them.</p><button className="primary-btn" onClick={start}>Take a little journey with me <ChevronRight size={18}/></button><div className="scroll-hint"><span/> made of memories, stardust & you</div></section>}

      {page===1&&<section className="page-enter content-page"><div className="section-heading"><div className="eyebrow"><Sparkles size={15}/> CHAPTER ONE</div><h2>Little moments,<br/><em>forever memories.</em></h2><p>Here are a few pieces of our story. Every picture holds a moment I’m glad I got to share with you.</p></div><div className="photo-grid">{photos.slice(0,8).map((src,i)=><figure className={`memory-card card-${i%4}`} key={src}><img src={src} loading="lazy"/><figcaption><span>✧</span> memory no. {String(i+1).padStart(2,'0')}</figcaption></figure>)}</div><div className="center-actions"><button className="text-btn" onClick={next}>There’s more to this story <ChevronRight size={17}/></button></div></section>}

      {page===2&&<section className="page-enter content-page movie-page"><div className="eyebrow"><Music2 size={15}/> CHAPTER TWO · THE LITTLE MOVIE</div><h2>A year, in <em>little frames.</em></h2><p className="subcopy">Let these moments play like a tiny movie. The music starts when you press play.</p><div className="movie-frame"><img key={photos[slide]} src={photos[slide]} alt={`Memory ${slide+1}`}/><div className="movie-vignette"/><div className="movie-caption"><span>MEMORY {String(slide+1).padStart(2,'0')}</span><p>{captions[slide%captions.length]}</p></div><div className="movie-controls"><button onClick={()=>setSlide(s=>(s-1+photos.length)%photos.length)} aria-label="Previous photo"><ChevronLeft/></button><div className="dots">{photos.slice(0,9).map((_,i)=><i key={i} className={i===slide?'on':''}/>)}</div><button onClick={()=>setSlide(s=>(s+1)%photos.length)} aria-label="Next photo"><ChevronRight/></button></div></div><div className="music-row"><button className="music-btn" onClick={()=>{if(!musicReady){setMusicReady(true);playForPage(2)}else toggleMusic()}}>{playing?<Pause size={17}/>:<Play size={17}/>} {playing?'Pause Chann':'Play Chann'}</button><span><Volume2 size={14}/> Chann · Udta Teer</span></div><p className="tiny-note">Add your own licensed MP3 to public/music/chann-udta-teer.mp3 to enable playback.</p><div className="center-actions"><button className="text-btn" onClick={next}>A few things I want you to know <ChevronRight size={17}/></button></div></section>}

      {page===3&&<section className="page-enter content-page reasons-page"><div className="eyebrow"><Heart size={15}/> CHAPTER THREE</div><h2>It’s the little things<br/><em>that stay with me.</em></h2><p className="subcopy">I don’t need a grand reason to be grateful for you. Sometimes it’s the smallest things.</p><div className="reason-list"><article><span>01</span><div><h3>Your presence</h3><p>Some days felt lighter simply because you were in them.</p></div><b>✧</b></article><article><span>02</span><div><h3>The memories we made</h3><p>From ordinary afternoons to the moments we still talk about — I treasure them.</p></div><b>♡</b></article><article><span>03</span><div><h3>The way you are</h3><p>Your laugh, your expressions, your little habits. All the things that make you you.</p></div><b>✦</b></article><article><span>04</span><div><h3>What this year taught me</h3><p>That having someone special in your life can make even an imperfect year meaningful.</p></div><b>☾</b></article></div><div className="center-actions"><button className="text-btn" onClick={next}>I wrote you something <ChevronRight size={17}/></button></div></section>}

      {page===4&&<section className="page-enter content-page letter-page"><div className="eyebrow"><MailOpen size={15}/> CHAPTER FOUR · JUST FOR YOU</div><h2>A letter, <em>from my heart.</em></h2><p className="subcopy">There are some things I’d rather say slowly, and with all my heart.</p><div className={`letter-scene ${letterOpen?'opened':''}`}><div className="envelope-back"/><div className="letter-paper"><div className="letter-content"><p className="letter-date">TO MY FAVOURITE PERSON</p><h3>Hey you,</h3><p>I don’t know how to put an entire year into words, but I know this: your presence made it a year I’ll always remember.</p><p>Thank you for the laughter, the little moments, the memories, and for being a part of my world. I’m grateful for the good days, and I’ve learned from the difficult ones too.</p><p>I don’t expect a perfect story. I just wanted you to know that what we shared matters to me, and that I still have hope for the chapters ahead.</p><p>But who am I if not yours? And where am I supposed to take all this love if it no longer reaches you? What am I supposed to do with all of it? Don’t tell me to love myself. I don’t know how to put all of this love somewhere else.</p><p>I have my whole life ahead of me — memories to make, a life to build, children to have. And the beautiful thing is that I’ve imagined all of it with you. I’m not imagining some distant story; in my heart, I’m already living that life. And in that life, it’s either “I love you” or “I love you more.”</p><p className="signoff">With all my heart,<br/><strong>me ♡</strong></p><img className="letter-photo" src="/photos/final-letter-photo.webp" alt="A keepsake photograph"/></div></div><div className="envelope-front"><div className="envelope-flap"/><div className="wax-seal">♡</div></div></div><button className="primary-btn letter-open-btn" onClick={()=>setLetterOpen(v=>!v)}>{letterOpen?'Close the letter':'Open my letter'} <MailOpen size={17}/></button><div className="question-wrap"><p className="question-kicker">AND ONE THING I WANT TO ASK YOU…</p><h3>Can we give <em>us</em> another chance?</h3><div className="answer-buttons"><button className="yes-btn" onClick={()=>{setAnswer('yes');changePage(5)}}>Yes, let’s try <Heart size={17} fill="currentColor"/></button><button className="no-btn" onClick={()=>{setNoCount(c=>c+1);if(noCount>=1)setAnswer('no')}}>{noCount===0?'No':'Please, one more time?'}</button></div>{answer==='no'&&<p className="gentle-note">I understand. Your happiness matters, and your answer will be respected. ♡</p>}</div><div className="music-row"><button className="music-btn" onClick={()=>{setPlaying(false)}}>{playing?<Pause size={17}/>:<Play size={17}/>} Music on final page</button><span><Volume2 size={14}/> Final-page music starts on the final page</span></div><p className="tiny-note">Your uploaded Alfaz track plays on the final page.</p></section>}

      {page===5&&<section className="final-page page-enter"><div className="final-glow"/><div className="eyebrow"><Sparkles size={15}/> A NEW PAGE, IF YOU WANT IT</div><div className="final-photo-wrap"><img src="/photos/final-letter-photo.webp" alt="A special memory"/></div><p className="final-overline">then here's what I want you to know</p><h1 className="love-title">I love you<span> ♥</span></h1><p className="final-copy">Thank you for being one of the brightest parts of my year. If we get to write another chapter, I hope we fill it with kindness, patience, laughter, and beautiful little memories.</p><div className="music-row final-music"><button className="music-btn" onClick={()=>{if(!playing){playForPage(5)}else toggleMusic()}}>{playing?<Pause size={17}/>:<Play size={17}/>} {playing?"Pause Alfaz":"Play Alfaz"}</button><span><Volume2 size={14}/> Alfaz · your final-page song</span></div><div className="final-stars">✧ &nbsp; ✦ &nbsp; ✧</div><button className="outline-btn" onClick={()=>changePage(0)}>Watch our little story again ↗</button></section>}
    </main>
    {page>0&&page<5&&<footer className="bottom-nav"><button className="back-btn" onClick={prev}><ChevronLeft size={17}/> Back</button><span>made with a little extra love <Heart size={12} fill="currentColor"/></span>{page!==4&&<button className="next-btn" onClick={next}>Continue <ChevronRight size={17}/></button>}</footer>}
    <div className="footer-note">✦ &nbsp; a little universe, just for you &nbsp; ✦</div>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
