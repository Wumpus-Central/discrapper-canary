n(321073);
var i = n(468311),
    r = n(706121),
    a = n(329605),
    s = n(985747),
    l = n(67915),
    o = n(839492),
    d = n(118531),
    u = n(127639),
    c = n(377529),
    _ = n(218546),
    E = n(461872);
function f(e, t) {
    let n = (function (e, t) {
        if (null == t) return null;
        switch (e) {
            case u.V.FACE:
                return t.voice?.totalVoiceMinutesPercentile ?? null;
            case u.V.OUTFIT:
                return t.messages?.numMessagesSentPercentile ?? null;
            case u.V.HAT:
                return t.guilds?.guilds[0]?.numDaysInteractedPercentile ?? null;
            case u.V.SHOES:
                return t.emojis?.numEmojisSentPercentile ?? null;
            case u.V.WEARABLE:
                return t.games?.totalGamesPlayedPercentile ?? null;
            case u.V.AURA:
                return t.games?.totalDaysPlayedPercentile ?? null;
            case u.V.BASE:
                return null;
        }
    })(e, t);
    return new Set(
        Object.values(_.K).filter((e) => {
            if (e === _.K.DEFAULT || e === _.K.NITRO) return !0;
            let t = c.ei[e];
            return null != t && null != n && n >= t;
        }),
    );
}
function A(e) {
    return Object.values(e).filter((e) => "number" == typeof e);
}
function h(e) {
    let t = new Set(Object.values(e));
    return (e) => t.has(e);
}
let I = h(_.K),
    p = h(u.V),
    m = {
        [u.V.FACE]: c.fx,
        [u.V.OUTFIT]: c.Vb,
        [u.V.HAT]: c.$P,
        [u.V.SHOES]: c.O5,
        [u.V.WEARABLE]: c.He,
        [u.V.AURA]: c.r6,
        [u.V.BASE]: c.dW,
    },
    g = {
        [u.V.FACE]: E.CC,
        [u.V.OUTFIT]: E.M,
        [u.V.HAT]: E.c0,
        [u.V.SHOES]: E.Xj,
        [u.V.WEARABLE]: E.YC,
        [u.V.AURA]: E.kU,
        [u.V.BASE]: E.EN,
    },
    T = {
        [u.V.FACE]: A(a.D),
        [u.V.OUTFIT]: A(l.r),
        [u.V.HAT]: A(s.N),
        [u.V.SHOES]: A(o._),
        [u.V.WEARABLE]: A(d.Z),
        [u.V.AURA]: A(i.X),
        [u.V.BASE]: A(r.R),
    },
    S = {
        [u.V.OUTFIT]: l.r.NONE,
        [u.V.HAT]: s.N.NONE,
        [u.V.SHOES]: o._.NONE,
        [u.V.WEARABLE]: d.Z.NONE,
        [u.V.AURA]: i.X.NONE,
    };
