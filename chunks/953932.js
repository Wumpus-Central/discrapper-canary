var a = n(477900),
    r = n(582128),
    i = n(43990),
    l = n(975571),
    s = n(627894),
    o = n(652215),
    u = n(146587),
    c = n(353796);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { onEnableClips: t } = e,
                n = r.useCallback(() => {
                    window.open(l.A.getArticleURL(o.MVz.CLIPS), "_blank", "noopener,noreferrer");
                }, []),
                d = r.useCallback(() => {
                    null != t ? t() : s.yO({ clipsEnabled: !0, trackAnalytics: !0 });
                }, [t]);
            return (0, a.jsxs)("div", {
                className: c.o,
                children: [
                    (0, a.jsx)(i.$, { onClick: n, text: u.intl.string(u.t.hvVgAZ), variant: "secondary", size: "sm" }),
                    (0, a.jsx)(i.$, { onClick: d, text: u.intl.string(u.t.h8rgrK), variant: "primary", size: "sm" }),
                ],
            });
        },
    },
);
