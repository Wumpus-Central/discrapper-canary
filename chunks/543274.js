var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(554146),
    a = t(265872),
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
    N = t(376086),
    j = t(652215),
    v = t(49999),
    _ = t(146587);
t.d(
    n,
    {},
    {
        K: function (e) {
            let { channel: n, idle: t, whichPopoutIsOpen: T, setWhichPopoutIsOpen: S } = e,
                b = (0, s.bG)([u.Ay], () => u.Ay.isLaunchingActivity()),
                O = (0, A.et)(n.id),
                y = (0, A.dL)(O),
                R = O !== A.xy.CAN_LAUNCH || b,
                { isHovered: D, setIsHovered: M, onMouseEnter: P, onMouseLeave: L } = (0, E.A)(200, 300),
                G = (0, d.b)({ surface: c.YI.VOICE_LAUNCHER }),
                U = (0, s.bG)(
                    [u.Ay],
                    () => null != u.Ay.getSelfEmbeddedActivityForLocation(u.Ay.getConnectedActivityLocation()),
                ),
                k = !R,
                V = l.useCallback(
                    (e) => {
                        "focus" !== e.type && P();
                    },
                    [P],
                ),
                B = (0, p.Us)() === j.BRT.POPOUT,
                { parentAnalyticsLocation: w, newestAnalyticsLocation: H } = (0, g.Ay)(),
                K = l.useCallback(() => {
                    ((0, x.XJ)(w, x.OP.ACTIVITY),
                        (0, C.A)({
                            context: null != n ? { type: "channel", channel: n } : { type: "contextless" },
                            openInPopout: B,
                            analyticsLocation: H,
                        }));
                }, [n, B, H, w]),
                F = R ? [] : [r.M.VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP],
                Y = l.useRef(!1),
                X = l.useRef(null);
            return (0, i.jsx)(f.Ay, {
                contentTypes: F,
                children: (e) => {
                    let { visibleContent: l, markAsDismissed: s } = e,
                        c = l === r.M.VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP && !t && !D;
                    return (
                        Y.current && !c && s(v.i.AUTO_DISMISS),
                        Y.current !== c && (Y.current = c),
                        (0, i.jsx)(a.Y, {
                            targetElementRef: X,
                            fixed: !0,
                            shouldShow: D && (T === N.P.ACTIVITY || null == T),
                            animation: a.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (M(!1), S?.(void 0));
                            },
                            renderPopout: (e) => {
                                let { closePopout: t, setPopoutRef: l } = e;
                                return k
                                    ? (0, i.jsx)(h.f, {
                                          ref: (e) => {
                                              l?.(e);
                                          },
                                          channel: n,
                                          closePopout: t,
                                          onMouseEnter: P,
                                          onMouseLeave: L,
                                          isHovered: D,
                                          onClick: () => s(v.i.UNKNOWN),
                                      })
                                    : (0, i.jsx)(i.Fragment, {});
                            },
                            children: () =>
                                (0, i.jsx)(f.GY, {
                                    contentType: r.M.ACTIVITIES_VOICE_LAUNCHER_BADGE,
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
                                                        ref: X,
                                                        children: (0, i.jsx)(I.A, {
                                                            disabled: R,
                                                            "aria-label": y,
                                                            label: k ? void 0 : y,
                                                            isActivityActive: U,
                                                            onClick: () => {
                                                                (K(),
                                                                    l ===
                                                                        r.M
                                                                            .VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP &&
                                                                        s(v.i.TAKE_ACTION),
                                                                    n === r.M.ACTIVITIES_VOICE_LAUNCHER_BADGE &&
                                                                        t(v.i.TAKE_ACTION));
                                                            },
                                                            onMouseEnter: V,
                                                            onMouseLeave: L,
                                                        }),
                                                    }),
                                                }),
                                                n === r.M.ACTIVITIES_VOICE_LAUNCHER_BADGE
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
