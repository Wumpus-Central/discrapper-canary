(t.r(n), t.d(n, { default: () => el }));
var a = t(477900),
    l = t(582128),
    r = t(503698),
    s = t.n(r),
    i = t(621466),
    o = t(855986),
    u = t(26430),
    c = t(834040),
    d = t(70688),
    h = t(834730),
    m = t(821609),
    f = t(429582),
    g = t(429913),
    p = t(747180),
    v = t(343030),
    x = t(91242),
    A = t(284468),
    b = t(11411),
    j = t(944100),
    I = t(682163),
    w = t(457864),
    C = t(699426),
    y = t(131872),
    N = t(231164),
    k = t(246709),
    T = t(71393),
    M = t(186111),
    S = t(381991),
    E = t(754027),
    D = t(327152),
    L = t(260498),
    F = t(919417),
    P = t(240666),
    G = t(866665),
    R = t(408278),
    B = t(358618),
    O = t(983851),
    z = t(625180),
    U = t(620999),
    H = t(258576),
    K = t(146587);
function X(e) {
    e.stopPropagation();
}
function _(e) {
    let { frame: n, className: t } = e;
    if (!(0, U.v)(n)) return null;
    let { userMuted: l } = n.data,
        r = K.intl.string(l ? H.default.bd0Ufh : H.default.dxBzpe);
    return (0, a.jsx)("div", {
        className: t,
        children: (0, a.jsx)(G.m, {
            text: r,
            children: (0, a.jsx)(R.K, {
                size: "sm",
                variant: "overlay-secondary",
                "aria-label": r,
                icon: l ? B.VoiceXIcon : O.VoiceNormalIcon,
                onMouseDown: X,
                onClick: (e) => {
                    (e.stopPropagation(), z.A.setFrameUserMuted(n.id, !l));
                },
            }),
        }),
    });
}
var $ = t(69294),
    V = t(652215),
    q = t(165610),
    J = t(715803),
    Q = t(155819),
    W = t(969426);
