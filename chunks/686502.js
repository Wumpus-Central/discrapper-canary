var i = n(477900),
    l = n(582128),
    a = n(503698),
    s = n.n(a),
    r = n(554146),
    o = n(646514),
    c = n(866665),
    d = n(939249),
    u = n(323384),
    h = n(821609),
    p = n(285796),
    m = n(192308),
    A = n(231723),
    f = n(825484),
    g = n(43990),
    x = n(283973),
    C = n(834730),
    y = n(789645),
    I = n(964486),
    j = n(994428),
    v = n(855446),
    N = n(793574),
    E = n(688810),
    b = n(975412),
    S = n(392054),
    T = n(143133),
    _ = n(826673),
    R = n(757293),
    O = n(129230),
    L = n(272812),
    P = n(652215),
    w = n(146587),
    M = n(290782),
    U = n(253802),
    D = n(867010);
function V(e) {
    let { channel: t, inPopout: n, handleClose: l } = e,
        { analyticsLocations: a, newestAnalyticsLocation: r } = (0, E.Ay)(N.A.VC_TILE_ACTIVITY_SHELF_BUTTON);
    return (0, i.jsx)(E.f5, {
        value: a,
        children: (0, i.jsxs)(L.A, {
            className: U.zr,
            children: [
                (0, i.jsx)(c.m, {
                    asContainer: !0,
                    text: w.intl.string(w.t.qJvTKQ),
                    children: (0, i.jsx)(d.D, {
                        onClick: () => {
                            (0, b.A)({
                                context: null != t ? { type: "channel", channel: t } : { type: "contextless" },
                                openInPopout: n,
                                analyticsLocation: r,
                            });
                        },
                        className: U.F1,
                        children: (0, i.jsx)("div", {
                            className: U.zc,
                            children: (0, i.jsx)(u.AppsIcon, {
                                size: "custom",
                                color: "currentColor",
                                width: 40,
                                height: 40,
                            }),
                        }),
                    }),
                }),
                (0, i.jsx)(h.N, {
                    theme: P.NJ8.DARK,
                    children: (e) =>
                        (0, i.jsx)(d.D, {
                            onClick: l,
                            className: s()(e, U.lg),
                            children: (0, i.jsx)(p.CircleXIcon, {
                                size: "md",
                                color: "currentColor",
                                className: U.yP,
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
        O.default.track(P.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_VIEWED, {
            tile_type: "activity invite",
            n_participants: 1,
        });
    }, []);
    let { analyticsLocations: c, newestAnalyticsLocation: d } = (0, E.Ay)(N.A.VC_TILE_ACTIVITY_INVITE);
    function p() {
        (0, m.mM)(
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
                return (n) => (0, i.jsx)(e, { ...n, guild: a, channel: t, source: P.PE1.ACTIVITY_ENTRY_POINT_TILE });
            },
            { contextKey: r ? "popout" : A.SY },
        );
    }
    function C() {
        (0, b.A)({
            context: null != t ? { type: "channel", channel: t } : { type: "contextless" },
            openInPopout: r,
            analyticsLocation: d,
        });
    }
    return (0, i.jsx)(E.f5, {
        value: c,
        children: (0, i.jsx)(h.N, {
            disableAdaptiveTheme: !0,
            theme: P.NJ8.ONYX,
            children: (e) =>
                (0, i.jsxs)(L.A, {
                    className: s()(U.zr, U.co, e),
                    children: [
                        (0, i.jsx)("img", { src: D, className: U.Qw, alt: "" }),
                        (0, i.jsxs)(f.e, {
                            justify: "center",
                            align: "center",
                            children: [
                                (0, i.jsx)(g.$, {
                                    variant: "secondary",
                                    icon: x.UserPlusIcon,
                                    text: w.intl.string(w.t["EE+P0H"]),
                                    onClick: p,
                                }),
                                o &&
                                    (0, i.jsx)(g.$, {
                                        variant: "secondary",
                                        icon: u.AppsIcon,
                                        text: w.intl.string(w.t.qnFavR),
                                        onClick: C,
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
    (0, I.Ay)(() => {
        O.default.track(P.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_VIEWED, {
            tile_type: "activity suggestion",
            n_participants: c,
        });
    });
    let u = (0, j.A)({ guildId: n.id }).slice(0, 3),
        { analyticsLocations: h } = (0, E.Ay)(N.A.VC_TILE_ACTIVITY_SUGGESTION),
        p = l.useMemo(() => ({ channel: t, type: "channel" }), [t]);
    return (0, i.jsx)(E.f5, {
        value: h,
        children: (0, i.jsxs)(L.A, {
            className: U.zr,
            children: [
                o > 300
                    ? (0, i.jsx)(C.E, {
                          className: U.R_,
                          variant: o > 550 ? "body-md/semibold" : "body-sm/semibold",
                          children: w.intl.string(w.t["7BKMcG"]),
                      })
                    : null,
                (0, i.jsx)("div", {
                    className: s()(U.Di, { [U.qy]: o <= 300 }),
                    children: u.map((e) =>
                        (0, i.jsx)(
                            v.C,
                            {
                                context: p,
                                activityItem: e,
                                aspectRatio: v.C.AspectRatio.SIXTEEN_BY_NINE,
                                animatedDivClass: U.KU,
                                commandOrigin: S.iw.VOICE_TILE_ACTIVITY_SUGGESTIONS,
                            },
                            e.application.id,
                        ),
                    ),
                }),
                (0, i.jsxs)(d.D, {
                    className: U.HI,
                    onClick: function () {
                        (O.default.track(P.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_CLOSED, {
                            tile_type: "activity suggestion",
                            close_type: "permanent",
                            n_participants: c,
                        }),
                            (0, _.Dr)(r.M.VC_TILE_ACTIVITIES_ENTRY_POINT));
                    },
                    children: [
                        (0, i.jsx)(R.A, {}),
                        (0, i.jsx)(C.E, {
                            variant: "body-sm/medium",
                            children: w.intl.string((0, T.dU)(w.t["5E9SB9"], M.default["2gSvVx"])),
                        }),
                    ],
                }),
                (0, i.jsx)(d.D, {
                    className: U.cG,
                    onClick: function () {
                        (O.default.track(P.HAw.VC_TILE_ACTIVITIES_ENTRY_POINT_CLOSED, {
                            tile_type: "activity suggestion",
                            close_type: "temporary",
                            n_participants: c,
                        }),
                            a());
                    },
                    children: (0, i.jsx)(y.XSmallIcon, { size: "md", color: "currentColor", className: U.b }),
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
