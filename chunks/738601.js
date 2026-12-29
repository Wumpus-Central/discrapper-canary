var i = e(582128),
    n = e(855986),
    u = e(617617),
    l = e(217366),
    o = e(245179),
    s = e(404373),
    a = e(277867),
    p = e(260498),
    c = e(189714),
    A = e(722701);
let d = [p.Ay, o.A, A.A, l.Ay, u.A];
function g(t) {
    return A.A.getPublishStatus(t)?.publishing === !0;
}
function h(t) {
    if (o.A.isThinking(t)) return !0;
    if (!p.Ay.isProjectRunning(t)) return !1;
    let r = p.Ay.getProject(t);
    return null != r && p.Ay.isRailProject(r);
}
function f(t) {
    let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return p.Ay.isProjectDeleting(t) || (0, c.j)(u.A.settings, t)
        ? null
        : h(t) || g(t)
          ? "working"
          : (0, s.tz)(t)
            ? "unread"
            : r && null != o.A.getFinishedAt(t)
              ? "working"
              : null;
}
e.d(
    r,
    {},
    {
        AK: f,
        Nl: d,
        Uf: function (t) {
            return p.Ay.isProjectDeleting(t) || (0, c.j)(u.A.settings, t)
                ? a.Mr.IDLE
                : (0, s.tz)(t)
                  ? (0, s.xp)(t) > 0
                      ? a.Mr.NEEDS_INPUT
                      : a.Mr.UNREAD
                  : h(t) || g(t)
                    ? a.Mr.WORKING
                    : a.Mr.IDLE;
        },
        pP: h,
        yX: function (t) {
            let [r, e] = i.useState(!1),
                u = (0, n.bG)(d, () => f(t, r), [t, r]);
            return (r !== ("working" === u) && e("working" === u), u);
        },
    },
);
