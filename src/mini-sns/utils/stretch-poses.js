/**
 * 스트레칭별 3D 자세 데이터 (마네킹 관절 각도)
 * - 좌표 · 관절 각도 기준은 exercise-poses.js 와 같다.
 * - 서 있는 자세는 골반 높이 0.99(발바닥이 바닥), 바닥에 눕거나 엎드린 자세는 골반 높이 약 0.14 를 기준으로 한다.
 * - muscles: { primary: 주로 늘어나는(쓰는) 근육, secondary: 함께 늘어나는 근육 }
 * - handPlant: { position, elbowDir } 가 있으면 두 손(쥐는 지점)을 바닥의 position(왼손 기준, 오른손은 좌우 반전)에 고정하고
 *   몸통이 움직여도 손이 그 자리에 붙어 있도록 팔 각도를 자동 계산한다. (elbowDir: 팔꿈치가 향할 방향)
 */
import { sym } from './exercise-poses.js';

const HALF_PI = Math.PI / 2;
/** 서 있을 때 골반 위치 */
const STANDING = [0, 0.99, 0];
/** 바닥 매트 */
const MAT = { shape: 'box', args: [0.8, 0.015, 2.1], position: [0, 0.0075, 0], tone: 'mat' };

export const STRETCH_POSES = {
  'arm-circles': {
    caption: '팔을 곧게 편 채 앞에서 머리 위까지 크게 원을 그리며 어깨를 풀어요.',
    muscles: { primary: ['shoulders'], secondary: ['chest', 'traps'] },
    viewAngle: -0.6,
    start: { rootPosition: STANDING, ...sym('Shoulder', [-0.2, 0, 0.25]), ...sym('Elbow', [-0.1]) },
    end: { rootPosition: STANDING, ...sym('Shoulder', [-2.9, 0, 0.25]), ...sym('Elbow', [-0.1]) },
  },
  'arm-swing-open': {
    caption: '앞으로 모은 팔을 양옆으로 활짝 벌리며 가슴과 등 위쪽을 깨워요.',
    muscles: { primary: ['chest', 'traps'], secondary: ['shoulders'] },
    viewAngle: -0.35,
    start: { rootPosition: STANDING, ...sym('Shoulder', [-1.5, 0, 0.05]), ...sym('Elbow', [-0.1]) },
    end: { rootPosition: STANDING, head: [-0.15, 0, 0], ...sym('Shoulder', [0, 0, 1.5]), ...sym('Elbow', [-0.1]) },
  },
  'bodyweight-squat': {
    caption: '팔을 앞으로 뻗어 균형을 잡고, 엉덩이를 뒤로 빼며 가볍게 앉았다 일어나요.',
    muscles: { primary: ['quads', 'glutes'], secondary: ['hamstrings'] },
    viewAngle: -0.9,
    legIk: { stance: 0.16, toeOut: 0.3 },
    start: {
      rootPosition: [0, 0.975, 0.03],
      spine: [0.05, 0, 0],
      ...sym('Shoulder', [-1.62, 0, 0.1]),
    },
    end: {
      rootPosition: [0, 0.55, -0.16],
      rootRotation: [0.38, 0, 0],
      spine: [0.2, 0, 0],
      head: [-0.45, 0, 0],
      ...sym('Shoulder', [-2.15, 0, 0.1]),
    },
  },
  'leg-swing': {
    caption: '한쪽 다리를 앞뒤로 시계추처럼 흔들어 고관절과 허벅지 뒤쪽을 풀어요.',
    muscles: { primary: ['hamstrings', 'glutes'], secondary: ['quads'] },
    viewAngle: -1.3,
    start: {
      rootPosition: STANDING,
      ...sym('Shoulder', [0, 0, 0.4]),
      lHip: [0.45, 0, 0],
      lKnee: [0.15, 0, 0],
    },
    end: {
      rootPosition: STANDING,
      ...sym('Shoulder', [0, 0, 0.4]),
      lHip: [-0.9, 0, 0],
      lKnee: [0.05, 0, 0],
    },
  },
  'glute-bridge': {
    caption: '누워서 무릎을 세우고, 어깨부터 무릎까지 일직선이 되도록 엉덩이를 들어 올려요.',
    muscles: { primary: ['glutes'], secondary: ['hamstrings', 'lowerBack'] },
    viewAngle: -1.3,
    start: {
      rootPosition: [0, 0.14, 0],
      rootRotation: [-HALF_PI, 0, 0],
      ...sym('Shoulder', [0, 0, 0.15]),
      ...sym('Hip', [-0.8, 0, 0.1]),
      ...sym('Knee', [1.84]),
      ...sym('Ankle', [0.53]),
    },
    end: {
      rootPosition: [0, 0.3, 0],
      rootRotation: [-1.92, 0, 0],
      ...sym('Shoulder', [0.35, 0, 0.15]),
      ...sym('Hip', [-0.12, 0, 0.1]),
      ...sym('Knee', [2.04]),
    },
    equipment: [MAT],
  },
  'torso-twist': {
    caption: '양팔을 옆으로 벌린 채 골반은 정면에 두고 상체만 좌우로 돌려요.',
    muscles: { primary: ['abs'], secondary: ['lowerBack', 'lats'] },
    viewAngle: -0.2,
    start: { rootPosition: STANDING, spine: [0, 0.6, 0], ...sym('Shoulder', [0, 0, 1.45]), ...sym('Elbow', [-0.1]) },
    end: { rootPosition: STANDING, spine: [0, -0.6, 0], ...sym('Shoulder', [0, 0, 1.45]), ...sym('Elbow', [-0.1]) },
  },
  'cat-cow': {
    caption: '네발 자세에서 허리를 아래로 내리며 고개를 들었다가, 등을 위로 둥글게 말아 올리며 고개를 숙여요.',
    muscles: { primary: ['lowerBack', 'abs'], secondary: ['lats'] },
    viewAngle: -1.3,
    /**
     * 손 · 무릎 위치는 그대로 두고 골반 기울기(rootRotation)와 척추 각도(spine)를 반대로 움직여 허리 곡선을 만든다.
     * - 골반 + 척추 각도 합을 거의 같게 유지해 어깨 높이(손 위치)가 흔들리지 않게 한다.
     * - 고관절은 골반 기울기만큼 반대로 돌려 허벅지가 항상 바닥과 수직이 되게 한다.
     */
    start: {
      /** 허리를 아래로: 골반 앞으로 기울임(꼬리뼈 위로) + 척추를 바닥 쪽으로 + 고개 들기 */
      rootPosition: [0, 0.51, 0],
      rootRotation: [0.85, 0, 0],
      spine: [0.35, 0, 0],
      head: [-0.5, 0, 0],
      ...sym('Shoulder', [-1.2, 0, 0.05]),
      ...sym('Hip', [-0.85, 0, 0.05]),
      ...sym('Knee', [HALF_PI]),
      ...sym('Ankle', [HALF_PI]),
    },
    end: {
      /** 등을 위로 말아 올리기: 골반 말아 넣기(꼬리뼈 아래로) + 척추를 위쪽으로 둥글게 + 고개 숙이기 */
      rootPosition: [0, 0.51, 0],
      rootRotation: [1.9, 0, 0],
      spine: [-0.75, 0, 0],
      head: [0.55, 0, 0],
      ...sym('Shoulder', [-1.15, 0, 0.05]),
      ...sym('Hip', [-1.9, 0, 0.05]),
      ...sym('Knee', [HALF_PI]),
      ...sym('Ankle', [HALF_PI]),
    },
    equipment: [MAT],
  },
  'chest-opener': {
    caption: '등 뒤에서 깍지를 끼고 팔을 뒤로 뻗으며 가슴을 활짝 열어요.',
    muscles: { primary: ['chest'], secondary: ['shoulders', 'biceps'] },
    viewAngle: -1.2,
    start: { rootPosition: STANDING, ...sym('Shoulder', [0.3, 0, -0.05]) },
    end: {
      rootPosition: STANDING,
      spine: [-0.15, 0, 0],
      head: [-0.25, 0, 0],
      ...sym('Shoulder', [1.0, 0, -0.12]),
    },
  },
  'child-pose': {
    caption: '무릎을 꿇고 엉덩이를 발뒤꿈치 쪽으로 보내며 팔을 앞으로 길게 뻗어 등을 늘려요.',
    muscles: { primary: ['lats', 'lowerBack'], secondary: ['shoulders', 'glutes'] },
    viewAngle: -1.3,
    start: {
      rootPosition: [0, 0.22, 0],
      rootRotation: [1.62, 0, 0],
      head: [0.2, 0, 0],
      ...sym('Shoulder', [-2.97, 0, 0.1]),
      ...sym('Hip', [-2.87, 0, 0.12]),
      ...sym('Knee', [2.82]),
      ...sym('Ankle', [HALF_PI]),
    },
    end: {
      rootPosition: [0, 0.22, 0],
      rootRotation: [1.62, 0, 0],
      spine: [0.08, 0, 0],
      head: [0.25, 0, 0],
      ...sym('Shoulder', [-3.05, 0, 0.1]),
      ...sym('Hip', [-2.87, 0, 0.12]),
      ...sym('Knee', [2.82]),
      ...sym('Ankle', [HALF_PI]),
    },
    equipment: [MAT],
  },
  'cross-body-shoulder': {
    caption: '한쪽 팔을 가슴 앞으로 가로질러 뻗고, 반대 손으로 팔꿈치를 몸 쪽으로 당겨요.',
    muscles: { primary: ['shoulders'], secondary: ['traps', 'triceps'] },
    viewAngle: -0.4,
    start: {
      rootPosition: STANDING,
      lShoulder: [HALF_PI, 0, -2.5],
      lElbow: [-0.05, 0, 0],
      rShoulder: [-1.0, 0, 0.35],
      rElbow: [-1.6, 0, 0],
    },
    end: {
      rootPosition: STANDING,
      lShoulder: [HALF_PI, 0, -2.1],
      lElbow: [-0.05, 0, 0],
      rShoulder: [-1.0, 0, 0.45],
      rElbow: [-2.0, 0, 0],
    },
  },
  'overhead-triceps': {
    caption: '한쪽 팔을 머리 위로 올려 팔꿈치를 접고, 반대 손으로 팔꿈치를 뒤로 눌러요.',
    muscles: { primary: ['triceps'], secondary: ['lats', 'shoulders'] },
    viewAngle: -0.8,
    start: {
      rootPosition: STANDING,
      lShoulder: [-2.9, 0, 0.2],
      lElbow: [-1.6, 0, 0],
      rShoulder: [-2.4, 0, 0.3],
      rElbow: [-1.4, 0, 0],
    },
    end: {
      rootPosition: STANDING,
      lShoulder: [-3.05, 0, 0.15],
      lElbow: [-2.5, 0, 0],
      rShoulder: [-2.6, 0, 0.35],
      rElbow: [-1.5, 0, 0],
    },
  },
  cobra: {
    caption: '엎드려 손으로 바닥을 밀며 골반은 바닥에 둔 채 가슴을 들어 올려 배를 늘려요.',
    muscles: { primary: ['abs'], secondary: ['chest', 'quads'] },
    viewAngle: -1.3,
    /** 손바닥은 가슴 옆 바닥에 고정 → 가슴이 올라가면 팔이 자연스럽게 펴진다 */
    handPlant: { position: [0.25, 0.065, 0.45], elbowDir: [0.35, 1, -0.6] },
    start: {
      rootPosition: [0, 0.14, 0],
      rootRotation: [HALF_PI, 0, 0],
      spine: [-0.15, 0, 0],
      ...sym('Ankle', [HALF_PI]),
    },
    end: {
      rootPosition: [0, 0.14, 0],
      rootRotation: [HALF_PI, 0, 0],
      spine: [-0.95, 0, 0],
      head: [-0.3, 0, 0],
      ...sym('Ankle', [HALF_PI]),
    },
    equipment: [MAT],
  },
  'quad-stretch': {
    caption: '한 발로 서서 반대쪽 발목을 잡고 뒤꿈치를 엉덩이 쪽으로 당겨 허벅지 앞쪽을 늘려요.',
    muscles: { primary: ['quads'], secondary: ['abs'] },
    viewAngle: -1.2,
    start: {
      rootPosition: STANDING,
      lShoulder: [0.3, 0, 0.05],
      lElbow: [-0.1, 0, 0],
      rShoulder: [0, 0, -0.9],
      lHip: [0.1, 0, 0],
      lKnee: [1.6, 0, 0],
    },
    end: {
      rootPosition: STANDING,
      lShoulder: [0.42, 0, -0.17],
      lElbow: [-0.05, 0, 0],
      rShoulder: [0, 0, -0.9],
      lHip: [0.15, 0, 0],
      lKnee: [2.5, 0, 0],
    },
  },
  'hamstring-stretch': {
    caption: '다리를 앞으로 곧게 펴고 앉아, 허리를 편 채 상체를 숙여 발끝 쪽으로 손을 뻗어요.',
    muscles: { primary: ['hamstrings'], secondary: ['lowerBack', 'calves'] },
    viewAngle: -1.35,
    start: {
      rootPosition: [0, 0.13, 0],
      spine: [0.2, 0, 0],
      ...sym('Shoulder', [-1.47, 0, 0.1]),
      ...sym('Hip', [-HALF_PI, 0, 0.05]),
    },
    end: {
      rootPosition: [0, 0.13, 0],
      rootRotation: [0.55, 0, 0],
      spine: [0.6, 0, 0],
      head: [0.3, 0, 0],
      ...sym('Shoulder', [-2.42, 0, 0.1]),
      ...sym('Hip', [-2.12, 0, 0.05]),
    },
    equipment: [MAT],
  },
  'figure-four': {
    caption: '누워서 한쪽 발목을 반대쪽 무릎 위에 올리고, 다리를 가슴 쪽으로 당겨 엉덩이를 늘려요.',
    muscles: { primary: ['glutes'], secondary: ['hamstrings', 'lowerBack'] },
    viewAngle: -0.9,
    start: {
      rootPosition: [0, 0.14, 0],
      rootRotation: [-HALF_PI, 0, 0],
      ...sym('Shoulder', [-1.3, 0, 0]),
      ...sym('Elbow', [-0.4]),
      lHip: [-1.1, 1.3, 0.5],
      lKnee: [HALF_PI, 0, 0],
      rHip: [-1.1, 0, 0],
      rKnee: [HALF_PI, 0, 0],
    },
    end: {
      rootPosition: [0, 0.14, 0],
      rootRotation: [-HALF_PI, 0, 0],
      ...sym('Shoulder', [-1.5, 0, 0]),
      ...sym('Elbow', [-0.5]),
      lHip: [-1.5, 1.3, 0.5],
      lKnee: [HALF_PI, 0, 0],
      rHip: [-1.5, 0, 0],
      rKnee: [HALF_PI, 0, 0],
    },
    equipment: [MAT],
  },
};

/**
 * id 로 스트레칭 3D 자세 데이터 찾기
 * @param {string} stretchId - 스트레칭 id
 * @returns {object | undefined}
 */
export function findStretchPose(stretchId) {
  return STRETCH_POSES[stretchId];
}
