var l = a(477900);
a(582128);
var n = a(191023),
    r = a(140735),
    i = a(963027),
    s = a(47167),
    o = a(713654),
    u = a(403362),
    c = a(739455),
    h = a(2242),
    d = a(146587),
    p = a(669748);
function m(e) {
    let { channelId: t } = e,
        a = (0, c.fE)(t),
        u = (0, s.Ay)(a);
    if (null == a) return `[${d.intl.string(d.t.bz1PZX)}]`;
    let h = a.isMediaChannel() ? n.ImageIcon : (0, o._U)(a.type);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(r.A, { children: (0, i.Ay)({ channel: a }) }),
            (0, l.jsxs)("div", {
                "aria-hidden": !0,
                children: [null != h && (0, l.jsx)(h, { className: p.K, "aria-hidden": !0 }), u],
            }),
        ],
    });
}
a.d(
    t,
    {},
    {
        A: function (e) {
            switch (e.ref_type) {
                case h.bN.CHANNEL:
                    return (0, l.jsx)(m, { channelId: e.ref_id });
                case h.bN.INTANGIBLE:
                    return e.name;
                default:
                    (0, u.xb)(e);
            }
        },
    },
);
