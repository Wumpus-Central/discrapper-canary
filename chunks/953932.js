var r = n(477900),
    a = n(582128),
    i = n(821609),
    l = n(975571),
    s = n(489496),
    o = n(652215),
    u = n(792996),
    c = n(353796);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onEnableClips: t } = e,
                n = a.useCallback(() => {
                    window.open(l.A.getArticleURL(o.MVz.CLIPS), "_blank", "noopener,noreferrer");
                }, []),
                d = a.useCallback(() => {
                    null != t ? t() : s.yO({ clipsEnabled: !0, trackAnalytics: !0 });
                }, [t]);
            return (0, r.jsxs)("div", {
                className: c.o,
                children: [
                    (0, r.jsx)(i.$, { onClick: n, text: u.intl.string(u.t.hvVgAZ), variant: "secondary", size: "sm" }),
                    (0, r.jsx)(i.$, { onClick: d, text: u.intl.string(u.t.h8rgrK), variant: "primary", size: "sm" }),
                ],
            });
        },
    },
);
