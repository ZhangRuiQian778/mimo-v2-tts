import { useMemo, useState } from 'react';
import { useMimoTts } from '../hooks/useMimoTts';
import {
  assistantHasReadableContent,
  parseStyleText,
  togglePresetInText,
} from '../lib/styleText';
import type { MimoAudioFormat, MimoVoice, TtsRequestSummary } from '../types/mimo';
import { AudioResultCard } from './AudioResultCard';
import { StylePresetChips } from './StylePresetChips';

interface ExampleTemplate {
  title: string;
  description: string;
  assistantText: string;
  userMessage: string;
  voice: MimoVoice;
  format: MimoAudioFormat;
}

const VOICE_OPTIONS: Array<{ label: string; value: MimoVoice }> = [
  { label: 'MiMo-默认', value: 'mimo_default' },
  { label: '中文女声', value: 'default_zh' },
  { label: '英文女声', value: 'default_en' },
];

const FORMAT_OPTIONS: Array<{ label: string; value: MimoAudioFormat }> = [
  { label: 'WAV', value: 'wav' },
  { label: 'MP3', value: 'mp3' },
];

const STYLE_PRESETS = ['开心', '悲伤', '生气', '变快', '变慢', '东北话', '粤语', '悄悄话', '台湾腔', '唱歌'];

const EXAMPLES: ExampleTemplate[] = [
  {
    title: '轻快口播',
    description: '适合欢迎语、轻松播报。',
    assistantText: '<style>开心</style>欢迎使用 MiMo 语音合成工具，接下来请试听一段轻快的示例语音。',
    userMessage: '',
    voice: 'mimo_default',
    format: 'wav',
  },
  {
    title: '方言演绎',
    description: '适合做地域感和人物感表达。',
    assistantText: '<style>东北话</style>哎呀妈呀，今儿这风可真不小，不过咱先别着急，慢慢来。',
    userMessage: '',
    voice: 'default_zh',
    format: 'mp3',
  },
  {
    title: '创意唱段',
    description: '适合快速验证唱歌风格。',
    assistantText: '<style>唱歌</style>今天的灵感刚刚好，把平常的一句话，唱成轻轻飘起来的调。',
    userMessage: '',
    voice: 'mimo_default',
    format: 'wav',
  },
];

const USAGE_NOTES = [
  '真正要合成的文本必须写在 assistant 文本里。',
  '如果要加整体风格，请把 <style>...</style> 放在文本开头。',
  'user 提示词是可选的，只用来补充“怎么念”。',
];

