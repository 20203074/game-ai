import React from 'react';
import Dashboard from './Dashboard';

// 💡 export default를 붙여서 main.jsx가 정상적으로 컴포넌트를 인식하도록 설정합니다.
export default function App() {
  // 현재 우리가 테스트 중인 캐릭터 ID인 1을 대시보드에 넘겨줍니다.
  return <Dashboard characterId={1} />;
}