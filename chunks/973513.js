(n.r(t),
    n.d(t, {
        ATTACHMENT_CONTROL_BAR_CONFIG: () => T.Xq,
        COMPACT_CONTROL_BAR_MAX_WIDTH_PX: () => 400,
        FULL_SCREEN_MEASURE_TIMEOUT_MS: () => q,
        default: () => ee,
    }),
    n(321073));
var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    u = n(156150),
    o = n(621466),
    s = n(337836),
    c = n(855986),
    d = n(876230),
    m = n(231723),
    f = n(717421),
    p = n(939249),
    h = n(289873),
    v = n(782134),
    x = n(113494),
    g = n(834730),
    E = n(964486),
    b = n(770178),
    y = n(765548),
    S = n(775602),
    w = n(892414),
    P = n(475815),
    N = n(614269),
    A = n(53200),
    C = n(23590),
    R = n(683574),
    L = n(367325),
    T = n(530567);
let { Layer: k, LayerContainer: M, LayerProvider: I, layerContext: j } = (0, n(365912).Ay)("DiscordVideoPlayer");
var D = n(565164),
    B = n(636537),
    F = n(894413),
    U = n(408121),
    _ = n(984212),
    $ = n(246047),
    K = n(739416),
    O = n(931853);
let Q = "(hover: none)";
var G = n(90721),
    H = n(920228),
    V = n(953584),
    Y = n(338659),
    X = n(838541),
    z = n(146587),
    W = n(862649);
let Z = l.lazy(() =>
        Promise.all([n.e(999272), n.e(919307)])
            .then(n.bind(n, 410694))
            .then((e) => ({ default: e.VideoStatsOverlay })),
    ),
    q = 300,
    J = { tension: 250, friction: 5, clamp: !0 };