export function TtsWorkbench() {
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [userMessage, setUserMessage] = useState('');
  const [assistantText, setAssistantText] = useState(
    '<style>开心</style>明天就是周五了，真开心！今晚下班以后我想去吃一顿热腾腾的火锅。',
  );
  const [voice, setVoice] = useState<MimoVoice>('mimo_default');
  const [format, setFormat] = useState<MimoAudioFormat>('wav');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [lastSummary, setLastSummary] = useState<TtsRequestSummary | null>(null);

  const { audioUrl, clearResult, detail, error, generate, isLoading, result } = useMimoTts();

  const parsedStyle = useMemo(() => parseStyleText(assistantText), [assistantText]);
  const assistantLength = parsedStyle.body.trim().length;

  const handleToggleStyle = (preset: string) => {
    setAssistantText((current) => togglePresetInText(current, preset));
  };

  const handleApplyExample = (example: ExampleTemplate) => {
    setAssistantText(example.assistantText);
    setUserMessage(example.userMessage);
    setVoice(example.voice);
    setFormat(example.format);
    setValidationError(null);
    setLastSummary(null);
    clearResult();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationError(null);

    if (!apiKey.trim()) {
      setValidationError('请先输入 API Key。');
      return;
    }

    if (!assistantHasReadableContent(assistantText)) {
      setValidationError('assistant 文本不能为空。');
      return;
    }

    const summary: TtsRequestSummary = {
      format,
      voice,
      styles: parsedStyle.styles,
      hasUserMessage: userMessage.trim().length > 0,
    };

    setLastSummary(summary);

    await generate({
      apiKey,
      userMessage,
      assistantMessage: assistantText,
      format,
      voice,
    });
  };

  const singingHint = parsedStyle.styles.includes('唱歌')
    ? '已启用唱歌风格。'
    : '可直接点选风格。';

  return (
    <div className="workbench-stack">
      <section className="panel tool-panel">
        <div className="section-head">
          <h2>开始生成</h2>
          <p>按顺序填写下面几项即可。</p>
        </div>

        <form className="tts-form" onSubmit={handleSubmit}>
          <label className="field">
            <div className="field-row">
              <span className="field-label">API Key</span>
              <span className="field-meta">仅当前页面有效</span>
            </div>
            <div className="input-with-action">
              <input
                className="text-input"
                type={showApiKey ? 'text' : 'password'}
                placeholder="请输入你的 MiMo API Key"
                value={apiKey}
                onChange={(event) => setApiKey(event.target.value)}
              />
              <button
                className="button button-secondary button-compact"
                type="button"
                onClick={() => setShowApiKey((current) => !current)}
              >
                {showApiKey ? '隐藏' : '显示'}
              </button>
            </div>
          </label>

          <label className="field">
            <div className="field-row">
              <span className="field-label">assistant 文本</span>
              <span className="field-meta">正文 {assistantLength} 字</span>
            </div>
            <textarea
              className="text-area text-area-lg"
              placeholder="请把要合成的文本写在这里。"
              value={assistantText}
              onChange={(event) => setAssistantText(event.target.value)}
            />
          </label>

          <div className="field">
            <div className="field-row">
              <span className="field-label">风格</span>
              <span className="field-meta">{singingHint}</span>
            </div>
            <StylePresetChips
              presets={STYLE_PRESETS}
              activeStyles={parsedStyle.styles}
              onToggle={handleToggleStyle}
            />
          </div>

          <div className="inline-fields">
            <div className="field-group">
              <span className="field-label">音色</span>
              <div className="choice-row">
                {VOICE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    className={`choice-button ${voice === option.value ? 'is-selected' : ''}`}
                    type="button"
                    aria-pressed={voice === option.value}
                    onClick={() => setVoice(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">格式</span>
              <div className="choice-row">
                {FORMAT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    className={`choice-button ${format === option.value ? 'is-selected' : ''}`}
                    type="button"
                    aria-pressed={format === option.value}
                    onClick={() => setFormat(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <details className="details-block advanced-details">
            <summary>高级选项（可选）</summary>
            <div className="details-body">
              <label className="field">
                <span className="field-label">user 提示词</span>
                <textarea
                  className="text-area text-area-sm"
                  placeholder="例如：请用更轻快、亲切的语气来念。"
                  value={userMessage}
                  onChange={(event) => setUserMessage(event.target.value)}
                />
              </label>
            </div>
          </details>

          {validationError ? <p className="feedback-text is-error">{validationError}</p> : null}

          <div className="submit-row">
            <button className="button button-primary button-large" type="submit" disabled={isLoading}>
              {isLoading ? '生成中...' : '生成语音'}
            </button>
          </div>
        </form>
      </section>

      <AudioResultCard
        audioUrl={audioUrl}
        fileName={result?.fileName ?? null}
        summary={lastSummary}
        isLoading={isLoading}
        error={error}
        detail={detail}
        onClear={() => {
          clearResult();
          setValidationError(null);
        }}
      />

      <details className="details-block">
        <summary>示例文案</summary>
        <div className="details-body example-list">
          {EXAMPLES.map((example) => (
            <button
              key={example.title}
              className="example-item"
              type="button"
              onClick={() => handleApplyExample(example)}
            >
              <strong>{example.title}</strong>
              <span>{example.description}</span>
            </button>
          ))}
        </div>
      </details>

      <details className="details-block">
        <summary>使用说明</summary>
        <div className="details-body">
          <ul className="notes-list">
            {USAGE_NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </details>

      <details className="details-block">
        <summary>安全说明</summary>
        <div className="details-body info-text">
          <p>这是纯前端工具页，不会托管你的 API Key，也不会写入本地持久化存储。</p>
          <p>当前调用模型为 mimo-v2-tts，音频结果来自 choices[0].message.audio.data。</p>
        </div>
      </details>
    </div>
  );
}
