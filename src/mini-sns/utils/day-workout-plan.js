/**
 * 운동하는 날 하루치 계획(운동 + 스트레칭) 만들기
 * - 운동: 그날 집중 부위에 맞는 운동 목록, 세트·횟수는 운동 수준에 맞춰 조정
 * - 스트레칭: 운동 전(동적) · 운동 후(정적) 부위별 스트레칭
 */
import { EXERCISES } from './exercise-data.js';

/** 운동 수준별 세트 · 횟수 (수준을 고르지 않았으면 초급 기준) */
const LEVEL_PRESCRIPTIONS = {
  beginner: { sets: 2, reps: 12, seconds: 20 },
  novice: { sets: 3, reps: 12, seconds: 30 },
  intermediate: { sets: 4, reps: 10, seconds: 45 },
  advanced: { sets: 5, reps: 8, seconds: 60 },
};

/** 시간으로 버티는 운동 (횟수 대신 초로 표시) */
const TIMED_EXERCISE_IDS = ['plank'];

/** 부위별 스트레칭 - warmUp: 운동 전 동적 스트레칭, coolDown: 운동 후 정적 스트레칭 */
const PART_STRETCHES = {
  chest: {
    warmUp: ['팔 크게 돌리기 앞·뒤 10회씩', '벽 짚고 팔굽혀펴기 10회'],
    coolDown: ['문틀 가슴 스트레칭 30초 × 2회', '등 뒤로 깍지 끼고 가슴 열기 20초'],
  },
  back: {
    warmUp: ['고양이-소 자세 10회', '밴드 풀어파트 15회'],
    coolDown: ['아기 자세(차일드 포즈) 30초', '앉아서 몸통 비틀기 좌우 20초씩'],
  },
  shoulder: {
    warmUp: ['어깨 으쓱 돌리기 10회', '벽 엔젤 10회'],
    coolDown: ['팔 가로로 당기기 좌우 20초씩', '머리 뒤 삼두·어깨 스트레칭 좌우 20초씩'],
  },
  arm: {
    warmUp: ['손목 돌리기 좌우 10회씩', '가벼운 팔 흔들기 30초'],
    coolDown: ['이두 벽 스트레칭 좌우 20초씩', '머리 뒤 삼두 스트레칭 좌우 20초씩'],
  },
  core: {
    warmUp: ['데드버그 10회', '서서 몸통 돌리기 10회'],
    coolDown: ['코브라 자세 30초', '누워서 무릎 좌우로 넘기기 20초씩'],
  },
  leg: {
    warmUp: ['맨몸 스쿼트 15회', '다리 앞뒤로 흔들기 좌우 10회씩'],
    coolDown: ['서서 허벅지 앞쪽 당기기 좌우 30초씩', '앉아서 햄스트링 늘리기 30초'],
  },
  glute: {
    warmUp: ['글루트 브릿지 15회', '런지 자세 고관절 열기 좌우 5회씩'],
    coolDown: ['누워서 4자 엉덩이 스트레칭 좌우 30초씩', '비둘기 자세 좌우 30초씩'],
  },
};

/**
 * 운동 하나의 세트 · 횟수 문구
 * @param {string} exerciseId - 운동 id
 * @param {{ sets: number, reps: number, seconds: number }} prescription - 수준별 처방
 * @returns {string}
 */
function formatPrescription(exerciseId, { sets, reps, seconds }) {
  if (TIMED_EXERCISE_IDS.includes(exerciseId)) return `${sets}세트 × ${seconds}초`;
  return `${sets}세트 × ${reps}회`;
}

/**
 * 하루 운동 계획 만들기
 * @param {string} part - 집중 부위 값 (BODY_PART_OPTIONS 의 value)
 * @param {string} fitnessLevel - 운동 수준 (beginner / novice / intermediate / advanced)
 * @returns {{ exercises: Array<{ id: string, name: string, equipment: string, prescription: string }>, warmUp: string[], coolDown: string[] }}
 */
export function buildDayWorkoutPlan(part, fitnessLevel) {
  const prescription = LEVEL_PRESCRIPTIONS[fitnessLevel] ?? LEVEL_PRESCRIPTIONS.novice;
  const stretches = PART_STRETCHES[part] ?? { warmUp: [], coolDown: [] };
  const exercises = EXERCISES
    .filter((exercise) => exercise.parts.includes(part))
    .slice(0, 3)
    .map((exercise) => ({
      id: exercise.id,
      name: exercise.name,
      equipment: exercise.equipment,
      prescription: formatPrescription(exercise.id, prescription),
    }));

  return { exercises, warmUp: stretches.warmUp, coolDown: stretches.coolDown };
}
