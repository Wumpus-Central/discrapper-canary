n.d(t, { A: () => r_ });
var i,
    r,
    l = n(477900),
    s = n(428689),
    a = n(983851),
    o = n(31300),
    d = n(831544),
    u = n(782603),
    c = n(687966),
    h = n(214947),
    m = n(534890),
    g = n(442433),
    p = n(934058),
    f = n(143133),
    x = n(945810),
    A = n(71393),
    E = n(495867),
    S = n(373954),
    I = n(288641),
    v = n(589051),
    j = n(907357),
    y = n(582128),
    C = n(503698),
    b = n.n(C),
    T = n(812729),
    _ = n.n(T),
    w = n(575675),
    N = n(866323),
    R = n(939249),
    O = n(834730),
    M = n(259788),
    D = n(302614),
    z = n(981033);
let k = { mass: 1, tension: 600, friction: 60, clamp: !0 };
function P(e) {
    let { locked: t, pinned: n } = e,
        [i, r] = y.useState(0),
        [s, a] = y.useState(0),
        [o, d] = y.useState(0),
        u = y.useRef(0),
        [c, h] = y.useState(0),
        { timeToLiveMs: m, reappearTimeMs: g } = M.Ay.useState(
            (e) => ({ timeToLiveMs: e.timeToLiveMs, reappearTimeMs: e.reappearTimeMs }),
            _(),
        ),
        p = { timeToLiveMs: m, reappearTimeMs: g },
        f = y.useRef(p);
    function x() {
        (r(Date.now()), h((e) => e + 1));
    }
    (y.useEffect(() => {
        f.current = p;
    }),
        y.useEffect(
            () => (
                (u.current = setInterval(() => {
                    let e = Date.now();
                    (a(e),
                        d((t) => {
                            if (0 === t) return e;
                            let n = e - t,
                                i = f.current.timeToLiveMs,
                                r = i + f.current.reappearTimeMs;
                            return n > i ? t + r : t;
                        }));
                }, 100)),
                () => {
                    clearInterval(u.current);
                }
            ),
            [],
        ));
    let A = i > 0 && s - i < 1e3,
        E = (0, N.p)(o > 0 && o < s && s - o < m, {
            from: { opacity: 0 },
            enter: { opacity: 1 },
            leave: { opacity: 0 },
            config: k,
        }),
        [S, I] = y.useState(!1);
    if (
        (y.useEffect(() => {
            c > 10 && I(!0);
        }, [c]),
        S)
    )
        throw Error("ClickZoneDebugWidget crashed, too many clicks");
    return t && !n
        ? null
        : (0, l.jsx)(l.Fragment, {
              children: E(
                  (e, t) =>
                      t &&
                      (0, l.jsx)(w.animated.div, {
                          style: e,
                          className: z.r2,
                          children: (0, l.jsx)(D.A, {
                              className: b()(z.VC, A && z.Nd),
                              children: (0, l.jsx)(R.D, {
                                  onClick: x,
                                  className: z.vk,
                                  children: (0, l.jsxs)(O.E, {
                                      variant: "body-md/semibold",
                                      color: "text-overlay-light",
                                      children: ["Click Me (", c, ")"],
                                  }),
                              }),
                          }),
                      }),
              ),
          });
}
var V = n(119173),
    L = n(855986),
    G = n(183623),
    U = n(684013),
    F = n(964486),
    Y = n(628983),
    H = n(652896),
    W = n(293432),
    Z = n(616356),
    X = n(46653),
    B = n(734057),
    q = n(83880),
    K = n(309010),
    J = n(41984),
    Q = n(412477),
    $ = n(475743),
    ee = n(810412),
    et = n(164636),
    en = n(205693),
    ei = n(866665),
    er = n(358618),
    el = n(43990),
    es = n(622631),
    ea = n(365199),
    eo = n(890856),
    ed = n(827343),
    eu = n(391973),
    ec = n(401843),
    eh = n(520698),
    em = n(164617),
    eg = n(402216),
    ep = n(59127),
    ef = n(534400),
    ex = n(267102),
    eA = n(259264),
    eE = n(440545),
    eS = n(110234),
    eI = n(24898),
    ev = n(287809),
    ej = n(562153),
    ey = n(761661),
    eC = n(652215),
    eb = n(146587),
    eT = n(911312);
function e_(e) {
    let { participant: t } = e,
        n = t.user.id,
        i = (0, et.bG)(
            [eI.Ay],
            () => {
                let e = (0, eh.A)(t.type);
                return eI.Ay.isLocalMute(t.user.id, e);
            },
            [t],
        ),
        r = (0, et.bG)([X.default], () => X.default.getId()),
        { hasVideo: s } = (0, eS.A)(t, r),
        o = i && s,
        d = y.useCallback(() => {
            ed.default.toggleLocalMute(n, en.x.STREAM);
        }, [n]);
    return (0, l.jsx)(ei.m, {
        text: o ? eb.intl.string(eb.t.YqAjXy) : eb.intl.string(eb.t.w4m945),
        children: (0, l.jsx)(R.D, {
            className: eT.IF,
            onClick: (e) => {
                (e.stopPropagation(),
                    (0, ee.YX)(eC.uss.GO_LIVE, {
                        type: ee.Z5.AUDIO,
                        value: o ? ee.IP.ENABLED : ee.IP.DISABLED,
                        userId: t.user.id,
                    }),
                    d());
            },
            children: o
                ? (0, l.jsx)(er.VoiceXIcon, { size: "sm", color: "currentColor" })
                : (0, l.jsx)(a.VoiceNormalIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function ew(e, t) {
    return (i) => {
        ((0, ee.YX)(eC.uss.GO_LIVE, { type: ee.Z5.GO_LIVE, value: ee.IP.SETTINGS_OPENED, userId: e.user.id }),
            i.stopPropagation(),
            (0, g.L3)(i, async () => {
                let { default: i } = await Promise.all([n.e(189673), n.e(245996), n.e(58315), n.e(761361)]).then(
                    n.bind(n, 663912),
                );
                return (n) => (0, l.jsx)(i, { ...n, stream: e.stream, exitFullscreen: () => {}, appContext: t });
            }));
    };
}
function eN(e) {
    let { hasActiveStream: t, participant: n, onEnablePin: i } = e,
        r = (0, ex.Us)(),
        s = n.user,
        a = (0, et.bG)([ev.default], () => ev.default.getUser(s.id) ?? s, [s]),
        o = t ? eb.intl.string(eb.t.tLxK4l) : eb.intl.string(eb.t.E5RDnK);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("div", { className: b()(eT.MI, { [eT.te]: t }) }),
            !t &&
                (0, l.jsx)("div", {
                    className: eT.TP,
                    children: (0, l.jsx)(ei.m, {
                        text: o,
                        children: (0, l.jsx)(el.$, {
                            variant: "overlay-secondary",
                            size: "sm",
                            text: eb.intl.string(eb.t.I6JG46),
                            icon: es.EyePlusIcon,
                            onClick: () => {
                                ((0, ec.A9)(n.stream, { forceMultiple: !0, noFocus: !0 }),
                                    i(),
                                    (0, ee.YX)(eC.uss.GO_LIVE, {
                                        type: ee.Z5.GO_LIVE,
                                        value: ee.IP.ENABLED,
                                        userId: n.user.id,
                                    }));
                            },
                        }),
                    }),
                }),
            (0, l.jsxs)("div", {
                className: eT.ne,
                children: [
                    (0, l.jsx)("div", {
                        className: eT.fL,
                        children: (0, l.jsxs)("div", {
                            className: eT.K8,
                            children: [
                                (0, l.jsx)(O.E, {
                                    variant: "body-md/medium",
                                    color: "text-overlay-light",
                                    className: eT.yb,
                                    children: ej.Ay.getName(n.stream.guildId, n.stream.channelId, s),
                                }),
                                (0, l.jsx)(ef.Ay, {
                                    primaryGuild: a.primaryGuild,
                                    userId: a.id,
                                    containerClassName: eT.Mp,
                                    inline: !1,
                                    onShowProfile: () => {
                                        (0, ee.YX)(eC.uss.GO_LIVE, {
                                            type: ee.Z5.GO_LIVE,
                                            value: ee.IP.GUILD_PROFILE_OPENED,
                                            userId: n.user.id,
                                        });
                                    },
                                }),
                            ],
                        }),
                    }),
                    (0, l.jsx)("div", {
                        className: eT.FO,
                        children:
                            t &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(e_, { participant: n }),
                                    (0, l.jsx)(ei.m, {
                                        text: eb.intl.string(eb.t["3D5yo/"]),
                                        children: (0, l.jsx)(R.D, {
                                            className: eT.IF,
                                            onClick: ew(n, r),
                                            children: (0, l.jsx)(ea.MoreHorizontalIcon, {
                                                size: "sm",
                                                color: "currentColor",
                                            }),
                                        }),
                                    }),
                                ],
                            }),
                    }),
                ],
            }),
        ],
    });
}
let eR = new Set([eC.XYD.ENDED, eC.XYD.FAILED, eC.XYD.PAUSED]),
    eO = y.memo(function (e) {
        let { participant: t, width: n, locked: i, widgetId: r, pinned: s } = e,
            a = (0, et.bG)([Z.A], () => Z.A.getActiveStreamForUser(t.user.id, t.stream.guildId), [
                t.user.id,
                t.stream.guildId,
            ]),
            o = (0, ex.Us)(),
            d = null != a && eR.has(a.state),
            u = null != a,
            c = (0, ey.dh)(t.stream),
            h = (0, ey.XG)(t.stream);
        return (!u && i) || d
            ? null
            : (0, l.jsxs)("div", {
                  className: eT.Vs,
                  children: [
                      u && !i && (0, l.jsx)(eg.Ay, { size: eg.Ay.Sizes.SMALL, className: eT.Ok }),
                      u
                          ? (0, l.jsx)("div", {
                                className: eT.X$,
                                children: (0, l.jsx)(eo.s, {
                                    "aria-label": eb.intl.formatToPlainString(eb.t.gHPz3Q, {
                                        streamerName: t.user.username,
                                    }),
                                    onClick: () => {},
                                    onContextMenu: ew(t, o),
                                    className: eT.X$,
                                    style: { transform: `scale(${c})` },
                                    children: (0, l.jsx)(eE.A, {
                                        participant: t,
                                        width: n,
                                        fit: h ?? eA.$.CONTAIN,
                                        popoutType: em.N.OVERLAY,
                                        selected: !1,
                                        wrapperClassName: i ? eT.Gq : void 0,
                                    }),
                                }),
                            })
                          : (0, l.jsx)("div", {
                                className: eT.Rh,
                                children: (0, l.jsx)(ep.A, { variant: "cover", className: eT.HL, stream: t.stream }),
                            }),
                      i
                          ? null
                          : (0, l.jsx)(eN, {
                                participant: t,
                                hasActiveStream: u,
                                onEnablePin: function () {
                                    s || (0, eu.v0)(r);
                                },
                            }),
                  ],
              });
    });
var eM = n(765671),
    eD = n(531685),
    ez = n(365971),
    ek = n(129537);
let eP = 9 / 16,
    eV = 16 / 9;
function eL(e, t) {
    return t * (Math.max(1, e) - 1);
}
function eG(e) {
    let { width: t, height: n, containerOffset: i, gapSize: r, tileCount: l, isVertical: s } = e,
        a = s ? t : t - eL(l, r),
        o = s ? n - eL(l, r) : n;
    return { verticalRatio: (o - i) / (a - i), horizontalRatio: (a - i) / (o - i) };
}
function eU(e, t, n) {
    let { containerOffset: i, gapSize: r, tileCount: l, isVertical: s } = t,
        { maxWidth: a, maxHeight: o } = n,
        d = Math.max(1, l),
        u = e.width > a,
        c = e.height > o;
    if (!u && !c) return e;
    let h = eL(l, r),
        { verticalRatio: m, horizontalRatio: g } = eG({
            width: e.width,
            height: e.height,
            containerOffset: i,
            gapSize: r,
            tileCount: d,
            isVertical: s,
        }),
        p = e.width - i,
        f = e.height - i,
        x = a - i,
        A = o - i;
    return (
        s ? ((A -= h), (f -= h)) : ((x -= h), (p -= h)),
        u && c && (e.width > e.height ? (f = (p = x) * m) : (p = (f = A) * g), (u = p > x), (c = f > A)),
        u && (f = (p = x) * m),
        c && (p = (f = A) * g),
        s ? (f += eL(l, r)) : (p += eL(l, r)),
        { width: p + i, height: f + i }
    );
}
var eF = n(897720),
    eY = n(545807);
function eH(e, t) {
    return 2 * e + 2 * t;
}
function eW(e) {
    let { width: t, height: n } = e;
    return { fixed: !0, width: t, height: n };
}
function eZ(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 256,
        l = { width: r, height: r * eP },
        s = Math.max(1, e),
        a = eL(e, t),
        o = eH(n, t);
    return i
        ? { width: l.width + o, height: l.height * s + a + o }
        : { width: l.width * s + a + o, height: l.height + o };
}
function eX(e, t, n, i) {
    let r = eH(e, t);
    return i ? n.width - r : (n.height - r) * eV;
}
function eB(e) {
    return e.height > e.width;
}
let eq = 180 / 1080;
function eK(e) {
    let { layout: t, tileCount: n, borderWidth: i, padding: r, previousContainerSize: l, widgetMinMaxSizes: s } = e,
        a = t === eF.IV.VERTICAL,
        o = eX(i, r, l, a);
    return eU(
        eZ(n, r, i, a, o),
        { containerOffset: eH(i, r), gapSize: r, tileCount: n, isVertical: a },
        { maxWidth: s.maxSize.width, maxHeight: s.maxSize.height },
    );
}
function eJ(e) {
    let { widgetId: t, size: n, borderWidth: i, padding: r, minSize: l, containerSpecs: s, defaultSize: a, ...o } = e;
    function d(e) {
        return eQ({
            operation: ek.P.RESIZE_NORTH,
            computedSize: e,
            originSize: e,
            borderWidth: i,
            padding: r,
            containerSpecs: s,
            ...o,
        });
    }
    let u = { widgetId: t, size: { fixed: n.fixed, ...d(n) }, minSize: { ...d(l) } };
    (null != a && (u.defaultSize = { ...d(a) }), (0, eu.Ju)({ ...u }));
}
let eQ = (e) => {
    let t,
        n,
        i,
        { operation: r, computedSize: l, originSize: s, borderWidth: a, padding: o, containerSpecs: d } = e,
        u = eH(a, o),
        c = Math.max(1, s.width),
        h = Math.max(1, s.height),
        m = { width: c, height: h },
        g = eB(m),
        p = ((t = eB(m)), (i = (n = eX(a, o, m, t)) * eP), t ? Math.floor(m.height / i) : Math.floor(m.width / n)),
        f = eG({ width: c, height: h, containerOffset: u, gapSize: o, tileCount: p, isVertical: g }),
        x = eL(p, o);
    return eU(
        (() => {
            var e, t;
            switch (r) {
                case ek.P.RESIZE_NORTH:
                case ek.P.RESIZE_SOUTH:
                    let n;
                    return {
                        height: l.height,
                        width: ((e = l.height), (n = ((g ? e - x : e) - u) * f.horizontalRatio), g || (n += x), n + u),
                    };
                default:
                    let i;
                    return {
                        width: l.width,
                        height: ((t = l.width), (i = ((g ? t : t - x) - u) * f.verticalRatio), g && (i += x), i + u),
                    };
            }
        })(),
        { containerOffset: u, gapSize: o, tileCount: p, isVertical: g },
        { maxWidth: 0.75 * d.maxX, maxHeight: 0.75 * d.maxY },
    );
};
var e$ = n(111568);
let e0 = { mass: 1, tension: 250, friction: 18, clamp: !0 },
    e1 = y.memo(function (e) {
        let {
                widgetId: t,
                tileWidth: n,
                tileHeight: i,
                layout: r,
                locked: s,
                activeStreams: a,
                streamParticipants: o,
                participantsVersion: d,
                pinned: u,
                padding: c,
            } = e,
            h = o.map((e) => ({
                participant: e,
                key: e.user.id,
                width: n,
                height: i,
                locked: s,
                widgetId: t,
                pinned: u,
            })),
            m = (0, $.Ay)(n),
            g = (0, $.Ay)(s),
            p = r === eF.IV.VERTICAL,
            f = s || g !== s || m !== n,
            x = y.useMemo(() => {
                let e = 0,
                    t = 0;
                return p
                    ? h.map((t, n) => ({ ...t, y: (e += t.height + (n > 0 ? c : 0)) - t.height, x: 0 }))
                    : h.map((e, n) => ({ ...e, x: (t += e.width + (n > 0 ? c : 0)) - e.width, y: 0 }));
            }, [h, c, p]),
            A = y.useMemo(
                () => (0 === x.length ? 256 * eP : x.reduce((e, t) => e + t.height, 0) + (p ? c * (x.length - 1) : 0)),
                [x, p, c],
            ),
            E = y.useMemo(
                () => (0 === x.length ? 256 : x.reduce((e, t) => e + t.width, 0) + (p ? 0 : c * (x.length - 1))),
                [x, p, c],
            ),
            I = (0, N.p)(
                x,
                {
                    key: (e) => e.key,
                    from: { height: 0, opacity: 0 },
                    leave: { height: 0, opacity: 0 },
                    enter: (e) => {
                        let { x: t, y: n, width: i, height: r } = e;
                        return { x: t, y: n, width: i, height: r, opacity: 1 };
                    },
                    update: (e) => {
                        let { x: t, y: n, width: i, height: r } = e;
                        return { x: t, y: n, width: i, height: r };
                    },
                    config: e0,
                    trail: 100 * !f,
                },
                f ? "animate-never" : "respect-motion-settings",
            ),
            v = (0, ee.Dk)(() => new Set(o.map((e) => e.user.id)), [o, d]),
            j = (0, ee.Dk)(() => new Set(o.filter((e) => a.has((0, H._z)(e.stream))).map((e) => e.user.id)), [o, a, d]);
        return (
            y.useEffect(() => {
                0 !== v.size &&
                    (0, ee.Y)(eC.uss.GO_LIVE, {
                        locked: S.default.isInstanceLocked(),
                        shownUserIds: Array.from(v),
                        liveUserIds: Array.from(j),
                        contentInventoryIds: [],
                    });
            }, [v, j]),
            (0, l.jsx)("div", {
                className: b()({ [e$.UT]: !0, [e$.Vd]: p, [e$.xM]: !p }),
                style: p ? { height: A } : { width: E },
                children: I((e, t, r, s) =>
                    (0, l.jsx)(w.animated.div, {
                        className: e$.ux,
                        style: Object.assign({}, e, { width: n, height: i, zIndex: h.length - s }),
                        children: (function (e) {
                            let { participant: t, width: n, locked: i, widgetId: r, pinned: s } = e;
                            return (0, l.jsx)("div", {
                                className: e$.iA,
                                children: (0, l.jsx)(
                                    eO,
                                    { participant: t, width: n, locked: i, widgetId: r, pinned: s },
                                    t.user.id,
                                ),
                            });
                        })(t),
                    }),
                ),
            })
        );
    });
