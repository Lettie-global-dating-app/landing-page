import type { Pen } from './pen';

/** 트리 한 장의 자리 (캔버스 안 픽셀) */
export type TreeGeo = {
  W: number;
  H: number;
  cx: number;
  /** 잎 맨 아래 세로 위치 */
  by: number;
  /** 잎 높이 */
  hFol: number;
  /** 가장 넓은 단의 반지름 */
  rMax: number;
  /** 도트 한 칸 */
  dot: number;
  step: number;
  /** 트리 좌표(x 오른쪽, y 위, z 앞) → 화면 [x, y]. 조금 위에서 내려다본다. */
  proj: (x: number, y: number, z: number) => [number, number];
};

/**
 * 트리 모양. 그리기만 갈아 끼울 수 있게 나눴다 — 장식 자리·하늘·눈·누르기는 render.ts 가 공통으로 한다.
 * 장식은 profile(t) 가 돌려주는 반지름(겉면)에 매달린다.
 */
export interface TreeStyle {
  id: string;
  /** 높이 t(0 바닥 → 1 꼭대기)에서 반지름 비율 (0..1) */
  profile(t: number): number;
  /** 트리 뒤: 땅·줄기 */
  paintBase(pen: Pen, g: TreeGeo, time: number): void;
  /** 잎·가랜드 (yaw: 세로축 회전) */
  paintBody(pen: Pen, g: TreeGeo, yaw: number, time: number): void;
  /** 꼭대기 (장식 위에 그린다) */
  paintTop(pen: Pen, g: TreeGeo, time: number): void;
  /** 트리 앞: 선물 상자 등 */
  paintFront(pen: Pen, g: TreeGeo, time: number): void;
}

/** 트리에 거는 소원 하나 (그리는 데 필요한 것만) */
export type TreeOrnament = { token: string; kind: 'WISH' | 'WORRY' | string; ornament: number; ornamentColor: number };

export type TreeHit = { token: string; x: number; y: number };