function N(e, t) {
    return S[e] === t;
}
let C = [
        l.r.NONE,
        l.r.BADDIE_DEFAULT,
        l.r.TRAVELER_DEFAULT,
        l.r.STREAMER_DEFAULT,
        l.r.CAMPER_DEFAULT,
        l.r.ATHLETE_DEFAULT,
        l.r.COWPOKE_DEFAULT,
        l.r.GOTH_DEFAULT,
        l.r.ASTRONAUT_DEFAULT,
        l.r.JESTER_DEFAULT,
        l.r.TRASH_CAN_DEFAULT,
        l.r.MAGE_DEFAULT,
        l.r.MECH_DEFAULT,
        l.r.KNIGHT_DEFAULT,
        l.r.MAGICAL_DEFAULT,
    ],
    O = {
        [l.r.NONE]: l.r.NONE,
        [l.r.BADDIE_DEFAULT]: l.r.BADDIE_DEFAULT,
        [l.r.TRAVELER_DEFAULT]: l.r.TRAVELER_DEFAULT,
        [l.r.STREAMER_DEFAULT]: l.r.STREAMER_DEFAULT,
        [l.r.CAMPER_DEFAULT]: l.r.CAMPER_DEFAULT,
        [l.r.ATHLETE_DEFAULT]: l.r.ATHLETE_DEFAULT,
        [l.r.COWPOKE_DEFAULT]: l.r.COWPOKE_DEFAULT,
        [l.r.GOTH_DEFAULT]: l.r.GOTH_DEFAULT,
        [l.r.ASTRONAUT_DEFAULT]: l.r.ASTRONAUT_DEFAULT,
        [l.r.JESTER_DEFAULT]: l.r.JESTER_DEFAULT,
        [l.r.TRASH_CAN_DEFAULT]: l.r.TRASH_CAN_DEFAULT,
        [l.r.MAGE_DEFAULT]: l.r.MAGE_DEFAULT,
        [l.r.MECH_DEFAULT]: l.r.MECH_DEFAULT,
        [l.r.KNIGHT_DEFAULT]: l.r.KNIGHT_DEFAULT,
        [l.r.MAGICAL_DEFAULT]: l.r.MAGICAL_DEFAULT,
        [l.r.BADDIE_MONOCHROME]: l.r.BADDIE_DEFAULT,
        [l.r.BADDIE_VIOLET]: l.r.BADDIE_DEFAULT,
        [l.r.BADDIE_PASTEL]: l.r.BADDIE_DEFAULT,
        [l.r.BADDIE_SUNSET]: l.r.BADDIE_DEFAULT,
        [l.r.TRAVELER_HAZE]: l.r.TRAVELER_DEFAULT,
        [l.r.TRAVELER_MOSS]: l.r.TRAVELER_DEFAULT,
        [l.r.TRAVELER_CHRONO]: l.r.TRAVELER_DEFAULT,
        [l.r.TRAVELER_UMBER]: l.r.TRAVELER_DEFAULT,
        [l.r.STREAMER_FLAMES]: l.r.STREAMER_DEFAULT,
        [l.r.STREAMER_STRIPES]: l.r.STREAMER_DEFAULT,
        [l.r.STREAMER_SMILEY]: l.r.STREAMER_DEFAULT,
        [l.r.STREAMER_VINTAGE]: l.r.STREAMER_DEFAULT,
        [l.r.CAMPER_PLAID]: l.r.CAMPER_DEFAULT,
        [l.r.CAMPER_SWAMP]: l.r.CAMPER_DEFAULT,
        [l.r.CAMPER_GLAMP]: l.r.CAMPER_DEFAULT,
        [l.r.CAMPER_AMBER]: l.r.CAMPER_DEFAULT,
        [l.r.ATHLETE_BLOCKED]: l.r.ATHLETE_DEFAULT,
        [l.r.ATHLETE_FADED]: l.r.ATHLETE_DEFAULT,
        [l.r.ATHLETE_CHECKERED]: l.r.ATHLETE_DEFAULT,
        [l.r.ATHLETE_LINED]: l.r.ATHLETE_DEFAULT,
        [l.r.COWPOKE_ONYX]: l.r.COWPOKE_DEFAULT,
        [l.r.COWPOKE_STEEL]: l.r.COWPOKE_DEFAULT,
        [l.r.COWPOKE_DENIM]: l.r.COWPOKE_DEFAULT,
        [l.r.COWPOKE_BLUSH]: l.r.COWPOKE_DEFAULT,
        [l.r.GOTH_SIREN]: l.r.GOTH_DEFAULT,
        [l.r.GOTH_SERPENT]: l.r.GOTH_DEFAULT,
        [l.r.GOTH_RAVEN]: l.r.GOTH_DEFAULT,
        [l.r.GOTH_VAMP]: l.r.GOTH_DEFAULT,
        [l.r.ASTRONAUT_STARDUST]: l.r.ASTRONAUT_DEFAULT,
        [l.r.ASTRONAUT_MARTIAN]: l.r.ASTRONAUT_DEFAULT,
        [l.r.ASTRONAUT_SOLAR]: l.r.ASTRONAUT_DEFAULT,
        [l.r.ASTRONAUT_COSMIC]: l.r.ASTRONAUT_DEFAULT,
        [l.r.JESTER_CONFETTI]: l.r.JESTER_DEFAULT,
        [l.r.JESTER_CARNIVAL]: l.r.JESTER_DEFAULT,
        [l.r.JESTER_SUNRISE]: l.r.JESTER_DEFAULT,
        [l.r.JESTER_NIGHTFALL]: l.r.JESTER_DEFAULT,
        [l.r.TRASH_CAN_BLACKOUT]: l.r.TRASH_CAN_DEFAULT,
        [l.r.TRASH_CAN_CAUTION]: l.r.TRASH_CAN_DEFAULT,
        [l.r.TRASH_CAN_BUBBLEGUM]: l.r.TRASH_CAN_DEFAULT,
        [l.r.TRASH_CAN_TOXIC]: l.r.TRASH_CAN_DEFAULT,
        [l.r.MAGE_SHADOW]: l.r.MAGE_DEFAULT,
        [l.r.MAGE_DUSK]: l.r.MAGE_DEFAULT,
        [l.r.MAGE_WILDWOOD]: l.r.MAGE_DEFAULT,
        [l.r.MAGE_WINTER]: l.r.MAGE_DEFAULT,
        [l.r.MECH_AERO]: l.r.MECH_DEFAULT,
        [l.r.MECH_VIPER]: l.r.MECH_DEFAULT,
        [l.r.MECH_ULTRAVIOLET]: l.r.MECH_DEFAULT,
        [l.r.MECH_SANDSTORM]: l.r.MECH_DEFAULT,
        [l.r.KNIGHT_IRON]: l.r.KNIGHT_DEFAULT,
        [l.r.KNIGHT_RUST]: l.r.KNIGHT_DEFAULT,
        [l.r.KNIGHT_PETAL]: l.r.KNIGHT_DEFAULT,
        [l.r.KNIGHT_GLACIER]: l.r.KNIGHT_DEFAULT,
        [l.r.MAGICAL_SAPPHIRE]: l.r.MAGICAL_DEFAULT,
        [l.r.MAGICAL_AMETHYST]: l.r.MAGICAL_DEFAULT,
        [l.r.MAGICAL_FROST]: l.r.MAGICAL_DEFAULT,
        [l.r.MAGICAL_CITRINE]: l.r.MAGICAL_DEFAULT,
    },
    R = {};