var e3 = n(392164),
    e2 = n(391436);
function e5(e) {
    var t, n;
    let i,
        r,
        s,
        {
            id: a,
            widget: o,
            size: d,
            locked: u,
            padding: c,
            borderWidth: h,
            opacity: m,
            horizontal: g,
            pinned: p,
            anchorTop: f,
            anchorLeft: x,
            showEmpty: A = !0,
        } = e,
        E = g ? eF.IV.HORIZONTAL : eF.IV.VERTICAL,
        S = E === eF.IV.VERTICAL,
        I = (0, L.bG)(
            [q.A],
            () => {
                let e = q.A.getWidget(a);
                return !!(0, eF.dO)(e) && !u && (e.meta.showAllStreams ?? !0);
            },
            [a, u],
        ),
        v = (0, L.bG)([K.Ay], () => K.Ay.getVoiceChannelId()),
        j = (0, L.bG)([B.A], () => B.A.getChannel(v)),
        C = (0, L.bG)([X.default], () => X.default.getId()),
        {
            streamParticipants: b,
            activeStreams: T,
            participantsVersion: _,
        } = ((t = (f && S) || (x && g)),
        (n = (!f && S) || (!x && g)),
        (i = (0, L.yK)([Z.A], () => (null == v ? [] : Z.A.getAllActiveStreamsForChannel(v)))),
        (r = y.useMemo(() => new Set(i.map((e) => (0, H._z)(e))), [i])),
        (s = (0, L.bG)([Y.A], () => (null == v ? -1 : Y.A.getParticipantsVersion(v)))),
        {
            streamParticipants: (0, L.yK)(
                [Y.A, Z.A],
                () => {
                    if (null == v) return [];
                    function e(e) {
                        return r.has((0, H._z)(e.stream));
                    }
                    let i = Y.A.getStreamParticipants(v).filter((t) => {
                        if (t.user.id === C) return !1;
                        let n = Z.A.getActiveStreamForUser(t.user.id, t.stream.guildId);
                        return !(null != n && eR.has(n.state)) && (!!I || e(t));
                    });
                    return (
                        i.sort((i, r) => {
                            if (t) {
                                if (e(i) && !e(r)) return -1;
                                if (!e(i) && e(r)) return 1;
                            } else if (n) {
                                if (e(i) && !e(r)) return 1;
                                if (!e(i) && e(r)) return -1;
                            }
                            return i.user.username.localeCompare(r.user.username);
                        }),
                        i
                    );
                },
                [v, r, C, I, t, n],
            ),
            activeStreams: r,
            participantsVersion: s,
        }),
        w = b.length,
        N = (0, L.bG)([W.A], () => W.A.getWindowState(e3.f), []),
        {
            tileWidth: R,
            tileHeight: O,
            widgetWidth: M,
            widgetHeight: D,
            containerRef: z,
            containerMinMaxSizes: k,
        } = (function (e) {
            let { tileCount: t, padding: n, borderWidth: i, isVertical: r, widgetSize: l } = e,
                { width: s, height: a } = {
                    width: "number" == typeof l.width ? l.width : 256,
                    height: "number" == typeof l.height ? l.height : 256 * eP,
                },
                { width: o = s, height: d = a, ref: u } = (0, eM.Ay)(),
                c = (0, eY.A)(),
                h = (0, ez.Q2)(c),
                m = (0, L.bG)([eD.A], () => eD.A.windowSize(h), [h]),
                g = (function (e) {
                    let {
                            tileCount: t,
                            padding: n,
                            borderWidth: i,
                            windowWidth: r,
                            windowHeight: l,
                            isVertical: s,
                        } = e,
                        a = eZ(t, n, i, s),
                        o = { maxX: r ?? (2 * a.width) / 0.75, maxY: l ?? (2 * a.height) / 0.75, minX: 0, minY: 0 },
                        d = { width: 0.75 * o.maxX, height: 0.75 * o.maxY },
                        u = (l ?? 0) * eq;
                    return (
                        (u = Math.max(a.height, u)),
                        {
                            minSize: a,
                            defaultSize: eZ(t, n, i, s, (u = Math.min(d.height, u)) * eV),
                            maxSize: d,
                            containerSpecs: o,
                        }
                    );
                })({
                    tileCount: t,
                    padding: n,
                    borderWidth: i,
                    windowWidth: m.width,
                    windowHeight: m.height,
                    isVertical: r,
                }),
                p = eH(i, n),
                f = eX(i, n, { width: o + p, height: d + p }, r),
                x = f * eP;
            return {
                tileWidth: f,
                tileHeight: x,
                widgetWidth: s,
                widgetHeight: a,
                containerRef: u,
                containerMinMaxSizes: g,
            };
        })({ tileCount: w, padding: c, borderWidth: h, isVertical: S, widgetSize: d }),
        P = {
            id: a,
            widget: o,
            layout: E,
            participants: b.length,
            padding: c,
            borderWidth: h,
            widgetMinMaxSizes: k,
            containerSize: { width: M, height: D },
            orientedPosition: { top: 0, left: 0, bottom: N?.height ?? D, right: N?.width ?? M },
            locked: u,
        };
    !(function (e) {
        let { streamParticipants: t, layout: n, widgetLayoutSpecs: i } = e,
            r = y.useRef(i);
        r.current = i;
        let l = (0, $.Ay)(n),
            s = t.length,
            a = i.widgetMinMaxSizes.maxSize.width * i.widgetMinMaxSizes.maxSize.height;
        ((0, F.u5)(() => {
            let {
                id: e,
                widgetMinMaxSizes: t,
                containerSize: n,
                layout: i,
                padding: l,
                widget: a,
                borderWidth: o,
                locked: d,
                ...u
            } = r.current;
            null == a ||
                eJ({
                    widgetId: e,
                    size: eW(
                        eK({
                            layout: i,
                            tileCount: Math.max(1, s),
                            borderWidth: o,
                            padding: l,
                            previousContainerSize: t.defaultSize,
                            widgetMinMaxSizes: t,
                        }),
                    ),
                    defaultSize: t.defaultSize,
                    minSize: eW(t.minSize),
                    containerSpecs: t.containerSpecs,
                    padding: l,
                    borderWidth: o,
                    widget: a,
                    ...u,
                });
        }),
            y.useLayoutEffect(() => {
                let {
                    id: e,
                    widgetMinMaxSizes: t,
                    containerSize: n,
                    layout: i,
                    padding: l,
                    widget: a,
                    borderWidth: o,
                    locked: d,
                    ...u
                } = r.current;
                if (null != a) {
                    if (0 === s) {
                        if (d) return;
                        eJ({
                            widgetId: e,
                            size: eW(t.defaultSize),
                            defaultSize: t.defaultSize,
                            minSize: eW(t.minSize),
                            padding: l,
                            borderWidth: o,
                            widget: a,
                            containerSpecs: t.containerSpecs,
                            ...u,
                        });
                        return;
                    }
                    eJ({
                        widgetId: e,
                        size: eW(
                            eK({
                                layout: i,
                                tileCount: s,
                                borderWidth: o,
                                padding: l,
                                previousContainerSize: n,
                                widgetMinMaxSizes: t,
                            }),
                        ),
                        minSize: eW(t.minSize),
                        containerSpecs: t.containerSpecs,
                        padding: l,
                        borderWidth: o,
                        widget: a,
                        ...u,
                    });
                }
            }, [s, a]),
            y.useLayoutEffect(() => {
                if (r.current.participants <= 1) return;
                let {
                    id: e,
                    widgetMinMaxSizes: t,
                    containerSize: i,
                    padding: s,
                    borderWidth: a,
                    participants: o,
                    widget: d,
                    ...u
                } = r.current;
                null == d ||
                    l === n ||
                    eJ({
                        widgetId: e,
                        size: eW(
                            (function (e) {
                                let {
                                        oldLayout: t,
                                        newLayout: n,
                                        tileCount: i,
                                        borderWidth: r,
                                        padding: l,
                                        previousContainerSize: s,
                                        widgetMinMaxSizes: a,
                                    } = e,
                                    o = eX(r, l, s, t === eF.IV.VERTICAL);
                                return eU(
                                    eZ(i, l, r, n === eF.IV.VERTICAL, o),
                                    {
                                        containerOffset: eH(r, l),
                                        gapSize: l,
                                        tileCount: i,
                                        isVertical: n === eF.IV.VERTICAL,
                                    },
                                    { maxWidth: a.maxSize.width, maxHeight: a.maxSize.height },
                                );
                            })({
                                oldLayout: l ?? n,
                                newLayout: n,
                                tileCount: o,
                                borderWidth: a,
                                padding: s,
                                previousContainerSize: i,
                                widgetMinMaxSizes: t,
                            }),
                        ),
                        minSize: eW(t.minSize),
                        containerSpecs: t.containerSpecs,
                        padding: s,
                        borderWidth: a,
                        widget: d,
                        ...u,
                    });
            }, [n, l]),
            (0, F.l0)(() => {
                let { id: e, widgetMinMaxSizes: t, widget: n, padding: i, ...l } = r.current;
                null != n &&
                    eJ({
                        widgetId: e,
                        size: eW(t.defaultSize),
                        defaultSize: t.defaultSize,
                        minSize: eW(t.minSize),
                        containerSpecs: t.containerSpecs,
                        padding: i,
                        widget: n,
                        ...l,
                    });
            }));
    })({ id: a, streamParticipants: b, layout: E, widgetLayoutSpecs: P });
    let V = null == j || (0 === T.size && u) || (0 === w && !u);
    return (y.useEffect(() => {
        U.A.setGpuBoostRequested(J.y7.OVERLAY_VIDEO_STREAM_RENDERING, !V);
    }, [V]),
    (0, F.Ay)(() => () => {
        U.A.setGpuBoostRequested(J.y7.OVERLAY_VIDEO_STREAM_RENDERING, !1);
    }),
    (V || !p) && u)
        ? null
        : V && !u
          ? A
              ? u
                  ? null
                  : (0, l.jsx)(Q.g, {
                        emptyText: eb.intl.string(eb.t["T6+rXy"]),
                        icon: G.ScreenArrowIcon,
                        absolute: !0,
                    })
              : null
          : (0, l.jsx)("div", {
                className: e2.u,
                style: { opacity: m },
                ref: z,
                children: (0, l.jsx)(e1, {
                    widgetId: a,
                    tileWidth: R,
                    tileHeight: O,
                    locked: u,
                    layout: E,
                    activeStreams: T,
                    streamParticipants: b,
                    participantsVersion: _,
                    pinned: p,
                    padding: c,
                }),
            });
}
var e4 = n(143129),
    e8 = n(706712),
    e6 = n(448388),
    e9 = n(321090),
    e7 = n(189953);
