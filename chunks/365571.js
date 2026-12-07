t.d(n, { A: () => o });
var i = t(477900),
    l = t(582128),
    s = t(693879),
    a = t(661191);
let r = (0, t(945810).mj)({
    name: "2026-10-gdm-duration-timer",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function o(e) {
    let { callMessageId: n, className: t } = e,
        o = r.useConfig({ location: "PrivateChannelCallDuration" }).enabled,
        u = l.useMemo(() => ({ start: a.default.extractTimestamp(n) }), [n]);
    return o
        ? (0, i.jsx)("div", {
              className: t,
              children: (0, i.jsx)(s.z, { textColor: "text-feedback-positive", entry: u }),
          })
        : null;
}
