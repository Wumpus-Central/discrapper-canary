var e = s(477900),
    i = s(582128),
    n = s(164636),
    l = s(404938),
    o = s(492366),
    r = s(928658),
    c = s(440121),
    u = s(287809),
    k = s(427262),
    p = s(192311),
    d = s(327337),
    b = s(146587);
s.d(
    a,
    {},
    {
        default: function (t) {
            let {
                    userId: a,
                    channelId: s,
                    transitionState: C,
                    onBlock: h,
                    onBlockAndReport: f,
                    onClose: g,
                    onCancel: m,
                } = t,
                x = (0, p.W)(s),
                v = i.useCallback(() => {
                    o.A.blockUser(a, { location: d.Rx }, s).then(() => {
                        c.A.showBlockSuccessToast(a, s);
                    });
                }, [a, s]),
                j = i.useCallback(() => {
                    (v(), h(), g());
                }, [v, h, g]),
                w = i.useCallback(() => {
                    (v(), (0, r.jJ)(x), f(), g());
                }, [x, v, f, g]),
                y = i.useCallback(() => (m?.(), g?.(), Promise.resolve()), [m, g]),
                z = (0, n.bG)([u.default], () => u.default.getUser(a)),
                A = k.Ay.useName(z);
            return (0, e.jsx)(l.a, {
                transitionState: C,
                onClose: y,
                title: b.intl.formatToPlainString(b.t.x5pOn9, { name: A }),
                subtitle: b.intl.string(b.t.aedkso),
                actions: [
                    { text: b.intl.string(b.t["3pzujz"]), onClick: w, variant: "secondary" },
                    { text: b.intl.string(b.t.MzsUsp), onClick: j, variant: "primary" },
                ],
            });
        },
    },
);
