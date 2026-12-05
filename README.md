# LearningDuo

Figma 커뮤니티 파일 **Duolingo – Unofficial Design Language**를 그대로 코드로 옮긴 디자인 시스템이 들어 있는 React + TypeScript (Vite) 프로젝트입니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173 에서 디자인 시스템 쇼케이스가 열립니다
npm run build
```

## 폴더 구조

```
src/
├─ design-system/
│  ├─ tokens/
│  │  ├─ tokens.css       # 모든 디자인 토큰 (CSS 변수)
│  │  ├─ typography.css   # H-1…H-8, B-1…B-7 텍스트 스타일 (.ds-text-h1 등)
│  │  ├─ tokens.json      # 같은 값을 JSON으로
│  │  └─ index.ts         # JS/TS에서 import 해서 쓰기
│  └─ components/         # 피그마 Components ❖ 페이지의 컴포넌트
├─ assets/                # 피그마에서 받은 아이콘·국기·일러스트
├─ App.tsx                # 쇼케이스(데모) 화면
└─ showcase.css           # 쇼케이스 전용 스타일
```

## 토큰 (Figma 변수 → CSS 변수)

| Figma | CSS 변수 예시 |
| --- | --- |
| `COLORS/Feather green/600` | `--color-feather-green-600` (#58cc02, 메인 초록) |
| `COLORS/macaw/500` | `--color-macaw-500` (#1cb0f6, 파랑) |
| `COLORS/<팔레트>/Alpha/10, 50` | `--color-<팔레트>-alpha-10`, `-alpha-50` |
| `COLORS/error·warning·success` | `--color-error-100` … |
| `SPACING/spacing-0…10` | `--spacing-0` (2px) … `--spacing-10` (56px) |
| `RADIUS/radius-*` | `--radius-1` (2px) … `--radius-7` (16px), `--radius-full` |
| `STROKE/stroke-0…3` | `--stroke-0` (1px) … `--stroke-3` (6px) |
| `Global Tokens/E0…E11`, Diffusion | `--shadow-e0` … `--shadow-e11`, `--shadow-soft-diffusion` |
| `Global Tokens/Headings·Body` | `.ds-text-h1` … `.ds-text-h8`, `.ds-text-b1` … `.ds-text-b7` |

팔레트: Feather green, Mask green, Macaw, Cardinal, Bee, Fox, Beetle, Humpback, Neutral (각 100–1000 + 알파 2종).
의미 기반 별칭(`--color-primary`, `--color-text-secondary`, `--color-border` 등)도 `tokens.css` 아래쪽에 있습니다.

## 컴포넌트

```tsx
import { Button, TopNavProgress, LanguageOption } from './design-system/components';
```

| 컴포넌트 | 피그마 이름 | 주요 props |
| --- | --- | --- |
| `Button` | Button layout | `variant`: `primary` · `secondary` · `outline` · `icon`, `icon`, `fullWidth` |
| `ButtonFooter` | Button layout / with frame | 구분선이 있는 하단 버튼 영역 |
| `TopNavProgress`, `ProgressBar` | Top Nav bar (progress) | `type`: `back` · `close`, `progress` (0–100) |
| `LanguageOption` | List items | `label`, `flagSrc`, `selected` |
| `BottomNavBar` | Bottom nav bar | `active`: `home` · `profile` …, `onChange` |
| `StatCard` | cards | `iconSrc`, `value`, `label` |
| `SectionHeader` | Section | `eyebrow`, `title`, `onGuidebook` |
| `CategoryCard`, `CategoryGrid` | Categories | `illustrationSrc`, `label`, `selected` |
| `DuoSpeech` | Duo voice | 말풍선 내용(children) |
| `ProfileHeader` | Social cards | `name`, `username`, `joined`, `following`, `followers` … |

## 참고

- **폰트**: 본문은 Google Fonts의 **Nunito**를 씁니다. 피그마의 일부 스타일(H-6, B-2, B-4, 버튼)은 듀오링고 전용 폰트 **Feather**인데 공개 폰트가 아니라서, 폰트 파일이 있으면 `@font-face`로 `Feather`를 등록하면 자동으로 적용되고 없으면 Nunito로 대체됩니다.
- 이 디자인 언어는 듀오링고 비공식 커뮤니티 자료입니다. 듀오 캐릭터와 일러스트는 듀오링고의 자산이므로 수업·포트폴리오용 프로토타입 범위에서 쓰는 걸 권장합니다.
