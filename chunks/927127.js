(t.r(n), t.d(n, { default: () => Q }));
var a = t(477900),
    l = t(582128),
    r = t(503698),
    s = t.n(r),
    o = t(621466),
    i = t(855986),
    u = t(26430),
    c = t(834040),
    d = t(834730),
    m = t(821609),
    f = t(789645),
    g = t(429582),
    h = t(429913),
    p = t(747180),
    x = t(343030),
    v = t(91242),
    A = t(284468),
    b = t(11411),
    j = t(944100),
    C = t(682163),
    S = t(457864),
    T = t(699426),
    I = t(774345),
    N = t(131872),
    k = t(231164),
    w = t(246709),
    M = t(71393),
    E = t(186111),
    y = t(919417),
    F = t(771293),
    D = t(358618),
    G = t(983851),
    L = t(625180),
    P = t(620999),
    R = t(215380),
    z = t(146587);
function B(e) {
    let { frame: n, className: t } = e;
    if (!(0, P.v)(n)) return null;
    let { userMuted: l } = n.data,
        r = z.intl.string(l ? R.default.bd0Ufh : R.default.dxBzpe);
    return (0, a.jsx)(I.A, {
        className: t,
        label: r,
        icon: l ? D.VoiceXIcon : G.VoiceNormalIcon,
        onClick: () => L.A.setFrameUserMuted(n.id, !l),
    });
}
var O = t(506868),
    U = t(652215),
    X = t(165610),
    H = t(715803),
    _ = t(155819),
    K = t(969426);
