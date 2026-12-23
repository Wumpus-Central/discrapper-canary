i.d(n, { E: () => v, c: () => b });
var l = i(477900);
i(582128);
var t = i(855986),
    o = i(477782),
    r = i(138134),
    c = i(865116),
    a = i(928658);
let d = (0, i(945810).mj)({
    name: "2026-11-iar-guild-reporting-desktop",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var s = i(287809),
    u = i(813533),
    g = i(146587);
function v(e, n) {
    let { isEligible: i = !0, showIcon: t = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        c = (0, u.A)(e);
    return !(function (e) {
        let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            { enabled: i } = d.useConfig({ location: e }, { autoTrackExposure: n });
        return n && i;
    })(n, i && !c)
        ? null
        : (0, l.jsx)(o.Dr, {
              id: "report-guild",
              label: g.intl.string(g.t.Aen9eh),
              icon: t ? r.FlagIcon : void 0,
              leadingAccessory: t ? { type: "icon", icon: r.FlagIcon } : void 0,
              action: () => (0, a.b1)(e, n),
          });
}
function b(e) {
    let n = (0, t.bG)([c.Ay], () => c.Ay.get("iar_testing")),
        i = (0, t.bG)([s.default], () => s.default.getCurrentUser());
    return null != i && i.isStaff() && n
        ? (0, l.jsx)(o.Dr, {
              id: "staff-test-guild-report",
              label: "[STAFF] Test Guild Report",
              action: () => (0, a.RV)(e, "web_guild_context_menu"),
              icon: r.FlagIcon,
              color: "danger",
          })
        : null;
}