function y(e) {
    return O[e];
}
function L(e, t) {
    let n = m[e][t];
    return null != n && I(n) ? n : void 0;
}
(A(l.r).forEach((e) => {
    let t = O[e];
    if (null == t) return;
    let n = R[t] ?? [];
    (n.push(e), (R[t] = n));
}),
    n.d(
        t,
        {},
        {
            $C: L,
            FA: y,
            Rk: T,
            XI: function (e) {
                return {
                    base: e[u.V.BASE] ?? r.R.ICY,
                    shoes: e[u.V.SHOES] ?? o._.NONE,
                    outfit: e[u.V.OUTFIT] ?? l.r.NONE,
                    face: e[u.V.FACE] ?? a.D.CHILL,
                    hat: e[u.V.HAT] ?? s.N.NONE,
                    wearable: e[u.V.WEARABLE] ?? d.Z.NONE,
                    aura: e[u.V.AURA] ?? i.X.NONE,
                };
            },
            fA: function (e) {
                return (c.IG.has(e) ? c.Vi : c.u4).filter(p);
            },
            mf: f,
            nb: N,
            ps: C,
            qM: g,
            tS: function (e, t, n) {
                let { stats: i, hasNitro: r, savedCharacter: a } = n;
                if (a?.[e] === t) return !1;
                let s = L(e, t);
                return null == s ? !N(e, t) : s === _.K.NITRO ? !r : !f(e, i).has(s);
            },
            wD: function (e) {
                let t = y(e);
                return null != t ? (R[t] ?? []) : [];
            },
        },
    ));
