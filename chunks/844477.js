var r = n(477900);
n(582128);
var i = n(503698),
    s = n.n(i),
    l = n(559106),
    a = n(866665),
    u = n(805251),
    o = n(926321),
    c = n(278416),
    d = n(318254),
    p = n(993408),
    f = n(325802),
    I = n(758836),
    m = n(146587),
    v = n(6919);
let g = (e) => {
        let { ref: t, ...n } = e;
        return (0, r.jsx)(l.vN, { children: (0, r.jsx)("div", { ref: t, ...n }) });
    },
    h = (e) => {
        let { className: t, tabIndex: n = 0 } = e,
            i = m.intl.string(m.t["+drfVi"]);
        return (0, r.jsx)(a.m, {
            text: m.intl.string(m.t.dCou7i),
            children: (0, r.jsx)(g, {
                className: s()(t, v.$),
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
            if (t.type === I.Le.DYNAMIC) return (0, r.jsx)(h, { className: n, tabIndex: i });
            if (t.type === I.Le.PROMOTION)
                return (0, r.jsx)("div", {
                    className: s()(n, v.$),
                    children: (0, r.jsx)(f.A, { promotion: t.promotion }),
                });
            let l = (function (e) {
                switch (e.type) {
                    case I.Le.BADGE_OVERRIDE:
                        return { type: { text: e.text } };
                    case I.Le.PROMO_DISCOUNT:
                        return {
                            type: { text: m.intl.formatToPlainString(m.t.nH5DSU, { percentage: e.percentOff }) },
                            icon: c.TagIcon,
                        };
                    case I.Le.PROMO_ORBS_BACK:
                        return {
                            type: { text: m.intl.formatToPlainString(m.t.ti90Eh, { orbCount: e.orbCount }) },
                            icon: d.OrbsIcon,
                        };
                    case I.Le.LIMITED_TIME:
                        var t;
                        let n;
                        return {
                            type: {
                                text:
                                    null == (n = null != (t = e.unpublishedAt) ? (0, p.WU)(t) : null)
                                        ? m.intl.string(m.t["h/uBCR"])
                                        : n > 1
                                          ? m.intl.formatToPlainString(m.t.Io7ozn, { days: n })
                                          : m.intl.string(m.t.Bc13HF),
                            },
                        };
                    case I.Le.NEW:
                        return { type: "new" };
                    case I.Le.ORBS_EXCLUSIVE:
                        return { type: { text: m.intl.string(m.t["0TmQRG"]) }, icon: d.OrbsIcon };
                    case I.Le.NITRO_EXCLUSIVE:
                        return { type: { text: m.intl.string(m.t.X3Ekj8) } };
                    default:
                        return null;
                }
            })(t);
            if (null == l) return null;
            let { type: a, icon: o } = l;
            return (0, r.jsx)("div", {
                className: s()(n, v.$),
                children: (0, r.jsx)(u.E, { type: a, variant: "inverted", icon: o }),
            });
        },
    },
);
