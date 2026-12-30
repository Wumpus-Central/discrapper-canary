var n = t(260498),
    u = t(951178),
    r = t(811587),
    s = t(215380),
    a = t(146587);
let i = [
    [u.q7.BOT, s.default.UnoAgo],
    [u.q7.ACTIVITY, s.default["I88/iG"]],
    [u.q7.VOICE_CHANNEL, s.default.skjf5I],
    [u.q7.PROFILE_WIDGET, s.default.gXY1x1],
    [u.q7.AUTOMOD, s.default.Q9ruoM],
    [u.q7.OVERLAY, s.default.KR5R34],
];
function c(e) {
    let l = i.filter((l) => {
        let [t] = l;
        return e.includes(t);
    });
    return (
        0 === l.length && e.includes(u.q7.APPLICATION_COMMANDS)
            ? i.filter((e) => {
                  let [l] = e;
                  return l === u.q7.BOT;
              })
            : l
    ).map((e) => {
        let [l, t] = e;
        return { surface: l, label: a.intl.string(t) };
    });
}
let p = { screen_capture: s.default["8/7kE7"], connect_user_to_voice: s.default.uvDWXa },
    d = new Set([
        u.q7.APP_CHANNEL,
        ...i.map((e) => {
            let [l] = e;
            return l;
        }),
    ]);
function f(e) {
    let l = new Set(e.supported_surfaces ?? []);
    return (e.preview_supported_surfaces ?? []).filter((e) => d.has(e) && !l.has(e));
}
let _ = new Set(["app_channel", u.q7.ACTIVITY, u.q7.VOICE_CHANNEL]);
t.d(
    l,
    {},
    {
        DO: f,
        Dy: function (e, l, t) {
            let n = [...new Set([...(e.preview_supported_surfaces ?? []), ...(e.supported_surfaces ?? [])])],
                r = "adds_surfaces" === t ? f(e) : [],
                i = "adds_surfaces" === t ? (l?.newAppChannels ?? []) : [],
                p = "user" === e.install_scope,
                d = p ? u.q7.ACTIVITY : u.q7.APP_CHANNEL,
                _ = l?.previewAppChannels ?? [],
                o =
                    _.length > 0
                        ? _.map((e) => {
                              let l = p ? r.includes(d) : i.includes(e);
                              return {
                                  key: `channel:${e}`,
                                  icon: "app_channel",
                                  label: `#${e}`,
                                  isNew: l,
                                  creates: !p && ("first_publish" === t || l),
                              };
                          })
                        : n.includes(u.q7.APP_CHANNEL)
                          ? [
                                {
                                    key: "channel",
                                    icon: "app_channel",
                                    label: a.intl.string(s.default.xI4N6Q),
                                    isNew: r.includes(d),
                                    creates: !p && ("first_publish" === t || r.includes(d)),
                                },
                            ]
                          : [],
                h = c(o.length > 0 && p ? n.filter((e) => e !== u.q7.ACTIVITY) : n).map((e) => {
                    let { surface: l, label: t } = e;
                    return { key: `surface:${l}`, icon: l, label: t, isNew: r.includes(l), creates: !1 };
                });
            return [...o, ...h];
        },
        Ig: function (e) {
            return e.filter((e) => !_.has(e.icon));
        },
        N: i,
        Qg: function (e, l, t) {
            return (
                "guild" === e &&
                null != l &&
                (0, r.lE)(l.publishState) &&
                !1 === t &&
                null != l.views &&
                !l.views.placed
            );
        },
        Uw: function (e, l, t) {
            let u = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            return (
                !u &&
                null != l &&
                !0 !== l.safetyHold &&
                !0 !== l.coverCleared &&
                !!(0, r.lE)(l.publishState) &&
                !!(0, n.PV)(e) &&
                null === (t?.preview_cover_image !== void 0 ? t.preview_cover_image : t?.cover_image)
            );
        },
        Zb: c,
        a1: function (e, l, t) {
            return null == l || !0 === l.safetyHold
                ? null
                : (0, r.lE)(l.publishState)
                  ? f(e).length > 0 || (l.newAppChannels ?? []).length > 0 || null != t
                      ? "adds_surfaces"
                      : null
                  : "first_publish";
        },
        sP: p,
    },
);
