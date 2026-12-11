var l = n(477900);
n(582128);
var i = n(503698),
    r = n.n(i),
    a = n(855986),
    s = n(876230),
    o = n(939249),
    u = n(477155),
    c = n(834730),
    d = n(866665),
    m = n(399162),
    p = n(429913),
    h = n(769015),
    f = n(409626),
    g = n(692969),
    x = n(202163),
    y = n(287809),
    v = n(5377),
    E = n(403362),
    N = n(331446),
    C = n(829648),
    j = n(636107),
    O = n(146587),
    b = n(447177);
function w(e) {
    let { applicationId: t, hasTrailingDate: n } = e,
        i = (0, p.h)(t),
        { gameRecord: a } = (0, x.Ay)(t),
        s = (0, g.A)({ applicationId: t, location: "ClipEmbed", source: f.GameProfileSources.ClipEmbed }),
        u = a?.name ?? i?.name;
    if (null == u) return null;
    let d = (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(h.A, { game: a ?? i, size: h.M.XXSMALL, className: b.Gt, allowUnknownGameIcon: !1 }),
                (0, l.jsx)(c.E, {
                    className: b.mO,
                    variant: "body-sm/normal",
                    color: "text-overlay-light",
                    children: u,
                }),
            ],
        }),
        m =
            null != s
                ? (0, l.jsx)(o.D, { className: r()(b.Nn, b.On), onClick: s, children: d })
                : (0, l.jsx)("span", { className: b.Nn, children: d });
    return (0, l.jsxs)(l.Fragment, {
        children: [
            m,
            !0 === n && (0, l.jsx)(c.E, { variant: "body-sm/normal", color: "text-overlay-light", children: "\xb7" }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    createdAt: t,
                    participantIds: n,
                    applicationId: i,
                    title: p,
                    guildId: h,
                    className: f,
                    activeLayer: g,
                    playerState: x = s.Q6.PAUSED,
                    isControlBarExpanded: S = !0,
                    isFullScreen: k = !1,
                    showTextContent: A = !0,
                    isGridView: I = !1,
                    setIsGridView: R,
                } = e,
                T = (0, a.yK)([y.default], () => n.map((e) => y.default.getUser(e)).filter(E.Vq) ?? []),
                V = null != t ? (0, v.Fe)(new Date(t)) : null;
            return (0, l.jsxs)("div", {
                className: r()(b.oK, { [b.pd]: x === s.Q6.PLAYING && !S, [b.aS]: k }, f),
                children: [
                    (0, l.jsx)("div", { className: b.Lu }),
                    (0, l.jsxs)("div", {
                        className: b.s$,
                        children: [
                            I &&
                                S &&
                                (0, l.jsxs)(o.D, {
                                    className: b.i9,
                                    onClick: function (e) {
                                        (e.stopPropagation(), R?.(!1));
                                    },
                                    children: [
                                        (0, l.jsx)(u.ArrowSmallLeftIcon, { color: "white", size: "xs" }),
                                        (0, l.jsx)(c.E, {
                                            variant: "body-md/semibold",
                                            color: "text-overlay-light",
                                            children: "Back to single mode",
                                        }),
                                    ],
                                }),
                            !I &&
                                (0, l.jsxs)("div", {
                                    className: b.yR,
                                    children: [
                                        (0, l.jsxs)("div", {
                                            className: b.$,
                                            children: [
                                                (0, l.jsx)(d.m, {
                                                    asContainer: !0,
                                                    text: O.intl.string(O.t["/fgfWh"]),
                                                    children: (0, l.jsx)(m.ClipsIcon, {
                                                        className: b.gr,
                                                        size: "xs",
                                                        color: "white",
                                                    }),
                                                }),
                                                A &&
                                                    (0, l.jsx)(c.E, {
                                                        className: b.DD,
                                                        variant: "body-md/semibold",
                                                        color: "text-overlay-light",
                                                        children:
                                                            null != p && p.length > 0 ? p : O.intl.string(O.t.Cyxddp),
                                                    }),
                                            ],
                                        }),
                                        A &&
                                            (null != i || null != V) &&
                                            (0, l.jsxs)("div", {
                                                className: b.yu,
                                                children: [
                                                    (0, l.jsx)(w, { applicationId: i, hasTrailingDate: null != V }),
                                                    null != V &&
                                                        (0, l.jsx)(c.E, {
                                                            className: b.BR,
                                                            variant: "body-sm/normal",
                                                            color: "text-overlay-light",
                                                            children: V,
                                                        }),
                                                ],
                                            }),
                                    ],
                                }),
                            !I &&
                                T.length > 0 &&
                                (0, l.jsxs)("div", {
                                    className: b.HD,
                                    role: "group",
                                    "aria-label": O.intl.string(O.t.WTozwe),
                                    children: [
                                        T.slice(0, 4).map((e) =>
                                            (0, l.jsx)(C.A, { layerContext: g, user: e, guildId: h }, e.id),
                                        ),
                                        T.length > 4 &&
                                            (0, l.jsx)(N.w, {
                                                layerContext: g,
                                                participants: T,
                                                maxVisibleParticipants: 4,
                                                overflowLabel: O.intl.formatToPlainString(j.default.CJ0I6C, {
                                                    count: T.length - 4,
                                                }),
                                                guildId: h,
                                            }),
                                    ],
                                }),
                        ],
                    }),
                ],
            });
        },
    },
);
