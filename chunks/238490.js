var r = n(951178),
    l = n(696645),
    u = n(373677);
let i =
    221552 == n.j
        ? {
              frame: (e) => e.hasFrame,
              widget: (e) => e.hasProfileWidget,
              overlay: (e) => !0 === e.hasOverlay,
              bot: (e) => !0 === e.hasBotDm,
          }
        : null;
function a(e) {
    let { installScope: t, previewReady: n, integrationInstalled: r, botPermissionsChanged: l } = e;
    return !!n && null != r && (!!l || ("user" !== t && !r));
}
n.d(
    t,
    {},
    {
        P5: function (e, t) {
            let { legacy: n, widgetResolvable: l, botDmResolvable: i } = t;
            return null == e || 0 === e.length
                ? n
                : {
                      hasFrame: (0, u.Hc)(e),
                      hasProfileWidget: l && e.includes(r.q7.PROFILE_WIDGET),
                      hasBotDm: i && (e.includes(r.q7.BOT) || e.includes(r.q7.APPLICATION_COMMANDS)),
                  };
        },
        Qg: a,
        Qs: function (e, t) {
            return null != e && t.modes.includes(e) ? e : t.defaultMode;
        },
        Xm: function (e) {
            let t = l.N.filter((t) => i[t](e));
            return {
                modes: t,
                defaultMode: t[0] ?? null,
                showModeSwitch: t.length > 1,
                profileState: (function (e) {
                    let { installScope: t, ownerAuthorizationRevoked: n, testAppAuthorizationMissing: r } = e;
                    return "user" === t && !0 === n
                        ? "unavailable-authorization-revoked"
                        : "guild" === t && !0 === r
                          ? "unavailable-not-authorized"
                          : "available";
                })(e),
            };
        },
        aN: function (e, t) {
            return "bot" === e && a({ ...t, botPermissionsChanged: !1 });
        },
        rO: function (e, t) {
            return (
                "bot" === e &&
                t.previewReady &&
                "user" !== t.installScope &&
                t.usesPreviewApp &&
                "live_current" === t.publishState &&
                !t.hasFrame
            );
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
