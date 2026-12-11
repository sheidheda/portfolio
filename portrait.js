// Move one illustrated surface continuously so moving features keep a single edge.
(() => {
  const stage = document.querySelector(".stage");
  const hero = document.querySelector(".hero");
  const image = document.querySelector("#turn");
  const canvas = document.querySelector(".portrait canvas");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let drawMesh;
  let touch;
  let targetX = 0,
    targetY = 0,
    x = 0,
    y = 0,
    frame = 0,
    lastTime = 0;

  function startRenderer() {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      depth: false,
    });
    if (!gl) return;
    const program = gl.createProgram();
    function shader(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw new Error("Portrait shader unavailable");
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    shader(
      gl.VERTEX_SHADER,
      `
      attribute vec2 position;
      uniform vec2 look;
      varying vec2 uv;
      float mound(vec2 center, vec2 radii) {
        vec2 d = (position - center) / radii;
        return exp(-dot(d,d));
      }
      void main() {
        uv = position;
        float head = 1.0 - smoothstep(0.49, 0.78, position.y);
        float face = mound(vec2(0.48, 0.31), vec2(0.22, 0.34));
        float nose = mound(vec2(0.553, 0.36), vec2(0.077, 0.12));
        float depth = head * (0.045 + 0.095 * face + 0.035 * nose);
        float yaw = look.x * 0.28;
        float pitch = look.y * 0.12;
        vec2 vertex = position;
        vertex.x += depth * sin(yaw) + head * (position.x - 0.46) * (cos(yaw) - 1.0);
        vertex.y += depth * sin(pitch) + head * (position.y - 0.56) * (cos(pitch) - 1.0);
        // The shoulder line stays planted as the head moves above the collar.
        gl_Position = vec4(vertex * vec2(2.0,-2.0) + vec2(-1.0,1.0), 0.0,1.0);
      }`,
    );
    shader(
      gl.FRAGMENT_SHADER,
      `
      precision mediump float;
      uniform sampler2D artwork;
      varying vec2 uv;
      void main() { gl_FragColor = texture2D(artwork, uv); }`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error("Portrait renderer unavailable");
    gl.useProgram(program);
    const columns = 72,
      rows = 60;
    const vertices = [],
      indices = [];
    for (let row = 0; row <= rows; row++) {
      for (let col = 0; col <= columns; col++) {
        vertices.push(col / columns, row / rows);
        if (col < columns && row < rows) {
          const a = row * (columns + 1) + col,
            b = a + columns + 1;
          indices.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    }
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array(indices),
      gl.STATIC_DRAW,
    );
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    for (const edge of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, edge, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    const look = gl.getUniformLocation(program, "look");
    drawMesh = () => {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(look, x, y);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect(),
        scale = Math.min(
          devicePixelRatio,
          2,
          image.naturalWidth / Math.max(1, bounds.width),
        );
      canvas.width = Math.max(1, Math.round(bounds.width * scale));
      canvas.height = Math.max(1, Math.round(bounds.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      drawMesh?.();
    };
    new ResizeObserver(resize).observe(canvas);
    resize();
    if (!gl.isContextLost()) canvas.parentElement.classList.add("mesh-ready");
  }
  function paint(time) {
    const amount = 1 - Math.exp(-Math.min(64, time - lastTime) / 90);
    lastTime = time;
    x += (targetX - x) * amount;
    y += (targetY - y) * amount;
    const settled = Math.abs(x - targetX) + Math.abs(y - targetY) < 0.001;
    if (settled) {
      x = targetX;
      y = targetY;
    }
    if (drawMesh) drawMesh();
    else
      image.style.transform =
        "perspective(1200px) rotateY(" +
        x * 3 +
        "deg) rotateX(" +
        -y * 1.8 +
        "deg)";
    frame = settled ? 0 : requestAnimationFrame(paint);
  }
  function aim(horizontal, vertical) {
    if (reduced.matches) return;
    targetX = Math.max(-1, Math.min(1, horizontal));
    targetY = Math.max(-1, Math.min(1, vertical));
    if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(paint);
    }
  }
  hero.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      const box = hero.getBoundingClientRect();
      aim(
        (2 * (e.clientX - box.left)) / box.width - 1,
        (2 * (e.clientY - box.top)) / box.height - 1,
      );
    },
    { passive: true },
  );
  hero.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "touch") aim(0, 0);
  });
  stage.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType === "touch" && !e.target.closest("a,button"))
        touch = { start: e.clientX, y: e.clientY, angle: x };
    },
    { passive: true },
  );
  stage.addEventListener(
    "pointermove",
    (e) => {
      if (!touch || e.pointerType !== "touch") return;
      const dx = e.clientX - touch.start;
      if (Math.abs(dx) > Math.abs(e.clientY - touch.y))
        aim(touch.angle + (3 * dx) / stage.clientWidth, 0);
    },
    { passive: true },
  );
  for (const event of ["pointerup", "pointercancel"])
    stage.addEventListener(event, () => {
      touch = undefined;
    });
  reduced.addEventListener("change", () => {
    if (!reduced.matches) return;
    cancelAnimationFrame(frame);
    frame = x = y = targetX = targetY = 0;
    image.style.transform = "";
    drawMesh?.();
  });
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    drawMesh = undefined;
    canvas.parentElement.classList.remove("mesh-ready");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    try {
      startRenderer();
    } catch {}
  });
  image
    .decode()
    .then(startRenderer)
    .catch(() => {
      /* The image remains visible with CSS motion. */
    });
})();
