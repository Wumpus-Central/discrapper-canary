n.d(t, { D: () => eo, A: () => eu });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(855986),
    o = n(43990),
    u = n(866665),
    c = n(408278),
    d = n(622631),
    m = n(367513),
    p = n(401843),
    g = n(964486),
    f = n(684339),
    h = n(164617),
    A = n(402216),
    x = n(626584),
    v = n(525505),
    E = n(753727),
    C = n(652896),
    j = n(638480),
    b = n(59127),
    I = n(872363),
    S = n(174100),
    y = n(310685),
    N = n(964404),
    _ = n(919706),
    w = n(616356),
    k = n(46653),
    R = n(734057),
    D = n(24898),
    T = n(531685),
    L = n(200749),
    M = n(566331),
    P = n(768088),
    O = n(256195),
    G = n(834730),
    V = n(1215),
    F = n(146587),
    H = n(584841);
function U(e) {
    let { stream: t, isSmall: n, selected: i, isSelfStream: r } = e;
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)(b.A, { variant: "cover", className: H.HL, imageClassName: H.gH, stream: t }),
            !i &&
                (0, l.jsxs)("div", {
                    className: a()(H.Qs, H.JK, { [H.EX]: n }),
                    children: [
                        (0, l.jsx)(G.E, {
                            className: H.gS,
                            color: "text-overlay-light",
                            variant: n ? "body-sm/semibold" : "body-md/semibold",
                            children: r ? F.intl.string(F.t.UeEwjy) : F.intl.string(F.t["1i3tSY"]),
                        }),
                        (0, l.jsx)(u.m, {
                            asContainer: !0,
                            text: r ? F.intl.string(F.t["ro/HN8"]) : F.intl.string(F.t.UPf6ZM),
                            children: (0, l.jsx)("div", {
                                children: (0, l.jsx)(V.ScreenSlashIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: H.uI,
                                    colorClass: H.g$,
                                }),
                            }),
                        }),
                    ],
                }),
        ],
    });
}
var W = n(259264),
    z = n(40056),
    $ = n(435558),
    B = n(451988),
    K = n(765671),
    Y = n(461782),
    Z = n(426179),
    X = n(109294);
