var t = l(477900),
    i = l(582128),
    a = l(43990),
    s = l(331322),
    r = l(534514),
    c = l(834730),
    d = l(171576),
    u = l(349164);
l.d(
    n,
    {},
    {
        A: function (e) {
            let {
                title: n,
                subtitle: l,
                description: o,
                agreement: h,
                agreementButtonVariant: m = "primary",
                disagreement: A,
                disagreementButtonVariant: g = "secondary",
                onAgree: x,
                onDisagree: p,
                modalType: j,
                channelId: N,
                guildId: f,
                "data-testid": I,
            } = e;
            i.useEffect(() => {
                (0, d.Bf)(j, N, f);
            }, [j, N, f]);
            let C = i.useCallback(() => {
                    ((0, d.mU)(d.IY.NSFW_CHANNEL_DISAGREE_CTA, j, N, f), p?.());
                }, [p, j, N, f]),
                b = i.useCallback(() => {
                    ((0, d.mU)(d.IY.NSFW_CHANNEL_AGREE_CTA, j, N, f), x?.());
                }, [x, j, N, f]),
                y = null != h && null != x ? (0, t.jsx)(a.$, { variant: m, text: h, onClick: b }, "agree") : null,
                E = null != A && null != p ? (0, t.jsx)(a.$, { variant: g, text: A, onClick: C }, "disagree") : null;
            return (0, t.jsxs)(s.B, {
                justify: "center",
                align: "center",
                direction: "vertical",
                gap: 16,
                className: u.XG,
                "data-testid": I,
                children: [
                    (0, t.jsxs)(s.B, {
                        gap: 8,
                        justify: "center",
                        align: "center",
                        direction: "vertical",
                        children: [
                            (0, t.jsx)(r.D, { variant: "heading-xl/semibold", className: u.DD, children: n }),
                            null != l
                                ? (0, t.jsx)(c.E, {
                                      variant: "body-md/medium",
                                      className: u.VA,
                                      color: "text-muted",
                                      children: l,
                                  })
                                : null,
                            (0, t.jsx)(c.E, {
                                variant: "body-md/medium",
                                className: u.h_,
                                color: "text-subtle",
                                children: o,
                            }),
                        ],
                    }),
                    (0, t.jsx)(s.B, {
                        direction: "horizontal",
                        justify: "center",
                        align: "center",
                        gap: 16,
                        children: "primary" === g ? [y, E] : [E, y],
                    }),
                ],
            });
        },
    },
);
