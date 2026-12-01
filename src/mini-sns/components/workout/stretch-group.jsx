import Box from '@mui/material/Box';

/**
 * StretchGroup 컴포넌트 - 스트레칭 묶음(운동 전 / 운동 후) 목록
 *
 * Props:
 * @param {string} label - 묶음 이름 [Required]
 * @param {string[]} items - 스트레칭 목록 [Required]
 *
 * Example usage:
 * <StretchGroup label="운동 전" items={ plan.warmUp } />
 */
function StretchGroup({ label, items }) {
  return (
    <Box>
      <Box sx={{ fontSize: '0.8rem', fontWeight: 800, color: 'text.secondary', mb: 0.75 }}>{ label }</Box>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        { items.map((item) => (
          <Box component="li" key={ item } sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: '0.9rem' }}>
            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'secondary.main', flexShrink: 0 }} />
            { item }
          </Box>
        )) }
      </Box>
    </Box>
  );
}

export default StretchGroup;
