var t = l(477900),
    i = l(582128),
    a = l(43990),
    s = l(331322),
    r = l(534514),
    c = l(834730),
    o = l(171576),
    u = l(349164);
l.d(
    n,
    {},
    {
        A: function (e) {
            let {
                title: n,
                subtitle: l,
                description: d,
                agreement: h,
                agreementButtonVariant: g = "primary",
                disagreement: m,
                disagreementButtonVariant: A = "secondary",
                onAgree: p,
                onDisagree: j,
                modalType: f,
                channelId: x,
                guildId: N,
                "data-testid": b,
            } = e;
            i.useEffect(() => {
                (0, o.Bf)(f, x, N);
            }, [f, x, N]);
            let C = i.useCallback(() => {
                    ((0, o.mU)(o.IY.NSFW_CHANNEL_DISAGREE_CTA, f, x, N), j?.());
                }, [j, f, x, N]),
                I = i.useCallback(() => {
                    ((0, o.mU)(o.IY.NSFW_CHANNEL_AGREE_CTA, f, x, N), p?.());
                }, [p, f, x, N]),
                E = null != h && null != p ? (0, t.jsx)(a.$, { variant: g, text: h, onClick: I }, "agree") : null,
                _ = null != m && null != j ? (0, t.jsx)(a.$, { variant: A, text: m, onClick: C }, "disagree") : null;
            return (0, t.jsxs)(s.B, {
                justify: "center",
                align: "center",
                direction: "vertical",
                gap: 16,
                className: u.XG,
                "data-testid": b,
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
                                children: d,
                            }),
                        ],
                    }),
                    (0, t.jsx)(s.B, {
                        direction: "horizontal",
                        justify: "center",
                        align: "center",
                        gap: 16,
                        children: "primary" === A ? [E, _] : [_, E],
                    }),
                ],
            });
        },
    },
);
