var r = s(855986),
    a = s(828488),
    i = s(945810),
    n = s(71393),
    l = s(652215);
let c = (0, i.mj)({
        kind: "user",
        name: "2026-09-mobile-nlp-search-user-flag",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    u = (0, i.mj)({
        kind: "guild",
        name: "2026-09-mobile-nlp-search-guild-experiment",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
function d(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : n.A;
    return t.getGuild(e)?.features.has(l.GuildFeatures.DISCOVERABLE) ?? !1;
}
s.d(
    t,
    {},
    {
        Qc: function (e, t) {
            if (!d(e, n.A)) return !1;
            if ((0, a.PD)(e, t)) return !0;
            let s = c.getConfig({ location: t }, { autoTrackExposure: !1 }).enabled,
                r = u.getConfig({ guildId: e, location: t }, { autoTrackExposure: !1 }).enabled;
            return s && r;
        },
        Tc: d,
        fu: function (e, t) {
            let s = (0, r.bG)([n.A], () => null != e && d(e, n.A), [e]),
                i = (0, a.WU)(e, t),
                l = c.useConfig({ location: t }, { autoTrackExposure: !1 }).enabled,
                h = u.useConfig({ guildId: e ?? "", location: t }, { autoTrackExposure: !1 }).enabled;
            return s && (i || (l && h));
        },
        tC: c,
        xL: u,
    },
);
