var i = n(477900),
    l = n(582128),
    s = n(866665),
    r = n(408278),
    a = n(663341),
    o = n(149468),
    c = n(644508),
    u = n(824832),
    d = n(267102),
    m = n(652215),
    f = n(792996),
    h = n(603109);
function g(e) {
    let { channel: t, closePopout: n } = e,
        s = l.useRef(null),
        r = l.useRef(0),
        [a, f] = l.useState(!1),
        [g, E] = l.useState(!1),
        I = (0, d.Us)() === m.BRT.OVERLAY,
        p = g || a,
        A = l.useCallback(() => {
            (o.Ay.trackWithMetadata(m.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                guild_id: t?.guild_id ?? null,
                channel_id: t?.id ?? null,
                location_section: m.JJy.EXPRESSION_PICKER,
                location_page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
            }),
                s.current?.activateUploadDialogue());
        }, [t]),
        y = l.useCallback(
            async (e, i, l) => {
                (E(!0),
                    n(),
                    await (0, c.f)({
                        userImage: { data: e, file: i, image: l },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: m.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                        },
                    }),
                    (r.current += 1),
                    E(!1));
            },
            [t, n],
        ),
        x = (0, i.jsx)("div", {
            className: h.F,
            children: (0, i.jsx)(u.Ay, { ref: s, onChange: y, setLoading: f, disabled: p }, r.current),
        });
    return { openFilePicker: A, loading: p, isOverlay: I, fileInput: x };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, closePopout: n } = e,
                { openFilePicker: l, loading: o, isOverlay: c, fileInput: u } = g({ channel: t, closePopout: n });
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(s.m, {
                        asContainer: !0,
                        ariaHidden: !c,
                        text: c ? f.intl.string(f.t.RMbedC) : f.intl.string(f.t.iMJO37),
                        children: (0, i.jsx)(r.K, {
                            icon: a.PlusLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": f.intl.string(f.t.iMJO37),
                            onClick: l,
                            disabled: o || c,
                        }),
                    }),
                    u,
                ],
            });
        },
        a: g,
    },
);
