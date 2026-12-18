var t = l(477900),
    i = l(582128),
    a = l(43990),
    r = l(331322),
    s = l(534514),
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
                disagreement: A,
                disagreementButtonVariant: m = "secondary",
                onAgree: p,
                onDisagree: x,
                modalType: j,
                channelId: f,
                guildId: N,
                "data-testid": C,
            } = e;
            i.useEffect(() => {
                (0, o.Bf)(j, f, N);
            }, [j, f, N]);
            let b = i.useCallback(() => {
                    ((0, o.mU)(o.IY.NSFW_CHANNEL_DISAGREE_CTA, j, f, N), x?.());
                }, [x, j, f, N]),
                I = i.useCallback(() => {
                    ((0, o.mU)(o.IY.NSFW_CHANNEL_AGREE_CTA, j, f, N), p?.());
                }, [p, j, f, N]),
                E = null != h && null != p ? (0, t.jsx)(a.$, { variant: g, text: h, onClick: I }, "agree") : null,
                y = null != A && null != x ? (0, t.jsx)(a.$, { variant: m, text: A, onClick: b }, "disagree") : null;
            return (0, t.jsxs)(r.B, {
                justify: "center",
                align: "center",
                direction: "vertical",
                gap: 16,
                className: u.XG,
                "data-testid": C,
                children: [
                    (0, t.jsxs)(r.B, {
                        gap: 8,
                        justify: "center",
                        align: "center",
                        direction: "vertical",
                        children: [
                            (0, t.jsx)(s.D, { variant: "heading-xl/semibold", className: u.DD, children: n }),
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
                    (0, t.jsx)(r.B, {
                        direction: "horizontal",
                        justify: "center",
                        align: "center",
                        gap: 16,
                        children: "primary" === m ? [E, y] : [y, E],
                    }),
                ],
            });
        },
    },
);
