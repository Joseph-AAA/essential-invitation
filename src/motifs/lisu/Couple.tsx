import type { MotifProps } from "../types";
import { C } from "../types";
import { CrossbowDefs, CrossbowShape } from "./Crossbow";
import { LuteDefs, LuteShape } from "./Lute";
import { PompomBall } from "./Pompom";

/**
 * A Lisu bride and groom in today's wedding dress, drawn in a soft, shaded
 * (3D-looking) style. Stylised on purpose: no real person's likeness.
 *
 * Groom: light blue robe with black collar, placket, hem and cuffs; red sash
 * and black belt set with silver discs; blue cap with red cloth; crossbow at his side.
 * Bride: red beaded headband, black velvet vest with gold trim and silver discs,
 * bead necklaces, light blue blouse and long skirt with a red band and white
 * fringe, a pompom strap; she holds a basket of flowers.
 *
 * Poses (the `pose` prop, or the named components below):
 *   crossbow    – he holds a crossbow, she holds a basket of flowers (default)
 *   musician    – he plays the small lute, she holds the basket
 *   arm-in-arm  – her arm through his, she holds a small posy
 *   dance       – festival dance: inner hands joined high, outer arms swinging
 *
 * Clothing colours can be changed with --m-robe-light, --m-robe, --m-robe-dark
 * and --m-skin, --m-skin-shade (defaults: Lisu wedding blue).
 */

const robeLight = "var(--m-robe-light, #c9d6f2)";
const robe = "var(--m-robe, #a5b8e3)";
const robeDark = "var(--m-robe-dark, #7c90c6)";
const skin = "var(--m-skin, #efcaa6)";
const skinShade = "var(--m-skin-shade, #d9a77f)";
const black = "#1c1b22";
const velvet = "#2c2a34";
const gold = C.gold;
const lip = "#b8323a";

/** A silver disc inside this drawing. */
function Disc({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#lisu-silver)" stroke={C.metalDeep} strokeWidth={r * 0.12} />
      <circle cx={x} cy={y} r={r * 0.38} fill="none" stroke={C.metalDeep} strokeWidth={r * 0.12} opacity=".8" />
    </g>
  );
}

/** Calm, smiling face: closed happy eyes, rosy cheeks. */
function Face({ cx, cy, scale = 1, lips = false }: { cx: number; cy: number; scale?: number; lips?: boolean }) {
  const s = scale;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={`M${cx - 10 * s} ${cy - 6 * s}q4 -2.4 8 0M${cx + 2 * s} ${cy - 6 * s}q4 -2.4 8 0`} stroke="#3a2a24" strokeWidth={1.1 * s} opacity=".8" />
      <path d={`M${cx - 9.5 * s} ${cy}q3.5 -3.4 7 0M${cx + 2.5 * s} ${cy}q3.5 -3.4 7 0`} stroke="#2a1d18" strokeWidth={1.7 * s} />
      <path d={`M${cx} ${cy + 3 * s}q-1.2 4 .8 5.6`} stroke={skinShade} strokeWidth={1.4 * s} />
      <path d={`M${cx - 5 * s} ${cy + 11 * s}q5 ${4.6 * s} 10 0`} stroke={lips ? lip : "#9c4a40"} strokeWidth={(lips ? 2.2 : 1.6) * s} />
      <circle cx={cx - 10 * s} cy={cy + 6.5 * s} r={4 * s} fill="#f19a8e" opacity=".28" stroke="none" />
      <circle cx={cx + 10 * s} cy={cy + 6.5 * s} r={4 * s} fill="#f19a8e" opacity=".28" stroke="none" />
    </g>
  );
}

export type CouplePose = "crossbow" | "musician" | "arm-in-arm" | "dance";

type Pt = [number, number];

/**
 * A bent sleeve drawn as a thick soft line from the shoulder, with a black
 * cuff and the hand at its end.
 */