function te(e) {
    let { locked: t, pinned: n, anchorLeft: i } = e,
        r = (0, L.bG)([e6.A], () => e6.A.getSocket()),
        s = (0, L.bG)([e9.A], () => e9.A.isGPUBoosted());
    (0, e8.ZX)();
    let a = (0, L.bG)([W.A], () => W.A.getWindow(e3.f)),
        [o, d] = (0, e8.DQ)(r),
        {
            currentFPS: u,
            averageFrameTime: c,
            timeSinceLastDrop: h,
            onResetFrameData: m,
            droppedFramesRef: g,
            renderedFrameCount: p,
            bufferFramecountRef: f,
            frameCheckerEffect: x,
        } = (0, e8.Dj)(!0, o, !0),
        [A, E, S] = (0, e8.F5)(r),
        [I, v] = (0, e8.km)(A, x, a),
        j = performance.now() - d.current < 5e3,
        C = E(c, f.current);
    (0, F.Ay)(
        () => (
            I(),
            () => {
                v();
            }
        ),
    );
    let T = y.useCallback(() => {
            (m(), S(), I());
        }, [m, S, I]),
        [_, w] = y.useState(!0),
        [N, R] = y.useState(!0),
        [M, z] = y.useState(!0),
        [k, P] = y.useState(!0),
        [V, G] = y.useState(!0);
    return t && !n
        ? null
        : (0, l.jsxs)("div", {
              className: b()(e7.st, !i && e7.Hk),
              children: [
                  (_ || !t) &&
                      (0, l.jsxs)("div", {
                          className: e7.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e7.On,
                                      children: (0, l.jsx)(e4.d, { checked: _, onChange: (e) => w(e) }),
                                  }),
                              (0, l.jsxs)(O.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e7.e0,
                                  children: [
                                      "FPS:",
                                      " ",
                                      (0, l.jsx)(O.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color:
                                              u < 30
                                                  ? "text-feedback-critical"
                                                  : u < 45
                                                    ? "text-feedback-warning"
                                                    : "text-strong",
                                          children: u.toFixed(2),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (N || !t) &&
                      (0, l.jsxs)("div", {
                          className: e7.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e7.On,
                                      children: (0, l.jsx)(e4.d, { checked: N, onChange: (e) => R(e) }),
                                  }),
                              (0, l.jsxs)(O.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e7.e0,
                                  children: [
                                      "Frame Times:",
                                      " ",
                                      (0, l.jsxs)(O.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color: c > 1.1 * e8.L6 ? "text-feedback-warning" : "text-strong",
                                          children: [c.toFixed(2), "ms"],
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (M || !t) &&
                      (0, l.jsxs)("div", {
                          className: e7.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e7.On,
                                      children: (0, l.jsx)(e4.d, { checked: M, onChange: (e) => z(e) }),
                                  }),
                              (0, l.jsxs)(O.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e7.e0,
                                  children: [
                                      "Dropped Frames:",
                                      " ",
                                      (0, l.jsx)(O.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color:
                                              h < 2
                                                  ? "text-feedback-critical"
                                                  : h < 5
                                                    ? "text-feedback-warning"
                                                    : "text-strong",
                                          children: g.current,
                                      }),
                                      (0, l.jsxs)(O.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color: "text-subtle",
                                          className: e7.af,
                                          children: ["(", ((g.current / p.current) * 100).toFixed(3), "%)"],
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (k || !t) &&
                      (0, l.jsxs)("div", {
                          className: e7.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e7.On,
                                      children: (0, l.jsx)(e4.d, { checked: k, onChange: (e) => P(e) }),
                                  }),
                              (0, l.jsxs)(O.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e7.e0,
                                  children: [
                                      "Rendered Frames:",
                                      " ",
                                      (0, l.jsx)(O.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color: "text-strong",
                                          children: p.current.toFixed(0),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (V || !t) &&
                      (0, l.jsxs)("div", {
                          className: e7.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e7.On,
                                      children: (0, l.jsx)(e4.d, { checked: V, onChange: (e) => G(e) }),
                                  }),
                              (0, l.jsx)(ei.m, {
                                  position: "left",
                                  text: "The average amount of 'lag' between us rendering a frame and being able to process background tasks. Values constantly above 1-2ms means our main thread is being burried by work and is taking all of its time in animation frames, most likely producing user interaciton blocking jank. (This doesn't work when the app is backgrounded though)",
                                  children: (0, l.jsx)("div", {
                                      children: (0, l.jsxs)(O.E, {
                                          variant: "body-md/normal",
                                          color: "text-subtle",
                                          className: e7.e0,
                                          children: [
                                              "Idle Frame Delta:",
                                              " ",
                                              (0, l.jsxs)(O.E, {
                                                  tag: "span",
                                                  variant: "mono-md/bold",
                                                  color: C > 1 ? "text-feedback-critical" : "text-strong",
                                                  children: [C.toFixed(2), "ms"],
                                              }),
                                          ],
                                      }),
                                  }),
                              }),
                          ],
                      }),
                  j &&
                      (0, l.jsx)(ei.m, {
                          position: "left",
                          text: "We don't track frames while the app is in the background, because requestAnimationFrame doesn't fire in the background",
                          children: (0, l.jsx)("span", {
                              children: (0, l.jsx)(O.E, {
                                  tag: "span",
                                  variant: "mono-md/bold",
                                  color: "text-feedback-critical",
                                  children: "(Main App Backgrounded)",
                              }),
                          }),
                      }),
                  s &&
                      (0, l.jsx)(O.E, {
                          tag: "span",
                          variant: "mono-md/bold",
                          color: "text-feedback-positive",
                          children: "(Using GPU Priority - Realtime)",
                      }),
                  !t &&
                      (0, l.jsx)("div", {
                          className: e7.m8,
                          children: (0, l.jsx)(D.A, {
                              children: (0, l.jsx)(el.$, { variant: "primary", text: "Reset Frame Data", onClick: T }),
                          }),
                      }),
              ],
          });
}
var tt = n(417098),
    tn = n(55619),
    ti = n(734066),
    tr = n(430783),
    tl = n(351906),
    ts = n(377802),
    ta = n(348858),
    to = n(523875),
    td = n(416696),
    tu = n(621956),
    tc = n(446080),
    th = n(954040),
    tm = n(615675),
    tg = n(978940),
    tp = n(176781),
    tf = n(597798),
    tx = n(688810),
    tA = n(617354),
    tE = n(980923),
    tS = n(96020),
    tI = n(28499),
    tv = n(18235),
    tj = n(183184),
    ty = n(47167),
    tC = n(713654),
    tb = n(572164),
    tT = n(415132),
    t_ = n(165862),
    tw = n(477782),
    tN = n(419490),
    tR = n(226640),
    tO = n(753070),
    tM = n(984951);
function tD(e) {
    let { onClose: t } = e,
        n = (0, tb.E)(),
        i = (0, L.bG)([tN.Ay], () => tN.Ay.getSettings().clipsQuality),
        r = (0, L.bG)([tN.Ay], () => tN.Ay.getSettings().clipsLength),
        s = (0, tR.Qu)(),
        a = (0, tR.gF)(),
        o = (0, tR.Fz)();
    return (0, l.jsxs)(t_.W, {
        navId: "overlay-clips-menu",
        "aria-label": eb.intl.string(tM.default["YvJKD+"]),
        onClose: t,
        onSelect: t,
        children: [
            (0, l.jsx)(tw.sL, {
                id: "status",
                label: eb.intl.string(tM.default.qGgW4M),
                checked: n,
                action: () => {
                    (0, tT.yO)({ clipsEnabled: !n, trackAnalytics: !0 });
                },
            }),
            (0, l.jsx)(tw.Dr, {
                id: "clips-length",
                label: eb.intl.string(eb.t.OgfUio),
                subtext: eb.intl.formatToPlainString(eb.t["bTFv/3"], { count: r / 1e3 }),
                children: s.map((e) => {
                    let { id: t, value: n, label: i } = e;
                    return (0, l.jsx)(
                        tw.iD,
                        {
                            id: t,
                            group: "clips-length-options",
                            label: i,
                            checked: n === r,
                            action: () => (0, tT.h$)(n),
                        },
                        t,
                    );
                }),
            }),
            (0, l.jsx)(tw.Dr, {
                id: "clips-resolution",
                subtext: (0, tO.zr)(i.resolution),
                label: eb.intl.string(eb.t.aFudZJ),
                children: a.map((e) => {
                    let { id: t, value: n, label: r } = e;
                    return (0, l.jsx)(
                        tw.iD,
                        {
                            id: t,
                            group: "clips-resolution-options",
                            label: r,
                            checked: n === i.resolution,
                            action: () => {
                                let { clipsQuality: e } = tN.Ay.getSettings();
                                (0, tT.GS)({ ...e, resolution: n });
                            },
                        },
                        t,
                    );
                }),
            }),
            (0, l.jsx)(tw.Dr, {
                id: "clips-framerate",
                subtext: eb.intl.formatToPlainString(tM.default.eztvbI, { fps: i.frameRate }),
                label: eb.intl.string(eb.t["2wScL1"]),
                children: o.map((e) => {
                    let { id: t, value: n, label: r } = e;
                    return (0, l.jsx)(
                        tw.iD,
                        {
                            id: t,
                            group: "clips-framerate-options",
                            label: r,
                            checked: n === i.frameRate,
                            action: () => {
                                let { clipsQuality: e } = tN.Ay.getSettings();
                                (0, tT.GS)({ ...e, frameRate: n });
                            },
                        },
                        t,
                    );
                }),
            }),
        ],
    });
}
var tz = n(414405),
    tk = n(880144),
    tP = n(338771),
    tV = n(682163),
    tL = n(382404),
    tG = n(209932),
    tU = n(700046),
    tF = n(389960),
    tY = n(704877),
    tH = n(173660),
    tW = n(675991),
    tZ = n(848362),
    tX = n(594831),
    tB = n(222692),
    tq = n(693409),
    tK = n(977997),
    tJ = n(46282),
    tQ = n(887287),
    t$ = n(243612),
    t0 = n(731854),
    t1 = n(816466);
function t3(e) {
    let t = y.useRef(null);
    return (
        y.useEffect(() => {
            e && (t.current?.(), (t.current = null));
        }, [e]),
        (e) => ((t.current = e), e)
    );
}
function t2(e) {
    let {
        ref: t,
        isActive: n,
        disabled: i,
        iconComponent: r,
        iconColor: s,
        tooltip: a,
        defaultColor: o = "primaryDark",
        highlightedColor: d = "primaryDark",
        caretColor: u,
        popoutOpen: c,
        onClick: h,
        popoutDisabled: m,
        onPopoutClick: g,
        onMouseEnter: p,
        onMouseLeave: f,
        onContextMenu: x,
        isTrayButton: A,
        ...E
    } = e;
    return (0, l.jsx)(tq.l, {
        ref: t,
        onClick: h ?? (() => {}),
        color: n ? d : o,
        className: t1.x6,
        disabled: i,
        popoutOpen: c,
        popoutDisabled: m,
        label: a,
        isTrayButton: A,
        onMouseEnter: (e) => {
            p?.(e);
        },
        onMouseLeave: (e) => {
            f?.(e);
        },
        iconComponent: r,
        iconColor: s,
        caretColor: u,
        isActive: n,
        onContextMenu: x,
        onPopoutClick: g,
        "aria-label": E["aria-label"],
    });
}
function t5(e) {
    let { voiceChannel: t, locked: n } = e,
        i = y.useRef(null),
        { suppress: r, selfMute: s, mute: a } = (0, tH.A)(t),
        o = s || a || r,
        d = (0, tE.A)(s, a, r, !1),
        { Component: u, play: c, events: h } = (0, to.L)(o ? "unmute" : "mute");
    y.useEffect(() => () => c(), [c, o]);
    let m = t3(n);
    function g(e) {
        if (!n)
            return (t) => {
                (e(t), (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.MICROPHONE, value: ee.IP.SETTINGS_OPENED }));
            };
    }
    return (0, l.jsx)(th.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e,
                n = m(t);
            return (0, l.jsx)(tS.A, {
                onClose: n,
                maybeRenderPTTCheckbox: !0,
                renderInputProfiles: !0,
                renderInputDevices: !0,
                renderInputVolume: !0,
                maybeRenderInputMeter: !0,
                renderSettingsButton: !0,
                appContext: eC.BRT.OVERLAY,
            });
        },
        align: "center",
        position: "top",
        animation: th.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: s } = t;
            return (0, l.jsx)(t2, {
                ref: i,
                iconComponent: u,
                isActive: o,
                highlightedColor: "red",
                tooltip: d,
                onClick: () => {
                    ((0, tj.A)(a, r, eC.JJy.OVERLAY),
                        (0, ee.YX)(eC.uss.QUICK_ACTIONS, {
                            type: ee.Z5.MICROPHONE,
                            value: o ? ee.IP.ENABLED : ee.IP.DISABLED,
                            userId: X.default.getId(),
                        }));
                },
                onPopoutClick: g(n),
                onContextMenu: g(n),
                popoutOpen: s,
                onMouseEnter: () => {
                    h.onMouseEnter();
                },
                onMouseLeave: () => {
                    h.onMouseLeave();
                },
                isTrayButton: !0,
            });
        },
    });
}
function t4(e) {
    let { voiceChannel: t, locked: n } = e,
        i = y.useRef(null),
        { selfDeaf: r, deaf: s } = (0, tF.A)(t),
        a = r || s,
        {
            Component: o,
            play: d,
            events: { onMouseEnter: u, onMouseLeave: c },
        } = (0, ta.I)(a ? "undeafen" : "deafen"),
        h = s ? tm.HeadphonesDenyIcon : o;
    function m() {
        ((0, tv.A)(s, eC.JJy.OVERLAY),
            (0, ee.YX)(eC.uss.QUICK_ACTIONS, {
                type: ee.Z5.AUDIO,
                value: s ? ee.IP.ENABLED : ee.IP.DISABLED,
                userId: X.default.getId(),
            }));
    }
    function g(e) {
        if (!n)
            return (t) => {
                (e(t), (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.AUDIO, value: ee.IP.SETTINGS_OPENED }));
            };
    }
    y.useEffect(() => () => d(), [a, d]);
    let p = t3(n);
    return (0, l.jsx)(th.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(tS.A, {
                onClose: p(t),
                renderDeafenCheckbox: !0,
                renderOutputDevices: !0,
                renderOutputVolume: !0,
                maybeRenderSpatialAudioCheckbox: !0,
                renderSettingsButton: !0,
                appContext: eC.BRT.OVERLAY,
            });
        },
        align: "center",
        position: "top",
        animation: th.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: o } = t;
            return (0, l.jsx)(t2, {
                ref: i,
                iconComponent: h,
                tooltip: (0, tA.A)(r, s, !1),
                isActive: a,
                highlightedColor: "red",
                onClick: m,
                onContextMenu: g(n),
                onMouseEnter: u,
                onMouseLeave: c,
                onPopoutClick: g(n),
                popoutOpen: o,
                isTrayButton: !0,
            });
        },
    });
}
function t8(e) {
    let { voiceChannel: t, locked: n } = e,
        i = y.useRef(null),
        r = (0, L.bG)([eI.Ay], () => eI.Ay.isVideoEnabled()),
        s = (0, L.bG)([eI.Ay], () => Object.values(eI.Ay.getVideoDevices())[0]),
        a = (0, L.bG)([eI.Ay], () => eI.Ay.supports(t0.O5.VIDEO)),
        o = s?.disabled ?? !0,
        d = !1 === o,
        u = (0, tY.A)(t);
    function c(e) {
        ed.default.setVideoEnabled(e);
    }
    function h(e) {
        return (t) => {
            (e(t), (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.CAMERA, value: ee.IP.SETTINGS_OPENED }));
        };
    }
    function m() {
        (o ? (d ? c(!0) : (0, tB.A)()) : c(!r),
            (0, ee.YX)(eC.uss.QUICK_ACTIONS, {
                type: ee.Z5.CAMERA,
                value: r ? ee.IP.DISABLED : ee.IP.ENABLED,
                userId: X.default.getId(),
            }));
    }
    let {
            Component: g,
            play: p,
            events: { onMouseEnter: f, onMouseLeave: x },
        } = (0, tc.K)(r ? "disable" : "enable"),
        A = null != t ? (0, tW.Q)({ enabled: r, cameraUnavailable: o, hasPermission: u, channel: t }) : void 0;
    y.useEffect(() => () => p(), [r, p]);
    let E = t3(n),
        S = null == t || !u || !a;
    return (0, l.jsx)(th.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(tI.A, { onClose: E(t), appContext: eC.BRT.OVERLAY });
        },
        align: "center",
        position: "top",
        animation: th.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: s } = t;
            return (0, l.jsx)(t2, {
                ref: i,
                iconComponent: g,
                tooltip: A,
                onClick: m,
                isActive: r,
                highlightedColor: "green",
                onPopoutClick: a ? h(n) : void 0,
                popoutOpen: s,
                onContextMenu: a ? h(n) : void 0,
                onMouseEnter: f,
                onMouseLeave: x,
                disabled: S,
                isTrayButton: !0,
            });
        },
    });
}
function t6(e) {
    let t,
        { voiceChannel: n, locked: i } = e,
        r = y.useRef(null),
        s = (0, L.bG)([ev.default], () => ev.default.getCurrentUser()),
        a = (0, tY.A)(n),
        o = (0, L.cf)([eI.Ay], () => (0, tk.A)(eI.Ay)),
        d = (0, L.bG)([Z.A], () => Z.A.getCurrentUserActiveStream()),
        u = (0, L.bG)([tQ.A], () => tQ.A.getTargetPID()),
        c = (0, tJ.y)({ pid: u, allowOneClickGoLive: !0 });
    function h() {
        (c(),
            (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.GO_LIVE, value: ee.IP.ENABLED, userId: X.default.getId() }));
    }
    let m = null != d;
    if (m) t = eb.intl.string(eb.t.S5anIc);
    else if (null != n) {
        let e = (0, t$.qv)();
        t = a
            ? null != e
                ? eb.intl.format(eb.t.AB5gTy, { game: e.name })
                : eb.intl.string(eb.t.FeUKeA)
            : eb.intl.string(eb.t.uQn9B8);
    }
    function g() {
        if (m)
            return (
                (0, ee.YX)(eC.uss.QUICK_ACTIONS, {
                    type: ee.Z5.GO_LIVE,
                    value: ee.IP.DISABLED,
                    userId: X.default.getId(),
                }),
                (0, tP.A)(d, !1)
            );
        h();
    }
    function p(e) {
        return (t) => {
            (e(t), (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.SCREEN_SHARE, value: ee.IP.SETTINGS_OPENED }));
        };
    }
    let {
        Component: f,
        events: { onMouseEnter: x, onMouseLeave: A },
        play: E,
    } = (0, td.c)(m ? "disable" : "enable");
    y.useEffect(() => () => E(), [m, E]);
    let S = t3(i);
    return (0, l.jsx)(th.Y, {
        targetElementRef: r,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(tZ.A, {
                channel: n,
                currentUser: s,
                activeStreams: m ? [d] : [],
                handleGoLive: h,
                onClose: S(t),
                appContext: eC.BRT.OVERLAY,
                disableChangeWindows: !0,
            });
        },
        align: "center",
        position: "top",
        animation: th.Y.Animation.FADE,
        children: (e, n) => {
            let { onClick: i } = e,
                { isShown: s } = n;
            return (0, l.jsx)(t2, {
                ref: r,
                iconComponent: f,
                tooltip: t,
                "aria-label": eb.intl.string(eb.t.FeUKeA),
                isActive: m,
                highlightedColor: "green",
                onClick: g,
                popoutOpen: s,
                popoutDisabled: !m,
                onPopoutClick: p(i),
                onContextMenu: p(i),
                onMouseEnter: x,
                onMouseLeave: A,
                disabled: !o || !a,
                isTrayButton: !0,
            });
        },
    });
}
function t9(e) {
    let { voiceChannel: t, locked: i } = e,
        r = y.useRef(null),
        s = t?.getGuildId() ?? null,
        { mute: a, suppress: o } = (0, tH.A)(t),
        d = (0, L.bG)([eI.Ay], () => eI.Ay.isDeaf()),
        u = null == t || a || o || d,
        { analyticsLocations: c } = (0, tx.Ay)();
    function h(e) {
        ((0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.SOUNDBOARD, value: ee.IP.SETTINGS_OPENED }),
            (0, g.L3)(e, async () => {
                let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: c, guildId: s ?? void 0, ...t });
            }));
    }
    let {
            Component: m,
            events: { onClick: p, onMouseEnter: f, onMouseLeave: x },
        } = (0, tu.E)(),
        A = t3(i),
        E = (0, L.bG)([tG.A, X.default], () => tG.A.isUserPlayingSounds(X.default.getId()), []) ? "green" : void 0;
    return (0, l.jsx)(th.Y, {
        targetElementRef: r,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return u || null == t
                ? (0, l.jsx)(l.Fragment, {})
                : (0, l.jsx)(tU.A, { guildId: s, channel: t, onClose: A(n), analyticsSource: "action bar button" });
        },
        align: "center",
        position: "top",
        animation: th.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: i } = t;
            return (0, l.jsx)(t2, {
                ref: r,
                iconComponent: m,
                tooltip: a
                    ? eb.intl.string(eb.t["Ox4/zU"])
                    : o
                      ? eb.intl.string(eb.t["+YBKYI"])
                      : d
                        ? eb.intl.string(eb.t.X1lQli)
                        : void 0,
                onClick: (e) => {
                    (p(),
                        (0, ee.YX)(eC.uss.QUICK_ACTIONS, {
                            type: ee.Z5.SOUNDBOARD,
                            value: ee.IP.PANEL_OPENED,
                            userId: X.default.getId(),
                        }),
                        n(e));
                },
                highlightedColor: E,
                defaultColor: E,
                onContextMenu: h,
                onMouseEnter: f,
                onMouseLeave: x,
                isActive: i,
                popoutOpen: i,
                disabled: u,
                isTrayButton: !0,
            });
        },
    });
}
function t7(e) {
    let { voiceChannel: t, locked: n } = e,
        i = y.useRef(null),
        r = (0, L.bG)([K.Ay], () => K.Ay.getVoiceChannelId() === t?.id);
    function s() {
        ((0, ee.YX)(eC.uss.QUICK_ACTIONS, {
            type: ee.Z5.CALL_BUTTON,
            value: ee.IP.DISABLED,
            userId: X.default.getId(),
        }),
            r && tf.default.disconnect());
    }
    function a(e, t) {
        (tf.default.selectVoiceChannel(e),
            (0, ee.YX)(eC.uss.QUICK_ACTIONS, {
                type: ee.Z5.CALL_BUTTON,
                value: ee.IP.ENABLED,
                userId: X.default.getId(),
                secondaryValue: t,
            }));
    }
    let [o, d] = y.useTransition();
    function u(e) {
        if (!n)
            return (t) => {
                (d(() => {
                    e(t);
                }),
                    (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.CALL_BUTTON, value: ee.IP.SETTINGS_OPENED }));
            };
    }
    let {
            Component: c,
            events: { onMouseEnter: h, onMouseLeave: m },
        } = (0, ts.O)(),
        g = t3(n),
        p = (0, tX.qZ)(),
        f = r ? c : tg.PhoneCallIcon;
    return (0, l.jsx)(th.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsx)(tX.Ay, {
                allAvailableChannelRows: p,
                currentVoiceChannel: t,
                onClose: g(n),
                onSelect: a,
            });
        },
        align: "center",
        position: "top",
        animation: th.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: a } = t;
            return (0, l.jsx)(t2, {
                ref: i,
                iconComponent: f,
                tooltip: r ? eb.intl.string(eb.t["6vrfgt"]) : eb.intl.string(eb.t.S0W8Z5),
                onClick: r ? s : u(n),
                defaultColor: r ? "disconnect" : void 0,
                onMouseEnter: h,
                onMouseLeave: m,
                onContextMenu: u(n),
                isActive: a,
                onPopoutClick: r ? u(n) : void 0,
                popoutOpen: a,
                isTrayButton: !0,
            });
        },
    });
}
function ne(e) {
    let { voiceChannel: t } = e,
        n = (0, L.bG)([A.A], () => A.A.getGuild(t.getGuildId()), [t]);
    switch (!0) {
        case t.isGroupDM() || t.isDM():
        case t.isDM():
            return null;
        case null != n:
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)("div", { className: t1.rK }),
                    (0, l.jsxs)("div", {
                        className: t1._C,
                        children: [
                            (0, l.jsx)(tV.Ay, { guild: n, size: tV.Ay.Sizes.SMOL, className: t1.$f }),
                            (0, l.jsx)(O.E, {
                                tag: "div",
                                variant: "body-sm/medium",
                                color: "text-strong",
                                className: t1.J5,
                                children: n.name,
                            }),
                        ],
                    }),
                ],
            });
        default:
            return null;
    }
}
function nt(e) {
    let { voiceChannel: t } = e,
        n = (0, tC.gU)(t),
        i = (0, ty.Ay)(t);
    return (0, l.jsxs)("div", {
        className: t1.Wh,
        children: [
            null != n &&
                (0, l.jsx)(O.E, {
                    tag: "div",
                    color: "text-muted",
                    variant: "body-xs/normal",
                    className: t1.p,
                    children: (0, l.jsx)(n, { size: "sm", color: "currentColor" }),
                }),
            null != i &&
                (0, l.jsx)(O.E, { variant: "body-sm/medium", color: "text-muted", className: t1.HA, children: i }),
        ],
    });
}
function nn(e) {
    let { voiceChannel: t } = e,
        n = t?.id,
        i = (0, L.cf)([E.A], () => ({ quality: E.A.getQuality(), state: E.A.getState(), lastPing: E.A.getLastPing() })),
        r = (0, L.bG)([tK.A], () => null != n && tK.A.hasVideo(n), [n]),
        s = (0, v.Mn)("VoiceConnectionStatus"),
        a = (0, L.bG)([tl.A], () => tl.A.hidePersonalInformation);
    return (
        null != n &&
        null != t &&
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tL.A, { ...i, channelId: n, hasVideo: r, connectionStatusTextVariant: "body-sm/medium" }),
                !(s && a) &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(ne, { voiceChannel: t }),
                            (0, l.jsx)("div", { className: t1.rK }),
                            (0, l.jsx)(nt, { voiceChannel: t }),
                        ],
                    }),
            ],
        })
    );
}
function ni(e) {
    let t,
        n = y.useRef(null),
        i = (0, tb.E)(),
        { tooltip: r, clipsInitError: s, clipsSourceAttached: a } = (0, tz.A)();
    function o(e) {
        return (t) => {
            (e(t), (0, ee.YX)(eC.uss.QUICK_ACTIONS, { type: ee.Z5.CLIPS, value: ee.IP.SETTINGS_OPENED }));
        };
    }
    function d() {
        i && (0, tT.l0)();
    }
    return (
        null != s && i && (t = "red"),
        (0, l.jsx)(th.Y, {
            targetElementRef: n,
            clickTrap: !0,
            renderPopout: (e) => {
                let { closePopout: t } = e;
                return (0, l.jsx)(tD, { onClose: t });
            },
            align: "center",
            position: "top",
            animation: th.Y.Animation.FADE,
            children: (e, u) => {
                let { onClick: c } = e,
                    { isShown: h } = u;
                return (0, l.jsx)(t2, {
                    ref: n,
                    iconComponent: tp.ClipsIcon,
                    tooltip: r,
                    "aria-label": r,
                    highlightedColor: t,
                    onClick: d,
                    popoutOpen: h,
                    onPopoutClick: o(c),
                    onContextMenu: o(c),
                    disabled: !i || null != s || !a,
                    isTrayButton: !0,
                });
            },
        })
    );
}
var nr = n(944138);
let nl = y.memo(function () {
    let e = (0, L.bG)([tl.A], () => tl.A.enabled),
        t = (0, v.Mn)("StreamerModeNotice"),
        [n, i] = y.useState(!1);
    if ((!e && n && i(!1), !e || !t || n)) return null;
    let r = (0, l.jsxs)(tt.$T, {
        color: tt.Hv.STREAMER_MODE,
        className: nr.$X,
        children: [
            (0, l.jsx)(O.E, {
                tag: "span",
                variant: "body-sm/medium",
                color: "text-overlay-light",
                children: eb.intl.string(eb.t.q9K7jp),
            }),
            (0, l.jsx)(tt.Z_, {
                className: nr.lI,
                onClick: () => tn.A.setEnabled(!1),
                noticeType: eC.kqX.STREAMER_MODE,
                children: eb.intl.string(eb.t.R9GHya),
            }),
        ],
    });
    return (0, l.jsx)(tr.qg, {
        noticeType: eC.kqX.STREAMER_MODE,
        variant: "status",
        type: "info",
        className: nr.td,
        message: eb.intl.string(eb.t.q9K7jp),
        primaryAction: { text: eb.intl.string(eb.t.R9GHya), onClick: () => tn.A.setEnabled(!1) },
        onDismiss: () => i(!0),
        legacy: r,
    });
});
function ns(e) {
    let { locked: t, interactiveWhenLocked: n } = e,
        i = (0, L.bG)([K.Ay], () => K.Ay.getVoiceChannelId()),
        r = (0, ti.sw)(),
        s = (0, L.bG)([B.A], () => B.A.getChannel(i)),
        a = null != s;
    return t && n
        ? (0, l.jsx)("div", {
              className: nr.KE,
              children: (0, l.jsxs)("div", {
                  className: nr.Pm,
                  children: [
                      (0, l.jsxs)("div", {
                          className: nr.qi,
                          children: [
                              (0, l.jsx)(t5, { voiceChannel: s, locked: !0 }),
                              (0, l.jsx)(t4, { voiceChannel: s, locked: !0 }),
                          ],
                      }),
                      a &&
                          (0, l.jsx)("div", {
                              className: b()(nr.qi, nr.SV),
                              children: (0, l.jsx)(t7, { voiceChannel: s, locked: !0 }),
                          }),
                  ],
              }),
          })
        : (0, l.jsxs)("div", {
              className: b()({ [nr.KE]: !0, [nr.xt]: t }),
              children: [
                  (0, l.jsx)(nl, {}),
                  (0, l.jsxs)("div", {
                      className: nr.Pm,
                      children: [
                          (0, l.jsxs)("div", {
                              className: nr.qi,
                              children: [
                                  (0, l.jsx)(t5, { voiceChannel: s, locked: t }),
                                  (0, l.jsx)(t4, { voiceChannel: s, locked: t }),
                                  (0, l.jsx)(t8, { voiceChannel: s, locked: t }),
                              ],
                          }),
                          (0, l.jsxs)("div", {
                              className: nr.qi,
                              children: [
                                  (0, l.jsx)(t6, { voiceChannel: s, locked: t }),
                                  (0, l.jsx)(t9, { voiceChannel: s, locked: t }),
                                  r && (0, l.jsx)(ni, { voiceChannel: s, locked: t }),
                              ],
                          }),
                          (0, l.jsx)("div", {
                              className: b()(nr.qi, a && nr.SV),
                              children: (0, l.jsx)(t7, { voiceChannel: s, locked: t }),
                          }),
                      ],
                  }),
                  a &&
                      (0, l.jsx)("div", { className: nr.Pm, children: (0, l.jsx)(nn, { voiceChannel: s, locked: t }) }),
              ],
          });
}
var na = n(95362),
    no = n(994500),
    nd = n(996439);
