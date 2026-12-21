(t.r(n), t.d(n, { default: () => ee }));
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
    x = t(343030),
    v = t(91242),
    j = t(284468),
    b = t(11411),
    A = t(944100),
    C = t(682163),
    w = t(457864),
    I = t(699426),
    T = t(131872),
    N = t(231164),
    S = t(246709),
    k = t(71393),
    y = t(186111),
    M = t(327152),
    E = t(919417),
    D = t(240666),
    F = t(866665),
    L = t(408278),
    G = t(358618),
    P = t(983851),
    R = t(625180),
    O = t(620999),
    z = t(215380),
    B = t(146587);
function U(e) {
    e.stopPropagation();
}
function H(e) {
    let { frame: n, className: t } = e;
    if (!(0, O.v)(n)) return null;
    let { userMuted: l } = n.data,
        r = B.intl.string(l ? z.default.bd0Ufh : z.default.dxBzpe);
    return (0, a.jsx)("div", {
        className: t,
        children: (0, a.jsx)(F.m, {
            text: r,
            children: (0, a.jsx)(L.K, {
                size: "sm",
                variant: "overlay-secondary",
                "aria-label": r,
                icon: l ? G.VoiceXIcon : P.VoiceNormalIcon,
                onMouseDown: U,
                onClick: (e) => {
                    (e.stopPropagation(), R.A.setFrameUserMuted(n.id, !l));
                },
            }),
        }),
    });
}
var K = t(69294),
    X = t(652215),
    _ = t(165610),
    $ = t(715803),
    V = t(155819),
    q = t(969426);
