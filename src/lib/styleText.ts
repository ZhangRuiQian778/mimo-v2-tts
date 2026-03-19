const STYLE_TAG_PATTERN = /^\s*<style>(.*?)<\/style>/is;
const STYLE_TOKEN_SPLIT_PATTERN = /[\s,，、|/]+/;

export interface ParsedStyleText {
  styles: string[];
  body: string;
}

function uniq(values: string[]): string[] {
  return Array.from(new Set(values));
}

export function parseStyleText(text: string): ParsedStyleText {
  const match = text.match(STYLE_TAG_PATTERN);

  if (!match) {
    return {
      styles: [],
      body: text,
    };
  }

  const styles = match[1]
    .split(STYLE_TOKEN_SPLIT_PATTERN)
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    styles: uniq(styles),
    body: text.replace(STYLE_TAG_PATTERN, '').trimStart(),
  };
}

export function buildStyleText(body: string, styles: string[]): string {
  const cleanBody = body.trimStart();
  const cleanStyles = uniq(styles.map((item) => item.trim()).filter(Boolean));

  if (cleanStyles.length === 0) {
    return cleanBody;
  }

  return `<style>${cleanStyles.join(' ')}</style>${cleanBody}`;
}

export function togglePresetInText(text: string, preset: string): string {
  const { styles, body } = parseStyleText(text);

  if (preset === '唱歌') {
    return styles.includes('唱歌') ? body : buildStyleText(body, ['唱歌']);
  }

  const nextStyles = styles.filter((item) => item !== '唱歌');
  const hasPreset = nextStyles.includes(preset);

  return buildStyleText(
    body,
    hasPreset ? nextStyles.filter((item) => item !== preset) : [...nextStyles, preset],
  );
}

export function assistantHasReadableContent(text: string): boolean {
  const { body } = parseStyleText(text);
  return body.trim().length > 0;
}
