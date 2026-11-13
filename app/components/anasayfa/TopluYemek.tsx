import { BuildingsIcon } from "@phosphor-icons/react/Buildings";
import { CalendarCheckIcon } from "@phosphor-icons/react/CalendarCheck";
import { HandHeartIcon } from "@phosphor-icons/react/HandHeart";
import { HandsPrayingIcon } from "@phosphor-icons/react/HandsPraying";
import { PhoneIcon } from "@phosphor-icons/react/Phone";
import { UsersThreeIcon } from "@phosphor-icons/react/UsersThree";
import { Bolum } from "~/components/Bolum.tsx";
import { Buton } from "~/components/Buton.tsx";
import { Etiket } from "~/components/Etiket.tsx";
import { Ikon } from "~/components/Ikon.tsx";
import { SITE } from "~/content/site.ts";
import { useAnasayfa } from "~/i18n/anasayfa.ts";
import { usePaths } from "~/i18n/index.ts";
import { TEL_HREF } from "~/lib/iletisim.ts";
import { teklifYolu } from "~/lib/rotalar.ts";
import s from "./TopluYemek.module.css";

const ALANLAR = [
  { anahtar: "gun", ikon: UsersThreeIcon },
  { anahtar: "mevlut", ikon: HandsPrayingIcon },
  { anahtar: "cenaze", ikon: HandHeartIcon },
  { anahtar: "kurumsal", ikon: BuildingsIcon },
  { anahtar: "davet", ikon: CalendarCheckIcon },
] as const;

export function TopluYemek() {
  const m = useAnasayfa().topluYemek;
  const { dil } = usePaths();
  return (
    <Bolum id="toplu-yemek" baslikId="toplu-yemek-baslik" koyu>
      <div className={s.ust}>
        <Etiket>{m.etiket}</Etiket>
        <h2 id="toplu-yemek-baslik">{m.baslik}</h2>
        <p className={s.giris}>{m.giris}</p>
      </div>
      <ul className={s.liste}>
        {ALANLAR.map(({ anahtar, ikon }) => (
          <li key={anahtar} className={s.kart}>
            <Ikon ikon={ikon} className={s.ikon} />
            <h3>{m.alanlar[anahtar].baslik}</h3>
            <p>{m.alanlar[anahtar].metin}</p>
          </li>
        ))}
      </ul>
      <div className={s.eylemler}>
        <Buton to={teklifYolu(dil)} className={s.eylem}>
          {m.eylem}
        </Buton>
        <p className={s.tel}>
          {m.telefonOnce}{" "}
          <a href={TEL_HREF}>
            <Ikon ikon={PhoneIcon} />
            <span className="nw">{SITE.telefon.gorunen}</span>
          </a>
        </p>
      </div>
    </Bolum>
  );
}
