var i = t(477900);
t(582128);
var r = t(165862),
    d = t(477782),
    l = t(442433),
    s = t(847767),
    o = t(358367),
    a = t(793574),
    c = t(657391),
    u = t(50268),
    h = t(235052),
    x = t(106401),
    A = t(237749),
    j = t(46653),
    b = t(661455),
    p = t(291247),
    g = t(652215),
    C = t(146587);
let X = (0, o.A)(
    (0, s.A)(
        function (e) {
            let { user: n, channel: t, guildId: s, onSelect: o, onInteraction: a, context: g } = e,
                X = t.id,
                _ = n.isNonUserBot(),
                U = n.id === j.default.getId(),
                m = (0, x.A)(n),
                E = (0, A.A)(n, s, X),
                I = (0, b.n)({ isOwnSettings: U, userId: n.id, channelId: X, guildId: s, context: g }),
                [f, k] = (0, b.O)(n, X, s),
                v = (0, p.A)(n, s, X),
                w = (0, u.A)({ id: n.id, label: C.intl.string(C.t["/AXYnE"]) }),
                N = (0, h.A)(n.id, t),
                O = (0, c.A)({ botUser: n, entryPoint: "bot_context_menu", location: "GuildVoiceUserContextMenu" });
            return (0, i.jsx)(r.W, {
                "data-menu-migrated-auto": !0,
                navId: "user-context",
                onClose: l.Z_,
                "aria-label": C.intl.string(C.t.liqwPJ),
                onSelect: o,
                onInteraction: a,
                variant: "fixed",
                children:
                    !_ &&
                    (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsxs)(d.rX, { children: [m, E] }),
                            null != O ? (0, i.jsx)(d.rX, { children: O }) : null,
                            N,
                            I,
                            !U &&
                                (0, i.jsx)(d.rX, {
                                    children: (0, i.jsxs)(d.Dr, {
                                        id: "more-options",
                                        label: C.intl.string(C.t.PdRCRg),
                                        children: [f, (0, i.jsx)(d.rX, { children: v }), k],
                                    }),
                                }),
                            U && (0, i.jsx)(d.rX, { children: w }),
                        ],
                    }),
            });
        },
        { object: g.ZSU.CONTEXT_MENU },
    ),
    [a.A.VOICE_USER],
);
t.d(n, {}, { default: X });
