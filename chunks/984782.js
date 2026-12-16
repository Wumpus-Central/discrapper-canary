var l = t(951178),
    a = t(811587),
    u = t(258576),
    i = t(146587);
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
function p(e) {
    let n = new Set(e.supported_surfaces ?? []);
    return (e.preview_supported_surfaces ?? []).filter((e) => c.has(e) && !n.has(e));
}
let h = new Set(["app_channel", l.q7.ACTIVITY, l.q7.VOICE_CHANNEL]);
t.d(
    n,
    {},
    {
        DO: p,
        Dy: function (e, n, t) {
            var a;
            let s,
                c = [...new Set([...(e.preview_supported_surfaces ?? []), ...(e.supported_surfaces ?? [])])],
                h = "adds_surfaces" === t ? p(e) : [],
                f = "adds_surfaces" === t ? (n?.newAppChannels ?? []) : [],
                o = "user" === e.install_scope,
                d = o ? l.q7.ACTIVITY : l.q7.APP_CHANNEL,
                v = n?.previewAppChannels ?? [],
                C =
                    v.length > 0
                        ? v.map((e) => {
                              let n = o ? h.includes(d) : f.includes(e);
                              return {
                                  key: `channel:${e}`,
                                  icon: "app_channel",
                                  label: `#${e}`,
                                  isNew: n,
                                  creates: !o && ("first_publish" === t || n),
                              };
                          })
                        : c.includes(l.q7.APP_CHANNEL)
                          ? [
                                {
                                    key: "channel",
                                    icon: "app_channel",
                                    label: i.intl.string(u.default.xI4N6Q),
                                    isNew: h.includes(d),
                                    creates: !o && ("first_publish" === t || h.includes(d)),
                                },
                            ]
                          : [],
                m = ((a = C.length > 0 && o ? c.filter((e) => e !== l.q7.ACTIVITY) : c),
                (0 ===
                    (s = r.filter((e) => {
                        let [n] = e;
                        return a.includes(n);
                    })).length && a.includes(l.q7.APPLICATION_COMMANDS)
                    ? r.filter((e) => {
                          let [n] = e;
                          return n === l.q7.BOT;
                      })
                    : s
                ).map((e) => {
                    let [n, t] = e;
                    return { surface: n, label: i.intl.string(t) };
                })).map((e) => {
                    let { surface: n, label: t } = e;
                    return { key: `surface:${n}`, icon: n, label: t, isNew: h.includes(n), creates: !1 };
                });
            return [...C, ...m];
        },
        Ig: function (e) {
            return e.filter((e) => !h.has(e.icon));
        },
        N: r,
        Qg: function (e, n, t) {
            return (
                "guild" === e &&
                null != n &&
                (0, a.lE)(n.publishState) &&
                !1 === t &&
                null != n.views &&
                !n.views.placed
            );
        },
        a1: function (e, n, t) {
            return null == n || !0 === n.safetyHold
                ? null
                : (0, a.lE)(n.publishState)
                  ? p(e).length > 0 || (n.newAppChannels ?? []).length > 0 || null != t
                      ? "adds_surfaces"
                      : null
                  : "first_publish";
        },
        sP: s,
    },
);
