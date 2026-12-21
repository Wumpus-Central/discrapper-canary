var r = a(477900),
    i = a(582128),
    n = a(503698),
    s = a.n(n),
    c = a(646514),
    d = a(109112),
    l = a(834730),
    o = a(140735),
    u = a(831544),
    h = a(534890),
    f = a(664121),
    b = a(460905),
    p = a(687966),
    _ = a(554830),
    m = a(866665),
    x = a(289873),
    g = a(565645),
    A = a(142617),
    v = a(819648),
    w = a(772210),
    I = a(994641),
    E = a(33293),
    j = a(498137),
    S = a(192339),
    C = a(834109),
    N = a(486020),
    T = a(48763),
    R = a(146587),
    O = a(742097),
    M = a(276375),
    y = a(241802);
let L = {
    "--custom-checkpoint-card-logo-size": "44px",
    "--custom-checkpoint-card-footer-height": "28px",
    "--custom-checkpoint-card-wordmark-width": "44px",
};
function k(e) {
    let { src: t } = e;
    return (0, r.jsx)("img", { src: t, alt: "", className: y.Gl, draggable: !1 });
}
function D() {
    return (0, r.jsx)(d.UnknownGameIcon, { color: c.A.colors.ICON_OVERLAY_DARK, size: "xs" });
}
function P(e) {
    let { character: t } = e;
    return (0, r.jsx)("div", {
        className: y.Ij,
        children: (0, r.jsx)(l.E, { variant: "footnote/normal", color: "text-overlay-dark", children: t }),
    });
}
function U(e) {
    let { icon: t, stat: a } = e;
    return (0, r.jsxs)("li", {
        className: y.N8,
        children: [
            t,
            (0, r.jsx)(l.E, {
                variant: "body-sm/medium",
                color: "text-overlay-dark",
                lineClamp: 1,
                className: y.KA,
                "aria-hidden": !0,
                children: a.text,
            }),
            (0, r.jsx)(o.A, { children: a.accessibilityLabel }),
        ],
    });
}
function G(e) {
    let { stats: t, iconSize: a } = e,
        { topGuild: n, topGuildAcronymCharacter: s, topEmoji: d, topGame: l } = t,
        o = i.useMemo(
            () => (null != n ? N.Ay.getGuildIconURL({ id: n.guildId, icon: n.guildIcon, size: a }) : void 0),
            [n, a],
        ),
        _ = i.useMemo(
            () =>
                l?.applicationImageId != null
                    ? N.Ay.getApplicationIconURL({ id: l.applicationId, icon: l.applicationImageId, size: a })
                    : void 0,
            [l, a],
        ),
        m = i.useMemo(() => (null != o ? (0, r.jsx)(k, { src: o }) : (0, r.jsx)(P, { character: s })), [o, s]);
    return (0, r.jsxs)("ul", {
        className: y.M1,
        children: [
            (0, r.jsx)(U, {
                icon: (0, r.jsx)(u.MicrophoneIcon, { color: c.A.colors.ICON_OVERLAY_DARK, size: "xs" }),
                stat: t.voice,
            }),
            (0, r.jsx)(U, {
                icon: (0, r.jsx)(h.ChatIcon, { color: c.A.colors.ICON_OVERLAY_DARK, size: "xs" }),
                stat: t.messages,
            }),
            null != t.topGuildName ? (0, r.jsx)(U, { icon: m, stat: t.topGuildName }) : null,
            (0, r.jsx)(U, {
                icon: (0, r.jsx)(f.ServerIcon, { color: c.A.colors.ICON_OVERLAY_DARK, size: "xs" }),
                stat: t.topGuildDaysInteracted,
            }),
            (0, r.jsx)(U, {
                icon: (0, r.jsx)(b.ReactionIcon, { color: c.A.colors.ICON_OVERLAY_DARK, size: "xs" }),
                stat: t.reactions,
            }),
            null != t.topEmojiName && null != d
                ? (0, r.jsx)(U, {
                      icon: (0, r.jsx)(g.A, { emojiId: d.emojiId, emojiName: d.emojiName, alt: "", className: y.Gl }),
                      stat: t.topEmojiName,
                  })
                : null,
            (0, r.jsx)(U, {
                icon: (0, r.jsx)(p.GameControllerIcon, { color: c.A.colors.ICON_OVERLAY_DARK, size: "xs" }),
                stat: t.daysPlayed,
            }),
            null != t.topGameName
                ? (0, r.jsx)(U, {
                      icon: null != _ ? (0, r.jsx)(k, { src: _ }) : (0, r.jsx)(D, {}),
                      stat: t.topGameName,
                  })
                : null,
        ],
    });
}
function H() {
    return (0, r.jsx)("div", {
        className: y.qr,
        "aria-hidden": !0,
        children: (0, r.jsx)(l.E, {
            variant: "display-xs",
            color: "text-overlay-dark",
            className: y.K8,
            children: R.intl.string(O.default["CdU/PF"]),
        }),
    });
}
function F() {
    return (0, r.jsx)(_.ArrowLargeRightIcon, {
        color: c.A.colors.ICON_OVERLAY_DARK,
        size: "custom",
        width: 14,
        height: 14,
    });
}
function K(e) {
    let { onClick: t } = e,
        [a, n] = i.useState(!1);
    return (0, r.jsx)(m.m, {
        text: R.intl.string(M.default.UjtEWE),
        ariaHidden: !0,
        children: (0, r.jsx)(I.f, {
            size: "custom",
            className: y.lI,
            onClick: async function () {
                if (!a) {
                    n(!0);
                    try {
                        await t();
                    } finally {
                        n(!1);
                    }
                }
            },
            "aria-label": R.intl.string(M.default.UjtEWE),
            "aria-busy": a,
            children: a
                ? (0, r.jsx)(x.y, { type: x.t.SPINNING_CIRCLE_SIMPLE, className: y.KV, itemClassName: y.bZ })
                : (0, r.jsx)(F, {}),
        }),
    });
}
a.d(
    t,
    {},
    {
        A: function (e) {
            let { checkpointData: t, onCTAClick: a, scale: n = 1, animate: c } = e,
                { character: d, stats: l, cardColorPalette: u } = t,
                h = (0, w.A)(d, 224 * n),
                f = null != d && null != l,
                b = (0, A.FX)("Checkpoint2026CardDisplayComponent") ? a : void 0,
                p = i.useMemo(() => (null != l ? (0, v.R8)(l) : null), [l]);
            return (0, r.jsxs)(j.A, {
                cardColorPalette: u,
                size: T.W.SM,
                className: s()(y.Nr, { [y.Q9]: f, [y.jI]: null != b }),
                style: L,
                isLoading: "loading" === h.status,
                inert: "loading" === h.status,
                animate: c,
                children: [
                    (0, r.jsx)(o.A, { children: R.intl.string(M.default.Og2R9d) }),
                    (0, r.jsx)(S.A, {}),
                    (0, r.jsx)(C.A, { variant: null != d ? "full" : "short", className: y.Ss }),
                    null != d ? (0, r.jsx)(E.A, { character: d, images: h, className: y.AM }) : null,
                    null != p ? (0, r.jsx)(G, { stats: p, iconSize: 16 * n }) : null,
                    (0, r.jsx)(H, {}),
                    null != b ? (0, r.jsx)(K, { onClick: b }) : null,
                ],
            });
        },
    },
);
