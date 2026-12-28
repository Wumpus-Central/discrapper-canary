(t.r(n), t.d(n, { default: () => W }));
var a = t(477900),
    r = t(582128),
    l = t(503698),
    s = t.n(l),
    o = t(621466),
    i = t(855986),
    u = t(26430),
    c = t(834040),
    d = t(789645),
    m = t(834730),
    g = t(821609),
    f = t(429582),
    h = t(429913),
    p = t(747180),
    v = t(343030),
    x = t(91242),
    A = t(284468),
    b = t(11411),
    j = t(944100),
    C = t(682163),
    I = t(457864),
    S = t(699426),
    T = t(131872),
    k = t(231164),
    w = t(246709),
    N = t(71393),
    M = t(186111),
    y = t(919417),
    E = t(240666),
    D = t(866665),
    F = t(408278),
    L = t(358618),
    P = t(983851),
    G = t(625180),
    R = t(620999),
    B = t(215380),
    O = t(146587);
function z(e) {
    e.stopPropagation();
}
function U(e) {
    let { frame: n, className: t } = e;
    if (!(0, R.v)(n)) return null;
    let { userMuted: r } = n.data,
        l = O.intl.string(r ? B.default.bd0Ufh : B.default.dxBzpe);
    return (0, a.jsx)("div", {
        className: t,
        children: (0, a.jsx)(D.m, {
            text: l,
            children: (0, a.jsx)(F.K, {
                size: "sm",
                variant: "overlay-secondary",
                "aria-label": l,
                icon: r ? L.VoiceXIcon : P.VoiceNormalIcon,
                onMouseDown: z,
                onClick: (e) => {
                    (e.stopPropagation(), G.A.setFrameUserMuted(n.id, !r));
                },
            }),
        }),
    });
}
var X = t(506868),
    H = t(652215),
    K = t(165610),
    _ = t(715803),
    V = t(155819),
    q = t(969426);
