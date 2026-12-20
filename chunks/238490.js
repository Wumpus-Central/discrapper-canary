var l = n(598748),
    u = n(142288),
    a = n(951178),
    r = n(696645),
    i = n(373677);
let o =
    221552 == n.j
        ? {
              frame: (e) => e.hasFrame,
              widget: (e) => e.hasProfileWidget,
              overlay: (e) => !0 === e.hasOverlay,
              bot: (e) => !0 === e.hasBotDm,
          }
        : null;
function d(e) {
    let { installScope: t, previewReady: n, integrationInstalled: l, botPermissionsChanged: u } = e;
    return !!n && null != l && (!!u || ("user" !== t && !l));
}
n.d(
    t,
    {},
    {
        P5: function (e, t) {
            let { legacy: n, widgetResolvable: l, botDmResolvable: u } = t;
            return null == e || 0 === e.length
                ? n
                : {
                      hasFrame: (0, i.Hc)(e),
                      hasProfileWidget: l && e.includes(a.q7.PROFILE_WIDGET),
                      hasBotDm: u && (e.includes(a.q7.BOT) || e.includes(a.q7.APPLICATION_COMMANDS)),
                  };
        },
        Qg: d,
        Qs: function (e, t) {
            return null != e && t.modes.includes(e) ? e : t.defaultMode;
        },
        Xm: function (e) {
            let t = r.N.filter((t) => o[t](e));
            return {
                modes: t,
                defaultMode: t[0] ?? null,
                showModeSwitch: t.length > 1,
                profileState: (function (e) {
                    let { installScope: t, ownerAuthorizationRevoked: n, testAppAuthorizationMissing: l } = e;
                    return "user" === t && !0 === n
                        ? "unavailable-authorization-revoked"
                        : "guild" === t && !0 === l
                          ? "unavailable-not-authorized"
                          : "available";
                })(e),
            };
        },
        aN: function (e, t) {
            return "bot" === e && d({ ...t, botPermissionsChanged: !1 });
        },
        yZ: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                t = (0, u.n7)(e),
                n = null != e[l.m.MINI_PROFILE];
            return { hasMainCard: t, hasPopoutCard: n, hasAny: t || n };
        },
        yf: function (e, t) {
            return ("frame" === t && e.modes.includes("frame")) || 0 === e.modes.length;
        },
    },
);
