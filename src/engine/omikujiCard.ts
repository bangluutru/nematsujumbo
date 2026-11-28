import type { NumerologyProfile } from './numerology';
import type { Lang } from '../i18n';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
): number {
  const words = text.includes(' ') ? text.split(' ') : Array.from(text);
  const joiner = text.includes(' ') ? ' ' : '';
  let line = '';
  let currentY = y;
  let count = 0;

  for (const token of words) {
    const testLine = line ? `${line}${joiner}${token}` : token;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      count += 1;
      if (count >= maxLines) {
        ctx.fillText(`${line}…`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = token;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

/**
 * Renders a crisp 1080×1920 (9:16) Washi & Shinkō Omikuji social share card client-side
 * and returns a PNG Data URL ready for instant download or share.
 */
export async function renderOmikujiShareCard(
  profile: NumerologyProfile,
  lang: Lang
): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const displayFont =
    lang === 'ja'
      ? '"Shippori Mincho", "Noto Serif", "Noto Sans JP", serif'
      : '"Noto Serif", "Shippori Mincho", "Be Vietnam Pro", serif';
  const bodyFont =
    lang === 'ja'
      ? '"Noto Sans JP", "Be Vietnam Pro", sans-serif'
      : '"Be Vietnam Pro", "Noto Sans JP", sans-serif';

  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // 1. Warm Washi paper background
  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative Seigaiha header glow
  const grad = ctx.createRadialGradient(W / 2, 340, 40, W / 2, 340, 560);
  grad.addColorStop(0, 'rgba(198, 139, 0, 0.14)');
  grad.addColorStop(1, 'rgba(250, 247, 242, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 920);

  // 2. Outer Torii vermilion & inner gold double seal border
  ctx.strokeStyle = '#C82829';
  ctx.lineWidth = 8;
  ctx.strokeRect(44, 44, W - 88, H - 88);
  ctx.strokeStyle = '#C68B00';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(62, 62, W - 124, H - 124);

  // 3. Header Masthead
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9E1B1C';
  ctx.font = `700 34px ${bodyFont}`;
  const headerSub =
    lang === 'ja'
      ? '年末ジャンボ 2026・開運おみくじ'
      : lang === 'en'
        ? 'NENMATSU JUMBO 2026 · OMIKUJI'
        : 'NENMATSU JUMBO 2026 · QUẺ MAY MẮN';
  ctx.fillText(headerSub, W / 2, 146);

  ctx.fillStyle = '#1A1D21';
  ctx.font = `700 62px ${displayFont}`;
  ctx.fillText('JUMBO ENISHI · ジャンボ縁', W / 2, 224);

  // Hanko Seal badge (大吉)
  ctx.save();
  ctx.translate(W - 175, 195);
  ctx.rotate(-0.08);
  ctx.strokeStyle = '#C82829';
  ctx.fillStyle = 'rgba(252, 235, 236, 0.9)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-52, -52, 104, 104, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#9E1B1C';
  ctx.font = '700 44px "Shippori Mincho", serif';
  ctx.fillText('大吉', 0, 16);
  ctx.restore();

  // 4. Guardian Deity Illustration (framed circle/rounded square)
  const deityImg = await loadImage(profile.deity.image);
  const imgSize = 460;
  const imgX = (W - imgSize) / 2;
  const imgY = 278;

  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = '#DDD4C6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(imgX - 18, imgY - 18, imgSize + 36, imgSize + 36, 36);
  ctx.fill();
  ctx.stroke();

  if (deityImg) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(imgX, imgY, imgSize, imgSize, 26);
    ctx.clip();
    ctx.drawImage(deityImg, imgX, imgY, imgSize, imgSize);
    ctx.restore();
  }

  // Deity Name & Title
  ctx.fillStyle = '#9E1B1C';
  ctx.font = `700 44px ${displayFont}`;
  ctx.fillText(`${profile.deity.name[lang]} (${profile.deity.kanji})`, W / 2, 825);
  ctx.fillStyle = '#4A515B';
  ctx.font = `500 28px ${bodyFont}`;
  ctx.fillText(profile.deity.title[lang], W / 2, 872);

  // 5. Lucky Signature Ticket Box
  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = '#C68B00';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(108, 922, W - 216, 285, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#7A5200';
  ctx.font = `700 26px ${bodyFont}`;
  const ticketLabel =
    lang === 'ja'
      ? `数秘ライフパス ${profile.lifePath} · 運命のラッキー番号（娯楽用）`
      : lang === 'en'
        ? `LIFE PATH ${profile.lifePath} · SIGNATURE LUCKY NUMBER`
        : `SỐ CHỦ ĐẠO ${profile.lifePath} · BỘ SỐ ĐỊNH MỆNH (GIẢI TRÍ)`;
  ctx.fillText(ticketLabel, W / 2, 980);

  ctx.fillStyle = '#C82829';
  ctx.font = '700 78px "JetBrains Mono", "Be Vietnam Pro", monospace';
  ctx.fillText(`${profile.luckyTicket.groupFormatted}  ${profile.luckyTicket.number}`, W / 2, 1086);

  ctx.fillStyle = '#4A515B';
  ctx.font = `600 26px ${bodyFont}`;
  const harmonyLabel =
    lang === 'ja'
      ? `数秘調和スコア: ${profile.harmonyScore}/100 · 2026年個人年: ${profile.personalYear}`
      : lang === 'en'
        ? `Numerology Harmony: ${profile.harmonyScore}/100 · 2026 Personal Year: ${profile.personalYear}`
        : `Điểm hài hòa Thần số: ${profile.harmonyScore}/100 · Năm Cá Nhân 2026: ${profile.personalYear}`;
  ctx.fillText(harmonyLabel, W / 2, 1162);

  // 6. Actionable Counter Strategy + Lucky Day Box
  ctx.fillStyle = '#F2EBE0';
  ctx.beginPath();
  ctx.roundRect(108, 1245, W - 216, 250, 24);
  ctx.fill();

  ctx.fillStyle = '#1A1D21';
  ctx.font = `700 30px ${bodyFont}`;
  const stratHeader =
    lang === 'ja'
      ? `おすすめ購入戦略：${profile.counterStrategy.packNameJa}`
      : lang === 'en'
        ? `Counter Strategy: ${profile.counterStrategy.packNameJa}`
        : `Chiến lược tại quầy: ${profile.counterStrategy.packNameJa}`;
  ctx.fillText(stratHeader, W / 2, 1308);

  ctx.fillStyle = '#9E1B1C';
  ctx.font = `700 30px ${bodyFont}`;
  const dayLine =
    lang === 'ja'
      ? `最強吉日：${profile.counterStrategy.recommendedLuckyDay.date} · おすすめ窓口：${profile.counterStrategy.suggestedWindowNumber}番`
      : lang === 'en'
        ? `Best Day: ${profile.counterStrategy.recommendedLuckyDay.date} · Window #${profile.counterStrategy.suggestedWindowNumber}`
        : `Ngày Vàng: ${profile.counterStrategy.recommendedLuckyDay.date} · Ô cửa gợi ý: Số ${profile.counterStrategy.suggestedWindowNumber}`;
  ctx.fillText(dayLine, W / 2, 1368);

  ctx.fillStyle = '#4A515B';
  ctx.font = `500 26px ${bodyFont}`;
  wrapText(ctx, profile.deity.blessing[lang], W / 2, 1430, W - 280, 38, 2);

  // 7. Blessing / Entertainment Disclaimer & Watermark
  ctx.fillStyle = '#656D78';
  ctx.font = `500 22px ${bodyFont}`;
  const disclaimer =
    lang === 'ja'
      ? '※娯楽・文化体験用。宝くじ全券の1等当選確率は等しく1/20,000,000です。'
      : lang === 'en'
        ? '*For entertainment only. Every Nenmatsu Jumbo ticket has equal 1-in-20,000,000 odds.'
        : '*Ứng dụng giải trí — mọi tờ vé Nenmatsu Jumbo đều có xác suất trúng 1等 ngang nhau (1/20.000.000).';
  ctx.fillText(disclaimer, W / 2, 1685);

  // Watermark pill
  ctx.fillStyle = '#1A1D21';
  ctx.beginPath();
  ctx.roundRect(W / 2 - 220, 1740, 440, 68, 34);
  ctx.fill();
  ctx.fillStyle = '#FFFDF9';
  ctx.font = '700 28px "JetBrains Mono", monospace';
  ctx.fillText('jumbo.chottoday.com', W / 2, 1785);

  return canvas.toDataURL('image/png');
}
