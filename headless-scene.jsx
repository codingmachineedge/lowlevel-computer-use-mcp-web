// Headless off-screen desktop — animated explainer (bilingual 粵/EN)
const { Stage, Sprite, useTime, useSprite, clamp } = window;

const C = {
  bg:'#0a0f0b', panel:'#060b07', chrome:'#0a110c', edge:'#16301e',
  accent:'#35e070', dim:'#5f9d76', dim2:'#3f6b4e', light:'#cfeed9', bright:'#e6ffee',
  amber:'#f2b23a', str:'#83c99a',
};
const MONO = "'JetBrains Mono','Noto Sans HK',ui-monospace,monospace";
const HK = "'Noto Sans HK','JetBrains Mono',sans-serif";
const blink = (t)=> (Math.floor(t*1.6)%2===0)?1:0.15;

function Typer({ text, start, end, style, caret }){
  const t = useTime();
  const p = clamp((t-start)/Math.max(0.01,end-start),0,1);
  const n = Math.round(p*text.length);
  return <span style={style}>{text.slice(0,n)}{caret&&p<1?<span style={{opacity:blink(t),color:C.accent}}>▋</span>:null}</span>;
}
function Backdrop(){
  return <div style={{ position:'absolute', inset:0, background:C.bg,
    backgroundImage:'linear-gradient(rgba(255,255,255,0.016) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.016) 1px,transparent 1px)',
    backgroundSize:'42px 42px' }} />;
}
function Chrome({ title, right, tag }){
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:30, padding:'0 11px', background:C.chrome, borderBottom:`1px solid ${C.edge}` }}>
      <div style={{ display:'flex', alignItems:'center', gap:6 }}>
        <span style={{ width:8, height:8, borderRadius:8, background:tag||C.accent }} />
        <span style={{ width:8, height:8, borderRadius:8, background:'#1f7d43' }} />
        <span style={{ width:8, height:8, borderRadius:8, background:'#14532b' }} />
        <span style={{ marginLeft:6, fontSize:11.5, color:C.dim, fontFamily:MONO }}>{title}</span>
      </div>
      {right}
    </div>
  );
}

