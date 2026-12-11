n.d(e, { A: () => g });
var t = n(477900),
    i = n(582128),
    a = n(834730),
    r = n(396583),
    s = n(927813);
let u = (0, n(945810).mj)({
    name: "2026-09-invite-expiring-soon",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var o = n(330936),
    c = n(146587);
let d = s.A.Millis.MINUTE;
function m(l) {
    let { parts: e, location: n } = l,
        { enabled: i } = u.useConfig({ location: n });
    return i
        ? (0, t.jsx)(a.E, {
              tag: "span",
              variant: "body-sm/normal",
              color: "text-muted",
              children: (function (l) {
                  let { unit: e, value: n } = l;
                  switch (e) {
                      case "days":
                          return c.intl.formatToPlainString(c.t.l7PkYW, { numDays: n });
                      case "hours":
                          return c.intl.formatToPlainString(c.t.Ifgxdy, { numHours: n });
                      case "minutes":
                          return c.intl.formatToPlainString(c.t["5fXjSj"], { numMinutes: n });
                  }
              })(e),
          })
        : null;
}
function g(l) {
    var e;
    let { invite: n, location: a } = l,
        [s, u] = i.useState(() => Date.now()),
        c = ((e = o.TA), n?.guild != null && null == n.target_application && n.guild.id !== e)
            ? (function (l, e) {
                  if (null == l || "" === l) return null;
                  let n = Date.parse(l);
                  if (Number.isNaN(n)) return null;
                  let t = n - e;
                  if (t <= 0 || t > 6048e5) return null;
                  let i = Math.floor(t / 6e4);
                  return i >= 1440
                      ? { unit: "days", value: Math.floor(i / 1440) }
                      : i >= 60
                        ? { unit: "hours", value: Math.floor(i / 60) }
                        : { unit: "minutes", value: Math.max(1, i) };
              })(n?.expires_at, s)
            : null;
    return ((0, r.A)(() => u(Date.now()), null == c ? null : d), null == a || null == c)
        ? null
        : (0, t.jsx)(m, { parts: c, location: a });
}
