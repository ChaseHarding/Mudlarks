/* each shader is built once: programs are kept by their source text, and handed back whenever the same one is asked for again */
const GLP=(()=>{const gl=rn.getContext(),o={};for(const k of['createShader','shaderSource','compileShader','getShaderParameter','getShaderInfoLog','getShaderSource','deleteShader','createProgram','attachShader','detachShader','bindAttribLocation','linkProgram','getProgramParameter','getProgramInfoLog','getActiveUniform','getActiveAttrib','getUniformLocation','getAttribLocation','useProgram','deleteProgram'])o[k]=gl[k].bind(gl);
 const C=new Map,S={C,o,stub:false};const r=p=>p&&p.q||p;
 gl.createShader=t=>({t,src:''});gl.shaderSource=(s,x)=>{s.src=x};gl.compileShader=()=>{};gl.getShaderParameter=()=>true;gl.getShaderInfoLog=()=>'';gl.getShaderSource=s=>s.src;gl.deleteShader=()=>{};
 gl.createProgram=()=>({s:[],b:[],q:null});gl.attachShader=(p,s)=>p.s.push(s);gl.detachShader=()=>{};gl.bindAttribLocation=(p,i,n)=>p.b.push([i,n]);
 gl.linkProgram=p=>{const k=p.s.map(s=>s.src).join('\u0001')+p.b.join();let q=C.get(k);if(!q){q=o.createProgram();for(const s of p.s){const x=o.createShader(s.t);o.shaderSource(x,s.src);o.compileShader(x);o.attachShader(q,x)}for(const[i,n]of p.b)o.bindAttribLocation(q,i,n);o.linkProgram(q);C.set(k,q)}p.q=q};
 gl.getProgramParameter=(p,n)=>S.stub?n==gl.LINK_STATUS?true:0:o.getProgramParameter(r(p),n);gl.getProgramInfoLog=p=>S.stub?'':o.getProgramInfoLog(r(p))||'';
 for(const k of['getActiveUniform','getActiveAttrib','getUniformLocation','getAttribLocation'])gl[k]=(p,n)=>o[k](r(p),n);gl.useProgram=p=>o.useProgram(r(p));gl.deleteProgram=()=>{};
 /* start a batch building side by side without waiting for any of it */
 S.ahead=(sc_,ms,c,to)=>{const t=new T.Scene;t.add(...ms);S.stub=true;try{rn.setRenderTarget(to||null);rn.compile(t,c)}catch(e){console.warn(e)}S.stub=false;rn.setRenderTarget(null);ms.forEach(m=>m.material.dispose())};return S})();
rn.debug.checkShaderErrors=/gfx=/.test(location.hash);
