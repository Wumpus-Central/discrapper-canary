var i = e(582128),
    n = e(855986),
    u = e(617617),
    l = e(217366),
    o = e(245179),
    s = e(404373),
    p = e(277867),
    a = e(260498),
    c = e(189714),
    A = e(722701),
    g = e(894443);
let d = [a.Ay, o.A, A.A, g.A, l.Ay, u.A];
function h(t) {
    return A.A.getPublishStatus(t)?.publishing === !0;
}
function y(t) {
    if (o.A.isThinking(t) || g.A.isCopying(t)) return !0;
    if (!a.Ay.isProjectRunning(t)) return !1;
    let r = a.Ay.getProject(t);
    return null != r && a.Ay.isRailProject(r);
}
function f(t) {
    let r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return a.Ay.isProjectDeleting(t) || (0, c.j)(u.A.settings, t)
        ? null
        : y(t) || h(t)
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
            return a.Ay.isProjectDeleting(t) || (0, c.j)(u.A.settings, t)
                ? p.Mr.IDLE
                : (0, s.tz)(t)
                  ? (0, s.xp)(t) > 0
                      ? p.Mr.NEEDS_INPUT
                      : p.Mr.UNREAD
                  : y(t) || h(t)
                    ? p.Mr.WORKING
                    : p.Mr.IDLE;
        },
        pP: y,
        yX: function (t) {
            let [r, e] = i.useState(!1),
                u = (0, n.bG)(d, () => f(t, r), [t, r]);
            return (r !== ("working" === u) && e("working" === u), u);
        },
    },
);
