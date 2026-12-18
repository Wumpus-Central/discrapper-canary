var e = a(477900),
    n = a(582128),
    l = a(234103),
    s = a(20742),
    r = a(103557),
    c = a(707554),
    o = a(696208),
    d = a(308528),
    u = a(966608),
    h = a(803901),
    g = a(309010),
    j = a(129230),
    p = a(652215),
    v = a(381941),
    x = a(146587),
    C = a(190380);
a.d(
    i,
    {},
    {
        default: function (t) {
            let {
                    transitionState: i,
                    onClose: a,
                    onGIFSelected: m,
                    hideFavorites: I = !1,
                    modalTitle: N = x.intl.string(x.t["0VinIJ"]),
                    defaultText: S = x.intl.string(x.t.OrwKgi),
                    giftIntentType: k,
                    analyticsLocationHistory: E,
                    recipient: _,
                } = t,
                [f, w] = n.useState(null),
                [F, G] = n.useState(""),
                T = n.useCallback(
                    (t) => {
                        (w(t), m?.(t));
                    },
                    [m],
                ),
                b = n.useCallback(async () => {
                    if (null != f) {
                        let t =
                            null != _
                                ? await d.default.openPrivateChannel({ recipientIds: _.id })
                                : g.Ay.getChannelId();
                        null != t &&
                            ("" !== F &&
                                (await u.A.sendMessage(
                                    t,
                                    { content: F, tts: !1, invalidEmojis: [], validNonShortcutEmojis: [] },
                                    !0,
                                    { location: v.Hx.GIFTING },
                                )),
                            await u.A.sendMessage(
                                t,
                                { content: f.url, tts: !1, invalidEmojis: [], validNonShortcutEmojis: [] },
                                !0,
                                { location: v.Hx.GIFTING },
                            ),
                            null != k &&
                                j.default.track(p.HAw.GIFT_INTENT_MESSAGE_SENT, {
                                    gift_intent_type: k,
                                    is_custom_message: "" !== F,
                                    location_stack: E,
                                }),
                            await a());
                    }
                }, [f, F, a, k, E, _]);
            return (0, e.jsxs)(l.d, {
                transitionState: i,
                onClose: a,
                "aria-label": N,
                size: "md",
                children: [
                    (0, e.jsx)(s.rQ, { title: N }),
                    (0, e.jsx)("div", {
                        className: C.ne,
                        children: (0, e.jsx)(r.f, { value: F, onChange: (t) => G(t), placeholder: S }),
                    }),
                    (0, e.jsx)("div", {
                        className: C.rf,
                        children: (0, e.jsx)(c.F, {
                            children: (0, e.jsx)(h.A, {
                                hideFavorites: I,
                                onSelectGIF: T,
                                selectedGIF: f,
                                initialQuery: x.intl.string(x.t.jrtJi4),
                                headerClassName: C.Hc,
                            }),
                        }),
                    }),
                    (0, e.jsx)(o.H, {
                        actionsFullWidth: !0,
                        actions: [
                            { variant: "secondary", text: x.intl.string(x.t["ETE/oC"]), onClick: a },
                            {
                                variant: "primary",
                                text: x.intl.string(x.t.TXNS7S),
                                onClick: b,
                                loading: !1,
                                disabled: null == f,
                            },
                        ],
                    }),
                ],
            });
        },
    },
);
