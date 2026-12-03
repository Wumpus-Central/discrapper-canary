var n = r(477900),
    a = r(503698),
    o = r.n(a),
    s = r(805251),
    l = r(534514),
    i = r(28863),
    c = r(834730),
    u = r(489387);
function d(e) {
    let { badge: t } = e;
    if (null == t) return null;
    let r = (0, s.U)(t);
    return (0, n.jsx)("div", { className: u.badgeContainer, children: (0, n.jsx)(s.E, { variant: "primary", ...r }) });
}
function f(e) {
    let { body: t } = e;
    if (null == t) return null;
    let r = Array.isArray(t) ? t : [t];
    return 0 === r.length || r.every((e) => null == e || "" === e)
        ? null
        : (0, n.jsx)("div", {
              className: u.headerBody,
              children: r.map((e, t) => (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "none", children: e }, t)),
          });
}
r.d(
    t,
    {},
    {
        D: function (e) {
            let { title: t, body: r, badge: a, className: s, textLink: p } = e,
                m = p?.external ?? !0;
            return (0, n.jsxs)("div", {
                className: o()(u.header, s),
                children: [
                    (0, n.jsxs)("div", {
                        children: [
                            (0, n.jsx)(d, { badge: a }),
                            (0, n.jsx)(l.D, { variant: "heading-sm/semibold", className: u.title, children: t }),
                        ],
                    }),
                    (0, n.jsx)(f, { body: r }),
                    null != p &&
                        (0, n.jsx)(i.Anchor, {
                            onClick: p.onClick,
                            href: p.link,
                            target: m && null != p.link ? "_blank" : void 0,
                            rel: m && null != p.link ? "noopener noreferrer" : void 0,
                            children: (0, n.jsx)(c.E, {
                                variant: "body-sm/normal",
                                className: u.footerLink,
                                children: p.text,
                            }),
                        }),
                ],
            });
        },
    },
);
