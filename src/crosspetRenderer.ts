// Full DaFeiYu-grade + Living CrossPet Hybrid renderer for Claude / GPT / Gemini AI companions.
// Features:
//  - 100% pixel-locked armless expressions (0px head/bangs/chin jump across idle/blink/shy/happy/angry!)
//  - Live2D-style moving eye gaze with real bangs & upper-lash cutout overlay (armless_eye_overlay.webp)
//  - Real-time articulated two-handed keyboard typing (each hand slams exact pressed keycaps with squash!)
//  - Full mouse-mode body lean + left hand glued to moving/clicking mouse + simultaneous right-hand typing
//  - Character-matched 3rd-limb key slapping (Claude golden magic quill, GPT white dragon tail, Gemini starry cat tail)
//  - Hands-covering-eyes password privacy guard + shy sway + progressive typing-speed watercolor blush
//  - Hybrid Full-Scene Vignettes: smoothly crossfades into 10 rich CrossPet poses per character during calm
//    idle stories (Claude+Clawd, Gemini anti-gravity float, GPT painting, tea/coffee, hum, stretch, yawn, sleep)
//    and AI Companion states (thinking, asking, proud, oops) — snapping right back to live arms on any input!
//  - Authentic in-character personality micro-bubbles adapted from lokicorvus/crosspet character.json
//  - Native CrossPet edge_left_peek / edge_right_peek screen-border peeking
// Artwork & lines adapted from lokicorvus/crosspet (CC BY-NC-SA 4.0); see src/assets/crosspet/LICENSE-CC-BY-NC-SA-4.0.md.

import type { CrossPetId } from './catSkins';
import type { AgentStatusKind } from './agentCompanion';
import { pickCrossPetLine, type CrossPetLineCategory } from './crosspetLines';
import type { DaFeiYuFishingMetrics, DaFeiYuFishingPose } from './dafeiyuRenderer';

// Claude armless + eye overlay + edge peek + 10 optimized vignettes
import claudeIdle from './assets/crosspet/claude/armless_idle.webp';
import claudeBlink from './assets/crosspet/claude/armless_blink.webp';
import claudeShy from './assets/crosspet/claude/armless_shy.webp';
import claudeHappy from './assets/crosspet/claude/armless_happy.webp';
import claudeAngry from './assets/crosspet/claude/armless_angry.webp';
import claudeEyeOv from './assets/crosspet/claude/armless_eye_overlay.webp';
import claudeEdgeLeft from './assets/crosspet/claude/edge_left_peek.webp';
import claudeEdgeRight from './assets/crosspet/claude/edge_right_peek.webp';
import claudeVSig from './assets/crosspet/claude/v_signature.webp';
import claudeVDrink from './assets/crosspet/claude/v_drink.webp';
import claudeVHum from './assets/crosspet/claude/v_hum.webp';
import claudeVStretch from './assets/crosspet/claude/v_stretch.webp';
import claudeVYawn from './assets/crosspet/claude/v_yawn.webp';
import claudeVSleep from './assets/crosspet/claude/v_sleep.webp';
import claudeVThink from './assets/crosspet/claude/v_thinking.webp';
import claudeVAsk from './assets/crosspet/claude/v_asking.webp';
import claudeVProud from './assets/crosspet/claude/v_proud.webp';
import claudeVOops from './assets/crosspet/claude/v_oops.webp';

// GPT armless + eye overlay + edge peek + 10 optimized vignettes
import gptIdle from './assets/crosspet/gpt/armless_idle.webp';
import gptBlink from './assets/crosspet/gpt/armless_blink.webp';
import gptShy from './assets/crosspet/gpt/armless_shy.webp';
import gptHappy from './assets/crosspet/gpt/armless_happy.webp';
import gptAngry from './assets/crosspet/gpt/armless_angry.webp';
import gptEyeOv from './assets/crosspet/gpt/armless_eye_overlay.webp';
import gptEdgeLeft from './assets/crosspet/gpt/edge_left_peek.webp';
import gptEdgeRight from './assets/crosspet/gpt/edge_right_peek.webp';
import gptVSig from './assets/crosspet/gpt/v_signature.webp';
import gptVDrink from './assets/crosspet/gpt/v_drink.webp';
import gptVHum from './assets/crosspet/gpt/v_hum.webp';
import gptVStretch from './assets/crosspet/gpt/v_stretch.webp';
import gptVYawn from './assets/crosspet/gpt/v_yawn.webp';
import gptVSleep from './assets/crosspet/gpt/v_sleep.webp';
import gptVThink from './assets/crosspet/gpt/v_thinking.webp';
import gptVAsk from './assets/crosspet/gpt/v_asking.webp';
import gptVProud from './assets/crosspet/gpt/v_proud.webp';
import gptVOops from './assets/crosspet/gpt/v_oops.webp';

// Gemini armless + eye overlay + edge peek + 10 optimized vignettes
import geminiIdle from './assets/crosspet/gemini/armless_idle.webp';
import geminiBlink from './assets/crosspet/gemini/armless_blink.webp';
import geminiShy from './assets/crosspet/gemini/armless_shy.webp';
import geminiHappy from './assets/crosspet/gemini/armless_happy.webp';
import geminiAngry from './assets/crosspet/gemini/armless_angry.webp';
import geminiEyeOv from './assets/crosspet/gemini/armless_eye_overlay.webp';
import geminiEdgeLeft from './assets/crosspet/gemini/edge_left_peek.webp';
import geminiEdgeRight from './assets/crosspet/gemini/edge_right_peek.webp';
import geminiVSig from './assets/crosspet/gemini/v_signature.webp';
import geminiVDrink from './assets/crosspet/gemini/v_drink.webp';
import geminiVHum from './assets/crosspet/gemini/v_hum.webp';
import geminiVStretch from './assets/crosspet/gemini/v_stretch.webp';
import geminiVYawn from './assets/crosspet/gemini/v_yawn.webp';
import geminiVSleep from './assets/crosspet/gemini/v_sleep.webp';
import geminiVThink from './assets/crosspet/gemini/v_thinking.webp';
import geminiVAsk from './assets/crosspet/gemini/v_asking.webp';
import geminiVProud from './assets/crosspet/gemini/v_proud.webp';
import geminiVOops from './assets/crosspet/gemini/v_oops.webp';

export type CrossPetArmlessKey = 'idle' | 'blink' | 'shy' | 'happy' | 'angry';

export type CrossPetVignetteKey =
  | 'signature'
  | 'drink'
  | 'hum'
  | 'stretch'
  | 'yawn'
  | 'sleep'
  | 'thinking'
  | 'asking'
  | 'proud'
  | 'oops';

export type CrossPetSpriteKey =
  | CrossPetArmlessKey
  | 'eyeOverlay'
  | 'edgeLeft'
  | 'edgeRight'
  | `v_${CrossPetVignetteKey}`;

interface EyePalette {
  outerRing: string;
  top: string;
  mid: string;
  bot: string;
  pupil: string;
  scleraTop: string;
  scleraMid: string;
  scleraBot: string;
}

interface EyeSpec {
  side: -1 | 1;
  // Normalized sprite coordinates (0..1) verified on 3x pixel grids
  ix: number;
  iy: number;
  irx: number;
  iry: number;
  maxMoveX: number;
  maxMoveY: number;
  // Exact eye-opening polygon in normalized sprite coords (0..1)
  poly: ReadonlyArray<readonly [number, number]>;
  palette: EyePalette;
}

interface SleeveTheme {
  grad0: string;
  grad1: string;
  grad2: string;
  outline: string;
  trim: string;
  button: string;
  laceFill: string;
  laceStroke: string;
  handFill: string;
  handStroke: string;
}

interface CrossPetProfile {
  sprites: Record<CrossPetSpriteKey, string>;
  natW: number;
  natH: number;
  drawW65: number;
  drawW108: number;
  baseYOffset: number;
  shL: readonly [number, number];
  shR: readonly [number, number];
  tailRoot: readonly [number, number];
  cheeks: readonly [readonly [number, number], readonly [number, number]];
  // Normalized box [x, y, w, h] where armless_eye_overlay.webp composites over the face
  eyeOverlayBox: readonly [number, number, number, number];
  eyes: readonly [EyeSpec, EyeSpec];
  sleeve: SleeveTheme;
  thirdLimbKind: 'quill' | 'dragonTail' | 'catTail';
  rippleColor: string;
  glowColor: string;
  bubbleBorder: string;
  bubbleBg: string;
  bubbleText: string;
  particles: readonly [string, string, string];
  floatAmp: number;
}

const IDLE_VIGNETTE_POOL: readonly CrossPetVignetteKey[] = [
  'signature',
  'drink',
  'hum',
  'stretch',
  'yawn',
];

