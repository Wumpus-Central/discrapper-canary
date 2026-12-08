var i = n(477900),
    l = n(582128),
    s = n(663341),
    r = n(149468),
    a = n(644508),
    o = n(58736),
    c = n(824832),
    u = n(267102),
    d = n(652215),
    m = n(792996),
    f = n(603109);
function h(e) {
    let { channel: t, closePopout: n } = e,
        s = l.useRef(null),
        o = l.useRef(0),
        [m, h] = l.useState(!1),
        [g, E] = l.useState(!1),
        p = (0, u.Us)() === d.BRT.OVERLAY,
        I = g || m,
        A = l.useCallback(() => {
            (r.Ay.trackWithMetadata(d.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                guild_id: t?.guild_id ?? null,
                channel_id: t?.id ?? null,
                location_section: d.JJy.EXPRESSION_PICKER,
                location_page: t?.guild_id != null ? d.liQ.GUILD_CHANNEL : d.liQ.DM_CHANNEL,
            }),
                s.current?.activateUploadDialogue());
        }, [t]),
        y = l.useCallback(
            async (e, i, l) => {
                (E(!0),
                    n(),
                    await (0, a.f)({
                        userImage: { data: e, file: i, image: l },
                        guildId: t?.guild_id ?? null,
                        analyticsLocation: {
                            section: d.JJy.EXPRESSION_PICKER,
                            page: t?.guild_id != null ? d.liQ.GUILD_CHANNEL : d.liQ.DM_CHANNEL,
                        },
                    }),
                    (o.current += 1),
                    E(!1));
            },
            [t, n],
        ),
        x = (0, i.jsx)("div", {
            className: f.F,
            children: (0, i.jsx)(c.Ay, { ref: s, onChange: y, setLoading: h, disabled: I }, o.current),
        });
    return { openFilePicker: A, loading: I, isOverlay: p, fileInput: x };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, closePopout: n } = e,
                { openFilePicker: l, loading: r, isOverlay: a, fileInput: c } = h({ channel: t, closePopout: n }),
                u = a ? m.intl.string(m.t.RMbedC) : m.intl.string(m.t.iMJO37);
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(o.Ay.Icon, {
                        icon: s.PlusLargeIcon,
                        onClick: l,
                        disabled: r || a,
                        tooltip: u,
                        tooltipPosition: "top",
                        "aria-label": u,
                    }),
                    c,
                ],
            });
        },
        a: h,
    },
);