function J(e) {
    let { frame: n, applicationName: t, interactive: r, shown: l, snapping: s } = e,
        o = (0, p.A)(n.surface),
        g = (0, i.bG)([N.A], () => N.A.getGuild(o), [o]);
    return (0, a.jsxs)(T.A, {
        shown: l,
        snapping: s,
        actions: (0, a.jsxs)(a.Fragment, {
            children: [
                r
                    ? (0, a.jsx)(k.A, {
                          label: O.intl.formatToPlainString(B.default.dPf03z, { appName: t }),
                          icon: u.MaximizeIcon,
                          onClick: () => (0, E.returnToConjureFrameSurface)(n),
                      })
                    : null,
                (0, a.jsx)(k.A, {
                    label: O.intl.string(B.default.tfKtLw),
                    icon: c.MinusIcon,
                    onClick: () => (0, y.Gt)(n.applicationId, !1),
                }),
                (0, a.jsx)(k.A, {
                    label: O.intl.string(O.t.VkMnR2),
                    icon: d.XSmallIcon,
                    onClick: () => (0, A.A)(n.id),
                }),
            ],
        }),
        children: [
            null != g ? (0, a.jsx)(C.Ay, { guild: g, size: C.Ay.Sizes.MINI, className: _.$f }) : null,
            (0, a.jsx)(m.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                lineClamp: 1,
                className: _.JB,
                children: t,
            }),
        ],
    });
}
function Z(e) {
    let {
            frameId: n,
            onHoverChange: t,
            onPress: l,
            onUnmount: u,
            shouldIgnoreClick: c,
            toolbarShown: d,
            snapping: m,
        } = e,
        p = (0, i.bG)([x.A], () => (0, K.ny)(x.A.getFrame(n)), [n]),
        A = (0, h.h)(p?.applicationId)?.name ?? "",
        C = (0, X.Gl)(n),
        I = r.useSyncExternalStore(j.A.subscribe, () => j.A.getFrameEntry(n)?.container ?? null),
        S = r.useRef(null);
    return (r.useEffect(() => {
        if (!C || null == I) return;
        let e = () => t(n, !0),
            a = (e) => {
                let { relatedTarget: a } = e;
                ((0, o.vq)(a, Element) && S.current?.contains(a) === !0) || t(n, !1);
            };
        return (
            I.addEventListener("mouseenter", e),
            I.addEventListener("mouseleave", a),
            () => {
                (I.removeEventListener("mouseenter", e), I.removeEventListener("mouseleave", a));
            }
        );
    }, [n, C, t, I]),
    r.useEffect(
        () => () => {
            (u(n), t(n, !1));
        },
        [n, t, u],
    ),
    null == p)
        ? null
        : (0, a.jsx)(g.N, {
              theme: H.NJ8.DARK,
              children: (e) =>
                  (0, a.jsxs)("div", {
                      ref: S,
                      className: s()(_.Nr, e),
                      onMouseEnter: () => t(n, !0),
                      onMouseLeave: () => t(n, !1),
                      onMouseDown: (e) => {
                          let { target: t } = e,
                              a = (0, o.vq)(t, Element) && null != t.closest("button");
                          l(n, e.currentTarget, e.nativeEvent, !a);
                      },
                      onFocus: () => t(n, !0),
                      onBlur: (e) => {
                          e.currentTarget.contains(e.relatedTarget) || t(n, !1);
                      },
                      children: [
                          (0, a.jsx)(J, { frame: p, applicationName: A, interactive: C, shown: d, snapping: m }),
                          (0, a.jsx)("div", {
                              role: "button",
                              tabIndex: 0,
                              "aria-label": O.intl.formatToPlainString(B.default.dPf03z, { appName: A }),
                              className: s()(_.VH, q.a8, { [_.bG]: C }),
                              [f.KQ]: "",
                              onClick: C
                                  ? void 0
                                  : () => {
                                        c() || (0, E.returnToConjureFrameSurface)(p);
                                    },
                              onKeyDown: (e) => {
                                  e.target === e.currentTarget &&
                                      ("Enter" === e.key || " " === e.key) &&
                                      (e.preventDefault(), (0, E.returnToConjureFrameSurface)(p));
                              },
                              children: (0, a.jsx)(b.A, {
                                  frameId: p.id,
                                  level: v.A.AboveAppContent,
                                  className: _.Z7,
                                  overlay: (0, a.jsx)(U, { frame: p, className: s()(_.Lu, e) }),
                              }),
                          }),
                      ],
                  }),
          });
}
function Q(e) {
    let { frameId: n } = e;
    return (0, a.jsx)("div", {
        className: _.tF,
        "aria-hidden": !0,
        children: (0, a.jsx)(b.A, { frameId: n, level: v.A.Backstage, allowBackgroundAudio: !0, className: _.Z7 }),
    });
}
function W(e) {
    let n,
        t,
        { maxX: l, maxY: o, appContext: u, floatingPictureInPicture: c } = e,
        d = (0, X.DU)();
    (0, X.W4)(d);
    let { shown: m, hidden: g } =
            ((n = (0, y.sI)()),
            (t = (0, i.yK)(
                [x.A],
                () =>
                    d.filter((e) => {
                        let t = x.A.getFrame(e)?.applicationId;
                        return null != t && n.has(t);
                    }),
                [d, n],
            )),
            r.useMemo(() => ({ shown: d.filter((e) => !t.includes(e)), hidden: t }), [d, t])),
        f = (0, i.bG)([M.A], () => M.A.hasLayers()),
        [h, p] = r.useState(() => new Map()),
        [v, A] = r.useState(() => new Map()),
        [b, j] = r.useState(!1),
        C = r.useRef(!1),
        T = r.useCallback((e, n) => {
            p((t) => new Map(t).set(e, n));
        }, []),
        k = r.useCallback((e, n) => {
            A((t) => (t.get(e) === n ? t : new Map(t).set(e, n)));
        }, []),
        N = (0, w.A)(40),
        { handleDragStart: E } = N,
        D = r.useCallback(() => {
            ((C.current = !0), j(!0), E());
        }, [E]),
        F = r.useCallback(() => {
            (j(!1),
                setTimeout(() => {
                    C.current = !1;
                }, 0));
        }, []),
        L = r.useCallback(() => C.current, []);
    if (0 === m.length && 0 === g.length) return null;
    let P = new Map();
    return (
        null != c && c.height > 0 && P.set(c.position, c.height + 8),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(S.Ay, {
                    children: (0, a.jsx)("div", {
                        className: s()(V._I, { [V.cB]: b }),
                        children: m.map((e) => {
                            let n = h.get(e) ?? H.CUs.BOTTOM_RIGHT,
                                t = P.get(n) ?? 0,
                                r = v.get(e) ?? 0;
                            r > 0 && P.set(n, t + r + 8);
                            let i = n === H.CUs.TOP_LEFT || n === H.CUs.TOP_RIGHT;
                            return (0, a.jsx)(
                                I.S8,
                                {
                                    id: e,
                                    className: s()(_.x, { [_.yo]: N.isToolbarShown(e) }),
                                    position: n,
                                    hidden: f,
                                    appContext: u,
                                    maxX: l,
                                    maxY: o,
                                    edgeOffsetTop: I.X8.top + (i ? t : 0),
                                    edgeOffsetBottom: I.X8.bottom + (i ? 0 : t),
                                    edgeOffsetLeft: I.X8.left,
                                    edgeOffsetRight: I.X8.right,
                                    onMove: T,
                                    onHeightChange: k,
                                    onDragStart: D,
                                    onDragEnd: F,
                                    onDragRelease: N.handleDragRelease,
                                    onDragSettle: N.handleDragSettle,
                                    dragInsetTop: 40,
                                    children: (0, a.jsx)(Z, {
                                        frameId: e,
                                        toolbarShown: N.isToolbarShown(e),
                                        snapping: N.isSnapping(e),
                                        onHoverChange: N.handleHoverChange,
                                        onPress: N.handlePress,
                                        onUnmount: N.releaseFrame,
                                        shouldIgnoreClick: L,
                                    }),
                                },
                                e,
                            );
                        }),
                    }),
                }),
                g.map((e) => (0, a.jsx)(Q, { frameId: e }, e)),
            ],
        })
    );
}
