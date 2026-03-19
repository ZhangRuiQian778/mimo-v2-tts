import type {
  MimoAudioFormat,
  MimoChatCompletionResponse,
  MimoTtsRequestInput,
  MimoTtsResult,
} from '../types/mimo';

const MIMO_TTS_ENDPOINT = 'https://api.xiaomimimo.com/v1/chat/completions';

const MIME_TYPE_MAP: Record<MimoAudioFormat, string> = {
  wav: 'audio/wav',
  mp3: 'audio/mpeg',
};

export class MimoApiError extends Error {
  status?: number;
  detail?: string;

  constructor(message: string, options?: { status?: number; detail?: string }) {
    super(message);
    this.name = 'MimoApiError';
    this.status = options?.status;
    this.detail = options?.detail;
  }
}

function decodeBase64Audio(data: string): ArrayBuffer {
  const binaryString = window.atob(data);
  const buffer = new ArrayBuffer(binaryString.length);
  const bytes = new Uint8Array(buffer);

  for (let i = 0; i < binaryString.length; i += 1) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  return buffer;
}

function getApiErrorMessage(status: number, detail?: string): string {
  switch (status) {
    case 400:
      return detail || '请求参数有误，请检查 assistant 文本、音色或格式设置。';
    case 401:
      return 'API Key 无效，或请求头格式不正确。';
    case 402:
      return '账号余额不足，请先充值后再发起语音合成。';
    case 403:
      return '当前账号或地区暂不可访问该服务，请检查权限或更换 Key。';
    case 421:
      return '输入内容触发安全审核，请调整文本后重试。';
    case 429:
      return '请求过于频繁，请稍后再试。';
    case 500:
      return 'MiMo 服务内部异常，请稍后重试。';
    case 503:
      return 'MiMo 服务当前负载较高，请稍后重试。';
    default:
      return detail || '调用 MiMo TTS 接口失败，请稍后重试。';
  }
}

function readAudioBase64(payload: MimoChatCompletionResponse): string {
  const audioBase64 = payload.choices?.[0]?.message?.audio?.data;

  if (!audioBase64) {
    throw new MimoApiError('接口返回中缺少音频数据，请确认模型和参数是否正确。');
  }

  return audioBase64;
}

export async function requestMimoTts(input: MimoTtsRequestInput): Promise<MimoTtsResult> {
  const payload = {
    model: 'mimo-v2-tts',
    messages: [
      ...(input.userMessage?.trim()
        ? [{ role: 'user' as const, content: input.userMessage.trim() }]
        : []),
      { role: 'assistant' as const, content: input.assistantMessage.trim() },
    ],
    audio: {
      format: input.format,
      voice: input.voice,
    },
  };

  const response = await fetch(MIMO_TTS_ENDPOINT, {
    method: 'POST',
    headers: {
      'api-key': input.apiKey.trim(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal: input.signal,
  });

  const payloadJson = (await response
    .json()
    .catch(() => null)) as MimoChatCompletionResponse | null;

  if (!response.ok) {
    const detail = payloadJson?.error?.message || payloadJson?.message;
    throw new MimoApiError(getApiErrorMessage(response.status, detail), {
      status: response.status,
      detail,
    });
  }

  if (!payloadJson) {
    throw new MimoApiError('接口返回为空，无法解析音频结果。');
  }

  const audioBase64 = readAudioBase64(payloadJson);
  const mimeType = MIME_TYPE_MAP[input.format];
  const audioBytes = decodeBase64Audio(audioBase64);
  const blob = new Blob([audioBytes], { type: mimeType });

  return {
    blob,
    mimeType,
    fileName: `mimo-tts-${Date.now()}.${input.format}`,
    raw: payloadJson,
  };
}
