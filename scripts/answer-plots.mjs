// 按题中函数采样。分段、断点和渐近线分开画，避免把两支曲线连起来。
const { PI: pi, cos, sin, exp, sqrt, cbrt, abs } = Math;
const width = 384;
const round = n => Math.round(n * 100) / 100;
const ink = '#18212b';

function graph({ x: [left, right], y: [bottom, top], height = 224, f, branches, dots = [],
  guides = [], labels = [], title = '' }, row) {
  const X = x => round(14 + (width - 28) * (x - left) / (right - left));
  const Y = y => round(14 + (height - 28) * (top - y) / (top - bottom));
  const line = (x, y, u, v) => `<path d="M${X(x)},${Y(y)}L${X(u)},${Y(v)}"/>`;
  const text = (x, y, s, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
  const curves = (branches || [[left, right, f]]).map(([a,b,fn]) => {
    const steps = Math.max(2, Math.ceil(X(b) - X(a)));
    const points = Array.from({ length: steps + 1 }, (_, i) => {
      const x = a + (b - a) * i / steps;
      return X(x) + ',' + Y(fn(x));
    });
    return `<polyline points="${points.join(' ')}"/>`;
  });
  return `<g>
<defs><clipPath id="plot${row}"><rect x="13" y="12" width="358" height="${height - 24}"/></clipPath></defs>
<g stroke="#85909a" stroke-width="1.1" stroke-dasharray="4 4">${guides.map(v => line(...v)).join('')}</g>
<g stroke="#464e57" stroke-width="1.2">${line(left,0,right,0)}${line(0,bottom,0,top)}
<path d="M363 ${Y(0)-3}l7 3-7 3M${X(0)-3} 21l3-7 3 7" fill="none"/></g>
<g clip-path="url(#plot${row})" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">${curves.join('')}</g>
<g stroke="${ink}" stroke-width="1.8">${dots.map(([x,y,open]) =>
    `<circle cx="${X(x)}" cy="${Y(y)}" r="3.35" fill="${open ? 'white' : ink}"/>`).join('')}</g>
<g font-style="italic">${text(375,Y(0)-7,'x')}${text(X(0)-11,17,'y')}</g>
<g stroke="white" stroke-width="3.5" paint-order="stroke">${title ? text(17,21,title,'start') : ''}
${labels.map(([x,y,s,dx=0,dy=18]) => text(X(x)+dx,Y(y)+dy,s)).join('')}</g>
</g>`;
}

function sheet(title, ...rows) {
  let height = 0;
  const body = rows.map((r,i) => {
    const start = height;
    height += r.height || 224;
    return `<g transform="translate(0 ${start})">${graph(r,i)}</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="Georgia, 'Times New Roman', serif" font-size="16" fill="${ink}">
<title>${title}</title><rect width="100%" height="100%" fill="white"/>
${body.join('\n')}
</svg>\n`;
}

function wave(title, f, amplitude, offsets) {
  return {
    title, f, height: 177, x:[-2.3*pi,2.3*pi], y:[-1.37*amplitude,1.73*amplitude],
    guides:[[-2*pi,amplitude,2*pi,amplitude],[-2*pi,-amplitude,2*pi,-amplitude]],
    labels:[[-2*pi,0,'−2π',offsets[0]],[-pi,0,'−π',offsets[1]],[0,0,'0',offsets[2]],
      [pi,0,'π',offsets[3]],[2*pi,0,'2π',offsets[4]],
      [0,amplitude,amplitude,-12,5],[0,-amplitude,'−'+amplitude,-15,5]]
  };
}

const u = 1/sqrt(2), v = 1/sqrt(Math.E), a = 1/cbrt(2);
const poles = [-3,-1,1,3].map(k => k*pi/4);
const bounds = [-1.12*pi,...poles,1.12*pi];
export const plots = {
  'ch1-8-q2': sheet('两个分段函数在分界点的取值', {
    title:'(1)', height:180, x:[-0.34,2.35], y:[-0.28,1.4],
    branches:[[0,1,x=>x*x],[1,2,x=>2-x]], dots:[[0,0],[1,1],[2,0]],
    guides:[[0,1,1,1],[1,1,1,0]], labels:[[0,0,'0',-10],[1,0,'1'],[2,0,'2'],[0,1,'1',-12,5]]
  },{
    title:'(2)', height:180, x:[-2.15,2.15], y:[-1.52,1.65],
    branches:[[-2.15,-1,()=>1],[-1,1,x=>x],[1,2.15,()=>1]],
    dots:[[-1,1,true],[-1,-1],[1,1]], guides:[[-1,1,-1,-1],[-1,-1,0,-1],[0,1,1,1],[1,1,1,0]],
    labels:[[-1,0,'−1'],[0,0,'0',12],[1,0,'1'],[0,1,'1',-12,4],[0,-1,'−1',-16,4]]
  }),
  'ch1-z-q6': sheet('三种正弦变换',
    wave('(1)  |sin x|', x=>abs(sin(x)), 1, [0,0,-10,0,0]),
    wave('(2)  sin |x|', x=>sin(abs(x)), 1, [-15,10,-10,-10,10]),
    wave('(3)  2 sin(x/2)', x=>2*sin(x/2), 2, [-12,0,10,0,-7])),
  'ch3-6-q1': sheet('四次多项式的极小点和两个拐点', {
    x:[-3.3,2.6], y:[-4.7,5.2], f:x=>(x**4-6*x*x+8*x+7)/5,
    dots:[[-2,-17/5],[-1,-6/5],[1,2]], guides:[[-2,-17/5,-2,0],[0,2,1.7,2],[1,0,1,2]],
    labels:[[-2,-17/5,'(−2, −17/5)',0,20],[-1,-6/5,'(−1, −6/5)',19,30],[1,2,'(1, 2)',0,-12],[0,0,'0',11]]
  }),
  'ch3-6-q2': sheet('奇函数，两端趋近横轴', {
    x:[-4,4], y:[-0.83,0.83], f:x=>x/(1+x*x),
    dots:[[-1,-0.5],[1,0.5],[0,0],[-sqrt(3),-sqrt(3)/4],[sqrt(3),sqrt(3)/4]],
    guides:[[1,0,1,0.5],[-1,0,-1,-0.5],[-sqrt(3),0,-sqrt(3),-sqrt(3)/4],[sqrt(3),0,sqrt(3),sqrt(3)/4]],
    labels:[[-1,-0.5,'(−1, −1/2)',-5,23],[1,0.5,'(1, 1/2)',4,-12],[0,0,'0',-12,-8],
      [-sqrt(3),0,'−√3'],[sqrt(3),0,'√3']]
  }),
  'ch3-6-q3': sheet('以直线x=1为对称轴的钟形曲线', {
    x:[-1.55,3.55], y:[-0.22,1.3], f:x=>exp(-((x-1)**2)),
    dots:[[1,1],[1-u,v],[1+u,v]], guides:[[1-u,0,1-u,v],[1+u,0,1+u,v],[1,0,1,1]],
    labels:[[1,1,'(1, 1)',0,-11],[1-u,0,'1 − 1/√2',13],[1+u,0,'1 + 1/√2'],[0,0,'0',-10]]
  }),
  'ch3-6-q4': sheet('函数在竖直渐近线两侧的图像', {
    x:[-2.35,2.35], y:[-3.3,5.5],
    branches:[[-2.35,-0.2,x=>x*x+1/x],[0.11,2.35,x=>x*x+1/x]],
    dots:[[-1,0],[a,3*a*a]], guides:[[a,0,a,3*a*a]],
    labels:[[-1,0,'(−1, 0)',-24,22],[a,0,'1/∛2'],[0,0,'0',-10,-8]]
  }),
  'ch3-6-q5': sheet('余弦之商的周期和四条竖直渐近线', {
    x:[bounds[0],bounds.at(-1)], y:[-3.8,3.8],
    branches:bounds.slice(1).map((b,i)=>[bounds[i]+0.01,b-0.01,x=>cos(x)/cos(2*x)]),
    dots:[[-pi,-1],[0,1],[pi,-1],[-pi/2,0],[pi/2,0]],
    guides:poles.map(x=>[x,-3.8,x,3.8]),
    labels:[[-pi,0,'−π',0,-7],[pi,0,'π',0,-7],[0,1,'1',-10,-9],[0,0,'0',-10],
      [-pi/2,0,'−π/2',-13,24],[pi/2,0,'π/2',12,24]]
  })
};
