var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(554146),
    r = t(954040),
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
    p = t(379848),
    f = t(267102),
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
            let { channel: n, idle: t, whichPopoutIsOpen: S, setWhichPopoutIsOpen: T } = e,
                O = (0, s.bG)([u.Ay], () => u.Ay.isLaunchingActivity()),
                b = (0, A.et)(n.id),
                y = (0, A.dL)(b),
                R = b !== A.xy.CAN_LAUNCH || O,
                { isHovered: D, setIsHovered: M, onMouseEnter: P, onMouseLeave: L } = (0, E.A)(200, 300),
                U = (0, d.b)({ surface: c.YI.VOICE_LAUNCHER }),
                G = (0, s.bG)(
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
                B = (0, f.Us)() === j.BRT.POPOUT,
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
                X = l.useRef(null);
            return (0, i.jsx)(p.Ay, {
                contentTypes: Y,
                children: (e) => {
                    let { visibleContent: l, markAsDismissed: s } = e,
                        c = l === a.M.VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP && !t && !D;
                    return (
                        F.current && !c && s(v.i.AUTO_DISMISS),
                        F.current !== c && (F.current = c),
                        (0, i.jsx)(r.Y, {
                            targetElementRef: X,
                            fixed: !0,
                            shouldShow: D && (S === N.P.ACTIVITY || null == S),
                            animation: r.Y.Animation.FADE,
                            animationPosition: "top",
                            position: "top",
                            align: "center",
                            spacing: 16,
                            onRequestClose: () => {
                                (M(!1), T?.(void 0));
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
                                (0, i.jsx)(p.GY, {
                                    contentType: a.M.ACTIVITIES_VOICE_LAUNCHER_BADGE,
                                    latestVersion: U,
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
                                                            isActivityActive: G,
                                                            onClick: () => {
                                                                (K(),
                                                                    l ===
                                                                        a.M
                                                                            .VOICE_PANEL_ACTIVITIES_SHAPES_BUTTON_EDUCATION_TOOLTIP &&
                                                                        s(v.i.TAKE_ACTION),
                                                                    n === a.M.ACTIVITIES_VOICE_LAUNCHER_BADGE &&
                                                                        t(v.i.TAKE_ACTION));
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
