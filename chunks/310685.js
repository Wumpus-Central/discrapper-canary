var i = n(855986),
    r = n(945810),
    a = n(734057),
    s = n(71393),
    l = n(495867),
    o = n(174100);
n(652215);
let d = (0, r.mj)({
        name: "2026-11-stream-drawing",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    c = (0, r.mj)({
        name: "2026-11-stream-drawing-guild",
        kind: "guild",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
n.d(
    t,
    {},
    {
        Np: c,
        TC: function (e, t) {
            let { guildId: n, supported: r } = (0, i.cf)(
                    [a.A, s.A, l.A],
                    () => {
                        let t = a.A.getChannel(e);
                        return {
                            guildId: t?.guild_id,
                            supported: (0, o.HB)(t, s.A.getGuild(t?.guild_id), l.A.getRTCConnection()),
                        };
                    },
                    [e],
                ),
                u = d.useConfig({ location: t }, { autoTrackExposure: r }),
                _ = c.useConfig({ guildId: n ?? "", location: t }, { autoTrackExposure: r && null != n });
            return r && (u.enabled || (null != n && _.enabled));
        },
        a5: d,
        qQ: function (e, t) {
            let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                i = a.A.getChannel(e),
                r = i?.guild_id;
            if (!(0, o.HB)(i, s.A.getGuild(r))) return !1;
            let l = d.getConfig({ location: t }, { autoTrackExposure: n }),
                u = null == r ? void 0 : c.getConfig({ guildId: r, location: t }, { autoTrackExposure: n });
            return l.enabled || u?.enabled === !0;
        },
    },
);
