var l = n(477900),
    s = n(582128),
    r = n(607399),
    d = n(855986),
    i = n(289873),
    c = n(396478),
    a = n(58736),
    h = n(351894),
    u = n(353202),
    p = n(413599),
    j = n(967198),
    o = n(146587),
    x = n(326879);
function A(e) {
    let t,
        { channelId: n } = e,
        s = (0, d.bG)([p.A], () => p.A.theme);
    return (
        (t =
            null != n
                ? (0, l.jsx)(i.y, { type: i.y.Type.SPINNING_CIRCLE })
                : (0, l.jsx)(c.SG, { note: o.intl.string(o.t["LTr+x9"]), children: o.intl.string(o.t.ai6Lbr) })),
        (0, l.jsxs)("div", {
            className: x.j,
            children: [
                r.Fr && (0, l.jsx)(a.Ay, { keepToastsBelow: !0, children: null }),
                (0, l.jsx)(c.pp, { theme: s, children: t }),
            ],
        })
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t } = e;
            s.useEffect(() => {
                u.A.loadThread(t);
            });
            let n = (0, d.bG)([j.A], () => j.A.getGuildId()),
                r = (0, h.X)(n)?.content.EmptyState;
            return null != r
                ? (0, l.jsx)(r, { channelId: t, renderDefault: () => (0, l.jsx)(A, { channelId: t }) })
                : (0, l.jsx)(A, { channelId: t });
        },
    },
);
