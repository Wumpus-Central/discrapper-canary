var i = n(477900),
    l = n(582128),
    a = n(534514),
    s = n(834730),
    r = n(43990),
    o = n(597798),
    c = n(134294),
    d = n(468007),
    u = n(164617),
    p = n(47167),
    h = n(202384),
    A = n(51758),
    m = n(478752),
    g = n(141035),
    x = n(175203),
    C = n(426660),
    f = n(806931),
    I = n(146587),
    N = n(211164),
    E = n(853325);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { participants: t, channel: n, hasConnectPermission: y } = e,
                j = t.filter(f.Xw),
                T = (0, A.H)(n.guild_id),
                _ = null != (0, c.DA)("ChannelCallEmpty", n.id, y),
                v = l.useCallback(() => {
                    function e() {
                        _ ? (0, d.A)(n) : o.default.selectVoiceChannel(n.id);
                    }
                    T ? (0, h.Ze)(n.guild_id, e) : e();
                }, [n, T, _]),
                S = 4 === j.length ? 2 : 3,
                P = (0, p.Ay)(n),
                O = (0, m.R)("ChannelCallEmpty");
            return (0, i.jsxs)("div", {
                className: E.kL,
                children: [
                    (0, i.jsx)(C.A, { disableAnimation: O }),
                    (0, i.jsx)("div", {
                        className: E.os,
                        style: { maxWidth: 168 * S },
                        children: j
                            .slice(0, 5)
                            .map((e) =>
                                (0, i.jsx)(
                                    x.Ay,
                                    {
                                        participant: e,
                                        channel: n,
                                        className: E.Vs,
                                        inCall: !0,
                                        noVideoRender: !0,
                                        popoutType: u.N.NO_POPOUT,
                                        width: 48,
                                    },
                                    e.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)(a.D, { className: E.HA, variant: "heading-xxl/semibold", children: P }),
                    (0, i.jsx)("div", {
                        className: E.Nu,
                        children: (0, i.jsx)(s.E, {
                            color: "text-default",
                            variant: "body-sm/normal",
                            children:
                                0 === j.length
                                    ? I.intl.string(I.t.zSqdrS)
                                    : 1 === j.length
                                      ? I.intl.formatToPlainString(I.t.BUyJIG, { a: (0, g.A)(n, j[0]) })
                                      : 2 === j.length
                                        ? I.intl.formatToPlainString(I.t["dcyZf/"], {
                                              a: (0, g.A)(n, j[0]),
                                              b: (0, g.A)(n, j[1]),
                                          })
                                        : j.length > 2
                                          ? I.intl.formatToPlainString(I.t["44/Obu"], {
                                                a: (0, g.A)(n, j[0]),
                                                b: (0, g.A)(n, j[1]),
                                                n: j.length - 2,
                                            })
                                          : void 0,
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: E.PD,
                        children: (0, i.jsx)(r.$, {
                            variant: "overlay-primary",
                            text: y
                                ? I.intl.string(_ ? N.default["4nIedb"] : I.t["96ANUN"])
                                : I.intl.string(I.t.TVBCKZ),
                            onClick: v,
                            disabled: !y,
                        }),
                    }),
                ],
            });
        },
    },
);
