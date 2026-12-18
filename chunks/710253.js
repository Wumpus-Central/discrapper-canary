var n = a(477900);
a(582128);
var r = a(855986),
    s = a(939249),
    l = a(534890),
    i = a(834730),
    c = a(320448),
    o = a(47167),
    d = a(734057),
    u = a(385703),
    h = a(219087),
    m = a(486075),
    p = a(539233),
    x = a(640527),
    g = a(961431),
    k = a(98012);
function b(e) {
    let { origin: t } = e,
        a = (0, r.bG)([d.A], () => (null == t ? void 0 : d.A.getChannel(t)), [t]),
        h = (0, r.bG)([u.A], () => (null == t ? void 0 : u.A.getRememberedThread(t)?.name), [t]),
        g = (0, o.Ay)(a),
        b = (0, x.A)(t, g ?? h ?? "Conversation").displayName;
    return (0, n.jsxs)(s.D, {
        className: k.mV,
        "data-stack-join": !0,
        "aria-label": `Open conversation: ${b}`,
        onClick: () => (0, m.openCapThread)({ id: t }),
        children: [
            (0, n.jsx)(l.ChatIcon, { size: "xs", color: "currentColor" }),
            (0, n.jsx)(p.Ay, {
                channel: a,
                children: (0, n.jsx)(i.E, { variant: "body-xs/normal", color: "none", className: k.RT, children: b }),
            }),
            (0, n.jsx)(c.ChevronSmallRightIcon, { size: "xxs", color: "currentColor" }),
        ],
    });
}
a.d(
    t,
    {},
    {
        A: function (e) {
            let { link: t, threadId: a, stackMember: r = !1, children: s } = e,
                l = (0, h.A)(),
                i = (0, g._h)(t)?.channelId,
                c = null != i && i !== a;
            return c || r
                ? (0, n.jsxs)("div", {
                      ref: l,
                      className: c ? k.hB : k.TR,
                      "data-stack-card": r || void 0,
                      children: [c && (0, n.jsx)(b, { origin: i }), s],
                  })
                : s;
        },
    },
);