const CROSSPET_PROFILES: Record<CrossPetId, CrossPetProfile> = {
  claude: {
    sprites: {
      idle: claudeIdle,
      blink: claudeBlink,
      shy: claudeShy,
      happy: claudeHappy,
      angry: claudeAngry,
      eyeOverlay: claudeEyeOv,
      edgeLeft: claudeEdgeLeft,
      edgeRight: claudeEdgeRight,
      v_signature: claudeVSig,
      v_drink: claudeVDrink,
      v_hum: claudeVHum,
      v_stretch: claudeVStretch,
      v_yawn: claudeVYawn,
      v_sleep: claudeVSleep,
      v_thinking: claudeVThink,
      v_asking: claudeVAsk,
      v_proud: claudeVProud,
      v_oops: claudeVOops,
    },
    natW: 570,
    natH: 640,
    drawW65: 274,
    drawW108: 280,
    baseYOffset: 8,
    shL: [0.355, 0.595],
    shR: [0.575, 0.590],
    tailRoot: [0.62, 0.67],
    cheeks: [
      [0.319, 0.441],
      [0.570, 0.425],
    ],
    eyeOverlayBox: [0.2456, 0.3047, 0.4035, 0.1328],
    eyes: [
      {
        side: -1,
        ix: 0.3518,
        iy: 0.3898,
        irx: 0.0342,
        iry: 0.0289,
        maxMoveX: 0.019,
        maxMoveY: 0.011,
        poly: [
          [0.284, 0.378],
          [0.305, 0.365],
          [0.337, 0.361],
          [0.370, 0.364],
          [0.388, 0.378],
          [0.386, 0.400],
          [0.372, 0.416],
          [0.347, 0.420],
          [0.319, 0.416],
          [0.295, 0.402],
        ],
        palette: {
          outerRing: '#542714',
          top: '#693319',
          mid: '#d97f2b',
          bot: '#ffd285',
          pupil: '#38190b',
          scleraTop: '#ded2d8',
          scleraMid: '#f7f1f4',
          scleraBot: '#fffcfb',
        },
      },
      {
        side: 1,
        ix: 0.5561,
        iy: 0.3664,
        irx: 0.0368,
        iry: 0.0289,
        maxMoveX: 0.019,
        maxMoveY: 0.011,
        poly: [
          [0.509, 0.359],
          [0.528, 0.342],
          [0.558, 0.336],
          [0.589, 0.337],
          [0.609, 0.348],
          [0.604, 0.373],
          [0.586, 0.392],
          [0.558, 0.398],
          [0.528, 0.394],
          [0.511, 0.378],
        ],
        palette: {
          outerRing: '#542714',
          top: '#693319',
          mid: '#d97f2b',
          bot: '#ffd285',
          pupil: '#38190b',
          scleraTop: '#ded2d8',
          scleraMid: '#f7f1f4',
          scleraBot: '#fffcfb',
        },
      },
    ],
    sleeve: {
      grad0: '#f5ead6',
      grad1: '#fcf6ea',
      grad2: '#efe0c6',
      outline: '#4a2d1b',
      trim: '#d97706',
      button: '#f5b855',
      laceFill: '#fffaf2',
      laceStroke: '#593722',
      handFill: '#fde7df',
      handStroke: '#4a2d1b',
    },
    thirdLimbKind: 'quill',
    rippleColor: '#f4b24e',
    glowColor: 'rgba(232, 163, 61, 0.24)',
    bubbleBorder: 'rgba(232, 163, 61, 0.85)',
    bubbleBg: 'rgba(42, 26, 16, 0.86)',
    bubbleText: '#fff5e4',
    particles: ['✨', '📖', '🧡'],
    floatAmp: 2.2,
  },
  gpt: {
    sprites: {
      idle: gptIdle,
      blink: gptBlink,
      shy: gptShy,
      happy: gptHappy,
      angry: gptAngry,
      eyeOverlay: gptEyeOv,
      edgeLeft: gptEdgeLeft,
      edgeRight: gptEdgeRight,
      v_signature: gptVSig,
      v_drink: gptVDrink,
      v_hum: gptVHum,
      v_stretch: gptVStretch,
      v_yawn: gptVYawn,
      v_sleep: gptVSleep,
      v_thinking: gptVThink,
      v_asking: gptVAsk,
      v_proud: gptVProud,
      v_oops: gptVOops,
    },
    natW: 569,
    natH: 640,
    drawW65: 274,
    drawW108: 280,
    baseYOffset: 6,
    shL: [0.382, 0.585],
    shR: [0.595, 0.585],
    tailRoot: [0.58, 0.76],
    cheeks: [
      [0.337, 0.475],
      [0.594, 0.472],
    ],
    eyeOverlayBox: [0.2724, 0.3719, 0.3743, 0.1062],
    eyes: [
      {
        side: -1,
        ix: 0.3735,
        iy: 0.4305,
        irx: 0.0360,
        iry: 0.0305,
        maxMoveX: 0.017,
        maxMoveY: 0.010,
        poly: [
          [0.309, 0.414],
          [0.334, 0.403],
          [0.369, 0.402],
          [0.401, 0.406],
          [0.413, 0.419],
          [0.411, 0.442],
          [0.394, 0.459],
          [0.366, 0.463],
          [0.336, 0.458],
          [0.315, 0.439],
        ],
        palette: {
          outerRing: '#888cb8',
          top: '#9fa4d8',
          mid: '#c4c9f0',
          bot: '#eef0ff',
          pupil: '#797fb8',
          scleraTop: '#e0dfea',
          scleraMid: '#f6f5fa',
          scleraBot: '#ffffff',
        },
      },
      {
        side: 1,
        ix: 0.5650,
        iy: 0.4273,
        irx: 0.0360,
        iry: 0.0305,
        maxMoveX: 0.017,
        maxMoveY: 0.010,
        poly: [
          [0.520, 0.412],
          [0.540, 0.402],
          [0.569, 0.398],
          [0.599, 0.402],
          [0.615, 0.412],
          [0.610, 0.438],
          [0.591, 0.456],
          [0.562, 0.459],
          [0.536, 0.455],
          [0.522, 0.436],
        ],
        palette: {
          outerRing: '#888cb8',
          top: '#9fa4d8',
          mid: '#c4c9f0',
          bot: '#eef0ff',
          pupil: '#797fb8',
          scleraTop: '#e0dfea',
          scleraMid: '#f6f5fa',
          scleraBot: '#ffffff',
        },
      },
    ],
    sleeve: {
      grad0: '#f0f2fc',
      grad1: '#fafbff',
      grad2: '#e4e9fa',
      outline: '#4d5678',
      trim: '#8ec5ff',
      button: '#c4e0ff',
      laceFill: '#ffffff',
      laceStroke: '#586285',
      handFill: '#fef0ea',
      handStroke: '#4d5678',
    },
    thirdLimbKind: 'dragonTail',
    rippleColor: '#98cbff',
    glowColor: 'rgba(142, 197, 255, 0.24)',
    bubbleBorder: 'rgba(152, 203, 255, 0.85)',
    bubbleBg: 'rgba(24, 30, 48, 0.86)',
    bubbleText: '#eef4ff',
    particles: ['❄️', '💎', '🩵'],
    floatAmp: 2.5,
  },
  gemini: {
    sprites: {
      idle: geminiIdle,
      blink: geminiBlink,
      shy: geminiShy,
      happy: geminiHappy,
      angry: geminiAngry,
      eyeOverlay: geminiEyeOv,
      edgeLeft: geminiEdgeLeft,
      edgeRight: geminiEdgeRight,
      v_signature: geminiVSig,
      v_drink: geminiVDrink,
      v_hum: geminiVHum,
      v_stretch: geminiVStretch,
      v_yawn: geminiVYawn,
      v_sleep: geminiVSleep,
      v_thinking: geminiVThink,
      v_asking: geminiVAsk,
      v_proud: geminiVProud,
      v_oops: geminiVOops,
    },
    natW: 555,
    natH: 640,
    drawW65: 268,
    drawW108: 274,
    baseYOffset: 6,
    shL: [0.352, 0.602],
    shR: [0.572, 0.602],
    tailRoot: [0.58, 0.76],
    cheeks: [
      [0.332, 0.506],
      [0.566, 0.492],
    ],
    eyeOverlayBox: [0.2523, 0.3750, 0.3928, 0.1281],
    eyes: [
      {
        side: -1,
        ix: 0.3495,
        iy: 0.4523,
        irx: 0.0396,
        iry: 0.0367,
        maxMoveX: 0.017,
        maxMoveY: 0.011,
        poly: [
          [0.285, 0.444],
          [0.308, 0.423],
          [0.342, 0.416],
          [0.377, 0.420],
          [0.393, 0.438],
          [0.393, 0.467],
          [0.375, 0.488],
          [0.344, 0.492],
          [0.310, 0.486],
          [0.288, 0.466],
        ],
        palette: {
          outerRing: '#5c1442',
          top: '#731954',
          mid: '#d9388c',
          bot: '#ffa8dc',
          pupil: '#470b30',
          scleraTop: '#ded0e4',
          scleraMid: '#f6eef8',
          scleraBot: '#fffbfe',
        },
      },
      {
        side: 1,
        ix: 0.5550,
        iy: 0.4344,
        irx: 0.0414,
        iry: 0.0375,
        maxMoveX: 0.017,
        maxMoveY: 0.011,
        poly: [
          [0.506, 0.423],
          [0.526, 0.403],
          [0.559, 0.397],
          [0.591, 0.402],
          [0.609, 0.419],
          [0.605, 0.450],
          [0.586, 0.470],
          [0.555, 0.475],
          [0.523, 0.469],
          [0.506, 0.448],
        ],
        palette: {
          outerRing: '#63380e',
          top: '#7d4b18',
          mid: '#d99329',
          bot: '#ffea8a',
          pupil: '#4a2606',
          scleraTop: '#ded0e4',
          scleraMid: '#f6eef8',
          scleraBot: '#fffbfe',
        },
      },
    ],
    sleeve: {
      grad0: '#271f54',
      grad1: '#3a2f76',
      grad2: '#4d3e96',
      outline: '#271c48',
      trim: '#c4a3ff',
      button: '#ffd66b',
      laceFill: '#f7f4ff',
      laceStroke: '#342763',
      handFill: '#fde7df',
      handStroke: '#3c2b3d',
    },
    thirdLimbKind: 'catTail',
    rippleColor: '#b792ff',
    glowColor: 'rgba(168, 125, 255, 0.26)',
    bubbleBorder: 'rgba(183, 146, 255, 0.88)',
    bubbleBg: 'rgba(30, 20, 56, 0.88)',
    bubbleText: '#f5eeff',
    particles: ['✦', '🌟', '💜'],
    floatAmp: 3.1,
  },
};

export interface CrossPetLayout {
  logicalW: number;
  logicalH: number;
  kbCenterX: number;
  kbCenterY: number;
  kbWidth: number;
  kbHeight: number;
  kbTiltRad: number;
  mouseBtnX: number;
  mouseBtnY: number;
  cursor: { x: number; y: number } | null;
  mouseNX: number;
  mouseLeft: boolean;
  mouseRight: boolean;
  mouseActiveAt: number;
  mouseClickAt: number;
  petEnergy: number;
  privacyMode: boolean;
  privacyTypingAt: number;
  is108: boolean;
  charPivotX?: number;
  isCross: boolean;
  curiousActive: boolean;
  asleep: boolean;
  idleActKind: string | null;
  agentStatus: AgentStatusKind;
  peekAmount: number;
  peekHover: number;
  hasExternalBubble?: boolean;
}

interface HandState {
  x: number;
  y: number;
  tx: number;
  ty: number;
  lastAt: number;
  squash: number;
  heldVks: Set<number>;
}

interface KeyRipple {
  x: number;
  y: number;
  r: number;
  life: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  glyph: string;
  size: number;
}

interface SpeechBubble {
  text: string;
  bornAt: number;
  until: number;
}

export class CrossPetRenderer {
  private characterId: CrossPetId = 'claude';
  private loadedForId: CrossPetId | null = null;
  private sprites: Partial<Record<CrossPetSpriteKey, HTMLImageElement>> = {};

  private lastKeyAt = -10000;
  private lastKeyGazeAt = -10000;
  private lastKeyPtX = 214;
  private lastKeyPtY = 353;
  private lastMouseClickAt = -10000;
  private lastInteractionAt = performance.now();
  private keyTimes: number[] = [];
  private typingHeat = 0;
  private blushLevel = 0;
  private moodTier: 0 | 1 | 2 = 0;
  private moodChangedAt = -10000;
  private nextBlinkAt = performance.now() + 3600 + Math.random() * 2600;
  private blinkUntil = 0;
  private nextSleepZAt = 0;

  // Hybrid Full-Scene Vignette state
  private vignetteKey: CrossPetVignetteKey | null = null;
  private vignetteBlend = 0;
  private idleVignetteKind: CrossPetVignetteKey | null = null;
  private idleVignetteUntil = 0;
  private nextIdleVignetteAt = performance.now() + 9500;
  private lastIdleVignetteIdx = -1;
  private prevAgentStatus: AgentStatusKind = 'idle';

  // In-character speech micro-bubble (from crosspetLines.ts)
  private bubble: SpeechBubble | null = null;
  private hasGreeted = false;
  private lastPetBubbleAt = -10000;
  private lastFastTypeBubbleAt = -20000;
  private wasPetting = false;

  // Live2D-style eye gaze offset (-1..1)
  private eyeGazeX = 0;
  private eyeGazeY = 0;

  // Spring physics matching DaFeiYuRenderer
  private bodyShiftX = 0;
  private bodyShiftVel = 0;
  private bodyShiftTarget = 0;
  private bodyTilt = 0;
  private bodyTiltVel = 0;
  private bodyTiltTarget = 0;
  private bodyDiveY = 0;
  private bodyBob = 0;

  private leftHand: HandState = {
    x: 155,
    y: 312,
    tx: 155,
    ty: 312,
    lastAt: -10000,
    squash: 0,
    heldVks: new Set(),
  };
  private rightHand: HandState = {
    x: 235,
    y: 312,
    tx: 235,
    ty: 312,
    lastAt: -10000,
    squash: 0,
    heldVks: new Set(),
  };

  // 3rd limb: GPT white dragon tail / Gemini starry cat tail / Claude enchanted golden quill
  private tail = {
    relX: 84,
    relY: -36,
    activeWag: 0,
    wagPhaseX: 0,
    wagPhaseY: 0,
    slapAt: -10000,
    releaseAt: -10000,
    slapTargetX: 340,
    slapTargetY: 355,
    heldVks: new Set<number>(),
    squash: 0,
    phase: 0,
  };

