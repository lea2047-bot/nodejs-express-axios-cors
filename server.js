// server.js
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// CORS: 9000에서 여는 정적 클라이언트를 허용
app.use(cors({
  origin: ['http://127.0.0.1:9000', 'http://localhost:9000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

// JSON Body 파서
app.use(express.json());
// (텍스트로 보내고 싶을 때를 대비)
app.use(express.text({ type: 'text/plain' }));

// 메모리 저장 데이터
let data = { message: '여러분 화이팅!' };

// GET: 메시지 조회
app.get('/', (req, res) => {
  res.status(200).json(data);
});

// POST: 메시지 생성(또는 교체)
app.post('/', (req, res) => {
  const incoming = typeof req.body === 'string' ? { message: req.body } : req.body;
  if (!incoming || typeof incoming.message !== 'string') {
    return res.status(400).json({ error: 'message 필드를 포함한 JSON 또는 text/plain을 보내주세요.' });
  }
  data.message = incoming.message;
  res.status(201).json({ message: `받은 POST 데이터: ${data.message}` });
});

// PUT: 메시지 업데이트
app.put('/', (req, res) => {
  const incoming = typeof req.body === 'string' ? { message: req.body } : req.body;
  if (!incoming || typeof incoming.message !== 'string') {
    return res.status(400).json({ error: 'message 필드를 포함한 JSON 또는 text/plain을 보내주세요.' });
  }
  data.message = incoming.message;
  res.status(200).json({ message: `업데이트된 데이터: ${data.message}` });
});

// DELETE: 메시지 삭제
app.delete('/', (req, res) => {
  data = {};
  res.status(200).json({ message: '데이터가 삭제되었습니다.' });
});

app.listen(PORT, () => {
  console.log(`서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});

