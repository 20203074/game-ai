import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios'; // 👈 다른 import axios 구문은 다 지우고 딱 이 한 줄만 남겨야 합니다!

export default function Dashboard() {
  const characterId = 1;

  const [gameData, setGameData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [battleLogs, setBattleLogs] = useState([]);
  const [hunting, setHunting] = useState(false);

  const loadDashboardData = useCallback(async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/character/${characterId}/dashboard`);
      setGameData(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("AI 게임 서버 통신 실패 (백엔드가 켜져 있는지 확인하세요)");
    } finally {
      setLoading(false);
    }
  }, [characterId]);

  useEffect(() => { loadDashboardData(); }, [loadDashboardData]);

  const handleHunt = async () => {
    setHunting(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/battle', {
        character_id: parseInt(characterId),
        monster_id: 1
      });
      if (response.data.status === "Battle Complete") {
        setBattleLogs(response.data.battle_logs);
        await loadDashboardData();
      }
    } catch (err) {
      alert("사냥 도중 에러가 발생했습니다.");
    } finally {
      setHunting(false);
    }
  };

  // 💰 아이템 상점 매각 처리 핸들러
  const handleSell = async (itemId) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/shop/sell', { character_id: characterId, item_id: itemId });
      alert(response.data.message);
      await loadDashboardData();
    } catch (err) {
      alert(err.response?.data?.detail || "판매 실패");
    }
  };

  // ⚔️ 특수 무기 상점 상호작용 핸들러 (예시 ID: 1번, 2번 아이템 구매 시도)
  const handleBuyGear = async (itemId) => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/shop/buy-equip', { character_id: characterId, item_id: itemId });
      alert(response.data.message);
      await loadDashboardData();
    } catch (err) {
      alert(err.response?.data?.detail || "골드가 부족합니다.");
    }
  };

  if (loading) return <div style={{color: '#eab308', textAlign: 'center', padding: '40px', backgroundColor: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif'}}>로딩 중...</div>;
  if (error) return <div style={{color: '#ef4444', textAlign: 'center', padding: '40px', backgroundColor: '#0a0a0a', minHeight: '100vh', fontFamily: 'sans-serif'}}>⚠️ {error}</div>;

  const { character_profile, equipped_slots, inventory, quests } = gameData;

  const styles = {
    container: { backgroundColor: '#0a0a0a', color: '#f5f5f5', minHeight: '100vh', padding: '24px', fontFamily: 'sans-serif' },
    wrapper: { maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' },
    profileCard: { padding: '24px', backgroundColor: '#171717', borderRadius: '12px', border: '1px solid rgba(234, 179, 8, 0.4)' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' },
    card: { padding: '20px', backgroundColor: '#171717', borderRadius: '12px', border: '1px solid #262626' },
    subBox: { padding: '12px', backgroundColor: '#0a0a0a', borderRadius: '8px', border: '1px solid #404040', marginBottom: '12px' },
    terminal: { backgroundColor: '#000000', padding: '16px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '13px', minHeight: '150px', border: '1px solid #262626', marginTop: '12px', overflowY: 'auto' },
    btn: { padding: '6px 12px', fontSize: '12px', fontWeight: 'bold', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>

        {/* 👑 프로필 카드 */}
        <div style={styles.profileCard}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
            <h1 style={{fontSize: '28px', fontWeight: '900', color: '#facc15', margin: 0}}>
              ⚔️ {character_profile?.nickname} <span style={{fontSize: '14px', color: '#a3a3a3', marginLeft: '8px'}}>LV.{character_profile?.level}</span>
            </h1>
            <div style={{textAlign: 'right'}}>
              <span style={{fontSize: '11px', color: '#a3a3a3', display: 'block'}}>보유 자금</span>
              <span style={{fontSize: '24px', fontWeight: '900', color: '#fbbf24'}}>{character_profile?.gold?.toLocaleString()} G</span>
            </div>
          </div>
          <div style={{width: '100%', backgroundColor: '#0a0a0a', height: '10px', borderRadius: '5px', border: '1px solid #262626'}}>
            <div style={{backgroundColor: '#dc2626', height: '100%', borderRadius: '5px', width: '100%'}}></div>
          </div>
        </div>

        {/* 상단 레이아웃: 장착 장비 & 가방 인벤토리 */}
        <div style={styles.grid}>
          <div style={styles.card}>
            <h2 style={{color: '#60a5fa', fontSize: '16px', borderBottom: '1px solid #262626', paddingBottom: '8px', marginTop: 0}}>🛡️ 장착 장비</h2>
            <div style={styles.subBox}>무기: {equipped_slots?.weapon ? equipped_slots.weapon.name : '❌ 맨손'}</div>
            <div style={styles.subBox}>방어구: {equipped_slots?.armor ? equipped_slots.armor.name : '❌ 천옷'}</div>
          </div>

          <div style={styles.card}>
            <h2 style={{color: '#f472b6', fontSize: '16px', borderBottom: '1px solid #262626', paddingBottom: '8px', marginTop: 0}}>🎒 가방 인벤토리</h2>
            <div style={{maxHeight: '150px', overflowY: 'auto'}}>
              {inventory?.length > 0 ? inventory.map((item) => (
                <div key={item.inventory_id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', backgroundColor: '#0a0a0a', marginBottom: '6px', borderRadius: '6px', border: '1px solid #262626'}}>
                  <span>{item.name} (x{item.quantity})</span>
                  <button onClick={() => handleSell(item.item_id)} style={{...styles.btn, backgroundColor: '#b45309', color: '#fff'}}>💰 상점 매각</button>
                </div>
              )) : <div style={{color: '#525252', textAlign: 'center', padding: '30px', fontStyle: 'italic'}}>가방이 완전히 비어있습니다. 사냥을 가세요!</div>}
            </div>
          </div>
        </div>

        {/* 하단 레이아웃: 사냥터 전투로그 vs 모험가 상점 매대 */}
        <div style={styles.grid}>
          {/* 사냥터 탭 */}
          <div style={styles.card}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px'}}>
              <h3 style={{color: '#f87171', margin: 0, fontSize: '16px'}}>🔴 실시간 자율 필드 사냥터</h3>
              <button onClick={handleHunt} disabled={hunting} style={{padding: '8px 16px', backgroundColor: '#dc2626', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '13px'}}>
                {hunting ? '⚔️ 난투 중' : '💥 몬스터 토벌하기'}
              </button>
            </div>
            <div style={styles.terminal}>
              {battleLogs.length > 0 ? battleLogs.map((log, i) => (
                <p key={i} style={{margin: '6px 0', lineHeight: '1.5', color: log.includes('🎁') ? '#f472b6' : log.includes('💰') ? '#facc15' : log.includes('🎉') ? '#a3e635' : '#d4d4d4'}}>{log}</p>
              )) : <div style={{color: '#525252', textAlign: 'center', paddingTop: '45px', fontStyle: 'italic'}}>[몬스터 토벌하기] 버튼을 누르면 전투 서사와 전리품 루팅 시스템이 작동합니다.</div>}
            </div>
          </div>

          {/* 🏬 상점 점포 탭 */}
          <div style={styles.card}>
            <h3 style={{color: '#a3e635', margin: '0 0 4px 0', fontSize: '16px'}}>🏬 모험가 전용 장비 점포</h3>
            <p style={{fontSize: '12px', color: '#a3a3a3', marginBottom: '16px', marginTop: 0}}>골드를 소모해 강력한 명품 장비를 지르고 즉시 수치 상승 효과를 확인하세요.</p>

            <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: '#0a0a0a', borderRadius: '6px', border: '1px solid #404040'}}>
                <div>
                  <span style={{fontSize: '13px', fontWeight: 'bold', color: '#facc15'}}>⚔️ 드래곤 슬레이어 대검</span>
                  <span style={{fontSize: '11px', color: '#737373', display: 'block', marginTop: '2px'}}>공격력 스탯 대폭 가산 (+50)</span>
                </div>
                <button onClick={() => handleBuyGear(1)} style={{...styles.btn, backgroundColor: '#16a34a', color: '#fff'}}>500 G 구매</button>
              </div>

              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: '#0a0a0a', borderRadius: '6px', border: '1px solid #404040'}}>
                <div>
                  <span style={{fontSize: '13px', fontWeight: 'bold', color: '#60a5fa'}}>🛡️ 가디언 엔젤 기사 갑옷</span>
                  <span style={{fontSize: '11px', color: '#737373', display: 'block', marginTop: '2px'}}>방어력 스탯 대폭 가산 (+40)</span>
                </div>
                <button onClick={() => handleBuyGear(2)} style={{...styles.btn, backgroundColor: '#16a34a', color: '#fff'}}>500 G 구매</button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}