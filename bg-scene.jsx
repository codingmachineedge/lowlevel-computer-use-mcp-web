// Background Targeting — animated explainer scene (bilingual 粵/EN)
// Mounted via <x-import from="./animations.jsx ./bg-scene.jsx"> inside a DC wrapper.
const { Stage, Sprite, TextSprite, useTime, useSprite, Easing, clamp } = window;

const C = {
  bg: '#0a0f0b', panel: '#060b07', chrome: '#0a110c', edge: '#16301e',
  accent: '#35e070', dim: '#5f9d76', dim2: '#3f6b4e', light: '#cfeed9',
  bright: '#e6ffee', amber: '#f2b23a', str: '#83c99a', key: '#cfeed9',
};
const MONO = "'JetBrains Mono','Noto Sans HK',ui-monospace,monospace";
const HK = "'Noto Sans HK','JetBrains Mono',sans-serif";

// caret-blink helper
function blink(t){ return (Math.floor(t*1.6) % 2 === 0) ? 1 : 0.15; }

// Typewriter that reveals `text` between start..end based on the Stage clock
function Typer({ text, start, end, style, caret }){
  const t = useTime();
  const p = clamp((t - start) / Math.max(0.01, end - start), 0, 1);
  const n = Math.round(p * text.length);
  return (
    <span style={style}>
      {text.slice(0, n)}
      {caret && p < 1 ? <span style={{ opacity: blink(t), color: C.accent }}>▋</span> : null}
    </span>
  );
}

// ── grid backdrop ────────────────────────────────────────────────
function Backdrop(){
  return (
    <div style={{ position:'absolute', inset:0, background:C.bg,
      backgroundImage:'linear-gradient(rgba(255,255,255,0.016) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.016) 1px,transparent 1px)',
      backgroundSize:'42px 42px' }} />
  );
}

// ── window chrome helper ─────────────────────────────────────────
function WinChrome({ title, right, tagColor }){
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
      height:34, padding:'0 13px', background:C.chrome, borderBottom:`1px solid ${C.edge}` }}>
      <div style={{ display:'flex', alignItems:'center', gap:7 }}>
        <span style={{ width:9, height:9, borderRadius:9, background: tagColor||C.accent, display:'block' }} />
        <span style={{ width:9, height:9, borderRadius:9, background:'#1f7d43', display:'block' }} />
        <span style={{ width:9, height:9, borderRadius:9, background:'#14532b', display:'block' }} />
        <span style={{ marginLeft:7, fontSize:12, color:C.dim, fontFamily:MONO }}>{title}</span>
      </div>
      {right}
    </div>
  );
}

// ── Notepad (the BACKGROUND target — gets typed into while unfocused) ──
function Notepad(){
  return (
    <div style={{ position:'absolute', left:90, top:100, width:560, height:330,
      background:C.panel, border:`1px solid ${C.edge}`, borderRadius:11, overflow:'hidden',
      boxShadow:'0 24px 50px -26px rgba(0,0,0,0.7)' }}>
      <WinChrome title="Untitled - Notepad" tagColor="#2c6b41"
        right={<span style={{ fontSize:10.5, letterSpacing:1, color:C.dim2, fontFamily:MONO }}>UNFOCUSED · 冇 focus</span>} />
      <div style={{ padding:'18px 20px', fontSize:19, lineHeight:1.7, fontFamily:MONO, color:C.light }}>
        <div><Typer text="typed without focus" start={8.4} end={10.4} style={{ color:C.bright }} caret /></div>
        <div style={{ fontFamily:HK, marginTop:6 }}><Typer text="打字唔使 focus 個窗" start={10.4} end={12.0} style={{ color:C.str }} caret /></div>
      </div>
    </div>
  );
}

