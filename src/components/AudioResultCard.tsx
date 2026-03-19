import type { TtsRequestSummary } from '../types/mimo';

interface AudioResultCardProps {
  audioUrl: string | null;
  fileName: string | null;
  summary: TtsRequestSummary | null;
  isLoading: boolean;
  error: string | null;
  detail: string | null;
  onClear: () => void;
}

const voiceLabelMap: Record<TtsRequestSummary['voice'], string> = {
  mimo_default: 'MiMo-默认',
  default_zh: 'MiMo-中文女声',
  default_en: 'MiMo-英文女声',
};

function buildSummaryText(summary: TtsRequestSummary | null): string | null {
  if (!summary) {
    return null;
  }

  const parts = [voiceLabelMap[summary.voice], summary.format.toUpperCase()];

  if (summary.styles.length > 0) {
    parts.push(summary.styles.join(' / '));
  }

  if (summary.hasUserMessage) {
    parts.push('含 user 提示词');
  }

  return parts.join(' · ');
}

export function AudioResultCard({
  audioUrl,
  fileName,
  summary,
  isLoading,
  error,
  detail,
  onClear,
}: AudioResultCardProps) {
  const summaryText = buildSummaryText(summary);
  const showClear = Boolean(audioUrl || error);

  return (
    <section className="panel result-panel">
      <div className="section-head section-head-inline">
        <div>
          <h2>音频结果</h2>
          <p>生成后的音频会显示在这里。</p>
        </div>
        {showClear ? (
          <button className="text-button" type="button" onClick={onClear}>
            清空
          </button>
        ) : null}
      </div>

      {isLoading ? (
        <div className="state-card">
          <strong>正在生成...</strong>
          <p>请稍候，MiMo 正在处理文本。</p>
        </div>
      ) : null}

      {!isLoading && error ? (
        <div className="state-card is-error">
          <strong>生成失败</strong>
          <p>{error}</p>
          {detail ? <p className="state-detail">{detail}</p> : null}
        </div>
      ) : null}

      {!isLoading && !error && audioUrl ? (
        <div className="result-body">
          <audio controls src={audioUrl} className="audio-player" />

          <div className="result-actions">
            <a className="button button-primary" href={audioUrl} download={fileName ?? 'mimo-tts-audio.wav'}>
              下载音频
            </a>
            {fileName ? <span className="result-file">{fileName}</span> : null}
          </div>

          {summaryText ? <p className="result-meta">{summaryText}</p> : null}
        </div>
      ) : null}

      {!isLoading && !error && !audioUrl ? (
        <div className="state-card is-empty">
          <strong>还没有结果</strong>
          <p>填写文本并点击“生成语音”后，这里会出现播放器和下载按钮。</p>
        </div>
      ) : null}
    </section>
  );
}
