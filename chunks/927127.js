(t.r(n), t.d(n, { default: () => q }));
var a = t(477900),
    l = t(582128),
    s = t(503698),
    r = t.n(s),
    i = t(621466),
    o = t(855986),
    u = t(834730),
    c = t(834040),
    d = t(789645),
    m = t(821609),
    f = t(429582),
    h = t(429913),
    g = t(747180),
    p = t(343030),
    v = t(91242),
    x = t(284468),
    j = t(11411),
    A = t(944100),
    N = t(682163),
    b = t(457864),
    C = t(699426),
    S = t(774345),
    T = t(246709),
    E = t(71393),
    k = t(186111),
    I = t(919417),
    w = t(771293),
    L = t(358618),
    M = t(983851),
    y = t(625180),
    D = t(620999),
    F = t(215380),
    P = t(146587);
function R(e) {
    let { frame: n, className: t } = e;
    if (!(0, D.v)(n)) return null;
    let { userMuted: l } = n.data,
        s = P.intl.string(l ? F.default.bd0Ufh : F.default.dxBzpe);
    return (0, a.jsx)(S.A, {
        className: t,
        label: s,
        icon: l ? L.VoiceXIcon : M.VoiceNormalIcon,
        onClick: () => y.A.setFrameUserMuted(n.id, !l),
    });
}
var B = t(506868),
    O = t(652215),
    V = t(165610),
    X = t(715803),
    G = t(155819),
    U = t(969426);
