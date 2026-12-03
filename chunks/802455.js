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
    f = n(603109);
function I(e) {
    let { channel: t, closePopout: n } = e,
        l = s.useRef(null),
        r = s.useRef(0),
        [a, E] = s.useState(!1),
        [I, g] = s.useState(!1),
        h = (0, d.Us)() === m.BRT.OVERLAY,
        A = I || a,
        p = s.useCallback(() => {
            (o.Ay.trackWithMetadata(m.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                guild_id: t?.guild_id ?? null,
                channel_id: t?.id ?? null,
                location_section: m.JJy.EXPRESSION_PICKER,
                location_page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
            }),
                l.current?.activateUploadDialogue());
        }, [t]),
        N = s.useCallback(
            async (e, i, s) => {
                (g(!0),
                    n(),
                    await (0, c.f)({
                        userImage: { data: e, file: i, image: s },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: m.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                        },
                    }),
                    (r.current += 1),
                    g(!1));
            },
            [t, n],
        ),
        _ = (0, i.jsx)("div", {
            className: f.F,
            children: (0, i.jsx)(u.Ay, { ref: l, onChange: N, setLoading: E, disabled: A }, r.current),
        });
    return { openFilePicker: p, loading: A, isOverlay: h, fileInput: _ };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, closePopout: n } = e,
                { openFilePicker: s, loading: o, isOverlay: c, fileInput: u } = I({ channel: t, closePopout: n });
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(l.m, {
                        asContainer: !0,
                        ariaHidden: !c,
                        text: c ? E.intl.string(E.t.RMbedC) : E.intl.string(E.t.iMJO37),
                        children: (0, i.jsx)(r.K, {
                            icon: a.PlusLargeIcon,
                            variant: "icon-only",
                            size: "sm",
                            "aria-label": E.intl.string(E.t.iMJO37),
                            onClick: s,
                            disabled: o || c,
                        }),
                    }),
                    u,
                ],
            });
        },
        a: I,
    },
);