// ── YOUR live monitor (stays clean; only flips during login) ─────
function Monitor(){
  const t = useTime();
  // login flip window 14.2 → 19.4 : crossfade inner content to off-screen desktop
  const flip = clamp((t-14.4)/0.6,0,1) * clamp((19.2-t)/0.6,0,1);
  const clock = 100 + Math.floor(t*3);
  return (
    <div style={{ position:'absolute', left:96, top:120, width:600, height:372 }}>
      <div style={{ position:'absolute', inset:0, background:'#05080a', border:`2px solid ${C.edge}`, borderRadius:14, overflow:'hidden', boxShadow:'0 30px 60px -28px rgba(0,0,0,0.8)' }}>
        {/* clean desktop layer */}
        <div style={{ position:'absolute', inset:0, opacity:1-flip, background:'radial-gradient(120% 130% at 30% 20%, #123a2a 0%, #0a1712 55%, #070d0a 100%)' }}>
          <div style={{ position:'absolute', left:24, top:22, fontSize:13, color:'rgba(255,255,255,0.4)', fontFamily:MONO }}>你部機 · your live screen</div>
          <div style={{ position:'absolute', left:0, right:0, top:'42%', textAlign:'center', color:'rgba(255,255,255,0.16)', fontSize:56, fontWeight:800, fontFamily:MONO }}>idle</div>
          {/* taskbar */}
          <div style={{ position:'absolute', left:0, right:0, bottom:0, height:34, background:'rgba(6,12,9,0.85)', borderTop:`1px solid ${C.edge}`, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 14px' }}>
            <span style={{ width:12, height:12, borderRadius:3, background:C.accent, opacity:0.6 }} />
            <span style={{ fontSize:12, color:C.dim2, fontFamily:MONO }}>{'2:'+clock.toString().slice(-2)+' PM'}</span>
          </div>
        </div>
        {/* login (off-screen desktop shown for a moment) layer */}
        <div style={{ position:'absolute', inset:0, opacity:flip, background:'radial-gradient(120% 130% at 70% 20%, #142a3f 0%, #0c1a24 60%, #070d10 100%)' }}>
          <div style={{ position:'absolute', left:24, top:22, fontSize:13, color:C.amber, fontFamily:MONO }}>⤢ switched to off-screen · 切咗去隱形桌面</div>
          <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)', width:300, background:'#0b1116', border:`1px solid ${C.edge}`, borderRadius:12, padding:'20px 22px', boxShadow:'0 20px 40px -18px rgba(0,0,0,0.7)' }}>
            <div style={{ fontSize:13, color:C.light, fontFamily:HK }}>登入 · Sign in</div>
            <div style={{ marginTop:12, height:32, borderRadius:7, border:`1px solid ${C.edge}`, background:'#070d0a', display:'flex', alignItems:'center', padding:'0 11px', fontSize:13, color:C.dim, fontFamily:MONO }}>you@host</div>
            <div style={{ marginTop:9, height:32, borderRadius:7, border:`1px solid ${flip>0.5?C.accent:C.edge}`, background:'#070d0a', display:'flex', alignItems:'center', padding:'0 11px', fontSize:15, color:C.light, letterSpacing:3, fontFamily:MONO }}>
              <Typer text="••••••••" start={16.0} end={18.0} style={{}} caret />
            </div>
          </div>
        </div>
      </div>
      <div style={{ position:'absolute', left:0, top:-24, fontSize:12, letterSpacing:2, color:C.dim2, fontFamily:MONO }}>YOUR SCREEN · 你睇到嘅</div>
    </div>
  );
}

// dashed screen edge
function ScreenEdge(){
  return (
    <div style={{ position:'absolute', left:740, top:96, bottom:210, width:0, borderLeft:`2px dashed ${C.edge}` }}>
      <div style={{ position:'absolute', left:-42, top:'42%', transform:'rotate(-90deg)', fontSize:11, letterSpacing:2, color:C.dim2, fontFamily:MONO, whiteSpace:'nowrap' }}>SCREEN EDGE</div>
    </div>
  );
}

// off-screen desktop (right, dimmed) with a driven Notepad
function OffscreenDesktop(){
  const t = useTime();
  const hidden = clamp((t-14.4)/0.6,0,1) * clamp((19.2-t)/0.6,0,1); // dim while shown on monitor
  const flash = t>12.0 && t<13.0 ? (1-Math.abs(t-12.4)/0.6) : 0;
  return (
    <div style={{ position:'absolute', left:800, top:120, width:392, height:300, opacity:0.55+0.45*(1-hidden) }}>
      <div style={{ position:'absolute', inset:-1, borderRadius:12, border:`2px dashed ${C.edge}` }} />
      <div style={{ position:'absolute', left:0, top:-24, fontSize:12, letterSpacing:2, color:C.amber, fontFamily:MONO }}>OFF-SCREEN · 離螢幕</div>
      <div style={{ position:'absolute', inset:8, background:C.panel, border:`1px solid ${C.edge}`, borderRadius:9, overflow:'hidden' }}>
        <Chrome title="Untitled - Notepad" tag="#2c6b41" right={<span style={{fontSize:9.5,letterSpacing:1,color:C.dim2,fontFamily:MONO}}>hwnd 2495156</span>} />
        <div style={{ padding:'13px 15px', fontSize:14, lineHeight:1.65, fontFamily:MONO, color:C.light }}>
          <div><Typer text="running invisibly" start={9.2} end={10.8} style={{color:C.bright}} caret /></div>
          <div style={{ fontFamily:HK, marginTop:4 }}><Typer text="喺你睇唔到度行緊" start={10.8} end={12.0} style={{color:C.str}} caret /></div>
        </div>
        <div style={{ position:'absolute', inset:0, pointerEvents:'none', opacity:clamp(flash,0,1), boxShadow:`inset 0 0 0 2px ${C.accent}`, background:`color-mix(in srgb, ${C.accent} 12%, transparent)` }} />
      </div>
    </div>
  );
}

function Row({ show, children }){
  const t = useTime();
  const o = clamp((t-show)/0.4,0,1);
  return <div style={{ opacity:o, transform:`translateY(${(1-o)*4}px)` }}>{children}</div>;
}
function TerminalCard(){
  const t = useTime();
  const P=(x)=><span style={{color:C.accent}}>{x}</span>;
  const K=(x)=><span style={{color:C.light}}>{x}</span>;
  const A=(x)=><span style={{color:C.dim}}>{x}</span>;
  return (
    <div style={{ position:'absolute', left:96, top:524, width:1096, height:168, background:C.panel, border:`1px solid ${C.edge}`, borderRadius:11, overflow:'hidden', boxShadow:'0 24px 50px -28px rgba(0,0,0,0.7)' }}>
      <Chrome title="session · headless desktop" right={<span style={{fontSize:10.5,letterSpacing:1.4,color:C.dim2,fontFamily:MONO}}>◐ CONNECTED</span>} />
      <div style={{ padding:'11px 16px', fontSize:14, lineHeight:1.62, fontFamily:MONO }}>
        <Row show={5.2}><div>{P('› ')}{K('create_headless_desktop')} {A('{ "name": "work" }')}</div></Row>
        <Row show={6.4}><div>{P('› ')}{K('launch_on_headless_desktop')} {A('{ "command": "notepad.exe" }')}</div></Row>
        <Row show={8.6}><div>{P('› ')}{K('win_set_control_text')} {A('{ "hwnd": 2495156, "text": "running invisibly" }')}</div></Row>
        <Row show={11.8}><div>{P('› ')}{K('screenshot')} {A('{ "hwnd": 2495156 }')} <span style={{color:C.dim2}}>{'→ { "ok": true, "path": "…png", "width": 392, "height": 300 }'}</span></div></Row>
        <Row show={14.4}><div style={{color:C.amber}}>── NEED A HUMAN LOGIN? 需要真人 login？ ──</div></Row>
        <Row show={15.0}><div>{P('› ')}{K('show_headless_desktop')} {A('{ "name": "work" }')} <span style={{color:C.dim2}}>… 切去畀你 login</span></div></Row>
        <Row show={18.8}><div>{P('› ')}{K('hide_headless_desktop')} {A('{ "name": "work" }')} <span style={{color:C.dim2}}>… 切返</span>{t>19?<span style={{opacity:blink(t),color:C.accent}}>▋</span>:null}</div></Row>
      </div>
    </div>
  );
}
function Badge(){
  const t = useTime();
  const showA = t>8.6 && t<14.0;
  const showB = t>14.6 && t<19.4;
  const o = clamp((t-8.6)/0.5,0,1);
  if (t<8.6 || t>19.6) return null;
  return (
    <div style={{ position:'absolute', left:96, top:494, opacity:o }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:9, whiteSpace:'nowrap', background:'#0d150f', border:`1px solid ${showB?C.amber:C.accent}`, borderRadius:999, padding:'7px 14px' }}>
        <span style={{ width:8, height:8, borderRadius:8, background:showB?C.amber:C.accent }} />
        {showB
          ? <span style={{fontSize:13.5,color:C.bright,fontFamily:HK}}>login 時先切一切 <span style={{color:C.dim,fontFamily:MONO,fontSize:12}}>flips only for the login</span></span>
          : <span style={{fontSize:13.5,color:C.bright,fontFamily:HK}}>你嘅螢幕冇郁過 <span style={{color:C.dim,fontFamily:MONO,fontSize:12}}>your screen never changed</span></span>}
      </div>
    </div>
  );
}
function TopCaption(){
  const t = useTime();
  const o = clamp((t-5)/0.6,0,1) * clamp((19.6-t)/0.6,0,1);
  return (
    <div style={{ position:'absolute', left:0, right:0, top:22, textAlign:'center', opacity:clamp(o,0,1) }}>
      <div style={{ fontSize:12, letterSpacing:3, color:C.accent, fontFamily:MONO }}>◢ 隱形桌面 · HEADLESS GUI</div>
      <div style={{ marginTop:6, fontSize:22, color:C.bright, fontFamily:HK, fontWeight:900 }}>真 app 喺離螢幕嘅桌面靜靜行</div>
      <div style={{ marginTop:2, fontSize:14.5, color:C.dim, fontFamily:MONO }}>Real GUI apps run on an off-screen desktop — automate &amp; screenshot them the whole time</div>
    </div>
  );
}
function Payoff(){
  const { localTime, duration } = useSprite();
  const t = useTime();
  const o = clamp(localTime/0.7,0,1) * clamp((duration-localTime)/0.6,0,1);
  return (
    <div style={{ position:'absolute', inset:0, background:`rgba(6,9,7,${0.9*clamp(localTime/0.7,0,1)})`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', opacity:clamp(o,0,1) }}>
      <div style={{ fontSize:12, letterSpacing:3, color:C.accent, fontFamily:MONO }}>◢ 隱形 · HEADLESS</div>
      <div style={{ marginTop:16, fontSize:50, color:C.bright, fontFamily:HK, fontWeight:900, textShadow:`0 0 30px color-mix(in srgb, ${C.accent} 40%, transparent)` }}>喺你睇唔到嘅地方行。</div>
      <div style={{ marginTop:10, fontSize:25, color:C.light, fontFamily:MONO }}>It runs where you can't see it.</div>
      <div style={{ marginTop:22, fontSize:15, color:C.dim, fontFamily:HK }}>只有要你 login 嗰陣，先切個畫面出嚟 · flips to the live screen only for a human sign-in</div>
      <div style={{ marginTop:24, fontSize:13.5, color:C.dim2, fontFamily:MONO }}>~/mcp $ <span style={{color:C.accent}}>create_headless_desktop</span><span style={{opacity:blink(t),color:C.accent}}>▋</span></div>
    </div>
  );
}
function TitleCard(){
  const t = useTime();
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
      <div style={{ fontSize:13, letterSpacing:4, color:C.accent, fontFamily:MONO }}>◢ lowlevel-computer-use-mcp</div>
      <div style={{ marginTop:18, fontSize:60, color:C.bright, fontFamily:MONO, fontWeight:800, letterSpacing:'-1px' }}>Headless GUI</div>
      <div style={{ marginTop:8, fontSize:40, color:C.accent, fontFamily:HK, fontWeight:900, textShadow:`0 0 28px color-mix(in srgb, ${C.accent} 45%, transparent)` }}>隱形桌面</div>
      <div style={{ marginTop:26, fontSize:15, color:C.dim, fontFamily:MONO }}>~/mcp $ run a real desktop you never see<span style={{opacity:blink(t),color:C.accent}}>▋</span></div>
    </div>
  );
}

function HeadlessDesktopScene(){
  return (
    <Stage width={1280} height={720} duration={25} background={C.bg} persistKey="vid-headless">
      <Sprite start={0} end={25} keepMounted><Backdrop /></Sprite>
      <Sprite start={0} end={4.2}><TitleCard /></Sprite>
      <Sprite start={4.0} end={25} keepMounted>
        <ScreenEdge />
        <Monitor />
        <OffscreenDesktop />
        <TerminalCard />
        <Badge />
        <TopCaption />
      </Sprite>
      <Sprite start={20} end={25}><Payoff /></Sprite>
    </Stage>
  );
}
window.HeadlessDesktopScene = HeadlessDesktopScene;
