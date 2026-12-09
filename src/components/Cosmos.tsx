import { useEffect, useRef } from "react";

/*
 * Universo do hero, desenhado em canvas (sem vídeo, sem dependências):
 * - galáxia espiral azul inclinada, girando devagar (o núcleo gira mais rápido que os braços)
 * - nebulosas suaves, campo de estrelas que pisca e estrelas cadentes de vez em quando
 * - leve paralaxe com o mouse
 *
 * Desempenho: galáxia, nebulosas e estrelas são pré-desenhadas em camadas fora da tela
 * (só no resize); a cada quadro apenas giramos/deslocamos essas camadas com drawImage.
 * Pausa fora da tela / aba oculta e fica estática com prefers-reduced-motion.
 */

type Meteor = { x: number; y: number; vx: number; vy: number; len: number; life: number; max: number };

// tons da galáxia: núcleo quase branco → azul da marca → ciano / violeta nas pontas
const PALETTE = ["#f4f7ff", "#c9dcff", "#8fb6ff", "#4f86ff", "#2f5bff", "#66d1ff", "#9a86ff"];

const gauss = () => {
  let u = 0;
  let v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

const layer = (w: number, h: number, scale: number) => {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w * scale));
  c.height = Math.max(1, Math.round(h * scale));
  const x = c.getContext("2d")!;
  x.scale(scale, scale);
  return { c, x };
};