  private ripples: KeyRipple[] = [];
  private particles: SparkParticle[] = [];

  public setCharacter(id: CrossPetId): void {
    const changed = this.characterId !== id;
    if (changed) {
      this.releaseSprites();
      this.characterId = id;
      this.ripples.length = 0;
      this.particles.length = 0;
      this.leftHand.heldVks.clear();
      this.rightHand.heldVks.clear();
      this.tail.heldVks.clear();
      this.tail.phase = 0;
      this.vignetteKey = null;
      this.vignetteBlend = 0;
      this.idleVignetteKind = null;
      this.idleVignetteUntil = 0;
    }
    if (changed || !this.hasGreeted) {
      this.hasGreeted = true;
      const now = performance.now();
      this.lastInteractionAt = now;
      this.nextIdleVignetteAt = now + 8500 + Math.random() * 4500;
      this.showSpeech('greet', now, 3400);
    }
  }

  public getCharacter(): CrossPetId {
    return this.characterId;
  }

  private showSpeech(category: CrossPetLineCategory, now: number, durationMs = 3200): void {
    const text = pickCrossPetLine(this.characterId, category);
    this.bubble = { text, bornAt: now, until: now + durationMs };
  }

  private getSprite(key: CrossPetSpriteKey): HTMLImageElement | null {
    if (this.loadedForId !== this.characterId) {
      this.releaseSprites();
      this.loadedForId = this.characterId;
    }
    const existing = this.sprites[key];
    if (existing) return existing;
    const url = CROSSPET_PROFILES[this.characterId].sprites[key];
    if (!url) return null;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    this.sprites[key] = img;
    return img;
  }

  public releaseSprites(): void {
    for (const img of Object.values(this.sprites)) {
      if (img) img.src = '';
    }
    this.sprites = {};
    this.loadedForId = null;
  }

  public onPrivacyModeChanged(active: boolean): void {
    if (active) {
      this.leftHand.heldVks.clear();
      this.rightHand.heldVks.clear();
      this.tail.heldVks.clear();
      this.ripples.length = 0;
      this.idleVignetteKind = null;
      this.vignetteBlend = 0;
      this.bubble = null;
    }
  }

  public onPrivacyTyping(): void {
    this.bodyBob = Math.min(0.65, this.bodyBob + 0.42);
  }

  public resetLeftHandForMouse(): void {
    this.leftHand.lastAt = -10000;
  }

  public onMouseAction(now: number = performance.now()): void {
    this.lastMouseClickAt = now;
    this.lastInteractionAt = now;
    this.idleVignetteKind = null;
  }

  public onTap(now: number): void {
    this.bodyBob = Math.min(1.0, this.bodyBob + 0.7);
    this.lastInteractionAt = now;
    this.idleVignetteKind = null;
    const heart = CROSSPET_PROFILES[this.characterId].particles[2];
    this.spawnParticle(
      196 + this.bodyShiftX + (Math.random() - 0.5) * 44,
      126,
      (Math.random() - 0.5) * 0.5,
      -0.85,
      heart,
      15,
    );
    this.lastMouseClickAt = now;
    this.showSpeech('tap', now, 2800);
  }

  public getHandBusyState(now: number): { leftHeld: number; rightHeld: number; rightBusy: boolean } {
    const leftHeld = this.leftHand.heldVks.size;
    const rightHeld = this.rightHand.heldVks.size;
    const rightBusy = rightHeld > 0 || now - this.rightHand.lastAt < 135;
    return { leftHeld, rightHeld, rightBusy };
  }

  public triggerTailPreview(pt: { x: number; y: number }, layout: CrossPetLayout): void {
    if (layout.privacyMode) return;
    const now = performance.now();
    this.lastInteractionAt = now;
    this.idleVignetteKind = null;
    this.lastKeyGazeAt = now;
    this.lastKeyPtX = pt.x;
    this.lastKeyPtY = pt.y;
    this.tail.slapAt = now;
    this.tail.releaseAt = now + 220;
    this.tail.slapTargetX = pt.x;
    this.tail.slapTargetY = pt.y;
    this.tail.squash = 1;
    this.bodyBob = Math.min(1.0, this.bodyBob + 0.55);
    const normX = Math.max(-1, Math.min(1, (pt.x - layout.kbCenterX) / (layout.kbWidth * 0.46)));
    this.bodyTiltTarget = normX * 0.065;
    this.bodyShiftTarget = normX * 8;
    this.ripples.push({ x: pt.x, y: pt.y, r: 6, life: 1 });
    this.ripples.push({ x: pt.x, y: pt.y, r: 2, life: 0.85 });
    this.spawnThemedParticles(pt.x, pt.y - 8, 3, true);
  }

  public onKeyDown(
    vk: number,
    pt: { x: number; y: number },
    layout: CrossPetLayout,
    repeat: boolean,
    useTail: boolean,
  ): void {
    if (layout.privacyMode || repeat) return;
    const now = performance.now();
    this.lastKeyAt = now;
    this.lastInteractionAt = now;
    this.idleVignetteKind = null;
    this.lastKeyGazeAt = now;
    this.lastKeyPtX = pt.x;
    this.lastKeyPtY = pt.y;
    this.keyTimes.push(now);
    this.bodyBob = Math.min(1.1, this.bodyBob + 0.72);

    const charX = layout.charPivotX ?? (layout.is108 ? 268 : 192);
    const normX = Math.max(-1, Math.min(1, (pt.x - layout.kbCenterX) / (layout.kbWidth * 0.46)));
    const mouseBusy = layout.mouseLeft || layout.mouseRight || now - layout.mouseActiveAt < 900;
    const isLeftSide = pt.x < layout.kbCenterX - 2;

    if (useTail) {
      this.tail.slapAt = now;
      this.tail.releaseAt = -10000;
      this.tail.heldVks.add(vk);
      this.tail.slapTargetX = pt.x;
      this.tail.slapTargetY = pt.y;
      this.tail.squash = 1;
      if (!mouseBusy) {
        this.bodyTiltTarget = normX >= 0 ? -0.075 : 0.055;
        this.bodyShiftTarget = normX >= 0 ? -7 : 8;
      }
      this.ripples.push({ x: pt.x, y: pt.y, r: 6, life: 1 });
      this.ripples.push({ x: pt.x, y: pt.y, r: 2, life: 0.85 });
      this.spawnThemedParticles(pt.x, pt.y - 8, 2, true);
    } else if (mouseBusy) {
      const shiftBase = layout.is108 ? -88 : -38;
      const curCharX = charX + shiftBase;
      const comfortX = Math.max(curCharX - 10, Math.min(curCharX + 94, pt.x));
      const comfortY = Math.min(layout.kbCenterY + 6, pt.y);
      this.rightHand.tx = comfortX;
      this.rightHand.ty = comfortY;
      this.rightHand.lastAt = now;
      this.rightHand.squash = 1;
      this.rightHand.heldVks.add(vk);
    } else {
      this.bodyTiltTarget = normX * 0.095;
      this.bodyShiftTarget = normX * (layout.is108 ? 22 : 13);
      const comfortX =
        charX +
        this.bodyShiftTarget +
        Math.max(-78, Math.min(78, (pt.x - charX) * 0.80));
      const comfortY = Math.min(layout.kbCenterY + 10, pt.y);
      if (isLeftSide) {
        this.leftHand.tx = comfortX;
        this.leftHand.ty = comfortY;
        this.leftHand.lastAt = now;
        this.leftHand.squash = 1;
        this.leftHand.heldVks.add(vk);
      } else {
        this.rightHand.tx = comfortX;
        this.rightHand.ty = comfortY;
        this.rightHand.lastAt = now;
        this.rightHand.squash = 1;
        this.rightHand.heldVks.add(vk);
      }
    }
  }

  public onKeyUp(vk: number): void {
    const now = performance.now();
    this.leftHand.heldVks.delete(vk);
    this.rightHand.heldVks.delete(vk);
    if (this.tail.heldVks.has(vk)) {
      this.tail.heldVks.delete(vk);
      if (this.tail.heldVks.size === 0) {
        this.tail.releaseAt = now;
      }
    }
  }

  private spawnParticle(
    x: number,
    y: number,
    vx: number,
    vy: number,
    glyph: string,
    size = 14,
  ): void {
    if (this.particles.length >= 18) this.particles.shift();
    this.particles.push({ x, y, vx, vy, life: 1, glyph, size });
  }

