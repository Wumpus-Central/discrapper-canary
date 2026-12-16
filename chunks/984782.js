var l = t(951178),
    s = t(811587),
    u = t(258576),
    r = t(146587);
let a = [
    [l.q7.BOT, u.default.UnoAgo],
    [l.q7.ACTIVITY, u.default["I88/iG"]],
    [l.q7.VOICE_CHANNEL, u.default.skjf5I],
    [l.q7.PROFILE_WIDGET, u.default.gXY1x1],
    [l.q7.AUTOMOD, u.default.Q9ruoM],
    [l.q7.OVERLAY, u.default.KR5R34],
];
function i(e) {
    let n = a.filter((n) => {
        let [t] = n;
        return e.includes(t);
    });
    return (
        0 === n.length && e.includes(l.q7.APPLICATION_COMMANDS)
            ? a.filter((e) => {
                  let [n] = e;
                  return n === l.q7.BOT;
              })
            : n
    ).map((e) => {
        let [n, t] = e;
        return { surface: n, label: r.intl.string(t) };
    });
}
let c = { screen_capture: u.default["8/7kE7"], connect_user_to_voice: u.default.uvDWXa },
    p = new Set([
        l.q7.APP_CHANNEL,
        ...a.map((e) => {
            let [n] = e;
            return n;
        }),
    ]);
function d(e) {
    let n = new Set(e.supported_surfaces ?? []);
    return (e.preview_supported_surfaces ?? []).filter((e) => p.has(e) && !n.has(e));
}
let f = new Set(["app_channel", l.q7.ACTIVITY, l.q7.VOICE_CHANNEL]);
t.d(
    n,
    {},
    {
        DO: d,
        Dy: function (e, n, t) {
            let s = [...new Set([...(e.preview_supported_surfaces ?? []), ...(e.supported_surfaces ?? [])])],
                a = "adds_surfaces" === t ? d(e) : [],
                c = "adds_surfaces" === t ? (n?.newAppChannels ?? []) : [],
                p = "user" === e.install_scope,
                f = p ? l.q7.ACTIVITY : l.q7.APP_CHANNEL,
                _ = n?.previewAppChannels ?? [],
                h =
                    _.length > 0
                        ? _.map((e) => {
                              let n = p ? a.includes(f) : c.includes(e);
                              return {
                                  key: `channel:${e}`,
                                  icon: "app_channel",
                                  label: `#${e}`,
                                  isNew: n,
                                  creates: !p && ("first_publish" === t || n),
                              };
                          })
                        : s.includes(l.q7.APP_CHANNEL)
                          ? [
                                {
                                    key: "channel",
                                    icon: "app_channel",
                                    label: r.intl.string(u.default.xI4N6Q),
                                    isNew: a.includes(f),
                                    creates: !p && ("first_publish" === t || a.includes(f)),
                                },
                            ]
                          : [],
                o = i(h.length > 0 && p ? s.filter((e) => e !== l.q7.ACTIVITY) : s).map((e) => {
                    let { surface: n, label: t } = e;
                    return { key: `surface:${n}`, icon: n, label: t, isNew: a.includes(n), creates: !1 };
                });
            return [...h, ...o];
        },
        Ig: function (e) {
            return e.filter((e) => !f.has(e.icon));
        },
        N: a,
        Qg: function (e, n, t) {
            return (
                "guild" === e &&
                null != n &&
                (0, s.lE)(n.publishState) &&
                !1 === t &&
                null != n.views &&
                !n.views.placed
            );
        },
        Zb: i,
        a1: function (e, n, t) {
            return null == n || !0 === n.safetyHold
                ? null
                : (0, s.lE)(n.publishState)
                  ? d(e).length > 0 || (n.newAppChannels ?? []).length > 0 || null != t
                      ? "adds_surfaces"
                      : null
                  : "first_publish";
        },
        sP: c,
    },
);
