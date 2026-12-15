# kids-concept-book

An agent skill that turns a list of ideas into an interactive picture-book for children aged 4 to 8.
Each lesson is one loop: **guess what happens → watch it in a 3D scene you can turn → learn the real name of the idea → one everyday habit**.
Every book is a single HTML file that runs on a phone or a tablet with no install and no account.

Made by a parent who is not a developer, with Claude Code, for their own children. 21 books are already in daily use:

| Book series | Live |
|---|---|
| Physics Playground (물리 놀이터), 10 books x 12 lessons | https://dung2me.github.io/physics-playground/ |
| Mind Playground (마음 놀이터): philosophy and ethics as short 3D stories | https://dung2me.github.io/mind-playground/ |
| Bio Playground (생물물리 놀이터): DNA and cells as zoomable 3D loops | https://dung2me.github.io/bio-playground/ |
| Quantum Playground (양자물리 놀이터) | https://dung2me.github.io/quantum-playground/ |

The books are in Korean. The skill itself works for any language: ask the agent to write the lessons in yours.

## Install (Claude Code)

```
/plugin marketplace add dung2me/kids-concept-book
/plugin install kids-concept-book@dung2me-kids
```

Then ask, for example: "Make a 12-lesson physics picture-book for a 6-year-old about floating and sinking."

Other agents that read `SKILL.md` files (for example Codex) can use `skills/kids-concept-book/` directly: copy the folder into the agent's skills directory.

## What is inside

- `skills/kids-concept-book/SKILL.md`: the rules the agent follows (fixed page format, quiz rules for young children, how to verify on a phone before publishing).
- `assets/template-book.html`: a complete book to copy. Change only the `LESSONS` array and the `SCENES` functions.
- `assets/video-engine/`: the "watch, pause, slow down, zoom" engine for things too small to see (molecules, atoms), with 8 example books of lesson sources and the build script.
- `assets/sfx.html`: button sounds made with Web Audio (no files).
- `scripts/add_home_button.py`: adds a "back to playground" button when the books run inside a home-screen web app.

## Design rules that came from a real child

- Three answer choices, each a short sentence a 7-year-old would say out loud, similar length, random order; the right answer is never the longest one.
- Hard words appear only on the final name card and in the small "for adults" box.
- Open questions in ethics stay open: the book says what Mencius or Xunzi said, then asks "What do you think?" without a right answer.
- One object carries the whole lesson from everyday life to the science picture, so the child does not lose the thread.

## License

MIT (`LICENSE`). The template embeds three.js r158 (MIT); see `THIRD_PARTY_NOTICES.md`.

---

**한국어 요약**: 아이에게 개념을 가르치는 3D 그림책(HTML 한 파일)을 AI 코딩 도구로 만드는 스킬입니다. 예측 → 3D 장면 → 진짜 이름 → 생활 습관 순서로 한 레슨이 진행됩니다. 위 설치 명령 두 줄이면 Claude Code에서 쓸 수 있습니다.