function nu(e, t) {
    return null == e ? null : e.isDM() ? (t.getUser(e.getRecipientId()) ?? null) : null;
}
function nc(e, t) {
    return null == e ? null : null != e.getGuildId() ? (t.getGuild(e.getGuildId()) ?? null) : null;
}
var nh = n(408278),
    nm = n(366605),
    ng = n(780338),
    np = n(241541),
    nf = n(320448),
    nx = n(646514),
    nA = n(446576),
    nE = n(683063),
    nS = n(789645),
    nI = n(387755),
    nv = n(945830),
    nj = n(461678),
    ny = n(142920),
    nC = n(95701),
    nb = n(543465),
    nT = n(914853),
    n_ = n(249015),
    nw = n(145567),
    nN = n(778712),
    nR = n(290863),
    nO = n(814690),
    nM = n(912156),
    nD = (((i = {})[(i.SIZE_24 = 24)] = "SIZE_24"), (i[(i.SIZE_40 = 40)] = "SIZE_40"), i);
function nz(e, t) {
    switch (t) {
        case "user":
        case "groupDm":
            return 24 === e ? nN._3.SIZE_24 : nN._3.SIZE_40;
        case "guild":
            return 24 === e ? tV.Ay.Sizes.SMALLER : tV.Ay.Sizes.MEDIUM;
        case "default":
            return 24 === e ? "sm" : "md";
        default:
            throw Error(`Unhandled icon type: ${String(t)}`);
    }
}
let nk = y.memo(function (e) {
    let {
            channel: t,
            user: n,
            guild: i,
            isSelected: r = !1,
            size: s = 24,
            isTyping: a = !1,
            mentionCount: o = 0,
            isMentionLowImportance: d = !1,
        } = e,
        u = t?.isPrivate() ?? !1,
        c = t?.isMultiUserDM() ?? !1,
        h = n?.id,
        g = (0, L.bG)([nR.A], () => (null != h ? nR.A.getStatus(h) : null), [h]),
        p = (0, L.bG)([nR.A], () => null != h && nR.A.isMobileOnline(h), [h]);
    if (u || c)
        return (0, l.jsx)(nO.h, {
            channel: t ?? null,
            user: n,
            "aria-hidden": !0,
            size: nz(s, "user"),
            status: g,
            isMobile: p,
            isTyping: a,
            mentionCount: o,
            isMentionLowImportance: d,
        });
    if (null == i)
        return (0, l.jsx)(m.ChatIcon, { size: nz(s, "default"), color: nx.A.colors.INTERACTIVE_ICON_DEFAULT });
    {
        if (null == t) return (0, l.jsx)(tV.Ay, { guild: i, size: nz(s, "guild"), active: !0, showTooltip: !1 });
        let e = 40 === s ? nM.Q.MEDIUM_40 : nM.Q.TINY_24;
        return (0, l.jsx)(nM.A, { channel: t, guild: i, size: e, isTyping: a });
    }
});
var nP = n(769015);
function nV(e) {
    let { application: t, fallback: n } = e;
    return null == t
        ? n
        : (0, l.jsx)(nP.A, { game: t, size: nP.M.XSMALL, allowUnknownGameIcon: !0, unknownGameIconFallback: n });
}
var nL = n(350835),
    nG = n(429913),
    nU = n(34307),
    nF = n(887995),
    nY = n(276119);
