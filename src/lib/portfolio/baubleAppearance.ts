import * as THREE from "three";
import { baubleMaterial, coreGlow } from "@/lib/portfolio/pointerState";

/** 물결치는 나뭇결을 가로로 그린다. color가 null이면 밝기(범프용 회색)로 그린다 */
function drawWoodGrain(ctx: CanvasRenderingContext2D, size: number, tinted: boolean) {
  ctx.lineWidth = 1;
  for (let y = 0; y < size; y += 1.5) {
    const light = Math.random() < 0.45;
    const alpha = 0.03 + Math.random() * (light ? 0.07 : 0.12);
    ctx.strokeStyle = tinted
      ? light
        ? `rgba(150, 170, 255, ${alpha})`
        : `rgba(4, 8, 30, ${alpha + 0.04})`
      : light
        ? `rgba(255, 255, 255, ${alpha * 2.4})`
        : `rgba(0, 0, 0, ${alpha * 2.4})`;
    const wave = 1.5 + Math.random() * 2.5;
    const period = 90 + Math.random() * 140;
    const phase = Math.random() * Math.PI * 2;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const yy = y + Math.sin(x / period + phase) * wave;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

/** 배경 그림처럼 결이 살아 있는 인디고 나무 질감 텍스처 생성 */
export function createFabricTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // 그림 속 퍼즐처럼 짙고 채도가 조금 빠진 인디고
    const base = ctx.createLinearGradient(0, 0, size, size);
    base.addColorStop(0, "#3a4088");
    base.addColorStop(0.55, "#2c3274");
    base.addColorStop(1, "#1f2458");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    // 꽃송이 안쪽 빛은 셰이더(coreGlow)가 담당한다. 여기서는 옅은 반사광만 남긴다
    const bounce = ctx.createRadialGradient(size * 0.3, size * 0.32, 0, size * 0.3, size * 0.32, size * 0.6);
    bounce.addColorStop(0, "rgba(214, 120, 62, 0.22)");
    bounce.addColorStop(1, "rgba(214, 120, 62, 0)");
    ctx.fillStyle = bounce;
    ctx.fillRect(0, 0, size, size);

    drawWoodGrain(ctx, size, true);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** 나뭇결 요철용 범프 텍스처 */
function createGrainBumpTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, size, size);
    drawWoodGrain(ctx, size, false);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** 기본 테마의 꽃송이 불빛 */
const FABRIC_GLOW = "#ff7a2c";
/** 무채색(검정·흰색) 조각에는 은은한 호박색 불빛 */
const NEUTRAL_GLOW = "#ffa556";

/**
 * 테마 색조별 꽃송이 불빛 [색조 범위 끝, 불빛 색].
 * 정반대 색은 섞이는 부분이 회색으로 탁해지므로, 색상환에서 적당히 떨어진 색을 골라
 * 조각 색과 섞여도 맑고 테마마다 빛이 뚜렷이 다르게 보이게 했다.
 */
const GLOW_BY_HUE: Array<[number, string]> = [
  [0.035, "#ffc23a"], // 빨강 → 금빛 (불꽃)
  [0.105, "#ff5c8a"], // 주황 → 장밋빛 (노을)
  [0.2, "#ff4a1f"], // 노랑 → 붉은 잉걸불
  [0.45, "#d8ff3a"], // 초록 → 연두빛 (반딧불)
  [0.55, "#a77bff"], // 청록 → 보랏빛
  [0.72, FABRIC_GLOW], // 파랑·남색 → 기본 테마와 같은 주황
  [0.85, "#ff4fb8"], // 보라 → 분홍빛
  [0.95, "#ff9a3c"], // 자홍·분홍 → 살구빛
  [1, "#ffc23a"], // 다시 빨강
];
/** 갈색(어두운 주황)은 주황과 구분되게 촛불 같은 크림빛 */
const BROWN_GLOW = "#ffe0a3";

/** 테마색에 어울리는 꽃송이 불빛 색 */
function coreGlowColorFor(ballColor: string) {
  const color = new THREE.Color(ballColor);
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl, THREE.SRGBColorSpace);
  if (hsl.s < 0.08) return new THREE.Color(NEUTRAL_GLOW);
  if (hsl.h >= 0.035 && hsl.h < 0.13 && hsl.l < 0.33) return new THREE.Color(BROWN_GLOW);

  const glow = GLOW_BY_HUE.find(([end]) => hsl.h < end)?.[1] ?? FABRIC_GLOW;
  return new THREE.Color(glow);
}

/** 공유 baubleMaterial에 팔레트/커스텀 색 적용 */
export function applyBallColor(ballColor: string) {
  if (ballColor === "fabric") {
    const texture = createFabricTexture();
    baubleMaterial.map = texture;
    baubleMaterial.emissiveMap = texture;
    baubleMaterial.bumpMap = createGrainBumpTexture();
    baubleMaterial.bumpScale = 0.6;
    baubleMaterial.color.setHex(0xffffff);
    // 자체 발광을 낮춰야 조명 음영이 살아나 그림처럼 차분해진다
    baubleMaterial.emissive.setHex(0xffffff).multiplyScalar(0.07);
    coreGlow.color.value.set(FABRIC_GLOW);
    coreGlow.strength.value = 1;
    baubleMaterial.needsUpdate = true;
    return;
  }

  coreGlow.color.value.copy(coreGlowColorFor(ballColor));
  coreGlow.strength.value = 1;
  baubleMaterial.map = null;
  baubleMaterial.emissiveMap = null;
  baubleMaterial.bumpMap = null;

  const c = new THREE.Color(ballColor);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);

  const achromatic = hsl.s < 0.08;

  if (achromatic && hsl.l < 0.08) {
    // #000 — 순검정이면 Lambert 음영이 사라져 실루엣만 남음 → 약간 띄워 볼륨 유지
    baubleMaterial.color.setRGB(0.16, 0.16, 0.18);
    baubleMaterial.emissive.setRGB(0.02, 0.02, 0.025);
  } else if (achromatic && hsl.l > 0.9) {
    // #fff — 순백+노출로 날아가지 않게 쿨 오프화이트 + 낮은 emissive
    baubleMaterial.color.setRGB(0.86, 0.88, 0.92);
    baubleMaterial.emissive.setRGB(0.035, 0.04, 0.05);
  } else {
    const visibleColor = c.clone();
    const minimumSurfaceLightness = 0.14;
    const isDarkChromatic = !achromatic && hsl.l < minimumSurfaceLightness;

    if (isDarkChromatic) {
      visibleColor.setHSL(hsl.h, hsl.s, minimumSurfaceLightness);
    }

    baubleMaterial.color.copy(visibleColor);
    const emissiveStrength = isDarkChromatic
      ? 0.32
      : THREE.MathUtils.clamp(0.06 + (1 - hsl.l) * 0.18, 0.05, 0.22);
    baubleMaterial.emissive
      .copy(visibleColor)
      .multiplyScalar(emissiveStrength);
  }
  baubleMaterial.needsUpdate = true;
}
