# 노을 질주

키보드나 손가락(모바일 모드)으로 달리는 3D 레이싱. https://jaycestart.github.io/noeul-racing/

트랙 10개, 스포츠카 10대와 오토바이 4대, 차고 강화, 특수 부품 12가지, 단판·그랑프리(컵 3개)·타임 어택, 연습장(직선 8, 코너 10, 끝없는 드라이브), 한 화면 2인, 온라인 대결(방 번호, 여덟 명까지).

## 조작

| | 혼자·온라인 | 2인: 1P | 2인: 2P |
|---|---|---|---|
| 가속 / 브레이크 | ↑ ↓ 또는 W S | W S | ↑ ↓ |
| 방향 | ← → 또는 A D | A D | ← → |
| 드리프트 | Space | Space | . 또는 오른쪽 Ctrl |
| 니트로 | Shift 또는 X | 왼쪽 Shift 또는 F | 오른쪽 Shift 또는 / |
| 길로 돌아오기 | R | R | , |

C 시점, Esc 멈춤, G 코너 안내선, Backspace 연습 맵 처음부터, T 자동 운전(드라이브). 모바일 모드는 설정에서 켠다.

## 만들기

`src/*.js` 를 고친 뒤 `node build.mjs` 로 `index.html` 한 파일을 만든다. `index.html` 은 직접 고치지 않는다.

- `node tools/sim.mjs` 화면 없이 물리·AI 시험
- `node tools/sim_prac.mjs` 연습 맵 주파, `node tools/sim_touch.mjs` 운전 도우미(모바일), `node tools/sim_key.mjs` 사람처럼 키로 모는 봇(물리를 고치면 꼭)
- `node tools/shot.mjs 장면.mjs shots 1500 1000` 화면 시험 (`HEAD=1` 이면 실제 창)
- `node tools/net.mjs tools/s_net.mjs shots 2` 온라인 두 사람 시험, 여러 명은 `tools/s_many.mjs shots 4`

three.js(MIT), PeerJS(MIT) 를 쓴다. `vendor/` 에 라이선스가 있다.
