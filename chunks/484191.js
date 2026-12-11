var i = n(477900),
    l = n(582128),
    a = n(534514),
    s = n(834730),
    r = n(43990),
    o = n(597798),
    c = n(134294),
    d = n(468007),
    u = n(164617),
    h = n(47167),
    p = n(202384),
    m = n(51758),
    A = n(478752),
    f = n(141035),
    g = n(175203),
    x = n(426660),
    C = n(806931),
    y = n(146587),
    I = n(148052),
    j = n(853325);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { participants: t, channel: n, hasConnectPermission: v } = e,
                N = t.filter(C.Xw),
                E = (0, m.H)(n.guild_id),
                b = null != (0, c.DA)("ChannelCallEmpty", n.id, v),
                S = l.useCallback(() => {
                    function e() {
                        b ? (0, d.A)(n) : o.default.selectVoiceChannel(n.id);
                    }
                    E ? (0, p.Ze)(n.guild_id, e) : e();
                }, [n, E, b]),
                T = 4 === N.length ? 2 : 3,
                _ = (0, h.Ay)(n),
                R = (0, A.R)("ChannelCallEmpty");
            return (0, i.jsxs)("div", {
                className: j.kL,
                children: [
                    (0, i.jsx)(x.A, { disableAnimation: R }),
                    (0, i.jsx)("div", {
                        className: j.os,
                        style: { maxWidth: 168 * T },
                        children: N.slice(0, 5).map((e) =>
                            (0, i.jsx)(
                                g.Ay,
                                {
                                    participant: e,
                                    channel: n,
                                    className: j.Vs,
                                    inCall: !0,
                                    noVideoRender: !0,
                                    popoutType: u.N.NO_POPOUT,
                                    width: 48,
                                },
                                e.id,
                            ),
                        ),
                    }),
                    (0, i.jsx)(a.D, { className: j.HA, variant: "heading-xxl/semibold", children: _ }),
                    (0, i.jsx)("div", {
                        className: j.Nu,
                        children: (0, i.jsx)(s.E, {
                            color: "text-default",
                            variant: "body-sm/normal",
                            children:
                                0 === N.length
                                    ? y.intl.string(y.t.zSqdrS)
                                    : 1 === N.length
                                      ? y.intl.formatToPlainString(y.t.BUyJIG, { a: (0, f.A)(n, N[0]) })
                                      : 2 === N.length
                                        ? y.intl.formatToPlainString(y.t["dcyZf/"], {
                                              a: (0, f.A)(n, N[0]),
                                              b: (0, f.A)(n, N[1]),
                                          })
                                        : N.length > 2
                                          ? y.intl.formatToPlainString(y.t["44/Obu"], {
                                                a: (0, f.A)(n, N[0]),
                                                b: (0, f.A)(n, N[1]),
                                                n: N.length - 2,
                                            })
                                          : void 0,
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: j.PD,
                        children: (0, i.jsx)(r.$, {
                            variant: "overlay-primary",
                            text: v
                                ? y.intl.string(b ? I.default["4nIedb"] : y.t["96ANUN"])
                                : y.intl.string(y.t.TVBCKZ),
                            onClick: S,
                            disabled: !v,
                        }),
                    }),
                ],
            });
        },
    },
);