function ee(e) {
    let {
            parentTransitionState: t,
            autoplay: n = !1,
            orientation: a = "landscape",
            videoUrlOverride: k,
            alt: ee,
            src: et,
            poster: en,
            initialActive: er = !0,
            preloadOnHover: el = !1,
            initialTimeSec: ea = 0,
            onProgressUpdate: ei,
            onEnded: eu,
            onError: eo,
            maxSeekableTimeSec: es,
            captionTrackUrl: ec,
            transcriptText: ed,
            renderEndScreen: em,
            renderVideo: ef = $.v,
            onPlayerStateChange: ep,
            onFullscreenChange: eh,
            onVolumeChange: ev,
            onMutedChange: ex,
            initialVolume: eg = 0.3,
            initialMuted: eE = !1,
            getInitialVolume: eb,
            getInitialMuted: ey,
            onLoadStart: eS,
            onLoadEnd: ew,
            onFirstFrame: eP,
            onBufferingStart: eN,
            onBufferingEnd: eA,
            onFocusChange: eC,
            onVisibilityChange: eR,
            onSeek: eL,
            onTimelineDragStateChange: eT,
            renderOverlay: ek,
            renderPersistentOverlay: eM,
            transcriptClassName: eI,
            onHlsInstance: ej,
            onClick: eD,
            preload: eB,
            downloadUrl: eF,
            fileSizeBytes: eU,
            downloadContentType: e_,
            onDownload: e$,
            extraButtons: eK,
            expandButton: eO,
            renderTopStartOverlay: eQ,
            hideFullScreenBtn: eG = !1,
            hideSkipButtons: eH,
            compactTimeDisplay: eV = !1,
            autoCompactTimeDisplay: eY = !1,
            hidePlaybackSpeedBtn: eX = !1,
            autoFitControls: ez = !1,
            controlBarConfig: eW,
            getPlaybackBlockedMessage: eZ,
            progressClassName: eq,
            pauseOnLostVisibility: eJ = !1,
            persistTimeline: e0 = !1,
            persistPlayhead: e1 = !0,
            autoFocus: e2 = !1,
            autoHideVolumeSlider: e6 = !1,
            floatingVolumeSlider: e3 = !1,
            timelineIndicatorConfig: e7,
            scrubPreviewVttUrl: e4,
            scrubPreviewImageUrl: e5,
            loadingSpinnerPosition: e8 = "top-left",
            crossOrigin: e9 = "anonymous",
            withVideoHalo: te = !1,
            objectFit: tt = "contain",
            minWidth: tn = 240,
            minHeight: tr = 180,
            muxContentMetadata: tl,
            awaitMuxReady: ta = !1,
            playerRef: ti,
            ref: tu,
        } = e,
        to = k ?? et,
        ts = eZ ?? O.u,
        { focused: tc, focusedChanged: td } = (0, K.A7)(),
        { visible: tm, visibleChanged: tf, targetRef: tp } = (0, K.O7)(),
        [th, tv] = l.useState(n ? d.Q6.PLAYING : d.Q6.PAUSED),
        [tx, tg] = l.useState(!1),
        [tE, tb] = l.useState(!1),
        [ty, tS] = l.useState(!1),
        [tw, tP] = l.useState(0),
        [tN, tA] = l.useState(null),
        tC = l.useCallback((e) => {
            (tA(null), tP(e));
        }, []),
        tR = l.useRef(null),
        tL = l.useRef(null),
        tT = l.useRef(null),
        [tk, tM] = l.useState(!1),
        tI = l.useRef(null),
        [tj, tD] = l.useState(d.h$.LOADING),
        tB = l.useRef(!1),
        tF = l.useRef(null),
        [tU, t_] = l.useState([]),
        [t$, tK] = l.useState(!1),
        tO = l.useRef(!1),
        tQ = l.useRef(!1),
        tG = l.useRef(!1),
        tH = l.useRef(!1),
        [tV, tY] = l.useState(!0),
        tX = l.useRef(!0),
        tz = l.useRef(null),
        tW = l.useRef(null),
        [tZ, tq] = l.useState(n || er),
        [tJ, t0] = l.useState(eg),
        [t1, t2] = l.useState(eE),
        [t6, t3] = l.useState(!1),
        [t7, t4] = l.useState(!1),
        [t5, t8] = l.useState(!1),
        t9 = ez && t7 && !t6,
        ne = ez && t5 && !t6,
        nt = e3 || t9,
        nn = (function () {
            let [e, t] = l.useState(() => window.matchMedia?.(Q)?.matches ?? !1);
            return (
                l.useEffect(() => {
                    let e = window.matchMedia?.(Q);
                    if (null != e) return (n(), e.addListener(n), () => e.removeListener(n));
                    function n() {
                        t(e.matches);
                    }
                }, []),
                e
            );
        })(),
        nr = e6 || nt,
        [nl, na] = l.useState(!nr),
        [ni, nu] = l.useState(!1),
        [no, ns] = l.useState(!1),
        nc = (0, c.bG)([S.Ay], () => S.Ay.useReducedMotion),
        nd = (0, c.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        nm = (0, l.useRef)(null),
        nf = (0, l.useRef)(null),
        np = (0, l.useRef)(null),
        nh = (0, l.useRef)(null),
        nv = l.useRef(!0),
        [nx, ng] = l.useState(null),
        nE = l.useRef(null),
        nb = (0, D.z5)(tZ, nE, e4, e5),
        ny = l.useCallback(() => nm.current?.currentTime ?? null, []),
        nS = l.useMemo(
            () => ({
                get current() {
                    return (0, $.c)(nm.current);
                },
            }),
            [],
        );
    (0, G.A)({ videoRef: nS, canvasRef: np, enabled: tZ && te && !nc, canvasWidth: 32, canvasHeight: 18 });
    let {
            showStats: nw,
            videoStats: nP,
            onCloseStats: nN,
        } = (function (e) {
            let { videoRef: t, src: n, fileSizeBytes: r } = e,
                a = null != n && "" !== n,
                i = (0, c.bG)([V.Ay], () => !!a && V.Ay.isVideoStatsEnabled(n)),
                [u, o] = l.useState(null);
            return (
                l.useEffect(() => {
                    if (!i) return;
                    let e = t.current;
                    if (null == e) {
                        a && (0, V.Vh)(n, !1);
                        return;
                    }
                    let l = new Y.s(e, r ?? void 0);
                    return (
                        l.startTracking(o, { emitInitial: !0 }),
                        () => {
                            l.destroy();
                        }
                    );
                }, [i, t, n, a, r]),
                l.useEffect(
                    () => () => {
                        a && (0, V.ke)(n);
                    },
                    [n, a],
                ),
                {
                    showStats: i,
                    videoStats: i ? u : null,
                    onCloseStats: l.useCallback(() => {
                        a && (0, V.Vh)(n, !1);
                    }, [n, a]),
                }
            );
        })({ videoRef: nm, src: to, fileSizeBytes: eU }),
        nA = l.useCallback(
            (e, t) => {
                eo?.(e, t);
            },
            [eo],
        ),
        { isHlsActive: nC, hls: nR } = (function (e, t) {
            let { src: n, initialTimeSec: r = 0, onError: a, onHlsInstance: i, crossOrigin: u = "anonymous" } = t,
                o = l.useRef(null),
                [s, c] = l.useState(null),
                m = l.useRef(r);
            m.current = r;
            let f = l.useRef(a),
                p = l.useRef(i),
                h = l.useRef(u);
            ((h.current = u),
                l.useEffect(() => {
                    f.current = a;
                }, [a]),
                l.useEffect(() => {
                    p.current = i;
                }, [i]));
            let [v, x] = l.useState(!1),
                g = !v && N.u.isHlsUrl(n) && (0, A.Ap)();
            return (
                l.useEffect(() => {
                    if (!g || null == n || null == e.current) return;
                    let t = e.current,
                        r = !1,
                        l = null,
                        a = null;
                    return (
                        (0, A.E)().then((e) => {
                            if (r) return;
                            if (!e.isSupported()) return void x(!0);
                            let i = (l = new e({
                                backBufferLength: 20,
                                maxBufferLength: 30,
                                startPosition: m.current,
                                startFragPrefetch: !0,
                                startLevel: -1,
                                xhrSetup: (e) => {
                                    e.withCredentials = "use-credentials" === h.current;
                                },
                                fetchSetup: (e, t) => (
                                    (t.credentials = (function (e) {
                                        switch (e) {
                                            case "use-credentials":
                                                return "include";
                                            case "anonymous":
                                            case null:
                                                return "same-origin";
                                        }
                                    })(h.current)),
                                    new Request(e.url, t)
                                ),
                            }));
                            ((o.current = i), c(i), p.current?.(i));
                            let u = 0;
                            ((a = () => {
                                i.mainForwardBufferInfo?.len === 0 &&
                                    i.trigger(e.Events.BUFFER_FLUSHING, {
                                        startOffset: t.currentTime,
                                        endOffset: 1 / 0,
                                        type: "video",
                                    });
                            }),
                                i.on(e.Events.FRAG_LOADING, function () {
                                    8e5 !== i.config.minAutoBitrate && (i.config.minAutoBitrate = 8e5);
                                }),
                                i.on(e.Events.ERROR, function (t, n) {
                                    if (
                                        (f.current?.(
                                            (function (e, t) {
                                                switch (t) {
                                                    case e.ErrorTypes.NETWORK_ERROR:
                                                        return d.SB.HLS_NETWORK_ERROR;
                                                    case e.ErrorTypes.MEDIA_ERROR:
                                                        return d.SB.HLS_MEDIA_ERROR;
                                                    case e.ErrorTypes.MUX_ERROR:
                                                        return d.SB.HLS_MUX_ERROR;
                                                    case e.ErrorTypes.KEY_SYSTEM_ERROR:
                                                        return d.SB.HLS_KEY_SYSTEM_ERROR;
                                                    default:
                                                        return d.SB.HLS_OTHER_ERROR;
                                                }
                                            })(e, n.type),
                                            { errorDetails: n.details, fatal: n.fatal },
                                        ),
                                        n.fatal)
                                    ) {
                                        if (u >= 3) {
                                            (i.destroy(), (o.current = null), c(null), p.current?.(null));
                                            return;
                                        }
                                        switch ((u++, n.type)) {
                                            case e.ErrorTypes.NETWORK_ERROR:
                                                i.startLoad();
                                                break;
                                            case e.ErrorTypes.MEDIA_ERROR:
                                                i.recoverMediaError();
                                                break;
                                            default:
                                                (i.destroy(), (o.current = null), p.current?.(null));
                                        }
                                    }
                                }),
                                t.addEventListener("seeking", a),
                                i.loadSource(n),
                                i.attachMedia(t));
                        }),
                        () => {
                            ((r = !0),
                                null != a && t.removeEventListener("seeking", a),
                                null != l &&
                                    (o.current === l && (l.destroy(), (o.current = null), c(null), p.current?.(null)),
                                    t.removeAttribute("src"),
                                    t.load()));
                        }
                    );
                }, [g, n, e]),
                { isHlsActive: g, hlsRef: o, hls: s }
            );
        })(nS, { src: to, initialTimeSec: ea, onError: nA, onHlsInstance: ej, crossOrigin: e9 }),
        { isReady: nL } = (0, C.A)({ videoRef: nS, hls: nR, contentMetadata: tl, isHls: nC }),
        nT = ta && !nL && !nC,
        [nk, nM] = l.useState(null),
        [nI, nj] = l.useState(0),
        [nD, nB] = l.useState(0),
        [nF, nU] = l.useState(!1),
        n_ = es ?? nm.current?.duration ?? 0,
        n$ = l.useRef(null),
        [nK, nO] = l.useState(!1),
        nQ = ez && t7 ? d.oA.SM : d.oA.MD,
        { size: nG, config: nH } = l.useMemo(() => (0, T.ZH)(nQ, eW, t6), [nQ, eW, t6]),
        nV = (eH ?? "portrait" === a) || ne,
        nY = ne ? void 0 : eO,
        nX = !1 !== eX ? eX : !!ne && "inline",
        nz = (0, T.eD)({
            hideTranscriptBtn: null == ed,
            hideCaptionBtn: null == ec,
            hasDownloadBtn: null != eF,
            extraButtonCount: eK?.length ?? 0,
        }),
        nW = l.useMemo(
            () =>
                eY
                    ? (0, T.Dq)(
                          (0, T.ZH)(nQ, eW).config,
                          {
                              showSkipButtons: !nV,
                              showInlineVolumeSlider: !nt && !nn,
                              trailingButtonCount: nz + +(null != nY),
                              showPlaybackSpeedBtn: !1 === nX,
                              showFullScreenBtn: !eG,
                          },
                          nD,
                      )
                    : null,
            [eY, nQ, eW, nV, nt, nn, nz, nY, nX, eG, nD],
        ),
        nZ = (0, y.A)(() => {
            let e = n$.current;
            nO(null != e && null != nW && e < nW);
        });
    l.useLayoutEffect(nZ, [nW, nZ]);
    let nq = l.useRef(null),
        [nJ, n0] = l.useState(null),
        n1 = t6 && null == nJ;
    l.useEffect(() => {
        if (!n1) return;
        let e = window.setTimeout(() => {
            let e = nf.current?.getBoundingClientRect().width ?? 0;
            n0(e > 0 ? e : 1 / 0);
        }, q);
        return () => window.clearTimeout(e);
    }, [n1]);
    let n2 = l.useMemo(() => {
            if (!t6 || null == nJ) return 0;
            let e = (0, T.ZH)(nQ, eW, !0).config,
                t = {
                    showSkipButtons: !nV,
                    showInlineVolumeSlider: !nn,
                    trailingButtonCount: nz,
                    showPlaybackSpeedBtn: !0 !== nX,
                    showFullScreenBtn: !eG,
                },
                n = [t, { ...t, showInlineVolumeSlider: !1 }, { ...t, showInlineVolumeSlider: !1, compactTime: !0 }],
                r = n.findIndex((t) => nJ >= (0, T.Dq)(e, t, nD));
            return -1 === r ? n.length : r;
        }, [t6, nJ, nQ, eW, nV, nn, nz, nX, eG, nD]),
        [n6, n3] = l.useState(t6);
    t6 !== n6 && (n3(t6), n0(null));
    let n7 = t6 ? n2 >= 1 : nt,
        n4 = t6 ? n2 >= 2 : eV || nK,
        n5 = nV || (t6 && n2 >= 3),
        n8 = nr || n7,
        [n9, re] = l.useState(n8);
    n8 !== n9 && (re(n8), na(!n8));
    let rt = (0, y.A)((e) => {
            let t = e.contentRect.width;
            if (!(t <= 0)) {
                if (t6) {
                    let e = nq.current;
                    null != e && (0, P._U)(e) && n0(t);
                    return;
                }
                ((n$.current = t), t4(t < 400), ez && t8(t < 240), nZ());
            }
        }),
        rn = eY || ez || t6;
    (0, b.g)(nf, rt, [], { enabled: rn, fireOnMount: rn });
    let rr = nH.timelineVerticalPaddingPx;
    (0, E.u5)(() => {
        nv.current && (nv.current = !1);
    });
    let rl = (0, y.A)(() => {
            if (null == nm.current) return;
            let e = eb?.() ?? tJ,
                t = ey?.() ?? t1;
            (e !== tJ && t0(e), t !== t1 && t2(t), (nm.current.muted = t), (nm.current.volume = t ? 0 : e));
        }),
        ra = (0, y.A)(() => {
            (tZ || rl(), tq(!0));
        }),
        ri = l.useCallback(
            function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                if (((tH.current = !0), tv(e), ep?.(e, t), null != nm.current))
                    switch (e) {
                        case d.Q6.PLAYING:
                            (ng(null), ra(), nm.current.play());
                            break;
                        case d.Q6.PAUSED:
                            ((tO.current = !1), nm.current.pause(), (tX.current = !1));
                            break;
                        case d.Q6.ENDED:
                            nu(!1);
                    }
            },
            [ep, ra],
        );
    (l.useEffect(() => {
        if (!eJ) return;
        let e = null != t && (t === m.ip.HIDDEN || t === m.ip.EXITING || t === m.ip.EXITED),
            n = null != t && tf && !tm,
            r = td && !tc;
        if ((e || n || r) && null != nm.current && th === d.Q6.PLAYING) {
            let t = e || n ? d.KB.VISIBILITY : d.KB.FOCUS;
            (ng(t), ri(d.Q6.PAUSED, t));
        }
    }, [eJ, t, tc, td, tm, tf, th, ri]),
        (0, H.A)({
            videoRef: nS,
            enabled: eJ,
            onPipPause: () => {
                (ng(d.KB.PICTURE_IN_PICTURE), ri(d.Q6.PAUSED, d.KB.PICTURE_IN_PICTURE));
            },
            onHiddenPause: () => {
                (ng(d.KB.FOCUS), ri(d.Q6.PAUSED, d.KB.FOCUS));
            },
        }),
        l.useEffect(() => {
            td && eC?.(tc, th);
        }, [tc, td, th, eC]),
        l.useEffect(() => {
            tf && eR?.(tm, th);
        }, [tm, tf, th, eR]));
    let [ru, ro] = l.useState(!1),
        rs = l.useRef(null),
        rc = l.useRef(0);
    l.useLayoutEffect(() => {
        rc.current = performance.now();
    }, []);
    let rd = l.useCallback(() => {
            switch ((null != rs.current && clearTimeout(rs.current), th)) {
                case d.Q6.PLAYING:
                    rs.current = setTimeout(
                        () => {
                            ro(!0);
                        },
                        Math.max(0, 3e3 - (performance.now() - rc.current)),
                    );
                case d.Q6.PAUSED:
                case d.Q6.ENDED:
            }
        }, [th]),
        rm = l.useCallback(() => {
            (ro(!1), (rc.current = performance.now()), rd());
        }, [rd]);
    function rf() {
        (tx || tg(!0), rm());
    }
    (l.useEffect(() => {
        if (th !== d.Q6.PLAYING) {
            (ro(!1), null != rs.current && clearTimeout(rs.current));
            return;
        }
        return (
            rd(),
            () => {
                null != rs.current && clearTimeout(rs.current);
            }
        );
    }, [th, rd]),
        l.useEffect(
            () => () => {
                null != tI.current && clearTimeout(tI.current);
            },
            [],
        ));
    let rp = ty && nd,
        rh = th === d.Q6.ENDED,
        rv = rp || ((ty || tx || rh) && !ru);
    function rx() {
        tS(!0);
    }
    function rg(e) {
        ((0, o.vq)(e.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) || tS(!1);
    }
    let rE = l.useRef(!1);
    l.useEffect(() => {
        (rE.current && !rp && rm(), (rE.current = rp));
    }, [rp, rm]);
    let rb = l.useRef(eh);
    function ry() {
        return (0, P.qf)(nf.current, nS.current);
    }
    rb.current = eh;
    let rS = (0, y.A)(() => {
        let e = nq.current;
        if (null == e) return;
        if ((0, P._U)(e)) {
            let e = nf.current?.getBoundingClientRect().width ?? 0;
            e > 0 && n0(e);
            return;
        }
        (e.removeEventListener(P.Wb, rS), (nq.current = null), t3(!1), rb.current?.(!1));
        let t = nS.current;
        if (e !== t) return;
        t.muted !== t1 && rK(t.muted);
        let n = t.ended ? d.Q6.ENDED : t.paused ? d.Q6.PAUSED : d.Q6.PLAYING;
        n !== th && ri(n, d.KB.USER);
    });
    function rw() {
        null == nm.current ||
            (rN(Math.max((tF.current ?? nm.current.currentTime) - 10, 0)),
            th === d.Q6.ENDED && ri(d.Q6.PAUSED, d.KB.SEEK));
    }
    function rP() {
        if (null == nm.current) return;
        let e = Math.min((tF.current ?? nm.current.currentTime) + 10, n_);
        (rN(e), th !== d.Q6.ENDED && e >= nm.current.duration && ri(d.Q6.ENDED, d.KB.SEEK));
    }
    l.useEffect(
        () => () => {
            nq.current?.removeEventListener(P.Wb, rS);
        },
        [rS],
    );
    let rN = l.useCallback(
        function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            if (null == nm.current) return;
            let n = nm.current.currentTime;
            ((tF.current = e),
                tA((e / (nm.current.duration ?? 1)) * 100),
                tM(!0),
                null != tI.current && clearTimeout(tI.current),
                (tI.current = setTimeout(() => {
                    (tM(!1), (tI.current = null));
                }, 100)),
                (tB.current = !0),
                (nm.current.currentTime = e),
                t && eL?.(n, e));
        },
        [eL],
    );
    function rA() {
        if (null != nm.current)
            switch (th) {
                case d.Q6.ENDED:
                    (rN(0), ri(d.Q6.PLAYING, d.KB.USER));
                    break;
                case d.Q6.PLAYING:
                    (ng(d.KB.USER), ri(d.Q6.PAUSED, d.KB.USER));
                    break;
                default:
                    ri(d.Q6.PLAYING, d.KB.USER);
            }
    }
    function rC() {
        (tq(!0), rA());
    }
    function rR(e, t) {
        return (
            e === nS.current ||
            (!tZ && (e === t || e === nf.current || ((0, o.vq)(e, Node) && tT.current?.contains(e))))
        );
    }
    function rL(e) {
        null != eD ? eD(e) : rC();
    }
    let rT = (0, y.A)(() => {
        let e = nm.current?.duration;
        null != e && e > 0 && isFinite(e) && nB(e);
    });
    l.useEffect(() => {
        let e = nm.current;
        if (null != e && eY)
            return (e.addEventListener("durationchange", rT), () => e.removeEventListener("durationchange", rT));
    }, [eY, rT]);
    let rk = l.useCallback(() => {
        if (null == nm.current || 0 === nm.current.textTracks.length) return;
        let e = nm.current.textTracks[0];
        if (((e.mode = "hidden"), null != e.cues))
            for (let t = 0; t < e.cues.length; t++) {
                let n = e.cues[t];
                (0, _.C)(n) &&
                    ((n.id = `cue-${t}`),
                    (n.onenter = () => {
                        nM(n);
                    }),
                    (n.onexit = () =>
                        (function (e) {
                            nM((t) => (t?.id === e.id ? null : t));
                        })(n)));
            }
    }, []);
    function rM(e) {
        if (null != nm.current) {
            if (tj === d.h$.BUFFERING) {
                let e = null != tW.current ? performance.now() - tW.current : null;
                eA?.(e);
            } else if (tj === d.h$.LOADING) {
                let e = null != tz.current ? performance.now() - tz.current : null;
                ew?.(e);
            }
            (tD(d.h$.READY), th === d.Q6.PLAYING && (tO.current || ri(d.Q6.PLAYING, d.KB.BUFFERING_RECOVERY)));
        }
    }
    function rI(e) {
        if ((rN(e), th === d.Q6.ENDED && !tQ.current)) {
            let t = nm.current?.duration;
            (null == t || Number.isNaN(t) || e < t) && ri(d.Q6.PLAYING, d.KB.USER);
        }
    }
    l.useEffect(() => {
        if (null == nh.current) return;
        let e = nh.current;
        return (
            e.addEventListener("load", rk),
            () => {
                null != e && e.removeEventListener("load", rk);
            }
        );
    }, [rk]);
    let [{ controlBarAnimSpring: rj }, rD] = (0, f.z)(() => ({
            from: { controlBarAnimSpring: 0 },
            config: J,
            onStart: () => {
                tY(!1);
            },
            onRest: () => {
                tY(!0);
            },
            onChange: {
                controlBarAnimSpring: (e) => {
                    1 === e && tY(!0);
                },
            },
        })),
        rB = (0, l.useRef)(null),
        [{ captionHeightSpring: rF }, rU] = (0, f.z)(() => ({ from: { captionHeightSpring: 0 }, config: J }));
    (l.useEffect(
        () => (
            rU({
                captionHeightSpring: no && null != nk ? (rB.current?.clientHeight ?? 0) : 0,
                default: { immediate: nc },
            }),
            () => {
                rF.stop();
            }
        ),
        [no, rU, nc, nk, rF],
    ),
        l.useEffect(
            () => (
                rD({ controlBarAnimSpring: rv || t$ ? 1 : 0, default: { immediate: nc } }),
                () => {
                    rj.stop();
                }
            ),
            [rv, rD, nc, t$, rj],
        ));
    let r_ = th === d.Q6.ENDED && null != em,
        r$ = l.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : d.KB.USER;
                null != nm.current && (rN(0), ri(d.Q6.PLAYING, e));
            },
            [rN, ri],
        );
    function rK(e) {
        (t2(e), ex?.(e));
    }
    let rO = l.useRef(null),
        rQ = (0, y.A)(rA),
        rG = l.useCallback(
            (e) => {
                (rm(), rO.current?.(e.nativeEvent));
            },
            [rm],
        ),
        rH = l.useContext(w.wH),
        rV = l.useRef(null);
    (0, w.vL)(rV);
    let rY = l.useContext(w.oH),
        rX = (0, w.b5)(() => ri(d.Q6.PAUSED, d.KB.USER), t$, !0, rS);
    (l.useEffect(() => {
        th !== d.Q6.PLAYING && null != nS.current && rX?.playback(nS.current, !1);
    }, [rX, th, nS]),
        l.useImperativeHandle(
            ti,
            () => ({
                play: () => {
                    ri(d.Q6.PLAYING, d.KB.USER);
                },
                pause: () => {
                    ri(d.Q6.PAUSED, d.KB.USER);
                },
                togglePlayback: () => {
                    rQ();
                },
                seek: (e) => {
                    rN(e);
                },
            }),
            [ri, rN, rQ],
        ));
    let rz = {
            ref: l.useCallback(
                (e) => {
                    nm.current = e;
                    let t = (0, $.c)(e);
                    ((tp.current = t), "function" == typeof tu ? tu(t) : null != tu && (tu.current = t));
                },
                [tu, tp],
            ),
            alt: ee,
            playsInline: !0,
            mediaLayoutType: t6 ? X.d.STATIC : X.d.RESPONSIVE,
            className: i()({ [W.R]: r_, [W.IR]: !0, [W.FP]: "cover" === tt && !t6 && !rH }),
            controls: !1,
            poster: en,
            preload: tZ ? eB : tE ? "metadata" : "none",
            disablePictureInPicture: !0,
            "data-testid": "discord-web-video-player-video",
            onTimeUpdate: function (e) {
                null != nm.current &&
                    (ei?.(nm.current.currentTime, nm.current.duration),
                    tB.current || tC((nm.current.currentTime / nm.current.duration) * 100));
            },
            onEnded: function (e) {
                (tD(d.h$.READY), eu?.(), tQ.current || ri(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE));
            },
            onLoadedData: function (e) {
                if (tj === d.h$.LOADING) {
                    let e = null != tz.current ? performance.now() - tz.current : null;
                    (ew?.(e), tD(d.h$.READY));
                }
            },
            onLoadedMetadata: function (e) {
                if (null == nm.current) return;
                (ea > 0 && !nC && rN(ea, !1), rl());
                let t = nm.current.duration;
                (t > 0 && isFinite(t) && nj(t), rT(), nU(!0));
            },
            onLoadStart: function () {
                ((tz.current = performance.now()), eS?.());
            },
            onPlaying: function () {
                (null != nS.current && rX?.playback(nS.current, !0),
                    tX.current && (eP?.(performance.now()), (tX.current = !1)));
            },
            onWaiting: function (e) {
                ((tW.current = performance.now()), eN?.(), tD(d.h$.BUFFERING));
            },
            onProgress: function (e) {
                if (null == nm.current) return;
                let t = [];
                for (let e = 0; e < nm.current.buffered.length; e++) {
                    let n = nm.current.buffered.start(e),
                        r = nm.current.buffered.end(e);
                    r - n < 1 || t.push({ start: n / nm.current.duration, size: (r - n) / nm.current.duration });
                }
                t_(t);
            },
            onCanPlay: rM,
            onCanPlayThrough: rM,
            onSeeked: function () {
                ((tB.current = !1),
                    (tF.current = null),
                    null != nm.current && tC((nm.current.currentTime / nm.current.duration) * 100));
            },
            onAbort: function () {
                return nA(d.SB.ABORT);
            },
            onError: function () {
                return nA(d.SB.ERROR);
            },
            onEmptied: function () {
                return nA(d.SB.EMPTIED);
            },
            onStalled: function () {
                return nA(d.SB.STALLED);
            },
            onClick: rL,
            crossOrigin: e9 ?? void 0,
            src: nC || nT ? null : (to ?? null),
            onSourceError: function () {
                return nA(d.SB.SOURCE_ERROR);
            },
            isScrubbing: t$,
            children: (0, r.jsxs)(r.Fragment, {
                children: [
                    null != ec &&
                        (0, r.jsx)("track", {
                            ref: nh,
                            src: ec,
                            label: "English",
                            kind: "captions",
                            srcLang: "en",
                            default: !0,
                        }),
                    null != e4 && (0, r.jsx)("track", { ref: nE, src: e4, kind: "metadata" }),
                ],
            }),
        },
        rW = (0, r.jsx)(I, {
            children: (0, r.jsx)(R.pT, {
                activeLayer: t6 ? j : void 0,
                isFullscreen: t6,
                videoRef: nm,
                isActive: tZ,
                controlBarConfig: nH,
                isControlBarExpanded: rv,
                children: (0, r.jsx)(p.D, {
                    innerRef: rV,
                    className: i()(W.W6, B.i.blurple, { [W.YN]: rY, [W.D$]: null != rX, [W.nZ]: !tZ }),
                    style: rY ? void 0 : { minWidth: tn, minHeight: tr },
                    "data-fullscreen": t6,
                    "data-dvp-controls-visible": rv || t$,
                    "data-testid": "discord-web-video-player-container",
                    tabIndex: tZ ? -1 : 0,
                    focusProps: tZ ? void 0 : { ringTarget: tT },
                    onMouseEnter: function () {
                        (tg(!0),
                            ro(!1),
                            el && tb(!0),
                            (rc.current = performance.now()),
                            null != rs.current && clearTimeout(rs.current));
                    },
                    onMouseLeave: function () {
                        (tg(!1), ro(!1));
                    },
                    "aria-label": tZ ? void 0 : z.intl.string(z.t.RscU7I),
                    onClick: tZ ? void 0 : rL,
                    onKeyDown: function (e) {
                        e.key !== d.TJ.SPACE ||
                            (e.target !== e.currentTarget && e.target !== nf.current) ||
                            (e.preventDefault(), tZ || e.repeat || (rm(), rC()));
                    },
                    onPointerDown: function (e) {
                        (rf(),
                            (tR.current = null),
                            (tL.current = null),
                            "touch" !== e.pointerType ||
                                (e.isPrimary &&
                                    null == eD &&
                                    rR(e.target, e.currentTarget) &&
                                    (tR.current = {
                                        pointerId: e.pointerId,
                                        x: e.clientX,
                                        y: e.clientY,
                                        startedAt: performance.now(),
                                        moved: !1,
                                    })));
                    },
                    onPointerMove: function (e) {
                        let t = tR.current;
                        null != t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 && (t.moved = !0);
                    },
                    onPointerUp: function (e) {
                        let t = tR.current;
                        ((tR.current = null),
                            null == t ||
                                "touch" !== e.pointerType ||
                                e.pointerId !== t.pointerId ||
                                !rR(e.target, e.currentTarget) ||
                                ((tL.current = { target: e.target, expiresAt: performance.now() + 1e4 }),
                                t.moved ||
                                    performance.now() - t.startedAt > 500 ||
                                    Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 ||
                                    rC()));
                    },
                    onPointerCancel: () => {
                        tR.current = null;
                    },
                    onPointerLeave: () => {
                        tR.current = null;
                    },
                    onClickCapture: function (e) {
                        let t = tL.current;
                        if (null == t || 0 === e.detail) return;
                        if (performance.now() > t.expiresAt) {
                            tL.current = null;
                            return;
                        }
                        let n = (0, o.vq)(t.target, Node) && !t.target.isConnected;
                        (e.target === t.target || n) && ((tL.current = null), e.preventDefault(), e.stopPropagation());
                    },
                    onMouseMove: rf,
                    children: (0, r.jsxs)("div", {
                        ref: nf,
                        className: i()(W.NS, { [W.DO]: "portrait" === a, [W.r7]: "landscape" === a }),
                        tabIndex: -1,
                        onKeyDown: rG,
                        "data-testid": "discord-web-video-player-frame",
                        style: {
                            "--custom-footer-horizontal-padding": `${nH.footerHorizontalPaddingPx}px`,
                            "--custom-footer-bottom": `${nH.footerBottomPx}px`,
                            "--custom-footer-scrim-height": `${nH.scrimHeightPx}px`,
                            "--custom-controls-gap": `${nH.controlsGapPx}px`,
                            "--custom-controls-mid-gap": `${nH.midGroupGapPx}px`,
                            "--custom-duration-margin": `${nH.durationMarginPx}px`,
                            "--custom-playhead-size": `${nH.playheadSizePx}px`,
                            "--custom-timeline-hitbox-offset": `${nH.timelineHitboxOffsetPx}px`,
                            "--custom-dvp-timeline-row-gap": nG === d.oA.LG ? "var(--space-6)" : "var(--space-4)",
                            "--custom-volume-slider-margin-start": `${nH.volumeSliderMarginStartPx}px`,
                            "--custom-volume-slider-padding-inline": `${nH.volumeSliderPaddingInlinePx}px`,
                            "--custom-volume-group-margin-end": `${nH.volumeGroupMarginEndPx}px`,
                            "--custom-volume-flex-shrink": nH.volumeFlexShrink,
                            "--custom-controls-end-width":
                                null != nH.trailingGroupWidthPx ? `${nH.trailingGroupWidthPx}px` : "auto",
                        },
                        children: [
                            tZ && te && !nc && (0, r.jsx)("canvas", { ref: np, className: W.Xm }),
                            r_ && em?.({ replay: r$ }),
                            ef(rz),
                            tj !== d.h$.READY &&
                                th === d.Q6.PLAYING &&
                                null != to &&
                                (0, r.jsx)("span", {
                                    className: i()(W.S, { [W.F]: "center" === e8 }),
                                    "data-testid": "discord-web-video-player-loading-spinner",
                                    children: (0, r.jsx)(h.y, { type: h.y.Type.WANDERING_CUBES }),
                                }),
                            (0, r.jsx)(O.A, {
                                message: ts({ hasVideoAsset: null != to, playerState: th, pauseReason: nx }),
                                showOverlay: null == to,
                            }),
                            !rH &&
                                nw &&
                                null != nP &&
                                (0, r.jsx)(l.Suspense, {
                                    fallback: null,
                                    children: (0, r.jsx)(Z, { stats: nP, onClose: nN }),
                                }),
                            !rH &&
                                null != ek &&
                                (0, r.jsx)(u.animated.div, {
                                    className: W.MU,
                                    style: {
                                        opacity: (0, u.to)([rj.to({ range: [0, 1], output: [0, 1] })], (e) => `${e}`),
                                        visibility: (0, u.to)([rj.to({ range: [0, 1], output: [0, 1] })], (e) =>
                                            e < 0.1 ? "hidden" : "visible",
                                        ),
                                        pointerEvents: (0, u.to)([rj.to({ range: [0, 1], output: [0, 1] })], (e) =>
                                            e < 0.3 ? "none" : "auto",
                                        ),
                                    },
                                    children: ek(),
                                }),
                            !rH &&
                                tZ &&
                                null != eQ &&
                                (0, r.jsx)("div", {
                                    className: W.Wq,
                                    "data-testid": "discord-web-video-player-top-start-overlay",
                                    onFocus: rx,
                                    onBlur: rg,
                                    children: eQ({ visible: rv, animSpring: rj, size: nG }),
                                }),
                            ni &&
                                th !== d.Q6.ENDED &&
                                null != ed &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(p.D, {
                                            onClick: () => {
                                                (th === d.Q6.PAUSED && ri(d.Q6.PLAYING, d.KB.USER), nu(!1));
                                            },
                                            tabIndex: -1,
                                            children: (0, r.jsx)("div", { className: W.BG }),
                                        }),
                                        (0, r.jsx)(u.animated.div, {
                                            className: i()(W.xr, eI, { [W.MZ]: "portrait" === a }),
                                            "data-testid": "discord-web-video-player-transcript",
                                            style: {
                                                marginBottom: (0, u.to)(
                                                    [rj, rF],
                                                    (e, t) => `${e * nH.barHeightPx + t}px`,
                                                ),
                                            },
                                            children: (0, r.jsx)(U.X, {
                                                text: ed,
                                                onClose: function () {
                                                    nu(!1);
                                                },
                                            }),
                                        }),
                                    ],
                                }),
                            tZ &&
                                (0, r.jsx)(u.animated.div, {
                                    className: W.Jp,
                                    style: {
                                        opacity: (0, u.to)([rj.to({ range: [0, 1], output: [0, 1] })], (e) => `${e}`),
                                    },
                                }),
                            (0, r.jsx)(
                                "div",
                                {
                                    className: i()(W.yf, {
                                        [W.ZH]: tH.current && th === d.Q6.PLAYING,
                                        [W.v7]: tH.current && th === d.Q6.PAUSED,
                                    }),
                                    style: { "--custom-play-pause-pop-ms": "1000ms" },
                                    children:
                                        th === d.Q6.PLAYING
                                            ? (0, r.jsx)(v.PlayIcon, { className: W.PK })
                                            : (0, r.jsx)(x.PauseIcon, { className: W.PK }),
                                },
                                th,
                            ),
                            no &&
                                null != nk &&
                                !r_ &&
                                (0, r.jsx)(u.animated.div, {
                                    className: W.o$,
                                    ref: rB,
                                    "data-testid": "discord-web-video-player-captions",
                                    style: {
                                        translateY: (0, u.to)(
                                            [rj.to({ range: [0, 1], output: [-rr, -nH.barHeightPx] })],
                                            (e) => `${e}px`,
                                        ),
                                    },
                                    children: (0, r.jsx)(g.E, {
                                        variant: "body-lg/semibold",
                                        color: "text-overlay-light",
                                        className: W.qh,
                                        children: nk.text,
                                    }),
                                }),
                            tZ &&
                                (0, r.jsxs)(u.animated.div, {
                                    className: W.r8,
                                    style: {
                                        height: (0, u.to)(
                                            [rj.to({ range: [0, 1], output: [0, nH.barHeightPx] })],
                                            (e) => `${e}px`,
                                        ),
                                    },
                                    onFocus: rx,
                                    onBlur: rg,
                                    children: [
                                        (0, r.jsx)(u.animated.div, {
                                            className: W.oB,
                                            style: {
                                                opacity: (0, u.to)([rj], (e) => `${e0 ? 1 : e}`),
                                                visibility:
                                                    e0 || rv || t$
                                                        ? void 0
                                                        : rj.to((e) => (0 === e ? "hidden" : "visible")),
                                                transform: (0, u.to)(
                                                    [rj.to({ range: [1, 0], output: [0, 1] })],
                                                    (e) => `translateY(-${e * rr}px)`,
                                                ),
                                            },
                                            children: (0, r.jsx)(F.Ay, {
                                                percent: null != tN ? tN : tw,
                                                animate:
                                                    !0 !== nv.current &&
                                                    !tk &&
                                                    th === d.Q6.PLAYING &&
                                                    nF &&
                                                    tj === d.h$.READY,
                                                interactionEnabled: tV && n_ > 0,
                                                backgroundColor: rv || e0 ? void 0 : "rgba(0, 0, 0, 0.0)",
                                                playerState: th,
                                                preloadedBuffers: rv ? tU : void 0,
                                                durationSec: nI > 0 ? nI : +!nF,
                                                isFullyVisible: rv && tV,
                                                maxSeekableTime: null != es && n_ > 0 ? n_ : void 0,
                                                progressClassName: eq,
                                                persistPlayhead: e1,
                                                onClick: rI,
                                                onScrubBack: rw,
                                                onScrubForward: rP,
                                                onDragStateChange: function (e) {
                                                    if (((tQ.current = e), eT?.(e), tK(e), e))
                                                        ((tO.current = th === d.Q6.PLAYING),
                                                            (tG.current = th === d.Q6.ENDED),
                                                            tO.current
                                                                ? nm.current?.pause()
                                                                : tG.current && ri(d.Q6.PAUSED, d.KB.SEEK));
                                                    else {
                                                        let e = nm.current,
                                                            t =
                                                                null != e &&
                                                                !Number.isNaN(e.duration) &&
                                                                e.currentTime >= e.duration;
                                                        tO.current
                                                            ? ((tO.current = !1),
                                                              t ? ri(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE) : e?.play())
                                                            : tG.current
                                                              ? ((tG.current = !1),
                                                                t
                                                                    ? ri(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE)
                                                                    : ri(d.Q6.PLAYING, d.KB.USER))
                                                              : t && ri(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE);
                                                    }
                                                },
                                                indicatorConfig: e7,
                                                scrubPreviewCues: nb,
                                                onIndicatorSeek: rI,
                                                getCurrentTimeSec: ny,
                                                "data-testid": "discord-web-video-player-timeline",
                                            }),
                                        }),
                                        (0, r.jsx)(u.animated.div, {
                                            className: W.EG,
                                            "data-testid": "discord-web-video-player-controls",
                                            style: {
                                                visibility: n1 ? "hidden" : void 0,
                                                paddingTop: (0, u.to)(
                                                    [rj.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => `${e * e * rr}px`,
                                                ),
                                                paddingBottom: (0, u.to)(
                                                    [rj.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => `${e * e * rr}px`,
                                                ),
                                                pointerEvents: (0, u.to)(
                                                    [rj.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => (e < 0.3 ? "none" : "auto"),
                                                ),
                                            },
                                            children: (0, r.jsx)(L.A, {
                                                playerState: th,
                                                animSpring: rj,
                                                visible: rv,
                                                seekForwardEnabled:
                                                    null == es || (nm.current?.currentTime ?? 0) + 1 < n_,
                                                hideCaptionBtn: null == ec,
                                                hideTranscriptBtn: null == ed,
                                                hideFullScreenBtn: eG,
                                                hidePlaybackSpeedBtn: nX,
                                                hideSkipButtons: n5,
                                                compactTimeDisplay: n4,
                                                size: nG,
                                                downloadUrl: eF,
                                                downloadContentType: e_,
                                                onDownload: e$,
                                                extraButtons: eK,
                                                expandButton: nY,
                                                autoFocus: e2,
                                                keyDownHandlerRef: rO,
                                                volume: tJ,
                                                muted: t1,
                                                transcriptEnabled: ni,
                                                captionEnabled: no,
                                                handlePlaybackBtnClick: rA,
                                                handleTranscriptBtnClick: function () {
                                                    nu(!ni);
                                                },
                                                handleCaptionBtnClick: function () {
                                                    ns(!no);
                                                },
                                                handleFullScreenBtnClick: function () {
                                                    let e = !t6;
                                                    if (e) {
                                                        let e = ry();
                                                        if (null == e) return;
                                                        try {
                                                            (0, P.tl)(e);
                                                        } catch {
                                                            return;
                                                        }
                                                        ((nq.current = e), e.addEventListener(P.Wb, rS), eh?.(!0));
                                                    } else {
                                                        let e = nq.current ?? ry();
                                                        ((nq.current = null),
                                                            null != e &&
                                                                (e.removeEventListener(P.Wb, rS),
                                                                eh?.(!1),
                                                                (0, P.sP)(e)));
                                                    }
                                                    t3(e);
                                                },
                                                handleSeekBackBtnClick: rw,
                                                handleSeekForwardBtnClick: rP,
                                                autoHideVolumeSlider: nr,
                                                floatingVolumeSlider: n7,
                                                hideVolumeSlider: nn,
                                                handleControlBarPendingInteraction: tK,
                                                onVolumeChange: function (e) {
                                                    (t0(e), ev?.(e));
                                                },
                                                onMutedChange: rK,
                                                onVolumeExpandedChange: function (e) {
                                                    na(e || !n8);
                                                },
                                            }),
                                        }),
                                    ],
                                }),
                            null != eM &&
                                (0, r.jsx)("div", {
                                    className: W.MU,
                                    children: eM({
                                        playerState: th,
                                        isControlBarExpanded: rv,
                                        controlBarAnimationSpring: rj,
                                        videoRef: nm,
                                        isActive: tZ,
                                        isVolumeExpanded: nl,
                                    }),
                                }),
                            !tZ &&
                                (0, r.jsx)("div", {
                                    className: W.mF,
                                    ref: tT,
                                    children: (0, r.jsx)(v.PlayIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: W.z_,
                                    }),
                                }),
                            (0, r.jsx)(M, {}),
                            (0, r.jsx)(s.P, {}),
                        ],
                    }),
                }),
            }),
        });
    return (0, r.jsx)(s.Jh, { enabled: t6, children: rW });
}
