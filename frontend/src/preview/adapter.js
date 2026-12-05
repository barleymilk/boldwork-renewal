const customer = {
  id: 1, name: '샘플 고객', phone: '010-0000-0000',
  birthday: '950101', email: 'customer@example.com', gender: '모름',
  memo: '디자인 확인용 샘플입니다. 실제 고객 정보가 아닙니다.',
};
const keywords = [['배송', 5, 100], ['주소', 3, 50], ['변경', 2, 100]];
const conversation = {
  audio_file: '/sample_audio/sample_audio.mp3',
  consultant_name: '샘플 상담사', customer_name: customer.name,
  messages: [
    { role: 'SPEAKER 1', text: '안녕하세요. 어떤 문의를 도와드릴까요?', timestamp: '0:00:00' },
    { role: 'SPEAKER 2', text: '주문한 상품의 배송 주소를 변경하고 싶어요.', timestamp: '0:00:05' },
    { role: 'SPEAKER 1', text: '배송 전 상품인지 확인한 뒤 주소 변경을 도와드리겠습니다.', timestamp: '0:00:10' },
  ],
  summary: '고객이 배송 주소 변경을 요청했고, 상담사는 배송 상태를 확인한 후 변경을 안내했습니다. (화면 확인용 샘플)',
  keywords, whole_keywords: keywords.map(([word, count]) => [word, count]),
  badwords: 0, favorable_tone_score: 0.7, speech_participation_score: 80,
  sentiment: { speaker1_score: 10, speaker2_score: 5, sentiment_score: 87, conversation_sentiment: '양호' },
  previous_sentiment: [],
};

// Local read-only fixtures. Never send requests or simulate persisted writes.
export async function previewAdapter(config) {
  const url = new URL(config.url, 'http://preview.local');
  const path = url.pathname.replace(/\/$/, '');
  let data;
  if ((config.method || 'get').toLowerCase() === 'get') {
    if (path === '/check') {
      data = { totalPage: 1, data: [{ conversation_id: 1, customer_id: 1,
        customer_name: customer.name, customer_phone: customer.phone,
        creation_time: '2023-10-12T12:34:00', keyword: '배송위치' }] };
    } else if (/^\/check\/\d+$/.test(path)) {
      data = { data: conversation };
    } else if (path === '/info') {
      data = { totalPage: 1, data: [{ customer_id: 1, customer_name: customer.name, customer_phone: customer.phone }] };
    } else if (/^\/info\/\d+$/.test(path)) {
      data = { data: customer };
    } else if (path === '/mypage') {
      data = { data: { id: 1, email: 'consultant@example.com', name: '샘플 상담사',
        phone: '010-0000-0000', birthday: '950101', password: '' } };
    }
  }
  if (!data) {
    const error = new Error('미리보기에서는 조회만 가능합니다. 실제 로그인·저장·분석에는 백엔드가 필요합니다.');
    error.config = config;
    error.response = { status: 503, data: { detail: error.message }, config };
    throw error;
  }
  return { data: { message: '화면 확인용 샘플 데이터입니다.', ...data },
    status: 200, statusText: 'OK', headers: {}, config };
}