function nH(e) {
    return null != e && (e.isDM() || e.isMultiUserDM());
}
function nW(e) {
    let { channel: t, pinsOpen: n, onTogglePinsPopout: i, onRequestClosePinsPopout: r } = e,
        s = y.useRef(null);
    return t?.id == null
        ? null
        : (0, l.jsx)(th.Y, {
              targetElementRef: s,
              shouldShow: n,
              animation: th.Y.Animation.NONE,
              position: "bottom",
              align: "right",
              autoInvert: !1,
              ignoreModalClicks: !0,
              onRequestClose: r,
              renderPopout: (e) =>
                  (0, l.jsx)(nv.A, {
                      ...e,
                      channel: t,
                      onJump: () => {
                          (0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                              type: ee.Z5.TEXT_CHAT,
                              value: ee.IP.PANEL_OPENED,
                              secondaryValue: "jumped",
                          });
                      },
                  }),
              clickTrap: !0,
              children: (e) => {
                  let { onClick: t, ...n } = e;
                  return (0, l.jsx)("div", {
                      ref: s,
                      children: (0, l.jsx)(ei.m, {
                          text: eb.intl.string(eb.t["mp1N/2"]),
                          "aria-label": eb.intl.string(eb.t["mp1N/2"]),
                          children: (0, l.jsx)(nh.K, {
                              ...n,
                              icon: nm.PinIcon,
                              "aria-label": eb.intl.string(eb.t["mp1N/2"]),
                              size: "sm",
                              variant: "icon-only",
                              onClick: i,
                          }),
                      }),
                  });
              },
          });
}
function nZ(e) {
    let { channel: t } = e,
        n = y.useRef(null),
        i = t?.id ?? null,
        r = t?.guild_id != null,
        [s, a] = (0, L.yK)(
            [nb.Ay],
            () =>
                r && null != i && null != t
                    ? [nb.Ay.isChannelMuted(t.getGuildId(), t.id), nb.Ay.resolvedMessageNotifications(t)]
                    : [!1, eC.orn.ALL_MESSAGES],
            [t, i, r],
        ),
        [o, d] = y.useState(!1),
        c = y.useCallback(() => {
            (d((e) => !e),
                (0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                    type: ee.Z5.TEXT_CHAT,
                    value: ee.IP.SETTINGS_OPENED,
                    secondaryValue: "notification_settings",
                }));
        }, []),
        h = eb.intl.string(eb.t.h850Ss),
        m = s || a !== eC.orn.ALL_MESSAGES ? ng.BellSlashIcon : u.BellIcon;
    return r && null != t
        ? (0, l.jsx)(th.Y, {
              targetElementRef: n,
              shouldShow: o,
              animation: th.Y.Animation.NONE,
              position: "bottom",
              align: "right",
              autoInvert: !1,
              onRequestClose: () => d(!1),
              renderPopout: (e) =>
                  (0, l.jsx)(nj.A, {
                      ...e,
                      channel: t,
                      navId: "overlay-channel-context",
                      label: eb.intl.string(eb.t.Xm41aV),
                  }),
              clickTrap: !0,
              children: (e) => {
                  let { onClick: t, ...i } = e;
                  return (0, l.jsx)("div", {
                      ref: n,
                      children: (0, l.jsx)(ei.m, {
                          text: h,
                          "aria-label": h,
                          children: (0, l.jsx)(nh.K, {
                              ...i,
                              icon: m,
                              "aria-label": h,
                              size: "sm",
                              variant: "icon-only",
                              onClick: c,
                          }),
                      }),
                  });
              },
          })
        : null;
}
function nX(e) {
    let { channel: t, onStartPrivateCall: n, pinsOpen: i, onTogglePinsPopout: r, onRequestClosePinsPopout: s } = e;
    return nH(t)
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(ei.m, {
                      text: eb.intl.string(eb.t.JJogjm),
                      "aria-label": eb.intl.string(eb.t.JJogjm),
                      children: (0, l.jsx)(nh.K, {
                          icon: tg.PhoneCallIcon,
                          "aria-label": eb.intl.string(eb.t.JJogjm),
                          size: "sm",
                          variant: "icon-only",
                          onClick: () => n(!1),
                      }),
                  }),
                  (0, l.jsx)(nW, { channel: t, pinsOpen: i, onTogglePinsPopout: r, onRequestClosePinsPopout: s }),
                  t.isMultiUserDM()
                      ? (0, l.jsx)(ei.m, {
                            text: eb.intl.string(eb.t["LR+Ptf"]),
                            "aria-label": eb.intl.string(eb.t["LR+Ptf"]),
                            children: (0, l.jsx)(nh.K, {
                                icon: np.GroupPlusIcon,
                                "aria-label": eb.intl.string(eb.t["LR+Ptf"]),
                                size: "sm",
                                variant: "icon-only",
                                onClick: () => {
                                    ((0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                                        type: ee.Z5.INVITE,
                                        value: ee.IP.PANEL_OPENED,
                                        secondaryValue: "add_members",
                                    }),
                                        (0, ny.Jz)({
                                            channel: t,
                                            onComplete: (e) => {
                                                (0, nw.D$)({
                                                    target: {
                                                        kind: nw.bB.CHANNEL,
                                                        channelId: e,
                                                        guildId: null,
                                                        messageId: null,
                                                    },
                                                    source: nU.B.MANUAL,
                                                    widgetType: eC.uss.TEXT_CHAT_V3,
                                                });
                                            },
                                        }));
                                },
                            }),
                        })
                      : null,
              ],
          })
        : null;
}
function nB(e) {
    let { channel: t, pinsOpen: n, onTogglePinsPopout: i, onRequestClosePinsPopout: r } = e;
    return null == t || t.isPrivate()
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(nZ, { channel: t }),
                  (0, l.jsx)(nW, { channel: t, pinsOpen: n, onTogglePinsPopout: i, onRequestClosePinsPopout: r }),
              ],
          });
}
function nq(e) {
    let t,
        { channel: n, user: i, guild: r, title: s, dragStart: a, dragging: o } = e,
        { hasFriendList: d } = (0, v.M8)("TextChatHeader"),
        [u, c] = y.useState(!1),
        h = (0, L.bG)([E.A], () => E.A.getChannelId(), []),
        m = n?.isDM() ? (i?.id ?? null) : null,
        g =
            ((t = (0, L.bG)(
                [nR.A],
                () => {
                    if (null != m)
                        return (
                            (function (e) {
                                for (let t of e)
                                    if (t.type === nL.$.PLAYING && null != t.application_id) return t.application_id;
                                return null;
                            })(nR.A.getActivities(m)) ?? void 0
                        );
                },
                [m],
            )),
            (0, nG.h)(t) ?? void 0),
        p = h === n?.id,
        f = eb.intl.string(nF.default.tYPfF2),
        x = (0, L.bG)([B.A], () => (n?.isThread() && null != n.parent_id ? B.A.getChannel(n.parent_id) : null), [n]),
        A = (0, L.bG)([ev.default, no.A], () => (null != x ? (0, ty.m1)(x, ev.default, no.A) : null), [x]),
        S = y.useMemo(() => {
            var e, t;
            return (
                (e = n),
                (t = i),
                null == e
                    ? null
                    : e.isDM() && null != t
                      ? no.A.isFriend(t.id)
                          ? { tab: nT.x.FRIENDS, targetId: t.id }
                          : null
                      : (0, nC.ke)(e.type)
                        ? { tab: nT.x.MESSAGES, targetId: e.id }
                        : (0, nC.ay)(e.type)
                          ? { tab: nT.x.VOICE, targetId: e.id }
                          : null
            );
        }, [n, i]),
        I = y.useCallback(
            (e) => {
                nH(n) &&
                    ((0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                        type: ee.Z5.CALL_BUTTON,
                        value: ee.IP.ENABLED,
                        secondaryValue: e ? "video" : "voice",
                    }),
                    nI.A.call(n.id, e, !0, n.isDM() ? n.getRecipientId() : null));
            },
            [n],
        ),
        j = y.useCallback(() => {
            n?.id != null &&
                c((e) => {
                    let t = !e;
                    return (
                        t &&
                            (0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                                type: ee.Z5.TEXT_CHAT,
                                value: ee.IP.PANEL_OPENED,
                                secondaryValue: "pins",
                            }),
                        t
                    );
                });
        }, [n?.id]);
    return (0, l.jsxs)("div", {
        className: b()(nY.XV, o && nY.cB),
        onMouseDown: (e) => {
            0 === e.button && a(ek.P.MOVE, e.clientX, e.clientY);
        },
        children: [
            (0, l.jsxs)("div", {
                className: nY.LD,
                children: [
                    (0, l.jsx)("div", {
                        className: nY.gr,
                        children: (0, l.jsx)(nV, {
                            application: g,
                            fallback: (0, l.jsx)(nk, { channel: null, user: i, guild: r, size: nD.SIZE_24 }),
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: nY.G1,
                        children: [
                            (function () {
                                if (null != m) return null;
                                let e = (0, tC.gU)(n, r);
                                return null != e ? (0, l.jsx)(e, { className: nY.gr, size: "xs" }) : null;
                            })(),
                            null != x && null != A
                                ? (0, l.jsxs)(l.Fragment, {
                                      children: [
                                          (0, l.jsx)(R.D, {
                                              className: nY.oH,
                                              onMouseDown: (e) => e.stopPropagation(),
                                              onClick: (e) => {
                                                  (e.stopPropagation(),
                                                      (0, nw.D$)({
                                                          target: {
                                                              kind: nw.bB.CHANNEL,
                                                              channelId: x.id,
                                                              guildId: x.getGuildId?.() ?? x.guild_id ?? null,
                                                              messageId: null,
                                                          },
                                                          source: nU.B.MANUAL,
                                                          widgetType: eC.uss.TEXT_CHAT_V3,
                                                      }));
                                              },
                                              children: (0, l.jsx)(O.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-muted",
                                                  children: A,
                                              }),
                                          }),
                                          (0, l.jsx)(nf.ChevronSmallRightIcon, {
                                              className: nY.ln,
                                              size: "xs",
                                              color: nx.A.colors.TEXT_MUTED,
                                          }),
                                      ],
                                  })
                                : null,
                            (0, l.jsxs)(O.E, {
                                className: nY.DD,
                                variant: "body-sm/medium",
                                color: "text-strong",
                                children: [
                                    s,
                                    g?.name != null && "" !== g.name
                                        ? (0, l.jsx)(O.E, {
                                              tag: "span",
                                              className: nY.X7,
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              children: eb.intl.formatToPlainString(nF.default.x1k3cO, {
                                                  gameName: g.name,
                                              }),
                                          })
                                        : null,
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            (0, l.jsxs)("div", {
                className: nY.IE,
                onMouseDown: (e) => {
                    e.stopPropagation();
                },
                children: [
                    (0, l.jsx)(nX, {
                        channel: n,
                        onStartPrivateCall: I,
                        pinsOpen: u,
                        onTogglePinsPopout: j,
                        onRequestClosePinsPopout: () => c(!1),
                    }),
                    (0, l.jsx)(nB, {
                        channel: n,
                        pinsOpen: u,
                        onTogglePinsPopout: j,
                        onRequestClosePinsPopout: () => c(!1),
                    }),
                    d &&
                        null != S &&
                        (0, l.jsx)(n_.j, {
                            tab: S.tab,
                            targetId: S.targetId,
                            widgetType: eC.uss.TEXT_CHAT_V3,
                            shouldStopPropagation: !1,
                        }),
                    n?.id != null &&
                        (p
                            ? (0, l.jsx)(ei.m, {
                                  text: f,
                                  "aria-label": f,
                                  children: (0, l.jsx)(nh.K, {
                                      icon: nA.MinimizeIcon,
                                      "aria-label": f,
                                      size: "sm",
                                      variant: "icon-only",
                                      onClick: () => {
                                          ((0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                                              type: ee.Z5.TEXT_CHAT,
                                              value: ee.IP.CLOSED_TEXT_CHAT,
                                              secondaryValue: "minimize_voice",
                                          }),
                                              (0, nw.S$)({ minimized: !0 }));
                                      },
                                  }),
                              })
                            : (0, l.jsx)(nE.u, {
                                  title: eb.intl.string(nF.default.ERApc4),
                                  body: eb.intl.string(nF.default.PBVXVW),
                                  children: (0, l.jsx)(nh.K, {
                                      icon: nS.XSmallIcon,
                                      "aria-label": eb.intl.string(nF.default.ERApc4),
                                      size: "sm",
                                      variant: "icon-only",
                                      onClick: (e) => {
                                          e.shiftKey
                                              ? ((0, ee.YX)(eC.uss.TEXT_CHAT_V3, {
                                                    type: ee.Z5.TEXT_CHAT,
                                                    value: ee.IP.CLOSED_TEXT_CHAT,
                                                    secondaryValue: "close_all",
                                                }),
                                                (0, nw.$p)())
                                              : (0, nw.lu)({
                                                    channelId: n.id,
                                                    widgetType: eC.uss.TEXT_CHAT_V3,
                                                    secondaryValue: "close_button",
                                                });
                                      },
                                  }),
                              })),
                ],
            }),
        ],
    });
}
var nK = n(602853),
    nJ = n(941971),
    nQ = n(217366),
    n$ = n(485296),
    n0 = n(741961),
    n1 = n(73153),
    n3 = n(308528);
let n2 = new Set();
async function n5(e) {
    if (!n2.has(e)) {
        n2.add(e);
        try {
            let t = await n3.default.fetchChannel(e),
                n = (0, nC.UE)(t);
            n1.h.dispatch({ type: "CHANNEL_CREATE", channel: n });
            let i = n.getGuildId?.() ?? n.guild_id ?? null;
            if (null != i) return void n3.default.preload(i, n.id);
        } catch {}
    }
}
var n4 = n(835078),
    n8 = (((r = {}).DEFAULT = "DEFAULT"), (r.CHANNEL_TYPE = "CHANNEL_TYPE"), r);
let n6 = y.memo(function (e) {
    let { channelId: t, selectedVoiceChannelId: i, iconVariant: r = "DEFAULT" } = e,
        s = null != i && t === i,
        a = (0, L.bG)([I.A], () => I.A.getSelectedChannelId() === t, [t]),
        o = (0, L.bG)([I.A], () => I.A.getVoiceChatMinimized()),
        d = (0, nK.r)(nx.A.colors.ICON_STATUS_ONLINE),
        u = (0, L.bG)([n$.A], () => !!s && !!(n$.A.isAnyoneElseSpeaking() || n$.A.isCurrentUserSpeaking()), [s]),
        [c, h] = y.useState(!1),
        { mentionCount: p, isMentionLowImportance: f } = (0, L.cf)(
            [nQ.Ay],
            () =>
                null != t
                    ? {
                          mentionCount: nQ.Ay.getMentionCount(t),
                          isMentionLowImportance: nQ.Ay.getIsMentionLowImportance(t),
                      }
                    : { mentionCount: 0, isMentionLowImportance: !1 },
            [t],
        ),
        {
            label: x,
            user: E,
            guild: S,
            channel: v,
        } = (0, L.cf)(
            [B.A, A.A, ev.default, no.A],
            () => {
                let e = B.A.getChannel(t) ?? null;
                if (null == e) return { label: eb.intl.string(eb.t.zLZPmk), user: null, guild: null, channel: null };
                let n = (0, ty.m1)(e, ev.default, no.A);
                return { label: n, user: nu(e, ev.default), guild: nc(e, A.A), channel: e };
            },
            [t],
        );
    y.useEffect(() => {
        null == v && n5(t);
    }, [v, t]);
    let j = (0, L.bG)(
            [n0.A, ev.default],
            () => {
                if (null == v) return !1;
                let e = ev.default.getCurrentUser()?.id ?? null,
                    t = n0.A.getTypingUsers(v.id);
                for (let n in t) if (n !== e) return !0;
                return !1;
            },
            [v],
        ),
        C = (0, L.bG)(
            [nQ.Ay],
            () => {
                let e = v?.id;
                return null != e && nQ.Ay.hasUnread(e);
            },
            [v],
        ),
        T = (0, l.jsx)("div", {
            className: n4.St,
            children: (function () {
                let e = v?.isPrivate() ?? !1;
                if ("CHANNEL_TYPE" === r && !e) {
                    let e = (0, tC.gU)(v, S);
                    e ??= m.ChatIcon;
                    let t = s && !o && u,
                        n = { boxShadow: "none" },
                        i = d.rgba({ opacity: 0.85 }),
                        r = d.rgba({ opacity: 0.45 });
                    return (
                        t && (n.boxShadow = `0 0 0 2px rgba(${i}), 0 0 12px 2px rgba(${r})`),
                        (0, l.jsx)("div", {
                            className: b()(n4.s, a && n4.lJ),
                            style: n,
                            children: (0, l.jsx)(e, {
                                className: n4.Yc,
                                size: "sm",
                                color: a ? nx.A.colors.WHITE : nx.A.colors.ICON_STATUS_ONLINE,
                            }),
                        })
                    );
                }
                return (0, l.jsx)(nk, {
                    channel: v,
                    user: E,
                    guild: S,
                    isSelected: a,
                    size: nD.SIZE_40,
                    isTyping: j,
                    mentionCount: p,
                    isMentionLowImportance: f,
                });
            })(),
        }),
        _ = (function (e) {
            let { channel: t, guild: i, user: r } = e;
            return y.useCallback(
                (e) => {
                    if (null != t) {
                        if (t.isMultiUserDM())
                            return void (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(926132),
                                    n.e(146652),
                                    n.e(491001),
                                    n.e(581609),
                                    n.e(153416),
                                    n.e(777927),
                                ]).then(n.bind(n, 320442));
                                return (n) =>
                                    (0, l.jsx)(e, { ...n, channel: t, selected: !1, widgetType: eC.uss.TEXT_CHAT_V3 });
                            });
                        if (t.isDM() && null != r)
                            return void (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(463317),
                                    n.e(926132),
                                    n.e(893190),
                                    n.e(146652),
                                    n.e(491001),
                                    n.e(189673),
                                    n.e(797558),
                                    n.e(576432),
                                    n.e(229787),
                                    n.e(451162),
                                    n.e(576665),
                                    n.e(245996),
                                    n.e(700792),
                                    n.e(552172),
                                    n.e(529422),
                                    n.e(823427),
                                    n.e(242204),
                                    n.e(309291),
                                    n.e(307059),
                                    n.e(581609),
                                    n.e(298199),
                                    n.e(861649),
                                    n.e(296443),
                                    n.e(123490),
                                    n.e(895049),
                                ]).then(n.bind(n, 92016));
                                return (n) =>
                                    (0, l.jsx)(e, {
                                        ...n,
                                        user: r,
                                        channel: t,
                                        showModalItems: !1,
                                        widgetType: eC.uss.TEXT_CHAT_V3,
                                    });
                            });
                        if (t.isModeratorReportChannel())
                            return void (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(926132),
                                    n.e(146652),
                                    n.e(491001),
                                    n.e(343266),
                                    n.e(581609),
                                    n.e(256985),
                                ]).then(n.bind(n, 95616));
                                return (n) => (0, l.jsx)(e, { ...n, channel: t, widgetType: eC.uss.TEXT_CHAT_V3 });
                            });
                        if ((0, nC.ay)(t.type)) {
                            if (null == i) return;
                            (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(249727),
                                    n.e(926132),
                                    n.e(146652),
                                    n.e(491001),
                                    n.e(343266),
                                    n.e(309004),
                                    n.e(544058),
                                    n.e(316494),
                                    n.e(581609),
                                    n.e(694138),
                                    n.e(314479),
                                    n.e(788881),
                                    n.e(808540),
                                    n.e(318663),
                                    n.e(221905),
                                ]).then(n.bind(n, 769192));
                                return (n) =>
                                    (0, l.jsx)(e, { ...n, channel: t, guild: i, widgetType: eC.uss.TEXT_CHAT_V3 });
                            });
                            return;
                        }
                        null != i &&
                            (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(926132),
                                    n.e(893190),
                                    n.e(146652),
                                    n.e(491001),
                                    n.e(343266),
                                    n.e(309004),
                                    n.e(544058),
                                    n.e(591377),
                                    n.e(256372),
                                    n.e(581609),
                                    n.e(354036),
                                ]).then(n.bind(n, 813407));
                                return (n) =>
                                    (0, l.jsx)(e, { ...n, channel: t, guild: i, widgetType: eC.uss.TEXT_CHAT_V3 });
                            });
                    }
                },
                [t, i, r],
            );
        })({ channel: v, guild: S, user: E }),
        w = v?.isPrivate() ?? !1,
        N = S?.name ?? "",
        O = w ? void 0 : x,
        M = w ? x : "" !== N ? N : x,
        D = (() => {
            if (null == v || w) return null;
            let e = (0, tC.gU)(v, S);
            return ((e ??= m.ChatIcon), (0, l.jsx)(e, { size: "sm", color: nx.A.colors.INTERACTIVE_ICON_DEFAULT }));
        })();
    return null == v
        ? (0, l.jsx)("div", { className: n4.R })
        : (0, l.jsx)(nE.u, {
              title: O,
              body: M,
              asset: D,
              assetSize: 20,
              "aria-label": x,
              children: (0, l.jsxs)(R.D, {
                  className: n4.pc,
                  focusProps: { offset: 4 },
                  onClick: () => {
                      (s && (0, nw.S$)({ minimized: !1 }),
                          (0, nw.D$)({
                              target: { kind: nw.bB.CHANNEL, channelId: t, guildId: S?.id ?? null, messageId: null },
                              source: nU.B.MANUAL,
                              widgetType: eC.uss.TEXT_CHAT_V3,
                          }));
                  },
                  onContextMenu: _,
                  onMouseEnter: () => h(!0),
                  onMouseLeave: () => h(!1),
                  children: [
                      T,
                      (0, l.jsx)("div", {
                          className: n4.vT,
                          children: (0, l.jsx)(nJ.A, { selected: a, hovered: c, unread: C }),
                      }),
                  ],
              }),
          });
});
var n9 = n(966608),
    n7 = n(173346),
    ie = n(355622),
    it = n(596344),
    ii = n(576705),
    ir = n(203982),
    il = n(973196),
    is = n(727961);
