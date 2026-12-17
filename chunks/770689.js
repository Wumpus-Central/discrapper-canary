e.d(n, { A: () => p });
var l = e(350835),
    i = e(788733),
    a = e(82149),
    r = e(573648),
    s = e(541806),
    o = e(90644),
    c = e(570138),
    u = e(141639),
    d = e(61330),
    A = e(287743),
    x = e(652215);
let m = new Set([x.fg2.LEAGUE_OF_LEGENDS, x.fg2.ROBLOX, x.fg2.TWITCH, x.fg2.YOUTUBE]);
var g = e(190915),
    f = e(146587);
function p(t) {
    let n = (0, A.A)(t.session_id),
        e = (function (t) {
            let n = (0, A.A)(t.session_id);
            if (null != n) return n;
            if ((0, o.A)(t)) return r.A.get(x.fg2.SPOTIFY);
            if ((0, s.A)(t)) return r.A.get(x.fg2.CRUNCHYROLL);
            if ((0, d.A)(t)) return r.A.get(x.fg2.XBOX);
            if ((0, u.A)(t)) return r.A.get(x.fg2.PLAYSTATION);
            if (t?.platform === c.y.META_QUEST || (0, i.A)(t)) return r.A.get(x.fg2.META_QUEST_OR_HORIZON);
            let e = r.A.find((n) => {
                let { name: e } = n;
                return e === t.name;
            });
            return null != e && m.has(e.type) ? e : null;
        })(t),
        p = e?.icon,
        _ = e?.name ?? "";
    if (t.type === l.$.PLAYING && e?.type === x.fg2.XBOX)
        return {
            text: f.intl.formatToPlainString(f.t.A17aM8, { platform: f.intl.string(f.t.Nfvo72) }),
            platformIcon: p,
            platformLabel: _,
        };
    if (t.type === l.$.PLAYING && e?.type === x.fg2.PLAYSTATION)
        return {
            text: f.intl.formatToPlainString(f.t.A17aM8, { platform: f.intl.string(f.t.fFl4jo) }),
            platformIcon: p,
            platformLabel: _,
        };
    if (t.type === l.$.PLAYING && e?.type === x.fg2.META_QUEST_OR_HORIZON)
        return {
            text: f.intl.formatToPlainString(f.t.A17aM8, {
                platform: (0, i.A)(t) ? f.intl.string(f.t.BrHQaq) : f.intl.string(f.t.p6vL0e),
            }),
            platformIcon: p,
            platformLabel: _,
        };
    if (t.type === l.$.WATCHING && e?.type === x.fg2.META_QUEST_OR_HORIZON)
        return {
            text: f.intl.formatToPlainString(f.t.ENbTKQ, {
                platform: (0, i.A)(t) ? f.intl.string(f.t.BrHQaq) : f.intl.string(f.t.p6vL0e),
            }),
            platformIcon: p,
            platformLabel: _,
        };
    if (t.type === l.$.STREAMING && e?.type === x.fg2.TWITCH)
        return {
            text: f.intl.formatToPlainString(f.t["4CQq9Q"], { name: f.intl.string(f.t.q4pBG3) }),
            platformIcon: p,
            platformLabel: _,
        };
    if (t.type === l.$.STREAMING && e?.type === x.fg2.YOUTUBE)
        return {
            text: f.intl.formatToPlainString(f.t["4CQq9Q"], { name: f.intl.string(f.t.aS6cK4) }),
            platformIcon: p,
            platformLabel: _,
        };
    if (null != n) {
        let e,
            i = (0, g.A)(n, t);
        switch (t.type) {
            case l.$.PLAYING:
                e = f.t.A17aM8;
                break;
            case l.$.WATCHING:
                e = f.t.ENbTKQ;
                break;
            case l.$.LISTENING:
                e = f.t.EcHzWI;
                break;
            case l.$.COMPETING:
                e = f.t.ikpHeS;
                break;
            case l.$.STREAMING:
                e = f.t.Dzgz4u;
        }
        if (void 0 !== e)
            return { text: f.intl.formatToPlainString(e, { platform: i }), platformIcon: p, platformLabel: _ };
    }
    return t.type === l.$.PLAYING
        ? { text: f.intl.string(f.t.BMTj28), platformIcon: p, platformLabel: _ }
        : t.type === l.$.STREAMING
          ? { text: f.intl.string(f.t["Jpkr/q"]), platformIcon: p, platformLabel: _ }
          : (0, a.Cy)(t)
            ? { text: f.intl.formatToPlainString(f.t.pW3Ip3, { name: t.name }) }
            : t.type === l.$.LISTENING && null != t.details
              ? { text: f.intl.formatToPlainString(f.t["b+lA5+"], { name: t.name }), platformIcon: p, platformLabel: _ }
              : t.type === l.$.LISTENING
                ? { text: f.intl.string(f.t.dBISa6), platformIcon: p, platformLabel: _ }
                : t.type === l.$.WATCHING && null != t.details
                  ? {
                        text: f.intl.formatToPlainString(f.t.mqdfDc, { name: t.name }),
                        platformIcon: p,
                        platformLabel: _,
                    }
                  : t.type === l.$.WATCHING
                    ? { text: f.intl.string(f.t.GpNXjC), platformIcon: p, platformLabel: _ }
                    : t.type === l.$.COMPETING && null != t.details
                      ? {
                            text: f.intl.formatToPlainString(f.t.oHF7Ch, { name: t.name }),
                            platformIcon: p,
                            platformLabel: _,
                        }
                      : t.type === l.$.COMPETING
                        ? { text: f.intl.string(f.t.OzCsIA), platformIcon: p, platformLabel: _ }
                        : { text: void 0, platformIcon: p, platformLabel: _ };
}
