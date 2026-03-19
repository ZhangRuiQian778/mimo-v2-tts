# MiMo TTS Frontend Tool

一个基于 **React + Vite + TypeScript** 的纯前端 Text-to-Speech 工具页，用于调用 **MiMo `mimo-v2-tts`** 模型完成文本转语音。

## 功能特性

- 纯前端实现，无后端代理
- 用户手动输入自己的 MiMo API Key
- 支持 `mimo-v2-tts` 模型调用
- 支持预置音色：`mimo_default` / `default_zh` / `default_en`
- 支持输出格式：`wav` / `mp3`
- 支持通过 `<style>...</style>` 快捷设置整体发音风格
- 支持试听、下载、错误提示和基础响应式布局

## 本地运行

```bash
npm install
npm run dev
```

默认开发地址：`http://localhost:5173`

## 构建与检查

```bash
npm run lint
npm run typecheck
npm run build
```

## 使用说明

1. 打开页面并输入你自己的 MiMo API Key
2. 可选填写 `user` 提示词，用于补充语气或目标
3. 在 `assistant` 文本框中输入真正要合成的文本
4. 选择音色与输出格式
5. 点击“生成语音”
6. 在结果区试听或下载生成的音频

## 接口约束

当前实现基于以下文档规则：

- 接口地址：`POST https://api.xiaomimimo.com/v1/chat/completions`
- 模型固定：`mimo-v2-tts`
- 待合成文本必须位于 `assistant` 角色消息中
- 音频数据从 `completion.choices[0].message.audio.data` 中读取并进行 base64 解码
- 如需唱歌风格，请确保文本以 `<style>唱歌</style>` 开头

## 安全说明

本项目不会在代码中保存平台 API Key，也不会写入本地持久化存储。
输入的 API Key 只保存在当前页面运行时内存中，刷新后会清空。

## 常见错误

- `401`：API Key 无效，或请求头格式不正确
- `402`：账号余额不足，需要先充值后再发起语音合成
- `421`：输入内容可能触发安全审核，需要调整文本
- `429`：请求过于频繁，请稍后再试
