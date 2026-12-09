var l = t(951178),
    u = t(811587),
    a = t(258576),
    i = t(792996);
let r = [
        [l.q7.BOT, a.default.UnoAgo],
        [l.q7.ACTIVITY, a.default["I88/iG"]],
        [l.q7.VOICE_CHANNEL, a.default.skjf5I],
        [l.q7.PROFILE_WIDGET, a.default.gXY1x1],
        [l.q7.AUTOMOD, a.default.Q9ruoM],
        [l.q7.OVERLAY, a.default.KR5R34],
    ],
    c = { screen_capture: a.default["8/7kE7"], connect_user_to_voice: a.default.uvDWXa },
    s = new Set([
        l.q7.APP_CHANNEL,
        ...r.map((e) => {
            let [n] = e;
            return n;
        }),
    ]);
function p(e) {
    let n = new Set(e.supported_surfaces ?? []);
    return (e.preview_supported_surfaces ?? []).filter((e) => s.has(e) && !n.has(e));
}
let f = new Set(["app_channel", l.q7.ACTIVITY, l.q7.VOICE_CHANNEL]);
t.d(
    n,
    {},
    {
        DO: p,
        Dy: function (e, n, t) {
            var u;
            let c,
                s = [...new Set([...(e.preview_supported_surfaces ?? []), ...(e.supported_surfaces ?? [])])],
                f = "adds_surfaces" === t ? p(e) : [],
                o = "adds_surfaces" === t ? (n?.newAppChannels ?? []) : [],
                h = "user" === e.install_scope,
                d = h ? l.q7.ACTIVITY : l.q7.APP_CHANNEL,
                v = n?.previewAppChannels ?? [],
                C =
                    v.length > 0
                        ? v.map((e) => {
                              let n = h ? f.includes(d) : o.includes(e);
                              return {
                                  key: `channel:${e}`,
                                  icon: "app_channel",
                                  label: `#${e}`,
                                  isNew: n,
                                  creates: !h && ("first_publish" === t || n),
                              };
                          })
                        : s.includes(l.q7.APP_CHANNEL)
                          ? [
                                {
                                    key: "channel",
                                    icon: "app_channel",
                                    label: i.intl.string(a.default.xI4N6Q),
                                    isNew: f.includes(d),
                                    creates: !h && ("first_publish" === t || f.includes(d)),
                                },
                            ]
                          : [],
                w = ((u = C.length > 0 && h ? s.filter((e) => e !== l.q7.ACTIVITY) : s),
                (0 ===
                    (c = r.filter((e) => {
                        let [n] = e;
                        return u.includes(n);
                    })).length && u.includes(l.q7.APPLICATION_COMMANDS)
                    ? r.filter((e) => {
                          let [n] = e;
                          return n === l.q7.BOT;
                      })
                    : c
                ).map((e) => {
                    let [n, t] = e;
                    return { surface: n, label: i.intl.string(t) };
                })).map((e) => {
                    let { surface: n, label: t } = e;
                    return { key: `surface:${n}`, icon: n, label: t, isNew: f.includes(n), creates: !1 };
                });
            return [...C, ...w];
        },
        Ig: function (e) {
            return e.filter((e) => !f.has(e.icon));
        },
        N: r,
        a1: function (e, n, t) {
            return null == n || !0 === n.safetyHold
                ? null
                : (0, u.l)(n.publishState)
                  ? p(e).length > 0 || (n.newAppChannels ?? []).length > 0 || null != t
                      ? "adds_surfaces"
                      : null
                  : "first_publish";
        },
        sP: c,
    },
);
