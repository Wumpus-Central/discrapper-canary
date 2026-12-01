var i = n(477900),
    s = n(582128),
    l = n(866665),
    r = n(408278),
    a = n(663341),
    o = n(149468),
    c = n(644508),
    u = n(824832),
    d = n(267102),
    m = n(652215),
    E = n(792996),
    I = n(603109);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, closePopout: n } = e,
                f = s.useRef(null),
                g = s.useRef(0),
                [h, A] = s.useState(!1),
                [p, N] = s.useState(!1),
                _ = (0, d.Us)() === m.BRT.OVERLAY,
                C = p || h,
                j = s.useCallback(
                    async (e, i, s) => {
                        (N(!0),
                            n(),
                            await (0, c.f)({
                                userImage: { data: e, file: i, image: s },
                                guildId: t?.guild_id ?? null,
                                analyticsLocation: {
                                    section: m.JJy.EXPRESSION_PICKER,
                                    page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                                },
                            }),
                            (g.current += 1),
                            N(!1));
                    },
                    [t, n],
                );
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(l.m, {
                        asContainer: !0,
                        ariaHidden: !_,
                        text: _ ? E.intl.string(E.t.RMbedC) : E.intl.string(E.t.iMJO37),
                        children: (0, i.jsx)(r.K, {
                            icon: a.PlusLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": E.intl.string(E.t.iMJO37),
                            onClick: function () {
                                (o.Ay.trackWithMetadata(m.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                                    guild_id: t?.guild_id ?? null,
                                    channel_id: t?.id ?? null,
                                    location_section: m.JJy.EXPRESSION_PICKER,
                                    location_page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                                }),
                                    f.current?.activateUploadDialogue());
                            },
                            disabled: C || _,
                        }),
                    }),
                    (0, i.jsx)("div", {
                        className: I.F,
                        children: (0, i.jsx)(u.Ay, { ref: f, onChange: j, setLoading: A, disabled: C }, g.current),
                    }),
                ],
            });
        },
    },
);