function _(e) {
    let { frame: n, applicationName: t, shown: l, snapping: s, themeClass: i } = e,
        m = (0, g.A)(n.surface),
        f = (0, o.bG)([E.A], () => E.A.getGuild(m), [m]);
    return (0, a.jsxs)("div", {
        className: r()(X.Lw, i, { [X.SP]: l }),
        "data-snapping": s,
        children: [
            (0, a.jsxs)("div", {
                className: X.XV,
                children: [
                    null != f || "" !== t
                        ? (0, a.jsxs)("div", {
                              className: X._L,
                              children: [
                                  null != f
                                      ? (0, a.jsx)(N.Ay, { guild: f, size: N.Ay.Sizes.MINI, className: X.$f })
                                      : null,
                                  (0, a.jsx)(u.E, {
                                      variant: "body-sm/medium",
                                      color: "text-overlay-light",
                                      lineClamp: 1,
                                      className: X.JB,
                                      children: t,
                                  }),
                              ],
                          })
                        : (0, a.jsx)("div", {}),
                    (0, a.jsxs)("div", {
                        className: X.Nv,
                        children: [
                            (0, a.jsx)(S.A, {
                                label: P.intl.string(F.default.tfKtLw),
                                icon: c.MinusIcon,
                                onClick: () => (0, I.Gt)(n.applicationId, !1),
                                className: r()(X.V7, { [X.SP]: l }),
                            }),
                            (0, a.jsx)(S.A, {
                                label: P.intl.string(P.t.VkMnR2),
                                icon: d.XSmallIcon,
                                onClick: () => (0, x.A)(n.id),
                                className: r()(X.V7, { [X.SP]: l }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, a.jsx)(R, { frame: n, className: r()(X.Lu, X.V7, { [X.SP]: l }) }),
        ],
    });
}
function H(e, n) {
    return null != e && null != n && "ownerDocument" in n && (0, i.vq)(n, Element) && e.contains(n);
}
function K(e) {
    let {
            frameId: n,
            onHoverChange: t,
            onPress: s,
            onUnmount: u,
            shouldIgnoreClick: c,
            controlsShown: d,
            snapping: g,
        } = e,
        x = (0, o.bG)([v.A], () => (0, V.ny)(v.A.getFrame(n)), [n]),
        N = (0, h.h)(x?.applicationId)?.name ?? "",
        b = l.useSyncExternalStore(A.A.subscribe, () => A.A.getFrameEntry(n)?.container ?? null),
        C = l.useRef(null);
    return (l.useEffect(() => {
        if (null == b) return;
        let e = () => t(n, !0),
            a = (e) => {
                H(C.current, e.relatedTarget) || t(n, !1);
            },
            l = () => t(n, !0),
            s = (e) => {
                H(C.current, e.relatedTarget) || H(b, e.relatedTarget) || t(n, !1);
            };
        return (
            b.addEventListener("mouseenter", e),
            b.addEventListener("mouseleave", a),
            b.addEventListener("focusin", l),
            b.addEventListener("focusout", s),
            () => {
                (b.removeEventListener("mouseenter", e),
                    b.removeEventListener("mouseleave", a),
                    b.removeEventListener("focusin", l),
                    b.removeEventListener("focusout", s));
            }
        );
    }, [n, t, b]),
    l.useEffect(
        () => () => {
            (u(n), t(n, !1));
        },
        [n, t, u],
    ),
    null == x)
        ? null
        : (0, a.jsx)(m.N, {
              theme: O.NJ8.DARK,
              children: (e) =>
                  (0, a.jsx)("div", {
                      ref: C,
                      className: r()(X.Nr, e),
                      onMouseEnter: () => t(n, !0),
                      onMouseLeave: (e) => {
                          H(b, e.relatedTarget) || t(n, !1);
                      },
                      onMouseDown: (e) => {
                          let { target: t } = e,
                              a = (0, i.vq)(t, Element) && null != t.closest("button");
                          s(n, e.currentTarget, e.nativeEvent, !a);
                      },
                      onFocus: () => t(n, !0),
                      onBlur: (e) => {
                          H(e.currentTarget, e.relatedTarget) || H(b, e.relatedTarget) || t(n, !1);
                      },
                      children: (0, a.jsxs)("div", {
                          className: r()(X.VH, U.a8),
                          [f.KQ]: "",
                          children: [
                              (0, a.jsx)("div", {
                                  role: "button",
                                  tabIndex: 0,
                                  "aria-label": P.intl.formatToPlainString(F.default.dPf03z, { appName: N }),
                                  className: X.jc,
                                  onClick: () => {
                                      c() || (0, w.returnToConjureFrameSurface)(x);
                                  },
                                  onKeyDown: (e) => {
                                      ("Enter" === e.key || " " === e.key) &&
                                          (e.preventDefault(), (0, w.returnToConjureFrameSurface)(x));
                                  },
                              }),
                              (0, a.jsx)(j.A, {
                                  frameId: x.id,
                                  level: p.A.AboveAppContent,
                                  className: X.Z7,
                                  overlay: (0, a.jsx)(_, {
                                      frame: x,
                                      applicationName: N,
                                      shown: d,
                                      snapping: g,
                                      themeClass: e,
                                  }),
                              }),
                          ],
                      }),
                  }),
          });
}
function z(e) {
    let { frameId: n } = e;
    return (0, a.jsx)("div", {
        className: X.tF,
        "aria-hidden": !0,
        children: (0, a.jsx)(j.A, { frameId: n, level: p.A.Backstage, allowBackgroundAudio: !0, className: X.Z7 }),
    });
}
function q(e) {
    let n,
        t,
        { maxX: s, maxY: i, appContext: u, floatingPictureInPicture: c } = e,
        d = (0, B.DU)();
    (0, B.W4)(d);
    let { shown: m, hidden: f } =
            ((n = (0, I.sI)()),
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
        h = (0, o.bG)([k.A], () => k.A.hasLayers()),
        [g, p] = l.useState(() => new Map()),
        [x, j] = l.useState(() => new Map()),
        [A, N] = l.useState(!1),
        S = l.useRef(!1),
        E = l.useCallback((e, n) => {
            p((t) => new Map(t).set(e, n));
        }, []),
        w = l.useCallback((e, n) => {
            j((t) => (t.get(e) === n ? t : new Map(t).set(e, n)));
        }, []),
        L = (0, T.A)(0),
        { handleDragStart: M } = L,
        y = l.useCallback(() => {
            ((S.current = !0), N(!0), M());
        }, [M]),
        D = l.useCallback(() => {
            (N(!1),
                setTimeout(() => {
                    S.current = !1;
                }, 0));
        }, []),
        F = l.useCallback(() => S.current, []);
    if (0 === m.length && 0 === f.length) return null;
    let P = new Map();
    return (
        null != c && c.height > 0 && P.set(c.position, c.height + 8),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(C.Ay, {
                    children: (0, a.jsx)("div", {
                        className: r()(G._I, { [G.cB]: A }),
                        children: m.map((e) => {
                            let n = g.get(e) ?? O.CUs.BOTTOM_RIGHT,
                                t = P.get(n) ?? 0,
                                l = x.get(e) ?? 0;
                            l > 0 && P.set(n, t + l + 8);
                            let r = n === O.CUs.TOP_LEFT || n === O.CUs.TOP_RIGHT;
                            return (0, a.jsx)(
                                b.S8,
                                {
                                    id: e,
                                    position: n,
                                    hidden: h,
                                    appContext: u,
                                    maxX: s,
                                    maxY: i,
                                    edgeOffsetTop: b.X8.top + (r ? t : 0),
                                    edgeOffsetBottom: b.X8.bottom + (r ? 0 : t),
                                    edgeOffsetLeft: b.X8.left,
                                    edgeOffsetRight: b.X8.right,
                                    onMove: E,
                                    onHeightChange: w,
                                    onDragStart: y,
                                    onDragEnd: D,
                                    onDragRelease: L.handleDragRelease,
                                    onDragSettle: L.handleDragSettle,
                                    children: (0, a.jsx)(K, {
                                        frameId: e,
                                        controlsShown: L.isToolbarShown(e),
                                        snapping: L.isSnapping(e),
                                        onHoverChange: L.handleHoverChange,
                                        onPress: L.handlePress,
                                        onUnmount: L.releaseFrame,
                                        shouldIgnoreClick: F,
                                    }),
                                },
                                e,
                            );
                        }),
                    }),
                }),
                f.map((e) => (0, a.jsx)(z, { frameId: e }, e)),
            ],
        })
    );
}