export function Cosmos({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let R = 0;
    let raf = 0;
    let onScreen = true;
    let last = performance.now();
    let t = 0;
    let nextMeteor = 1.5;
    let nebula: HTMLCanvasElement | null = null;
    let starLayers: { c: HTMLCanvasElement; a: number; tw: number; ph: number }[] = [];
    let arms: HTMLCanvasElement | null = null;
    let core: HTMLCanvasElement | null = null;
    const meteors: Meteor[] = [];
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const geometry = () => {
      const mobile = w < 760;
      return {
        cx: (mobile ? 0.72 : 0.7) * w,
        cy: (mobile ? 0.3 : 0.47) * h,
        R: mobile ? Math.min(w * 0.85, h * 0.42) : Math.min(w * 0.44, h * 0.78),
        mobile,
      };
    };

    function build(dpr: number) {
      const { cx, cy, R: r0, mobile } = geometry();
      R = r0;
      const pad = 40;

      // nebulosas (estáticas)
      const neb = layer(w + pad * 2, h + pad * 2, Math.min(dpr, 1));
      const blob = (x: number, y: number, rad: number, color: string, alpha: number) => {
        const g = neb.x.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        neb.x.globalAlpha = alpha;
        neb.x.fillStyle = g;
        neb.x.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      };
      neb.x.globalCompositeOperation = "lighter";
      blob(pad + cx - R * 0.5, pad + cy + R * 0.25, R * 1.3, "#1d3fd6", 0.42);
      blob(pad + cx + R * 0.6, pad + cy - R * 0.35, R * 1.0, "#5b3bd6", 0.24);
      blob(pad + cx + R * 0.1, pad + cy + R * 0.5, R * 0.9, "#1aa6e0", 0.16);
      nebula = neb.c;

      // estrelas em 3 camadas que piscam em ritmos diferentes
      const nStars = Math.round((w * h) / 2200);
      starLayers = [0, 1, 2].map((i) => {
        const L = layer(w + pad * 2, h + pad * 2, dpr);
        L.x.fillStyle = "#fff";
        for (let k = 0; k < nStars / 3; k++) {
          const s = Math.random() < 0.9 ? 0.5 + Math.random() * 0.6 : 1.1 + Math.random() * 0.9;
          L.x.globalAlpha = 0.35 + Math.random() * 0.65;
          L.x.fillRect(Math.random() * (w + pad * 2), Math.random() * (h + pad * 2), s, s);
        }
        return { c: L.c, a: 0.55 + i * 0.2, tw: 0.5 + i * 0.45, ph: i * 2.1 };
      });

      // galáxia vista de frente; a inclinação é aplicada ao desenhar
      const size = R * 2;
      const gScale = Math.min(dpr, 1.5);
      const A = layer(size, size, gScale);
      const C = layer(size, size, gScale);
      A.x.globalCompositeOperation = "lighter";
      C.x.globalCompositeOperation = "lighter";

      const halo = C.x.createRadialGradient(R, R, 0, R, R, R * 0.7);
      halo.addColorStop(0, "rgba(220,232,255,0.9)");
      halo.addColorStop(0.16, "rgba(130,170,255,0.6)");
      halo.addColorStop(0.5, "rgba(47,91,255,0.2)");
      halo.addColorStop(1, "transparent");
      C.x.fillStyle = halo;
      C.x.fillRect(0, 0, size, size);

      const total = mobile ? 5000 : 10000;
      const nArms = 3;
      for (let i = 0; i < total; i++) {
        const isCore = Math.random() < 0.2;
        let r: number;
        let th: number;
        if (isCore) {
          r = Math.abs(gauss()) * 0.11;
          th = Math.random() * Math.PI * 2;
        } else {
          r = Math.pow(Math.random(), 0.8);
          th = (i % nArms) * ((Math.PI * 2) / nArms) + r * 4.6 + gauss() * 0.32 * (1 - r * 0.45);
          r = Math.min(0.98, Math.max(0.02, r + gauss() * 0.025));
        }
        let c: number;
        if (r < 0.1) c = Math.random() < 0.7 ? 0 : 1;
        else if (r < 0.3) c = Math.random() < 0.5 ? 1 : 2;
        else {
          const k = Math.random();
          c = k < 0.35 ? 3 : k < 0.65 ? 4 : k < 0.82 ? 2 : k < 0.92 ? 5 : 6;
        }
        const target = r < 0.16 ? C.x : A.x;
        const s = Math.random() < 0.92 ? 0.8 + Math.random() : 1.8 + Math.random() * 1.2;
        const x = R + Math.cos(th) * r * R;
        const y = R + Math.sin(th) * r * R;
        target.fillStyle = PALETTE[c];
        target.globalAlpha = isCore ? 0.6 + Math.random() * 0.4 : 0.3 + Math.random() * 0.7 * (1 - r * 0.4);
        target.fillRect(x, y, s, s);
        if (s > 1.8) {
          // brilho em volta das estrelas maiores
          target.globalAlpha *= 0.18;
          target.fillRect(x - s, y - s, s * 3, s * 3);
        }
      }
      arms = A.c;
      core = C.c;
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.clientWidth;
      h = canvas!.clientHeight;
      if (!w || !h) return;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      build(dpr);
      if (reduce) draw(0);
    }

    function draw(dt: number) {
      if (!nebula || !arms || !core) return;
      t += dt;
      const ease = Math.min(1, dt * 2.5);
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;

      const { cx, cy } = geometry();
      const gx = cx + mouse.x * 22;
      const gy = cy + mouse.y * 16;
      const pad = 40;

      ctx!.globalCompositeOperation = "source-over";
      ctx!.globalAlpha = 1;
      ctx!.clearRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "lighter";

      ctx!.drawImage(nebula, -pad + mouse.x * 10 + Math.sin(t * 0.05) * 12, -pad + mouse.y * 8, w + pad * 2, h + pad * 2);

      for (const L of starLayers) {
        ctx!.globalAlpha = L.a * (reduce ? 1 : 0.6 + 0.4 * Math.sin(t * L.tw + L.ph));
        ctx!.drawImage(L.c, -pad + mouse.x * 6 * L.a, -pad + mouse.y * 6 * L.a, w + pad * 2, h + pad * 2);
      }

      // galáxia: inclina, achata e gira (núcleo mais rápido que os braços)
      ctx!.globalAlpha = 1;
      for (const [img, speed] of [
        [arms, 0.03],
        [core, 0.07],
      ] as const) {
        ctx!.save();
        ctx!.translate(gx, gy);
        ctx!.rotate(-0.38);
        ctx!.scale(1, 0.48);
        ctx!.rotate(t * speed);
        ctx!.drawImage(img, -R, -R, R * 2, R * 2);
        ctx!.restore();
      }

      // estrelas cadentes
      if (!reduce) {
        nextMeteor -= dt;
        if (nextMeteor <= 0) {
          nextMeteor = 2.2 + Math.random() * 3.5;
          const speed = 700 + Math.random() * 500;
          const ang = Math.PI * (0.78 + Math.random() * 0.08);
          meteors.push({
            x: w * (0.35 + Math.random() * 0.65),
            y: -20 + Math.random() * h * 0.3,
            vx: Math.cos(ang) * speed,
            vy: Math.sin(ang) * speed,
            len: 120 + Math.random() * 140,
            life: 0,
            max: 0.7 + Math.random() * 0.5,
          });
        }
        ctx!.lineWidth = 1.4;
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.life > m.max) {
            meteors.splice(i, 1);
            continue;
          }
          const n = Math.hypot(m.vx, m.vy);
          const tx = m.x - (m.vx / n) * m.len;
          const ty = m.y - (m.vy / n) * m.len;
          const g = ctx!.createLinearGradient(m.x, m.y, tx, ty);
          g.addColorStop(0, "rgba(230,240,255,0.95)");
          g.addColorStop(1, "rgba(120,160,255,0)");
          ctx!.globalAlpha = Math.sin((m.life / m.max) * Math.PI);
          ctx!.strokeStyle = g;
          ctx!.beginPath();
          ctx!.moveTo(m.x, m.y);
          ctx!.lineTo(tx, ty);
          ctx!.stroke();
        }
      }

      ctx!.globalAlpha = 1;
      ctx!.globalCompositeOperation = "source-over";
    }

    function loop(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (reduce || raf || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