function ia(e) {
    let t,
        n,
        i,
        r,
        s,
        a,
        { selectedChannelId: o } = e,
        d = (0, L.bG)([B.A], () => B.A.getChannel(o), [o]),
        u = (0, eY.A)(),
        c = (0, L.bG)(
            [A.A],
            () =>
                (function (e, t) {
                    if (null == e) return null;
                    let n = e.getGuildId();
                    return null == n ? null : (t.getGuild(n) ?? null);
                })(d, A.A),
            [d],
        ),
        h = (0, il.A)();
    return ((t = d?.id ?? null),
    (n = y.useRef(new Set())),
    (i = (0, L.bG)([it.A], () => (null != t ? it.A.getMessages(t) : null), [t])),
    (r = (0, L.bG)([ii.A], () => ii.A.can(eC.xBc.READ_MESSAGE_HISTORY, d), [d])),
    (s = i?.first() ?? null),
    (a = null != d && null == s && null != i && !i.loadingMore && !i.ready && !i.hasFetched && r),
    y.useEffect(() => {
        null == t || (!n.current.has(t) && a && (n.current.add(t), n9.A.fetchMessages({ channelId: t, limit: 50 })));
    }, [t, a]),
    y.useEffect(() => {
        if (null == o || h) return;
        let e = u.requestAnimationFrame(() => {
            ir._.dispatchToLastSubscribed(eC.jej.TEXTAREA_FOCUS, { channelId: o });
        });
        return () => u.cancelAnimationFrame(e);
    }, [o, u, h]),
    null != d)
        ? (0, l.jsx)("div", {
              className: is.Q,
              children: (0, l.jsx)("div", {
                  className: is.T,
                  children: (0, l.jsx)(n7.A, { channel: d, guild: c, chatInputType: ie.oU.OVERLAY }, d.id),
              }),
          })
        : null;
}
var io = n(722185);
function id(e) {
    let { dragStart: t, dragging: n } = e,
        [i, r] = (0, L.bG)([I.A], () => I.A.getSessionEntries(), [], nd.D),
        s = (0, L.bG)([I.A], () => I.A.getSelectedChannelId()),
        a = (0, L.bG)([I.A], () => I.A.getVoiceChatMinimized()),
        o = (0, L.bG)([B.A], () => (null != s ? (B.A.getChannel(s) ?? null) : null), [s]);
    y.useEffect(() => {
        null == s || (null == o && n5(s));
    }, [o, s]);
    let d = (0, L.bG)([A.A], () => nc(o, A.A), [o]),
        u = (0, L.bG)([E.A], () => E.A.getChannelId(), []),
        c = y.useMemo(() => (null == u || 0 === r ? i : i.filter((e) => e.channelId !== u)), [i, r, u]),
        h = (0, ee.Dk)(() => {
            let e = new Set();
            for (let t of (null != u && e.add(u), c)) e.add(t.channelId);
            return e;
        }, [c, u, r]),
        { shownUserIds: g, contentInventoryIds: p } = y.useMemo(
            () =>
                (function (e) {
                    let t = new Set(),
                        n = new Set();
                    for (let i of e) {
                        let e = B.A.getChannel(i) ?? null;
                        if (null != e) {
                            if (e.isDM()) {
                                let n = e.getRecipientId?.() ?? null;
                                null != n && t.add(n);
                                continue;
                            }
                            if (e.isMultiUserDM()) {
                                for (let n of e.recipients ?? []) t.add(n);
                                continue;
                            }
                            n.add(i);
                        }
                    }
                    return { shownUserIds: t, contentInventoryIds: n };
                })(h),
            [h],
        ),
        f = (0, ee.Dk)(() => g, [g]),
        x = (0, ee.Dk)(() => p, [p]);
    y.useEffect(() => {
        (0 !== f.size || 0 !== x.size) &&
            (0, ee.Y)(eC.uss.TEXT_CHAT_V3, {
                locked: S.default.isInstanceLocked(),
                shownUserIds: Array.from(f),
                liveUserIds: [],
                contentInventoryIds: Array.from(x),
            });
    }, [f, x]);
    let v = (0, L.bG)([ev.default], () => nu(o, ev.default)),
        j = (0, L.bG)(
            [ev.default, no.A],
            () => (null == o ? eb.intl.string(nF.default.uhJexs) : (0, ty.m1)(o, ev.default, no.A)),
            [o],
        ),
        C = (0, L.bG)(
            [B.A],
            () => {
                if (null != u && null != B.A.getChannel(u)) return !0;
                if (0 === r) return !1;
                for (let e of i) if (null != B.A.getChannel(e.channelId)) return !0;
                return !1;
            },
            [i, u, r],
        ),
        b = null != s && !(a && s === u);
    return C
        ? (0, l.jsxs)("div", {
              className: io.kL,
              children: [
                  (0, l.jsx)("nav", {
                      className: io.pz,
                      "aria-label": eb.intl.string(nF.default["2yFtJ1"]),
                      onMouseDown: (e) => {
                          0 === e.button && t(ek.P.MOVE, e.clientX, e.clientY);
                      },
                      children: (0, l.jsxs)(na.d_, {
                          children: [
                              null != u
                                  ? (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            (0, l.jsx)(
                                                n6,
                                                {
                                                    channelId: u,
                                                    selectedVoiceChannelId: u,
                                                    iconVariant: n8.CHANNEL_TYPE,
                                                },
                                                `tiv-${u}`,
                                            ),
                                            c.length > 0 ? (0, l.jsx)("hr", { className: io.mF }) : null,
                                        ],
                                    })
                                  : null,
                              c.map((e) =>
                                  (0, l.jsx)(n6, { channelId: e.channelId, selectedVoiceChannelId: u }, e.channelId),
                              ),
                          ],
                      }),
                  }),
                  b
                      ? (0, l.jsxs)("div", {
                            className: io.oM,
                            children: [
                                (0, l.jsx)(nq, { channel: o, user: v, guild: d, title: j, dragStart: t, dragging: n }),
                                (0, l.jsx)(ia, { selectedChannelId: s }),
                            ],
                        })
                      : null,
              ],
          })
        : (0, l.jsx)(Q.g, { emptyText: eb.intl.string(nF.default["xpv/t5"]), icon: m.ChatIcon });
}
let iu = y.memo(function (e) {
    let { locked: t, dragStart: n, dragging: i } = e;
    return t ? null : (0, l.jsx)(id, { dragStart: n, dragging: i });
});
var ic = n(175203),
    ih = n(163432),
    im = n(799808),
    ig = n(88525);
let ip = y.memo(function (e) {
        let { participant: t, channel: n, context: i } = e,
            r = t.user?.id;
        return (0, L.bG)([eI.Ay], () => null != t.user && null != i && null != n && eI.Ay.isLocalVideoDisabled(r, i), [
            r,
            t.user,
            i,
            n,
        ])
            ? null
            : (0, l.jsx)(ic.Ay, { ...e });
    }),
    ix = y.memo(function (e) {
        let {
                context: t = t0.x.DEFAULT,
                participants: i,
                locked: r,
                channel: s,
                width: a,
                height: o,
                shouldDisplay: d,
            } = e,
            u = y.useCallback(
                (e, i) => {
                    let r = e.user;
                    ((0, ee.YX)(eC.uss.VIDEO, { type: ee.Z5.CAMERA, value: ee.IP.SETTINGS_OPENED, userId: r?.id }),
                        (0, g.L3)(i, async () => {
                            let { default: e } = await Promise.all([
                                n.e(463317),
                                n.e(926132),
                                n.e(893190),
                                n.e(146652),
                                n.e(189673),
                                n.e(797558),
                                n.e(576432),
                                n.e(451162),
                                n.e(242204),
                                n.e(495861),
                                n.e(470314),
                                n.e(404524),
                                n.e(654148),
                                n.e(580589),
                            ]).then(n.bind(n, 588860));
                            return (n) =>
                                (0, l.jsx)(e, {
                                    ...n,
                                    user: r,
                                    mediaEngineContext: t,
                                    onWatchStream: () => {
                                        (0, ee.YX)(eC.uss.VIDEO, {
                                            type: ee.Z5.GO_LIVE,
                                            value: ee.IP.ENABLED,
                                            userId: r?.id,
                                        });
                                    },
                                });
                        }));
                },
                [t],
            ),
            c = (0, ee.Dk)(() => new Set(i.map((e) => e.user?.id)), [i]);
        y.useEffect(() => {
            d &&
                (0, ee.Y)(eC.uss.VIDEO, {
                    locked: S.default.isInstanceLocked(),
                    shownUserIds: Array.from(c),
                    liveUserIds: Array.from(c),
                    contentInventoryIds: [],
                });
        }, [c, d]);
        let h = y.useMemo(() => ({ width: a, height: o }), [a, o]);
        return (0, l.jsx)(l.Fragment, {
            children: i.map((e) =>
                (0, l.jsx)(
                    ip,
                    {
                        participant: e,
                        width: a,
                        className: ig.Vs,
                        containerStyle: h,
                        fit: eA.$.COVER,
                        channel: s,
                        popoutType: em.N.OVERLAY,
                        inCall: !0,
                        noBorder: !0,
                        onContextMenu: r ? void 0 : u,
                        forceIdle: r,
                        paused: !d,
                        context: t,
                    },
                    e.id,
                ),
            ),
        });
    }),
    iA = y.memo(function (e) {
        let {
                context: t = t0.x.DEFAULT,
                participants: n,
                participantsVersion: i,
                locked: r,
                widget: a,
                channel: o,
                width: d,
                height: u,
                showEmpty: c = !0,
                containerRef: h,
            } = e,
            m = "boolean" != typeof a.meta.horizontal || a.meta.horizontal,
            g = n.length > 0 && null != t && null != o && (!r || a.pinned);
        y.useEffect(() => {
            (0, im.j_)({ locked: r, pinned: a.pinned, widget: a.type, isPreviewingInGame: !1 }, g);
        }, [r, a, g]);
        let p = y.useMemo(() => ({ opacity: a.opacity }), [a.opacity]),
            f = y.useMemo(() => b()({ [ig.wb]: !0, [ig.Vd]: !m, [ig.R]: !g && r }), [m, g, r]);
        return 0 !== n.length || r
            ? null == o
                ? null
                : (0, l.jsx)("div", {
                      ref: h,
                      className: f,
                      style: p,
                      children: (0, l.jsx)(ix, {
                          context: t,
                          participants: n,
                          locked: r,
                          channel: o,
                          width: d,
                          height: u,
                          shouldDisplay: g,
                          participantsVersion: i,
                      }),
                  })
            : c
              ? (0, l.jsx)("div", {
                    ref: h,
                    children: (0, l.jsx)(Q.g, {
                        emptyText: eb.intl.string(eb.t.aTiM42),
                        icon: s.VideoIcon,
                        absolute: !0,
                    }),
                })
              : null;
    }),
    iE = (e) => {
        let { widget: t, computedSize: n, borderWidth: i, padding: r, containerSpecs: l } = e;
        if (!(0, eF.cv)(t)) return n;
        let s = "boolean" != typeof t.meta.horizontal || t.meta.horizontal,
            a = 2 * i + 2 * r;
        return (function (e, t) {
            let { maxWidth: n, maxHeight: i } = t;
            return { width: Math.max(0, Math.min(e.width, n)), height: Math.max(0, Math.min(e.height, i)) };
        })(
            s
                ? { width: Math.max(n.width, 192), height: Math.min(n.height, 240 + a) }
                : { height: Math.max(n.height, 192), width: Math.min(n.width, 240 + a) },
            { maxWidth: 0.75 * l.maxX, maxHeight: 0.75 * l.maxY },
        );
    };
