var l = t(598748),
    u = t(142288),
    a = t(951178),
    r = t(696645),
    i = t(373677);
let o = {
    frame: (e) => e.hasFrame,
    widget: (e) => e.hasProfileWidget,
    overlay: (e) => !0 === e.hasOverlay,
    bot: (e) => !0 === e.hasBotDm,
};
function s(e) {
    let { installScope: n, previewReady: t, integrationInstalled: l, botPermissionsChanged: u } = e;
    return !!t && null != l && (!!u || ("user" !== n && !l));
}
t.d(
    n,
    {},
    {
        P5: function (e, n) {
            let { legacy: t, widgetResolvable: l, botDmResolvable: u } = n;
            return null == e || 0 === e.length
                ? t
                : {
                      hasFrame: (0, i.Hc)(e),
                      hasProfileWidget: l && e.includes(a.q7.PROFILE_WIDGET),
                      hasBotDm: u && (e.includes(a.q7.BOT) || e.includes(a.q7.APPLICATION_COMMANDS)),
                  };
        },
        Qg: s,
        Qs: function (e, n) {
            return null != e && n.modes.includes(e) ? e : n.defaultMode;
        },
        Xm: function (e) {
            let n = r.N.filter((n) => o[n](e));
            return {
                modes: n,
                defaultMode: n[0] ?? null,
                showModeSwitch: n.length > 1,
                profileState: (function (e) {
                    let { installScope: n, ownerAuthorizationRevoked: t, testAppAuthorizationMissing: l } = e;
                    return "user" === n && !0 === t
                        ? "unavailable-authorization-revoked"
                        : "guild" === n && !0 === l
                          ? "unavailable-not-authorized"
                          : "available";
                })(e),
            };
        },
        aN: function (e, n) {
            return "bot" === e && s({ ...n, botPermissionsChanged: !1 });
        },
        yZ: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                n = (0, u.n7)(e),
                t = null != e[l.m.MINI_PROFILE];
            return { hasMainCard: n, hasPopoutCard: t, hasAny: n || t };
        },
        yf: function (e, n) {
            return ("frame" === n && e.modes.includes("frame")) || 0 === e.modes.length;
        },
    },
);
