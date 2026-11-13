import { BuildingsIcon } from "@phosphor-icons/react/Buildings";
import { CalendarCheckIcon } from "@phosphor-icons/react/CalendarCheck";
import { HandHeartIcon } from "@phosphor-icons/react/HandHeart";
import { HandsPrayingIcon } from "@phosphor-icons/react/HandsPraying";
import { UsersThreeIcon } from "@phosphor-icons/react/UsersThree";
import { galeriGorseli } from "~/components/anasayfa/yardimci.ts";
import { Bolum } from "~/components/Bolum.tsx";
import { Buton } from "~/components/Buton.tsx";
import { Gorsel } from "~/components/Gorsel.tsx";
import { Ikon } from "~/components/Ikon.tsx";
import { usePaths } from "~/i18n/index.ts";
import { useKurumsal } from "~/i18n/kurumsal.ts";
import { CATERING_CAPASI, teklifYolu } from "~/lib/rotalar.ts";
import s from "./Catering.module.css";

const ALANLAR = [
  { anahtar: "gun", ikon: UsersThreeIcon },
  { anahtar: "mevlut", ikon: HandsPrayingIcon },
  { anahtar: "cenaze", ikon: HandHeartIcon },
  { anahtar: "kurumsal", ikon: BuildingsIcon },
  { anahtar: "organizasyon", ikon: CalendarCheckIcon },
] as const;

export function Catering() {
  const m = useKurumsal().catering;
  const { dil } = usePaths();
  return (
    <Bolum id={CATERING_CAPASI} baslikId="catering-baslik">
      <div className={s.izgara}>
        <div className={s.metin}>
          <h2 id="catering-baslik">{m.baslik}</h2>
          <p className={s.paragraf}>{m.metin}</p>
          <h3 className="sr">{m.alanlarBaslik}</h3>
          <ul className={s.alanlar}>
            {ALANLAR.map(({ anahtar, ikon }) => (
              <li key={anahtar}>
                <Ikon ikon={ikon} className={s.ikon} />
                <span>{m.alanlar[anahtar]}</span>
              </li>
            ))}
          </ul>
          <Buton to={teklifYolu(dil)} className={s.eylem}>
            {m.eylem}
          </Buton>
        </div>
        <Gorsel className={s.foto} oran="16:9" {...galeriGorseli("uretim-mutfagi", dil)} sizes="(max-width: 899px) 100vw, 50vw" />
      </div>
    </Bolum>
  );
}
