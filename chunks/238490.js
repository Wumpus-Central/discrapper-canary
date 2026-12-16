var l = n(951178),
    u = n(696645),
    i = n(373677);
let r =
    221552 == n.j
        ? {
              frame: (e) => e.hasFrame,
              widget: (e) => e.hasProfileWidget,
              overlay: (e) => !0 === e.hasOverlay,
              bot: (e) => !0 === e.hasBotDm,
          }
        : null;
function a(e) {
    let { installScope: t, previewReady: n, integrationInstalled: l, botPermissionsChanged: u } = e;
    return !!n && null != l && (!!u || ("user" !== t && !l));
}
n.d(
    t,
    {},
    {
        P5: function (e, t) {
            let { legacy: n, widgetResolvable: u, botDmResolvable: r } = t;
            return null == e || 0 === e.length
                ? n
                : {
                      hasFrame: (0, i.Hc)(e),
                      hasProfileWidget: u && e.includes(l.q7.PROFILE_WIDGET),
                      hasBotDm: r && (e.includes(l.q7.BOT) || e.includes(l.q7.APPLICATION_COMMANDS)),
                  };
        },
        Qg: a,
        Qs: function (e, t) {
            return null != e && t.modes.includes(e) ? e : t.defaultMode;
        },
        Xm: function (e) {
            let t = u.N.filter((t) => r[t](e));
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
            return "bot" === e && a({ ...t, botPermissionsChanged: !1 });
        },
        yZ: function (e) {
            let t = e.widgetTop && e.widgetBottom,
                n = e.miniProfile;
            return { hasMainCard: t, hasPopoutCard: n, hasAny: t || n };
        },
        yf: function (e, t) {
            return ("frame" === t && e.modes.includes("frame")) || 0 === e.modes.length;
        },
    },
);
