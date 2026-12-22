# 노을 질주

키보드로만 달리는 3D 레이싱. https://jaycestart.github.io/noeul-racing/

트랙 4개, 스포츠카 5대, 차고 강화, 단판·그랑프리·타임 어택, 한 화면 2인, 온라인 대결(방 번호).

## 조작

| | 혼자·온라인 | 2인: 1P | 2인: 2P |
|---|---|---|---|
| 가속 / 브레이크 | ↑ ↓ 또는 W S | W S | ↑ ↓ |
| 방향 | ← → 또는 A D | A D | ← → |
| 드리프트 | Space | Space | . 또는 오른쪽 Ctrl |
| 니트로 | Shift 또는 X | 왼쪽 Shift 또는 F | 오른쪽 Shift 또는 / |
| 길로 돌아오기 | R | R | , |

C 시점, Esc 멈춤.

## 만들기

`src/*.js` 를 고친 뒤 `node build.mjs` 로 `index.html` 한 파일을 만든다. `index.html` 은 직접 고치지 않는다.

- `node tools/sim.mjs` 화면 없이 물리·AI 시험
- `node tools/shot.mjs 장면.mjs shots 1500 1000` 화면 시험 (`HEAD=1` 이면 실제 창)
- `node tools/net.mjs tools/s_net.mjs shots 2` 온라인 두 사람 시험

three.js(MIT), PeerJS(MIT) 를 쓴다. `vendor/` 에 라이선스가 있다.
