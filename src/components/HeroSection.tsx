export function HeroSection() {
  return (
    <section className="hero-section">
      <p className="hero-kicker">MiMo TTS</p>
      <h1>文本转语音工具</h1>
      <p className="hero-description">输入 assistant 文本，选择音色和格式，直接生成、试听和下载。</p>
      <p className="hero-note">纯前端调用，API Key 仅保存在当前页面内存中，刷新后清空。</p>
    </section>
  );
}
