// Topographic studies. All heights are generated locally from seeded value noise.
(() => {
  const size = 300;
  const span = 660, height = 490;
  const names = ['Ridge', 'Caldera', 'Dunes'];
  const paper = '#f8f8f5';
  const ink = '#191a18';
  const accent = '#ff4b20';
  const { cos, sin, exp, sqrt, abs, floor, min, max } = Math;
  const mix = (a,b,t) => a+(b-a)*t;
  const smooth = t => t*t*(3-2*t);
  const clamp = x => max(0,min(1,x));

  function noiseTable(seed) {
    const table = new Float32Array(256*256);
    for (let i=0; i<table.length; i++) {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
      table[i] = seed / 2147483648 - 1;
    }
    const at = (x,y) => table[(x & 255) + ((y & 255)<<8)];
    return (x,y) => {
      const i=floor(x), j=floor(y), u=smooth(x-i), v=smooth(y-j);
      return mix(mix(at(i,j),at(i+1,j),u),mix(at(i,j+1),at(i+1,j+1),u),v);
    };
  }

  function landscape(index) {
    const noise = noiseTable([49,86,127][index]);
    const field = new Float32Array((size+1)**2);
    const gauss = (x,y) => exp(-x*x-y*y);
    for (let row=0; row<=size; row++) {
      for (let col=0; col<=size; col++) {
        const x=col*2/size-1, y=row*2/size-1;
        const u=x+.085*noise(x*3+12,y*3), v=y+.09*noise(x*3,y*3-18);
        let z=0;
        if (index===0) {
          const ridge = v+.12*sin(4*u)-.09*u;
          z = .85*gauss((u+.13)*2.65,(ridge+.035)*2.5)
            + .65*gauss((u-.44)*4.3,(v+.27)*3.6)
            + .49*gauss((u+.58)*5.1,(v-.16)*4.9)
            + .21*gauss((u-.3)*2.6,(v-.44)*4);
        } else if (index===1) {
          const r=sqrt(u*u + v*v);
          z = .62*exp(-((r-.43)**2)*18)+.05*gauss(u*2,v*2);
        } else {
          const t = 13*(y+.17*sin(3*x+y)+.07*sin(5*y-2*x)) + .65*noise(2*x,y);
          z = (.45+.2*cos(t)-.05*sin(2*t))*(.65+.65*gauss(x*1.6,y*1.7));
        }
        let frequency=3.1, amplitude=[.34,.14,.026][index];
        for (let octave=0; octave<6; octave++) {
          const n=noise(u*frequency+41,v*frequency-13);
          z += amplitude*(.51-abs(n))*(.33+z);
          amplitude*=.54;
          frequency*=2.09;
        }
        const fade = smooth(clamp((1-max(abs(x),abs(y)))*3.5));
        field[row*(size+1)+col] = max(.001,z)*fade;
      }
    }
    return field;
  }

  // Sweep from front to back. Each column remembers the highest point already
  // drawn so a line on the far side of the ridge cannot cross the visible face.
  function draw(ctx,field,angle,pitch,index) {
    const columns=555, rows=220, stride=size+1;
    const skyline=new Float32Array(columns+1).fill(height);
    const base=new Float32Array(columns+1);
    const scale=218, ground=333, c=cos(angle), s=sin(angle);
    const columnX = i => span/2+(i/columns-.5)*scale*2.84;
    const lines = new Path2D();
    for(let j=0; j<=rows; j++) {
      const depth=(.5-j/rows)*2.84;
      let drawing=false;
      for(let i=0; i<=columns; i++) {
        const lateral=(i/columns-.5)*2.84;
        const u=(lateral*c-depth*s+1)*size/2;
        const v=(lateral*s+depth*c+1)*size/2;
        if (u<0 || v<0 || u>=size || v>=size) continue;
        const a=floor(u), b=floor(v), k=b*stride+a;
        const z=mix(mix(field[k],field[k+1],u-a),
                    mix(field[k+stride],field[k+stride+1],u-a),v-b);
        const y=ground+scale*(depth*pitch-z*1.04*sqrt(1-pitch*pitch));
        base[i]=max(base[i],y);
        if(y>skyline[i]+.05) { drawing=false; continue; }
        skyline[i]=y;
        if(drawing) lines.lineTo(columnX(i),y);
        else lines.moveTo(columnX(i),y);
        drawing=true;
      }
    }
    ctx.clearRect(0,0,span,height);
    ctx.fillStyle=accent;
    ctx.beginPath();
    ctx.arc([463,432,405][index],[133,111,118][index],88,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    for(let i=0;i<=columns;i++) if(base[i]) ctx.lineTo(columnX(i),skyline[i]);
    for(let i=columns;i>=0;i--) if(base[i]) ctx.lineTo(columnX(i),base[i]);
    ctx.closePath();
    ctx.fillStyle=paper;
    ctx.fill();
    ctx.lineWidth=1.04;
    ctx.strokeStyle=ink;
    ctx.lineJoin='round';
    ctx.stroke(lines);
  }

  const canvas=document.querySelector('#terrain');
  const ctx=canvas?.getContext('2d');
  if (!ctx) return;
  const panel=canvas.closest('figure');
  const caption=panel.querySelector('output');
  const fields=[];
  const startingAngles=[.51,.66,-.55];
  let index=0, angle=startingAngles[0], pitch=.37;
  let frame=0, drag=null;

  function render() {
    frame=0;
    const ratio = min(3,max(1.5,canvas.clientWidth*(window.devicePixelRatio || 1)/span));
    if(canvas.width!==Math.round(span*ratio)) {
      canvas.width=Math.round(span*ratio);
      canvas.height=Math.round(height*ratio);
    }
    ctx.setTransform(canvas.width/span,0,0,canvas.height/height,0,0);
    fields[index] ??= landscape(index);
    draw(ctx,fields[index],angle,pitch,index);
  }
  function schedule() {
    if (!frame) frame=requestAnimationFrame(render);
  }
  function select(step) {
    index=(index+step+names.length)%names.length;
    angle=startingAngles[index];
    pitch=index===1 ? .45 : .37;
    caption.textContent='Fig. 0'+(index+1)+' / '+names[index];
    schedule();
  }
  panel.querySelector('.prev').addEventListener('click',()=>select(-1));
  panel.querySelector('.next').addEventListener('click',()=>select(1));
  const tilt = value => min(.46,max(.16,value));
  canvas.addEventListener('pointerdown', e=>{
    if(!e.isPrimary || e.button!==0) return;
    drag={x:e.clientX,y:e.clientY,angle,pitch,id:e.pointerId};
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e=>{
    if(!drag || drag.id!==e.pointerId) return;
    angle=drag.angle+(e.clientX-drag.x)*5/canvas.clientWidth;
    pitch=tilt(drag.pitch+(e.clientY-drag.y)/canvas.clientHeight);
    schedule();
  });
  canvas.addEventListener('lostpointercapture',()=>{ drag=null; });
  canvas.addEventListener('keydown', e=>{
    switch(e.key) {
      case 'ArrowLeft': angle-=.12; break;
      case 'ArrowRight': angle+=.12; break;
      case 'ArrowUp': pitch=tilt(pitch-.03); break;
      case 'ArrowDown': pitch=tilt(pitch+.03); break;
      case 'Home': select(0); break;
      default: return;
    }
    e.preventDefault();
    schedule();
  });
  const info=panel.querySelector('.info');
  const dialog=document.querySelector('dialog');
  if (dialog?.showModal) {
    info.hidden=false;
    info.addEventListener('click',()=>dialog.showModal());
  }
  canvas.tabIndex=0;
  render();
  panel.classList.add('ready');
  if(window.ResizeObserver) new ResizeObserver(schedule).observe(canvas);
  else window.addEventListener('resize',schedule);
})();
