// app.js
document.addEventListener('DOMContentLoaded', () => {
  const fetchButton = document.getElementById('fetchMessage');
  const updateButton = document.getElementById('updateMessage');
  const deleteButton = document.getElementById('deleteMessage');
  const messageDisplay = document.getElementById('messageDisplay');

  const API_BASE = 'http://localhost:3000';

  // 메시지 가져오기(GET)
  fetchButton.addEventListener('click', async () => {
    try {
      const { data } = await axios.get(API_BASE);
      messageDisplay.textContent = data.message || '메시지가 없습니다';
    } catch (error) {
      console.error('메시지 가져오기 오류:', error);
      messageDisplay.textContent = '가져오기 실패';
    }
  });

  // 메시지 업데이트(PUT) - JSON으로 전송
  updateButton.addEventListener('click', async () => {
    const newMessage = prompt('새로운 메시지를 입력하세요:');
    if (!newMessage) return;

    try {
      const { data } = await axios.put(API_BASE, { message: newMessage }, {
        headers: { 'Content-Type': 'application/json' }
      });
      messageDisplay.textContent = data.message ?? '업데이트됨';
    } catch (error) {
      console.error('메시지 업데이트 오류:', error);
      messageDisplay.textContent = '업데이트 실패';
    }
  });

  // 메시지 삭제(DELETE)
  deleteButton.addEventListener('click', async () => {
    try {
      const { data } = await axios.delete(API_BASE);
      messageDisplay.textContent = data.message ?? '삭제됨';
    } catch (error) {
      console.error('메시지 삭제 오류:', error);
      messageDisplay.textContent = '삭제 실패';
    }
  });
});
