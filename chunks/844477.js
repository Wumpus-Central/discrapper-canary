var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(559106),
    s = n(866665),
    u = n(805251),
    o = n(926321),
    c = n(278416),
    d = n(318254),
    I = n(993408),
    p = n(325802),
    f = n(758836),
    m = n(792996),
    v = n(6919);
let g = (e) => {
        let { ref: t, ...n } = e;
        return (0, r.jsx)(a.vN, { children: (0, r.jsx)("div", { ref: t, ...n }) });
    },
    x = (e) => {
        let { className: t, tabIndex: n = 0 } = e,
            i = m.intl.string(m.t["+drfVi"]);
        return (0, r.jsx)(s.m, {
            text: m.intl.string(m.t.dCou7i),
            children: (0, r.jsx)(g, {
                className: l()(t, v.$),
                tabIndex: n,
                role: "img",
                "aria-label": i,
                children: (0, r.jsx)(u.E, { type: { text: i }, variant: "inverted", icon: o.DiceIcon }),
            }),
        });
    };
n.d(
    t,
    {},
    {
        A: (e) => {
            let { badge: t, className: n, tabIndex: i } = e;
            if (t.type === f.Le.DYNAMIC) return (0, r.jsx)(x, { className: n, tabIndex: i });
            if (t.type === f.Le.PROMOTION)
                return (0, r.jsx)("div", {
                    className: l()(n, v.$),
                    children: (0, r.jsx)(p.A, { promotion: t.promotion }),
                });
            let a = (function (e) {
                switch (e.type) {
                    case f.Le.BADGE_OVERRIDE:
                        return { type: { text: e.text } };
                    case f.Le.PROMO_DISCOUNT:
                        return {
                            type: { text: m.intl.formatToPlainString(m.t.nH5DSU, { percentage: e.percentOff }) },
                            icon: c.TagIcon,
                        };
                    case f.Le.PROMO_ORBS_BACK:
                        return {
                            type: { text: m.intl.formatToPlainString(m.t.ti90Eh, { orbCount: e.orbCount }) },
                            icon: d.OrbsIcon,
                        };
                    case f.Le.LIMITED_TIME:
                        var t;
                        let n;
                        return {
                            type: {
                                text:
                                    null == (n = null != (t = e.unpublishedAt) ? (0, I.WU)(t) : null)
                                        ? m.intl.string(m.t["h/uBCR"])
                                        : n > 1
                                          ? m.intl.formatToPlainString(m.t.Io7ozn, { days: n })
                                          : m.intl.string(m.t.Bc13HF),
                            },
                        };
                    case f.Le.NEW:
                        return { type: "new" };
                    case f.Le.ORBS_EXCLUSIVE:
                        return { type: { text: m.intl.string(m.t["0TmQRG"]) }, icon: d.OrbsIcon };
                    case f.Le.NITRO_EXCLUSIVE:
                        return { type: { text: m.intl.string(m.t.X3Ekj8) } };
                    default:
                        return null;
                }
            })(t);
            if (null == a) return null;
            let { type: s, icon: o } = a;
            return (0, r.jsx)("div", {
                className: l()(n, v.$),
                children: (0, r.jsx)(u.E, { type: s, variant: "inverted", icon: o }),
            });
        },
        s: x,
    },
);