function iS(e) {
    let t = (0, L.bG)([K.Ay, B.A], () => B.A.getChannel(K.Ay.getVoiceChannelId())),
        n = 2 * e.padding + 2 * e.borderWidth,
        i = t?.id,
        [r, s] = (0, L.bG)(
            [Y.A],
            () => (null == i ? [[], 0] : [Y.A.getVideoParticipants(i), Y.A.getParticipantsVersion(i)]),
            [i],
            nd.D,
        ),
        a = "boolean" != typeof e.widget.meta.horizontal || e.widget.meta.horizontal,
        { width: o = e.width - n, height: d = e.height - n, ref: u } = (0, eM.Ay)(e.locked, e.widget.pinned),
        { participantTileWidth: c, visibleParticipants: h } = (0, ih.i)(a ? o : d, r, {
            tileWidth: 192,
            tileMinWidth: 120,
            tileMargin: 4,
            limit: 8,
            cropSelfVideo: !0,
            version: s,
        }),
        m = (0, L.bG)([W.A], () => W.A.getWindowState(e3.f)),
        g = {
            id: e.widget.id,
            containerSize: { containerHeight: d, containerWidth: o },
            sizeOffset: n,
            padding: e.padding,
            borderWidth: e.borderWidth,
            containerSpecs: { maxX: m?.width ?? e.width - n, maxY: m?.height ?? e.height - n, minX: 0, minY: 0 },
            widget: e.widget,
            orientedPosition: { top: 0, left: 0, bottom: m?.height ?? e.height, right: m?.width ?? e.width },
        };
    return (
        !(function (e) {
            let { horizontal: t, widget: n, widgetLayoutSpecs: i } = e,
                r = {
                    id: n.id,
                    size: n.size,
                    containerWidth: i.containerSize.containerWidth,
                    containerHeight: i.containerSize.containerHeight,
                    widget: n,
                    widgetLayoutSpecs: i,
                },
                l = y.useRef(r);
            (y.useLayoutEffect(() => {
                l.current = r;
            }),
                y.useLayoutEffect(() => {
                    let {
                        size: e,
                        id: n,
                        containerWidth: i,
                        containerHeight: r,
                        widget: s,
                        widgetLayoutSpecs: a,
                    } = l.current;
                    if (!((t && e.height > e.width) || (!t && e.width > e.height))) return;
                    let { width: o, height: d } = iE({
                        ...a,
                        widget: s,
                        operation: ek.P.RESIZE_NORTH,
                        computedSize: { width: r, height: i },
                        originSize: { width: r, height: i },
                    });
                    (0, eu.Ju)({ widgetId: n, size: { fixed: !0, width: o, height: d } });
                }, [t]));
        })({ horizontal: a, widget: e.widget, widgetLayoutSpecs: g }),
        (0, l.jsx)(iA, {
            ...e,
            channel: t,
            participants: h,
            participantsVersion: s,
            width: a ? c : (o ?? e.width),
            height: a ? (d ?? e.height) : c,
            containerRef: u,
        })
    );
}
var iI = n(502812),
    iv = n(968898),
    ij = n(490342),
    iy = n(657391),
    iC = n(481484),
    ib = n(408454);
function iT(e) {
    let { applicationId: t, projectId: n, onClose: i } = e,
        r = (0, iy.A)({ applicationId: t, projectId: n, entryPoint: "overlay", location: "ConjureOverlayMoreButton" });
    return (0, l.jsx)(t_.W, {
        "data-menu-migrated": !0,
        navId: "conjure-overlay-widget-context-menu",
        onClose: i,
        onSelect: void 0,
        "aria-label": eb.intl.string(eb.t["UKOtz+"]),
        children: null != r ? (0, l.jsx)(tw.rX, { children: r }) : null,
    });
}
function i_(e) {
    let { applicationId: t } = e,
        n = (0, iC.A)(),
        i = y.useRef(null),
        r = (0, L.bG)([p.A], () => p.A.getProject(t)?.id ?? null, [t]),
        s = (0, ij.h)({
            applicationId: t,
            projectId: r,
            shouldFetch: !n && null != r,
            location: "ConjureOverlayMoreButton",
        });
    if (n || null == s) return null;
    let a = eb.intl.string(eb.t["UKOtz+"]);
    return (0, l.jsx)(th.Y, {
        targetElementRef: i,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsx)(iT, { applicationId: t, projectId: r, onClose: n });
        },
        children: (e) =>
            (0, l.jsx)(ei.m, {
                text: a,
                "aria-label": a,
                asContainer: !0,
                children: (0, l.jsx)(R.D, {
                    ...e,
                    innerRef: i,
                    "aria-label": a,
                    className: ib.x6,
                    children: (0, l.jsx)(ea.MoreHorizontalIcon, {
                        size: "xxs",
                        color: nx.A.colors.INTERACTIVE_TEXT_ACTIVE,
                    }),
                }),
            }),
    });
}
var iw = n(663417),
    iN = n(329921),
    iR = n(828936),
    iO = n(625180),
    iM = n(91242),
    iD = n(165610),
    iz = n(215380),
    ik = n(697252);
