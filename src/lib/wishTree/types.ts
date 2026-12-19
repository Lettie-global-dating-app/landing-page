import type { Pen } from './pen';

/** 트리 한 장의 자리 (캔버스 안 픽셀) */
export type TreeGeo = {
  /** 캔버스 전체 (하늘·마을·날아오는 편지는 화면 끝까지) */
  W: number;
  H: number;
  cx: number;
  /** 잎 맨 아래 세로 위치 */
  by: number;
  /** 잎 높이 */
  hFol: number;
  /** 가장 넓은 단의 반지름 */
  rMax: number;
  /** 도트 한 칸 (점 밀도를 낮추면 커진다) */
  dot: number;
  step: number;
  /** 장식 한 칸 크기 — 점 밀도와 상관없이 같은 크기 */
  unit: number;
  /** 트리 좌표(x 오른쪽, y 위, z 앞) → 화면 [x, y]. 조금 위에서 내려다본다. */
  proj: (x: number, y: number, z: number) => [number, number];
};

/** 트리에 거는 소원 하나 (그리는 데 필요한 것만) */
export type TreeOrnament = { token: string; kind: 'WISH' | 'WORRY' | string; ornament: number; ornamentColor: number };

/** 장식 하나가 걸린 자리. s = 앞쪽 정도(1 정면 … 0 옆 … 음수 뒤) */
export type PlacedWish = { s: number; x: number; y: number; w: TreeOrnament };

/** 장식 자리 정하기: 소원 → 트리 둘레의 각도(th)·높이. featured(공유한 소원)는 잘 보이는 자리. */
export interface WishLayout {
  /** 각 소원이 걸린 둘레 각도 (frontYaw 용) */
  thetaOf(wishes: TreeOrnament[], token: string, featured?: string | null): number | null;
  place(wishes: TreeOrnament[], g: TreeGeo, yaw: number, featured?: string | null): PlacedWish[];
}

/**
 * 트리 모양. 그리기만 갈아 끼울 수 있게 나눴다 — 장식 그리기·눈·누르기는 render.ts 가 공통으로 한다.
 */
export interface TreeStyle {
  id: string;
  /** 잎 높이 배율 (기본 1) */
  heightScale?: number;
  /** 가장 넓은 단 반지름 ÷ 잎 높이 (기본 0.4) */
  radiusRatio?: number;
  /** 높이 t(0 바닥 → 1 꼭대기)에서 반지름 비율 (0..1) */
  profile(t: number): number;
  /** 화면 전체 배경(하늘·땅·마을). 없으면 별 하늘(paintSky) */
  paintBackdrop?(pen: Pen, g: TreeGeo, time: number): void;
  /** 장식 자리. 없으면 profile 겉면의 토큰 해시 자리 */
  layout?: WishLayout;
  /** 트리 뒤: 땅·줄기 */
  paintBase(pen: Pen, g: TreeGeo, time: number): void;
  /** 잎·가랜드 (yaw: 세로축 회전) */
  paintBody(pen: Pen, g: TreeGeo, yaw: number, time: number): void;
  /** 꼭대기 (장식 위에 그린다) */
  paintTop(pen: Pen, g: TreeGeo, time: number): void;
  /** 트리 앞: 선물 상자·날아오는 편지 등 */
  paintFront(pen: Pen, g: TreeGeo, time: number): void;
}

/** 누를 수 있는 장식. r = 장식 반 크기, s = 앞쪽 깊이(겹치면 앞의 것을 고른다) */
export type TreeHit = { token: string; x: number; y: number; r: number; s: number };