function Arm({ d, cuff, hand, w = 15, handR = 6 }: { d: string; cuff: [Pt, Pt]; hand: Pt; w?: number; handR?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={robeDark} strokeWidth={w} />
      <path d={d} stroke={robe} strokeWidth={w - 2.6} />
      <path d={`M${cuff[0][0]} ${cuff[0][1]}L${cuff[1][0]} ${cuff[1][1]}`} stroke={black} strokeWidth={w - 1.6} strokeLinecap="butt" />
      <circle cx={hand[0]} cy={hand[1]} r={handR} fill="url(#lisu-cpl-skin)" />
    </g>
  );
}

/** A little posy of white flowers held in one hand. */
function Posy({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x} ${y}l-4 -12M${x} ${y}l1 -14M${x} ${y}l5 -11`} stroke="#5f8f4e" strokeWidth="1.1" />
      <path d={`M${x - 2} ${y - 7}q-6 -2 -7 -7q6 0 7 7`} fill="#6f9e5b" />
      {[
        [x - 4.5, y - 13.5],
        [x + 1, y - 16],
        [x + 5.5, y - 12.5],
      ].map(([fx, fy]) => (
        <g key={fx}>
          <circle cx={fx} cy={fy} r="3.4" fill="#fffdf8" stroke="#e5dccb" strokeWidth=".4" />
          <circle cx={fx} cy={fy} r="1.2" fill={gold} />
        </g>
      ))}
      <path d={`M${x - 3} ${y - 3}h6`} stroke={C.accent} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

function Groom({ pose }: { pose: CouplePose }) {
  const hangLeft = pose === "crossbow" || pose === "arm-in-arm";
  return (
    <g>
      {/* crossbow held at his side (behind him) */}
      {pose === "crossbow" && (
        <g transform="translate(14 184) rotate(-7 51 124) scale(.64)">
          <CrossbowShape />
        </g>
      )}
      {/* trousers and shoes */}
      <path d="M84 270L102 272 101 326H86Z" fill={black} />
      <path d="M108 272L126 270 124 326H109Z" fill={black} />
      <ellipse cx="92" cy="328" rx="11" ry="4.5" fill="#0f0f14" />
      <ellipse cx="118" cy="328" rx="11" ry="4.5" fill="#0f0f14" />
      {/* hanging sleeves */}
      {hangLeft && (
        <g>
          <path d="M77 110Q59 128 57 194L74 197Q76 150 87 124Z" fill="url(#lisu-cpl-robe)" />
          <path d="M56 186L74 188 74 199 56 197Z" fill={black} />
          <circle cx="65" cy="205" r="7.5" fill="url(#lisu-cpl-skin)" />
        </g>
      )}
      {pose === "crossbow" && (
        <g>
          <path d="M133 110Q151 128 153 194L136 197Q134 150 123 124Z" fill="url(#lisu-cpl-robe-r)" />
          <path d="M154 186L136 188 136 199 154 197Z" fill={black} />
          <circle cx="145" cy="205" r="7.5" fill="url(#lisu-cpl-skin)" />
        </g>
      )}
      {/* robe */}
      <path d="M76 108Q105 98 134 108L142 200 148 274Q105 282 62 274L68 200Z" fill="url(#lisu-cpl-robe)" />
      <path d="M100 112Q98 190 92 274" fill="none" stroke={robeDark} strokeWidth="1.2" opacity=".5" />
      <path d="M63 263Q105 271 147 263L148 274Q105 282 62 274Z" fill={black} />
      <path d="M114 108L120 110 122 274 115 275Z" fill={black} />
      {/* red sash with silver discs, black belt */}
      <path d="M80 110L92 105 141 172 131 180Z" fill={C.accent} />
      <path d="M80 110L92 105 141 172 131 180Z" fill="url(#lisu-cpl-shine)" opacity=".35" />
      {[0.22, 0.45, 0.68].map((t) => (
        <Disc key={t} x={86 + (136 - 86) * t} y={108 + (176 - 108) * t} r={4.2} />
      ))}
      <path d="M69 178Q105 184 141 178L142 192Q105 198 68 192Z" fill={black} />
      {[78, 91, 105, 119, 132].map((x) => (
        <Disc key={x} x={x} y={x === 105 ? 188 : 187} r={4.6} />
      ))}
      {/* neck, collar */}
      <rect x="98" y="88" width="14" height="18" rx="4" fill={skinShade} />
      <path d="M92 100Q105 108 118 100L119 109Q105 116 91 109Z" fill={black} />
      {/* head */}
      <ellipse cx="83.5" cy="75" rx="4" ry="6" fill={skinShade} />
      <ellipse cx="126.5" cy="75" rx="4" ry="6" fill={skinShade} />
      <ellipse cx="105" cy="72" rx="21" ry="24" fill="url(#lisu-cpl-skin)" />
      <path d="M84 70Q83 56 92 52H118Q127 56 126 70 124 60 105 58 86 60 84 70Z" fill={black} />
      <Face cx={105} cy={76} />
      {/* cap with red cloth and silver discs */}
      <path d="M85 36Q70 46 72 72 78 67 84 60Z" fill={C.accent} />
      <path d="M83 60L85 34Q105 27 125 34L127 60Q105 66 83 60Z" fill="url(#lisu-cpl-robe)" />
      <path d="M83.6 54Q105 60 126.4 54" fill="none" stroke={robeDark} strokeWidth="1.4" />
      <path d="M85 34Q96 24 112 29 102 32 92 40Z" fill={C.accent} />
      {[94, 105, 116].map((x) => (
        <Disc key={x} x={x} y={x === 105 ? 44 : 45.5} r={3.6} />
      ))}
      {pose === "musician" && (
        <g>
          {/* the lute across his body: round body at his right hip, neck up to his left shoulder */}
          <g transform="translate(84 214) rotate(45) scale(.66) translate(-40 -160)">
            <LuteShape />
          </g>
          {/* right hand strums near the bridge, left hand holds the neck */}
          <Arm
            d="M80 116Q60 150 64 186Q70 204 84 208"
            cuff={[
              [76, 206],
              [82, 208],
            ]}
            hand={[88, 208]}
            w={18}
            handR={7}
          />
          <Arm
            d="M130 116Q156 146 150 176Q144 176 130 170"
            cuff={[
              [139, 174],
              [133, 171],
            ]}
            hand={[127, 169]}
            w={18}
            handR={7}
          />
        </g>
      )}
      {pose === "arm-in-arm" && (
        /* left arm bent, his hand resting on his belt, so she can hold his arm */
        <Arm
          d="M130 116Q152 136 152 168Q146 182 132 188"
          cuff={[
            [141, 184],
            [135, 187],
          ]}
          hand={[129, 189]}
          w={18}
          handR={7}
        />
      )}
      {pose === "dance" && (
        <g>
          {/* right arm swinging out low (his raised left arm is GroomRaisedArm, drawn over her) */}
          <Arm
            d="M80 116Q58 140 50 168Q44 182 40 190"
            cuff={[
              [44, 182],
              [41, 188],
            ]}
            hand={[38, 194]}
            w={18}
            handR={7}
          />
        </g>
      )}
    </g>
  );
}

/** Dance pose: his left arm raised to hold her hand, drawn in front of her raised arm. */
function GroomRaisedArm() {
  return (
    <Arm
      d="M130 116Q150 100 147 68"
      cuff={[
        [148, 80],
        [147.6, 74],
      ]}
      hand={[147, 64]}
      w={18}
      handR={7}
    />
  );
}

function Bride({ pose }: { pose: CouplePose }) {
  const basket = pose === "crossbow" || pose === "musician";
  // the hem's curve, for the red band and the fringe
  const hemY = (x: number) => {
    const t = (x - 140) / 110;
    return (1 - t) ** 2 * 326 + 2 * t * (1 - t) * 340 + t ** 2 * 326;
  };
  const beads = Array.from({ length: 7 }, (_, i) => {
    const t = (i + 0.5) / 7;
    return { x: 175 + 40 * t, y: (1 - t) ** 2 * 77 + 2 * t * (1 - t) * 64 + t ** 2 * 77 };
  });
  return (
    <g>
      {/* hair behind */}
      <ellipse cx="195" cy="84" rx="22" ry="26" fill={black} />
      <circle cx="214" cy="66" r="9" fill={black} />
      {/* skirt with folds, red band and fringe */}
      <path d="M168 194Q195 202 222 194L250 326Q195 340 140 326Z" fill="url(#lisu-cpl-skirt)" />
      {[
        [182, 202, 164, 328],
        [195, 204, 195, 334],
        [208, 202, 226, 328],
      ].map(([x1, y1, x2, y2]) => (
        <g key={x1}>
          <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={robeDark} strokeWidth="2.4" opacity=".35" />
          <path d={`M${x1 + 3} ${y1}L${x2 + 4} ${y2}`} stroke="#fff" strokeWidth="1.6" opacity=".3" />
        </g>
      ))}
      <path d={`M144 ${hemY(144) - 18}Q195 ${hemY(195) - 12} 246 ${hemY(246) - 18}`} fill="none" stroke={black} strokeWidth="1.4" />
      <path d={`M145 ${hemY(145) - 15}Q195 ${hemY(195) - 2} 245 ${hemY(245) - 15}L247 ${hemY(247) - 6}Q195 ${hemY(195) + 8} 143 ${hemY(143) - 6}Z`} fill={C.accent} />
      {Array.from({ length: 28 }, (_, i) => 142 + i * 3.9).map((x) => (
        <path key={x} d={`M${x.toFixed(1)} ${(hemY(x) - 1).toFixed(1)}v5`} stroke="#fbfbfd" strokeWidth="1.4" strokeLinecap="round" />
      ))}
      {/* blouse body and sleeves (arms bent, holding the basket) */}
      <path d="M172 118Q195 110 218 118L220 198H170Z" fill="url(#lisu-cpl-robe)" />
      {/* black velvet vest with gold trim and silver discs */}
      <path d="M172 118Q182 112 189 114L195 152 201 114Q208 112 218 118L222 198Q195 204 168 198Z" fill="url(#lisu-cpl-velvet)" />
      <path d="M189 114L195 152 201 114M168 198Q195 204 222 198" fill="none" stroke={gold} strokeWidth="1.8" />
      <path d="M172 118Q170 150 168 198M218 118Q220 150 222 198" fill="none" stroke={gold} strokeWidth="1.2" opacity=".8" />
      {[
        [185, 128],
        [183, 145],
        [181, 162],
        [180, 179],
      ].map(([x, y]) => (
        <g key={y}>
          <Disc x={x} y={y} r={5.6} />
          <Disc x={390 - x} y={y} r={5.6} />
        </g>
      ))}
      {basket && (
        <g>
          {/* sleeves over the vest: arms bent at the elbow, hands meeting at the basket */}
          <path d="M171 122Q154 160 162 184Q170 198 182 201" fill="none" stroke={robeDark} strokeWidth="15" strokeLinecap="round" />
          <path d="M171 122Q154 160 162 184Q170 198 182 201" fill="none" stroke={robe} strokeWidth="12.4" strokeLinecap="round" />
          <path d="M168 132Q158 160 164 180" fill="none" stroke={robeLight} strokeWidth="3" strokeLinecap="round" opacity=".8" />
          <path d="M219 122Q236 160 228 184Q220 198 208 201" fill="none" stroke={robeDark} strokeWidth="15" strokeLinecap="round" />
          <path d="M219 122Q236 160 228 184Q220 198 208 201" fill="none" stroke={robe} strokeWidth="12.4" strokeLinecap="round" />
          <path d="M176 199.5L183 201.6" stroke={black} strokeWidth="12.6" />
          <path d="M214 199.5L207 201.6" stroke={black} strokeWidth="12.6" />
        </g>
      )}
      {/* pompom strap across the body */}
      <path d="M176 117L183 114 226 194 219 199Z" fill={C.accent} />
      <path d="M180 120l3 6M190 138l3 6M200 157l3 6M210 175l3 6" stroke={gold} strokeWidth="1.2" />
      {pose === "dance" ? (
        /* the pompoms swing out as she dances */
        <g>
          <path d="M223 198q8 4 13 10M223 198q14 0 22 4M223 198q10 10 16 20" fill="none" stroke={C.accent} strokeWidth="1.2" />
          <PompomBall x={238} y={211} r={5.4} color={C.accent} />
          <PompomBall x={249} y={203} r={5.4} color="#ffffff" />
          <PompomBall x={241} y={222} r={5} color={C.stripe(3)} />
        </g>
      ) : (
        <g>
          <path d="M223 198q2 8 0 14M223 198q8 6 10 16" fill="none" stroke={C.accent} strokeWidth="1.2" />
          <PompomBall x={223} y={216} r={5.4} color={C.accent} />
          <PompomBall x={234} y={219} r={5.4} color="#ffffff" />
          <PompomBall x={228} y={228} r={5} color={C.stripe(3)} />
        </g>
      )}
      {/* neck, collar, necklaces */}
      <rect x="188" y="100" width="14" height="18" rx="4" fill={skinShade} />
      <path d="M186 110Q195 115 204 110L204 117Q195 122 186 117Z" fill={C.accent} />
      <path d="M186 117Q195 122 204 117" fill="none" stroke={gold} strokeWidth="1" />
      {[
        [126, C.accent],
        [133, gold],
        [140, C.stripe(3)],
      ].map(([y, color]) => (
        <path key={String(y)} d={`M187 116Q195 ${y} 203 116`} fill="none" stroke={String(color)} strokeWidth="2.4" strokeDasharray="0.1 3.2" strokeLinecap="round" />
      ))}
      {pose === "arm-in-arm" && (
        <g>
          {/* her right arm through his, her left hand holding a posy */}
          <Arm
            d="M171 122Q158 150 164 170Q160 181 151 182"
            cuff={[
              [160, 180],
              [155, 182],
            ]}
            hand={[149, 182]}
          />
          <Arm
            d="M219 122Q234 158 230 192"
            cuff={[
              [230.6, 186],
              [230.2, 193],
            ]}
            hand={[230, 199]}
          />
          <Posy x={230} y={196} />
          <circle cx="230" cy="199" r="6" fill="url(#lisu-cpl-skin)" />
        </g>
      )}
      {pose === "dance" && (
        <g>
          {/* right hand raised to hold his, left arm swinging out */}
          <Arm
            d="M171 122Q158 100 160 72"
            cuff={[
              [159.6, 82],
              [160, 76],
            ]}
            hand={[160, 67]}
          />
          <Arm
            d="M219 122Q240 146 252 172"
            cuff={[
              [249, 166],
              [252, 172],
            ]}
            hand={[255, 178]}
          />
        </g>
      )}
      {basket && (
        <g>
          {/* basket of flowers in her hands */}
          <path d="M183 199Q195 186 207 199" fill="none" stroke={C.accent} strokeWidth="2" />
          {/* back of the rim and the opening, flowers inside, then the basket's front over them */}
          <ellipse cx="195" cy="208" rx="15.5" ry="2.8" fill={C.rattanDark} />
          <ellipse cx="195" cy="208" rx="13.5" ry="1.8" fill={C.woodDark} />
          {[
            [186, 204],
            [193, 201],
            [200, 203],
            [206, 205],
          ].map(([x, y]) => (
            <g key={x}>
              <path d={`M${x} ${y}L${195 + (x - 195) * 0.6} 209`} stroke="#5f8f4e" strokeWidth="1" />
              <circle cx={x} cy={y} r="3.2" fill="#fffdf8" stroke="#e5dccb" strokeWidth=".4" />
              <circle cx={x} cy={y} r="1.1" fill={gold} />
            </g>
          ))}
          <path d="M179.5 208A15.5 2.8 0 0 0 210.5 208L207 236Q195 241 183 236Z" fill="url(#lisu-cpl-rattan)" />
          {[216, 222, 228, 233].map((y) => (
            <path key={y} d={`M181.5 ${y}H208.5`} stroke={C.woodDark} strokeWidth=".8" opacity=".5" />
          ))}
          <rect x="181" y="212.5" width="28" height="3" fill={C.accent} />
          <path d="M179.5 208A15.5 2.8 0 0 0 210.5 208" fill="none" stroke={C.rattanDark} strokeWidth="1.6" />
          <circle cx="188" cy="203" r="5" fill="url(#lisu-cpl-skin)" />
          <circle cx="202" cy="203" r="5" fill="url(#lisu-cpl-skin)" />
        </g>
      )}
      {/* head */}
      <ellipse cx="176" cy="87" rx="3.6" ry="5.4" fill={skinShade} />
      <ellipse cx="214" cy="87" rx="3.6" ry="5.4" fill={skinShade} />
      <circle cx="176" cy="96" r="2.4" fill="url(#lisu-silver)" />
      <circle cx="214" cy="96" r="2.4" fill="url(#lisu-silver)" />
      <ellipse cx="195" cy="84" rx="19" ry="22" fill="url(#lisu-cpl-skin)" />
      <path d="M176 84Q175 62 195 61 215 62 214 84 210 70 195 69 180 70 176 84Z" fill={black} />
      <Face cx={195} cy={88} scale={0.9} lips />
      {/* red beaded headband with a side tassel */}
      <path d="M175 72Q195 58 215 72L215 81Q195 69 175 81Z" fill={C.accent} />
      <path d="M175 72Q195 58 215 72" fill="none" stroke={gold} strokeWidth="1" />
      {beads.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y} r="2.3" fill="url(#lisu-silver)" />
          {(i < 2 || i > 4) && <circle cx={b.x} cy={b.y + 7} r="1.6" fill="url(#lisu-silver)" />}
        </g>
      ))}
      <path d="M215 77q8 14 6 30" fill="none" stroke={C.accent} strokeWidth="1.6" />
      <PompomBall x={221} y={111} r={4.6} color={C.accent} />
    </g>
  );
}

export function LisuCouple({ className, title, pose = "crossbow" }: MotifProps & { pose?: CouplePose }) {
  return (
    <svg viewBox="0 0 300 345" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <CrossbowDefs />
      <LuteDefs />
      <defs>
        <linearGradient id="lisu-cpl-robe" x1="0" x2="1">
          <stop offset="0" stopColor={robeLight} />
          <stop offset=".55" stopColor={robe} />
          <stop offset="1" stopColor={robeDark} />
        </linearGradient>
        <linearGradient id="lisu-cpl-robe-r" x1="0" x2="1">
          <stop offset="0" stopColor={robe} />
          <stop offset="1" stopColor={robeDark} />
        </linearGradient>
        <linearGradient id="lisu-cpl-skirt" x1="0" x2="1">
          <stop offset="0" stopColor={robeLight} />
          <stop offset=".45" stopColor={robe} />
          <stop offset="1" stopColor={robeDark} />
        </linearGradient>
        <radialGradient id="lisu-cpl-skin" cx="38%" cy="35%" r="70%">
          <stop offset="0" stopColor="#fbe0c4" />
          <stop offset=".6" stopColor={skin} />
          <stop offset="1" stopColor={skinShade} />
        </radialGradient>
        <linearGradient id="lisu-cpl-velvet" x1="0" x2="1">
          <stop offset="0" stopColor="#3b3846" />
          <stop offset=".5" stopColor={velvet} />
          <stop offset="1" stopColor={black} />
        </linearGradient>
        <linearGradient id="lisu-cpl-rattan" x1="0" x2="1">
          <stop offset="0" stopColor={C.rattan} />
          <stop offset="1" stopColor={C.rattanDark} />
        </linearGradient>
        <linearGradient id="lisu-cpl-shine" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lisu-cpl-shadow">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="152" cy="332" rx="128" ry="11" fill="url(#lisu-cpl-shadow)" />
      <g transform="rotate(2 105 330)">
        <Groom pose={pose} />
      </g>
      <g transform="rotate(-2 195 330)">
        <Bride pose={pose} />
      </g>
      {pose === "dance" && (
        <g transform="rotate(2 105 330)">
          <GroomRaisedArm />
        </g>
      )}
    </svg>
  );
}

/** He plays the small lute, she holds a basket of flowers. */
export function LisuCoupleMusician(props: MotifProps) {
  return <LisuCouple {...props} pose="musician" />;
}

/** Arm in arm; she holds a small posy. */
export function LisuCoupleArmInArm(props: MotifProps) {
  return <LisuCouple {...props} pose="arm-in-arm" />;
}

/** Festival dance: inner hands joined high, outer arms and pompoms swinging. */
export function LisuCoupleDance(props: MotifProps) {
  return <LisuCouple {...props} pose="dance" />;
}
