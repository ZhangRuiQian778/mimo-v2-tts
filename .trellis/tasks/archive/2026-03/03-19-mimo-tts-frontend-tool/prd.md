# MiMo TTS Frontend Tool

## Goal
Build a pure frontend Text-to-Speech tool based on React + Vite + TypeScript.
The page should visually reference the provided dark landing-page screenshot while prioritizing a usable MVP tool experience.

## Requirements
- Initialize a frontend project with React + Vite + TypeScript.
- Build a single-page dark-themed UI with hero section, TTS tool area, result area, and usage notes.
- Allow users to enter their own MiMo API Key in the browser.
- Let users input optional user message and required assistant synthesis text.
- Support built-in voices: mimo_default, default_zh, default_eh.
- Support output formats: wav and mp3.
- Support style insertion using <style>...</style> at the beginning of assistant text.
- Provide quick style presets such as 开心、悲伤、生气、变快、变慢、东北话、粤语、悄悄话、台湾腔、唱歌.
- Call POST https://api.xiaomimimo.com/v1/chat/completions with model mimo-v2-tts.
- Decode base64 audio from completion.choices[0].message.audio.data and enable playback + download.
- Show loading, success, empty, and error states.
- Keep the implementation frontend-only; do not add a backend proxy.

## Acceptance Criteria
- [ ] Project can install and run locally with Vite.
- [ ] User can input API Key, assistant text, choose voice/format, and generate audio.
- [ ] Generated audio can be played in-browser and downloaded.
- [ ] Empty API Key or empty assistant text blocks submission with clear validation.
- [ ] Error responses such as 401/403/429/500/503 show understandable messages.
- [ ] The UI follows a dark aesthetic and resembles the provided reference direction.
- [ ] The project includes documentation for local setup and usage.
- [ ] Frontend spec docs are updated to reflect the real stack and patterns introduced in this task.

## Technical Notes
- Use React functional components and TypeScript.
- Use local component/state hook management only; no global state library.
- Use fetch for API calls.
- Default model is fixed to mimo-v2-tts.
- Request body must place synthesis text in the assistant role message.
- Voice "唱歌" requires the assistant content to begin with <style>唱歌</style>.
- The repository currently has no frontend code, so this task establishes the initial frontend conventions.