// ── Game window (stays FOCUSED — you keep playing) ───────────────
function GameWindow(){
  const t = useTime();
  const sunX = 26 + ((t*26) % 520);
  const bob = Math.sin(t*3.1) * 7;
  const pulse = 0.45 + 0.55 * (0.5 + 0.5*Math.sin(t*4));
  const blocks = [];
  const cols = 9;
  for (let i=0;i<cols;i++){
    blocks.push(<div key={'g'+i} style={{ position:'absolute', left:i*62, bottom:0, width:62, height:46, background:'#3f8f52', borderTop:'3px solid #57b26c', boxSizing:'border-box' }} />);
    blocks.push(<div key={'d'+i} style={{ position:'absolute', left:i*62, bottom:46, width:62, height:0 }} />);
    blocks.push(<div key={'b'+i} style={{ position:'absolute', left:i*62, bottom:-40, width:62, height:44, background:'#5a3d28', boxSizing:'border-box', borderTop:'2px solid #6b4a30' }} />);
  }
  return (
    <div style={{ position:'absolute', left:560, top:100, width:620, height:330 }}>
      {/* focus ring */}
      <div style={{ position:'absolute', inset:-6, borderRadius:16, border:`2px solid ${C.accent}`,
        opacity:pulse, boxShadow:`0 0 26px color-mix(in srgb, ${C.accent} 50%, transparent)` }} />
      <div style={{ position:'absolute', inset:0, background:C.panel, border:`1px solid ${C.edge}`,
        borderRadius:12, overflow:'hidden', boxShadow:'0 26px 60px -24px rgba(0,0,0,0.75)' }}>
        <WinChrome title="voxel-craft — ▶ playing · 打緊機"
          right={<span style={{ fontSize:10.5, letterSpacing:1, color:C.accent, fontFamily:MONO }}>● FOCUSED · 焦點喺度</span>} />
        {/* game viewport */}
        <div style={{ position:'absolute', left:0, right:0, top:34, bottom:0, overflow:'hidden',
          background:'linear-gradient(180deg,#0e2740 0%, #123a4d 45%, #14322a 100%)' }}>
          {/* sun */}
          <div style={{ position:'absolute', left:sunX, top:26, width:40, height:40, background:'#e9dd6a', boxShadow:'0 0 30px rgba(233,221,106,0.6)' }} />
          {/* ground */}
          <div style={{ position:'absolute', left:0, right:0, bottom:0, height:90 }}>{blocks}</div>
          {/* hero */}
          <div style={{ position:'absolute', left:270, bottom:86+bob, width:34, height:52 }}>
            <div style={{ position:'absolute', top:0, left:6, width:22, height:20, background:'#cbb089' }} />
            <div style={{ position:'absolute', top:20, left:2, width:30, height:22, background:'#2f8f6a' }} />
            <div style={{ position:'absolute', top:42, left:6, width:9, height:12, background:'#39506b' }} />
            <div style={{ position:'absolute', top:42, left:19, width:9, height:12, background:'#39506b' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Terminal card (the agent issuing background commands) ────────
function Row({ show, children }){
  const t = useTime();
  const o = clamp((t - show) / 0.4, 0, 1);
  return <div style={{ opacity:o, transform:`translateY(${(1-o)*4}px)` }}>{children}</div>;
}
function TerminalCard(){
  const t = useTime();
  const P = (x) => <span style={{ color:C.accent }}>{x}</span>;
  const K = (x) => <span style={{ color:C.light }}>{x}</span>;
  const A = (x) => <span style={{ color:C.dim }}>{x}</span>;
  const OK = <span style={{ color:C.dim2 }}>{'{ '}<span style={{color:C.key}}>"ok"</span>: <span style={{color:C.accent}}>true</span></span>;
  return (
    <div style={{ position:'absolute', left:90, top:480, width:1090, height:196,
      background:C.panel, border:`1px solid ${C.edge}`, borderRadius:11, overflow:'hidden',
      boxShadow:'0 24px 50px -28px rgba(0,0,0,0.7)' }}>
      <WinChrome title="session · background targeting"
        right={<span style={{ fontSize:10.5, letterSpacing:1.4, color:C.dim2, fontFamily:MONO }}>◐ CONNECTED</span>} />
      <div style={{ padding:'13px 18px', fontSize:15, lineHeight:1.72, fontFamily:MONO }}>
        <Row show={5.6}><div>{P('› ')}{K('list_windows')} {A('{ "title_filter": "Notepad" }')}</div></Row>
        <Row show={6.3}><div style={{ color:C.dim2 }}>  {OK}<span style={{color:C.dim2}}>, </span><span style={{color:C.key}}>"count"</span>: <span style={{color:'#cdbb7a'}}>1</span><span style={{color:C.dim2}}>, </span><span style={{color:C.key}}>"windows"</span>: [{'{'} <span style={{color:C.key}}>"handle"</span>: <span style={{color:'#cdbb7a'}}>23924320</span> {'}'}] {'}'}</div></Row>
        <Row show={8.0}><div style={{ marginTop:4 }}>{P('› ')}{K('win_set_control_text')} {A('{ "hwnd": 4523, "text": "typed without focus" }')}</div></Row>
        <Row show={8.7}><div style={{ color:C.dim2 }}>  {OK} {'}'}</div></Row>
        <Row show={12.0}><div style={{ marginTop:4 }}>{P('› ')}{K('screenshot')} {A('{ "window_title": "Notepad" }')}</div></Row>
        <Row show={12.7}><div style={{ color:C.dim2 }}>  {OK}<span style={{color:C.dim2}}>, </span><span style={{color:C.key}}>"path"</span>: <span style={{color:C.str}}>"screenshot.png"</span><span style={{color:C.dim2}}>, </span><span style={{color:C.key}}>"width"</span>: <span style={{color:'#cdbb7a'}}>560</span><span style={{color:C.dim2}}>, </span><span style={{color:C.key}}>"height"</span>: <span style={{color:'#cdbb7a'}}>330</span> {'}'}{t>13?<span style={{opacity:blink(t),color:C.accent}}>▋</span>:null}</div></Row>
      </div>
    </div>
  );
}

// capture flash on the notepad when screenshot fires
function CaptureFlash(){
  const t = useTime();
  const o = t>12.2 && t<13.2 ? (1 - Math.abs(t-12.5)/0.7) : 0;
  return (
    <div style={{ position:'absolute', left:90, top:100, width:560, height:330, borderRadius:11,
      pointerEvents:'none', opacity:clamp(o,0,1),
      boxShadow:`inset 0 0 0 3px ${C.accent}`, background:`color-mix(in srgb, ${C.accent} 12%, transparent)` }} />
  );
}

// floating "no focus steal" badge
function Badge(){
  const t = useTime();
  const emph = t>14.4 && t<18.6;
  const o = clamp((t-6)/0.6,0,1) * (t>18.6? clamp((19.4-t)/0.6,0,1):1);
  return (
    <div style={{ position:'absolute', left:250, top:444, opacity:o,
      transform:`scale(${emph?1.06:1})`, transition:'transform .2s' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:9, whiteSpace:'nowrap', background:'#0d150f',
        border:`1px solid ${emph?C.accent:C.edge}`, borderRadius:999, padding:'8px 15px',
        boxShadow: emph?`0 0 22px color-mix(in srgb, ${C.accent} 40%, transparent)`:'none' }}>
        <span style={{ width:9, height:9, borderRadius:9, background:C.accent, display:'block' }} />
        <span style={{ fontSize:14, color:C.bright, fontFamily:HK }}>唔搶 focus</span>
        <span style={{ fontSize:12.5, color:C.dim, fontFamily:MONO }}>no focus steal</span>
      </div>
    </div>
  );
}

function TopCaption(){
  const t = useTime();
  const o = clamp((t-6)/0.6,0,1) * clamp((18.6-t)/0.6,0,1);
  return (
    <div style={{ position:'absolute', left:0, right:0, top:20, textAlign:'center', opacity:clamp(o,0,1) }}>
      <div style={{ fontSize:12, letterSpacing:3, color:C.accent, fontFamily:MONO }}>◢ 背景操控 · BACKGROUND TARGETING</div>
      <div style={{ marginTop:6, fontSize:23, color:C.bright, fontFamily:HK, fontWeight:900 }}>打字入一個冇 focus 嘅窗</div>
      <div style={{ marginTop:2, fontSize:15, color:C.dim, fontFamily:MONO }}>Type &amp; click into a window without ever focusing it</div>
    </div>
  );
}

function Payoff(){
  const { localTime, duration } = useSprite();
  const o = clamp(localTime/0.7,0,1) * clamp((duration-localTime)/0.6,0,1);
  const t = useTime();
  return (
    <div style={{ position:'absolute', inset:0, background:`rgba(6,9,7,${0.9*clamp(localTime/0.7,0,1)})`,
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', opacity:clamp(o,0,1) }}>
      <div style={{ fontSize:12, letterSpacing:3, color:C.accent, fontFamily:MONO }}>◢ 唔阻你 · WE STAY OUT OF YOUR WAY</div>
      <div style={{ marginTop:16, fontSize:52, color:C.bright, fontFamily:HK, fontWeight:900, textShadow:`0 0 30px color-mix(in srgb, ${C.accent} 40%, transparent)` }}>你照玩，佢照做。</div>
      <div style={{ marginTop:10, fontSize:26, color:C.light, fontFamily:MONO }}>You keep playing. It keeps working.</div>
      <div style={{ marginTop:22, fontSize:15, color:C.dim, fontFamily:HK }}>照打你嘅 Minecraft，部電腦交畀我哋喺背景搞掂 · keep gaming while the agent drives the machine</div>
      <div style={{ marginTop:26, fontSize:13.5, color:C.dim2, fontFamily:MONO }}>~/mcp $ <span style={{color:C.accent}}>lowlevel-computer-use-mcp</span><span style={{opacity:blink(t),color:C.accent}}>▋</span></div>
    </div>
  );
}

function TitleCard(){
  const t = useTime();
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
      <div style={{ fontSize:13, letterSpacing:4, color:C.accent, fontFamily:MONO }}>◢ lowlevel-computer-use-mcp</div>
      <div style={{ marginTop:18, fontSize:64, color:C.bright, fontFamily:MONO, fontWeight:800, letterSpacing:'-1px' }}>Background targeting</div>
      <div style={{ marginTop:8, fontSize:40, color:C.accent, fontFamily:HK, fontWeight:900, textShadow:`0 0 28px color-mix(in srgb, ${C.accent} 45%, transparent)` }}>背景操控</div>
      <div style={{ marginTop:26, fontSize:15, color:C.dim, fontFamily:MONO }}>~/mcp $ drive any window — no focus, no interruption<span style={{opacity:blink(t),color:C.accent}}>▋</span></div>
    </div>
  );
}

function BackgroundTargetingScene(){
  return (
    <Stage width={1280} height={720} duration={25} background={C.bg} persistKey="vid-bgtarget">
      <Sprite start={0} end={25} keepMounted><Backdrop /></Sprite>
      <Sprite start={0} end={4.2}><TitleCard /></Sprite>
      <Sprite start={4.0} end={25} keepMounted>
        <Notepad />
        <GameWindow />
        <CaptureFlash />
        <TerminalCard />
        <Badge />
        <TopCaption />
      </Sprite>
      <Sprite start={19} end={25}><Payoff /></Sprite>
    </Stage>
  );
}

window.BackgroundTargetingScene = BackgroundTargetingScene;
