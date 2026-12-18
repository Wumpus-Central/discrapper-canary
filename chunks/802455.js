var i = n(477900),
    l = n(582128),
    s = n(866665),
    r = n(408278),
    o = n(663341),
    a = n(149468),
    c = n(644508),
    u = n(824832),
    d = n(267102),
    m = n(652215),
    f = n(146587),
    g = n(54939),
    h = n(603109);
function E(e) {
    let { channel: t, closePopout: n } = e,
        s = l.useRef(null),
        r = l.useRef(0),
        [o, f] = l.useState(!1),
        [g, E] = l.useState(!1),
        p = (0, d.Us)() === m.BRT.OVERLAY,
        I = g || o,
        A = l.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "header";
                (a.Ay.trackWithMetadata(m.HAw.EXPRESSION_PICKER_ADD_EMOJI_CLICKED, {
                    guild_id: t?.guild_id ?? null,
                    channel_id: t?.id ?? null,
                    location_section: m.JJy.EXPRESSION_PICKER,
                    location_page: t?.guild_id != null ? m.liQ.GUILD_CHANNEL : m.liQ.DM_CHANNEL,
                    source: e,
                }),
                    s.current?.activateUploadDialogue());
            },
            [t],
        ),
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
            children: (0, i.jsx)(u.Ay, { ref: s, onChange: y, setLoading: f, disabled: I }, r.current),
        });
    return { openFilePicker: A, loading: I, isOverlay: p, fileInput: x };
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, closePopout: n } = e,
                { openFilePicker: l, loading: a, isOverlay: c, fileInput: u } = E({ channel: t, closePopout: n }),
                d = c ? f.intl.string(f.t.RMbedC) : f.intl.string(f.t.iMJO37);
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)("div", {
                        className: g.FW,
                        children: (0, i.jsx)(s.m, {
                            text: d,
                            position: "top",
                            ariaHidden: !c,
                            children: (0, i.jsx)(r.K, {
                                icon: o.PlusLargeIcon,
                                variant: "icon-only",
                                size: "sm",
                                "aria-label": d,
                                onClick: () => l("header"),
                                disabled: a || c,
                            }),
                        }),
                    }),
                    u,
                ],
            });
        },
        a: E,
    },
);
