var l = t(951178),
    i = t(811587),
    u = t(258576),
    a = t(792996);
let r = [
        [l.q7.BOT, u.default.UnoAgo],
        [l.q7.ACTIVITY, u.default["I88/iG"]],
        [l.q7.VOICE_CHANNEL, u.default.skjf5I],
        [l.q7.PROFILE_WIDGET, u.default.gXY1x1],
        [l.q7.AUTOMOD, u.default.Q9ruoM],
        [l.q7.OVERLAY, u.default.KR5R34],
    ],
    s = { screen_capture: u.default["8/7kE7"], connect_user_to_voice: u.default.uvDWXa },
    c = new Set([
        l.q7.APP_CHANNEL,
        ...r.map((e) => {
            let [n] = e;
            return n;
        }),
    ]);
function o(e) {
    let n = new Set(e.supported_surfaces ?? []);
    return (e.preview_supported_surfaces ?? []).filter((e) => c.has(e) && !n.has(e));
}
t.d(
    n,
    {},
    {
        DO: o,
        Dy: function (e, n, t) {
            var i;
            let s,
                c = [...new Set([...(e.preview_supported_surfaces ?? []), ...(e.supported_surfaces ?? [])])],
                d = "adds_surfaces" === t ? o(e) : [],
                f = "adds_surfaces" === t ? (n?.newAppChannels ?? []) : [],
                p = "user" === e.install_scope,
                h = p ? l.q7.ACTIVITY : l.q7.APP_CHANNEL,
                g = n?.previewAppChannels ?? [],
                v =
                    g.length > 0
                        ? g.map((e) => {
                              let n = p ? d.includes(h) : f.includes(e);
                              return {
                                  key: `channel:${e}`,
                                  icon: "app_channel",
                                  label: `#${e}`,
                                  isNew: n,
                                  creates: !p && ("first_publish" === t || n),
                              };
                          })
                        : c.includes(l.q7.APP_CHANNEL)
                          ? [
                                {
                                    key: "channel",
                                    icon: "app_channel",
                                    label: a.intl.string(u.default.xI4N6Q),
                                    isNew: d.includes(h),
                                    creates: !p && ("first_publish" === t || d.includes(h)),
                                },
                            ]
                          : [],
                m = ((i = v.length > 0 && p ? c.filter((e) => e !== l.q7.ACTIVITY) : c),
                (0 ===
                    (s = r.filter((e) => {
                        let [n] = e;
                        return i.includes(n);
                    })).length && i.includes(l.q7.APPLICATION_COMMANDS)
                    ? r.filter((e) => {
                          let [n] = e;
                          return n === l.q7.BOT;
                      })
                    : s
                ).map((e) => {
                    let [n, t] = e;
                    return { surface: n, label: a.intl.string(t) };
                })).map((e) => {
                    let { surface: n, label: t } = e;
                    return { key: `surface:${n}`, icon: n, label: t, isNew: d.includes(n), creates: !1 };
                });
            return [...v, ...m];
        },
        N: r,
        a1: function (e, n, t) {
            return null == n || !0 === n.safetyHold
                ? null
                : (0, i.l)(n.publishState)
                  ? o(e).length > 0 || (n.newAppChannels ?? []).length > 0 || null != t
                      ? "adds_surfaces"
                      : null
                  : "first_publish";
        },
        sP: s,
    },
);
