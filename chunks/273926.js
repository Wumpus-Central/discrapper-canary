var r = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    t = n(834730),
    c = n(150934);
if (221552 == n.j) var o = n(622629);
var i = n(143133),
    d = n(46054),
    u = n(31457),
    m = n(146587),
    h = n(290782),
    x = n(762062);
function j(e) {
    let { terms: s, channelId: n, className: l } = e;
    return (0, r.jsx)("div", {
        className: a()(x.qE, l),
        children: s.map((e, s) =>
            (0, r.jsxs)(
                "div",
                {
                    className: x.gJ,
                    children: [
                        (0, r.jsx)(t.E, { variant: "body-md/normal", color: "text-muted", children: `${s + 1}.` }),
                        (0, r.jsx)(t.E, {
                            variant: "body-md/normal",
                            className: x.RQ,
                            children: d.A.parseGuildVerificationFormRule(e, !0, { channelId: n }),
                        }),
                    ],
                },
                `term-${s}`,
            ),
        ),
    });
}
function v(e) {
    let { onChange: s, checked: n, disabled: l } = e;
    return (0, r.jsx)("div", {
        className: x.kv,
        children: (0, r.jsx)(c.S, { checked: !!n, onChange: s, disabled: l, label: m.intl.string(m.t["2EXfGJ"]) }),
    });
}
n.d(
    s,
    {},
    {
        LK: function (e) {
            let { formField: s } = e;
            return (0, r.jsx)(u.fu, {
                icon: o.BookCheckIcon,
                text: m.intl.string(m.t["2xbmoG"]),
                meetsRequirement: !!s.response,
            });
        },
        Ot: function (e) {
            let { channelId: s, formField: n, onChange: l } = e;
            return (0, r.jsxs)(u.cS, {
                title: m.intl.string((0, i.dU)(m.t["Q8OFN+"], h.default.dzonkk)),
                children: [
                    (0, r.jsx)(j, { className: x.n_, terms: n.values, channelId: s }),
                    (0, r.jsx)(v, { onChange: l, checked: n.response }),
                ],
            });
        },
    },
);