function Q(e) {
    return (1 & e.buttons) == 1;
}
let q = i.memo(function (e) {
    let { ...t } = e,
        { streamId: n, onResize: r, wrapperClassName: s } = t,
        { onActive: o } = i.useContext(Y.k3),
        {
            enabled: u,
            minZoom: c,
            isDragging: d,
            setIsDragging: m,
            panOffset: p,
            setPanOffset: f,
            zoomLevel: h,
            isWheeling: A,
            setIsWheeling: x,
            isSlidering: v,
            setVideoAspectRatio: E,
            wrapperRef: C,
            doZoom: j,
            clampPanOffset: b,
        } = i.useContext(z.e9),
        [I, S] = i.useState(null),
        [y, N] = i.useState(null),
        [_, w] = i.useState(0),
        [k, R] = i.useState(null),
        [D, T] = i.useState(null),
        [L, M] = i.useState(!1),
        P = i.useRef(new B.Ep()),
        O = i.useRef(new B.Ep()),
        G = i.useRef(0),
        V = i.useRef(new B.Ep()),
        F = i.useRef(null),
        H = h > c,
        U = i.useCallback(
            (e) => {
                (e.width > 0 && e.height > 0 && E(e.width / e.height), r?.(e));
            },
            [r, E],
        ),
        q = i.useCallback(
            (e) => {
                if (null == C.current) return z.qd;
                let t = C.current.getBoundingClientRect();
                return { x: e.clientX - t.left - t.width / 2, y: e.clientY - t.top - t.height / 2 };
            },
            [C],
        ),
        J = i.useCallback(
            (e) => {
                if (!H || !Q(e)) return;
                (e.preventDefault(), e.stopPropagation());
                let t = q(e);
                (m(!0), N(t), S(t), w(Date.now()), T(t), R(p));
            },
            [q, H, p, m],
        ),
        ee = i.useCallback(
            (e) => {
                if (((u || H) && o(), !d || !H || null == D || null == k)) return;
                (e.preventDefault(), e.stopPropagation());
                let t = q(e),
                    n = t.x - D.x,
                    l = t.y - D.y;
                (f(b({ x: k.x + n, y: k.y + l })), S(t));
            },
            [b, D, k, u, q, d, H, o, f],
        ),
        et = i.useCallback(
            (e) => {
                !d || Q(e) || (e.preventDefault(), e.stopPropagation(), m(!1), T(null), R(null));
            },
            [d, m],
        ),
        en = i.useCallback(
            (e) => {
                if (H && null != y && null != I) {
                    let { x: t, y: n } = y,
                        { x: l, y: i } = I;
                    (Math.sqrt((l - t) ** 2 + (i - n) ** 2) > 0.01 || Date.now() - _ >= 500) &&
                        (e.preventDefault(), e.stopPropagation());
                }
            },
            [H, y, _, I],
        ),
        el = i.useCallback(() => {
            (m(!1), T(null), R(null));
        }, [m]),
        ei = i.useCallback(
            (e) => {
                u &&
                    (x(!0),
                    (G.current -= e.deltaY * (e.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 1 : 100)),
                    O.current.start(
                        40,
                        () => {
                            (j(h * 1.1 ** (0, $.clamp)(G.current / 100, -1, 1), q(e), "wheel"), (G.current = 0));
                        },
                        !1,
                    ),
                    o(),
                    P.current.start(100, () => {
                        x(!1);
                    }));
            },
            [u, j, h, q, o, x],
        );
    ((0, K.i4)(
        C,
        i.useCallback(
            (e) => {
                let { width: t, height: n } = e;
                if (!H || null == t || null == n) return;
                let l = F.current;
                if (null == l) {
                    F.current = { width: t, height: n };
                    return;
                }
                let { width: i, height: r } = l;
                (1 > Math.abs(t - i) && 1 > Math.abs(n - r)) ||
                    (M(!0),
                    f((e) => {
                        let l = (i * (h - 1)) / 2,
                            a = (r * (h - 1)) / 2,
                            s = (t * (h - 1)) / 2,
                            o = (n * (h - 1)) / 2;
                        return b({ x: (0 !== l ? e.x / l : 0) * s, y: (0 !== a ? e.y / a : 0) * o });
                    }),
                    (F.current = { width: t, height: n }),
                    V.current.start(100, () => {
                        M(!1);
                    }));
            },
            [b, H, h, f],
        ),
        [H, h],
    ),
        (0, g.l0)(() => {
            (P.current.stop(), O.current.stop(), V.current.stop());
        }),
        i.useEffect(() => {
            null != n && (0, Z.c)(n, void 0, u && H ? h : 1);
        }, [u, H, n, h]));
    let er = i.useMemo(() => {
        let e = b(p);
        return {
            "--custom-zoom-scale": h,
            "--custom-pan-x": `${e.x}px`,
            "--custom-pan-y": `${e.y}px`,
            "--custom-zoom-transition": d || L || A || v ? "none" : "transform 0.15s ease-out",
        };
    }, [b, d, L, A, v, p, h]);
    return (0, l.jsx)("div", {
        ref: C,
        className: a()(X.iE, s, { [X.rc]: u && H, [X.d$]: d }),
        onMouseDown: J,
        onMouseMove: ee,
        onMouseUp: et,
        onMouseLeave: el,
        onWheel: ei,
        onClick: en,
        children:
            null != n &&
            (0, l.jsx)("div", {
                className: a()(X.j, X.L2),
                style: er,
                children: (0, l.jsx)(W.A, { ...t, onResize: U, wrapperClassName: void 0 }),
            }),
    });
});
var J = n(774136),
    ee = n(466754);
function et(e) {
    let { streamDrawingStreamKey: t, onResize: n, fit: r, ...a } = e,
        o = (0, s.bG)([ee.A], () => null != t && ee.A.isStreamDrawingAllowed(t), [t]),
        { zoomLevel: u, minZoom: c } = i.useContext(z.e9),
        [d, m] = i.useState(null),
        p = i.useRef(null),
        g = i.useCallback((e) => {
            p.current = e;
        }, []),
        h = i.useCallback(
            (e) => {
                (m((t) => (t?.width === e.width && t?.height === e.height ? t : e)), n?.(e));
            },
            [n],
        ),
        A = r;
    return (
        r === W.$.COVER_LANDSCAPE && ((A = W.$.COVER), null != d && d.width < d.height && (A = W.$.CONTAIN)),
        (0, l.jsx)(q, {
            ...a,
            fit: A,
            onResize: h,
            onVideoElement: g,
            children:
                o && null != t && u <= c
                    ? (0, l.jsx)(
                          J.A,
                          {
                              streamKey: t,
                              dimensions: d,
                              visible: !(a.videoSpinnerContext === f.u.SELF_STREAM && a.paused),
                              fit: A,
                              videoRef: p,
                          },
                          t,
                      )
                    : null,
        })
    );
}
var en = n(275731),
    el = n(345812),
    ei = n(652215),
    er = n(806931),
    ea = n(731854);
