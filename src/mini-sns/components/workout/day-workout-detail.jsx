import Box from '@mui/material/Box';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import StretchGroup from './stretch-group.jsx';
import { buildDayWorkoutPlan } from '../../utils/day-workout-plan.js';

/**
 * DayWorkoutDetail 컴포넌트 - 선택한 운동 날의 운동 · 스트레칭 안내
 *
 * Props:
 * @param {object} day - buildWeeklySchedule() 의 하루 항목 { dayName, dateNumber, focus, part } [Required]
 * @param {string} fitnessLevel - 운동 수준 (세트·횟수 조정용) [Optional, 기본값: '']
 *
 * Example usage:
 * <DayWorkoutDetail day={ selectedDay } fitnessLevel={ body.fitnessLevel } />
 */
function DayWorkoutDetail({ day, fitnessLevel = '' }) {
  const plan = buildDayWorkoutPlan(day.part, fitnessLevel);

  return (
    <Box sx={{ mt: 2, p: { xs: 2, md: 2.5 }, borderRadius: 3, border: 2, borderColor: 'primary.main', bgcolor: 'background.paper' }}>
      <Box sx={{ fontWeight: 900, fontSize: { xs: '1rem', md: '1.1rem' }, mb: 2 }}>
        { day.dayName }요일 { day.dateNumber }일 · { day.focus }
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontWeight: 800, mb: 1 }}>
        <FitnessCenterIcon sx={{ fontSize: 20, color: 'primary.main' }} />
        해야 할 운동
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mb: 2.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
        { plan.exercises.map((exercise) => (
          <Box
            component="li"
            key={ exercise.id }
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, px: 1.75, py: 1.25, borderRadius: 2, bgcolor: 'grey.100' }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ fontWeight: 800, fontSize: '0.95rem' }}>{ exercise.name }</Box>
              <Box sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>{ exercise.equipment }</Box>
            </Box>
            <Box sx={{ flexShrink: 0, fontWeight: 900, fontSize: '0.9rem', color: 'secondary.main' }}>{ exercise.prescription }</Box>
          </Box>
        )) }
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontWeight: 800, mb: 1 }}>
        <SelfImprovementIcon sx={{ fontSize: 20, color: 'primary.main' }} />
        스트레칭
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        <StretchGroup label="운동 전 (몸 풀기)" items={ plan.warmUp } />
        <StretchGroup label="운동 후 (근육 풀기)" items={ plan.coolDown } />
      </Box>
    </Box>
  );
}

export default DayWorkoutDetail;
