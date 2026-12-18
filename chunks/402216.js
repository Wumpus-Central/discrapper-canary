var i,
    r = n(477900);
n(582128);
var a = n(503698),
    s = n.n(a),
    l = n(646514),
    o = n(805251),
    d = n(286134),
    c = n(146587),
    u = n(874888),
    _ = (((i = {}).RED = "RED"), (i.GRAY = "GRAY"), i);
let E = d.oY;
function f(e) {
    let { className: t, style: n, shape: i, look: a = "RED", size: _ = E.LARGE, count: f } = e,
        A = null != f && f > 1 ? c.intl.formatToPlainString(c.t.hOnBrr, { count: f }) : c.intl.string(c.t.dI3q4h),
        h = "GRAY" === a;
    return null == i || i === d.Qo.ROUND
        ? (0, r.jsx)("span", {
              className: s()(u.Z, t),
              style: n,
              children: (0, r.jsx)(o.E, { type: { text: A }, variant: h ? "secondary" : "notification" }),
          })
        : h
          ? (0, r.jsx)(d.Ay, { text: A, className: s()(t, u.O), disableColor: !0, shape: i, size: _, style: n })
          : (0, r.jsx)(d.Ay, {
                text: A,
                className: t,
                color: l.A.colors.BADGE_NOTIFICATION_BACKGROUND.css,
                shape: i,
                size: _,
                style: n,
            });
}
((f.Looks = _), (f.Sizes = E), n.d(t, {}, { Ay: f, ed: E, gv: _ }));