function V(e) {
    let { frame: n, applicationName: t, interactive: l, shown: r, snapping: s } = e,
        o = (0, p.A)(n.surface),
        m = (0, i.bG)([M.A], () => M.A.getGuild(o), [o]);
    return (0, a.jsxs)(N.A, {
        shown: r,
        snapping: s,
        actions: (0, a.jsxs)(a.Fragment, {
            children: [
                l
                    ? (0, a.jsx)(k.A, {
                          label: z.intl.formatToPlainString(R.default.dPf03z, { appName: t }),
                          icon: u.MaximizeIcon,
                          onClick: () => (0, F.returnToConjureFrameSurface)(n),
                      })
                    : null,
                (0, a.jsx)(k.A, {
                    label: z.intl.string(R.default.tfKtLw),
                    icon: c.MinusIcon,
                    onClick: () => (0, y.Gt)(n.applicationId, !1),
                }),
            ],
        }),
        children: [
            null != m ? (0, a.jsx)(C.Ay, { guild: m, size: C.Ay.Sizes.MINI, className: H.$f }) : null,
            (0, a.jsx)(d.E, {
                variant: "body-sm/medium",
                color: "text-strong",
                lineClamp: 1,
                className: H.JB,
                children: t,
            }),
        ],
    });
}
function q(e, n) {
    return null != e && null != n && "ownerDocument" in n && (0, o.vq)(n, Element) && e.contains(n);
}
function J(e) {
    let {
            frameId: n,
            onHoverChange: t,
            onPress: r,
            onUnmount: u,
            shouldIgnoreClick: c,
            toolbarShown: d,
            snapping: p,
        } = e,
        C = (0, i.bG)([v.A], () => (0, X.ny)(v.A.getFrame(n)), [n]),
        S = (0, h.h)(C?.applicationId)?.name ?? "",
        T = (0, O.Gl)(n),
        N = l.useSyncExternalStore(j.A.subscribe, () => j.A.getFrameEntry(n)?.container ?? null),
        k = l.useRef(null);
    return (l.useEffect(() => {
        if (null == N) return;
        let e = () => t(n, !0),
            a = (e) => {
                q(k.current, e.relatedTarget) || t(n, !1);
            };
        return (
            N.addEventListener("mouseenter", e),
            N.addEventListener("mouseleave", a),
            () => {
                (N.removeEventListener("mouseenter", e), N.removeEventListener("mouseleave", a));
            }
        );
    }, [n, t, N]),
    l.useEffect(
        () => () => {
            (u(n), t(n, !1));
        },
        [n, t, u],
    ),
    null == C)
        ? null
        : (0, a.jsx)(m.N, {
              theme: U.NJ8.DARK,
              children: (e) =>
                  (0, a.jsxs)("div", {
                      ref: k,
                      className: s()(H.Nr, e),
                      onMouseEnter: () => t(n, !0),
                      onMouseLeave: (e) => {
                          q(N, e.relatedTarget) || t(n, !1);
                      },
                      onMouseDown: (e) => {
                          let { target: t } = e,
                              a = (0, o.vq)(t, Element) && null != t.closest("button");
                          r(n, e.currentTarget, e.nativeEvent, !a);
                      },
                      onFocus: () => t(n, !0),
                      onBlur: (e) => {
                          q(e.currentTarget, e.relatedTarget) || q(N, e.relatedTarget) || t(n, !1);
                      },
                      children: [
                          (0, a.jsx)(V, { frame: C, applicationName: S, interactive: T, shown: d, snapping: p }),
                          (0, a.jsxs)("div", {
                              className: s()(H.VH, K.a8),
                              [g.KQ]: "",
                              children: [
                                  T
                                      ? null
                                      : (0, a.jsx)("div", {
                                            role: "button",
                                            tabIndex: 0,
                                            "aria-label": z.intl.formatToPlainString(R.default.dPf03z, { appName: S }),
                                            className: H.jc,
                                            onClick: () => {
                                                c() || (0, F.returnToConjureFrameSurface)(C);
                                            },
                                            onKeyDown: (e) => {
                                                ("Enter" === e.key || " " === e.key) &&
                                                    (e.preventDefault(), (0, F.returnToConjureFrameSurface)(C));
                                            },
                                        }),
                                  (0, a.jsx)(b.A, {
                                      frameId: C.id,
                                      level: x.A.AboveAppContent,
                                      className: H.Z7,
                                      overlay: (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)(I.A, {
                                                  label: z.intl.string(z.t.VkMnR2),
                                                  icon: f.XSmallIcon,
                                                  onClick: () => (0, A.A)(C.id),
                                                  className: s()(H.Gz, H.ou, { [H.SP]: d }, e),
                                              }),
                                              (0, a.jsx)(B, { frame: C, className: s()(H.Gz, H.Lu, { [H.SP]: d }, e) }),
                                          ],
                                      }),
                                  }),
                              ],
                          }),
                      ],
                  }),
          });
}
function Z(e) {
    let { frameId: n } = e;
    return (0, a.jsx)("div", {
        className: H.tF,
        "aria-hidden": !0,
        children: (0, a.jsx)(b.A, { frameId: n, level: x.A.Backstage, allowBackgroundAudio: !0, className: H.Z7 }),
    });
}
function Q(e) {
    let n,
        t,
        { maxX: r, maxY: o, appContext: u, floatingPictureInPicture: c } = e,
        d = (0, O.DU)();
    (0, O.W4)(d);
    let { shown: m, hidden: f } =
            ((n = (0, y.sI)()),
            (t = (0, i.yK)(
                [v.A],
                () =>
                    d.filter((e) => {
                        let t = v.A.getFrame(e)?.applicationId;
                        return null != t && n.has(t);
                    }),
                [d, n],
            )),
            l.useMemo(() => ({ shown: d.filter((e) => !t.includes(e)), hidden: t }), [d, t])),
        g = (0, i.bG)([E.A], () => E.A.hasLayers()),
        [h, p] = l.useState(() => new Map()),
        [x, A] = l.useState(() => new Map()),
        [b, j] = l.useState(!1),
        C = l.useRef(!1),
        I = l.useCallback((e, n) => {
            p((t) => new Map(t).set(e, n));
        }, []),
        N = l.useCallback((e, n) => {
            A((t) => (t.get(e) === n ? t : new Map(t).set(e, n)));
        }, []),
        k = (0, w.A)(40),
        { handleDragStart: M } = k,
        F = l.useCallback(() => {
            ((C.current = !0), j(!0), M());
        }, [M]),
        D = l.useCallback(() => {
            (j(!1),
                setTimeout(() => {
                    C.current = !1;
                }, 0));
        }, []),
        G = l.useCallback(() => C.current, []);
    if (0 === m.length && 0 === f.length) return null;
    let L = new Map();
    return (
        null != c && c.height > 0 && L.set(c.position, c.height + 8),
        (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(T.Ay, {
                    children: (0, a.jsx)("div", {
                        className: s()(_._I, { [_.cB]: b }),
                        children: m.map((e) => {
                            let n = h.get(e) ?? U.CUs.BOTTOM_RIGHT,
                                t = L.get(n) ?? 0,
                                l = x.get(e) ?? 0;
                            l > 0 && L.set(n, t + l + 8);
                            let i = n === U.CUs.TOP_LEFT || n === U.CUs.TOP_RIGHT;
                            return (0, a.jsx)(
                                S.S8,
                                {
                                    id: e,
                                    className: s()(H.x, { [H.yo]: k.isToolbarShown(e) }),
                                    position: n,
                                    hidden: g,
                                    appContext: u,
                                    maxX: r,
                                    maxY: o,
                                    edgeOffsetTop: S.X8.top + (i ? t : 0),
                                    edgeOffsetBottom: S.X8.bottom + (i ? 0 : t),
                                    edgeOffsetLeft: S.X8.left,
                                    edgeOffsetRight: S.X8.right,
                                    onMove: I,
                                    onHeightChange: N,
                                    onDragStart: F,
                                    onDragEnd: D,
                                    onDragRelease: k.handleDragRelease,
                                    onDragSettle: k.handleDragSettle,
                                    dragInsetTop: 40,
                                    children: (0, a.jsx)(J, {
                                        frameId: e,
                                        toolbarShown: k.isToolbarShown(e),
                                        snapping: k.isSnapping(e),
                                        onHoverChange: k.handleHoverChange,
                                        onPress: k.handlePress,
                                        onUnmount: k.releaseFrame,
                                        shouldIgnoreClick: G,
                                    }),
                                },
                                e,
                            );
                        }),
                    }),
                }),
                f.map((e) => (0, a.jsx)(Z, { frameId: e }, e)),
            ],
        })
    );
}