function J(e) {
    let { width: n, height: t } = e;
    return Math.min(320 / n, 180 / t);
}
function W(e) {
    let n,
        t,
        l,
        r,
        { frameId: s, level: i, overlay: o } = e,
        u = (0, M.L1)(s);
    return (0, a.jsx)("div", {
        className: $.GL,
        style:
            null != u
                ? ((n = J(u)),
                  (t = (320 - u.width * n) / 2),
                  (l = (180 - u.height * n) / 2),
                  { width: u.width, height: u.height, transform: `translate(${t}px, ${l}px) scale(${n})` })
                : void 0,
        children: (0, a.jsx)(b.A, {
            frameId: s,
            level: i,
            className: $.Z7,
            overlay:
                null != u && null != o
                    ? (0, a.jsx)("div", {
                          className: $.bW,
                          style:
                              ((r = J(u)), { width: u.width * r, height: u.height * r, transform: `scale(${1 / r})` }),
                          children: o,
                      })
                    : o,
        }),
    });
}
function Q(e) {
    let { frame: n, applicationName: t, interactive: l, shown: r, snapping: s } = e,
        i = (0, p.A)(n.surface),
        m = (0, o.bG)([k.A], () => k.A.getGuild(i), [i]);
    return (0, a.jsxs)(T.A, {
        shown: r,
        snapping: s,
        actions: (0, a.jsxs)(a.Fragment, {
            children: [
                l
                    ? (0, a.jsx)(N.A, {
                          label: B.intl.formatToPlainString(z.default.dPf03z, { appName: t }),
                          icon: u.MaximizeIcon,
                          onClick: () => (0, D.returnToConjureFrameSurface)(n),
                      })
                    : null,
                (0, a.jsx)(N.A, {
                    label: B.intl.string(z.default.tfKtLw),
                    icon: c.MinusIcon,
                    onClick: () => (0, E.Gt)(n.applicationId, !1),
                }),
                (0, a.jsx)(N.A, {
                    label: B.intl.string(B.t.VkMnR2),
                    icon: d.DoorExitIcon,
                    onClick: () => (0, j.A)(n.id),
                }),
            ],
        }),
        children: [
            null != m ? (0, a.jsx)(C.Ay, { guild: m, size: C.Ay.Sizes.MINI, className: $.$f }) : null,
            (0, a.jsx)(h.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                lineClamp: 1,
                className: $.JB,
                children: t,
            }),
        ],
    });
}
function Y(e) {
    let {
            frameId: n,
            onHoverChange: t,
            onPress: r,
            onUnmount: u,
            shouldIgnoreClick: c,
            toolbarShown: d,
            snapping: h,
        } = e,
        p = (0, o.bG)([v.A], () => (0, _.ny)(v.A.getFrame(n)), [n]),
        j = (0, g.h)(p?.applicationId)?.name ?? "",
        b = (0, K.Gl)(n),
        C = l.useSyncExternalStore(A.A.subscribe, () => A.A.getFrameEntry(n)?.container ?? null),
        w = l.useRef(null);
    return (l.useEffect(() => {
        if (!b || null == C) return;
        let e = () => t(n, !0),
            a = (e) => {
                let { relatedTarget: a } = e;
                ((0, i.vq)(a, Element) && w.current?.contains(a) === !0) || t(n, !1);
            };
        return (
            C.addEventListener("mouseenter", e),
            C.addEventListener("mouseleave", a),
            () => {
                (C.removeEventListener("mouseenter", e), C.removeEventListener("mouseleave", a));
            }
        );
    }, [n, b, t, C]),
    l.useEffect(
        () => () => {
            (u(n), t(n, !1));
        },
        [n, t, u],
    ),
    null == p)
        ? null
        : (0, a.jsx)(m.N, {
              theme: X.NJ8.DARK,
              children: (e) =>
                  (0, a.jsxs)("div", {
                      ref: w,
                      className: s()($.Nr, e),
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
                          (0, a.jsx)(Q, { frame: p, applicationName: j, interactive: b, shown: d, snapping: h }),
                          (0, a.jsx)("div", {
                              role: "button",
                              tabIndex: 0,
                              "aria-label": B.intl.formatToPlainString(z.default.dPf03z, { appName: j }),
                              className: s()($.VH, q.a8, { [$.bG]: b }),
                              [f.KQ]: "",
                              onClick: b
                                  ? void 0
                                  : () => {
                                        c() || (0, D.returnToConjureFrameSurface)(p);
                                    },
                              onKeyDown: (e) => {
                                  e.target === e.currentTarget &&
                                      ("Enter" === e.key || " " === e.key) &&
                                      (e.preventDefault(), (0, D.returnToConjureFrameSurface)(p));
                              },
                              children: (0, a.jsx)(W, {
                                  frameId: p.id,
                                  level: x.A.AboveAppContent,
                                  overlay: (0, a.jsx)(H, { frame: p, className: s()($.Lu, e) }),
                              }),
                          }),
                      ],
                  }),
          });
}
function Z(e) {
    let { frameId: n } = e;
    return (0, a.jsx)("div", {
        className: $.tF,
        "aria-hidden": !0,
        children: (0, a.jsx)(W, { frameId: n, level: x.A.Backstage }),
    });
}
function ee(e) {
    let n,
        t,
        { maxX: r, maxY: i, appContext: u, floatingPictureInPicture: c } = e,
        d = (0, K.DU)();
    (0, K.W4)(d);
    let { shown: h, hidden: m } =
            ((n = (0, E.sI)()),
            (t = (0, o.yK)(
                [v.A],
                () =>
                    d.filter((e) => {
                        let t = v.A.getFrame(e)?.applicationId;
                        return null != t && n.has(t);
                    }),
                [d, n],
            )),
            l.useMemo(() => ({ shown: d.filter((e) => !t.includes(e)), hidden: t }), [d, t])),
        f = (0, o.bG)([y.A], () => y.A.hasLayers()),
        [g, p] = l.useState(() => new Map()),
        [x, j] = l.useState(() => new Map()),
        [b, A] = l.useState(!1),
        C = l.useRef(!1),
        T = l.useCallback((e, n) => {
            p((t) => new Map(t).set(e, n));
        }, []),
        N = l.useCallback((e, n) => {
            j((t) => (t.get(e) === n ? t : new Map(t).set(e, n)));
        }, []),
        k = (0, S.A)(40),
        { handleDragStart: M } = k,
        D = l.useCallback(() => {
            ((C.current = !0), A(!0), M());
        }, [M]),
        F = l.useCallback(() => {
            (A(!1),
                setTimeout(() => {
                    C.current = !1;
                }, 0));
        }, []),
        L = l.useCallback(() => C.current, []);
    if (0 === h.length && 0 === m.length) return null;
    let G = new Map();
    return (
        null != c && c.height > 0 && G.set(c.position, c.height + 8),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(I.Ay, {
                    children: (0, a.jsx)("div", {
                        className: s()(V._I, { [V.cB]: b }),
                        children: h.map((e) => {
                            let n = g.get(e) ?? X.CUs.BOTTOM_RIGHT,
                                t = G.get(n) ?? 0,
                                l = x.get(e) ?? 0;
                            l > 0 && G.set(n, t + l + 8);
                            let o = n === X.CUs.TOP_LEFT || n === X.CUs.TOP_RIGHT;
                            return (0, a.jsx)(
                                w.S8,
                                {
                                    id: e,
                                    className: s()($.x, { [$.yo]: k.isToolbarShown(e) }),
                                    position: n,
                                    hidden: f,
                                    appContext: u,
                                    maxX: r,
                                    maxY: i,
                                    edgeOffsetTop: w.X8.top + (o ? t : 0),
                                    edgeOffsetBottom: w.X8.bottom + (o ? 0 : t),
                                    edgeOffsetLeft: w.X8.left,
                                    edgeOffsetRight: w.X8.right,
                                    onMove: T,
                                    onHeightChange: N,
                                    onDragStart: D,
                                    onDragEnd: F,
                                    onDragRelease: k.handleDragRelease,
                                    onDragSettle: k.handleDragSettle,
                                    dragInsetTop: 40,
                                    children: (0, a.jsx)(Y, {
                                        frameId: e,
                                        toolbarShown: k.isToolbarShown(e),
                                        snapping: k.isSnapping(e),
                                        onHoverChange: k.handleHoverChange,
                                        onPress: k.handlePress,
                                        onUnmount: k.releaseFrame,
                                        shouldIgnoreClick: L,
                                    }),
                                },
                                e,
                            );
                        }),
                    }),
                }),
                m.map((e) => (0, a.jsx)(Z, { frameId: e }, e)),
            ],
        })
    );
}