function Y(e) {
    if (!(0, E.Q5)(e.surface)) return void (0, P.returnToConjureFrameSurface)(e);
    let n = L.Ay.findProjectByApplicationId(e.applicationId);
    null != n && (0, S.A)(n.id);
}
function Z(e) {
    let { width: n, height: t } = e;
    return Math.min(320 / n, 180 / t);
}
function ee(e) {
    let n,
        t,
        l,
        r,
        { frameId: s, level: i, overlay: o } = e,
        u = (0, D.L1)(s);
    return (0, a.jsx)("div", {
        className: J.GL,
        style:
            null != u
                ? ((n = Z(u)),
                  (t = (320 - u.width * n) / 2),
                  (l = (180 - u.height * n) / 2),
                  { width: u.width, height: u.height, transform: `translate(${t}px, ${l}px) scale(${n})` })
                : void 0,
        children: (0, a.jsx)(b.A, {
            frameId: s,
            level: i,
            className: J.Z7,
            overlay:
                null != u && null != o
                    ? (0, a.jsx)("div", {
                          className: J.bW,
                          style:
                              ((r = Z(u)), { width: u.width * r, height: u.height * r, transform: `scale(${1 / r})` }),
                          children: o,
                      })
                    : o,
        }),
    });
}
function en(e) {
    let { frame: n, applicationName: t, interactive: l, shown: r, snapping: s } = e,
        i = (0, p.A)(n.surface),
        m = (0, o.bG)([T.A], () => T.A.getGuild(i), [i]);
    return (0, a.jsxs)(y.A, {
        shown: r,
        snapping: s,
        actions: (0, a.jsxs)(a.Fragment, {
            children: [
                l
                    ? (0, a.jsx)(N.A, {
                          label: K.intl.formatToPlainString(H.default.dPf03z, { appName: t }),
                          icon: u.MaximizeIcon,
                          onClick: () => Y(n),
                      })
                    : null,
                (0, a.jsx)(N.A, {
                    label: K.intl.string(H.default.tfKtLw),
                    icon: c.MinusIcon,
                    onClick: () => (0, F.Gt)(n.applicationId, !1),
                }),
                (0, a.jsx)(N.A, {
                    label: K.intl.string(K.t.VkMnR2),
                    icon: d.DoorExitIcon,
                    onClick: () => (0, A.A)(n.id),
                }),
            ],
        }),
        children: [
            null != m ? (0, a.jsx)(I.Ay, { guild: m, size: I.Ay.Sizes.MINI, className: J.$f }) : null,
            (0, a.jsx)(h.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                lineClamp: 1,
                className: J.JB,
                children: t,
            }),
        ],
    });
}
function et(e) {
    let {
            frameId: n,
            onHoverChange: t,
            onPress: r,
            onUnmount: u,
            shouldIgnoreClick: c,
            toolbarShown: d,
            snapping: h,
        } = e,
        p = (0, o.bG)([x.A], () => (0, q.ny)(x.A.getFrame(n)), [n]),
        A = (0, g.h)(p?.applicationId)?.name ?? "",
        b = (0, $.Gl)(n),
        I = l.useSyncExternalStore(j.A.subscribe, () => j.A.getFrameEntry(n)?.container ?? null),
        w = l.useRef(null);
    return (l.useEffect(() => {
        if (!b || null == I) return;
        let e = () => t(n, !0),
            a = (e) => {
                let { relatedTarget: a } = e;
                ((0, i.vq)(a, Element) && w.current?.contains(a) === !0) || t(n, !1);
            };
        return (
            I.addEventListener("mouseenter", e),
            I.addEventListener("mouseleave", a),
            () => {
                (I.removeEventListener("mouseenter", e), I.removeEventListener("mouseleave", a));
            }
        );
    }, [n, b, t, I]),
    l.useEffect(
        () => () => {
            (u(n), t(n, !1));
        },
        [n, t, u],
    ),
    null == p)
        ? null
        : (0, a.jsx)(m.N, {
              theme: V.NJ8.DARK,
              children: (e) =>
                  (0, a.jsxs)("div", {
                      ref: w,
                      className: s()(J.Nr, e),
                      onMouseEnter: () => t(n, !0),
                      onMouseLeave: () => t(n, !1),
                      onMouseDown: (e) => {
                          let { target: t } = e,
                              a = (0, i.vq)(t, Element) && null != t.closest("button");
                          r(n, e.currentTarget, e.nativeEvent, !a);
                      },
                      onFocus: () => t(n, !0),
                      onBlur: (e) => {
                          e.currentTarget.contains(e.relatedTarget) || t(n, !1);
                      },
                      children: [
                          (0, a.jsx)(en, { frame: p, applicationName: A, interactive: b, shown: d, snapping: h }),
                          (0, a.jsx)("div", {
                              role: "button",
                              tabIndex: 0,
                              "aria-label": K.intl.formatToPlainString(H.default.dPf03z, { appName: A }),
                              className: s()(J.VH, W.a8, { [J.bG]: b }),
                              [f.KQ]: "",
                              onClick: b
                                  ? void 0
                                  : () => {
                                        c() || Y(p);
                                    },
                              onKeyDown: (e) => {
                                  e.target === e.currentTarget &&
                                      ("Enter" === e.key || " " === e.key) &&
                                      (e.preventDefault(), Y(p));
                              },
                              children: (0, a.jsx)(ee, {
                                  frameId: p.id,
                                  level: v.A.AboveAppContent,
                                  overlay: (0, a.jsx)(_, { frame: p, className: s()(J.Lu, e) }),
                              }),
                          }),
                      ],
                  }),
          });
}
function ea(e) {
    let { frameId: n } = e;
    return (0, a.jsx)("div", {
        className: J.tF,
        "aria-hidden": !0,
        children: (0, a.jsx)(ee, { frameId: n, level: v.A.Backstage }),
    });
}
function el(e) {
    let n,
        t,
        { maxX: r, maxY: i, appContext: u, floatingPictureInPicture: c } = e,
        d = (0, $.DU)();
    (0, $.W4)(d);
    let { shown: h, hidden: m } =
            ((n = (0, F.sI)()),
            (t = (0, o.yK)(
                [x.A],
                () =>
                    d.filter((e) => {
                        let t = x.A.getFrame(e)?.applicationId;
                        return null != t && n.has(t);
                    }),
                [d, n],
            )),
            l.useMemo(() => ({ shown: d.filter((e) => !t.includes(e)), hidden: t }), [d, t])),
        f = (0, o.bG)([M.A], () => M.A.hasLayers()),
        [g, p] = l.useState(() => new Map()),
        [v, A] = l.useState(() => new Map()),
        [b, j] = l.useState(!1),
        I = l.useRef(!1),
        y = l.useCallback((e, n) => {
            p((t) => new Map(t).set(e, n));
        }, []),
        N = l.useCallback((e, n) => {
            A((t) => (t.get(e) === n ? t : new Map(t).set(e, n)));
        }, []),
        T = (0, k.A)(40),
        { handleDragStart: S } = T,
        E = l.useCallback(() => {
            ((I.current = !0), j(!0), S());
        }, [S]),
        D = l.useCallback(() => {
            (j(!1),
                setTimeout(() => {
                    I.current = !1;
                }, 0));
        }, []),
        L = l.useCallback(() => I.current, []);
    if (0 === h.length && 0 === m.length) return null;
    let P = new Map();
    return (
        null != c && c.height > 0 && P.set(c.position, c.height + 8),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(C.Ay, {
                    children: (0, a.jsx)("div", {
                        className: s()(Q._I, { [Q.cB]: b }),
                        children: h.map((e) => {
                            let n = g.get(e) ?? V.CUs.BOTTOM_RIGHT,
                                t = P.get(n) ?? 0,
                                l = v.get(e) ?? 0;
                            l > 0 && P.set(n, t + l + 8);
                            let o = n === V.CUs.TOP_LEFT || n === V.CUs.TOP_RIGHT;
                            return (0, a.jsx)(
                                w.S8,
                                {
                                    id: e,
                                    className: s()(J.x, { [J.yo]: T.isToolbarShown(e) }),
                                    position: n,
                                    hidden: f,
                                    appContext: u,
                                    maxX: r,
                                    maxY: i,
                                    edgeOffsetTop: w.X8.top + (o ? t : 0),
                                    edgeOffsetBottom: w.X8.bottom + (o ? 0 : t),
                                    edgeOffsetLeft: w.X8.left,
                                    edgeOffsetRight: w.X8.right,
                                    onMove: y,
                                    onHeightChange: N,
                                    onDragStart: E,
                                    onDragEnd: D,
                                    onDragRelease: T.handleDragRelease,
                                    onDragSettle: T.handleDragSettle,
                                    dragInsetTop: 40,
                                    children: (0, a.jsx)(et, {
                                        frameId: e,
                                        toolbarShown: T.isToolbarShown(e),
                                        snapping: T.isSnapping(e),
                                        onHoverChange: T.handleHoverChange,
                                        onPress: T.handlePress,
                                        onUnmount: T.releaseFrame,
                                        shouldIgnoreClick: L,
                                    }),
                                },
                                e,
                            );
                        }),
                    }),
                }),
                m.map((e) => (0, a.jsx)(ea, { frameId: e }, e)),
            ],
        })
    );
}
