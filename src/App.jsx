import { HashRouter, Routes, Route } from 'react-router-dom';
import PortfolioLayout from './components/common/portfolio-layout.jsx';

/**
 * GitHub Pages 새로고침 대응을 위해 HashRouter 사용
 * - 포트폴리오 전용 사이트. AI 스마트 운동(mini_sns) 앱은
 *   별도 사이트(https://moonbs082.github.io/mini_sns/)로 분리되어 링크로만 연결된다.
 */
function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="*" element={ <PortfolioLayout /> } />
      </Routes>
    </HashRouter>
  );
}

export default App;
