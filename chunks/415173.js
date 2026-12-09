n.d(t, { A: () => rv });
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
    f = n(945810),
    x = n(71393),
    A = n(495867),
    E = n(373954),
    S = n(288641),
    I = n(589051),
    v = n(907357),
    j = n(582128),
    y = n(503698),
    C = n.n(y),
    b = n(812729),
    T = n.n(b),
    _ = n(156150),
    w = n(866323),
    N = n(939249),
    R = n(834730),
    O = n(259788),
    M = n(302614),
    D = n(981033);
let z = { mass: 1, tension: 600, friction: 60, clamp: !0 };
function k(e) {
    let { locked: t, pinned: n } = e,
        [i, r] = j.useState(0),
        [s, a] = j.useState(0),
        [o, d] = j.useState(0),
        u = j.useRef(0),
        [c, h] = j.useState(0),
        { timeToLiveMs: m, reappearTimeMs: g } = O.Ay.useState(
            (e) => ({ timeToLiveMs: e.timeToLiveMs, reappearTimeMs: e.reappearTimeMs }),
            T(),
        ),
        p = { timeToLiveMs: m, reappearTimeMs: g },
        f = j.useRef(p);
    function x() {
        (r(Date.now()), h((e) => e + 1));
    }
    (j.useEffect(() => {
        f.current = p;
    }),
        j.useEffect(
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
        E = (0, w.p)(o > 0 && o < s && s - o < m, {
            from: { opacity: 0 },
            enter: { opacity: 1 },
            leave: { opacity: 0 },
            config: z,
        }),
        [S, I] = j.useState(!1);
    if (
        (j.useEffect(() => {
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
                      (0, l.jsx)(_.animated.div, {
                          style: e,
                          className: D.r2,
                          children: (0, l.jsx)(M.A, {
                              className: C()(D.VC, A && D.Nd),
                              children: (0, l.jsx)(N.D, {
                                  onClick: x,
                                  className: D.vk,
                                  children: (0, l.jsxs)(R.E, {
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
var P = n(119173),
    V = n(855986),
    L = n(183623),
    G = n(684013),
    U = n(964486),
    F = n(628983),
    Y = n(652896),
    H = n(293432),
    W = n(616356),
    Z = n(46653),
    X = n(734057),
    B = n(83880),
    q = n(309010),
    K = n(41984),
    J = n(412477),
    Q = n(475743),
    $ = n(810412),
    ee = n(164636),
    et = n(205693),
    en = n(866665),
    ei = n(358618),
    er = n(622631),
    el = n(365199),
    es = n(890856),
    ea = n(827343),
    eo = n(391973),
    ed = n(401843),
    eu = n(520698),
    ec = n(164617),
    eh = n(402216),
    em = n(607407),
    eg = n(534400),
    ep = n(267102),
    ef = n(259264),
    ex = n(440545),
    eA = n(110234),
    eE = n(24898),
    eS = n(287809),
    eI = n(562153),
    ev = n(761661),
    ej = n(652215),
    ey = n(792996),
    eC = n(911312);
function eb(e) {
    let { participant: t } = e,
        n = t.user.id,
        i = (0, ee.bG)(
            [eE.Ay],
            () => {
                let e = (0, eu.A)(t.type);
                return eE.Ay.isLocalMute(t.user.id, e);
            },
            [t],
        ),
        r = (0, ee.bG)([Z.default], () => Z.default.getId()),
        { hasVideo: s } = (0, eA.A)(t, r),
        o = i && s,
        d = j.useCallback(() => {
            ea.default.toggleLocalMute(n, et.x.STREAM);
        }, [n]);
    return (0, l.jsx)(en.m, {
        text: o ? ey.intl.string(ey.t.YqAjXy) : ey.intl.string(ey.t.w4m945),
        children: (0, l.jsx)(N.D, {
            className: eC.IF,
            onClick: (e) => {
                (e.stopPropagation(),
                    (0, $.YX)(ej.uss.GO_LIVE, {
                        type: $.Z5.AUDIO,
                        value: o ? $.IP.ENABLED : $.IP.DISABLED,
                        userId: t.user.id,
                    }),
                    d());
            },
            children: o
                ? (0, l.jsx)(ei.VoiceXIcon, { size: "sm", color: "currentColor" })
                : (0, l.jsx)(a.VoiceNormalIcon, { size: "sm", color: "currentColor" }),
        }),
    });
}
function eT(e, t) {
    return (i) => {
        ((0, $.YX)(ej.uss.GO_LIVE, { type: $.Z5.GO_LIVE, value: $.IP.SETTINGS_OPENED, userId: e.user.id }),
            i.stopPropagation(),
            (0, g.L3)(i, async () => {
                let { default: i } = await Promise.all([n.e(189673), n.e(245996), n.e(58315), n.e(761361)]).then(
                    n.bind(n, 663912),
                );
                return (n) => (0, l.jsx)(i, { ...n, stream: e.stream, exitFullscreen: () => {}, appContext: t });
            }));
    };
}
function e_(e) {
    let { hasActiveStream: t, participant: n, onEnablePin: i } = e,
        r = (0, ep.Us)(),
        s = n.user,
        a = (0, ee.bG)([eS.default], () => eS.default.getUser(s.id) ?? s, [s]),
        o = t ? ey.intl.string(ey.t.tLxK4l) : ey.intl.string(ey.t.E5RDnK);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsx)("div", { className: C()(eC.MI, { [eC.te]: t }) }),
            !t &&
                (0, l.jsx)("div", {
                    className: eC.TP,
                    children: (0, l.jsx)(en.m, {
                        text: o,
                        children: (0, l.jsxs)(N.D, {
                            className: eC.kx,
                            onClick: () => {
                                ((0, ed.A9)(n.stream, { forceMultiple: !0, noFocus: !0 }),
                                    i(),
                                    (0, $.YX)(ej.uss.GO_LIVE, {
                                        type: $.Z5.GO_LIVE,
                                        value: $.IP.ENABLED,
                                        userId: n.user.id,
                                    }));
                            },
                            children: [
                                (0, l.jsx)(R.E, {
                                    variant: "body-sm/semibold",
                                    color: "text-overlay-light",
                                    children: ey.intl.string(ey.t.I6JG46),
                                }),
                                (0, l.jsx)(er.EyePlusIcon, { size: "sm", color: "currentColor" }),
                            ],
                        }),
                    }),
                }),
            (0, l.jsxs)("div", {
                className: eC.ne,
                children: [
                    (0, l.jsx)("div", {
                        className: eC.fL,
                        children: (0, l.jsxs)("div", {
                            className: eC.K8,
                            children: [
                                (0, l.jsx)(R.E, {
                                    variant: "body-md/medium",
                                    color: "text-overlay-light",
                                    className: eC.yb,
                                    children: eI.Ay.getName(n.stream.guildId, n.stream.channelId, s),
                                }),
                                (0, l.jsx)(eg.Ay, {
                                    primaryGuild: a.primaryGuild,
                                    userId: a.id,
                                    containerClassName: eC.Mp,
                                    inline: !1,
                                    onShowProfile: () => {
                                        (0, $.YX)(ej.uss.GO_LIVE, {
                                            type: $.Z5.GO_LIVE,
                                            value: $.IP.GUILD_PROFILE_OPENED,
                                            userId: n.user.id,
                                        });
                                    },
                                }),
                            ],
                        }),
                    }),
                    (0, l.jsx)("div", {
                        className: eC.FO,
                        children:
                            t &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, l.jsx)(eb, { participant: n }),
                                    (0, l.jsx)(en.m, {
                                        text: ey.intl.string(ey.t["3D5yo/"]),
                                        children: (0, l.jsx)(N.D, {
                                            className: eC.IF,
                                            onClick: eT(n, r),
                                            children: (0, l.jsx)(el.MoreHorizontalIcon, {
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
let ew = new Set([ej.XYD.ENDED, ej.XYD.FAILED, ej.XYD.PAUSED]),
    eN = j.memo(function (e) {
        let { participant: t, width: n, locked: i, widgetId: r, pinned: s } = e,
            a = (0, ee.bG)([W.A], () => W.A.getActiveStreamForUser(t.user.id, t.stream.guildId), [
                t.user.id,
                t.stream.guildId,
            ]),
            o = (0, ep.Us)(),
            d = null != a && ew.has(a.state),
            u = null != a,
            c = (0, ev.dh)(t.stream),
            h = (0, ev.XG)(t.stream);
        return (!u && i) || d
            ? null
            : (0, l.jsxs)("div", {
                  className: eC.Vs,
                  children: [
                      u && !i && (0, l.jsx)(eh.Ay, { size: eh.Ay.Sizes.SMALL, className: eC.Ok }),
                      u
                          ? (0, l.jsx)("div", {
                                className: eC.X$,
                                children: (0, l.jsx)(es.s, {
                                    "aria-label": ey.intl.formatToPlainString(ey.t.gHPz3Q, {
                                        streamerName: t.user.username,
                                    }),
                                    onClick: () => {},
                                    onContextMenu: eT(t, o),
                                    className: eC.X$,
                                    style: { transform: `scale(${c})` },
                                    children: (0, l.jsx)(ex.A, {
                                        participant: t,
                                        width: n,
                                        fit: h ?? ef.$.CONTAIN,
                                        popoutType: ec.N.OVERLAY,
                                        selected: !1,
                                        wrapperClassName: i ? eC.Gq : void 0,
                                    }),
                                }),
                            })
                          : (0, l.jsx)("div", {
                                className: eC.Rh,
                                children: (0, l.jsx)(em.A, { noText: !0, className: eC.HL, stream: t.stream }),
                            }),
                      i
                          ? null
                          : (0, l.jsx)(e_, {
                                participant: t,
                                hasActiveStream: u,
                                onEnablePin: function () {
                                    s || (0, eo.v0)(r);
                                },
                            }),
                  ],
              });
    });
var eR = n(765671),
    eO = n(531685),
    eM = n(365971),
    eD = n(129537);
let ez = 9 / 16,
    ek = 16 / 9;
function eP(e, t) {
    return t * (Math.max(1, e) - 1);
}
function eV(e) {
    let { width: t, height: n, containerOffset: i, gapSize: r, tileCount: l, isVertical: s } = e,
        a = s ? t : t - eP(l, r),
        o = s ? n - eP(l, r) : n;
    return { verticalRatio: (o - i) / (a - i), horizontalRatio: (a - i) / (o - i) };
}
function eL(e, t, n) {
    let { containerOffset: i, gapSize: r, tileCount: l, isVertical: s } = t,
        { maxWidth: a, maxHeight: o } = n,
        d = Math.max(1, l),
        u = e.width > a,
        c = e.height > o;
    if (!u && !c) return e;
    let h = eP(l, r),
        { verticalRatio: m, horizontalRatio: g } = eV({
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
        s ? (f += eP(l, r)) : (p += eP(l, r)),
        { width: p + i, height: f + i }
    );
}
var eG = n(897720),
    eU = n(545807);
function eF(e, t) {
    return 2 * e + 2 * t;
}
function eY(e) {
    let { width: t, height: n } = e;
    return { fixed: !0, width: t, height: n };
}
function eH(e, t, n, i) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 256,
        l = { width: r, height: r * ez },
        s = Math.max(1, e),
        a = eP(e, t),
        o = eF(n, t);
    return i
        ? { width: l.width + o, height: l.height * s + a + o }
        : { width: l.width * s + a + o, height: l.height + o };
}
function eW(e, t, n, i) {
    let r = eF(e, t);
    return i ? n.width - r : (n.height - r) * ek;
}
function eZ(e) {
    return e.height > e.width;
}
let eX = 180 / 1080;
function eB(e) {
    let { layout: t, tileCount: n, borderWidth: i, padding: r, previousContainerSize: l, widgetMinMaxSizes: s } = e,
        a = t === eG.IV.VERTICAL,
        o = eW(i, r, l, a);
    return eL(
        eH(n, r, i, a, o),
        { containerOffset: eF(i, r), gapSize: r, tileCount: n, isVertical: a },
        { maxWidth: s.maxSize.width, maxHeight: s.maxSize.height },
    );
}
function eq(e) {
    let { widgetId: t, size: n, borderWidth: i, padding: r, minSize: l, containerSpecs: s, defaultSize: a, ...o } = e;
    function d(e) {
        return eK({
            operation: eD.P.RESIZE_NORTH,
            computedSize: e,
            originSize: e,
            borderWidth: i,
            padding: r,
            containerSpecs: s,
            ...o,
        });
    }
    let u = { widgetId: t, size: { fixed: n.fixed, ...d(n) }, minSize: { ...d(l) } };
    (null != a && (u.defaultSize = { ...d(a) }), (0, eo.Ju)({ ...u }));
}
let eK = (e) => {
    let t,
        n,
        i,
        { operation: r, computedSize: l, originSize: s, borderWidth: a, padding: o, containerSpecs: d } = e,
        u = eF(a, o),
        c = Math.max(1, s.width),
        h = Math.max(1, s.height),
        m = { width: c, height: h },
        g = eZ(m),
        p = ((t = eZ(m)), (i = (n = eW(a, o, m, t)) * ez), t ? Math.floor(m.height / i) : Math.floor(m.width / n)),
        f = eV({ width: c, height: h, containerOffset: u, gapSize: o, tileCount: p, isVertical: g }),
        x = eP(p, o);
    return eL(
        (() => {
            var e, t;
            switch (r) {
                case eD.P.RESIZE_NORTH:
                case eD.P.RESIZE_SOUTH:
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
var eJ = n(111568);
let eQ = { mass: 1, tension: 250, friction: 18, clamp: !0 },
    e$ = j.memo(function (e) {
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
            m = (0, Q.Ay)(n),
            g = (0, Q.Ay)(s),
            p = r === eG.IV.VERTICAL,
            f = s || g !== s || m !== n,
            x = j.useMemo(() => {
                let e = 0,
                    t = 0;
                return p
                    ? h.map((t, n) => ({ ...t, y: (e += t.height + (n > 0 ? c : 0)) - t.height, x: 0 }))
                    : h.map((e, n) => ({ ...e, x: (t += e.width + (n > 0 ? c : 0)) - e.width, y: 0 }));
            }, [h, c, p]),
            A = j.useMemo(
                () => (0 === x.length ? 256 * ez : x.reduce((e, t) => e + t.height, 0) + (p ? c * (x.length - 1) : 0)),
                [x, p, c],
            ),
            S = j.useMemo(
                () => (0 === x.length ? 256 : x.reduce((e, t) => e + t.width, 0) + (p ? 0 : c * (x.length - 1))),
                [x, p, c],
            ),
            I = (0, w.p)(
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
                    config: eQ,
                    trail: 100 * !f,
                },
                f ? "animate-never" : "respect-motion-settings",
            ),
            v = (0, $.Dk)(() => new Set(o.map((e) => e.user.id)), [o, d]),
            y = (0, $.Dk)(() => new Set(o.filter((e) => a.has((0, Y._z)(e.stream))).map((e) => e.user.id)), [o, a, d]);
        return (
            j.useEffect(() => {
                0 !== v.size &&
                    (0, $.Y)(ej.uss.GO_LIVE, {
                        locked: E.default.isInstanceLocked(),
                        shownUserIds: Array.from(v),
                        liveUserIds: Array.from(y),
                        contentInventoryIds: [],
                    });
            }, [v, y]),
            (0, l.jsx)("div", {
                className: C()({ [eJ.UT]: !0, [eJ.Vd]: p, [eJ.xM]: !p }),
                style: p ? { height: A } : { width: S },
                children: I((e, t, r, s) =>
                    (0, l.jsx)(_.animated.div, {
                        className: eJ.ux,
                        style: Object.assign({}, e, { width: n, height: i, zIndex: h.length - s }),
                        children: (function (e) {
                            let { participant: t, width: n, locked: i, widgetId: r, pinned: s } = e;
                            return (0, l.jsx)("div", {
                                className: eJ.iA,
                                children: (0, l.jsx)(
                                    eN,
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
var e0 = n(392164),
    e1 = n(391436);
function e3(e) {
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
        E = g ? eG.IV.HORIZONTAL : eG.IV.VERTICAL,
        S = E === eG.IV.VERTICAL,
        I = (0, V.bG)(
            [B.A],
            () => {
                let e = B.A.getWidget(a);
                return !!(0, eG.dO)(e) && !u && (e.meta.showAllStreams ?? !0);
            },
            [a, u],
        ),
        v = (0, V.bG)([q.Ay], () => q.Ay.getVoiceChannelId()),
        y = (0, V.bG)([X.A], () => X.A.getChannel(v)),
        C = (0, V.bG)([Z.default], () => Z.default.getId()),
        {
            streamParticipants: b,
            activeStreams: T,
            participantsVersion: _,
        } = ((t = (f && S) || (x && g)),
        (n = (!f && S) || (!x && g)),
        (i = (0, V.yK)([W.A], () => (null == v ? [] : W.A.getAllActiveStreamsForChannel(v)))),
        (r = j.useMemo(() => new Set(i.map((e) => (0, Y._z)(e))), [i])),
        (s = (0, V.bG)([F.A], () => (null == v ? -1 : F.A.getParticipantsVersion(v)))),
        {
            streamParticipants: (0, V.yK)(
                [F.A, W.A],
                () => {
                    if (null == v) return [];
                    function e(e) {
                        return r.has((0, Y._z)(e.stream));
                    }
                    let i = F.A.getStreamParticipants(v).filter((t) => {
                        if (t.user.id === C) return !1;
                        let n = W.A.getActiveStreamForUser(t.user.id, t.stream.guildId);
                        return !(null != n && ew.has(n.state)) && (!!I || e(t));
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
        N = (0, V.bG)([H.A], () => H.A.getWindowState(e0.f), []),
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
                    height: "number" == typeof l.height ? l.height : 256 * ez,
                },
                { width: o = s, height: d = a, ref: u } = (0, eR.Ay)(),
                c = (0, eU.A)(),
                h = (0, eM.Q2)(c),
                m = (0, V.bG)([eO.A], () => eO.A.windowSize(h), [h]),
                g = (function (e) {
                    let {
                            tileCount: t,
                            padding: n,
                            borderWidth: i,
                            windowWidth: r,
                            windowHeight: l,
                            isVertical: s,
                        } = e,
                        a = eH(t, n, i, s),
                        o = { maxX: r ?? (2 * a.width) / 0.75, maxY: l ?? (2 * a.height) / 0.75, minX: 0, minY: 0 },
                        d = { width: 0.75 * o.maxX, height: 0.75 * o.maxY },
                        u = (l ?? 0) * eX;
                    return (
                        (u = Math.max(a.height, u)),
                        {
                            minSize: a,
                            defaultSize: eH(t, n, i, s, (u = Math.min(d.height, u)) * ek),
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
                p = eF(i, n),
                f = eW(i, n, { width: o + p, height: d + p }, r),
                x = f * ez;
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
            r = j.useRef(i);
        r.current = i;
        let l = (0, Q.Ay)(n),
            s = t.length,
            a = i.widgetMinMaxSizes.maxSize.width * i.widgetMinMaxSizes.maxSize.height;
        ((0, U.u5)(() => {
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
                eq({
                    widgetId: e,
                    size: eY(
                        eB({
                            layout: i,
                            tileCount: Math.max(1, s),
                            borderWidth: o,
                            padding: l,
                            previousContainerSize: t.defaultSize,
                            widgetMinMaxSizes: t,
                        }),
                    ),
                    defaultSize: t.defaultSize,
                    minSize: eY(t.minSize),
                    containerSpecs: t.containerSpecs,
                    padding: l,
                    borderWidth: o,
                    widget: a,
                    ...u,
                });
        }),
            j.useLayoutEffect(() => {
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
                        eq({
                            widgetId: e,
                            size: eY(t.defaultSize),
                            defaultSize: t.defaultSize,
                            minSize: eY(t.minSize),
                            padding: l,
                            borderWidth: o,
                            widget: a,
                            containerSpecs: t.containerSpecs,
                            ...u,
                        });
                        return;
                    }
                    eq({
                        widgetId: e,
                        size: eY(
                            eB({
                                layout: i,
                                tileCount: s,
                                borderWidth: o,
                                padding: l,
                                previousContainerSize: n,
                                widgetMinMaxSizes: t,
                            }),
                        ),
                        minSize: eY(t.minSize),
                        containerSpecs: t.containerSpecs,
                        padding: l,
                        borderWidth: o,
                        widget: a,
                        ...u,
                    });
                }
            }, [s, a]),
            j.useLayoutEffect(() => {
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
                    eq({
                        widgetId: e,
                        size: eY(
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
                                    o = eW(r, l, s, t === eG.IV.VERTICAL);
                                return eL(
                                    eH(i, l, r, n === eG.IV.VERTICAL, o),
                                    {
                                        containerOffset: eF(r, l),
                                        gapSize: l,
                                        tileCount: i,
                                        isVertical: n === eG.IV.VERTICAL,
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
                        minSize: eY(t.minSize),
                        containerSpecs: t.containerSpecs,
                        padding: s,
                        borderWidth: a,
                        widget: d,
                        ...u,
                    });
            }, [n, l]),
            (0, U.l0)(() => {
                let { id: e, widgetMinMaxSizes: t, widget: n, padding: i, ...l } = r.current;
                null != n &&
                    eq({
                        widgetId: e,
                        size: eY(t.defaultSize),
                        defaultSize: t.defaultSize,
                        minSize: eY(t.minSize),
                        containerSpecs: t.containerSpecs,
                        padding: i,
                        widget: n,
                        ...l,
                    });
            }));
    })({ id: a, streamParticipants: b, layout: E, widgetLayoutSpecs: P });
    let $ = null == y || (0 === T.size && u) || (0 === w && !u);
    return (j.useEffect(() => {
        G.A.setGpuBoostRequested(K.y7.OVERLAY_VIDEO_STREAM_RENDERING, !$);
    }, [$]),
    (0, U.Ay)(() => () => {
        G.A.setGpuBoostRequested(K.y7.OVERLAY_VIDEO_STREAM_RENDERING, !1);
    }),
    ($ || !p) && u)
        ? null
        : $ && !u
          ? A
              ? u
                  ? null
                  : (0, l.jsx)(J.g, {
                        emptyText: ey.intl.string(ey.t["T6+rXy"]),
                        icon: L.ScreenArrowIcon,
                        absolute: !0,
                    })
              : null
          : (0, l.jsx)("div", {
                className: e1.u,
                style: { opacity: m },
                ref: z,
                children: (0, l.jsx)(e$, {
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
var e2 = n(143129),
    e5 = n(43990),
    e4 = n(706712),
    e6 = n(35425),
    e8 = n(321090),
    e9 = n(189953);
function e7(e) {
    let { locked: t, pinned: n, anchorLeft: i } = e,
        r = (0, V.bG)([e6.A], () => e6.A.getSocket()),
        s = (0, V.bG)([e8.A], () => e8.A.isGPUBoosted());
    (0, e4.ZX)();
    let a = (0, V.bG)([H.A], () => H.A.getWindow(e0.f)),
        [o, d] = (0, e4.DQ)(r),
        {
            currentFPS: u,
            averageFrameTime: c,
            timeSinceLastDrop: h,
            onResetFrameData: m,
            droppedFramesRef: g,
            renderedFrameCount: p,
            bufferFramecountRef: f,
            frameCheckerEffect: x,
        } = (0, e4.Dj)(!0, o, !0),
        [A, E, S] = (0, e4.F5)(r),
        [I, v] = (0, e4.km)(A, x, a),
        y = performance.now() - d.current < 5e3,
        b = E(c, f.current);
    (0, U.Ay)(
        () => (
            I(),
            () => {
                v();
            }
        ),
    );
    let T = j.useCallback(() => {
            (m(), S(), I());
        }, [m, S, I]),
        [_, w] = j.useState(!0),
        [N, O] = j.useState(!0),
        [D, z] = j.useState(!0),
        [k, P] = j.useState(!0),
        [L, G] = j.useState(!0);
    return t && !n
        ? null
        : (0, l.jsxs)("div", {
              className: C()(e9.st, !i && e9.Hk),
              children: [
                  (_ || !t) &&
                      (0, l.jsxs)("div", {
                          className: e9.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e9.On,
                                      children: (0, l.jsx)(e2.d, { checked: _, onChange: (e) => w(e) }),
                                  }),
                              (0, l.jsxs)(R.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e9.e0,
                                  children: [
                                      "FPS:",
                                      " ",
                                      (0, l.jsx)(R.E, {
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
                          className: e9.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e9.On,
                                      children: (0, l.jsx)(e2.d, { checked: N, onChange: (e) => O(e) }),
                                  }),
                              (0, l.jsxs)(R.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e9.e0,
                                  children: [
                                      "Frame Times:",
                                      " ",
                                      (0, l.jsxs)(R.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color: c > 1.1 * e4.L6 ? "text-feedback-warning" : "text-strong",
                                          children: [c.toFixed(2), "ms"],
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (D || !t) &&
                      (0, l.jsxs)("div", {
                          className: e9.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e9.On,
                                      children: (0, l.jsx)(e2.d, { checked: D, onChange: (e) => z(e) }),
                                  }),
                              (0, l.jsxs)(R.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e9.e0,
                                  children: [
                                      "Dropped Frames:",
                                      " ",
                                      (0, l.jsx)(R.E, {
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
                                      (0, l.jsxs)(R.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color: "text-subtle",
                                          className: e9.af,
                                          children: ["(", ((g.current / p.current) * 100).toFixed(3), "%)"],
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (k || !t) &&
                      (0, l.jsxs)("div", {
                          className: e9.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e9.On,
                                      children: (0, l.jsx)(e2.d, { checked: k, onChange: (e) => P(e) }),
                                  }),
                              (0, l.jsxs)(R.E, {
                                  variant: "body-md/normal",
                                  color: "text-subtle",
                                  className: e9.e0,
                                  children: [
                                      "Rendered Frames:",
                                      " ",
                                      (0, l.jsx)(R.E, {
                                          tag: "span",
                                          variant: "mono-md/bold",
                                          color: "text-strong",
                                          children: p.current.toFixed(0),
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  (L || !t) &&
                      (0, l.jsxs)("div", {
                          className: e9.PG,
                          children: [
                              !t &&
                                  (0, l.jsx)("div", {
                                      className: e9.On,
                                      children: (0, l.jsx)(e2.d, { checked: L, onChange: (e) => G(e) }),
                                  }),
                              (0, l.jsx)(en.m, {
                                  position: "left",
                                  text: "The average amount of 'lag' between us rendering a frame and being able to process background tasks. Values constantly above 1-2ms means our main thread is being burried by work and is taking all of its time in animation frames, most likely producing user interaciton blocking jank. (This doesn't work when the app is backgrounded though)",
                                  children: (0, l.jsx)("div", {
                                      children: (0, l.jsxs)(R.E, {
                                          variant: "body-md/normal",
                                          color: "text-subtle",
                                          className: e9.e0,
                                          children: [
                                              "Idle Frame Delta:",
                                              " ",
                                              (0, l.jsxs)(R.E, {
                                                  tag: "span",
                                                  variant: "mono-md/bold",
                                                  color: b > 1 ? "text-feedback-critical" : "text-strong",
                                                  children: [b.toFixed(2), "ms"],
                                              }),
                                          ],
                                      }),
                                  }),
                              }),
                          ],
                      }),
                  y &&
                      (0, l.jsx)(en.m, {
                          position: "left",
                          text: "We don't track frames while the app is in the background, because requestAnimationFrame doesn't fire in the background",
                          children: (0, l.jsx)("span", {
                              children: (0, l.jsx)(R.E, {
                                  tag: "span",
                                  variant: "mono-md/bold",
                                  color: "text-feedback-critical",
                                  children: "(Main App Backgrounded)",
                              }),
                          }),
                      }),
                  s &&
                      (0, l.jsx)(R.E, {
                          tag: "span",
                          variant: "mono-md/bold",
                          color: "text-feedback-positive",
                          children: "(Using GPU Priority - Realtime)",
                      }),
                  !t &&
                      (0, l.jsx)("div", {
                          className: e9.m8,
                          children: (0, l.jsx)(M.A, {
                              children: (0, l.jsx)(e5.$, { variant: "primary", text: "Reset Frame Data", onClick: T }),
                          }),
                      }),
              ],
          });
}
var te = n(417098),
    tt = n(55619),
    tn = n(734066),
    ti = n(430783),
    tr = n(351906),
    tl = n(377802),
    ts = n(348858),
    ta = n(523875),
    to = n(416696),
    td = n(621956),
    tu = n(446080),
    tc = n(265872),
    th = n(615675),
    tm = n(978940),
    tg = n(176781),
    tp = n(597798),
    tf = n(688810),
    tx = n(617354),
    tA = n(980923),
    tE = n(96020),
    tS = n(28499),
    tI = n(18235),
    tv = n(183184),
    tj = n(47167),
    ty = n(713654),
    tC = n(572164),
    tb = n(627894),
    tT = n(165862),
    t_ = n(477782),
    tw = n(419490),
    tN = n(226640),
    tR = n(753070),
    tO = n(636107);
function tM(e) {
    let { onClose: t } = e,
        n = (0, tC.E)(),
        i = (0, V.bG)([tw.Ay], () => tw.Ay.getSettings().clipsQuality),
        r = (0, V.bG)([tw.Ay], () => tw.Ay.getSettings().clipsLength),
        s = (0, tN.Qu)(),
        a = (0, tN.gF)(),
        o = (0, tN.Fz)();
    return (0, l.jsxs)(tT.W, {
        navId: "overlay-clips-menu",
        "aria-label": ey.intl.string(tO.default["YvJKD+"]),
        onClose: t,
        onSelect: t,
        children: [
            (0, l.jsx)(t_.sL, {
                id: "status",
                label: ey.intl.string(tO.default.qGgW4M),
                checked: n,
                action: () => {
                    (0, tb.yO)({ clipsEnabled: !n, trackAnalytics: !0 });
                },
            }),
            (0, l.jsx)(t_.Dr, {
                id: "clips-length",
                label: ey.intl.string(ey.t.OgfUio),
                subtext: ey.intl.formatToPlainString(ey.t["bTFv/3"], { count: r / 1e3 }),
                children: s.map((e) => {
                    let { id: t, value: n, label: i } = e;
                    return (0, l.jsx)(
                        t_.iD,
                        {
                            id: t,
                            group: "clips-length-options",
                            label: i,
                            checked: n === r,
                            action: () => (0, tb.h$)(n),
                        },
                        t,
                    );
                }),
            }),
            (0, l.jsx)(t_.Dr, {
                id: "clips-resolution",
                subtext: (0, tR.zr)(i.resolution),
                label: ey.intl.string(ey.t.aFudZJ),
                children: a.map((e) => {
                    let { id: t, value: n, label: r } = e;
                    return (0, l.jsx)(
                        t_.iD,
                        {
                            id: t,
                            group: "clips-resolution-options",
                            label: r,
                            checked: n === i.resolution,
                            action: () => {
                                let { clipsQuality: e } = tw.Ay.getSettings();
                                (0, tb.GS)({ ...e, resolution: n });
                            },
                        },
                        t,
                    );
                }),
            }),
            (0, l.jsx)(t_.Dr, {
                id: "clips-framerate",
                subtext: ey.intl.formatToPlainString(tO.default.eztvbI, { fps: i.frameRate }),
                label: ey.intl.string(ey.t["2wScL1"]),
                children: o.map((e) => {
                    let { id: t, value: n, label: r } = e;
                    return (0, l.jsx)(
                        t_.iD,
                        {
                            id: t,
                            group: "clips-framerate-options",
                            label: r,
                            checked: n === i.frameRate,
                            action: () => {
                                let { clipsQuality: e } = tw.Ay.getSettings();
                                (0, tb.GS)({ ...e, frameRate: n });
                            },
                        },
                        t,
                    );
                }),
            }),
        ],
    });
}
var tD = n(414405),
    tz = n(880144),
    tk = n(338771),
    tP = n(682163),
    tV = n(382404),
    tL = n(209932),
    tG = n(700046),
    tU = n(389960),
    tF = n(704877),
    tY = n(173660),
    tH = n(675991),
    tW = n(848362),
    tZ = n(594831),
    tX = n(222692),
    tB = n(693409),
    tq = n(977997),
    tK = n(46282),
    tJ = n(887287),
    tQ = n(243612),
    t$ = n(731854),
    t0 = n(816466);
function t1(e) {
    let t = j.useRef(null);
    return (
        j.useEffect(() => {
            e && (t.current?.(), (t.current = null));
        }, [e]),
        (e) => ((t.current = e), e)
    );
}
function t3(e) {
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
    return (0, l.jsx)(tB.l, {
        ref: t,
        onClick: h ?? (() => {}),
        color: n ? d : o,
        className: t0.x6,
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
function t2(e) {
    let { voiceChannel: t, locked: n } = e,
        i = j.useRef(null),
        { suppress: r, selfMute: s, mute: a } = (0, tY.A)(t),
        o = s || a || r,
        d = (0, tA.A)(s, a, r, !1),
        { Component: u, play: c, events: h } = (0, ta.L)(o ? "unmute" : "mute");
    j.useEffect(() => () => c(), [c, o]);
    let m = t1(n);
    function g(e) {
        if (!n)
            return (t) => {
                (e(t), (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.MICROPHONE, value: $.IP.SETTINGS_OPENED }));
            };
    }
    return (0, l.jsx)(tc.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e,
                n = m(t);
            return (0, l.jsx)(tE.A, {
                onClose: n,
                maybeRenderPTTCheckbox: !0,
                renderInputProfiles: !0,
                renderInputDevices: !0,
                renderInputVolume: !0,
                maybeRenderInputMeter: !0,
                renderSettingsButton: !0,
                appContext: ej.BRT.OVERLAY,
            });
        },
        align: "center",
        position: "top",
        animation: tc.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: s } = t;
            return (0, l.jsx)(t3, {
                ref: i,
                iconComponent: u,
                isActive: o,
                highlightedColor: "red",
                tooltip: d,
                onClick: () => {
                    ((0, tv.A)(a, r, ej.JJy.OVERLAY),
                        (0, $.YX)(ej.uss.QUICK_ACTIONS, {
                            type: $.Z5.MICROPHONE,
                            value: o ? $.IP.ENABLED : $.IP.DISABLED,
                            userId: Z.default.getId(),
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
function t5(e) {
    let { voiceChannel: t, locked: n } = e,
        i = j.useRef(null),
        { selfDeaf: r, deaf: s } = (0, tU.A)(t),
        a = r || s,
        {
            Component: o,
            play: d,
            events: { onMouseEnter: u, onMouseLeave: c },
        } = (0, ts.I)(a ? "undeafen" : "deafen"),
        h = s ? th.HeadphonesDenyIcon : o;
    function m() {
        ((0, tI.A)(s, ej.JJy.OVERLAY),
            (0, $.YX)(ej.uss.QUICK_ACTIONS, {
                type: $.Z5.AUDIO,
                value: s ? $.IP.ENABLED : $.IP.DISABLED,
                userId: Z.default.getId(),
            }));
    }
    function g(e) {
        if (!n)
            return (t) => {
                (e(t), (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.AUDIO, value: $.IP.SETTINGS_OPENED }));
            };
    }
    j.useEffect(() => () => d(), [a, d]);
    let p = t1(n);
    return (0, l.jsx)(tc.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(tE.A, {
                onClose: p(t),
                renderDeafenCheckbox: !0,
                renderOutputDevices: !0,
                renderOutputVolume: !0,
                maybeRenderSpatialAudioCheckbox: !0,
                renderSettingsButton: !0,
                appContext: ej.BRT.OVERLAY,
            });
        },
        align: "center",
        position: "top",
        animation: tc.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: o } = t;
            return (0, l.jsx)(t3, {
                ref: i,
                iconComponent: h,
                tooltip: (0, tx.A)(r, s, !1),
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
function t4(e) {
    let { voiceChannel: t, locked: n } = e,
        i = j.useRef(null),
        r = (0, V.bG)([eE.Ay], () => eE.Ay.isVideoEnabled()),
        s = (0, V.bG)([eE.Ay], () => Object.values(eE.Ay.getVideoDevices())[0]),
        a = (0, V.bG)([eE.Ay], () => eE.Ay.supports(t$.O5.VIDEO)),
        o = s?.disabled ?? !0,
        d = !1 === o,
        u = (0, tF.A)(t);
    function c(e) {
        ea.default.setVideoEnabled(e);
    }
    function h(e) {
        return (t) => {
            (e(t), (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.CAMERA, value: $.IP.SETTINGS_OPENED }));
        };
    }
    function m() {
        (o ? (d ? c(!0) : (0, tX.A)()) : c(!r),
            (0, $.YX)(ej.uss.QUICK_ACTIONS, {
                type: $.Z5.CAMERA,
                value: r ? $.IP.DISABLED : $.IP.ENABLED,
                userId: Z.default.getId(),
            }));
    }
    let {
            Component: g,
            play: p,
            events: { onMouseEnter: f, onMouseLeave: x },
        } = (0, tu.K)(r ? "disable" : "enable"),
        A = null != t ? (0, tH.Q)({ enabled: r, cameraUnavailable: o, hasPermission: u, channel: t }) : void 0;
    j.useEffect(() => () => p(), [r, p]);
    let E = t1(n),
        S = null == t || !u || !a;
    return (0, l.jsx)(tc.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(tS.A, { onClose: E(t), appContext: ej.BRT.OVERLAY });
        },
        align: "center",
        position: "top",
        animation: tc.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: s } = t;
            return (0, l.jsx)(t3, {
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
        r = j.useRef(null),
        s = (0, V.bG)([eS.default], () => eS.default.getCurrentUser()),
        a = (0, tF.A)(n),
        o = (0, V.cf)([eE.Ay], () => (0, tz.A)(eE.Ay)),
        d = (0, V.bG)([W.A], () => W.A.getCurrentUserActiveStream()),
        u = (0, V.bG)([tJ.A], () => tJ.A.getTargetPID()),
        c = (0, tK.y)({ pid: u, allowOneClickGoLive: !0 });
    function h() {
        (c(), (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.GO_LIVE, value: $.IP.ENABLED, userId: Z.default.getId() }));
    }
    let m = null != d;
    if (m) t = ey.intl.string(ey.t.S5anIc);
    else if (null != n) {
        let e = (0, tQ.qv)();
        t = a
            ? null != e
                ? ey.intl.format(ey.t.AB5gTy, { game: e.name })
                : ey.intl.string(ey.t.FeUKeA)
            : ey.intl.string(ey.t.uQn9B8);
    }
    function g() {
        if (m)
            return (
                (0, $.YX)(ej.uss.QUICK_ACTIONS, {
                    type: $.Z5.GO_LIVE,
                    value: $.IP.DISABLED,
                    userId: Z.default.getId(),
                }),
                (0, tk.A)(d, !1)
            );
        h();
    }
    function p(e) {
        return (t) => {
            (e(t), (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.SCREEN_SHARE, value: $.IP.SETTINGS_OPENED }));
        };
    }
    let {
        Component: f,
        events: { onMouseEnter: x, onMouseLeave: A },
        play: E,
    } = (0, to.c)(m ? "disable" : "enable");
    j.useEffect(() => () => E(), [m, E]);
    let S = t1(i);
    return (0, l.jsx)(tc.Y, {
        targetElementRef: r,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, l.jsx)(tW.A, {
                channel: n,
                currentUser: s,
                activeStreams: m ? [d] : [],
                handleGoLive: h,
                onClose: S(t),
                appContext: ej.BRT.OVERLAY,
                disableChangeWindows: !0,
            });
        },
        align: "center",
        position: "top",
        animation: tc.Y.Animation.FADE,
        children: (e, n) => {
            let { onClick: i } = e,
                { isShown: s } = n;
            return (0, l.jsx)(t3, {
                ref: r,
                iconComponent: f,
                tooltip: t,
                "aria-label": ey.intl.string(ey.t.FeUKeA),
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
function t8(e) {
    let { voiceChannel: t, locked: i } = e,
        r = j.useRef(null),
        s = t?.getGuildId() ?? null,
        { mute: a, suppress: o } = (0, tY.A)(t),
        d = (0, V.bG)([eE.Ay], () => eE.Ay.isDeaf()),
        u = null == t || a || o || d,
        { analyticsLocations: c } = (0, tf.Ay)();
    function h(e) {
        ((0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.SOUNDBOARD, value: $.IP.SETTINGS_OPENED }),
            (0, g.L3)(e, async () => {
                let { default: e } = await n.e(702894).then(n.bind(n, 507773));
                return (t) => (0, l.jsx)(e, { sourceAnalyticsLocations: c, guildId: s ?? void 0, ...t });
            }));
    }
    let {
            Component: m,
            events: { onClick: p, onMouseEnter: f, onMouseLeave: x },
        } = (0, td.E)(),
        A = t1(i),
        E = (0, V.bG)([tL.A, Z.default], () => tL.A.isUserPlayingSounds(Z.default.getId()), []) ? "green" : void 0;
    return (0, l.jsx)(tc.Y, {
        targetElementRef: r,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return u || null == t
                ? (0, l.jsx)(l.Fragment, {})
                : (0, l.jsx)(tG.A, { guildId: s, channel: t, onClose: A(n), analyticsSource: "action bar button" });
        },
        align: "center",
        position: "top",
        animation: tc.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: i } = t;
            return (0, l.jsx)(t3, {
                ref: r,
                iconComponent: m,
                tooltip: a
                    ? ey.intl.string(ey.t["Ox4/zU"])
                    : o
                      ? ey.intl.string(ey.t["+YBKYI"])
                      : d
                        ? ey.intl.string(ey.t.X1lQli)
                        : void 0,
                onClick: (e) => {
                    (p(),
                        (0, $.YX)(ej.uss.QUICK_ACTIONS, {
                            type: $.Z5.SOUNDBOARD,
                            value: $.IP.PANEL_OPENED,
                            userId: Z.default.getId(),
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
function t9(e) {
    let { voiceChannel: t, locked: n } = e,
        i = j.useRef(null),
        r = (0, V.bG)([q.Ay], () => q.Ay.getVoiceChannelId() === t?.id);
    function s() {
        ((0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.CALL_BUTTON, value: $.IP.DISABLED, userId: Z.default.getId() }),
            r && tp.default.disconnect());
    }
    function a(e, t) {
        (tp.default.selectVoiceChannel(e),
            (0, $.YX)(ej.uss.QUICK_ACTIONS, {
                type: $.Z5.CALL_BUTTON,
                value: $.IP.ENABLED,
                userId: Z.default.getId(),
                secondaryValue: t,
            }));
    }
    let [o, d] = j.useTransition();
    function u(e) {
        if (!n)
            return (t) => {
                (d(() => {
                    e(t);
                }),
                    (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.CALL_BUTTON, value: $.IP.SETTINGS_OPENED }));
            };
    }
    let {
            Component: c,
            events: { onMouseEnter: h, onMouseLeave: m },
        } = (0, tl.O)(),
        g = t1(n),
        p = (0, tZ.qZ)(),
        f = r ? c : tm.PhoneCallIcon;
    return (0, l.jsx)(tc.Y, {
        targetElementRef: i,
        clickTrap: !0,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, l.jsx)(tZ.Ay, {
                allAvailableChannelRows: p,
                currentVoiceChannel: t,
                onClose: g(n),
                onSelect: a,
            });
        },
        align: "center",
        position: "top",
        animation: tc.Y.Animation.FADE,
        children: (e, t) => {
            let { onClick: n } = e,
                { isShown: a } = t;
            return (0, l.jsx)(t3, {
                ref: i,
                iconComponent: f,
                tooltip: r ? ey.intl.string(ey.t["6vrfgt"]) : ey.intl.string(ey.t.S0W8Z5),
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
function t7(e) {
    let { voiceChannel: t } = e,
        n = (0, V.bG)([x.A], () => x.A.getGuild(t.getGuildId()), [t]);
    switch (!0) {
        case t.isGroupDM() || t.isDM():
        case t.isDM():
            return null;
        case null != n:
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)("div", { className: t0.rK }),
                    (0, l.jsxs)("div", {
                        className: t0._C,
                        children: [
                            (0, l.jsx)(tP.Ay, { guild: n, size: tP.Ay.Sizes.SMOL, className: t0.$f }),
                            (0, l.jsx)(R.E, {
                                tag: "div",
                                variant: "body-sm/medium",
                                color: "text-strong",
                                className: t0.J5,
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
function ne(e) {
    let { voiceChannel: t } = e,
        n = (0, ty.gU)(t),
        i = (0, tj.Ay)(t);
    return (0, l.jsxs)("div", {
        className: t0.Wh,
        children: [
            null != n &&
                (0, l.jsx)(R.E, {
                    tag: "div",
                    color: "text-muted",
                    variant: "body-xs/normal",
                    className: t0.p,
                    children: (0, l.jsx)(n, { size: "sm", color: "currentColor" }),
                }),
            null != i &&
                (0, l.jsx)(R.E, { variant: "body-sm/medium", color: "text-muted", className: t0.HA, children: i }),
        ],
    });
}
function nt(e) {
    let { voiceChannel: t } = e,
        n = t?.id,
        i = (0, V.cf)([A.A], () => ({ quality: A.A.getQuality(), state: A.A.getState(), lastPing: A.A.getLastPing() })),
        r = (0, V.bG)([tq.A], () => null != n && tq.A.hasVideo(n), [n]),
        s = (0, I.Mn)("VoiceConnectionStatus"),
        a = (0, V.bG)([tr.A], () => tr.A.hidePersonalInformation);
    return (
        null != n &&
        null != t &&
        (0, l.jsxs)(l.Fragment, {
            children: [
                (0, l.jsx)(tV.A, { ...i, channelId: n, hasVideo: r, connectionStatusTextVariant: "body-sm/medium" }),
                !(s && a) &&
                    (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, l.jsx)(t7, { voiceChannel: t }),
                            (0, l.jsx)("div", { className: t0.rK }),
                            (0, l.jsx)(ne, { voiceChannel: t }),
                        ],
                    }),
            ],
        })
    );
}
function nn(e) {
    let t,
        n = j.useRef(null),
        i = (0, tC.E)(),
        { tooltip: r, clipsInitError: s, clipsSourceAttached: a } = (0, tD.A)();
    function o(e) {
        return (t) => {
            (e(t), (0, $.YX)(ej.uss.QUICK_ACTIONS, { type: $.Z5.CLIPS, value: $.IP.SETTINGS_OPENED }));
        };
    }
    function d() {
        i && (0, tb.l0)();
    }
    return (
        null != s && i && (t = "red"),
        (0, l.jsx)(tc.Y, {
            targetElementRef: n,
            clickTrap: !0,
            renderPopout: (e) => {
                let { closePopout: t } = e;
                return (0, l.jsx)(tM, { onClose: t });
            },
            align: "center",
            position: "top",
            animation: tc.Y.Animation.FADE,
            children: (e, u) => {
                let { onClick: c } = e,
                    { isShown: h } = u;
                return (0, l.jsx)(t3, {
                    ref: n,
                    iconComponent: tg.ClipsIcon,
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
var ni = n(944138);
let nr = j.memo(function () {
    let e = (0, V.bG)([tr.A], () => tr.A.enabled),
        t = (0, I.Mn)("StreamerModeNotice"),
        [n, i] = j.useState(!1);
    if ((!e && n && i(!1), !e || !t || n)) return null;
    let r = (0, l.jsxs)(te.$T, {
        color: te.Hv.STREAMER_MODE,
        className: ni.$X,
        children: [
            (0, l.jsx)(R.E, {
                tag: "span",
                variant: "body-sm/medium",
                color: "text-overlay-light",
                children: ey.intl.string(ey.t.q9K7jp),
            }),
            (0, l.jsx)(te.Z_, {
                className: ni.lI,
                onClick: () => tt.A.setEnabled(!1),
                noticeType: ej.kqX.STREAMER_MODE,
                children: ey.intl.string(ey.t.R9GHya),
            }),
        ],
    });
    return (0, l.jsx)(ti.qg, {
        noticeType: ej.kqX.STREAMER_MODE,
        variant: "status",
        type: "info",
        className: ni.td,
        message: ey.intl.string(ey.t.q9K7jp),
        primaryAction: { text: ey.intl.string(ey.t.R9GHya), onClick: () => tt.A.setEnabled(!1) },
        onDismiss: () => i(!0),
        legacy: r,
    });
});
function nl(e) {
    let { locked: t, interactiveWhenLocked: n } = e,
        i = (0, V.bG)([q.Ay], () => q.Ay.getVoiceChannelId()),
        r = (0, tn.sw)(),
        s = (0, V.bG)([X.A], () => X.A.getChannel(i)),
        a = null != s;
    return t && n
        ? (0, l.jsx)("div", {
              className: ni.KE,
              children: (0, l.jsxs)("div", {
                  className: ni.Pm,
                  children: [
                      (0, l.jsxs)("div", {
                          className: ni.qi,
                          children: [
                              (0, l.jsx)(t2, { voiceChannel: s, locked: !0 }),
                              (0, l.jsx)(t5, { voiceChannel: s, locked: !0 }),
                          ],
                      }),
                      a &&
                          (0, l.jsx)("div", {
                              className: C()(ni.qi, ni.SV),
                              children: (0, l.jsx)(t9, { voiceChannel: s, locked: !0 }),
                          }),
                  ],
              }),
          })
        : (0, l.jsxs)("div", {
              className: C()({ [ni.KE]: !0, [ni.xt]: t }),
              children: [
                  (0, l.jsx)(nr, {}),
                  (0, l.jsxs)("div", {
                      className: ni.Pm,
                      children: [
                          (0, l.jsxs)("div", {
                              className: ni.qi,
                              children: [
                                  (0, l.jsx)(t2, { voiceChannel: s, locked: t }),
                                  (0, l.jsx)(t5, { voiceChannel: s, locked: t }),
                                  (0, l.jsx)(t4, { voiceChannel: s, locked: t }),
                              ],
                          }),
                          (0, l.jsxs)("div", {
                              className: ni.qi,
                              children: [
                                  (0, l.jsx)(t6, { voiceChannel: s, locked: t }),
                                  (0, l.jsx)(t8, { voiceChannel: s, locked: t }),
                                  r && (0, l.jsx)(nn, { voiceChannel: s, locked: t }),
                              ],
                          }),
                          (0, l.jsx)("div", {
                              className: C()(ni.qi, a && ni.SV),
                              children: (0, l.jsx)(t9, { voiceChannel: s, locked: t }),
                          }),
                      ],
                  }),
                  a &&
                      (0, l.jsx)("div", { className: ni.Pm, children: (0, l.jsx)(nt, { voiceChannel: s, locked: t }) }),
              ],
          });
}
var ns = n(95362),
    na = n(994500),
    no = n(996439);
function nd(e, t) {
    return null == e ? null : e.isDM() ? (t.getUser(e.getRecipientId()) ?? null) : null;
}
function nu(e, t) {
    return null == e ? null : null != e.getGuildId() ? (t.getGuild(e.getGuildId()) ?? null) : null;
}
var nc = n(408278),
    nh = n(366605),
    nm = n(780338),
    ng = n(241541),
    np = n(320448),
    nf = n(646514),
    nx = n(446576),
    nA = n(683063),
    nE = n(789645),
    nS = n(387755),
    nI = n(945830),
    nv = n(461678),
    nj = n(142920),
    ny = n(95701),
    nC = n(543465),
    nb = n(914853),
    nT = n(249015),
    n_ = n(145567),
    nw = n(778712),
    nN = n(290863),
    nR = n(814690),
    nO = n(912156),
    nM = (((i = {})[(i.SIZE_24 = 24)] = "SIZE_24"), (i[(i.SIZE_40 = 40)] = "SIZE_40"), i);
function nD(e, t) {
    switch (t) {
        case "user":
        case "groupDm":
            return 24 === e ? nw._3.SIZE_24 : nw._3.SIZE_40;
        case "guild":
            return 24 === e ? tP.Ay.Sizes.SMALLER : tP.Ay.Sizes.MEDIUM;
        case "default":
            return 24 === e ? "sm" : "md";
        default:
            throw Error(`Unhandled icon type: ${String(t)}`);
    }
}
let nz = j.memo(function (e) {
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
        g = (0, V.bG)([nN.A], () => (null != h ? nN.A.getStatus(h) : null), [h]),
        p = (0, V.bG)([nN.A], () => null != h && nN.A.isMobileOnline(h), [h]);
    if (u || c)
        return (0, l.jsx)(nR.h, {
            channel: t ?? null,
            user: n,
            "aria-hidden": !0,
            size: nD(s, "user"),
            status: g,
            isMobile: p,
            isTyping: a,
            mentionCount: o,
            isMentionLowImportance: d,
        });
    if (null == i)
        return (0, l.jsx)(m.ChatIcon, { size: nD(s, "default"), color: nf.A.colors.INTERACTIVE_ICON_DEFAULT });
    {
        if (null == t) return (0, l.jsx)(tP.Ay, { guild: i, size: nD(s, "guild"), active: !0, showTooltip: !1 });
        let e = 40 === s ? nO.Q.MEDIUM_40 : nO.Q.TINY_24;
        return (0, l.jsx)(nO.A, { channel: t, guild: i, size: e, isTyping: a });
    }
});
var nk = n(769015);
function nP(e) {
    let { application: t, fallback: n } = e;
    return null == t
        ? n
        : (0, l.jsx)(nk.A, { game: t, size: nk.M.XSMALL, allowUnknownGameIcon: !0, unknownGameIconFallback: n });
}
var nV = n(350835),
    nL = n(429913),
    nG = n(34307),
    nU = n(313855),
    nF = n(276119);
function nY(e) {
    return null != e && (e.isDM() || e.isMultiUserDM());
}
function nH(e) {
    let { channel: t, pinsOpen: n, onTogglePinsPopout: i, onRequestClosePinsPopout: r } = e,
        s = j.useRef(null);
    return t?.id == null
        ? null
        : (0, l.jsx)(tc.Y, {
              targetElementRef: s,
              shouldShow: n,
              animation: tc.Y.Animation.NONE,
              position: "bottom",
              align: "right",
              autoInvert: !1,
              ignoreModalClicks: !0,
              onRequestClose: r,
              renderPopout: (e) =>
                  (0, l.jsx)(nI.A, {
                      ...e,
                      channel: t,
                      onJump: () => {
                          (0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                              type: $.Z5.TEXT_CHAT,
                              value: $.IP.PANEL_OPENED,
                              secondaryValue: "jumped",
                          });
                      },
                  }),
              clickTrap: !0,
              children: (e) => {
                  let { onClick: t, ...n } = e;
                  return (0, l.jsx)("div", {
                      ref: s,
                      children: (0, l.jsx)(en.m, {
                          text: ey.intl.string(ey.t["mp1N/2"]),
                          "aria-label": ey.intl.string(ey.t["mp1N/2"]),
                          children: (0, l.jsx)(nc.K, {
                              ...n,
                              icon: nh.PinIcon,
                              "aria-label": ey.intl.string(ey.t["mp1N/2"]),
                              size: "sm",
                              variant: "icon-only",
                              onClick: i,
                          }),
                      }),
                  });
              },
          });
}
function nW(e) {
    let { channel: t } = e,
        n = j.useRef(null),
        i = t?.id ?? null,
        r = t?.guild_id != null,
        [s, a] = (0, V.yK)(
            [nC.Ay],
            () =>
                r && null != i && null != t
                    ? [nC.Ay.isChannelMuted(t.getGuildId(), t.id), nC.Ay.resolvedMessageNotifications(t)]
                    : [!1, ej.orn.ALL_MESSAGES],
            [t, i, r],
        ),
        [o, d] = j.useState(!1),
        c = j.useCallback(() => {
            (d((e) => !e),
                (0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                    type: $.Z5.TEXT_CHAT,
                    value: $.IP.SETTINGS_OPENED,
                    secondaryValue: "notification_settings",
                }));
        }, []),
        h = ey.intl.string(ey.t.h850Ss),
        m = s || a !== ej.orn.ALL_MESSAGES ? nm.BellSlashIcon : u.BellIcon;
    return r && null != t
        ? (0, l.jsx)(tc.Y, {
              targetElementRef: n,
              shouldShow: o,
              animation: tc.Y.Animation.NONE,
              position: "bottom",
              align: "right",
              autoInvert: !1,
              onRequestClose: () => d(!1),
              renderPopout: (e) =>
                  (0, l.jsx)(nv.A, {
                      ...e,
                      channel: t,
                      navId: "overlay-channel-context",
                      label: ey.intl.string(ey.t.Xm41aV),
                  }),
              clickTrap: !0,
              children: (e) => {
                  let { onClick: t, ...i } = e;
                  return (0, l.jsx)("div", {
                      ref: n,
                      children: (0, l.jsx)(en.m, {
                          text: h,
                          "aria-label": h,
                          children: (0, l.jsx)(nc.K, {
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
function nZ(e) {
    let { channel: t, onStartPrivateCall: n, pinsOpen: i, onTogglePinsPopout: r, onRequestClosePinsPopout: s } = e;
    return nY(t)
        ? (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(en.m, {
                      text: ey.intl.string(ey.t.JJogjm),
                      "aria-label": ey.intl.string(ey.t.JJogjm),
                      children: (0, l.jsx)(nc.K, {
                          icon: tm.PhoneCallIcon,
                          "aria-label": ey.intl.string(ey.t.JJogjm),
                          size: "sm",
                          variant: "icon-only",
                          onClick: () => n(!1),
                      }),
                  }),
                  (0, l.jsx)(nH, { channel: t, pinsOpen: i, onTogglePinsPopout: r, onRequestClosePinsPopout: s }),
                  t.isMultiUserDM()
                      ? (0, l.jsx)(en.m, {
                            text: ey.intl.string(ey.t["LR+Ptf"]),
                            "aria-label": ey.intl.string(ey.t["LR+Ptf"]),
                            children: (0, l.jsx)(nc.K, {
                                icon: ng.GroupPlusIcon,
                                "aria-label": ey.intl.string(ey.t["LR+Ptf"]),
                                size: "sm",
                                variant: "icon-only",
                                onClick: () => {
                                    ((0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                                        type: $.Z5.INVITE,
                                        value: $.IP.PANEL_OPENED,
                                        secondaryValue: "add_members",
                                    }),
                                        (0, nj.Jz)({
                                            channel: t,
                                            onComplete: (e) => {
                                                (0, n_.D$)({
                                                    target: {
                                                        kind: n_.bB.CHANNEL,
                                                        channelId: e,
                                                        guildId: null,
                                                        messageId: null,
                                                    },
                                                    source: nG.B.MANUAL,
                                                    widgetType: ej.uss.TEXT_CHAT_V3,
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
function nX(e) {
    let { channel: t, pinsOpen: n, onTogglePinsPopout: i, onRequestClosePinsPopout: r } = e;
    return null == t || t.isPrivate()
        ? null
        : (0, l.jsxs)(l.Fragment, {
              children: [
                  (0, l.jsx)(nW, { channel: t }),
                  (0, l.jsx)(nH, { channel: t, pinsOpen: n, onTogglePinsPopout: i, onRequestClosePinsPopout: r }),
              ],
          });
}
function nB(e) {
    let t,
        { channel: n, user: i, guild: r, title: s, dragStart: a, dragging: o } = e,
        { hasFriendList: d } = (0, I.M8)("TextChatHeader"),
        [u, c] = j.useState(!1),
        h = (0, V.bG)([A.A], () => A.A.getChannelId(), []),
        m = n?.isDM() ? (i?.id ?? null) : null,
        g =
            ((t = (0, V.bG)(
                [nN.A],
                () => {
                    if (null != m)
                        return (
                            (function (e) {
                                for (let t of e)
                                    if (t.type === nV.$.PLAYING && null != t.application_id) return t.application_id;
                                return null;
                            })(nN.A.getActivities(m)) ?? void 0
                        );
                },
                [m],
            )),
            (0, nL.h)(t) ?? void 0),
        p = h === n?.id,
        f = ey.intl.string(nU.default.tYPfF2),
        x = (0, V.bG)([X.A], () => (n?.isThread() && null != n.parent_id ? X.A.getChannel(n.parent_id) : null), [n]),
        E = (0, V.bG)([eS.default, na.A], () => (null != x ? (0, tj.m1)(x, eS.default, na.A) : null), [x]),
        S = j.useMemo(() => {
            var e, t;
            return (
                (e = n),
                (t = i),
                null == e
                    ? null
                    : e.isDM() && null != t
                      ? na.A.isFriend(t.id)
                          ? { tab: nb.x.FRIENDS, targetId: t.id }
                          : null
                      : (0, ny.ke)(e.type)
                        ? { tab: nb.x.MESSAGES, targetId: e.id }
                        : (0, ny.ay)(e.type)
                          ? { tab: nb.x.VOICE, targetId: e.id }
                          : null
            );
        }, [n, i]),
        v = j.useCallback(
            (e) => {
                nY(n) &&
                    ((0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                        type: $.Z5.CALL_BUTTON,
                        value: $.IP.ENABLED,
                        secondaryValue: e ? "video" : "voice",
                    }),
                    nS.A.call(n.id, e, !0, n.isDM() ? n.getRecipientId() : null));
            },
            [n],
        ),
        y = j.useCallback(() => {
            n?.id != null &&
                c((e) => {
                    let t = !e;
                    return (
                        t &&
                            (0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                                type: $.Z5.TEXT_CHAT,
                                value: $.IP.PANEL_OPENED,
                                secondaryValue: "pins",
                            }),
                        t
                    );
                });
        }, [n?.id]);
    return (0, l.jsxs)("div", {
        className: C()(nF.XV, o && nF.cB),
        onMouseDown: (e) => {
            0 === e.button && a(eD.P.MOVE, e.clientX, e.clientY);
        },
        children: [
            (0, l.jsxs)("div", {
                className: nF.LD,
                children: [
                    (0, l.jsx)("div", {
                        className: nF.gr,
                        children: (0, l.jsx)(nP, {
                            application: g,
                            fallback: (0, l.jsx)(nz, { channel: null, user: i, guild: r, size: nM.SIZE_24 }),
                        }),
                    }),
                    (0, l.jsxs)("div", {
                        className: nF.G1,
                        children: [
                            (function () {
                                if (null != m) return null;
                                let e = (0, ty.gU)(n, r);
                                return null != e ? (0, l.jsx)(e, { className: nF.gr, size: "xs" }) : null;
                            })(),
                            null != x && null != E
                                ? (0, l.jsxs)(l.Fragment, {
                                      children: [
                                          (0, l.jsx)(N.D, {
                                              className: nF.oH,
                                              onMouseDown: (e) => e.stopPropagation(),
                                              onClick: (e) => {
                                                  (e.stopPropagation(),
                                                      (0, n_.D$)({
                                                          target: {
                                                              kind: n_.bB.CHANNEL,
                                                              channelId: x.id,
                                                              guildId: x.getGuildId?.() ?? x.guild_id ?? null,
                                                              messageId: null,
                                                          },
                                                          source: nG.B.MANUAL,
                                                          widgetType: ej.uss.TEXT_CHAT_V3,
                                                      }));
                                              },
                                              children: (0, l.jsx)(R.E, {
                                                  variant: "body-sm/medium",
                                                  color: "text-muted",
                                                  children: E,
                                              }),
                                          }),
                                          (0, l.jsx)(np.ChevronSmallRightIcon, {
                                              className: nF.ln,
                                              size: "xs",
                                              color: nf.A.colors.TEXT_MUTED,
                                          }),
                                      ],
                                  })
                                : null,
                            (0, l.jsxs)(R.E, {
                                className: nF.DD,
                                variant: "body-sm/medium",
                                color: "text-strong",
                                children: [
                                    s,
                                    g?.name != null && "" !== g.name
                                        ? (0, l.jsx)(R.E, {
                                              tag: "span",
                                              className: nF.X7,
                                              variant: "body-xs/medium",
                                              color: "text-muted",
                                              children: ey.intl.formatToPlainString(nU.default.x1k3cO, {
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
                className: nF.IE,
                onMouseDown: (e) => {
                    e.stopPropagation();
                },
                children: [
                    (0, l.jsx)(nZ, {
                        channel: n,
                        onStartPrivateCall: v,
                        pinsOpen: u,
                        onTogglePinsPopout: y,
                        onRequestClosePinsPopout: () => c(!1),
                    }),
                    (0, l.jsx)(nX, {
                        channel: n,
                        pinsOpen: u,
                        onTogglePinsPopout: y,
                        onRequestClosePinsPopout: () => c(!1),
                    }),
                    d &&
                        null != S &&
                        (0, l.jsx)(nT.j, {
                            tab: S.tab,
                            targetId: S.targetId,
                            widgetType: ej.uss.TEXT_CHAT_V3,
                            shouldStopPropagation: !1,
                        }),
                    n?.id != null &&
                        (p
                            ? (0, l.jsx)(en.m, {
                                  text: f,
                                  "aria-label": f,
                                  children: (0, l.jsx)(nc.K, {
                                      icon: nx.MinimizeIcon,
                                      "aria-label": f,
                                      size: "sm",
                                      variant: "icon-only",
                                      onClick: () => {
                                          ((0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                                              type: $.Z5.TEXT_CHAT,
                                              value: $.IP.CLOSED_TEXT_CHAT,
                                              secondaryValue: "minimize_voice",
                                          }),
                                              (0, n_.S$)({ minimized: !0 }));
                                      },
                                  }),
                              })
                            : (0, l.jsx)(nA.u, {
                                  title: ey.intl.string(nU.default.ERApc4),
                                  body: ey.intl.string(nU.default.PBVXVW),
                                  children: (0, l.jsx)(nc.K, {
                                      icon: nE.XSmallIcon,
                                      "aria-label": ey.intl.string(nU.default.ERApc4),
                                      size: "sm",
                                      variant: "icon-only",
                                      onClick: (e) => {
                                          e.shiftKey
                                              ? ((0, $.YX)(ej.uss.TEXT_CHAT_V3, {
                                                    type: $.Z5.TEXT_CHAT,
                                                    value: $.IP.CLOSED_TEXT_CHAT,
                                                    secondaryValue: "close_all",
                                                }),
                                                (0, n_.$p)())
                                              : (0, n_.lu)({
                                                    channelId: n.id,
                                                    widgetType: ej.uss.TEXT_CHAT_V3,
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
var nq = n(602853),
    nK = n(941971),
    nJ = n(217366),
    nQ = n(485296),
    n$ = n(741961),
    n0 = n(73153),
    n1 = n(308528);
let n3 = new Set();
async function n2(e) {
    if (!n3.has(e)) {
        n3.add(e);
        try {
            let t = await n1.A.fetchChannel(e),
                n = (0, ny.UE)(t);
            n0.h.dispatch({ type: "CHANNEL_CREATE", channel: n });
            let i = n.getGuildId?.() ?? n.guild_id ?? null;
            if (null != i) return void n1.A.preload(i, n.id);
        } catch {}
    }
}
var n5 = n(835078),
    n4 = (((r = {}).DEFAULT = "DEFAULT"), (r.CHANNEL_TYPE = "CHANNEL_TYPE"), r);
let n6 = j.memo(function (e) {
    let { channelId: t, selectedVoiceChannelId: i, iconVariant: r = "DEFAULT" } = e,
        s = null != i && t === i,
        a = (0, V.bG)([S.A], () => S.A.getSelectedChannelId() === t, [t]),
        o = (0, V.bG)([S.A], () => S.A.getVoiceChatMinimized()),
        d = (0, nq.r)(nf.A.colors.ICON_STATUS_ONLINE),
        u = (0, V.bG)([nQ.A], () => !!s && !!(nQ.A.isAnyoneElseSpeaking() || nQ.A.isCurrentUserSpeaking()), [s]),
        [c, h] = j.useState(!1),
        { mentionCount: p, isMentionLowImportance: f } = (0, V.cf)(
            [nJ.Ay],
            () =>
                null != t
                    ? {
                          mentionCount: nJ.Ay.getMentionCount(t),
                          isMentionLowImportance: nJ.Ay.getIsMentionLowImportance(t),
                      }
                    : { mentionCount: 0, isMentionLowImportance: !1 },
            [t],
        ),
        {
            label: A,
            user: E,
            guild: I,
            channel: v,
        } = (0, V.cf)(
            [X.A, x.A, eS.default, na.A],
            () => {
                let e = X.A.getChannel(t) ?? null;
                if (null == e) return { label: ey.intl.string(ey.t.zLZPmk), user: null, guild: null, channel: null };
                let n = (0, tj.m1)(e, eS.default, na.A);
                return { label: n, user: nd(e, eS.default), guild: nu(e, x.A), channel: e };
            },
            [t],
        );
    j.useEffect(() => {
        null == v && n2(t);
    }, [v, t]);
    let y = (0, V.bG)(
            [n$.A, eS.default],
            () => {
                if (null == v) return !1;
                let e = eS.default.getCurrentUser()?.id ?? null,
                    t = n$.A.getTypingUsers(v.id);
                for (let n in t) if (n !== e) return !0;
                return !1;
            },
            [v],
        ),
        b = (0, V.bG)(
            [nJ.Ay],
            () => {
                let e = v?.id;
                return null != e && nJ.Ay.hasUnread(e);
            },
            [v],
        ),
        T = (0, l.jsx)("div", {
            className: n5.St,
            children: (function () {
                let e = v?.isPrivate() ?? !1;
                if ("CHANNEL_TYPE" === r && !e) {
                    let e = (0, ty.gU)(v, I);
                    e ??= m.ChatIcon;
                    let t = s && !o && u,
                        n = { boxShadow: "none" },
                        i = d.rgba({ opacity: 0.85 }),
                        r = d.rgba({ opacity: 0.45 });
                    return (
                        t && (n.boxShadow = `0 0 0 2px rgba(${i}), 0 0 12px 2px rgba(${r})`),
                        (0, l.jsx)("div", {
                            className: C()(n5.s, a && n5.lJ),
                            style: n,
                            children: (0, l.jsx)(e, {
                                className: n5.Yc,
                                size: "sm",
                                color: a ? nf.A.colors.WHITE : nf.A.colors.ICON_STATUS_ONLINE,
                            }),
                        })
                    );
                }
                return (0, l.jsx)(nz, {
                    channel: v,
                    user: E,
                    guild: I,
                    isSelected: a,
                    size: nM.SIZE_40,
                    isTyping: y,
                    mentionCount: p,
                    isMentionLowImportance: f,
                });
            })(),
        }),
        _ = (function (e) {
            let { channel: t, guild: i, user: r } = e;
            return j.useCallback(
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
                                    (0, l.jsx)(e, { ...n, channel: t, selected: !1, widgetType: ej.uss.TEXT_CHAT_V3 });
                            });
                        if (t.isDM() && null != r)
                            return void (0, g.L3)(e, async () => {
                                let { default: e } = await Promise.all([
                                    n.e(463317),
                                    n.e(926132),
                                    n.e(893190),
                                    n.e(146652),
                                    n.e(189673),
                                    n.e(491001),
                                    n.e(576432),
                                    n.e(797558),
                                    n.e(451162),
                                    n.e(229787),
                                    n.e(576665),
                                    n.e(245996),
                                    n.e(700792),
                                    n.e(552172),
                                    n.e(242204),
                                    n.e(529422),
                                    n.e(823427),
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
                                        widgetType: ej.uss.TEXT_CHAT_V3,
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
                                return (n) => (0, l.jsx)(e, { ...n, channel: t, widgetType: ej.uss.TEXT_CHAT_V3 });
                            });
                        if ((0, ny.ay)(t.type)) {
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
                                    n.e(581609),
                                    n.e(694138),
                                    n.e(958262),
                                    n.e(318663),
                                    n.e(221905),
                                ]).then(n.bind(n, 769192));
                                return (n) =>
                                    (0, l.jsx)(e, { ...n, channel: t, guild: i, widgetType: ej.uss.TEXT_CHAT_V3 });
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
                                    (0, l.jsx)(e, { ...n, channel: t, guild: i, widgetType: ej.uss.TEXT_CHAT_V3 });
                            });
                    }
                },
                [t, i, r],
            );
        })({ channel: v, guild: I, user: E }),
        w = v?.isPrivate() ?? !1,
        R = I?.name ?? "",
        O = w ? void 0 : A,
        M = w ? A : "" !== R ? R : A,
        D = (() => {
            if (null == v || w) return null;
            let e = (0, ty.gU)(v, I);
            return ((e ??= m.ChatIcon), (0, l.jsx)(e, { size: "sm", color: nf.A.colors.INTERACTIVE_ICON_DEFAULT }));
        })();
    return null == v
        ? (0, l.jsx)("div", { className: n5.R })
        : (0, l.jsx)(nA.u, {
              title: O,
              body: M,
              asset: D,
              assetSize: 20,
              "aria-label": A,
              children: (0, l.jsxs)(N.D, {
                  className: n5.pc,
                  focusProps: { offset: 4 },
                  onClick: () => {
                      (s && (0, n_.S$)({ minimized: !1 }),
                          (0, n_.D$)({
                              target: { kind: n_.bB.CHANNEL, channelId: t, guildId: I?.id ?? null, messageId: null },
                              source: nG.B.MANUAL,
                              widgetType: ej.uss.TEXT_CHAT_V3,
                          }));
                  },
                  onContextMenu: _,
                  onMouseEnter: () => h(!0),
                  onMouseLeave: () => h(!1),
                  children: [
                      T,
                      (0, l.jsx)("div", {
                          className: n5.vT,
                          children: (0, l.jsx)(nK.A, { selected: a, hovered: c, unread: b }),
                      }),
                  ],
              }),
          });
});
var n8 = n(138399),
    n9 = n(5206),
    n7 = n(355622),
    ie = n(596344),
    it = n(576705),
    ii = n(203982),
    ir = n(973196),
    il = n(727961);
function is(e) {
    let t,
        n,
        i,
        r,
        s,
        a,
        { selectedChannelId: o } = e,
        d = (0, V.bG)([X.A], () => X.A.getChannel(o), [o]),
        u = (0, eU.A)(),
        c = (0, V.bG)(
            [x.A],
            () =>
                (function (e, t) {
                    if (null == e) return null;
                    let n = e.getGuildId();
                    return null == n ? null : (t.getGuild(n) ?? null);
                })(d, x.A),
            [d],
        ),
        h = (0, ir.A)();
    return ((t = d?.id ?? null),
    (n = j.useRef(new Set())),
    (i = (0, V.bG)([ie.A], () => (null != t ? ie.A.getMessages(t) : null), [t])),
    (r = (0, V.bG)([it.A], () => it.A.can(ej.xBc.READ_MESSAGE_HISTORY, d), [d])),
    (s = i?.first() ?? null),
    (a = null != d && null == s && null != i && !i.loadingMore && !i.ready && !i.hasFetched && r),
    j.useEffect(() => {
        null == t || (!n.current.has(t) && a && (n.current.add(t), n8.A.fetchMessages({ channelId: t, limit: 50 })));
    }, [t, a]),
    j.useEffect(() => {
        if (null == o || h) return;
        let e = u.requestAnimationFrame(() => {
            ii._.dispatchToLastSubscribed(ej.jej.TEXTAREA_FOCUS, { channelId: o });
        });
        return () => u.cancelAnimationFrame(e);
    }, [o, u, h]),
    null != d)
        ? (0, l.jsx)("div", {
              className: il.Q,
              children: (0, l.jsx)("div", {
                  className: il.T,
                  children: (0, l.jsx)(n9.A, { channel: d, guild: c, chatInputType: n7.oU.OVERLAY }, d.id),
              }),
          })
        : null;
}
var ia = n(722185);
function io(e) {
    let { dragStart: t, dragging: n } = e,
        [i, r] = (0, V.bG)([S.A], () => S.A.getSessionEntries(), [], no.D),
        s = (0, V.bG)([S.A], () => S.A.getSelectedChannelId()),
        a = (0, V.bG)([S.A], () => S.A.getVoiceChatMinimized()),
        o = (0, V.bG)([X.A], () => (null != s ? (X.A.getChannel(s) ?? null) : null), [s]);
    j.useEffect(() => {
        null == s || (null == o && n2(s));
    }, [o, s]);
    let d = (0, V.bG)([x.A], () => nu(o, x.A), [o]),
        u = (0, V.bG)([A.A], () => A.A.getChannelId(), []),
        c = j.useMemo(() => (null == u || 0 === r ? i : i.filter((e) => e.channelId !== u)), [i, r, u]),
        h = (0, $.Dk)(() => {
            let e = new Set();
            for (let t of (null != u && e.add(u), c)) e.add(t.channelId);
            return e;
        }, [c, u, r]),
        { shownUserIds: g, contentInventoryIds: p } = j.useMemo(
            () =>
                (function (e) {
                    let t = new Set(),
                        n = new Set();
                    for (let i of e) {
                        let e = X.A.getChannel(i) ?? null;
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
        f = (0, $.Dk)(() => g, [g]),
        I = (0, $.Dk)(() => p, [p]);
    j.useEffect(() => {
        (0 !== f.size || 0 !== I.size) &&
            (0, $.Y)(ej.uss.TEXT_CHAT_V3, {
                locked: E.default.isInstanceLocked(),
                shownUserIds: Array.from(f),
                liveUserIds: [],
                contentInventoryIds: Array.from(I),
            });
    }, [f, I]);
    let v = (0, V.bG)([eS.default], () => nd(o, eS.default)),
        y = (0, V.bG)(
            [eS.default, na.A],
            () => (null == o ? ey.intl.string(nU.default.uhJexs) : (0, tj.m1)(o, eS.default, na.A)),
            [o],
        ),
        C = (0, V.bG)(
            [X.A],
            () => {
                if (null != u && null != X.A.getChannel(u)) return !0;
                if (0 === r) return !1;
                for (let e of i) if (null != X.A.getChannel(e.channelId)) return !0;
                return !1;
            },
            [i, u, r],
        ),
        b = null != s && !(a && s === u);
    return C
        ? (0, l.jsxs)("div", {
              className: ia.kL,
              children: [
                  (0, l.jsx)("nav", {
                      className: ia.pz,
                      "aria-label": ey.intl.string(nU.default["2yFtJ1"]),
                      onMouseDown: (e) => {
                          0 === e.button && t(eD.P.MOVE, e.clientX, e.clientY);
                      },
                      children: (0, l.jsxs)(ns.d_, {
                          children: [
                              null != u
                                  ? (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            (0, l.jsx)(
                                                n6,
                                                {
                                                    channelId: u,
                                                    selectedVoiceChannelId: u,
                                                    iconVariant: n4.CHANNEL_TYPE,
                                                },
                                                `tiv-${u}`,
                                            ),
                                            c.length > 0 ? (0, l.jsx)("hr", { className: ia.mF }) : null,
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
                            className: ia.oM,
                            children: [
                                (0, l.jsx)(nB, { channel: o, user: v, guild: d, title: y, dragStart: t, dragging: n }),
                                (0, l.jsx)(is, { selectedChannelId: s }),
                            ],
                        })
                      : null,
              ],
          })
        : (0, l.jsx)(J.g, { emptyText: ey.intl.string(nU.default["xpv/t5"]), icon: m.ChatIcon });
}
let id = j.memo(function (e) {
    let { locked: t, dragStart: n, dragging: i } = e;
    return t ? null : (0, l.jsx)(io, { dragStart: n, dragging: i });
});
var iu = n(175203),
    ic = n(163432),
    ih = n(799808),
    im = n(88525);
let ig = j.memo(function (e) {
        let { participant: t, channel: n, context: i } = e,
            r = t.user?.id;
        return (0, V.bG)([eE.Ay], () => null != t.user && null != i && null != n && eE.Ay.isLocalVideoDisabled(r, i), [
            r,
            t.user,
            i,
            n,
        ])
            ? null
            : (0, l.jsx)(iu.Ay, { ...e });
    }),
    ip = j.memo(function (e) {
        let {
                context: t = t$.x.DEFAULT,
                participants: i,
                locked: r,
                channel: s,
                width: a,
                height: o,
                shouldDisplay: d,
            } = e,
            u = j.useCallback(
                (e, i) => {
                    let r = e.user;
                    ((0, $.YX)(ej.uss.VIDEO, { type: $.Z5.CAMERA, value: $.IP.SETTINGS_OPENED, userId: r?.id }),
                        (0, g.L3)(i, async () => {
                            let { default: e } = await Promise.all([
                                n.e(463317),
                                n.e(926132),
                                n.e(893190),
                                n.e(146652),
                                n.e(189673),
                                n.e(576432),
                                n.e(797558),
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
                                        (0, $.YX)(ej.uss.VIDEO, {
                                            type: $.Z5.GO_LIVE,
                                            value: $.IP.ENABLED,
                                            userId: r?.id,
                                        });
                                    },
                                });
                        }));
                },
                [t],
            ),
            c = (0, $.Dk)(() => new Set(i.map((e) => e.user?.id)), [i]);
        j.useEffect(() => {
            d &&
                (0, $.Y)(ej.uss.VIDEO, {
                    locked: E.default.isInstanceLocked(),
                    shownUserIds: Array.from(c),
                    liveUserIds: Array.from(c),
                    contentInventoryIds: [],
                });
        }, [c, d]);
        let h = j.useMemo(() => ({ width: a, height: o }), [a, o]);
        return (0, l.jsx)(l.Fragment, {
            children: i.map((e) =>
                (0, l.jsx)(
                    ig,
                    {
                        participant: e,
                        width: a,
                        className: im.Vs,
                        containerStyle: h,
                        fit: ef.$.COVER,
                        channel: s,
                        popoutType: ec.N.OVERLAY,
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
    ix = j.memo(function (e) {
        let {
                context: t = t$.x.DEFAULT,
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
        j.useEffect(() => {
            (0, ih.j_)({ locked: r, pinned: a.pinned, widget: a.type, isPreviewingInGame: !1 }, g);
        }, [r, a, g]);
        let p = j.useMemo(() => ({ opacity: a.opacity }), [a.opacity]),
            f = j.useMemo(() => C()({ [im.wb]: !0, [im.Vd]: !m, [im.R]: !g && r }), [m, g, r]);
        return 0 !== n.length || r
            ? null == o
                ? null
                : (0, l.jsx)("div", {
                      ref: h,
                      className: f,
                      style: p,
                      children: (0, l.jsx)(ip, {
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
                    children: (0, l.jsx)(J.g, {
                        emptyText: ey.intl.string(ey.t.aTiM42),
                        icon: s.VideoIcon,
                        absolute: !0,
                    }),
                })
              : null;
    }),
    iA = (e) => {
        let { widget: t, computedSize: n, borderWidth: i, padding: r, containerSpecs: l } = e;
        if (!(0, eG.cv)(t)) return n;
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
function iE(e) {
    let t = (0, V.bG)([q.Ay, X.A], () => X.A.getChannel(q.Ay.getVoiceChannelId())),
        n = 2 * e.padding + 2 * e.borderWidth,
        i = t?.id,
        [r, s] = (0, V.bG)(
            [F.A],
            () => (null == i ? [[], 0] : [F.A.getVideoParticipants(i), F.A.getParticipantsVersion(i)]),
            [i],
            no.D,
        ),
        a = "boolean" != typeof e.widget.meta.horizontal || e.widget.meta.horizontal,
        { width: o = e.width - n, height: d = e.height - n, ref: u } = (0, eR.Ay)(e.locked, e.widget.pinned),
        { participantTileWidth: c, visibleParticipants: h } = (0, ic.i)(a ? o : d, r, {
            tileWidth: 192,
            tileMinWidth: 120,
            tileMargin: 4,
            limit: 8,
            cropSelfVideo: !0,
            version: s,
        }),
        m = (0, V.bG)([H.A], () => H.A.getWindowState(e0.f)),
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
                l = j.useRef(r);
            (j.useLayoutEffect(() => {
                l.current = r;
            }),
                j.useLayoutEffect(() => {
                    let {
                        size: e,
                        id: n,
                        containerWidth: i,
                        containerHeight: r,
                        widget: s,
                        widgetLayoutSpecs: a,
                    } = l.current;
                    if (!((t && e.height > e.width) || (!t && e.width > e.height))) return;
                    let { width: o, height: d } = iA({
                        ...a,
                        widget: s,
                        operation: eD.P.RESIZE_NORTH,
                        computedSize: { width: r, height: i },
                        originSize: { width: r, height: i },
                    });
                    (0, eo.Ju)({ widgetId: n, size: { fixed: !0, width: o, height: d } });
                }, [t]));
        })({ horizontal: a, widget: e.widget, widgetLayoutSpecs: g }),
        (0, l.jsx)(ix, {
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
var iS = n(502812),
    iI = n(968898),
    iv = n(663417),
    ij = n(329921),
    iy = n(828936),
    iC = n(625180),
    ib = n(91242),
    iT = n(481484),
    i_ = n(165610),
    iw = n(258576),
    iN = n(408454),
    iR = n(697252);
function iO(e) {
    let { applicationId: t } = e,
        n = (0, iT.A)(),
        i = (0, i_.VA)(t, i_.ZN),
        { launched: r, refreshing: s } = (0, V.cf)(
            [ib.A],
            () => {
                let e = ib.A.getFrame(i),
                    t = (0, i_.x1)(e) && (0, i_.zB)(e) === e0.f;
                return { launched: t, refreshing: t && e.data.proxyTicketRefreshing };
            },
            [i],
        ),
        a = (0, iy.l)(i);
    if (n || !r) return null;
    let o = ey.intl.string(a ? iw.default.Hvyhm9 : iw.default.GDbtb6);
    return (0, l.jsx)(en.m, {
        text: o,
        "aria-label": o,
        asContainer: !0,
        children: (0, l.jsxs)(N.D, {
            "aria-label": o,
            "aria-disabled": s,
            className: C()(iN.x6, iR.x),
            onClick: () => {
                s || iC.A.refreshProxyTicket(i);
            },
            children: [
                (0, l.jsx)(iv.RefreshIcon, { size: "xxs", color: nf.A.colors.INTERACTIVE_TEXT_ACTIVE }),
                a && (0, l.jsx)(ij.N, { className: iR.f, size: "sm", variant: "notification" }),
            ],
        }),
    });
}
var iM = n(39623),
    iD = n(952270),
    iz = n(955639),
    ik = n(679737),
    iP = n(932183),
    iV = n(37595),
    iL = n(442331),
    iG = n(787763);
let iU = [...iV.g, p.A, iz.A, iL.A];
function iF(e, t) {
    let n = (0, iV.V)(),
        i = (0, iP.s)(e),
        r = iz.A.getOverride(e, n);
    return {
        game: n,
        shownInGame: (0, ik.b8)({ pinned: t, targeting: i, game: n, override: r }),
        shownByDefault: (0, ik.b8)({ pinned: t, targeting: i, game: n, override: null }),
        hasOverride: null != r,
    };
}
function iY(e, t) {
    return e.hasGame === t.hasGame && e.shownInGame === t.shownInGame && e.hasOverride === t.hasOverride;
}
function iH(e) {
    let { applicationId: t, pinned: n } = e,
        i = (0, iT.A)(),
        r = (0, V.bG)(
            [iG.Ay, tJ.A, iz.A, p.A, iL.A],
            () => {
                let e = (0, iV.V)(iG.Ay, tJ.A),
                    i = (0, iP.s)(t, p.A, iL.A),
                    r = iz.A.getOverride(t, e);
                return {
                    hasGame: null != e,
                    shownInGame: (0, ik.b8)({ pinned: n, targeting: i, game: e, override: r }),
                    hasOverride: null != r,
                };
            },
            [t, n],
            iY,
        );
    if (i || !r.hasGame) return null;
    let s = ey.intl.string(
            r.hasOverride ? iw.default.IigTLE : r.shownInGame ? iw.default["+E+hQR"] : iw.default.CEYbWc,
        ),
        a = r.shownInGame ? iM.EyeIcon : iD.EyeSlashIcon;
    return (0, l.jsx)(en.m, {
        text: s,
        "aria-label": s,
        asContainer: !0,
        children: (0, l.jsx)(N.D, {
            "aria-label": s,
            className: C()(iN.x6, r.hasOverride && iN.vu),
            onClick: () =>
                (function (e, t) {
                    let { game: n, shownByDefault: i, hasOverride: r } = iF(e, t);
                    null != n &&
                        n0.h.dispatch({
                            type: "CONJURE_OVERLAY_SESSION_OVERRIDE_SET",
                            applicationId: e,
                            sessionKey: (0, iz.m)(n),
                            pid: n.pid,
                            override: r ? null : i ? "hide" : "show",
                        });
                })(t, n),
            children: (0, l.jsx)(a, {
                size: "xxs",
                color: r.hasOverride ? nf.A.colors.BACKGROUND_BRAND : nf.A.colors.INTERACTIVE_TEXT_ACTIVE,
            }),
        }),
    });
}
var iW = n(378859),
    iZ = n(269094),
    iX = n(206600),
    iB = n(885574),
    iq = n(738188),
    iK = n(192308),
    iJ = n(998979),
    iQ = n(276983),
    i$ = n(908276);
let i0 = {};
class i1 extends V.Ay.Store {
    static displayName = "ConjureOverlayFrameStateStore";
    getState(e) {
        return i0[e] ?? "loading";
    }
}
let i3 = new i1(n0.h, {
    CONJURE_OVERLAY_FRAME_STATE_SET: function (e) {
        let { applicationId: t, state: n } = e;
        if ((i0[t] ?? null) === n) return !1;
        if (null == n) {
            let { [t]: e, ...n } = i0;
            i0 = n;
            return;
        }
        i0 = { ...i0, [t]: n };
    },
});
var i2 = n(260498),
    i5 = n(743082),
    i4 = n(395771),
    i6 = n(207228),
    i8 = n(760751),
    i9 = n(365010);
let i7 = {
        loading: [iw.default.Byq40w, iw.default["1G9dze"]],
        widget_error: [iw.default["r/q2ZV"], iw.default["+zyAZG"]],
        settings_failed: [iw.default["r/q2ZV"], iw.default.sruCpA],
        capture_unsupported: [iw.default.VbHWcJ, iw.default.lEHEE0],
        capture_permission_denied: [iw.default.C50P6S, iw.default.gtSpnM],
        capture_permission_needed: [iw.default.QEWLxM, iw.default.V4JE4O],
        game_not_detected: [iw.default["nE+IU9"], iw.default.gasAgy],
        game_unrecognized: [iw.default.ugCzav, iw.default.yNdjCb],
        game_not_targeted: [iw.default.HeyO5h, iw.default.SeFhTU],
        capture_failed: [iw.default.q1uPES, iw.default.lAZ5NF],
    },
    re = {
        loading: iB.CircleInformationIcon,
        widget_error: iq.WarningIcon,
        settings_failed: iq.WarningIcon,
        capture_unsupported: iq.WarningIcon,
        capture_permission_denied: iq.WarningIcon,
        capture_permission_needed: iq.WarningIcon,
        game_not_detected: iq.WarningIcon,
        game_unrecognized: iq.WarningIcon,
        game_not_targeted: iB.CircleInformationIcon,
        capture_failed: iq.WarningIcon,
    };
function rt(e, t) {
    return e.status === t.status && e.gameName === t.gameName && e.targetedGames === t.targetedGames;
}
function rn(e) {
    let { applicationId: t } = e,
        n = (0, iT.A)(),
        {
            status: i,
            gameName: r,
            targetedGames: s,
        } = (0, V.bG)(
            [iG.Ay, tJ.A, i3, p.A, iz.A, iJ.A, i4.A, iL.A, i8.A],
            () => {
                let e = (0, iV.V)(iG.Ay, tJ.A),
                    n = iJ.A.getDecision(t, "screen_capture"),
                    i = i4.A.getFailure(t),
                    r = (0, iP.s)(t, p.A, iL.A),
                    l = (function (e) {
                        let {
                            frameState: t,
                            usesCapture: n,
                            captureSupported: i,
                            permission: r,
                            targeting: l,
                            game: s,
                            override: a,
                            captureFailure: o,
                        } = e;
                        if ("error" === t) return "widget_error";
                        if ("loading" === t) return "loading";
                        if (l?.mode === "pending" && "show" !== a)
                            return !0 === l.failed ? "settings_failed" : "loading";
                        let d = null != l && "specific" === l.mode;
                        if (!n && !d) return null;
                        if (n) {
                            if (!i) return "capture_unsupported";
                            if ("denied" === r) return "capture_permission_denied";
                            if (null == r) return "capture_permission_needed";
                        }
                        if (null == s) return "game_not_detected";
                        if ("show" !== a) {
                            let e = (0, ik.u8)(l, s);
                            if ("unrecognized" === e) return "game_unrecognized";
                            if ("no_match" === e) return "game_not_targeted";
                        }
                        return n && "hide" !== a && null != o ? "capture_failed" : null;
                    })({
                        frameState: i3.getState(t),
                        usesCapture: null != n || null != i || i4.A.hasRequested(t),
                        captureSupported: (0, iQ.yG)("screen_capture") && (0, i6.y8)(),
                        permission: n,
                        targeting: r,
                        game: e,
                        override: iz.A.getOverride(t, e),
                        captureFailure: i,
                    }),
                    s =
                        "game_not_targeted" === l && null != r
                            ? (function (e, t, n) {
                                  let i = e.filter((e) => null != e && "" !== e.trim());
                                  if (0 === i.length) return null;
                                  let r = i.length > 3 ? [...i.slice(0, 3), t(i.length - 3)] : i;
                                  return new Intl.ListFormat(n, { type: "conjunction" }).format(r);
                              })(
                                  r.application_ids.map((e) => i8.A.getDetectableGame(e)?.name),
                                  (e) => ey.intl.formatToPlainString(iw.default["VFY/kC"], { count: e }),
                                  ey.intl.currentLocale,
                              )
                            : null;
                return { status: l, gameName: e?.name ?? null, targetedGames: s };
            },
            [t],
            rt,
        ),
        a = (0, V.bG)([p.A], () => p.A.getProject(t)?.name, [t]),
        o = (0, V.bG)([p.A], () => p.A.getProject(t)?.id, [t]),
        d = (0, V.bG)(
            [p.A, i2.Ay],
            () => {
                let e = p.A.getProject(t),
                    n = null != e ? (i2.Ay.getProject(e.id) ?? e) : null;
                return null != n && (0, i2.jf)(n);
            },
            [t],
        );
    if (n || null == i) return null;
    let [u, c] = i7[i],
        h = {
            appName: null != a && "" !== a ? a : ey.intl.string(iw.default.nXsF71),
            gameName: r ?? ey.intl.string(iw.default.RkGT9E),
        },
        m = ey.intl.formatToPlainString(u, h),
        g =
            "game_not_targeted" === i
                ? null != s
                    ? ey.intl.formatToPlainString(d ? iw.default.SeFhTU : iw.default["6C2bgU"], { games: s })
                    : ey.intl.string(d ? iw.default["8vxkbb"] : iw.default.rd2xXE)
                : ey.intl.formatToPlainString(c, h),
        f = re[i],
        x =
            "capture_permission_needed" === i || "capture_permission_denied" === i
                ? {
                      text: ey.intl.string(iw.default.bGDxnW),
                      variant: "primary",
                      onClick: () => {
                          var e;
                          return (
                              (e = h.appName),
                              void ("denied" === iJ.A.getDecision(t, "screen_capture") &&
                                  n0.h.dispatch({
                                      type: "CONJURE_DEVICE_PERMISSIONS_RESET",
                                      applicationId: t,
                                      permissions: ["screen_capture"],
                                  }),
                              (0, i$.Ay)({
                                  applicationId: t,
                                  appName: e,
                                  iframeId: null,
                                  permissions: ["screen_capture"],
                                  modalContextKey: (0, iK.TI)(ej.BRT.OVERLAY),
                              }))
                          );
                      },
                  }
                : "settings_failed" === i && null != o
                  ? { text: ey.intl.string(iw.default.o9LC3H), variant: "secondary", onClick: () => (0, i5.fD)(o) }
                  : "game_unrecognized" === i || "game_not_targeted" === i
                    ? {
                          text: ey.intl.string(iw.default.P9lk1I),
                          variant: "secondary",
                          onClick: () => {
                              let e;
                              null != (e = (0, iV.V)()) &&
                                  n0.h.dispatch({
                                      type: "CONJURE_OVERLAY_SESSION_OVERRIDE_SET",
                                      applicationId: t,
                                      sessionKey: (0, iz.m)(e),
                                      pid: e.pid,
                                      override: "show",
                                  });
                          },
                      }
                    : null;
    return (0, l.jsxs)("div", {
        className: C()(i9.M0, "game_not_targeted" === i || "loading" === i ? i9.pq : i9.$e),
        role: "status",
        "data-conjure-overlay-status": i,
        children: [
            (0, l.jsx)(f, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
            (0, l.jsx)(en.m, {
                text: g,
                "aria-label": g,
                asContainer: !0,
                children: (0, l.jsx)("div", {
                    className: i9.iU,
                    children: (0, l.jsx)(R.E, { variant: "body-xs/medium", color: "none", lineClamp: 1, children: m }),
                }),
            }),
            null != x ? (0, l.jsx)(e5.$, { size: "sm", variant: x.variant, text: x.text, onClick: x.onClick }) : null,
        ],
    });
}
var ri = n(155037),
    rr = n(197921);
function rl(e) {
    let { applicationId: t } = e,
        n = (0, iX.A)({ applicationId: t, surface: i_.ZN, hostWindowKey: e0.f });
    j.useEffect(() => () => (0, ri.G)(t), [t]);
    let i =
        n.state === iX.n.Launched && n.frame.data.proxyTicketRefreshing
            ? "loading"
            : (function (e) {
                  switch (e) {
                      case iX.n.Launched:
                      case iX.n.RenderingElsewhere:
                          return "ready";
                      case iX.n.NoApplication:
                      case iX.n.DoesNotSupportSurface:
                      case iX.n.Error:
                          return "error";
                      default:
                          return "loading";
                  }
              })(n.state);
    switch (
        (j.useEffect(() => {
            n0.h.dispatch({ type: "CONJURE_OVERLAY_FRAME_STATE_SET", applicationId: t, state: i });
        }, [t, i]),
        j.useEffect(
            () => () => {
                n0.h.dispatch({ type: "CONJURE_OVERLAY_FRAME_STATE_SET", applicationId: t, state: null });
            },
            [t],
        ),
        n.state)
    ) {
        case iX.n.Launched:
            if (n.frame.data.proxyTicketRefreshing) return (0, l.jsx)(iW.j, {});
            return (0, l.jsx)(iZ.A, { frame: n.frame, application: n.application, className: rr.Gt });
        case iX.n.RenderingElsewhere:
            return (0, l.jsx)(iW.A, { description: ey.intl.string(ey.t["2KIDX+"]) });
        case iX.n.NoApplication:
            return (0, l.jsx)(iW.A, { description: ey.intl.string(iw.default["/YOSiU"]) });
        case iX.n.DoesNotSupportSurface:
            return (0, l.jsx)(iW.A, { description: ey.intl.string(iw.default.Y1JOTm) });
        case iX.n.Error:
            return (0, l.jsx)(iW.A, { heading: ey.intl.string(ey.t.VquUff), error: ey.intl.string(ey.t["Sd9D/R"]) });
        case iX.n.AwaitingLaunch:
        case iX.n.Loading:
            return (0, l.jsx)(iW.j, {});
        default:
            return null;
    }
}
let rs = j.memo(function (e) {
    let { applicationId: t, locked: n, dragging: i, dragStart: r } = e,
        s = j.useCallback(
            (e) => {
                n || 0 !== e.button || r(eD.P.MOVE, e.clientX, e.clientY);
            },
            [n, r],
        );
    return (0, l.jsxs)("div", {
        className: rr.kL,
        children: [
            (0, l.jsx)("div", {
                "aria-hidden": !0,
                className: C()(rr.p$, { [rr.cB]: i, [rr.xt]: n }),
                onMouseDown: s,
                children: (0, l.jsx)("div", { className: rr.Ub }),
            }),
            (0, l.jsx)(rn, { applicationId: t }),
            (0, l.jsx)("div", {
                className: C()(rr.ru, { [rr.po]: n || i }),
                children: (0, l.jsx)(rl, { applicationId: t }),
            }),
        ],
    });
});
function ra(e) {
    let { applicationId: t } = e,
        n = (0, V.bG)([p.A], () => p.A.getProject(t)?.name, [t]);
    return (0, l.jsx)(iI.Pl, { children: null != n && "" !== n ? n : ey.intl.string(iw.default.nXsF71) });
}
function ro(e, t) {
    return null != e && Number.isFinite(e) ? e : t;
}
var rd = n(312130);
n(321073);
var ru = n(232554),
    rc = n(592598),
    rh = n(376113),
    rm = n(57019),
    rg = n(348639),
    rp = n(672396),
    rf = n(942833);
let rx = [];
function rA(e) {
    return e.notification.id;
}
function rE(e, t, n, i) {
    let { index: r, notification: s, locked: a, pinned: o } = t;
    return (0, l.jsx)(rh.A, { index: r, notification: s, locked: a, pinned: o, transitionState: n, cleanUp: i }, e);
}
function rS(e) {
    return (0, l.jsx)("div", { className: rf.k, children: e });
}
let rI = j.memo(function (e) {
        let { locked: t, pinned: n, showEmpty: i = !0 } = e,
            r = (0, V.bG)(
                [rg.default, rc.A],
                () => {
                    if (rc.A.isNotificationDisabled(rp.KS.TextChat)) return rx;
                    let e = [],
                        i = 0;
                    for (let r of rg.default.getNotifications()) {
                        if (i > 4) break;
                        (!t || r.status !== ej.yFH.TIMED_OUT) &&
                            (e.push({ index: i, locked: t, pinned: n, notification: r }), i++);
                    }
                    return e;
                },
                [t, n],
                tQ.oQ,
            ),
            s = j.useState(() => new rm.Fn(t))[0];
        return (j.useLayoutEffect(() => s.updateState(r, t)),
        j.useLayoutEffect(() => (s.initialize((0, eU.b)()), () => s.cleanUp()), [s]),
        0 !== r.length || t)
            ? (0, l.jsx)(rm.Gt.Provider, {
                  value: s,
                  children: (0, l.jsx)(ru.F, { items: r, renderItem: rE, getItemKey: rA, wrapChildren: rS }),
              })
            : i
              ? t
                  ? null
                  : (0, l.jsx)(J.g, { emptyText: ey.intl.string(ey.t.O1Nbjq), icon: u.BellIcon, absolute: !0 })
              : null;
    }),
    rv = {
        [ej.uss.VIDEO]: {
            label: () => ey.intl.string(ey.t.UPvOia),
            description: () => ey.intl.string(nU.default.gMKjra),
            icon: s.VideoIcon,
            hideableInStreamerMode: !0,
            renderWidget(e) {
                let { widget: t, locked: n, size: i, padding: r, borderWidth: s, showEmpty: a } = e;
                return (0, eG.cv)(t)
                    ? (0, l.jsx)(iE, {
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
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(ey.t.UPvOia) }),
            renderButtons: (e) =>
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(iI.CS, {
                            onClick: (t) => {
                                (0, eG.cv)(e) &&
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
                        (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
                    ],
                }),
            resizeValidation: iA,
        },
        [ej.uss.VOICE_V3]: {
            label: () => ey.intl.string(ey.t.nFv3Gb),
            description: () => ey.intl.string(nU.default["/Q8h0W"]),
            icon: a.VoiceNormalIcon,
            hideableInStreamerMode: !0,
            renderWidget(e) {
                let { widget: t, anchorLeft: n, locked: i, showEmpty: r } = e;
                return (0, eG.ZO)(t)
                    ? (0, l.jsx)(iS.Ay, {
                          anchorLeft: n,
                          id: t.id,
                          locked: i,
                          pinned: t.pinned,
                          widget: ej.uss.VOICE_V3,
                          maxDisplayedVoiceStates: t.meta.voiceStatesMaxShown ?? 8,
                          isPreviewingInGame: !1,
                          showEmpty: r,
                      })
                    : null;
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(ey.t.nFv3Gb) }),
            renderButtons: (e) =>
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(iI.CS, {
                            onClick: (e) => {
                                (0, g.L3)(e, async () => {
                                    let { default: e } = await n.e(234901).then(n.bind(n, 51444));
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                        }),
                        (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
                    ],
                }),
        },
        [ej.uss.CLICK_ZONE_DEBUG]: {
            renderWidget(e) {
                let { widget: t, locked: n } = e;
                return (0, l.jsx)(k, { id: t.id, locked: n, pinned: t.pinned });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: "Click Zone Tester" }),
            renderButtons: (e) =>
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(iI.CS, {
                            onClick: (e) => {
                                (0, g.L3)(e, async () => {
                                    let { default: e } = await n.e(249170).then(n.bind(n, 508457));
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                        }),
                        (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
                    ],
                }),
        },
        [ej.uss.PERFORMANCE_DEBUG]: {
            renderWidget(e) {
                let { widget: t, locked: n, anchorLeft: i } = e;
                return (0, l.jsx)(e7, { id: t.id, anchorLeft: i, locked: n, pinned: t.pinned });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: "Overlay Performance" }),
            renderButtons: (e) => (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
        },
        [ej.uss.GO_LIVE]: {
            label: () => ey.intl.string(ey.t["386XRo"]),
            description: () => ey.intl.string(nU.default["3YHC/8"]),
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
                return (0, eG.dO)(t)
                    ? (0, l.jsx)(e3, {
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
            renderTitle: (e) => (0, l.jsx)(iI.we, { widgetId: e.id, children: ey.intl.string(ey.t["386XRo"]) }),
            renderButtons: (e) =>
                (0, eG.dO)(e)
                    ? (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)(iI.CS, {
                                  onClick: (t) => {
                                      (0, eG.dO)(e) &&
                                          (0, g.L3)(t, async () => {
                                              let { default: t } = await Promise.all([n.e(955630), n.e(421289)]).then(
                                                  n.bind(n, 543824),
                                              );
                                              return (n) => (0, l.jsx)(t, { ...n, widget: e });
                                          });
                                  },
                              }),
                              (0, l.jsx)(iI.GQ, { widgetId: e.id, showAllStreams: e.meta.showAllStreams ?? !0 }),
                              (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
                          ],
                      })
                    : null,
            resizeValidation: eK,
        },
        [ej.uss.QUICK_ACTIONS]: {
            label: () => ey.intl.string(nU.default["77gmRL"]),
            description: () => ey.intl.string(nU.default.Ce6Xe8),
            icon: d.MicrophoneIcon,
            renderWidget(e) {
                let { locked: t, interactiveWhenLocked: n } = e;
                return (0, l.jsx)(nl, { locked: t, interactiveWhenLocked: n });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(nU.default["77gmRL"]) }),
            renderButtons: (e) => (0, l.jsx)(iI.ZY, { id: e.id, interactiveWhenLocked: e.interactiveWhenLocked }),
            supportsInteractionWhenLocked: !0,
            inGameVisibility: {
                stores: [E.default],
                isShownInGame: (e) => e.interactiveWhenLocked && !E.default.disableClickableRegions,
            },
        },
        [ej.uss.NOTIFICATIONS]: {
            label: () => ey.intl.string(ey.t.gnKWdS),
            description: () => ey.intl.string(nU.default.IkPPzO),
            icon: u.BellIcon,
            renderWidget(e) {
                let { locked: t, showEmpty: n, widget: i } = e;
                return (0, l.jsx)(rI, { pinned: i.pinned, locked: t, showEmpty: n });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(ey.t.gnKWdS) }),
            renderButtons: (e) =>
                (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)(iI.CS, {
                            onClick: (e) => {
                                (0, g.L3)(e, async () => {
                                    let { default: e } = await Promise.all([n.e(903820), n.e(751607)]).then(
                                        n.bind(n, 320490),
                                    );
                                    return (t) => (0, l.jsx)(e, { ...t });
                                });
                            },
                        }),
                        (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
                    ],
                }),
        },
        [ej.uss.ACTIVITY]: {
            label: () => ey.intl.string(ey.t["6gwSFY"]),
            description: () => ey.intl.string(nU.default["5rYO+E"]),
            icon: c.GameControllerIcon,
            renderWidget(e) {
                let { locked: t } = e;
                return (0, l.jsx)(v.Ay, { locked: t });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(ey.t["6gwSFY"]) }),
            renderButtons: () => null,
            predicate: () => !(0, I.NI)("WidgetRenderConfig").hasFriendList,
        },
        [ej.uss.FRIENDS]: {
            label: () => ey.intl.string(ey.t.TdEu5X),
            description: () => ey.intl.string(nU.default.GzNICm),
            icon: h.FriendsIcon,
            hideableInStreamerMode: !0,
            renderWidget(e) {
                let { locked: t } = e;
                return (0, l.jsx)(P.A, { locked: t });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(ey.t.TdEu5X) }),
            renderButtons: () => null,
            predicate: () => (0, I.NI)("WidgetRenderConfig").hasFriendList,
        },
        [ej.uss.TEXT_CHAT_V3]: {
            label: () => ey.intl.string(ey.t["/VQax8"]),
            description: () => ey.intl.string(nU.default.odKfRO),
            icon: m.ChatIcon,
            hideableInStreamerMode: !0,
            renderWidget(e) {
                let { locked: t, dragStart: n, dragging: i } = e;
                return (0, l.jsx)(id, { locked: t, dragStart: n, dragging: i });
            },
            renderTitle: () => (0, l.jsx)(iI.Pl, { children: ey.intl.string(ey.t["/VQax8"]) }),
            renderButtons: () => null,
            predicate: () => (0, I.NI)("WidgetRenderConfig").hasChat,
            containerRenderGate: {
                stores: [A.A, S.A],
                shouldRender(e) {
                    let { locked: t } = e;
                    if (t) return !1;
                    let n = A.A.getChannelId() ?? null,
                        [i] = S.A.getSessionEntries(),
                        r = i.length > 0;
                    return null != n || r;
                },
            },
        },
        [ej.uss.CONJURE]: {
            label: () => ey.intl.string(iw.default.IbNaU4),
            hideableInStreamerMode: !0,
            renderWidget(e) {
                let { widget: t, locked: n, dragging: i, dragStart: r } = e;
                return (0, eG.Du)(t)
                    ? (0, l.jsx)(rs, { applicationId: t.meta.applicationId, locked: n, dragging: i, dragStart: r })
                    : null;
            },
            renderTitle: (e) => ((0, eG.Du)(e) ? (0, l.jsx)(ra, { applicationId: e.meta.applicationId }) : null),
            renderButtons: (e) =>
                (0, eG.Du)(e)
                    ? (0, l.jsxs)(l.Fragment, {
                          children: [
                              (0, l.jsx)(iO, { applicationId: e.meta.applicationId }),
                              (0, l.jsx)(iH, { applicationId: e.meta.applicationId, pinned: e.pinned }),
                              (0, l.jsx)(iI.O0, { id: e.id, pinned: e.pinned }),
                          ],
                      })
                    : null,
            resizeValidation: (e) => {
                let { widget: t, computedSize: n, containerSpecs: i } = e,
                    r = B.A.getWidgetDefaultSettings(ej.uss.CONJURE)?.minSize,
                    l = ro(t.minSize.width, r?.width ?? 0),
                    s = ro(t.minSize.height, r?.height ?? 0),
                    a = Math.max(l, i.maxX - i.minX),
                    o = Math.max(s, i.maxY - i.minY);
                return { width: Math.min(Math.max(n.width, l), a), height: Math.min(Math.max(n.height, s), o) };
            },
            inGameVisibility: {
                stores: iU,
                isShownInGame: (e) => ((0, eG.Du)(e) ? iF(e.meta.applicationId, e.pinned).shownInGame : e.pinned),
            },
            containerRenderGate: {
                stores: [p.A, x.A, f.Bt],
                shouldRender(e) {
                    let { widget: t } = e;
                    if (!(0, eG.Du)(t)) return !1;
                    let n = p.A.getProject(t.meta.applicationId);
                    return null != n && (0, rd.J)(n);
                },
            },
        },
    };
