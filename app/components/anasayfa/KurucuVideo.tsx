import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/ArrowCounterClockwise";
import { PhoneIcon } from "@phosphor-icons/react/Phone";
import { PlayIcon } from "@phosphor-icons/react/Play";
import { useRef, useState } from "react";
import { Bolum } from "~/components/Bolum.tsx";
import { Buton, MetinLink } from "~/components/Buton.tsx";
import { Etiket } from "~/components/Etiket.tsx";
import { Ikon } from "~/components/Ikon.tsx";
import { WhatsAppGlyph } from "~/components/WhatsApp.tsx";
import { useAnasayfa } from "~/i18n/anasayfa.ts";
import { usePaths, useT } from "~/i18n/index.ts";
import { TEL_HREF, waHref } from "~/lib/iletisim.ts";
import { bayilikYolu } from "~/lib/rotalar.ts";
import s from "./KurucuVideo.module.css";

// Dikey (9:16) tanıtım videosu. preload="none": sayfa açılışında video indirilmez, yalnız kapak görseli yüklenir.
export const KURUCU_VIDEO = {
  src: "/video/kurucu.mp4",
  kapak: "/video/kurucu-kapak.webp",
  sure: "0:28",
} as const;

export function KurucuVideo() {
  const m = useAnasayfa().video;
  const t = useT();
  const { dil, yol } = usePaths();
  const ref = useRef<HTMLVideoElement>(null);
  // kapak: henüz başlamadı; oynuyor: denetimler açık; bitti: kapanış ekranı (iletişim + yeniden izle).
  const [durum, setDurum] = useState<"kapak" | "oynuyor" | "bitti">("kapak");
  const yenidenRef = useRef<HTMLButtonElement>(null);

  const oynat = (bastan: boolean) => {
    setDurum("oynuyor");
    const v = ref.current;
    if (!v) return;
    if (bastan) v.currentTime = 0;
    v.focus();
    void v.play().catch(() => {
      // Tarayıcı oynatmayı reddederse denetimler açık kalır; kullanıcı oradan başlatır.
    });
  };

  const bitti = () => {
    // Tam ekrandaysa çıkılır; yoksa kapanış ekranı görünmez.
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    setDurum("bitti");
    requestAnimationFrame(() => yenidenRef.current?.focus({ preventScroll: true }));
  };

  return (
    <Bolum baslikId="video-baslik">
      <div className={s.izgara}>
        <div className={s.ust}>
          <Etiket>{m.etiket}</Etiket>
          <h2 id="video-baslik">{m.baslik}</h2>
          <p className={s.giris}>{m.giris}</p>
        </div>
        <figure className={s.cerceve}>
          <div className={s.ekran}>
            <video
              ref={ref}
              className={s.video}
              src={KURUCU_VIDEO.src}
              poster={KURUCU_VIDEO.kapak}
              preload="none"
              playsInline
              controls={durum === "oynuyor"}
              aria-label={m.videoEtiketi}
              onPlay={() => setDurum("oynuyor")}
              onEnded={bitti}
            />
            {durum === "kapak" ? (
              <button type="button" className={s.oynat} onClick={() => oynat(false)}>
                <span className={s.daire}>
                  <Ikon ikon={PlayIcon} className={s.ucgen} />
                </span>
                <span className={s.oynatMetin}>
                  {m.izle}
                  <span className={s.sure}>{KURUCU_VIDEO.sure}</span>
                </span>
                <span className="sr">{m.videoEtiketi}</span>
              </button>
            ) : null}
            {durum === "bitti" ? (
              <div className={s.son} role="group" aria-labelledby="video-son-baslik">
                <p id="video-son-baslik" className={s.sonBaslik}>
                  {m.son.baslik}
                </p>
                <div className={s.sonDugmeler}>
                  <a className={s.sonDugme} href={TEL_HREF}>
                    <span className={s.sonDaire}>
                      <Ikon ikon={PhoneIcon} className={s.sonSimge} />
                    </span>
                    <span>{m.son.ara}</span>
                  </a>
                  <a className={s.sonDugme} href={waHref(t)} target="_blank" rel="noopener noreferrer">
                    <span className={`${s.sonDaire} ${s.wa}`}>
                      <WhatsAppGlyph className={s.sonSimge} />
                    </span>
                    <span>WhatsApp</span>
                    <span className="sr">{t.genel.yeniSekme}</span>
                  </a>
                </div>
                <button ref={yenidenRef} type="button" className={s.yeniden} onClick={() => oynat(true)}>
                  <Ikon ikon={ArrowCounterClockwiseIcon} />
                  <span>{m.son.yeniden}</span>
                </button>
              </div>
            ) : null}
          </div>
          <figcaption className={s.altyazi}>{m.altyazi}</figcaption>
        </figure>
        <div className={s.alt}>
          <ol className={s.konular}>
            {m.konular.map((k, i) => (
              <li key={k}>
                <span className={s.no} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{k}</span>
              </li>
            ))}
          </ol>
          <div className={s.eylemler}>
            <Buton to={bayilikYolu(dil)} varyant="kara">
              {t.nav.bayilik}
            </Buton>
            <MetinLink to={yol("iletisim")}>{m.iletisim}</MetinLink>
          </div>
        </div>
      </div>
    </Bolum>
  );
}
