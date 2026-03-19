export type MimoAudioFormat = 'wav' | 'mp3';

export type MimoVoice = 'mimo_default' | 'default_zh' | 'default_en';

export interface MimoMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface MimoTtsRequestInput {
  apiKey: string;
  userMessage?: string;
  assistantMessage: string;
  format: MimoAudioFormat;
  voice: MimoVoice;
  signal?: AbortSignal;
}

export interface MimoAudioResponse {
  data?: string;
}

export interface MimoChoiceMessage {
  audio?: MimoAudioResponse;
}

export interface MimoChoice {
  message?: MimoChoiceMessage;
}

export interface MimoErrorPayload {
  error?: {
    message?: string;
  };
  message?: string;
}

export interface MimoChatCompletionResponse extends MimoErrorPayload {
  choices?: MimoChoice[];
}

export interface MimoTtsResult {
  blob: Blob;
  mimeType: string;
  fileName: string;
  raw: MimoChatCompletionResponse;
}

export interface TtsRequestSummary {
  format: MimoAudioFormat;
  voice: MimoVoice;
  styles: string[];
  hasUserMessage: boolean;
}
