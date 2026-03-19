import { useCallback, useEffect, useRef, useState } from 'react';
import { MimoApiError, requestMimoTts } from '../lib/mimo';
import type { MimoTtsRequestInput, MimoTtsResult } from '../types/mimo';

interface UseMimoTtsState {
  isLoading: boolean;
  audioUrl: string | null;
  result: MimoTtsResult | null;
  error: string | null;
  detail: string | null;
}

export function useMimoTts() {
  const [state, setState] = useState<UseMimoTtsState>({
    isLoading: false,
    audioUrl: null,
    result: null,
    error: null,
    detail: null,
  });

  const urlRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const clearResult = useCallback(() => {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }

    setState((current) => ({
      ...current,
      audioUrl: null,
      result: null,
      error: null,
      detail: null,
      isLoading: false,
    }));
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
      }
    };
  }, []);

  const generate = useCallback(async (input: Omit<MimoTtsRequestInput, 'signal'>) => {
    abortRef.current?.abort();

    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setState({
      isLoading: true,
      audioUrl: null,
      result: null,
      error: null,
      detail: null,
    });

    try {
      const result = await requestMimoTts({
        ...input,
        signal: controller.signal,
      });
      const audioUrl = URL.createObjectURL(result.blob);
      urlRef.current = audioUrl;

      setState({
        isLoading: false,
        audioUrl,
        result,
        error: null,
        detail: null,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }

      if (error instanceof MimoApiError) {
        setState({
          isLoading: false,
          audioUrl: null,
          result: null,
          error: error.message,
          detail: error.detail ?? null,
        });
        return;
      }

      setState({
        isLoading: false,
        audioUrl: null,
        result: null,
        error: '请求失败，请检查网络连接后重试。',
        detail: error instanceof Error ? error.message : null,
      });
    }
  }, []);

  return {
    ...state,
    generate,
    clearResult,
  };
}
