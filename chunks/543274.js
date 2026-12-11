var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(554146),
    r = t(265872),
    o = t(866665),
    c = t(155718),
    u = t(933958),
    d = t(404522),
    A = t(782091),
    h = t(807067),
    m = t(521588),
    g = t(688810),
    C = t(975412),
    x = t(384059),
    f = t(379848),
    p = t(267102),
    E = t(421773),
    I = t(168754),
    j = t(376086),
    v = t(652215),
    N = t(49999),
    _ = t(146587);
t.d(
    n,
    {},
    {
        K: function (e) {
            let { channel: n, idle: t, whichPopoutIsOpen: T, setWhichPopoutIsOpen: S } = e,
                b = (0, s.bG)([u.Ay], () => u.Ay.isLaunchingActivity()),
                y = (0, A.et)(n.id),
                O = (0, A.dL)(y),
                R = y !== A.xy.CAN_LAUNCH || b,
                { isHovered: D, setIsHovered: M, onMouseEnter: P, onMouseLeave: L } = (0, E.A)(200, 300),
                G = (0, d.b)({ surface: c.YI.VOICE_LAUNCHER }),
                k = (0, s.bG)(
                    [u.Ay],
                    () => null != u.Ay.getSelfEmbeddedActivityForLocation(u.Ay.getConnectedActivityLocation()),
                ),
                U = !R,
                V = l.useCallback(
                    (e) => {
                        "focus" !== e.type && P();
                    },
                    [P],
                ),
                B = (0, p.Us)() === v.BRT.POPOUT,
                { parentAnalyticsLocation: w, newestAnalyticsLocation: H } = (0, g.Ay)(),
                K = l.useCallback(() => {
                    ((0, x.XJ)(w, x.OP.ACTIVITY),
                        (0, C.A)({
                            context: null != n ? { type: "channel", channel: n } : { type: "contextless" },
                            openInPopout: B,
                            analyticsLocation: H,
                        }));
                }, [n, B, H, w]),
                Y = R ? [] : [a.M.VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP],
                F = l.useRef(!1),
                z = l.useRef(null);
            return (0, i.jsx)(f.Ay, {
                contentTypes: Y,
                children: (e) => {
                    let { visibleContent: l, markAsDismissed: s } = e,
                        c = l === a.M.VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP && !t && !D;
                    return (
                        F.current && !c && s(N.i.AUTO_DISMISS),
                        F.current !== c && (F.current = c),
                        (0, i.jsx)(r.Y, {
                            targetElementRef: z,
                            fixed: !0,
                            shouldShow: D && (T === j.P.ACTIVITY || null == T),
                            animation: r.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (M(!1), S?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t, setPopoutRef: l } = e;
                                return U
                                    ? (0, i.jsx)(h.f, {
                                          ref: (e) => {
                                              l?.(e);
                                          },
                                          channel: n,
                                          closePopout: t,
                                          onMouseEnter: P,
                                          onMouseLeave: L,
                                          isHovered: D,
                                          onClick: () => s(N.i.UNKNOWN),
                                      })
                                    : (0, i.jsx)(i.Fragment, {});
                            },
                            children: () =>
                                (0, i.jsx)(f.GY, {
                                    contentType: a.M.ACTIVITIES_VOICE_LAUNCHER_BADGE,
                                    latestVersion: G,
                                    children: (e) => {
                                        let { visibleContent: n, markAsDismissed: t } = e;
                                        return (0, i.jsxs)(i.Fragment, {
                                            children: [
                                                (0, i.jsx)(o.m, {
                                                    text: _.intl.string(_.t.P8vmUv),
                                                    forceOpen: !0,
                                                    shouldShow: c,
                                                    children: (0, i.jsx)("div", {
                                                        ref: z,
                                                        children: (0, i.jsx)(I.A, {
                                                            disabled: R,
                                                            "aria-label": O,
                                                            label: U ? void 0 : O,
                                                            isActivityActive: k,
                                                            onClick: () => {
                                                                (K(),
                                                                    l ===
                                                                        a.M
                                                                            .VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP &&
                                                                        s(N.i.TAKE_ACTION),
                                                                    n === a.M.ACTIVITIES_VOICE_LAUNCHER_BADGE &&
                                                                        t(N.i.TAKE_ACTION));
                                                            },
                                                            onMouseEnter: V,
                                                            onMouseLeave: L,
                                                        }),
                                                    }),
                                                }),
                                                n === a.M.ACTIVITIES_VOICE_LAUNCHER_BADGE
                                                    ? (0, i.jsx)(m.a, { top: 2, right: 2, size: 6 })
                                                    : null,
                                            ],
                                        });
                                    },
                                }),
                        })
                    );
                },
            });
        },
    },
);
