import { useState, useEffect } from 'react';
import bridge from '@vkontakte/vk-bridge';
import { ConfigProvider, AppRoot, SplitLayout, SplitCol, View, Panel, PanelHeader, Button, Div, Text } from '@vkontakte/vkui';
import '@vkontakte/vkui/dist/vkui.css';

function App() {
  const [view, setView] = useState<'home' | 'game' | 'result'>('home');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [scheme, setScheme] = useState<'light'|'dark'>('light');

  useEffect(() => {
    bridge.send('VKWebAppInit');
    bridge.subscribe((e) => { if (e.detail.type === 'VKWebAppUpdateConfig') setScheme(e.detail.data?.scheme === 'space_gray' ? 'dark' : 'light'); });
  }, []);

  const start = () => { setScore(0); setTimeLeft(30); setView('game'); };
  
  useEffect(() => {
    if (view !== 'game') return;
    const t = setInterval(() => { setTimeLeft(t => { if (t <= 1) { clearInterval(t); setView('result'); return 0; } return t - 1; }); }, 1000);
    return () => clearInterval(t);
  }, [view]);

  const click = () => { setScore(s => s + 1); };

  return (
    <ConfigProvider colorScheme={scheme}>
      <AppRoot><SplitLayout><SplitCol><View activePanel={view}>
        <Panel id="home"><PanelHeader>День рождения</PanelHeader>
          <Div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Text style={{ fontSize: '80px', display: 'block', marginBottom: '20px' }}>🎂</Text>
            <Text style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>День рождения</Text>
            <Text style={{ color: '#666', marginBottom: '32px' }}>Лопни как можно больше шариков за 30 секунд!</Text>
            <Button size="l" onClick={start}>Играть</Button>
          </Div>
        </Panel>
        <Panel id="game"><PanelHeader>Осталось: {timeLeft} сек</PanelHeader>
          <Div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <Text style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>Счёт: {score}</Text>
            <Button size="l" onClick={click} style={{ padding: '40px', fontSize: '24px' }}>Лопнуть! 🎈</Button>
          </Div>
        </Panel>
        <Panel id="result"><PanelHeader>Игра окончена</PanelHeader>
          <Div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Text style={{ fontSize: '48px', marginBottom: '16px' }}>🎊</Text>
            <Text style={{ fontSize: '32px', fontWeight: 'bold' }}>Твой счёт: {score}</Text>
            <Text style={{ color: '#666', marginBottom: '32px' }}>{score > 20 ? 'Отлично!' : 'Попробуй ещё!'}</Text>
            <Button size="l" onClick={() => setView('home')}>Ещё раз</Button>
          </Div>
        </Panel>
      </View></SplitCol></SplitLayout></AppRoot>
    </ConfigProvider>
  );
}
export default App;
