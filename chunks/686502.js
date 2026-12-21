var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(554146),
    o = n(646514),
    c = n(866665),
    d = n(939249),
    u = n(323384),
    p = n(821609),
    h = n(285796),
    A = n(192308),
    m = n(231723),
    g = n(825484),
    x = n(43990),
    C = n(283973),
    f = n(834730),
    I = n(789645),
    N = n(964486),
    E = n(994428),
    y = n(855446),
    j = n(793574),
    T = n(688810),
    _ = n(975412),
    v = n(392054),
    S = n(143133),
    P = n(826673),
    O = n(757293),
    R = n(129230),
    L = n(272812),
    b = n(652215),
    U = n(146587),
    M = n(664490),
    w = n(253802),
    D = n(867010);
function V(e) {
    let { channel: t, inPopout: n, handleClose: l } = e,
        { analyticsLocations: a, newestAnalyticsLocation: r } = (0, T.Ay)(j.A.VC_TILE_ACTIVITY_SHELF_BUTTON);
    return (0, i.jsx)(T.f5, {
        value: a,
        children: (0, i.jsxs)(L.A, {
            className: w.zr,
            children: [
                (0, i.jsx)(c.m, {
                    asContainer: !0,
                    text: U.intl.string(U.t.qJvTKQ),
                    children: (0, i.jsx)(d.D, {
                        onClick: () => {
                            (0, _.A)({
                                context: null != t ? { type: "channel", channel: t } : { type: "contextless" },
                                openInPopout: n,
                                analyticsLocation: r,
                            });
                        },
                        className: w.F1,
                        children: (0, i.jsx)("div", {
                            className: w.zc,
                            children: (0, i.jsx)(u.AppsIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 40,
                                height: 40,
                            }),
                        }),
                    }),
                }),
                (0, i.jsx)(p.N, {
                    theme: b.NJ8.DARK,
                    children: (e) =>
                        (0, i.jsx)(d.D, {
                            onClick: l,
                            className: s()(e, w.lg),
                            children: (0, i.jsx)(h.CircleXIcon, {
                                size: "md",
                                color: "currentColor",
                                className: w.yP,
                                secondaryColor: o.A.colors.INTERACTIVE_TEXT_DEFAULT.css,
                            }),
                        }),
                }),
            ],
        }),
    });
}
function G(e) {
    let { channel: t, guild: a, inPopout: r, activitiesEnabled: o = !0 } = e;
    l.useEffect(() => {
        R.default.track(b.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_VIEWED, {
            tile_type: "activity invite",
            n_participants: 1,
        });
    }, []);
    let { analyticsLocations: c, newestAnalyticsLocation: d } = (0, T.Ay)(j.A.VC_TILE_ACTIVITY_INVITE);
    function h() {
        (0, A.mM)(
            async () => {
                let { default: e } = await Promise.all([
                    n.e(683621),
                    n.e(711162),
                    n.e(919170),
                    n.e(159957),
                    n.e(728136),
                    n.e(680029),
                    n.e(635864),
                    n.e(447864),
                    n.e(794704),
                ]).then(n.bind(n, 137811));
                return (n) => (0, i.jsx)(e, { ...n, guild: a, channel: t, source: b.PE1.ACTIVITY_ENTRY_POINT_TILE });
            },
            { contextKey: r ? "popout" : m.SY },
        );
    }
    function f() {
        (0, _.A)({
            context: null != t ? { type: "channel", channel: t } : { type: "contextless" },
            openInPopout: r,
            analyticsLocation: d,
        });
    }
    return (0, i.jsx)(T.f5, {
        value: c,
        children: (0, i.jsx)(p.N, {
            disableAdaptiveTheme: !0,
            theme: b.NJ8.ONYX,
            children: (e) =>
                (0, i.jsxs)(L.A, {
                    className: s()(w.zr, w.co, e),
                    children: [
                        (0, i.jsx)("img", { src: D, className: w.Qw, alt: "" }),
                        (0, i.jsxs)(g.e, {
                            justify: "center",
                            align: "center",
                            children: [
                                (0, i.jsx)(x.$, {
                                    variant: "secondary",
                                    icon: C.UserPlusIcon,
                                    text: U.intl.string(U.t["EE+P0H"]),
                                    onClick: h,
                                }),
                                o &&
                                    (0, i.jsx)(x.$, {
                                        variant: "secondary",
                                        icon: u.AppsIcon,
                                        text: U.intl.string(U.t.qnFavR),
                                        onClick: f,
                                    }),
                            ],
                        }),
                    ],
                }),
        }),
    });
}
function k(e) {
    let { channel: t, guild: n, handleClose: a, width: o, userParticipantCount: c } = e;
    (0, N.Ay)(() => {
        R.default.track(b.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_VIEWED, {
            tile_type: "activity suggestion",
            n_participants: c,
        });
    });
    let u = (0, E.A)({ guildId: n.id }).slice(0, 3),
        { analyticsLocations: p } = (0, T.Ay)(j.A.VC_TILE_ACTIVITY_SUGGESTION),
        h = l.useMemo(() => ({ channel: t, type: "channel" }), [t]);
    return (0, i.jsx)(T.f5, {
        value: p,
        children: (0, i.jsxs)(L.A, {
            className: w.zr,
            children: [
                o > 300
                    ? (0, i.jsx)(f.E, {
                          className: w.R_,
                          variant: o > 550 ? "body-md/semibold" : "body-sm/semibold",
                          children: U.intl.string(U.t["7BKMcG"]),
                      })
                    : null,
                (0, i.jsx)("div", {
                    className: s()(w.Di, { [w.qy]: o <= 300 }),
                    children: u.map((e) =>
                        (0, i.jsx)(
                            y.C,
                            {
                                context: h,
                                activityItem: e,
                                aspectRatio: y.C.AspectRatio.SIXTEEN_BY_NINE,
                                animatedDivClass: w.KU,
                                commandOrigin: v.iw.VOICE_TILE_ACTIVITY_SUGGESTIONS,
                            },
                            e.application.id,
                        ),
                    ),
                }),
                (0, i.jsxs)(d.D, {
                    className: w.HI,
                    onClick: function () {
                        (R.default.track(b.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_CLOSED, {
                            tile_type: "activity suggestion",
                            close_type: "permanent",
                            n_participants: c,
                        }),
                            (0, P.Dr)(r.M.VC_TILE_ACTIVITIES_ENTRY_POINT));
                    },
                    children: [
                        (0, i.jsx)(O.A, {}),
                        (0, i.jsx)(f.E, {
                            variant: "body-sm/medium",
                            children: U.intl.string((0, S.dU)(U.t["5E9SB9"], M.default["2gSvVx"])),
                        }),
                    ],
                }),
                (0, i.jsx)(d.D, {
                    className: w.cG,
                    onClick: function () {
                        (R.default.track(b.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_CLOSED, {
                            tile_type: "activity suggestion",
                            close_type: "temporary",
                            n_participants: c,
                        }),
                            a());
                    },
                    children: (0, i.jsx)(I.XSmallIcon, { size: "md", color: "currentColor", className: w.b }),
                }),
            ],
        }),
    });
}
n.d(
    t,
    {},
    {
        y: function (e) {
            let {
                channel: t,
                guild: n,
                width: l,
                inPopout: a,
                handleClose: s,
                userParticipantCount: r,
                activitiesEnabled: o = !0,
            } = e;
            return l < 250
                ? (0, i.jsx)(V, {
                      channel: t,
                      guild: n,
                      width: l,
                      inPopout: a,
                      handleClose: s,
                      userParticipantCount: r,
                  })
                : r > 1
                  ? (0, i.jsx)(k, {
                        channel: t,
                        guild: n,
                        width: l,
                        inPopout: a,
                        handleClose: s,
                        userParticipantCount: r,
                    })
                  : (0, i.jsx)(G, { channel: t, guild: n, width: l, inPopout: a, activitiesEnabled: o });
        },
    },
);
