var r = n(582128),
    o = n(855986),
    a = n(617617),
    i = n(217366),
    l = n(513425),
    s = n(404373),
    _ = n(260498),
    c = n(189714),
    d = n(722701);
let p = [_.Ay, l.A, d.A, i.Ay, a.A];
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return _.Ay.isProjectDeleting(e) || (0, c.j)(a.A.settings, e)
        ? null
        : l.A.isThinking(e) || _.Ay.isProjectRunning(e) || d.A.getPublishStatus(e)?.publishing === !0
          ? "working"
          : (0, s.tz)(e)
            ? "unread"
            : t && null != l.A.getFinishedAt(e)
              ? "working"
              : null;
}
n.d(
    t,
    {},
    {
        AK: u,
        Nl: p,
        yX: function (e) {
            let [t, n] = r.useState(!1),
                a = (0, o.bG)(p, () => u(e, t), [e, t]);
            return (t !== ("working" === a) && n("working" === a), a);
        },
    },
);
