type Frame = { a: HTMLVideoElement; b: HTMLVideoElement; w: number };

const vertexSource = 'attribute vec2 pos; varying vec2 uv; void main(){uv=(pos+1.0)*0.5;gl_Position=vec4(pos,0.0,1.0);}';
const fragmentSource = `
precision mediump float;
varying vec2 uv;
uniform sampler2D texA, texB;
uniform vec4 crop;
uniform float weight;
void main(){
  vec2 t=crop.xy+uv*crop.zw;
  vec3 c=mix(texture2D(texA,t).rgb,texture2D(texB,t).rgb,weight);
  vec3 bg=vec3(.059,.045,.118);
  float a=smoothstep(.03,.15,distance(c,bg));
  vec3 f=clamp((c-bg*(1.0-a))/max(a,.0001),0.0,1.0);
  gl_FragColor=vec4(f*a,a);
}`;

// One offscreen GPU context and two textures, shared by all visible card canvases.
export function createVelvetIconRenderer() {
  const source = document.createElement('canvas');
  source.width = source.height = 256;
  const context = source.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false, powerPreference: 'low-power' });
  if (!context) return undefined;
  const gl = context;
  const compile = (type: number, code: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const textures = [gl.createTexture(), gl.createTexture()] as const;
  const dispose = () => {
    for (const texture of textures) gl.deleteTexture(texture);
    gl.deleteBuffer(buffer); gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
  if (!vertex || !fragment || !program || !buffer || !textures[0] || !textures[1]) { dispose(); return undefined; }
  gl.attachShader(program, vertex); gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { dispose(); return undefined; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(program,'pos');
  if (pos < 0) { dispose(); return undefined; }
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  gl.uniform1i(gl.getUniformLocation(program,'texA'),0);
  gl.uniform1i(gl.getUniformLocation(program,'texB'),1);
  const crop = gl.getUniformLocation(program,'crop');
  const weight = gl.getUniformLocation(program,'weight');
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.viewport(0,0,256,256);
  const xs = [109,690,1280] as const;
  function draw(frame: Frame, targets: readonly HTMLCanvasElement[]) {
    if (gl.isContextLost()) return false;
    try {
      for (const [i, video] of [frame.a,frame.b].entries()) {
        gl.activeTexture(gl.TEXTURE0+i);
        gl.bindTexture(gl.TEXTURE_2D,i === 0 ? textures[0] : textures[1]);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);
      }
      gl.uniform1f(weight,frame.w);
      for (const [i,x] of xs.entries()) {
        const group = targets.filter(canvas => canvas.dataset.velvetCrop === String(i));
        if (!group.length) continue;
        // UNPACK_FLIP_Y means the sheet's top-origin y=282 becomes bottom-origin y=278.
        gl.uniform4f(crop,x/1920,278/1080,520/1920,520/1080);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
        if (gl.getError() !== gl.NO_ERROR) return false;
        for (const canvas of group) {
          const context = canvas.getContext('2d');
          if (!context) continue;
          context.clearRect(0,0,canvas.width,canvas.height);
          context.drawImage(source,0,0,canvas.width,canvas.height);
          canvas.dataset.live = 'true';
        }
      }
      return true;
    } catch { return false; }
  }
  return { draw, dispose };
}
