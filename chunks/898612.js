var l = a(477900);
a(582128);
var n = a(191023),
    r = a(140735),
    i = a(963027),
    s = a(47167),
    o = a(713654),
    u = a(403362),
    c = a(739455),
    d = a(2242),
    h = a(146587),
    m = a(669748);
function p(e) {
    let { channelId: t } = e,
        a = (0, c.fE)(t),
        u = (0, s.Ay)(a);
    if (null == a) return `[${h.intl.string(h.t.bz1PZX)}]`;
    let d = a.isMediaChannel() ? n.ImageIcon : (0, o._U)(a.type);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(r.A, { children: (0, i.Ay)({ channel: a }) }),
            (0, l.jsxs)("div", {
                "aria-hidden": !0,
                children: [null != d && (0, l.jsx)(d, { className: m.K, "aria-hidden": !0 }), u],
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
                case d.bN.CHANNEL:
                    return (0, l.jsx)(p, { channelId: e.ref_id });
                case d.bN.INTANGIBLE:
                    return e.name;
                default:
                    (0, u.xb)(e);
            }
        },
    },
);
