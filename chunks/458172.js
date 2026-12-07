t.d(e, { B: () => p });
var n = t(477900),
    r = t(582128),
    s = t(855986),
    i = t(935462),
    l = t(534514),
    c = t(834730),
    o = t(43990),
    d = t(235986),
    m = t(417869),
    u = t(936525),
    N = t(844768);
let x = function (a) {
    let { label: e, subLabel: t, icon: r } = a;
    return (0, n.jsxs)("div", {
        className: N.Lw,
        children: [
            (0, n.jsx)("div", { className: N.j3, children: (0, n.jsx)(r, { size: "md", color: "currentColor" }) }),
            (0, n.jsxs)("div", {
                className: N.ET,
                children: [
                    (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-default", children: e }),
                    null != t && (0, n.jsx)(c.E, { variant: "body-xs/normal", color: "text-subtle", children: t }),
                ],
            }),
        ],
    });
};
var h = t(792996);
function p(a) {
    let {
            platformType: e,
            onContinue: t,
            onClose: p,
            img: C,
            headerConnect: j,
            headerReconnect: g,
            body: b,
            learnMoreLink: E,
            valueProps: v,
        } = a,
        _ = (0, s.bG)([m.A], () => {
            let a = m.A.getAccount(null, e);
            return a?.twoWayLink === !1;
        });
    return (0, n.jsxs)(u.A, {
        children: [
            (0, n.jsxs)(i.rQ, {
                "data-migration-pending": !0,
                direction: d.A.Direction.VERTICAL,
                className: N.wx,
                separator: !1,
                children: [
                    (0, n.jsxs)("div", { className: N.bm, children: [C, " "] }),
                    (0, n.jsx)(l.D, {
                        className: N.DD,
                        variant: "heading-xl/semibold",
                        children: _ && null != g ? g : j,
                    }),
                    (0, n.jsx)(i.s_, { "data-migration-pending": !0, className: N.b, onClick: p }),
                ],
            }),
            (0, n.jsxs)(i.$m, {
                "data-migration-pending": !0,
                className: N.rf,
                children: [
                    (0, n.jsx)(c.E, { tag: "p", variant: "body-md/normal", color: "text-default", children: b }),
                    (0, n.jsx)("div", {
                        className: N.Mh,
                        children: v.map((a, e) => {
                            let { label: t, subLabel: s, icon: i } = a;
                            return (0, n.jsxs)(
                                r.Fragment,
                                {
                                    children: [
                                        (0, n.jsx)(x, { label: t, subLabel: s, icon: i }, t),
                                        e !== v.length - 1 && (0, n.jsx)("div", { className: N.Cs }),
                                    ],
                                },
                                t,
                            );
                        }),
                    }),
                    null != E
                        ? (0, n.jsx)(c.E, {
                              tag: "p",
                              variant: "body-sm/normal",
                              color: "text-default",
                              children: h.intl.format(h.t["/l3n+1"], { helpCenterLink: E }),
                          })
                        : null,
                ],
            }),
            (0, n.jsx)(i.jl, {
                "data-migration-pending": !0,
                className: N.qr,
                children: (0, n.jsx)("div", {
                    "data-button-hoisted-classname-wrapper": !0,
                    className: N.wC,
                    children: (0, n.jsx)(o.$, { variant: "primary", text: h.intl.string(h.t["3PatSz"]), onClick: t }),
                }),
            }),
        ],
    });
}
