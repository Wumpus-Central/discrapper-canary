l.d(e, { A: () => x });
var a = l(350835),
    n = l(788733),
    i = l(82149),
    r = l(573648),
    s = l(541806),
    o = l(90644),
    c = l(570138),
    u = l(141639),
    g = l(61330),
    m = l(287743),
    d = l(652215);
let f = new Set([d.fg2.LEAGUE_OF_LEGENDS, d.fg2.ROBLOX, d.fg2.TWITCH, d.fg2.YOUTUBE]);
var A = l(190915),
    I = l(146587);
function x(t) {
    let e = (0, m.A)(t.session_id),
        l = (function (t) {
            let e = (0, m.A)(t.session_id);
            if (null != e) return e;
            if ((0, o.A)(t)) return r.A.get(d.fg2.SPOTIFY);
            if ((0, s.A)(t)) return r.A.get(d.fg2.CRUNCHYROLL);
            if ((0, g.A)(t)) return r.A.get(d.fg2.XBOX);
            if ((0, u.A)(t)) return r.A.get(d.fg2.PLAYSTATION);
            if (t?.platform === c.y.META_QUEST || (0, n.A)(t)) return r.A.get(d.fg2.META_QUEST_OR_HORIZON);
            let l = r.A.find((e) => {
                let { name: l } = e;
                return l === t.name;
            });
            return null != l && f.has(l.type) ? l : null;
        })(t),
        x = l?.icon,
        p = l?.name ?? "";
    if (t.type === a.$.PLAYING && l?.type === d.fg2.XBOX)
        return {
            text: I.intl.formatToPlainString(I.t.A17aM8, { platform: I.intl.string(I.t.Nfvo72) }),
            platformIcon: x,
            platformLabel: p,
        };
    if (t.type === a.$.PLAYING && l?.type === d.fg2.PLAYSTATION)
        return {
            text: I.intl.formatToPlainString(I.t.A17aM8, { platform: I.intl.string(I.t.fFl4jo) }),
            platformIcon: x,
            platformLabel: p,
        };
    if (t.type === a.$.PLAYING && l?.type === d.fg2.META_QUEST_OR_HORIZON)
        return {
            text: I.intl.formatToPlainString(I.t.A17aM8, {
                platform: (0, n.A)(t) ? I.intl.string(I.t.BrHQaq) : I.intl.string(I.t.p6vL0e),
            }),
            platformIcon: x,
            platformLabel: p,
        };
    if (t.type === a.$.WATCHING && l?.type === d.fg2.META_QUEST_OR_HORIZON)
        return {
            text: I.intl.formatToPlainString(I.t.ENbTKQ, {
                platform: (0, n.A)(t) ? I.intl.string(I.t.BrHQaq) : I.intl.string(I.t.p6vL0e),
            }),
            platformIcon: x,
            platformLabel: p,
        };
    if (t.type === a.$.STREAMING && l?.type === d.fg2.TWITCH)
        return {
            text: I.intl.formatToPlainString(I.t["4CQq9Q"], { name: I.intl.string(I.t.q4pBG3) }),
            platformIcon: x,
            platformLabel: p,
        };
    if (t.type === a.$.STREAMING && l?.type === d.fg2.YOUTUBE)
        return {
            text: I.intl.formatToPlainString(I.t["4CQq9Q"], { name: I.intl.string(I.t.aS6cK4) }),
            platformIcon: x,
            platformLabel: p,
        };
    if (null != e) {
        let l,
            n = (0, A.A)(e, t);
        switch (t.type) {
            case a.$.PLAYING:
                l = I.t.A17aM8;
                break;
            case a.$.WATCHING:
                l = I.t.ENbTKQ;
                break;
            case a.$.LISTENING:
                l = I.t.EcHzWI;
                break;
            case a.$.COMPETING:
                l = I.t.ikpHeS;
                break;
            case a.$.STREAMING:
                l = I.t.Dzgz4u;
        }
        if (void 0 !== l)
            return { text: I.intl.formatToPlainString(l, { platform: n }), platformIcon: x, platformLabel: p };
    }
    return t.type === a.$.PLAYING
        ? { text: I.intl.string(I.t.BMTj28), platformIcon: x, platformLabel: p }
        : t.type === a.$.STREAMING
          ? { text: I.intl.string(I.t["Jpkr/q"]), platformIcon: x, platformLabel: p }
          : (0, i.Cy)(t)
            ? { text: I.intl.formatToPlainString(I.t.pW3Ip3, { name: t.name }) }
            : t.type === a.$.LISTENING && null != t.details
              ? { text: I.intl.formatToPlainString(I.t["b+lA5+"], { name: t.name }), platformIcon: x, platformLabel: p }
              : t.type === a.$.LISTENING
                ? { text: I.intl.string(I.t.dBISa6), platformIcon: x, platformLabel: p }
                : t.type === a.$.WATCHING && null != t.details
                  ? {
                        text: I.intl.formatToPlainString(I.t.mqdfDc, { name: t.name }),
                        platformIcon: x,
                        platformLabel: p,
                    }
                  : t.type === a.$.WATCHING
                    ? { text: I.intl.string(I.t.GpNXjC), platformIcon: x, platformLabel: p }
                    : t.type === a.$.COMPETING && null != t.details
                      ? {
                            text: I.intl.formatToPlainString(I.t.oHF7Ch, { name: t.name }),
                            platformIcon: x,
                            platformLabel: p,
                        }
                      : t.type === a.$.COMPETING
                        ? { text: I.intl.string(I.t.OzCsIA), platformIcon: x, platformLabel: p }
                        : { text: void 0, platformIcon: x, platformLabel: p };
}
