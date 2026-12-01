var n = i(477900),
    l = i(582128),
    s = i(866665),
    o = i(408278),
    r = i(677548),
    a = i(149468),
    c = i(644508),
    u = i(824832),
    d = i(267102),
    m = i(652215),
    g = i(792996),
    E = i(603109);
i.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, closePopout: i } = e,
                I = l.useRef(null),
                h = l.useRef(0),
                [j, f] = l.useState(!1),
                [y, x] = l.useState(!1),
                A = (0, d.Us)() === m.BRT.OVERLAY,
                p = y || j,
                N = l.useCallback(
                    async (e, n, l) => {
                        (x(!0),
                            i(),
                            await (0, c.f)({
                                userImage: { data: e, file: n, image: l },
                                guildId: t?.guild_id ?? null,
                                analyticsLocation: {
                                    section: m.JJy.EXPRESSION_PICKER,
                                    page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                                },
                            }),
                            (h.current += 1),
                            x(!1));
                    },
                    [t, i],
                );
            return (0, n.jsxs)(n.Fragment, {
                children: [
                    (0, n.jsx)(s.m, {
                        asContainer: !0,
                        ariaHidden: !A,
                        text: A ? g.intl.string(g.t.RMbedC) : g.intl.string(g.t.iMJO37),
                        children: (0, n.jsx)(o.K, {
                            icon: r.ExperimentalCreateEmojiIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": g.intl.string(g.t.iMJO37),
                            onClick: function () {
                                (a.Ay.trackWithMetadata(m.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                                    guild_id: t?.guild_id ?? null,
                                    channel_id: t?.id ?? null,
                                    location_section: m.JJy.EXPRESSION_PICKER,
                                    location_page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                                }),
                                    I.current?.activateUploadDialogue());
                            },
                            disabled: p || A,
                        }),
                    }),
                    (0, n.jsx)("div", {
                        className: E.F,
                        children: (0, n.jsx)(u.Ay, { ref: I, onChange: N, setLoading: f, disabled: p }, h.current),
                    }),
                ],
            });
        },
    },
);
