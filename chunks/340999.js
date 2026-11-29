r.d(t, { A: () => f });
var l = r(477900);
r(582128);
var n = r(503698),
    s = r.n(n),
    a = r(140735),
    i = r(289873),
    u = r(840091);
function o(e) {
    let { activity: t, className: r } = e;
    return "working" === t
        ? (0, l.jsx)("span", {
              className: s()(u.qS, r),
              "aria-hidden": !0,
              children: (0, l.jsx)(i.y, { type: i.t.SPINNING_CIRCLE_SIMPLE, className: u.u1, itemClassName: u.pu }),
          })
        : (0, l.jsx)("span", { className: s()(u.qS, u.Zm, r), "aria-hidden": !0 });
}
var d = r(258576),
    c = r(792996),
    p = r(402304);
let y = { working: d.default["Y8pS+n"], unread: d.default["N+3Pzk"] };
function f(e) {
    let { activity: t, className: r } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("span", { className: s()(p.a, r), children: (0, l.jsx)(o, { activity: t }) }),
            (0, l.jsx)(a.A, { children: c.intl.string(y[t]) }),
        ],
    });
}
