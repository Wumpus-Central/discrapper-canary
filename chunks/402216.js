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
function A(e) {
    let { className: t, style: n, shape: i, look: a = "RED", size: _ = E.LARGE, count: A } = e,
        f = null != A && A > 1 ? c.intl.formatToPlainString(c.t.hOnBrr, { count: A }) : c.intl.string(c.t.dI3q4h),
        h = "GRAY" === a;
    return null == i || i === d.Qo.ROUND
        ? (0, r.jsx)("span", {
              className: s()(u.Z, t),
              style: n,
              children: (0, r.jsx)(o.E, { type: { text: f }, variant: h ? "secondary" : "notification" }),
          })
        : h
          ? (0, r.jsx)(d.Ay, { text: f, className: s()(t, u.O), disableColor: !0, shape: i, size: _, style: n })
          : (0, r.jsx)(d.Ay, {
                text: f,
                className: t,
                color: l.A.colors.BADGE_NOTIFICATION_BACKGROUND.css,
                shape: i,
                size: _,
                style: n,
            });
}
((A.Looks = _), (A.Sizes = E), n.d(t, {}, { Ay: A, ed: E, gv: _ }));
