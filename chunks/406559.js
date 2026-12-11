var i = t(477900),
    l = t(582128),
    s = t(43105),
    a = t(447404),
    r = t(676279),
    o = t(49999),
    c = t(146587),
    u = t(130496),
    d = t(876708),
    A = t(642313);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { markAsDismissed: n, targetElementRef: t, premiumSoundCount: h, isSuppressed: m, onTryItOut: g } = e,
                { preventIdle: C, allowIdle: x } = (0, a.o)("popup"),
                f = !m;
            l.useEffect(() => {
                if (f) return (C(), () => x());
            }, [f, C, x]);
            let p = (0, r.TM)() ? d.A : A.A;
            return (0, i.jsx)(s.A, {
                targetElementRef: t,
                shouldShow: !m,
                title: c.intl.formatToPlainString(u.default.DNhduu, { count: h }),
                body: c.intl.string(u.default.LC5GUk),
                badge: { text: c.intl.string(c.t.oW0eUd) },
                graphic: { type: "video", src: p, loop: !0, loopAt: 5 },
                actions: [
                    {
                        text: c.intl.string(u.default.sMaBDv),
                        onClick: () => {
                            (n(o.i.TAKE_ACTION), g());
                        },
                    },
                ],
                onRequestClose: () => n(o.i.USER_DISMISS),
                size: "lg",
                position: "top",
                alignmentStrategy: "trigger-center",
                gradientColor: "nitro-pink",
            });
        },
    },
);