let es = new x.A("StreamTile");
function eo(e) {
    let { participant: t, selected: n, focused: i, idle: r, width: a, premiumIndicator: o } = e,
        u = (0, s.bG)([w.A], () => w.A.getActiveStreamForUser(t.user.id, t.stream.guildId)),
        c = (0, el.VE)(a);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            n || i ? null : (0, l.jsx)(en.A, { participant: t }),
            i || null == u || u.state === ei.XYD.ENDED || u.state === ei.XYD.FAILED
                ? null
                : (0, l.jsx)(I.A, {
                      size: A.Ay.Sizes.SMALL,
                      className: H.Ok,
                      participant: t,
                      showQuality: !c && !r,
                      isUpsellEnabled: !1,
                      premiumIndicator: o,
                  }),
        ],
    });
}
function eu(e) {
    let {
            participant: t,
            selected: n,
            onVideoResize: r,
            fit: A,
            popoutType: x,
            width: I,
            wrapperClassName: G,
            paused: V = !1,
        } = e,
        W = (0, y.TC)(t.stream.channelId, "StreamTile"),
        z = (0, S.BC)(t.id),
        $ = D.Ay.getVideoComponent(),
        B = (0, s.bG)([k.default], () => k.default.getId()),
        K = (0, E.A)(),
        { stream: Y, user: Z, streamId: X } = t,
        Q = (0, s.bG)([R.A], () => R.A.getChannel(Y.channelId)),
        q = (0, s.bG)([w.A], () => w.A.getActiveStreamForUser(Z.id, Y.guildId), [Z.id, Y.guildId]),
        J = (0, s.bG)([w.A], () => w.A.getAllActiveStreams().length > 0),
        ee = (0, s.bG)([T.A], () => T.A.isFocused()),
        en = (0, s.bG)([N.Ay], () => N.Ay.pauseSelfStreamPreviewWhenUnfocused),
        el = q?.ownerId === B,
        eo = el && en && !ee && x === h.N.NO_POPOUT,
        eu = null != q ? (0, j.A)(q, Z, Z.id === B, eo) : null,
        ec = I < 195;
    (0, g.Ay)(() => {
        !J &&
            Q?.isGuildStageVoice() &&
            !el &&
            !w.A.isStreamMarkedFull((0, C._z)(Y)) &&
            ((0, p.A9)(Y), m.A.updateStageStreamSize(Y.channelId, !1));
    });
    let ed = (0, v.u)(ea.x.STREAM, t.user.id);
    if (
        (i.useEffect(() => {
            es.info(
                `Stream Tile State - activeStream: ${null != q} | selected: ${n} | Video: ${null != $} | MediaEngine: ${D.Ay.supports(ea.O5.VIDEO)}`,
            );
        }, [$, q, n]),
        K)
    )
        return (0, l.jsx)(U, { stream: t.stream, isSmall: ec, selected: n, isSelfStream: Z.id === B });
    if (q?.state === ei.XYD.ENDED) return (0, l.jsx)(M.A, { selected: n, stream: q, width: I });
    if (null != ed || q?.state === ei.XYD.FAILED)
        return (0, l.jsx)(P.A, { avError: ed?.type, avErrorContext: ed, selected: n, stream: t.stream, width: I });
    if (t.type === er.lp.HIDDEN_STREAM) return (0, l.jsx)(O.A, { selected: n, participant: t, width: I });
    if (null != q && !n && null != $ && D.Ay.supports(ea.O5.VIDEO))
        return (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(
                    et,
                    {
                        onResize: r,
                        wrapperClassName: a()(x !== h.N.CALL_TILE ? H.tN : void 0, G),
                        className: H.Qs,
                        streamId: X,
                        videoComponent: $,
                        fit: A,
                        paused: V || q?.state === ei.XYD.PAUSED || eo,
                        videoSpinnerContext: el ? f.u.SELF_STREAM : f.u.REMOTE_STREAM,
                        userId: Z.id,
                        streamKey: t.id,
                        streamDrawingStreamKey: W && z && !Q?.isGuildStageVoice() ? (0, C._z)(Y) : void 0,
                    },
                    X,
                ),
                null != eu ? (0, l.jsx)(_.A, { size: (0, L.J)(I), ...eu }) : null,
            ],
        });
    else
        return (0, l.jsxs)("div", {
            className: a()(H.Qs, H.Rh, { [H.EX]: ec }),
            children: [
                (0, l.jsx)(b.A, {
                    variant: "cover",
                    noImage: I < 340,
                    className: H.HL,
                    imageClassName: null == q ? H.gH : void 0,
                    stream: t.stream,
                }),
                n
                    ? null
                    : (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)("div", {
                                  className: H.lO,
                                  children: (0, l.jsx)(o.$, {
                                      variant: "overlay-secondary",
                                      size: ec ? "sm" : "md",
                                      text: I < 175 ? F.intl.string(F.t.I6JG46) : F.intl.string(F.t["7Xq/nV"]),
                                  }),
                              }),
                              J
                                  ? (0, l.jsx)("div", {
                                        className: a()(H.lO, H.EU),
                                        children: (0, l.jsx)(u.m, {
                                            text: F.intl.string(F.t.wCrzut),
                                            children: (0, l.jsx)(c.K, {
                                                variant: "overlay-secondary",
                                                size: ec ? "sm" : "md",
                                                icon: d.EyePlusIcon,
                                                "aria-label": F.intl.string(F.t.wCrzut),
                                                onClick: (e) => {
                                                    (e.stopPropagation(), (0, p.A9)(t.stream, { forceMultiple: !0 }));
                                                },
                                            }),
                                        }),
                                    })
                                  : null,
                          ],
                      }),
            ],
        });
}
