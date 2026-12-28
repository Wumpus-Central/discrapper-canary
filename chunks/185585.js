n.d(t, { A: () => T });
var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(855986),
    o = n(834730),
    c = n(113494),
    u = n(782134),
    d = n(559106),
    m = n(939249),
    h = n(775602),
    p = n(73153),
    f = n(713021),
    g = n(892414),
    x = n(527388),
    C = n(437507),
    A = n(20504),
    E = n(203982),
    j = n(927813),
    _ = n(824744),
    v = n(408822),
    N = n(518950),
    I = n(652215),
    y = n(146587),
    S = n(672245);
let b = s.lazy(() => n.e(594436).then(n.bind(n, 660207)));
function M(e) {
    let { played: t, duration: n, currentTime: s } = e,
        a = null == n ? "--:--" : t ? (0, C.rB)(Math.ceil(n - s)) : (0, C.rB)(Math.ceil(n));
    return (0, l.jsx)(o.E, { variant: "body-sm/normal", className: S.p0, tabularNumbers: !0, children: a });
}
let T = s.memo(function (e) {
    let t,
        {
            src: n,
            mimeType: a,
            volume: C = 1,
            onVolumeChange: T,
            onMute: w,
            waveform: L,
            durationSecs: k,
            onVolumeShow: R,
            onVolumeHide: D,
            onPlay: O,
            onPause: P,
            onError: U,
            playbackCacheKey: F,
            autoPlay: H = !1,
            preload: V = "none",
            ariaLabel: B,
            playLabel: G,
            pauseLabel: z,
        } = e,
        K = s.useRef(null),
        W = s.useContext(g.wH),
        Y = s.useMemo(() => (null != F ? f.Ay.getPlaybackPosition(F) : 0), [F]),
        q = (0, r.bG)([f.Ay], () => f.Ay.getPlaybackRate(f.k0.VOICE_MESSAGE)),
        [Q, Z] = s.useState(Y > 0),
        [$, J] = s.useState(Y),
        [X, ee] = s.useState(k),
        [et, en] = s.useState(!1),
        [el, es] = s.useState(H),
        [ea, ei] = s.useState(!1);
    (0, g.b5)(() => es(!1), ea);
    let er = s.useRef(null);
    (0, g.vL)(er);
    let [eo, ec] = s.useState(H),
        [eu, ed] = s.useState(V),
        [em, eh] = s.useState(() => ("function" == typeof C ? C() : C)),
        ep = s.useRef(void 0),
        ef = s.useCallback(() => {
            (es((e) => !e), ec(!0));
        }, []),
        eg = s.useCallback(() => {
            ed("metadata");
        }, []),
        ex = s.useCallback((e) => {
            let t = e.currentTarget.duration;
            isNaN(t) || ee(t);
        }, []),
        eC = s.useCallback(
            (e) => {
                null != k &&
                    null != F &&
                    p.h.dispatch({ type: "MEDIA_PLAYBACK_POSITION_UPDATE", cacheKey: F, position: e, duration: k });
            },
            [F, k],
        ),
        eA = s.useCallback(() => {
            (es(!1),
                null == ep.current &&
                    (ep.current = setTimeout(() => {
                        (Z(!1), ec(!1), (ep.current = void 0));
                    }, 500)));
        }, []),
        eE = s.useCallback(() => {
            ea || (eC(0), eA());
        }, [eA, ea, eC]),
        ej = s.useCallback((e) => {
            let t = K.current;
            null != t && (J(e), (t.currentTime = e), Z(!0));
        }, []),
        e_ = s.useCallback(() => {
            let e = K.current;
            if (null == e) return;
            let t = e.error;
            U?.(t);
        }, [U]),
        ev = s.useCallback(
            (e) => {
                let t = (0, _.w)(e, 1);
                (en(0 === t), eh(t), T?.(t));
            },
            [T],
        ),
        eN = s.useCallback(() => {
            (en(!et), w?.(!et));
        }, [et, w]),
        eI = s.useCallback(() => {
            ei(!0);
        }, []),
        ey = s.useCallback(() => {
            (ei(!1), $ === X && eA(), eC($));
        }, [$, X, eA, eC]),
        eS = s.useCallback(
            (e) => {
                let t = K.current;
                null == X || null == t || (ej(e * X), clearTimeout(ep.current), (ep.current = void 0));
            },
            [X, ej],
        );
    s.useEffect(() => {
        !Q && el && Z(!0);
    }, [el, Q]);
    let eb = s.useRef(null),
        eM = { played: eo, currentTime: $, onPause: P, onPlay: O },
        eT = s.useRef(eM);
    (s.useEffect(() => {
        eT.current = eM;
    }),
        s.useEffect(() => {
            Y > 0 && ej(Y);
        }, [Y, ej]),
        s.useEffect(() => {
            let e;
            return (
                el &&
                    !ea &&
                    (e = setInterval(() => {
                        eC(K.current?.currentTime ?? 0);
                    }, j.A.Millis.SECOND)),
                () => {
                    null != e && clearInterval(e);
                }
            );
        }, [el, ea, eC]),
        s.useEffect(() => {
            let { played: e, currentTime: t, onPause: n, onPlay: l } = eT.current;
            if (e || el)
                if (el) ((eb.current = performance.now()), l?.(!1, t, (K.current?.duration ?? 0) * j.A.Millis.SECOND));
                else {
                    let e = performance.now(),
                        l = eb.current;
                    (n?.(t, null != l ? (e - l) / 1e3 : 0), eC(t), (eb.current = null));
                }
        }, [el, n, X, eC]),
        s.useEffect(() => {
            let e;
            return (
                !(function t() {
                    let n = K.current;
                    null == n || (J(n.currentTime), el && (e = requestAnimationFrame(t)));
                })(),
                () => {
                    null != e && cancelAnimationFrame(e);
                }
            );
        }, [K, el, J]),
        s.useEffect(() => {
            if (el)
                return (
                    E._.dispatch(I.jej.VOICE_MESSAGE_PLAYBACK_STARTED, { src: n }),
                    E._.subscribe(I.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e),
                    () => {
                        E._.unsubscribe(I.jej.VOICE_MESSAGE_PLAYBACK_STARTED, e);
                    }
                );
            function e(e) {
                let { src: t } = e;
                n !== t && es(!1);
            }
        }, [n, el, es]));
    let ew = el ? c.PauseIcon : u.PlayIcon,
        eL = el ? (z ?? y.intl.string(y.t["3XohGn"])) : (G ?? y.intl.string(y.t.AlHqHT)),
        ek = y.intl.formatToPlainString(y.t.LgCPMt, { playbackRate: q }),
        eR = `${q.toString().replace(/^0/, "")}X`,
        eD = null != a && a.length > 0 ? a.join("/") : void 0,
        eO = null != eD && "unknown/unknown" !== eD && !/ogg|webm/i.test(eD);
    t =
        "Safari" !== platform.name || eO
            ? (0, l.jsx)(x.A, {
                  ref: K,
                  className: S.Zn,
                  controls: !1,
                  preload: eu,
                  onEnded: eE,
                  onLoadedMetadata: ex,
                  onError: e_,
                  muted: et,
                  volume: em,
                  playbackRate: q,
                  playing: el && !ea,
                  children: (0, l.jsx)("source", { src: n, onError: e_ }),
              })
            : (0, l.jsx)(s.Suspense, {
                  children: (0, l.jsx)(b, {
                      ref: K,
                      className: S.Zn,
                      src: n,
                      preload: eu,
                      playing: el && !ea,
                      onEnded: eE,
                      onLoadedMetadata: ex,
                      onError: e_,
                      muted: et,
                      volume: em,
                      playbackRate: q,
                  }),
              });
    let eP = (0, r.bG)([h.Ay], () => h.Ay.useReducedMotion);
    return (0, l.jsx)("div", {
        className: i()(S.iE, { [S.DU]: W }),
        children: (0, l.jsx)("div", {
            ref: er,
            className: i()(S.kL, { [S.he]: el }),
            onMouseEnter: eg,
            role: "region",
            "aria-label": B ?? y.intl.string(y.t.c8U6xd),
            children: (0, l.jsxs)(d.xp, {
                containerRef: er,
                children: [
                    (0, l.jsx)("div", {
                        className: S.Kl,
                        children: (0, l.jsx)("div", { className: i()(S.fq, { [S.VN]: eP }) }),
                    }),
                    (0, l.jsx)(m.D, {
                        className: S.k0,
                        onClick: ef,
                        "aria-label": eL,
                        children: (0, l.jsx)(ew, { className: S.uZ, color: "currentColor", size: "sm" }),
                    }),
                    (0, l.jsx)(v.A, {
                        className: S.ou,
                        waveform: L,
                        currentTime: $,
                        duration: X ?? 1,
                        playing: el,
                        played: Q,
                        onDrag: eS,
                        onDragStart: eI,
                        onDragEnd: ey,
                    }),
                    (0, l.jsx)(M, { played: Q, currentTime: $, duration: X }),
                    (0, l.jsx)(m.D, {
                        className: S.LJ,
                        onClick: () => {
                            var e, t;
                            let n;
                            return (
                                (n = (N.CA.indexOf(q) + 1) % N.CA.length),
                                void ((e = N.CA[n]),
                                (t = f.k0.VOICE_MESSAGE),
                                p.h.dispatch({ type: "MEDIA_PLAYBACK_RATE_UPDATE", rate: e, playbackType: t }))
                            );
                        },
                        "aria-label": ek,
                        children: (0, l.jsx)(o.E, { variant: "body-xs/semibold", className: S.Sn, children: eR }),
                    }),
                    (0, l.jsx)(A.A, {
                        className: S.bk,
                        iconClassName: S._j,
                        iconColor: "currentColor",
                        sliderWrapperClassName: S.MQ,
                        muted: et,
                        value: (0, _.M)(em, 1),
                        minValue: 0,
                        maxValue: 1,
                        currentWindow: window,
                        onValueChange: ev,
                        onToggleMute: eN,
                        onVolumeShow: R,
                        onVolumeHide: D,
                    }),
                    t,
                ],
            }),
        }),
    });
});