  private spawnThemedParticles(x: number, y: number, count: number, sparkleOnly: boolean): void {
    const glyphs = CROSSPET_PROFILES[this.characterId].particles;
    for (let i = 0; i < count; i++) {
      const glyph = sparkleOnly
        ? glyphs[i % 2]
        : Math.random() > 0.42
          ? glyphs[2]
          : glyphs[0];
      this.spawnParticle(
        x + (Math.random() - 0.5) * (sparkleOnly ? 26 : 48),
        y + (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * (sparkleOnly ? 1.8 : 0.7),
        -1.0 - Math.random() * 1.1,
        glyph,
        13 + Math.random() * 2,
      );
    }
  }

  public hasActiveVisualFx(now: number): boolean {
    return (
      this.ripples.length > 0 ||
      this.particles.length > 0 ||
      this.leftHand.heldVks.size > 0 ||
      this.rightHand.heldVks.size > 0 ||
      this.tail.heldVks.size > 0 ||
      this.tail.phase > 0.02 ||
      (this.vignetteBlend > 0.02 && this.vignetteBlend < 0.98) ||
      (this.vignetteKey === 'signature' && this.characterId === 'gemini') ||
      (this.bubble !== null && now < this.bubble.until + 260) ||
      now - this.lastKeyAt < 1100 ||
      now - this.lastMouseClickAt < 1000 ||
      Math.abs(this.bodyShiftVel) > 1.2 ||
      Math.abs(this.bodyTiltVel) > 0.02 ||
      this.bodyBob > 0.02
    );
  }

  private computeGeom(now: number, layout: CrossPetLayout) {
    const p = CROSSPET_PROFILES[this.characterId];
    const charX = layout.charPivotX ?? (layout.is108 ? 268 : 192);
    const baseCharY = (layout.is108 ? 368 : 366) + p.baseYOffset;
    const floatBoost =
      this.characterId === 'gemini' && this.vignetteKey === 'signature'
        ? (-7.0 + Math.sin(now * 0.0044) * 5.2) * this.vignetteBlend
        : 0;
    const breath =
      Math.sin(now * 0.0034) * p.floatAmp + this.bodyBob * 3.8 + this.bodyDiveY + floatBoost;
    const charCenterX = charX + this.bodyShiftX;
    const charBaseY = baseCharY + breath;
    const drawW = layout.is108 ? p.drawW108 : p.drawW65;
    const drawH = drawW * (p.natH / p.natW);
    const pivotOff = 48;
    const pivotY = charBaseY - pivotOff;

    const spritePointToWorld = (normX: number, normY: number) => {
      const lx = (normX - 0.5) * drawW;
      const ly = normY * drawH - drawH + pivotOff;
      const c = Math.cos(this.bodyTilt);
      const s = Math.sin(this.bodyTilt);
      return {
        x: charCenterX + lx * c - ly * s,
        y: pivotY + lx * s + ly * c,
      };
    };

    return {
      charCenterX,
      charBaseY,
      drawW,
      drawH,
      pivotOff,
      pivotY,
      spritePointToWorld,
    };
  }

  private pickDesiredVignette(now: number, layout: CrossPetLayout, isTyping: boolean, mouseMode: boolean): CrossPetVignetteKey | null {
    const peekP = Math.max(0, Math.min(1, layout.peekAmount ?? 0));
    // Live interactive mode ALWAYS wins immediately on user input, petting, privacy, or peeking!
    if (
      layout.privacyMode ||
      peekP > 0.08 ||
      layout.isCross ||
      layout.petEnergy > 0.16 ||
      isTyping ||
      mouseMode ||
      this.tail.phase > 0.08 ||
      now - this.lastKeyAt < 1600 ||
      now - layout.mouseActiveAt < 1400 ||
      now - this.lastMouseClickAt < 1400
    ) {
      return null;
    }

    // AI Companion status poses (full hand-drawn CrossPet scenes!)
    if (layout.agentStatus === 'thinking') return 'thinking';
    if (layout.agentStatus === 'waiting') return 'asking';
    if (layout.agentStatus === 'done') return 'proud';
    if (layout.agentStatus === 'error') return 'oops';

    // Sleeping vignette
    if (layout.asleep) return 'sleep';

    // Mirror KuroCat's idle yawn/stretch triggers immediately
    if (layout.idleActKind === 'yawn') return 'yawn';
    if (layout.idleActKind === 'stretch') return 'stretch';

    // Autonomous living idle vignette cycle (hugging Clawd, floating in space, painting, sipping tea, humming...)
    if (this.idleVignetteKind && now < this.idleVignetteUntil) {
      return this.idleVignetteKind;
    }
    this.idleVignetteKind = null;

    const calmDuration = now - Math.max(this.lastInteractionAt, this.lastKeyAt, layout.mouseActiveAt);
    if (calmDuration >= 6500 && now >= this.nextIdleVignetteAt) {
      let idx = Math.floor(Math.random() * IDLE_VIGNETTE_POOL.length);
      if (idx === this.lastIdleVignetteIdx) {
        idx = (idx + 1) % IDLE_VIGNETTE_POOL.length;
      }
      this.lastIdleVignetteIdx = idx;
      const chosen = IDLE_VIGNETTE_POOL[idx];
      this.idleVignetteKind = chosen;
      const dur = chosen === 'signature' ? 7200 : 5600 + Math.random() * 1800;
      this.idleVignetteUntil = now + dur;
      this.nextIdleVignetteAt = this.idleVignetteUntil + 9000 + Math.random() * 7500;
      if (!layout.hasExternalBubble) {
        this.showSpeech(chosen, now, 3400);
      }
      return chosen;
    }

    return null;
  }

  public update(dt: number, now: number, layout: CrossPetLayout): void {
    const safeDt = Math.min(0.05, Math.max(0.001, dt));
    this.bodyBob *= Math.exp(-12 * safeDt);

    const isPetting = !layout.privacyMode && layout.petEnergy > 0.25;
    const isHappy = isPetting || (!layout.privacyMode && layout.agentStatus === 'done');
    const isTyping =
      !layout.privacyMode &&
      (now - this.lastKeyAt < 550 ||
        this.tail.heldVks.size > 0 ||
        this.leftHand.heldVks.size > 0 ||
        this.rightHand.heldVks.size > 0);
    const mouseMode =
      !layout.privacyMode &&
      !isPetting &&
      (layout.mouseLeft || layout.mouseRight || now - layout.mouseActiveAt < 900);

    // Track petting onset for cute personality line
    if (isPetting && !this.wasPetting) {
      this.lastInteractionAt = now;
      if (now - this.lastPetBubbleAt > 6500 && !layout.hasExternalBubble) {
        this.lastPetBubbleAt = now;
        this.showSpeech('pat', now, 2800);
      }
    }
    this.wasPetting = isPetting;

    // Track AI companion status transitions for celebratory particles
    if (layout.agentStatus !== this.prevAgentStatus) {
      const charX = layout.charPivotX ?? (layout.is108 ? 268 : 192);
      if (layout.agentStatus === 'done') {
        this.spawnThemedParticles(charX + this.bodyShiftX, 118, 5, false);
      }
      this.prevAgentStatus = layout.agentStatus;
    }

    // 1) Calm 2.8s typing-speed window + hysteresis-locked progressive blush & mood tiers
    while (this.keyTimes.length && now - this.keyTimes[0] > 2800) {
      this.keyTimes.shift();
    }
    const typingCPS = this.keyTimes.length / 2.8;
    const heatTarget = layout.privacyMode
      ? 0
      : Math.min(1, Math.max(0, (typingCPS - 2.4) / 5.4));
    if (heatTarget > this.typingHeat) {
      this.typingHeat += (heatTarget - this.typingHeat) * (1 - Math.exp(-2.2 * safeDt));
    } else {
      this.typingHeat += (heatTarget - this.typingHeat) * (1 - Math.exp(-0.65 * safeDt));
    }

    const dwell = now - this.moodChangedAt;
    if (this.moodTier === 0) {
      if (this.typingHeat >= 0.40 && dwell >= 1400) {
        this.moodTier = 1;
        this.moodChangedAt = now;
      }
    } else if (this.moodTier === 1) {
      if (this.typingHeat >= 0.78 && dwell >= 1800) {
        this.moodTier = 2;
        this.moodChangedAt = now;
        if (now - this.lastFastTypeBubbleAt > 24000 && !layout.hasExternalBubble) {
          this.lastFastTypeBubbleAt = now;
          this.showSpeech('fastTyping', now, 2800);
        }
      } else if (this.typingHeat < 0.22 && dwell >= 2200) {
        this.moodTier = 0;
        this.moodChangedAt = now;
      }
    } else if (this.moodTier === 2) {
      if (this.typingHeat < 0.55 && dwell >= 2200) {
        this.moodTier = 1;
        this.moodChangedAt = now;
      }
    }

    const targetBlush = Math.max(
      this.typingHeat * 0.90,
      isHappy ? 0.52 : 0,
      layout.privacyMode ? 0.52 : 0,
      this.moodTier === 1 ? 0.45 : this.moodTier === 2 ? 0.75 : 0,
    );
    this.blushLevel += (targetBlush - this.blushLevel) * (1 - Math.exp(-3.2 * safeDt));

    // Hybrid Full-Scene Vignette blend update
    const desiredVignette = this.pickDesiredVignette(now, layout, isTyping, mouseMode);
    if (desiredVignette) {
      const spriteReady = this.getSprite(`v_${desiredVignette}`);
      if (spriteReady && spriteReady.complete && spriteReady.naturalWidth > 0) {
        this.vignetteKey = desiredVignette;
        this.vignetteBlend += (1 - this.vignetteBlend) * (1 - Math.exp(-7.5 * safeDt));
        if (this.vignetteBlend > 0.995) this.vignetteBlend = 1;
      }
    } else {
      this.vignetteBlend += (0 - this.vignetteBlend) * (1 - Math.exp(-15.0 * safeDt));
      if (this.vignetteBlend < 0.01) {
        this.vignetteBlend = 0;
        this.vignetteKey = null;
      }
    }

    // Expire speech bubble
    if (this.bubble && now > this.bubble.until + 320) {
      this.bubble = null;
    }

    // Natural calm blinking every 4.2 - 6.8s
    if (now >= this.nextBlinkAt) {
      this.blinkUntil = now + 135;
      this.nextBlinkAt = now + 4200 + Math.random() * 2600;
    }

    const charX = layout.charPivotX ?? (layout.is108 ? 268 : 192);
    if (isHappy && Math.random() < 0.06) {
      this.spawnThemedParticles(charX + this.bodyShiftX, 118, 1, false);
    } else if (!layout.privacyMode && this.moodTier === 2 && Math.random() < 0.025) {
      this.spawnThemedParticles(charX + this.bodyShiftX, 122, 1, false);
    } else if (
      this.vignetteBlend > 0.5 &&
      (this.vignetteKey === 'signature' || this.vignetteKey === 'hum' || this.vignetteKey === 'proud') &&
      Math.random() < 0.022
    ) {
      const glyph = this.vignetteKey === 'hum' ? '♪' : CROSSPET_PROFILES[this.characterId].particles[0];
      this.spawnParticle(
        charX + this.bodyShiftX + (Math.random() - 0.5) * 90,
        125 + (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 0.45,
        -0.65 - Math.random() * 0.4,
        glyph,
        14,
      );
    }

    if (!layout.privacyMode && layout.asleep && now >= this.nextSleepZAt) {
      this.nextSleepZAt = now + 1350;
      this.spawnParticle(charX + this.bodyShiftX + 52, 108, 0.28, -0.58, 'Z', 14);
    }

    const peekAmt = Math.max(0, Math.min(1, layout.peekAmount ?? 0));
    const isPeeking = peekAmt > 0.08;

    // 2) Body spring physics
    if (isPeeking) {
      this.bodyShiftTarget = 0;
      this.bodyTiltTarget = Math.sin(now * 0.0026) * 0.025;
      this.bodyDiveY *= Math.exp(-10 * safeDt);
    } else if (layout.privacyMode) {
      this.bodyShiftTarget = 0;
      const shySway =
        Math.sin(now * 0.0042) * 0.032 +
        (now - layout.privacyTypingAt < 240 ? Math.sin(now * 0.04) * 0.024 : 0);
      this.bodyTiltTarget = shySway;
      this.bodyDiveY *= Math.exp(-9 * safeDt);
    } else if (mouseMode) {
      const baseShift = layout.is108 ? -125 : -38;
      this.bodyShiftTarget = baseShift + (layout.mouseNX - 0.5) * 12;
      this.bodyTiltTarget = -0.10;
      this.bodyDiveY += (8 - this.bodyDiveY) * (1 - Math.exp(-10 * safeDt));
    } else if (!isTyping) {
      this.bodyShiftTarget = 0;
      this.bodyTiltTarget =
        this.vignetteBlend > 0.3 && this.vignetteKey === 'hum'
          ? Math.sin(now * 0.0055) * 0.035
          : 0;
      this.bodyDiveY *= Math.exp(-9 * safeDt);
    } else {
      this.bodyDiveY *= Math.exp(-9 * safeDt);
    }

    const shiftAcc = (this.bodyShiftTarget - this.bodyShiftX) * 160 - this.bodyShiftVel * 18;
    this.bodyShiftVel += shiftAcc * safeDt;
    this.bodyShiftX += this.bodyShiftVel * safeDt;

    const tiltAcc = (this.bodyTiltTarget - this.bodyTilt) * 180 - this.bodyTiltVel * 17;
    this.bodyTiltVel += tiltAcc * safeDt;
    this.bodyTilt += this.bodyTiltVel * safeDt;

    // 2a) Live2D-style eye gaze tracking toward cursor, mouse clicks, and typed keys!
    const lastClickTs = Math.max(this.lastMouseClickAt, layout.mouseClickAt || -10000);
    const activeMouseClick =
      !layout.privacyMode &&
      !isHappy &&
      !isPeeking &&
      (layout.mouseLeft || layout.mouseRight || now - lastClickTs < 950);
    const activeKeyGaze =
      !layout.privacyMode &&
      !isHappy &&
      !isPeeking &&
      (now - this.lastKeyGazeAt < 950 ||
        this.leftHand.heldVks.size > 0 ||
        this.rightHand.heldVks.size > 0 ||
        this.tail.heldVks.size > 0);

    let gazeTarget = !layout.privacyMode && !isHappy && this.vignetteBlend < 0.25 ? layout.cursor : null;
    if (activeKeyGaze && (!activeMouseClick || this.lastKeyGazeAt > lastClickTs)) {
      gazeTarget = { x: this.lastKeyPtX, y: this.lastKeyPtY };
    } else if (!gazeTarget && !isPeeking && (activeMouseClick || mouseMode)) {
      gazeTarget = { x: layout.mouseBtnX, y: layout.mouseBtnY };
    }

    let gazeTx = 0;
    let gazeTy = 0;
    if (gazeTarget) {
      const p = CROSSPET_PROFILES[this.characterId];
      const g = this.computeGeom(now, layout);
      const midEyeX = (p.eyes[0].ix + p.eyes[1].ix) * 0.5;
      const midEyeY = (p.eyes[0].iy + p.eyes[1].iy) * 0.5;
      const eyeWorld = g.spritePointToWorld(midEyeX, midEyeY);
      const wdx = gazeTarget.x - eyeWorld.x;
      const wdy = gazeTarget.y - eyeWorld.y;
      const c = Math.cos(-this.bodyTilt);
      const s = Math.sin(-this.bodyTilt);
      const localDx = wdx * c - wdy * s;
      const localDy = wdx * s + wdy * c;
      gazeTx = Math.max(-1, Math.min(1, localDx / 105));
      gazeTy = Math.max(-1, Math.min(1, localDy / 125));
    }

    const gazeRate = gazeTarget ? 22 : 8.5;
    const gazeLerp = 1 - Math.exp(-gazeRate * safeDt);
    this.eyeGazeX += (gazeTx - this.eyeGazeX) * gazeLerp;
    this.eyeGazeY += (gazeTy - this.eyeGazeY) * gazeLerp;

    // 2b) 3rd-limb (dragon tail / starry cat tail / floating golden quill) physics
    const p = CROSSPET_PROFILES[this.characterId];
    const gTail = this.computeGeom(now, layout);
    const tailRoot = gTail.spritePointToWorld(p.tailRoot[0], p.tailRoot[1]);
    const wagSpeed = isHappy
      ? 0.015
      : this.typingHeat > 0.45
        ? 0.014
        : isTyping
          ? 0.0082
          : 0.0042;
    const wagRate = wagSpeed * 1000;
    this.tail.wagPhaseX = (this.tail.wagPhaseX + safeDt * wagRate) % (Math.PI * 2);
    this.tail.wagPhaseY = (this.tail.wagPhaseY + safeDt * wagRate * 1.15) % (Math.PI * 2);
    const idleWag = Math.sin(this.tail.wagPhaseX) * (isHappy ? 0.34 : 0.16 + this.typingHeat * 0.16);
    const maxIdleOffX = Math.max(52, Math.min(84, layout.logicalW - 24 - tailRoot.x));
    const idleOffX = maxIdleOffX + Math.sin(this.tail.wagPhaseX) * 9;
    const idleOffY = (p.thirdLimbKind === 'quill' ? -44 : -34) + Math.cos(this.tail.wagPhaseY) * 7;

    const tailAge = Math.max(0, now - this.tail.slapAt);
    const holdingSlap =
      !layout.privacyMode &&
      (this.tail.heldVks.size > 0 || (this.tail.slapAt > 0 && tailAge < 260));
    let targetPhase = 0;
    if (holdingSlap) {
      targetPhase = Math.min(1, tailAge / 65);
    } else if (!layout.privacyMode && this.tail.slapAt > 0) {
      const holdEnd = Math.max(this.tail.slapAt + 260, this.tail.releaseAt);
      const retElapsed = Math.max(0, now - holdEnd);
      targetPhase = Math.max(0, 1 - retElapsed / 220);
    }
    this.tail.phase += (targetPhase - this.tail.phase) * (1 - Math.exp(-34 * safeDt));
    if (this.tail.phase < 0.002 && targetPhase === 0) this.tail.phase = 0;

    const slapOffX = this.tail.slapTargetX - tailRoot.x;
    const slapOffY = this.tail.slapTargetY - tailRoot.y;
    const targetRelX = idleOffX + (slapOffX - idleOffX) * this.tail.phase;
    const targetRelY = idleOffY + (slapOffY - idleOffY) * this.tail.phase;
    const tLerp = 1 - Math.exp(-36 * safeDt);
    this.tail.relX += (targetRelX - this.tail.relX) * tLerp;
    this.tail.relY += (targetRelY - this.tail.relY) * tLerp;
    this.tail.squash *= Math.exp(-11 * safeDt);
    this.tail.activeWag = idleWag * (1 - this.tail.phase) + -0.08 * this.tail.phase;

    // 3) Ripples & particles
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      rp.r += 58 * safeDt;
      rp.life -= 2.2 * safeDt;
      if (rp.life <= 0) this.ripples.splice(i, 1);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.life -= 0.022 * (safeDt * 60);
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
  }

  private pickExpressionKey(now: number, layout: CrossPetLayout): CrossPetArmlessKey {
    if (layout.privacyMode) return 'blink';
    if (layout.isCross || layout.agentStatus === 'error') return 'angry';
    if (layout.petEnergy > 0.25 || layout.agentStatus === 'done' || this.moodTier === 2) return 'happy';
    if (layout.asleep) return 'blink';
    if (this.moodTier === 1) return 'shy';
    if (now < this.blinkUntil) return 'blink';
    return 'idle';
  }

  private traceClosedSpline(
    ctx: CanvasRenderingContext2D,
    pts: ReadonlyArray<readonly [number, number]>,
    drawW: number,
    drawH: number,
    pivotOff: number,
  ): void {
    const n = pts.length;
    if (n < 3) return;
    const tx = (p: readonly [number, number]) => (p[0] - 0.5) * drawW;
    const ty = (p: readonly [number, number]) => p[1] * drawH - drawH + pivotOff;

    ctx.beginPath();
    ctx.moveTo(tx(pts[0]), ty(pts[0]));
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % n];
      const p3 = pts[(i + 2) % n];
      const cp1x = tx(p1) + (tx(p2) - tx(p0)) / 6;
      const cp1y = ty(p1) + (ty(p2) - ty(p0)) / 6;
      const cp2x = tx(p2) - (tx(p3) - tx(p1)) / 6;
      const cp2y = ty(p2) - (ty(p3) - ty(p1)) / 6;
      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, tx(p2), ty(p2));
    }
    ctx.closePath();
  }

  /**
   * Draws Live2D-style moving irises strictly BEHIND each character's real hand-drawn
   * upper eyelashes and hair bangs (`armless_eye_overlay.webp`).
   */
  private renderLiveEyes(
    ctx: CanvasRenderingContext2D,
    drawW: number,
    drawH: number,
    pivotOff: number,
    p: CrossPetProfile,
  ): void {
    const gazeMag = Math.hypot(this.eyeGazeX, this.eyeGazeY);
    const alpha = Math.min(1, gazeMag / 0.22);
    if (alpha <= 0.02) return;

    const overlayImg = this.getSprite('eyeOverlay');
    if (!overlayImg || !overlayImg.complete || overlayImg.naturalWidth <= 0) return;

    ctx.save();
    ctx.globalAlpha *= alpha;

    for (const e of p.eyes) {
      const cx = (e.ix - 0.5) * drawW;
      const cy = e.iy * drawH - drawH + pivotOff;
      const irx = e.irx * drawW;
      const iry = e.iry * drawH;
      const gx = this.eyeGazeX * (e.maxMoveX * drawW);
      const gy = this.eyeGazeY * (e.maxMoveY * drawH);

      ctx.save();
      this.traceClosedSpline(ctx, e.poly, drawW, drawH, pivotOff);
      ctx.clip();

      // 1) Soft anime sclera with cool upper-lash cast shadow
      const scleraGrad = ctx.createLinearGradient(0, cy - iry * 1.3, 0, cy + iry * 1.25);
      scleraGrad.addColorStop(0.0, e.palette.scleraTop);
      scleraGrad.addColorStop(0.36, e.palette.scleraMid);
      scleraGrad.addColorStop(1.0, e.palette.scleraBot);
      ctx.fillStyle = scleraGrad;
      ctx.fillRect(cx - irx * 2.2, cy - iry * 1.8, irx * 4.4, iry * 3.6);

      // 2) Character-matched moving iris
      const icx = cx + gx;
      const icy = cy + gy;
      ctx.fillStyle = e.palette.outerRing;
      ctx.beginPath();
      ctx.ellipse(icx, icy, irx, iry, 0, 0, Math.PI * 2);
      ctx.fill();

      const irisGrad = ctx.createLinearGradient(icx, icy - iry, icx, icy + iry);
      irisGrad.addColorStop(0.0, e.palette.top);
      irisGrad.addColorStop(0.48, e.palette.mid);
      irisGrad.addColorStop(0.88, e.palette.bot);
      irisGrad.addColorStop(1.0, e.palette.mid);
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.ellipse(icx, icy, irx * 0.90, iry * 0.90, 0, 0, Math.PI * 2);
      ctx.fill();

      // Luminous lower crescent reflection
      ctx.fillStyle = e.palette.bot;
      ctx.globalAlpha *= 0.65;
      ctx.beginPath();
      ctx.ellipse(icx, icy + iry * 0.42, irx * 0.60, iry * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha /= 0.65;

      // Pupil with subtle depth parallax
      const pcx = icx + gx * 0.20;
      const pcy = icy + gy * 0.20;
      ctx.fillStyle = e.palette.pupil;
      ctx.beginPath();
      ctx.ellipse(pcx, pcy, irx * 0.38, iry * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Upper-lash cast shadow across top of iris
      ctx.fillStyle = 'rgba(28, 22, 46, 0.28)';
      ctx.beginPath();
      ctx.ellipse(icx, icy - iry * 0.72, irx * 0.96, iry * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glossy anime catchlights
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.beginPath();
      ctx.arc(icx - irx * 0.28, icy - iry * 0.34, Math.max(1.7, irx * 0.26), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 252, 248, 0.80)';
      ctx.beginPath();
      ctx.arc(icx + irx * 0.28, icy + iry * 0.26, Math.max(0.9, irx * 0.13), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // 3) Re-composite real untouched bangs & thick upper lashes strictly ON TOP of moving irises!
    const [ox, oy, ow, oh] = p.eyeOverlayBox;
    ctx.drawImage(
      overlayImg,
      (ox - 0.5) * drawW,
      oy * drawH - drawH + pivotOff,
      ow * drawW,
      oh * drawH,
    );

    ctx.restore();
  }

  /** Layer 1 (drawn BEFORE keyboard & mouse): 3rd limb + armless/vignette hybrid sprite + Live2D eyes + blush. */
  public renderBody(
    ctx: CanvasRenderingContext2D,
    now: number,
    layout: CrossPetLayout,
    peekAmount = 0,
  ): void {
    const p = CROSSPET_PROFILES[this.characterId];
    const g = this.computeGeom(now, layout);
    const peekP = Math.max(0, Math.min(1, peekAmount));
    const armFade = Math.max(0, 1 - this.vignetteBlend * 1.45);
    const kbTopY = layout.kbCenterY - layout.kbHeight * 0.44;

    // 1) Draw 3rd limb behind body & keyboard (fades smoothly away during full-scene vignettes!)
    if (peekP <= 0.35 && armFade > 0.02) {
      const tailRoot = g.spritePointToWorld(p.tailRoot[0], p.tailRoot[1]);
      const tipX = tailRoot.x + this.tail.relX;
      const tipY = tailRoot.y + this.tail.relY;
      ctx.save();
      ctx.globalAlpha *= armFade;
      if (peekP > 0.05) {
        ctx.globalAlpha *= Math.max(0, 1 - (peekP - 0.05) / 0.30);
      }
      this.drawThirdLimb(
        ctx,
        p.thirdLimbKind,
        tailRoot.x,
        tailRoot.y,
        tipX,
        tipY,
        this.tail.phase,
        this.tail.activeWag,
        layout.logicalW,
        kbTopY,
        'back',
      );
      ctx.restore();
    }

    // 2) Resolve active armless sprite & optional full-scene vignette sprite
    const exprKey = this.pickExpressionKey(now, layout);
    const desired = this.getSprite(exprKey);
    const fallback = this.getSprite('idle');
    const armlessImg =
      desired && desired.complete && desired.naturalWidth > 0
        ? desired
        : fallback && fallback.complete && fallback.naturalWidth > 0
          ? fallback
          : null;
    if (!armlessImg) return;

    const vImg =
      this.vignetteKey && this.vignetteBlend > 0.01
        ? this.getSprite(`v_${this.vignetteKey}`)
        : null;
    const hasVignette = Boolean(vImg && vImg.complete && vImg.naturalWidth > 0);
    const vAlpha = hasVignette ? this.vignetteBlend : 0;

    ctx.save();
    if (peekP < 0.05) {
      ctx.beginPath();
      ctx.rect(0, 0, layout.logicalW, layout.kbCenterY + 4);
      ctx.clip();
    }

    // Soft character aura when typing fast, floating, or AI companion active
    if (
      !layout.privacyMode &&
      (this.typingHeat > 0.35 ||
        layout.agentStatus !== 'idle' ||
        (this.vignetteKey === 'signature' && vAlpha > 0.25))
    ) {
      const auraR = g.drawW * 0.46;
      const grad = ctx.createRadialGradient(
        g.charCenterX,
        g.pivotY - 26,
        14,
        g.charCenterX,
        g.pivotY - 26,
        auraR,
      );
      grad.addColorStop(0, p.glowColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(g.charCenterX, g.pivotY - 26, auraR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(g.charCenterX, g.pivotY);
    ctx.rotate(this.bodyTilt);
    ctx.scale(1 + this.bodyBob * 0.022, 1 - this.bodyBob * 0.018);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // 2a) Armless live-interactive layer (fades cleanly out as vignette fades in)
    if (vAlpha < 0.99) {
      ctx.save();
      ctx.globalAlpha *= 1 - vAlpha;
      ctx.drawImage(armlessImg, -g.drawW * 0.5, -g.drawH + g.pivotOff, g.drawW, g.drawH);

      // 3) Live2D eye gaze tracking when eyes are open (idle, shy, angry!)
      if (exprKey === 'idle' || exprKey === 'shy' || exprKey === 'angry') {
        this.renderLiveEyes(ctx, g.drawW, g.drawH, g.pivotOff, p);
      }

      // 4) Progressive watercolor cheek blush (typing speed, petting, or password privacy!)
      if (this.blushLevel > 0.08) {
        for (const [cxN, cyN] of p.cheeks) {
          const chx = (cxN - 0.5) * g.drawW;
          const chy = cyN * g.drawH - g.drawH + g.pivotOff;
          const rX = 11.5 + this.blushLevel * 4.5;
          const rY = 6.2 + this.blushLevel * 2.2;
          const grad = ctx.createRadialGradient(chx, chy, 1, chx, chy, rX);
          grad.addColorStop(0, `rgba(255, 110, 148, ${(this.blushLevel * 0.42).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(255, 138, 170, ${(this.blushLevel * 0.20).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 140, 170, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(chx, chy, rX, rY, 0, 0, Math.PI * 2);
          ctx.fill();

          if (this.blushLevel > 0.54 && exprKey !== 'shy') {
            const lineA = Math.min(1, (this.blushLevel - 0.54) / 0.38) * 0.34;
            ctx.strokeStyle = `rgba(235, 88, 132, ${lineA.toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.lineCap = 'round';
            ctx.beginPath();
            for (const ox of [-3.4, 0, 3.4]) {
              ctx.moveTo(chx + ox - 0.9, chy + 1.8);
              ctx.lineTo(chx + ox + 1.0, chy - 1.5);
            }
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // 2b) Full-Scene Vignette layer (height-matched to armless_idle so head scale stays rock-solid!)
    if (hasVignette && vImg && vAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha *= vAlpha;
      const vDrawH = g.drawH;
      const vDrawW = vDrawH * (vImg.naturalWidth / Math.max(1, vImg.naturalHeight));
      ctx.drawImage(vImg, -vDrawW * 0.5, -vDrawH + g.pivotOff, vDrawW, vDrawH);
      ctx.restore();
    }

    ctx.restore();
  }

  /** Layer 2 (drawn AFTER keyboard & mouse): ripples, slapping 3rd limb, articulated arms, particles & speech pill! */
  public renderForeground(
    ctx: CanvasRenderingContext2D,
    dt: number,
    now: number,
    layout: CrossPetLayout,
  ): void {
    const safeDt = Math.min(0.05, Math.max(0.001, dt));
    const p = CROSSPET_PROFILES[this.characterId];
    const g = this.computeGeom(now, layout);
    const shL = g.spritePointToWorld(p.shL[0], p.shL[1]);
    const shR = g.spritePointToWorld(p.shR[0], p.shR[1]);
    const tailRoot = g.spritePointToWorld(p.tailRoot[0], p.tailRoot[1]);
    const armFade = Math.max(0, 1 - this.vignetteBlend * 1.45);
    const kbTopY = layout.kbCenterY - layout.kbHeight * 0.44;

    const isHappy = !layout.privacyMode && (layout.petEnergy > 0.25 || layout.agentStatus === 'done');
    const mouseMode =
      !layout.privacyMode &&
      !isHappy &&
      (layout.mouseLeft || layout.mouseRight || now - layout.mouseActiveAt < 900);

    // 1) Keystroke magic ripples on keyboard
    for (const rp of this.ripples) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, rp.life * 0.82);
      ctx.strokeStyle = p.rippleColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.54, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2) Foreground half of 3rd limb while slapping a key
    if (this.tail.phase > 0.12 && armFade > 0.02) {
      const tipX = tailRoot.x + this.tail.relX;
      const tipY = tailRoot.y + this.tail.relY;
      ctx.save();
      ctx.globalAlpha *= armFade;
      this.drawThirdLimb(
        ctx,
        p.thirdLimbKind,
        tailRoot.x,
        tailRoot.y,
        tipX,
        tipY,
        this.tail.phase,
        this.tail.activeWag,
        layout.logicalW,
        kbTopY,
        'front',
      );
      ctx.restore();
    }

    // 3) Articulated chibi sleeves & round hands (fade out cleanly during full-scene vignettes!)
    const leftTyping =
      !layout.privacyMode &&
      !mouseMode &&
      (now - this.leftHand.lastAt < 380 || this.leftHand.heldVks.size > 0);
    const rightTyping =
      !layout.privacyMode &&
      (now - this.rightHand.lastAt < 380 || this.rightHand.heldVks.size > 0);

    let lTargetX: number;
    let lTargetY: number;
    let rTargetX: number;
    let rTargetY: number;

    if (layout.privacyMode) {
      const eyeL = g.spritePointToWorld(p.eyes[0].ix, p.eyes[0].iy);
      const eyeR = g.spritePointToWorld(p.eyes[1].ix, p.eyes[1].iy);
      const shyBob = Math.sin(now * 0.008) * 1.4;
      lTargetX = eyeL.x;
      lTargetY = eyeL.y + shyBob;
      rTargetX = eyeR.x;
      rTargetY = eyeR.y - shyBob;
    } else if (isHappy) {
      const cheer = Math.sin(now * 0.016) * 5.2;
      lTargetX = shL.x - 16;
      lTargetY = shL.y + 4 + cheer;
      rTargetX = shR.x + 16;
      rTargetY = shR.y + 4 - cheer;
    } else {
      if (mouseMode) {
        const pressOff = layout.mouseLeft || layout.mouseRight ? 2.6 : 0;
        lTargetX = layout.mouseBtnX;
        lTargetY = layout.mouseBtnY + pressOff;
      } else if (leftTyping) {
        lTargetX = this.leftHand.tx;
        lTargetY = this.leftHand.ty;
      } else {
        lTargetX = shL.x - 16;
        lTargetY = shL.y + 38;
      }
      if (rightTyping) {
        rTargetX = this.rightHand.tx;
        rTargetY = this.rightHand.ty;
      } else {
        rTargetX = shR.x + 16;
        rTargetY = shR.y + 38;
      }
    }

    const hLerp = 1 - Math.exp(-26 * safeDt);
    this.leftHand.x += (lTargetX - this.leftHand.x) * hLerp;
    this.leftHand.y += (lTargetY - this.leftHand.y) * hLerp;
    this.rightHand.x += (rTargetX - this.rightHand.x) * hLerp;
    this.rightHand.y += (rTargetY - this.rightHand.y) * hLerp;
    this.leftHand.squash *= Math.exp(-14 * safeDt);
    this.rightHand.squash *= Math.exp(-14 * safeDt);

    if (armFade > 0.02) {
      const maxMouseReach = layout.is108 ? 102 : 94;
      ctx.save();
      ctx.globalAlpha *= armFade;
      this.drawCharacterArm(
        ctx,
        p.sleeve,
        shL.x,
        shL.y,
        this.leftHand.x,
        this.leftHand.y,
        'left',
        this.leftHand.squash,
        mouseMode ? maxMouseReach : 78,
      );
      this.drawCharacterArm(
        ctx,
        p.sleeve,
        shR.x,
        shR.y,
        this.rightHand.x,
        this.rightHand.y,
        'right',
        this.rightHand.squash,
        mouseMode ? 90 : 78,
      );
      ctx.restore();
    }

    // 4) Floating themed particles & sleep Zzz
    for (const pt of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life);
      if (pt.glyph === 'Z' || pt.glyph === '♪') {
        ctx.font = `800 ${Math.round(pt.size)}px "Segoe UI", system-ui, sans-serif`;
        ctx.fillStyle = p.rippleColor;
        ctx.strokeStyle = 'rgba(18, 22, 36, 0.82)';
        ctx.lineWidth = 2.4;
        ctx.strokeText(pt.glyph, pt.x, pt.y);
        ctx.fillText(pt.glyph, pt.x, pt.y);
      } else {
        ctx.font = `${Math.round(pt.size)}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.fillText(pt.glyph, pt.x, pt.y);
      }
      ctx.restore();
    }

    // 5) Subtle in-character personality micro-bubble above head (suppressed in privacy / external AI bubble)
    if (
      this.bubble &&
      !layout.privacyMode &&
      !layout.hasExternalBubble &&
      layout.agentStatus === 'idle' &&
      (layout.peekAmount ?? 0) < 0.08
    ) {
      this.drawSpeechBubble(ctx, now, g.charCenterX, layout.logicalW, p);
    }
  }

  private drawSpeechBubble(
    ctx: CanvasRenderingContext2D,
    now: number,
    anchorX: number,
    logicalW: number,
    p: CrossPetProfile,
  ): void {
    if (!this.bubble) return;
    const age = now - this.bubble.bornAt;
    const rem = this.bubble.until - now;
    const fadeIn = Math.min(1, Math.max(0, age / 220));
    const fadeOut = rem >= 0 ? 1 : Math.max(0, 1 + rem / 300);
    const alpha = fadeIn * fadeOut;
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.font = '600 12.5px "Microsoft YaHei UI", "Segoe UI", system-ui, sans-serif';
    const text = this.bubble.text;
    const tw = ctx.measureText(text).width;
    const padX = 11;
    const bw = Math.min(logicalW - 24, tw + padX * 2);
    const bh = 26;
    const floatY = (1 - fadeIn) * 6;
    const bx = Math.max(12, Math.min(logicalW - bw - 12, anchorX - bw * 0.5));
    const by = 18 + floatY;
    const r = 13;

    ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;

    ctx.fillStyle = p.bubbleBg;
    ctx.strokeStyle = p.bubbleBorder;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, r);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.stroke();

    // Little pointer triangle toward character head
    const tipX = Math.max(bx + 14, Math.min(bx + bw - 14, anchorX));
    ctx.fillStyle = p.bubbleBg;
    ctx.beginPath();
    ctx.moveTo(tipX - 5, by + bh - 1);
    ctx.lineTo(tipX, by + bh + 5);
    ctx.lineTo(tipX + 5, by + bh - 1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = p.bubbleBorder;
    ctx.beginPath();
    ctx.moveTo(tipX - 5, by + bh - 0.5);
    ctx.lineTo(tipX, by + bh + 5);
    ctx.lineTo(tipX + 5, by + bh - 0.5);
    ctx.stroke();

    ctx.fillStyle = p.bubbleText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw * 0.5, by + bh * 0.52, bw - padX);
    ctx.restore();
  }

  private drawCharacterArm(
    ctx: CanvasRenderingContext2D,
    theme: SleeveTheme,
    sx: number,
    sy: number,
    targetX: number,
    targetY: number,
    side: 'left' | 'right',
    squash: number,
    maxLen: number,
  ): void {
    const dx = targetX - sx;
    const dy = targetY - sy;
    const rawLen = Math.max(1, Math.hypot(dx, dy));
    const len = Math.min(rawLen, maxLen);
    const ux = dx / rawLen;
    const uy = dy / rawLen;
    const px = sx + ux * len;
    const py = sy + uy * len;
    const nx = -uy;
    const ny = ux;
    const ang = Math.atan2(dy, dx);
    const sgn = side === 'left' ? -1 : 1;

    const wristDist = Math.max(14, len - 9);
    const wx = sx + ux * wristDist;
    const wy = sy + uy * wristDist;
    const rSh = 8.8;
    const rCuff = 11.4;
    const midX = (sx + wx) * 0.5 + nx * (sgn * 2.4);
    const midY = (sy + wy) * 0.5 + ny * (sgn * 2.4);

    ctx.save();
    const grad = ctx.createLinearGradient(sx, sy, wx, wy);
    grad.addColorStop(0, theme.grad0);
    grad.addColorStop(0.62, theme.grad1);
    grad.addColorStop(1, theme.grad2);

    ctx.beginPath();
    ctx.moveTo(sx + nx * rSh, sy + ny * rSh);
    ctx.quadraticCurveTo(midX + nx * 10.6, midY + ny * 10.6, wx + nx * rCuff, wy + ny * rCuff);
    ctx.lineTo(wx - nx * rCuff, wy - ny * rCuff);
    ctx.quadraticCurveTo(midX - nx * 10.6, midY - ny * 10.6, sx - nx * rSh, sy - ny * rSh);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sx, sy, rSh, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = theme.outline;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx + nx * rSh, sy + ny * rSh);
    ctx.quadraticCurveTo(midX + nx * 10.6, midY + ny * 10.6, wx + nx * rCuff, wy + ny * rCuff);
    ctx.moveTo(sx - nx * rSh, sy - ny * rSh);
    ctx.quadraticCurveTo(midX - nx * 10.6, midY - ny * 10.6, wx - nx * rCuff, wy - ny * rCuff);
    ctx.stroke();

    // Decorative cuff band & emblem
    const trimDist = Math.max(8, wristDist - 5.2);
    ctx.save();
    ctx.translate(sx + ux * trimDist, sy + uy * trimDist);
    ctx.rotate(ang + Math.PI / 2);
    ctx.strokeStyle = theme.trim;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-rCuff + 2, 0);
    ctx.lineTo(rCuff - 2, 0);
    ctx.stroke();
    ctx.fillStyle = theme.button;
    ctx.beginPath();
    ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Scalloped ruffled lace cuff
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = theme.laceFill;
    ctx.strokeStyle = theme.laceStroke;
    ctx.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(i * 4.1, 0, 4.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(0, -0.5, 9.6, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Pure round chibi hand
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(ang);
    ctx.fillStyle = theme.handFill;
    ctx.strokeStyle = theme.handStroke;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8.1 * (1 + squash * 0.14), 7.9 * (1 - squash * 0.10), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.beginPath();
    ctx.arc(-2.1, -2.1, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  private drawThirdLimb(
    ctx: CanvasRenderingContext2D,
    kind: 'quill' | 'dragonTail' | 'catTail',
    rootX: number,
    rootY: number,
    tipX: number,
    tipY: number,
    slapPhase: number,
    wagAngle: number,
    logicalW: number,
    kbTopY: number,
    layer: 'back' | 'front',
  ): void {
    if (kind === 'quill') {
      if (layer === 'back' && slapPhase > 0.12) return;
      if (layer === 'front' && slapPhase <= 0.12) return;
      ctx.save();
      ctx.translate(tipX, tipY);
      const qAng = -0.65 + wagAngle * 0.55 + slapPhase * 0.55;
      ctx.rotate(qAng);

      if (slapPhase > 0.25) {
        ctx.fillStyle = 'rgba(232, 163, 61, 0.25)';
        ctx.beginPath();
        ctx.ellipse(0, 4, 15, 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const fGrad = ctx.createLinearGradient(0, -4, 34, -36);
      fGrad.addColorStop(0, '#f5c06b');
      fGrad.addColorStop(0.45, '#fff6e4');
      fGrad.addColorStop(1, '#e8963a');
      ctx.fillStyle = fGrad;
      ctx.strokeStyle = '#5a3216';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(4, -5);
      ctx.bezierCurveTo(10, -24, 24, -38, 38, -42);
      ctx.bezierCurveTo(36, -24, 22, -10, 7, -3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(8, -5);
      ctx.lineTo(5, -9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#c8731c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(3, -3);
      ctx.quadraticCurveTo(18, -18, 34, -37);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Dragon tail (GPT) or Fluffy starry cat tail (Gemini):
    // Always arc cleanly ABOVE the top-right keyboard bezel so the back/front handoff sits behind her waist/bezel
    // and NEVER shows a cut-off flat seam in the middle of the keyboard keys!
    const idleCtrlX = rootX + 52;
    const idleCtrlY = rootY - 8;
    const slapCtrlX = Math.min(logicalW - 18, Math.max(rootX + 86, tipX + 42));
    const slapCtrlY = Math.min(kbTopY - 34, rootY - 36);
    const ctrlX = idleCtrlX + (slapCtrlX - idleCtrlX) * slapPhase;
    const ctrlY = idleCtrlY + (slapCtrlY - idleCtrlY) * slapPhase;

    const steps = 16;
    const pts: Array<{ x: number; y: number; nx: number; ny: number; r: number }> = [];
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * 0.94;
      const omt = 1 - t;
      const x = omt * omt * rootX + 2 * omt * t * ctrlX + t * t * tipX;
      const y = omt * omt * rootY + 2 * omt * t * ctrlY + t * t * tipY;
      const tx = 2 * omt * (ctrlX - rootX) + 2 * t * (tipX - ctrlX);
      const ty = 2 * omt * (ctrlY - rootY) + 2 * t * (tipY - ctrlY);
      const len = Math.max(0.001, Math.hypot(tx, ty));
      const nx = -ty / len;
      const ny = tx / len;
      const r =
        kind === 'dragonTail'
          ? 11.2 * (1 - t * 0.56)
          : t < 0.72
            ? 8.0 + t * 4.2
            : 11.0 * (1 - (t - 0.72) * 1.4);
      pts.push({ x, y, nx, ny, r });
    }

    // Choose split index strictly ABOVE the keyboard top edge (highest arc apex) so back & front join invisibly!
    let apexIdx = Math.floor(steps * 0.36);
    if (layer === 'front') {
      let minY = Infinity;
      for (let i = 2; i <= Math.floor(steps * 0.65); i++) {
        if (pts[i].y < minY) {
          minY = pts[i].y;
          apexIdx = i;
        }
      }
    }
    const startIdx = layer === 'front' ? apexIdx : 0;
    const drawTip = layer === 'front' ? true : slapPhase <= 0.12;
    const tipAng = Math.atan2(tipY - ctrlY, tipX - ctrlX) + wagAngle;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (layer === 'front' && slapPhase > 0.25) {
      ctx.fillStyle = kind === 'dragonTail' ? 'rgba(92, 118, 178, 0.22)' : 'rgba(66, 36, 128, 0.24)';
      ctx.beginPath();
      ctx.ellipse(tipX, tipY + 5, 16, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const grad = ctx.createLinearGradient(rootX, rootY, tipX, tipY);
    if (kind === 'dragonTail') {
      grad.addColorStop(0, '#dfe7fc');
      grad.addColorStop(0.55, '#f5f8ff');
      grad.addColorStop(1, '#c6daff');
    } else {
      grad.addColorStop(0, '#5a3db8');
      grad.addColorStop(0.58, '#a66cff');
      grad.addColorStop(1, '#f49be6');
    }

    ctx.beginPath();
    ctx.moveTo(
      pts[startIdx].x + pts[startIdx].nx * pts[startIdx].r,
      pts[startIdx].y + pts[startIdx].ny * pts[startIdx].r,
    );
    for (let i = startIdx + 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x + pts[i].nx * pts[i].r, pts[i].y + pts[i].ny * pts[i].r);
    }
    for (let i = pts.length - 1; i >= startIdx; i--) {
      ctx.lineTo(pts[i].x - pts[i].nx * pts[i].r, pts[i].y - pts[i].ny * pts[i].r);
    }
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Smooth rounded join dot at startIdx so back/front connection never shows a flat crease
    if (layer === 'front') {
      ctx.beginPath();
      ctx.arc(pts[startIdx].x, pts[startIdx].y, pts[startIdx].r * 0.96, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = kind === 'dragonTail' ? '#4f5a80' : '#2f2354';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    const edgeStart = Math.max(1, startIdx);
    ctx.moveTo(
      pts[edgeStart].x + pts[edgeStart].nx * pts[edgeStart].r,
      pts[edgeStart].y + pts[edgeStart].ny * pts[edgeStart].r,
    );
    for (let i = edgeStart + 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x + pts[i].nx * pts[i].r, pts[i].y + pts[i].ny * pts[i].r);
    }
    ctx.moveTo(
      pts[edgeStart].x - pts[edgeStart].nx * pts[edgeStart].r,
      pts[edgeStart].y - pts[edgeStart].ny * pts[edgeStart].r,
    );
    for (let i = edgeStart + 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x - pts[i].nx * pts[i].r, pts[i].y - pts[i].ny * pts[i].r);
    }
    ctx.stroke();

    // Subtle crystalline dragon scales along GPT's tail
    if (kind === 'dragonTail') {
      ctx.strokeStyle = 'rgba(116, 136, 192, 0.58)';
      ctx.lineWidth = 1.25;
      for (let i = Math.max(2, startIdx + 1); i < pts.length - 1; i += 2) {
        const q = pts[i];
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.r * 0.62, 0, Math.PI);
        ctx.stroke();
      }
    }

    if (drawTip) {
      ctx.save();
      ctx.translate(tipX, tipY);
      ctx.rotate(tipAng);
      const sq = this.tail.squash;
      ctx.scale(1 + sq * 0.14, 1 - sq * 0.10);
      ctx.fillStyle = kind === 'dragonTail' ? '#cde0ff' : '#f29ce8';
      ctx.strokeStyle = kind === 'dragonTail' ? '#4f5a80' : '#2f2354';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      if (kind === 'dragonTail') {
        ctx.moveTo(-6, 0);
        ctx.quadraticCurveTo(4, -10.5, 17, 0);
        ctx.quadraticCurveTo(4, 10.5, -6, 0);
      } else {
        ctx.ellipse(2, 0, 12, 9.5, 0, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();
      if (kind === 'dragonTail') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.ellipse(4, -2, 5.5, 2.2, -0.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  /** Anchor right atop the character's hair crown for the unlocked 1% Golden Crown in desktop mode. */
  public getDesktopCrownAnchor(
    now: number,
    layout: CrossPetLayout,
  ): { x: number; y: number; tilt: number } {
    const g = this.computeGeom(now, layout);
    const crownY = this.characterId === 'gpt' ? 0.165 : 0.135;
    const crownX = this.characterId === 'claude' ? 0.46 : 0.49;
    const pt = g.spritePointToWorld(crownX, crownY);
    return { x: pt.x, y: pt.y, tilt: this.bodyTilt };
  }

  /** Steps CrossPet's blink, Live2D bobber gaze, gentle blush, and 3rd-limb sway during 2D Fishing mode. */
  public stepFishing(
    dt: number,
    now: number,
    pose: DaFeiYuFishingPose | null,
  ): void {
    const safeDt = Math.max(0.001, Math.min(0.05, dt));
    if (now >= this.nextBlinkAt) {
      this.blinkUntil = now + 115 + Math.random() * 65;
      this.nextBlinkAt = now + 3400 + Math.random() * 2600;
    }

    // Settle keyboard-mode body shift, vignettes, and slap cleanly back to neutral
    this.bodyShiftX *= Math.exp(-12 * safeDt);
    this.bodyShiftVel = 0;
    this.bodyDiveY *= Math.exp(-12 * safeDt);
    this.bodyBob *= Math.exp(-10 * safeDt);
    this.tail.phase *= Math.exp(-14 * safeDt);
    this.tail.squash *= Math.exp(-12 * safeDt);
    this.vignetteBlend = 0;
    this.vignetteKey = null;

    const targetTilt = (pose?.headTilt ?? 0) * 0.65;
    this.bodyTilt += (targetTilt - this.bodyTilt) * (1 - Math.exp(-12 * safeDt));

    // Live2D irises track the bobber/catch smoothly (normalized [-1, 1])
    const gazeTx = Math.max(-1, Math.min(1, pose?.eyeLookX ?? 0.32));
    const gazeTy = Math.max(-1, Math.min(1, pose?.eyeLookY ?? 0.45));
    const gLerp = 1 - Math.exp(-14 * safeDt);
    this.eyeGazeX += (gazeTx - this.eyeGazeX) * gLerp;
    this.eyeGazeY += (gazeTy - this.eyeGazeY) * gLerp;

    const blushGoal = pose?.happy
      ? 0.72
      : (pose?.curious ?? 0) > 0.4 || (pose?.cross ?? 0) > 0.35
        ? 0.46
        : 0.14;
    this.blushLevel += (blushGoal - this.blushLevel) * (1 - Math.exp(-8 * safeDt));

    const wagRate = 3.4 + (pose?.tailBoost ?? 0) * 1.45 + (pose?.happy ? 4.6 : 0);
    this.tail.wagPhaseX = (this.tail.wagPhaseX + safeDt * wagRate) % (Math.PI * 200);
    this.tail.wagPhaseY = (this.tail.wagPhaseY + safeDt * wagRate * 1.12) % (Math.PI * 200);
    this.tail.activeWag = Math.sin(this.tail.wagPhaseX) * (pose?.happy ? 0.30 : 0.16);
  }

  /** Computes standing-on-sailboat geometry for 2D Fishing mode. */
  public computeFishingMetrics(
    now: number,
    _layout: CrossPetLayout,
    pose: DaFeiYuFishingPose | null,
    centerX: number,
    pierFootY: number,
  ): DaFeiYuFishingMetrics & {
    drawW: number;
    drawH: number;
    pivotY: number;
    pivotOff: number;
    spritePointToWorld: (nx: number, ny: number) => { x: number; y: number };
  } {
    const p = CROSSPET_PROFILES[this.characterId];
    const breath = Math.sin(now * 0.0034) * 1.6;
    const hopY = pose?.hopY ?? 0;
    const charCenterX = centerX;
    const charBaseY = pierFootY + breath + hopY;
    const drawW = 212;
    const drawH = drawW * (p.natH / p.natW);
    const pivotOff = 38;
    const pivotY = charBaseY - pivotOff;
    const tilt = this.bodyTilt;

    const spritePointToWorld = (normX: number, normY: number) => {
      const lx = (normX - 0.5) * drawW;
      const ly = normY * drawH - drawH + pivotOff;
      const c = Math.cos(tilt);
      const s = Math.sin(tilt);
      return {
        x: charCenterX + lx * c - ly * s,
        y: pivotY + lx * s + ly * c,
      };
    };

    const crownNormX = this.characterId === 'claude' ? 0.46 : 0.49;
    const crownNormY = this.characterId === 'gpt' ? 0.165 : 0.135;
    const headPt = spritePointToWorld(crownNormX, 0.42);
    const crownPt = spritePointToWorld(crownNormX, crownNormY);
    const leftShoulder = spritePointToWorld(p.shL[0], p.shL[1]);
    const rightShoulder = spritePointToWorld(p.shR[0], p.shR[1]);

    return {
      charCenterX,
      charBaseY,
      headX: headPt.x,
      headY: headPt.y,
      crownX: crownPt.x,
      crownY: crownPt.y,
      headTilt: tilt,
      leftShoulder,
      rightShoulder,
      drawW,
      drawH,
      pivotY,
      pivotOff,
      spritePointToWorld,
    };
  }

  /** Renders CrossPet's 3rd limb + armless body + Live2D eyes on the wooden sailboat during 2D Fishing mode. */
  public renderFishingBody(
    ctx: CanvasRenderingContext2D,
    now: number,
    layout: CrossPetLayout,
    pose: DaFeiYuFishingPose | null,
    centerX: number,
    pierFootY: number,
  ): DaFeiYuFishingMetrics {
    const p = CROSSPET_PROFILES[this.characterId];
    const g = this.computeFishingMetrics(now, layout, pose, centerX, pierFootY);

    // 1) Character's 3rd limb swaying gently behind the sailboat bench
    const tailRoot = g.spritePointToWorld(p.tailRoot[0], p.tailRoot[1]);
    const tailTipX = Math.min(layout.logicalW - 22, tailRoot.x + 68 + Math.sin(this.tail.wagPhaseX) * 8);
    const tailTipY = tailRoot.y + (p.thirdLimbKind === 'quill' ? -18 : 8) + Math.cos(this.tail.wagPhaseY) * 6;
    this.drawThirdLimb(
      ctx,
      p.thirdLimbKind,
      tailRoot.x,
      tailRoot.y,
      tailTipX,
      tailTipY,
      0,
      this.tail.activeWag,
      layout.logicalW,
      pierFootY,
      'back',
    );

    // 2) Full unclipped armless sprite perched on a character-tinted deck cushion
    const isBlinking = now < this.blinkUntil;
    let exprKey: 'idle' | 'blink' | 'shy' | 'happy' | 'angry' = 'idle';
    if (layout.privacyMode) exprKey = 'blink';
    else if (pose?.happy) exprKey = 'happy';
    else if ((pose?.cross ?? 0) > 0.7) exprKey = 'shy';
    else if (isBlinking && !(pose?.curious && pose.curious > 0.5)) exprKey = 'blink';

    const img = this.getSprite(exprKey) ?? this.getSprite('idle');
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(20, 12, 6, 0.28)';
      ctx.beginPath();
      ctx.ellipse(g.charCenterX, pierFootY + 2, 48, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      const cushGrad = ctx.createLinearGradient(g.charCenterX - 42, pierFootY - 8, g.charCenterX + 42, pierFootY + 6);
      cushGrad.addColorStop(0, p.sleeve.grad0);
      cushGrad.addColorStop(0.5, p.sleeve.grad1);
      cushGrad.addColorStop(1, p.sleeve.grad2);
      ctx.fillStyle = cushGrad;
      ctx.strokeStyle = p.sleeve.outline;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(g.charCenterX, pierFootY - 2, 44, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.translate(g.charCenterX, g.pivotY);
      ctx.rotate(g.headTilt);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, -g.drawW * 0.5, -g.drawH + g.pivotOff, g.drawW, g.drawH);

      if (exprKey === 'idle' || exprKey === 'shy') {
        this.renderLiveEyes(ctx, g.drawW, g.drawH, g.pivotOff, p);
      }

      if (this.blushLevel > 0.08) {
        for (const [cxN, cyN] of p.cheeks) {
          const chx = (cxN - 0.5) * g.drawW;
          const chy = cyN * g.drawH - g.drawH + g.pivotOff;
          const rX = 9.5 + this.blushLevel * 3.8;
          const rY = 5.2 + this.blushLevel * 1.8;
          const grad = ctx.createRadialGradient(chx, chy, 1, chx, chy, rX);
          grad.addColorStop(0, `rgba(255, 110, 148, ${(this.blushLevel * 0.44).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 140, 170, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(chx, chy, rX, rY, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    if (layout.privacyMode) {
      const eyeL = g.spritePointToWorld(p.eyes[0].ix, p.eyes[0].iy);
      const eyeR = g.spritePointToWorld(p.eyes[1].ix, p.eyes[1].iy);
      const shyBob = Math.sin(now * 0.008) * 1.4;
      this.drawFishingArm(ctx, 'left', g.leftShoulder.x, g.leftShoulder.y, eyeL.x, eyeL.y + shyBob, 0);
      this.drawFishingArm(ctx, 'right', g.rightShoulder.x, g.rightShoulder.y, eyeR.x, eyeR.y - shyBob, 0);
    }

    return g;
  }

  /** Draws the active CrossPet character's themed outfit sleeve & hand for 2D Fishing. */
  public drawFishingArm(
    ctx: CanvasRenderingContext2D,
    side: 'left' | 'right',
    sx: number,
    sy: number,
    px: number,
    py: number,
    squash = 0,
  ): void {
    const p = CROSSPET_PROFILES[this.characterId];
    this.drawCharacterArm(ctx, p.sleeve, sx, sy, px, py, side, squash, 92);
  }

  /** Renders the native CrossPet edge_left_peek / edge_right_peek sprite cleanly peeking from the screen edge. */
  public renderEdgePeek(
    ctx: CanvasRenderingContext2D,
    edgeX: number,
    midY: number,
    isLeft: boolean,
    peekP: number,
    hover: number,
    now: number,
  ): void {
    const spriteKey: CrossPetSpriteKey = isLeft ? 'edgeLeft' : 'edgeRight';
    const img = this.getSprite(spriteKey) ?? this.getSprite('idle');
    if (!img || !img.complete || img.naturalWidth <= 0) return;

    const alpha = Math.max(0, Math.min(1, peekP * 1.4));
    const drawH = 264;
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const drawW = drawH * aspect;
    const bob = Math.sin(now * 0.0032) * 3.0;
    const slideIn = (1 - Math.min(1, peekP)) * drawW * 0.55;
    const extraPop = hover * 16;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const y = midY - drawH * 0.5 + bob;
    if (isLeft) {
      ctx.drawImage(img, edgeX - slideIn + extraPop - 8, y, drawW, drawH);
    } else {
      ctx.drawImage(img, edgeX - drawW + slideIn - extraPop + 8, y, drawW, drawH);
    }
    ctx.restore();
  }
}