function iP(e) {
    let { applicationId: t } = e,
        n = (0, iC.A)(),
        i = (0, iD.VA)(t, iD.ZN),
        { launched: r, refreshing: s } = (0, L.cf)(
            [iM.A],
            () => {
                let e = iM.A.getFrame(i),
                    t = (0, iD.x1)(e) && (0, iD.zB)(e) === e3.f;
                return { launched: t, refreshing: t && e.data.proxyTicketRefreshing };
            },
            [i],
        ),
        a = (0, iR.l)(i);
    if (n || !r) return null;
    let o = eb.intl.string(a ? iz.default.Hvyhm9 : iz.default.GDbtb6);
    return (0, l.jsx)(ei.m, {
        text: o,
        "aria-label": o,
        asContainer: !0,
        children: (0, l.jsxs)(R.D, {
            "aria-label": o,
            "aria-disabled": s,
            className: b()(ib.x6, ik.x),
            onClick: () => {
                s || iO.A.refreshProxyTicket(i, { refresh: !0 });
            },
            children: [
                (0, l.jsx)(iw.RefreshIcon, { size: "xxs", color: nx.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                a && (0, l.jsx)(iN.N, { className: ik.f, size: "sm", variant: "notification" }),
            ],
        }),
    });
}
var iV = n(39623),
    iL = n(952270),
    iG = n(955639),
    iU = n(679737),
    iF = n(932183),
    iY = n(37595),
    iH = n(442331),
    iW = n(787763);
let iZ = [...iY.g, p.A, iG.A, iH.A];
function iX(e, t) {
    let n = (0, iY.V)(),
        i = (0, iF.s)(e),
        r = iG.A.getOverride(e, n);
    return {
        game: n,
        shownInGame: (0, iU.b8)({ pinned: t, targeting: i, game: n, override: r }),
        shownByDefault: (0, iU.b8)({ pinned: t, targeting: i, game: n, override: null }),
        hasOverride: null != r,
    };
}
function iB(e, t) {
    return e.hasGame === t.hasGame && e.shownInGame === t.shownInGame && e.hasOverride === t.hasOverride;
}
function iq(e) {
    let { applicationId: t, pinned: n } = e,
        i = (0, iC.A)(),
        r = (0, L.bG)(
            [iW.Ay, tQ.A, iG.A, p.A, iH.A],
            () => {
                let e = (0, iY.V)(iW.Ay, tQ.A),
                    i = (0, iF.s)(t, p.A, iH.A),
                    r = iG.A.getOverride(t, e);
                return {
                    hasGame: null != e,
                    shownInGame: (0, iU.b8)({ pinned: n, targeting: i, game: e, override: r }),
                    hasOverride: null != r,
                };
            },
            [t, n],
            iB,
        );
    if (i || !r.hasGame) return null;
    let s = eb.intl.string(
            r.hasOverride ? iz.default.IigTLE : r.shownInGame ? iz.default["+E+hQR"] : iz.default.CEYbWc,
        ),
        a = r.shownInGame ? iV.EyeIcon : iL.EyeSlashIcon;
    return (0, l.jsx)(ei.m, {
        text: s,
        "aria-label": s,
        asContainer: !0,
        children: (0, l.jsx)(R.D, {
            "aria-label": s,
            className: b()(ib.x6, r.hasOverride && ib.vu),
            onClick: () =>
                (function (e, t) {
                    let { game: n, shownByDefault: i, hasOverride: r } = iX(e, t);
                    null != n &&
                        n1.h.dispatch({
                            type: "CONJURE_OVERLAY_SESSION_OVERRIDE_SET",
                            applicationId: e,
                            sessionKey: (0, iG.m)(n),
                            pid: n.pid,
                            override: r ? null : i ? "hide" : "show",
                        });
                })(t, n),
            children: (0, l.jsx)(a, {
                size: "xxs",
                color: r.hasOverride ? nx.A.colors.BACKGROUND_BRAND : nx.A.colors.INTERACTIVE_TEXT_ACTIVE,
            }),
        }),
    });
}
var iK = n(378859),
    iJ = n(269094),
    iQ = n(206600),
    i$ = n(885574),
    i0 = n(738188),
    i1 = n(192308),
    i3 = n(998979),
    i2 = n(276983),
    i5 = n(908276);
let i4 = {};
class i8 extends L.Ay.Store {
    static displayName = "ConjureOverlayFrameStateStore";
    getState(e) {
        return i4[e] ?? "loading";
    }
}
let i6 = new i8(n1.h, {
    CONJURE_OVERLAY_FRAME_STATE_SET: function (e) {
        let { applicationId: t, state: n } = e;
        if ((i4[t] ?? null) === n) return !1;
        if (null == n) {
            let { [t]: e, ...n } = i4;
            i4 = n;
            return;
        }
        i4 = { ...i4, [t]: n };
    },
});
var i9 = n(260498),
    i7 = n(743082),
    re = n(395771),
    rt = n(207228),
    rn = n(760751),
    ri = n(365010);
let rr = {
        loading: [iz.default.Byq40w, iz.default["1G9dze"]],
        widget_error: [iz.default["r/q2ZV"], iz.default["+zyAZG"]],
        settings_failed: [iz.default["r/q2ZV"], iz.default.sruCpA],
        capture_unsupported: [iz.default.VbHWcJ, iz.default.lEHEE0],
        capture_permission_denied: [iz.default.C50P6S, iz.default.gtSpnM],
        capture_permission_needed: [iz.default.QEWLxM, iz.default.V4JE4O],
        game_not_detected: [iz.default["nE+IU9"], iz.default.gasAgy],
        game_unrecognized: [iz.default.ugCzav, iz.default.yNdjCb],
        game_not_targeted: [iz.default.HeyO5h, iz.default.SeFhTU],
        capture_failed: [iz.default.q1uPES, iz.default.lAZ5NF],
        update_available: [iz.default.UKYaC0, iz.default["/7e8gv"]],
    },
    rl = {
        loading: i$.CircleInformationIcon,
        widget_error: i0.WarningIcon,
        settings_failed: i0.WarningIcon,
        capture_unsupported: i0.WarningIcon,
        capture_permission_denied: i0.WarningIcon,
        capture_permission_needed: i0.WarningIcon,
        game_not_detected: i0.WarningIcon,
        game_unrecognized: i0.WarningIcon,
        game_not_targeted: i$.CircleInformationIcon,
        capture_failed: i0.WarningIcon,
        update_available: iw.RefreshIcon,
    };
function rs(e, t) {
    return e.status === t.status && e.gameName === t.gameName && e.targetedGames === t.targetedGames;
}
function ra(e) {
    let { applicationId: t } = e,
        n = (0, iC.A)(),
        i = (0, iD.VA)(t, iD.ZN),
        r = (0, iR.l)(i),
        {
            status: s,
            gameName: a,
            targetedGames: o,
        } = (0, L.bG)(
            [iW.Ay, tQ.A, i6, p.A, iG.A, i3.A, re.A, iH.A, rn.A],
            () => {
                let e = (0, iY.V)(iW.Ay, tQ.A),
                    n = i3.A.getDecision(t, "screen_capture"),
                    i = re.A.getFailure(t),
                    l = (0, iF.s)(t, p.A, iH.A),
                    s = (function (e) {
                        let {
                            frameState: t,
                            usesCapture: n,
                            captureSupported: i,
                            permission: r,
                            targeting: l,
                            game: s,
                            override: a,
                            captureFailure: o,
                            updateAvailable: d = !1,
                        } = e;
                        if ("error" === t) return "widget_error";
                        if ("loading" === t) return "loading";
                        if (l?.mode === "pending" && "show" !== a)
                            return !0 === l.failed ? "settings_failed" : "loading";
                        let u = null != l && "specific" === l.mode;
                        if (!n && !u) return d ? "update_available" : null;
                        if (n) {
                            if (!i) return "capture_unsupported";
                            if ("denied" === r) return "capture_permission_denied";
                            if (null == r) return "capture_permission_needed";
                        }
                        if (null == s) return "game_not_detected";
                        if ("show" !== a) {
                            let e = (0, iU.u8)(l, s);
                            if ("unrecognized" === e) return "game_unrecognized";
                            if ("no_match" === e) return "game_not_targeted";
                        }
                        return n && "hide" !== a && null != o ? "capture_failed" : d ? "update_available" : null;
                    })({
                        frameState: i6.getState(t),
                        usesCapture: null != n || null != i || re.A.hasRequested(t),
                        captureSupported: (0, i2.yG)("screen_capture") && (0, rt.y8)(),
                        permission: n,
                        targeting: l,
                        game: e,
                        override: iG.A.getOverride(t, e),
                        captureFailure: i,
                        updateAvailable: r,
                    }),
                    a =
                        "game_not_targeted" === s && null != l
                            ? (function (e, t, n) {
                                  let i = e.filter((e) => null != e && "" !== e.trim());
                                  if (0 === i.length) return null;
                                  let r = i.length > 3 ? [...i.slice(0, 3), t(i.length - 3)] : i;
                                  return new Intl.ListFormat(n, { type: "conjunction" }).format(r);
                              })(
                                  l.application_ids.map((e) => rn.A.getDetectableGame(e)?.name),
                                  (e) => eb.intl.formatToPlainString(iz.default["VFY/kC"], { count: e }),
                                  eb.intl.currentLocale,
                              )
                            : null;
                return { status: s, gameName: e?.name ?? null, targetedGames: a };
            },
            [t, r],
            rs,
        ),
        d = (0, L.bG)([p.A], () => p.A.getProject(t)?.name, [t]),
        u = (0, L.bG)([p.A], () => p.A.getProject(t)?.id, [t]),
        c = (0, L.bG)(
            [p.A, i9.Ay],
            () => {
                let e = p.A.getProject(t),
                    n = null != e ? (i9.Ay.getProject(e.id) ?? e) : null;
                return null != n && (0, i9.jf)(n);
            },
            [t],
        );
    if (n || null == s) return null;
    let [h, m] = rr[s],
        g = {
            appName: null != d && "" !== d ? d : eb.intl.string(iz.default.nXsF71),
            gameName: a ?? eb.intl.string(iz.default.RkGT9E),
        },
        f = eb.intl.formatToPlainString(h, g),
        x =
            "game_not_targeted" === s
                ? null != o
                    ? eb.intl.formatToPlainString(c ? iz.default.SeFhTU : iz.default["6C2bgU"], { games: o })
                    : eb.intl.string(c ? iz.default["8vxkbb"] : iz.default.rd2xXE)
                : eb.intl.formatToPlainString(m, g),
        A = rl[s],
        E =
            "capture_permission_needed" === s || "capture_permission_denied" === s
                ? {
                      text: eb.intl.string(iz.default.bGDxnW),
                      variant: "primary",
                      onClick: () => {
                          var e;
                          return (
                              (e = g.appName),
                              void ("denied" === i3.A.getDecision(t, "screen_capture") &&
                                  n1.h.dispatch({
                                      type: "CONJURE_DEVICE_PERMISSIONS_RESET",
                                      applicationId: t,
                                      permissions: ["screen_capture"],
                                  }),
                              (0, i5.Ay)({
                                  applicationId: t,
                                  appName: e,
                                  iframeId: null,
                                  permissions: ["screen_capture"],
                                  modalContextKey: (0, i1.TI)(eC.BRT.OVERLAY),
                              }))
                          );
                      },
                  }
                : "settings_failed" === s && null != u
                  ? { text: eb.intl.string(iz.default.o9LC3H), variant: "secondary", onClick: () => (0, i7.fD)(u) }
                  : "update_available" === s
                    ? {
                          text: eb.intl.string(iz.default["9091U0"]),
                          variant: "primary",
                          onClick: () => iO.A.refreshProxyTicket(i, { refresh: !0 }),
                      }
                    : "game_unrecognized" === s || "game_not_targeted" === s
                      ? {
                            text: eb.intl.string(iz.default.P9lk1I),
                            variant: "secondary",
                            onClick: () => {
                                let e;
                                null != (e = (0, iY.V)()) &&
                                    n1.h.dispatch({
                                        type: "CONJURE_OVERLAY_SESSION_OVERRIDE_SET",
                                        applicationId: t,
                                        sessionKey: (0, iG.m)(e),
                                        pid: e.pid,
                                        override: "show",
                                    });
                            },
                        }
                      : null;
    return (0, l.jsxs)("div", {
        className: b()(ri.M0, "game_not_targeted" === s || "loading" === s ? ri.pq : ri.$e),
        role: "status",
        "data-conjure-overlay-status": s,
        children: [
            (0, l.jsx)(A, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, l.jsx)(ei.m, {
                text: x,
                "aria-label": x,
                asContainer: !0,
                children: (0, l.jsx)("div", {
                    className: ri.iU,
                    children: (0, l.jsx)(O.E, { variant: "body-xs/medium", color: "none", lineClamp: 1, children: f }),
                }),
            }),
            null != E ? (0, l.jsx)(el.$, { size: "sm", variant: E.variant, text: E.text, onClick: E.onClick }) : null,
        ],
    });
}
var ro = n(155037),
    rd = n(197921);
function ru(e) {
    let { applicationId: t } = e,
        n = (0, iQ.A)({ applicationId: t, surface: iD.ZN, hostWindowKey: e3.f });
    y.useEffect(() => () => (0, ro.G)(t), [t]);
    let i =
        n.state === iQ.n.Launched && n.frame.data.proxyTicketRefreshing
            ? "loading"
            : (function (e) {
                  switch (e) {
                      case iQ.n.Launched:
                      case iQ.n.RenderingElsewhere:
                          return "ready";
                      case iQ.n.NoApplication:
                      case iQ.n.DoesNotSupportSurface:
                      case iQ.n.Error:
                          return "error";
                      default:
                          return "loading";
                  }
              })(n.state);
    switch (
        (y.useEffect(() => {
            n1.h.dispatch({ type: "CONJURE_OVERLAY_FRAME_STATE_SET", applicationId: t, state: i });
        }, [t, i]),
        y.useEffect(
            () => () => {
                n1.h.dispatch({ type: "CONJURE_OVERLAY_FRAME_STATE_SET", applicationId: t, state: null });
            },
            [t],
        ),
        n.state)
    ) {
        case iQ.n.Launched:
            if (n.frame.data.proxyTicketRefreshing) return (0, l.jsx)(iK.j, {});
            return (0, l.jsx)(iJ.A, { frame: n.frame, application: n.application, className: rd.Gt });
        case iQ.n.RenderingElsewhere:
            return (0, l.jsx)(iK.A, { description: eb.intl.string(eb.t["2KIDX+"]) });
        case iQ.n.NoApplication:
            return (0, l.jsx)(iK.A, { description: eb.intl.string(iz.default["/YOSiU"]) });
        case iQ.n.DoesNotSupportSurface:
            return (0, l.jsx)(iK.A, { description: eb.intl.string(iz.default.Y1JOTm) });
        case iQ.n.Error:
            return (0, l.jsx)(iK.A, { heading: eb.intl.string(eb.t.VquUff), error: eb.intl.string(eb.t["Sd9D/R"]) });
        case iQ.n.AwaitingLaunch:
        case iQ.n.Loading:
            return (0, l.jsx)(iK.j, {});
        default:
            return null;
    }
}
let rc = y.memo(function (e) {
    let { applicationId: t, locked: n, dragging: i, dragStart: r } = e,
        s = y.useCallback(
            (e) => {
                n || 0 !== e.button || r(ek.P.MOVE, e.clientX, e.clientY);
            },
            [n, r],
        );
    return (0, l.jsxs)("div", {
        className: rd.kL,
        children: [
            (0, l.jsx)("div", {
                "aria-hidden": !0,
                className: b()(rd.p$, { [rd.cB]: i, [rd.xt]: n }),
                onMouseDown: s,
                children: (0, l.jsx)("div", { className: rd.Ub }),
            }),
            (0, l.jsx)(ra, { applicationId: t }),
            (0, l.jsx)("div", {
                className: b()(rd.ru, { [rd.po]: n || i }),
                children: (0, l.jsx)(ru, { applicationId: t }),
            }),
        ],
    });
});
function rh(e) {
    let { applicationId: t } = e,
        n = (0, L.bG)([p.A], () => p.A.getProject(t)?.name, [t]);
    return (0, l.jsx)(iv.Pl, { children: null != n && "" !== n ? n : eb.intl.string(iz.default.nXsF71) });
}
function rm(e, t) {
    return null != e && Number.isFinite(e) ? e : t;
}
var rg = n(312130);
n(321073);
var rp = n(232554),
    rf = n(592598),
    rx = n(376113),
    rA = n(57019),
    rE = n(348639),
    rS = n(672396),
    rI = n(942833);
let rv = [];
function rj(e) {
    return e.notification.id;
}
function ry(e, t, n, i) {
    let { index: r, notification: s, locked: a, pinned: o } = t;
    return (0, l.jsx)(rx.A, { index: r, notification: s, locked: a, pinned: o, transitionState: n, cleanUp: i }, e);
}
function rC(e) {
    return (0, l.jsx)("div", { className: rI.k, children: e });
}
let rb = y.memo(function (e) {
    let { locked: t, pinned: n, showEmpty: i = !0 } = e,
        r = (0, L.bG)(
            [rE.default, rf.A],
            () => {
                if (rf.A.isNotificationDisabled(rS.KS.TextChat)) return rv;
                let e = [],
                    i = 0;
                for (let r of rE.default.getNotifications()) {
                    if (i > 4) break;
                    (!t || r.status !== eC.yFH.TIMED_OUT) &&
                        (e.push({ index: i, locked: t, pinned: n, notification: r }), i++);
                }
                return e;
            },
            [t, n],
            t$.oQ,
        ),
        s = y.useState(() => new rA.Fn(t))[0];
    return (y.useLayoutEffect(() => s.updateState(r, t)),
    y.useLayoutEffect(() => (s.initialize((0, eY.b)()), () => s.cleanUp()), [s]),
    0 !== r.length || t)
        ? (0, l.jsx)(rA.Gt.Provider, {
              value: s,
              children: (0, l.jsx)(rp.F, { items: r, renderItem: ry, getItemKey: rj, wrapChildren: rC }),
          })
        : i
          ? t
              ? null
              : (0, l.jsx)(Q.g, { emptyText: eb.intl.string(eb.t.O1Nbjq), icon: u.BellIcon, absolute: !0 })
          : null;
});
var rT = n(664490);
let r_ = {
    [eC.uss.VIDEO]: {
        label: () => eb.intl.string(eb.t.UPvOia),
        description: () => eb.intl.string(nF.default.gMKjra),
        icon: s.VideoIcon,
        hideableInStreamerMode: !0,
        renderWidget(e) {
            let { widget: t, locked: n, size: i, padding: r, borderWidth: s, showEmpty: a } = e;
            return (0, eF.cv)(t)
                ? (0, l.jsx)(iS, {
                      id: t.id,
                      locked: n,
                      widget: t,
                      height: "auto" === i.height ? 0 : i.height - 2 * r - 2 * s,
                      width: "auto" === i.width ? 0 : i.width - 2 * r - 2 * s,
                      showEmpty: a,
                      padding: r,
                      borderWidth: s,
                  })
                : null;
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(eb.t.UPvOia) }),
        renderButtons: (e) =>
            (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(iv.CS, {
                        onClick: (t) => {
                            (0, eF.cv)(e) &&
                                (0, g.L3)(t, async () => {
                                    let { default: t } = await Promise.all([
                                        n.e(700792),
                                        n.e(552172),
                                        n.e(955630),
                                        n.e(478238),
                                    ]).then(n.bind(n, 440173));
                                    return (n) => (0, l.jsx)(t, { ...n, widget: e });
                                });
                        },
                    }),
                    (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
                ],
            }),
        resizeValidation: iE,
    },
    [eC.uss.VOICE_V3]: {
        label: () => eb.intl.string(eb.t.nFv3Gb),
        description: () => eb.intl.string(nF.default["/Q8h0W"]),
        icon: a.VoiceNormalIcon,
        hideableInStreamerMode: !0,
        renderWidget(e) {
            let { widget: t, anchorLeft: n, locked: i, showEmpty: r } = e;
            return (0, eF.ZO)(t)
                ? (0, l.jsx)(iI.Ay, {
                      anchorLeft: n,
                      id: t.id,
                      locked: i,
                      pinned: t.pinned,
                      widget: eC.uss.VOICE_V3,
                      maxDisplayedVoiceStates: t.meta.voiceStatesMaxShown ?? 8,
                      isPreviewingInGame: !1,
                      showEmpty: r,
                  })
                : null;
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(eb.t.nFv3Gb) }),
        renderButtons: (e) =>
            (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(iv.CS, {
                        onClick: (e) => {
                            (0, g.L3)(e, async () => {
                                let { default: e } = await n.e(234901).then(n.bind(n, 51444));
                                return (t) => (0, l.jsx)(e, { ...t });
                            });
                        },
                    }),
                    (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
                ],
            }),
    },
    [eC.uss.CLICK_ZONE_DEBUG]: {
        renderWidget(e) {
            let { widget: t, locked: n } = e;
            return (0, l.jsx)(P, { id: t.id, locked: n, pinned: t.pinned });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: "Click Zone Tester" }),
        renderButtons: (e) =>
            (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(iv.CS, {
                        onClick: (e) => {
                            (0, g.L3)(e, async () => {
                                let { default: e } = await n.e(249170).then(n.bind(n, 508457));
                                return (t) => (0, l.jsx)(e, { ...t });
                            });
                        },
                    }),
                    (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
                ],
            }),
    },
    [eC.uss.PERFORMANCE_DEBUG]: {
        renderWidget(e) {
            let { widget: t, locked: n, anchorLeft: i } = e;
            return (0, l.jsx)(te, { id: t.id, anchorLeft: i, locked: n, pinned: t.pinned });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: "Overlay Performance" }),
        renderButtons: (e) => (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
    },
    [eC.uss.GO_LIVE]: {
        label: () => eb.intl.string(eb.t["386XRo"]),
        description: () => eb.intl.string(nF.default["3YHC/8"]),
        icon: o.ScreenIcon,
        hideableInStreamerMode: !0,
        renderWidget(e) {
            let {
                widget: t,
                locked: n,
                size: i,
                dragStart: r,
                anchorTop: s,
                anchorLeft: a,
                showEmpty: o,
                padding: d,
                borderWidth: u,
            } = e;
            return (0, eF.dO)(t)
                ? (0, l.jsx)(e5, {
                      id: t.id,
                      locked: n,
                      pinned: t.pinned,
                      opacity: t.opacity,
                      size: i,
                      anchorTop: s,
                      anchorLeft: a,
                      widget: t,
                      isPreviewingInGame: !1,
                      dragStart: r,
                      horizontal: t.meta.horizontal ?? !1,
                      padding: d,
                      borderWidth: u,
                      showEmpty: o,
                  })
                : null;
        },
        renderTitle: (e) => (0, l.jsx)(iv.we, { widgetId: e.id, children: eb.intl.string(eb.t["386XRo"]) }),
        renderButtons: (e) =>
            (0, eF.dO)(e)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)(iv.CS, {
                              onClick: (t) => {
                                  (0, eF.dO)(e) &&
                                      (0, g.L3)(t, async () => {
                                          let { default: t } = await Promise.all([n.e(955630), n.e(421289)]).then(
                                              n.bind(n, 543824),
                                          );
                                          return (n) => (0, l.jsx)(t, { ...n, widget: e });
                                      });
                              },
                          }),
                          (0, l.jsx)(iv.GQ, { widgetId: e.id, showAllStreams: e.meta.showAllStreams ?? !0 }),
                          (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
                      ],
                  })
                : null,
        resizeValidation: eQ,
    },
    [eC.uss.QUICK_ACTIONS]: {
        label: () => eb.intl.string((0, f.dU)(nF.default["77gmRL"], rT.default["EAim+I"])),
        description: () => eb.intl.string(nF.default.Ce6Xe8),
        icon: d.MicrophoneIcon,
        renderWidget(e) {
            let { locked: t, interactiveWhenLocked: n } = e;
            return (0, l.jsx)(ns, { locked: t, interactiveWhenLocked: n });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(nF.default["77gmRL"]) }),
        renderButtons: (e) => (0, l.jsx)(iv.ZY, { id: e.id, interactiveWhenLocked: e.interactiveWhenLocked }),
        supportsInteractionWhenLocked: !0,
        inGameVisibility: {
            stores: [S.default],
            isShownInGame: (e) => e.interactiveWhenLocked && !S.default.disableClickableRegions,
        },
    },
    [eC.uss.NOTIFICATIONS]: {
        label: () => eb.intl.string(eb.t.gnKWdS),
        description: () => eb.intl.string(nF.default.IkPPzO),
        icon: u.BellIcon,
        renderWidget(e) {
            let { locked: t, showEmpty: n, widget: i } = e;
            return (0, l.jsx)(rb, { pinned: i.pinned, locked: t, showEmpty: n });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(eb.t.gnKWdS) }),
        renderButtons: (e) =>
            (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(iv.CS, {
                        onClick: (e) => {
                            (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([n.e(903820), n.e(751607)]).then(
                                    n.bind(n, 320490),
                                );
                                return (t) => (0, l.jsx)(e, { ...t });
                            });
                        },
                    }),
                    (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
                ],
            }),
    },
    [eC.uss.ACTIVITY]: {
        label: () => eb.intl.string(eb.t["6gwSFY"]),
        description: () => eb.intl.string(nF.default["5rYO+E"]),
        icon: c.GameControllerIcon,
        renderWidget(e) {
            let { locked: t } = e;
            return (0, l.jsx)(j.Ay, { locked: t });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(eb.t["6gwSFY"]) }),
        renderButtons: () => null,
        predicate: () => !(0, v.NI)("WidgetRenderConfig").hasFriendList,
    },
    [eC.uss.FRIENDS]: {
        label: () => eb.intl.string(eb.t.TdEu5X),
        description: () => eb.intl.string(nF.default.GzNICm),
        icon: h.FriendsIcon,
        hideableInStreamerMode: !0,
        renderWidget(e) {
            let { locked: t } = e;
            return (0, l.jsx)(V.A, { locked: t });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(eb.t.TdEu5X) }),
        renderButtons: () => null,
        predicate: () => (0, v.NI)("WidgetRenderConfig").hasFriendList,
    },
    [eC.uss.TEXT_CHAT_V3]: {
        label: () => eb.intl.string(eb.t["/VQax8"]),
        description: () => eb.intl.string(nF.default.odKfRO),
        icon: m.ChatIcon,
        hideableInStreamerMode: !0,
        renderWidget(e) {
            let { locked: t, dragStart: n, dragging: i } = e;
            return (0, l.jsx)(iu, { locked: t, dragStart: n, dragging: i });
        },
        renderTitle: () => (0, l.jsx)(iv.Pl, { children: eb.intl.string(eb.t["/VQax8"]) }),
        renderButtons: () => null,
        predicate: () => (0, v.NI)("WidgetRenderConfig").hasChat,
        containerRenderGate: {
            stores: [E.A, I.A],
            shouldRender(e) {
                let { locked: t } = e;
                if (t) return !1;
                let n = E.A.getChannelId() ?? null,
                    [i] = I.A.getSessionEntries(),
                    r = i.length > 0;
                return null != n || r;
            },
        },
    },
    [eC.uss.CONJURE]: {
        label: () => eb.intl.string(iz.default.IbNaU4),
        hideableInStreamerMode: !0,
        renderWidget(e) {
            let { widget: t, locked: n, dragging: i, dragStart: r } = e;
            return (0, eF.Du)(t)
                ? (0, l.jsx)(rc, { applicationId: t.meta.applicationId, locked: n, dragging: i, dragStart: r })
                : null;
        },
        renderTitle: (e) => ((0, eF.Du)(e) ? (0, l.jsx)(rh, { applicationId: e.meta.applicationId }) : null),
        renderButtons: (e) =>
            (0, eF.Du)(e)
                ? (0, l.jsxs)(l.Fragment, {
                      children: [
                          (0, l.jsx)(iP, { applicationId: e.meta.applicationId }),
                          (0, l.jsx)(iq, { applicationId: e.meta.applicationId, pinned: e.pinned }),
                          (0, l.jsx)(i_, { applicationId: e.meta.applicationId }),
                          (0, l.jsx)(iv.O0, { id: e.id, pinned: e.pinned }),
                      ],
                  })
                : null,
        resizeValidation: (e) => {
            let { widget: t, computedSize: n, containerSpecs: i } = e,
                r = q.A.getWidgetDefaultSettings(eC.uss.CONJURE)?.minSize,
                l = rm(t.minSize.width, r?.width ?? 0),
                s = rm(t.minSize.height, r?.height ?? 0),
                a = Math.max(l, i.maxX - i.minX),
                o = Math.max(s, i.maxY - i.minY);
            return { width: Math.min(Math.max(n.width, l), a), height: Math.min(Math.max(n.height, s), o) };
        },
        inGameVisibility: {
            stores: iZ,
            isShownInGame: (e) => ((0, eF.Du)(e) ? iX(e.meta.applicationId, e.pinned).shownInGame : e.pinned),
        },
        containerRenderGate: {
            stores: [p.A, A.A, x.Bt],
            shouldRender(e) {
                let { widget: t } = e;
                if (!(0, eF.Du)(t)) return !1;
                let n = p.A.getProject(t.meta.applicationId);
                return null != n && (0, rg.J)(n);
            },
        },
    },
};
