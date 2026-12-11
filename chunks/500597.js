n.d(t, { oO: () => v, uK: () => A, kb: () => R });
var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(646514),
    s = n(20742),
    o = n(462887),
    c = n(534514),
    u = n(834730),
    m = n(430993),
    d = n(993077),
    g = n(695366),
    I = n(736653),
    x = n(975571),
    T = n(86379),
    f = n(652215),
    p = n(146587),
    h = n(764811);
function E(e) {
    let { className: t } = e,
        n = (0, I.Ay)(),
        i = (0, o.M)(n) ? "/assets/74570649d239edc8.svg" : "/assets/72378d7e29e72358.svg";
    return (0, r.jsxs)("div", {
        className: l()(h.kL, t),
        children: [
            (0, r.jsx)(c.D, { className: h.wx, variant: "heading-xl/semibold", children: p.intl.string(p.t.vwMEHS) }),
            (0, r.jsxs)(u.E, {
                className: h.h_,
                variant: "body-md/normal",
                color: "text-default",
                children: [
                    (0, r.jsx)("p", { children: p.intl.string(p.t.fev8MQ) }),
                    (0, r.jsx)("p", {
                        children: p.intl.format(p.t.IHxEJU, {
                            helpdeskArticle: x.A.getArticleURL(f.MVz.BLOCKED_PAYMENTS),
                        }),
                    }),
                ],
            }),
            (0, r.jsx)("img", { src: i, className: h.j0, alt: "Blocked Payments" }),
        ],
    });
}
function A() {
    return (0, r.jsx)(E, { className: h.W0 });
}
function v() {
    return (0, r.jsxs)(r.Fragment, {
        children: [(0, r.jsx)(s.rQ, {}), (0, r.jsx)(m.c, { children: (0, r.jsx)(E, { className: h.yl }) })],
    });
}
function R(e) {
    let { className: t } = e;
    return (0, T.Hp)()
        ? (0, r.jsxs)(d.Z, {
              className: l()(h.ek, t),
              type: d.Z.Types.CUSTOM,
              children: [
                  (0, r.jsx)(g.CircleErrorIcon, {
                      size: "custom",
                      width: 20,
                      height: 20,
                      className: h.XJ,
                      color: a.A.unsafe_rawColors.YELLOW_300.css,
                  }),
                  (0, r.jsx)(u.E, {
                      variant: "body-sm/normal",
                      children: p.intl.format(p.t.NYkcCh, {
                          helpdeskArticle: x.A.getArticleURL(f.MVz.BLOCKED_PAYMENTS),
                      }),
                  }),
              ],
          })
        : null;
}
