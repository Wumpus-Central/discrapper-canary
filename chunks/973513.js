(n.r(t),
    n.d(t, {
        ATTACHMENT_CONTROL_BAR_CONFIG: () => L.Xq,
        COMPACT_CONTROL_BAR_MAX_WIDTH_PX: () => 400,
        FULL_SCREEN_MEASURE_TIMEOUT_MS: () => Z,
        default: () => J,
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
    C = n(475815),
    w = n(614269),
    P = n(53200),
    N = n(23590),
    A = n(683574),
    R = n(40705),
    L = n(530567);
let { Layer: T, LayerContainer: k, LayerProvider: M, layerContext: j } = (0, n(365912).Ay)("DiscordVideoPlayer");
var D = n(565164),
    I = n(636537),
    B = n(894413),
    F = n(408121),
    U = n(984212),
    _ = n(246047),
    $ = n(739416),
    K = n(931853);
let O = "(hover: none)";
var Q = n(90721),
    G = n(920228),
    X = n(953584),
    H = n(338659),
    V = n(838541),
    Y = n(792996),
    z = n(862649);
let W = l.lazy(() =>
        Promise.all([n.e(999272), n.e(783988), n.e(919307)])
            .then(n.bind(n, 410694))
            .then((e) => ({ default: e.VideoStatsOverlay })),
    ),
    Z = 300,
    q = { tension: 250, friction: 5, clamp: !0 };
function J(e) {
    let {
            parentTransitionState: t,
            autoplay: n = !1,
            orientation: a = "landscape",
            videoUrlOverride: T,
            alt: J,
            src: ee,
            poster: et,
            initialActive: en = !0,
            preloadOnHover: er = !1,
            initialTimeSec: el = 0,
            onProgressUpdate: ea,
            onEnded: ei,
            onError: eu,
            maxSeekableTimeSec: eo,
            captionTrackUrl: es,
            transcriptText: ec,
            renderEndScreen: ed,
            renderVideo: em = _.v,
            onPlayerStateChange: ef,
            onFullscreenChange: ep,
            onVolumeChange: eh,
            onMutedChange: ev,
            initialVolume: ex = 0.3,
            initialMuted: eg = !1,
            getInitialVolume: eE,
            getInitialMuted: eb,
            onLoadStart: ey,
            onLoadEnd: eS,
            onFirstFrame: eC,
            onBufferingStart: ew,
            onBufferingEnd: eP,
            onFocusChange: eN,
            onVisibilityChange: eA,
            onSeek: eR,
            onTimelineDragStateChange: eL,
            renderOverlay: eT,
            renderPersistentOverlay: ek,
            transcriptClassName: eM,
            onHlsInstance: ej,
            onClick: eD,
            preload: eI,
            downloadUrl: eB,
            fileSizeBytes: eF,
            downloadContentType: eU,
            extraButtons: e_,
            expandButton: e$,
            renderTopStartOverlay: eK,
            hideFullScreenBtn: eO = !1,
            hideSkipButtons: eQ,
            compactTimeDisplay: eG = !1,
            autoCompactTimeDisplay: eX = !1,
            hidePlaybackSpeedBtn: eH = !1,
            autoFitControls: eV = !1,
            controlBarConfig: eY,
            getPlaybackBlockedMessage: ez,
            progressClassName: eW,
            pauseOnLostVisibility: eZ = !1,
            persistTimeline: eq = !1,
            persistPlayhead: eJ = !0,
            autoFocus: e0 = !1,
            autoHideVolumeSlider: e1 = !1,
            floatingVolumeSlider: e2 = !1,
            timelineIndicatorConfig: e6,
            scrubPreviewVttUrl: e4,
            scrubPreviewImageUrl: e8,
            loadingSpinnerPosition: e9 = "top-left",
            crossOrigin: e7 = "anonymous",
            withVideoHalo: e3 = !1,
            objectFit: e5 = "contain",
            minWidth: te = 240,
            minHeight: tt = 180,
            muxContentMetadata: tn,
            awaitMuxReady: tr = !1,
            playerRef: tl,
            ref: ta,
        } = e,
        ti = T ?? ee,
        tu = ez ?? K.u,
        { focused: to, focusedChanged: ts } = (0, $.A7)(),
        { visible: tc, visibleChanged: td, targetRef: tm } = (0, $.O7)(),
        [tf, tp] = l.useState(n ? d.Q6.PLAYING : d.Q6.PAUSED),
        [th, tv] = l.useState(!1),
        [tx, tg] = l.useState(!1),
        [tE, tb] = l.useState(!1),
        [ty, tS] = l.useState(0),
        [tC, tw] = l.useState(null),
        tP = l.useCallback((e) => {
            (tw(null), tS(e));
        }, []),
        tN = l.useRef(null),
        tA = l.useRef(null),
        tR = l.useRef(null),
        [tL, tT] = l.useState(!1),
        tk = l.useRef(null),
        [tM, tj] = l.useState(d.h$.LOADING),
        tD = l.useRef(!1),
        tI = l.useRef(null),
        [tB, tF] = l.useState([]),
        [tU, t_] = l.useState(!1),
        t$ = l.useRef(!1),
        tK = l.useRef(!1),
        tO = l.useRef(!1),
        tQ = l.useRef(!1),
        [tG, tX] = l.useState(!0),
        tH = l.useRef(!0),
        tV = l.useRef(null),
        tY = l.useRef(null),
        [tz, tW] = l.useState(n || en),
        [tZ, tq] = l.useState(ex),
        [tJ, t0] = l.useState(eg),
        [t1, t2] = l.useState(!1),
        [t6, t4] = l.useState(!1),
        [t8, t9] = l.useState(!1),
        t7 = eV && t6 && !t1,
        t3 = eV && t8 && !t1,
        t5 = e2 || t7,
        ne = (function () {
            let [e, t] = l.useState(() => window.matchMedia?.(O)?.matches ?? !1);
            return (
                l.useEffect(() => {
                    let e = window.matchMedia?.(O);
                    if (null != e) return (n(), e.addListener(n), () => e.removeListener(n));
                    function n() {
                        t(e.matches);
                    }
                }, []),
                e
            );
        })(),
        nt = e1 || t5,
        [nn, nr] = l.useState(!nt),
        [nl, na] = l.useState(!1),
        [ni, nu] = l.useState(!1),
        no = (0, c.bG)([S.Ay], () => S.Ay.useReducedMotion),
        ns = (0, c.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        nc = (0, l.useRef)(null),
        nd = (0, l.useRef)(null),
        nm = (0, l.useRef)(null),
        nf = (0, l.useRef)(null),
        np = l.useRef(!0),
        [nh, nv] = l.useState(null),
        nx = l.useRef(null),
        ng = (0, D.z5)(tz, nx, e4, e8),
        nE = l.useCallback(() => nc.current?.currentTime ?? null, []),
        nb = l.useMemo(
            () => ({
                get current() {
                    return (0, _.c)(nc.current);
                },
            }),
            [],
        );
    (0, Q.A)({ videoRef: nb, canvasRef: nm, enabled: tz && e3 && !no, canvasWidth: 32, canvasHeight: 18 });
    let {
            showStats: ny,
            videoStats: nS,
            onCloseStats: nC,
        } = (function (e) {
            let { videoRef: t, src: n, fileSizeBytes: r } = e,
                a = null != n && "" !== n,
                i = (0, c.bG)([X.Ay], () => !!a && X.Ay.isVideoStatsEnabled(n)),
                [u, o] = l.useState(null);
            return (
                l.useEffect(() => {
                    if (!i) return;
                    let e = t.current;
                    if (null == e) {
                        a && (0, X.Vh)(n, !1);
                        return;
                    }
                    let l = new H.s(e, r ?? void 0);
                    return (
                        l.startTracking(o, { emitInitial: !0 }),
                        () => {
                            l.destroy();
                        }
                    );
                }, [i, t, n, a, r]),
                l.useEffect(
                    () => () => {
                        a && (0, X.ke)(n);
                    },
                    [n, a],
                ),
                {
                    showStats: i,
                    videoStats: i ? u : null,
                    onCloseStats: l.useCallback(() => {
                        a && (0, X.Vh)(n, !1);
                    }, [n, a]),
                }
            );
        })({ videoRef: nc, src: ti, fileSizeBytes: eF }),
        nw = l.useCallback(
            (e, t) => {
                eu?.(e, t);
            },
            [eu],
        ),
        { isHlsActive: nP, hls: nN } = (function (e, t) {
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
                g = !v && w.u.isHlsUrl(n) && (0, P.Ap)();
            return (
                l.useEffect(() => {
                    if (!g || null == n || null == e.current) return;
                    let t = e.current,
                        r = !1,
                        l = null,
                        a = null;
                    return (
                        (0, P.E)().then((e) => {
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
        })(nb, { src: ti, initialTimeSec: el, onError: nw, onHlsInstance: ej, crossOrigin: e7 }),
        { isReady: nA } = (0, N.A)({ videoRef: nb, hls: nN, contentMetadata: tn, isHls: nP }),
        nR = tr && !nA && !nP,
        [nL, nT] = l.useState(null),
        [nk, nM] = l.useState(0),
        [nj, nD] = l.useState(0),
        [nI, nB] = l.useState(!1),
        nF = eo ?? nc.current?.duration ?? 0,
        nU = l.useRef(null),
        [n_, n$] = l.useState(!1),
        nK = eV && t6 ? d.oA.SM : d.oA.MD,
        { size: nO, config: nQ } = l.useMemo(() => (0, L.ZH)(nK, eY, t1), [nK, eY, t1]),
        nG = (eQ ?? "portrait" === a) || t3,
        nX = t3 ? void 0 : e$,
        nH = !1 !== eH ? eH : !!t3 && "inline",
        nV = (0, L.eD)({
            hideTranscriptBtn: null == ec,
            hideCaptionBtn: null == es,
            hasDownloadBtn: null != eB,
            extraButtonCount: e_?.length ?? 0,
        }),
        nY = l.useMemo(
            () =>
                eX
                    ? (0, L.Dq)(
                          (0, L.ZH)(nK, eY).config,
                          {
                              showSkipButtons: !nG,
                              showInlineVolumeSlider: !t5 && !ne,
                              trailingButtonCount: nV + +(null != nX),
                              showPlaybackSpeedBtn: !1 === nH,
                              showFullScreenBtn: !eO,
                          },
                          nj,
                      )
                    : null,
            [eX, nK, eY, nG, t5, ne, nV, nX, nH, eO, nj],
        ),
        nz = (0, y.A)(() => {
            let e = nU.current;
            n$(null != e && null != nY && e < nY);
        });
    l.useLayoutEffect(nz, [nY, nz]);
    let nW = l.useRef(null),
        [nZ, nq] = l.useState(null),
        nJ = t1 && null == nZ;
    l.useEffect(() => {
        if (!nJ) return;
        let e = window.setTimeout(() => {
            let e = nd.current?.getBoundingClientRect().width ?? 0;
            nq(e > 0 ? e : 1 / 0);
        }, Z);
        return () => window.clearTimeout(e);
    }, [nJ]);
    let n0 = l.useMemo(() => {
            if (!t1 || null == nZ) return 0;
            let e = (0, L.ZH)(nK, eY, !0).config,
                t = {
                    showSkipButtons: !nG,
                    showInlineVolumeSlider: !ne,
                    trailingButtonCount: nV,
                    showPlaybackSpeedBtn: !0 !== nH,
                    showFullScreenBtn: !eO,
                },
                n = [t, { ...t, showInlineVolumeSlider: !1 }, { ...t, showInlineVolumeSlider: !1, compactTime: !0 }],
                r = n.findIndex((t) => nZ >= (0, L.Dq)(e, t, nj));
            return -1 === r ? n.length : r;
        }, [t1, nZ, nK, eY, nG, ne, nV, nH, eO, nj]),
        [n1, n2] = l.useState(t1);
    t1 !== n1 && (n2(t1), nq(null));
    let n6 = t1 ? n0 >= 1 : t5,
        n4 = t1 ? n0 >= 2 : eG || n_,
        n8 = nG || (t1 && n0 >= 3),
        n9 = nt || n6,
        [n7, n3] = l.useState(n9);
    n9 !== n7 && (n3(n9), nr(!n9));
    let n5 = (0, y.A)((e) => {
            let t = e.contentRect.width;
            if (!(t <= 0)) {
                if (t1) {
                    let e = nW.current;
                    null != e && (0, C._U)(e) && nq(t);
                    return;
                }
                ((nU.current = t), t4(t < 400), eV && t9(t < 240), nz());
            }
        }),
        re = eX || eV || t1;
    (0, b.g)(nd, n5, [], { enabled: re, fireOnMount: re });
    let rt = nQ.timelineVerticalPaddingPx;
    (0, E.u5)(() => {
        np.current && (np.current = !1);
    });
    let rn = (0, y.A)(() => {
            if (null == nc.current) return;
            let e = eE?.() ?? tZ,
                t = eb?.() ?? tJ;
            (e !== tZ && tq(e), t !== tJ && t0(t), (nc.current.muted = t), (nc.current.volume = t ? 0 : e));
        }),
        rr = (0, y.A)(() => {
            (tz || rn(), tW(!0));
        }),
        rl = l.useCallback(
            function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                if (((tQ.current = !0), tp(e), ef?.(e, t), null != nc.current))
                    switch (e) {
                        case d.Q6.PLAYING:
                            (nv(null), rr(), nc.current.play());
                            break;
                        case d.Q6.PAUSED:
                            ((t$.current = !1), nc.current.pause(), (tH.current = !1));
                            break;
                        case d.Q6.ENDED:
                            na(!1);
                    }
            },
            [ef, rr],
        );
    (l.useEffect(() => {
        if (!eZ) return;
        let e = null != t && (t === m.ip.HIDDEN || t === m.ip.EXITING || t === m.ip.EXITED),
            n = null != t && td && !tc,
            r = ts && !to;
        if ((e || n || r) && null != nc.current && tf === d.Q6.PLAYING) {
            let t = e || n ? d.KB.VISIBILITY : d.KB.FOCUS;
            (nv(t), rl(d.Q6.PAUSED, t));
        }
    }, [eZ, t, to, ts, tc, td, tf, rl]),
        (0, G.A)({
            videoRef: nb,
            enabled: eZ,
            onPipPause: () => {
                (nv(d.KB.PICTURE_IN_PICTURE), rl(d.Q6.PAUSED, d.KB.PICTURE_IN_PICTURE));
            },
            onHiddenPause: () => {
                (nv(d.KB.FOCUS), rl(d.Q6.PAUSED, d.KB.FOCUS));
            },
        }),
        l.useEffect(() => {
            ts && eN?.(to, tf);
        }, [to, ts, tf, eN]),
        l.useEffect(() => {
            td && eA?.(tc, tf);
        }, [tc, td, tf, eA]));
    let [ra, ri] = l.useState(!1),
        ru = l.useRef(null),
        ro = l.useRef(0);
    l.useLayoutEffect(() => {
        ro.current = performance.now();
    }, []);
    let rs = l.useCallback(() => {
            switch ((null != ru.current && clearTimeout(ru.current), tf)) {
                case d.Q6.PLAYING:
                    ru.current = setTimeout(
                        () => {
                            ri(!0);
                        },
                        Math.max(0, 3e3 - (performance.now() - ro.current)),
                    );
                case d.Q6.PAUSED:
                case d.Q6.ENDED:
            }
        }, [tf]),
        rc = l.useCallback(() => {
            (ri(!1), (ro.current = performance.now()), rs());
        }, [rs]);
    function rd() {
        (th || tv(!0), rc());
    }
    (l.useEffect(() => {
        if (tf !== d.Q6.PLAYING) {
            (ri(!1), null != ru.current && clearTimeout(ru.current));
            return;
        }
        return (
            rs(),
            () => {
                null != ru.current && clearTimeout(ru.current);
            }
        );
    }, [tf, rs]),
        l.useEffect(
            () => () => {
                null != tk.current && clearTimeout(tk.current);
            },
            [],
        ));
    let rm = tE && ns,
        rf = tf === d.Q6.ENDED,
        rp = rm || ((tE || th || rf) && !ra);
    function rh() {
        tb(!0);
    }
    function rv(e) {
        ((0, o.vq)(e.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) || tb(!1);
    }
    let rx = l.useRef(!1);
    l.useEffect(() => {
        (rx.current && !rm && rc(), (rx.current = rm));
    }, [rm, rc]);
    let rg = l.useRef(ep);
    function rE() {
        return (0, C.qf)(nd.current, nb.current);
    }
    rg.current = ep;
    let rb = (0, y.A)(() => {
        let e = nW.current;
        if (null == e) return;
        if ((0, C._U)(e)) {
            let e = nd.current?.getBoundingClientRect().width ?? 0;
            e > 0 && nq(e);
            return;
        }
        (e.removeEventListener(C.Wb, rb), (nW.current = null), t2(!1), rg.current?.(!1));
        let t = nb.current;
        if (e !== t) return;
        t.muted !== tJ && r_(t.muted);
        let n = t.ended ? d.Q6.ENDED : t.paused ? d.Q6.PAUSED : d.Q6.PLAYING;
        n !== tf && rl(n, d.KB.USER);
    });
    function ry() {
        null == nc.current ||
            (rC(Math.max((tI.current ?? nc.current.currentTime) - 10, 0)),
            tf === d.Q6.ENDED && rl(d.Q6.PAUSED, d.KB.SEEK));
    }
    function rS() {
        if (null == nc.current) return;
        let e = Math.min((tI.current ?? nc.current.currentTime) + 10, nF);
        (rC(e), tf !== d.Q6.ENDED && e >= nc.current.duration && rl(d.Q6.ENDED, d.KB.SEEK));
    }
    l.useEffect(
        () => () => {
            nW.current?.removeEventListener(C.Wb, rb);
        },
        [rb],
    );
    let rC = l.useCallback(
        function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            if (null == nc.current) return;
            let n = nc.current.currentTime;
            ((tI.current = e),
                tw((e / (nc.current.duration ?? 1)) * 100),
                tT(!0),
                null != tk.current && clearTimeout(tk.current),
                (tk.current = setTimeout(() => {
                    (tT(!1), (tk.current = null));
                }, 100)),
                (tD.current = !0),
                (nc.current.currentTime = e),
                t && eR?.(n, e));
        },
        [eR],
    );
    function rw() {
        if (null != nc.current)
            switch (tf) {
                case d.Q6.ENDED:
                    (rC(0), rl(d.Q6.PLAYING, d.KB.USER));
                    break;
                case d.Q6.PLAYING:
                    (nv(d.KB.USER), rl(d.Q6.PAUSED, d.KB.USER));
                    break;
                default:
                    rl(d.Q6.PLAYING, d.KB.USER);
            }
    }
    function rP() {
        (tW(!0), rw());
    }
    function rN(e, t) {
        return (
            e === nb.current ||
            (!tz && (e === t || e === nd.current || ((0, o.vq)(e, Node) && tR.current?.contains(e))))
        );
    }
    function rA(e) {
        null != eD ? eD(e) : rP();
    }
    let rR = (0, y.A)(() => {
        let e = nc.current?.duration;
        null != e && e > 0 && isFinite(e) && nD(e);
    });
    l.useEffect(() => {
        let e = nc.current;
        if (null != e && eX)
            return (e.addEventListener("durationchange", rR), () => e.removeEventListener("durationchange", rR));
    }, [eX, rR]);
    let rL = l.useCallback(() => {
        if (null == nc.current || 0 === nc.current.textTracks.length) return;
        let e = nc.current.textTracks[0];
        if (((e.mode = "hidden"), null != e.cues))
            for (let t = 0; t < e.cues.length; t++) {
                let n = e.cues[t];
                (0, U.C)(n) &&
                    ((n.id = `cue-${t}`),
                    (n.onenter = () => {
                        nT(n);
                    }),
                    (n.onexit = () =>
                        (function (e) {
                            nT((t) => (t?.id === e.id ? null : t));
                        })(n)));
            }
    }, []);
    function rT(e) {
        if (null != nc.current) {
            if (tM === d.h$.BUFFERING) {
                let e = null != tY.current ? performance.now() - tY.current : null;
                eP?.(e);
            } else if (tM === d.h$.LOADING) {
                let e = null != tV.current ? performance.now() - tV.current : null;
                eS?.(e);
            }
            (tj(d.h$.READY), tf === d.Q6.PLAYING && (t$.current || rl(d.Q6.PLAYING, d.KB.BUFFERING_RECOVERY)));
        }
    }
    function rk(e) {
        if ((rC(e), tf === d.Q6.ENDED && !tK.current)) {
            let t = nc.current?.duration;
            (null == t || Number.isNaN(t) || e < t) && rl(d.Q6.PLAYING, d.KB.USER);
        }
    }
    l.useEffect(() => {
        if (null == nf.current) return;
        let e = nf.current;
        return (
            e.addEventListener("load", rL),
            () => {
                null != e && e.removeEventListener("load", rL);
            }
        );
    }, [rL]);
    let [{ controlBarAnimSpring: rM }, rj] = (0, f.z)(() => ({
            from: { controlBarAnimSpring: 0 },
            config: q,
            onStart: () => {
                tX(!1);
            },
            onRest: () => {
                tX(!0);
            },
            onChange: {
                controlBarAnimSpring: (e) => {
                    1 === e && tX(!0);
                },
            },
        })),
        rD = (0, l.useRef)(null),
        [{ captionHeightSpring: rI }, rB] = (0, f.z)(() => ({ from: { captionHeightSpring: 0 }, config: q }));
    (l.useEffect(
        () => (
            rB({
                captionHeightSpring: ni && null != nL ? (rD.current?.clientHeight ?? 0) : 0,
                default: { immediate: no },
            }),
            () => {
                rI.stop();
            }
        ),
        [ni, rB, no, nL, rI],
    ),
        l.useEffect(
            () => (
                rj({ controlBarAnimSpring: rp || tU ? 1 : 0, default: { immediate: no } }),
                () => {
                    rM.stop();
                }
            ),
            [rp, rj, no, tU, rM],
        ));
    let rF = tf === d.Q6.ENDED && null != ed,
        rU = l.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : d.KB.USER;
                null != nc.current && (rC(0), rl(d.Q6.PLAYING, e));
            },
            [rC, rl],
        );
    function r_(e) {
        (t0(e), ev?.(e));
    }
    let r$ = l.useRef(null),
        rK = (0, y.A)(rw),
        rO = l.useCallback(
            (e) => {
                (rc(), r$.current?.(e.nativeEvent));
            },
            [rc],
        );
    l.useImperativeHandle(
        tl,
        () => ({
            play: () => {
                rl(d.Q6.PLAYING, d.KB.USER);
            },
            pause: () => {
                rl(d.Q6.PAUSED, d.KB.USER);
            },
            togglePlayback: () => {
                rK();
            },
            seek: (e) => {
                rC(e);
            },
        }),
        [rl, rC, rK],
    );
    let rQ = {
            ref: l.useCallback(
                (e) => {
                    nc.current = e;
                    let t = (0, _.c)(e);
                    ((tm.current = t), "function" == typeof ta ? ta(t) : null != ta && (ta.current = t));
                },
                [ta, tm],
            ),
            alt: J,
            playsInline: !0,
            mediaLayoutType: t1 ? V.d.STATIC : V.d.RESPONSIVE,
            className: i()({ [z.R]: rF, [z.IR]: !0, [z.FP]: "cover" === e5 && !t1 }),
            controls: !1,
            poster: et,
            preload: tz ? eI : tx ? "metadata" : "none",
            disablePictureInPicture: !0,
            "data-testid": "discord-web-video-player-video",
            onTimeUpdate: function (e) {
                null != nc.current &&
                    (ea?.(nc.current.currentTime, nc.current.duration),
                    tD.current || tP((nc.current.currentTime / nc.current.duration) * 100));
            },
            onEnded: function (e) {
                (tj(d.h$.READY), ei?.(), tK.current || rl(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE));
            },
            onLoadedData: function (e) {
                if (tM === d.h$.LOADING) {
                    let e = null != tV.current ? performance.now() - tV.current : null;
                    (eS?.(e), tj(d.h$.READY));
                }
            },
            onLoadedMetadata: function (e) {
                if (null == nc.current) return;
                (el > 0 && !nP && rC(el, !1), rn());
                let t = nc.current.duration;
                (t > 0 && isFinite(t) && nM(t), rR(), nB(!0));
            },
            onLoadStart: function () {
                ((tV.current = performance.now()), ey?.());
            },
            onPlaying: function () {
                tH.current && (eC?.(performance.now()), (tH.current = !1));
            },
            onWaiting: function (e) {
                ((tY.current = performance.now()), ew?.(), tj(d.h$.BUFFERING));
            },
            onProgress: function (e) {
                if (null == nc.current) return;
                let t = [];
                for (let e = 0; e < nc.current.buffered.length; e++) {
                    let n = nc.current.buffered.start(e),
                        r = nc.current.buffered.end(e);
                    r - n < 1 || t.push({ start: n / nc.current.duration, size: (r - n) / nc.current.duration });
                }
                tF(t);
            },
            onCanPlay: rT,
            onCanPlayThrough: rT,
            onSeeked: function () {
                ((tD.current = !1),
                    (tI.current = null),
                    null != nc.current && tP((nc.current.currentTime / nc.current.duration) * 100));
            },
            onAbort: function () {
                return nw(d.SB.ABORT);
            },
            onError: function () {
                return nw(d.SB.ERROR);
            },
            onEmptied: function () {
                return nw(d.SB.EMPTIED);
            },
            onStalled: function () {
                return nw(d.SB.STALLED);
            },
            onClick: rA,
            crossOrigin: e7 ?? void 0,
            src: nP || nR ? null : (ti ?? null),
            onSourceError: function () {
                return nw(d.SB.SOURCE_ERROR);
            },
            isScrubbing: tU,
            children: (0, r.jsxs)(r.Fragment, {
                children: [
                    null != es &&
                        (0, r.jsx)("track", {
                            ref: nf,
                            src: es,
                            label: "English",
                            kind: "captions",
                            srcLang: "en",
                            default: !0,
                        }),
                    null != e4 && (0, r.jsx)("track", { ref: nx, src: e4, kind: "metadata" }),
                ],
            }),
        },
        rG = (0, r.jsx)(M, {
            children: (0, r.jsx)(A.pT, {
                activeLayer: t1 ? j : void 0,
                isFullscreen: t1,
                videoRef: nc,
                isActive: tz,
                controlBarConfig: nQ,
                isControlBarExpanded: rp,
                children: (0, r.jsx)(p.D, {
                    className: i()(z.W6, I.i.blurple, { [z.nZ]: !tz }),
                    style: { minWidth: te, minHeight: tt },
                    "data-fullscreen": t1,
                    "data-dvp-controls-visible": rp || tU,
                    "data-testid": "discord-web-video-player-container",
                    tabIndex: tz ? -1 : 0,
                    focusProps: tz ? void 0 : { ringTarget: tR },
                    onMouseEnter: function () {
                        (tv(!0),
                            ri(!1),
                            er && tg(!0),
                            (ro.current = performance.now()),
                            null != ru.current && clearTimeout(ru.current));
                    },
                    onMouseLeave: function () {
                        (tv(!1), ri(!1));
                    },
                    "aria-label": tz ? void 0 : Y.intl.string(Y.t.RscU7I),
                    onClick: tz ? void 0 : rA,
                    onKeyDown: function (e) {
                        e.key !== d.TJ.SPACE ||
                            (e.target !== e.currentTarget && e.target !== nd.current) ||
                            (e.preventDefault(), tz || e.repeat || (rc(), rP()));
                    },
                    onPointerDown: function (e) {
                        (rd(),
                            (tN.current = null),
                            (tA.current = null),
                            "touch" !== e.pointerType ||
                                (e.isPrimary &&
                                    null == eD &&
                                    rN(e.target, e.currentTarget) &&
                                    (tN.current = {
                                        pointerId: e.pointerId,
                                        x: e.clientX,
                                        y: e.clientY,
                                        startedAt: performance.now(),
                                        moved: !1,
                                    })));
                    },
                    onPointerMove: function (e) {
                        let t = tN.current;
                        null != t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 && (t.moved = !0);
                    },
                    onPointerUp: function (e) {
                        let t = tN.current;
                        ((tN.current = null),
                            null == t ||
                                "touch" !== e.pointerType ||
                                e.pointerId !== t.pointerId ||
                                !rN(e.target, e.currentTarget) ||
                                ((tA.current = { target: e.target, expiresAt: performance.now() + 1e4 }),
                                t.moved ||
                                    performance.now() - t.startedAt > 500 ||
                                    Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 ||
                                    rP()));
                    },
                    onPointerCancel: () => {
                        tN.current = null;
                    },
                    onPointerLeave: () => {
                        tN.current = null;
                    },
                    onClickCapture: function (e) {
                        let t = tA.current;
                        if (null == t || 0 === e.detail) return;
                        if (performance.now() > t.expiresAt) {
                            tA.current = null;
                            return;
                        }
                        let n = (0, o.vq)(t.target, Node) && !t.target.isConnected;
                        (e.target === t.target || n) && ((tA.current = null), e.preventDefault(), e.stopPropagation());
                    },
                    onMouseMove: rd,
                    children: (0, r.jsxs)("div", {
                        ref: nd,
                        className: i()(z.NS, { [z.DO]: "portrait" === a, [z.r7]: "landscape" === a }),
                        tabIndex: -1,
                        onKeyDown: rO,
                        "data-testid": "discord-web-video-player-frame",
                        style: {
                            "--custom-footer-horizontal-padding": `${nQ.footerHorizontalPaddingPx}px`,
                            "--custom-footer-bottom": `${nQ.footerBottomPx}px`,
                            "--custom-footer-scrim-height": `${nQ.scrimHeightPx}px`,
                            "--custom-controls-gap": `${nQ.controlsGapPx}px`,
                            "--custom-controls-mid-gap": `${nQ.midGroupGapPx}px`,
                            "--custom-duration-margin": `${nQ.durationMarginPx}px`,
                            "--custom-playhead-size": `${nQ.playheadSizePx}px`,
                            "--custom-timeline-hitbox-offset": `${nQ.timelineHitboxOffsetPx}px`,
                            "--custom-dvp-timeline-row-gap": nO === d.oA.LG ? "var(--space-6)" : "var(--space-4)",
                            "--custom-volume-slider-margin-start": `${nQ.volumeSliderMarginStartPx}px`,
                            "--custom-volume-slider-padding-inline": `${nQ.volumeSliderPaddingInlinePx}px`,
                            "--custom-volume-group-margin-end": `${nQ.volumeGroupMarginEndPx}px`,
                            "--custom-volume-flex-shrink": nQ.volumeFlexShrink,
                            "--custom-controls-end-width":
                                null != nQ.trailingGroupWidthPx ? `${nQ.trailingGroupWidthPx}px` : "auto",
                        },
                        children: [
                            tz && e3 && !no && (0, r.jsx)("canvas", { ref: nm, className: z.Xm }),
                            rF && ed?.({ replay: rU }),
                            em(rQ),
                            tM !== d.h$.READY &&
                                tf === d.Q6.PLAYING &&
                                null != ti &&
                                (0, r.jsx)("span", {
                                    className: i()(z.S, { [z.F]: "center" === e9 }),
                                    "data-testid": "discord-web-video-player-loading-spinner",
                                    children: (0, r.jsx)(h.y, { type: h.y.Type.WANDERING_CUBES }),
                                }),
                            (0, r.jsx)(K.A, {
                                message: tu({ hasVideoAsset: null != ti, playerState: tf, pauseReason: nh }),
                                showOverlay: null == ti,
                            }),
                            ny &&
                                null != nS &&
                                (0, r.jsx)(l.Suspense, {
                                    fallback: null,
                                    children: (0, r.jsx)(W, { stats: nS, onClose: nC }),
                                }),
                            null != eT &&
                                (0, r.jsx)(u.animated.div, {
                                    className: z.MU,
                                    style: {
                                        opacity: (0, u.to)([rM.to({ range: [0, 1], output: [0, 1] })], (e) => `${e}`),
                                        visibility: (0, u.to)([rM.to({ range: [0, 1], output: [0, 1] })], (e) =>
                                            e < 0.1 ? "hidden" : "visible",
                                        ),
                                        pointerEvents: (0, u.to)([rM.to({ range: [0, 1], output: [0, 1] })], (e) =>
                                            e < 0.3 ? "none" : "auto",
                                        ),
                                    },
                                    children: eT(),
                                }),
                            tz &&
                                null != eK &&
                                (0, r.jsx)("div", {
                                    className: z.Wq,
                                    "data-testid": "discord-web-video-player-top-start-overlay",
                                    onFocus: rh,
                                    onBlur: rv,
                                    children: eK({ visible: rp, animSpring: rM, size: nO }),
                                }),
                            nl &&
                                tf !== d.Q6.ENDED &&
                                null != ec &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(p.D, {
                                            onClick: () => {
                                                (tf === d.Q6.PAUSED && rl(d.Q6.PLAYING, d.KB.USER), na(!1));
                                            },
                                            tabIndex: -1,
                                            children: (0, r.jsx)("div", { className: z.BG }),
                                        }),
                                        (0, r.jsx)(u.animated.div, {
                                            className: i()(z.xr, eM, { [z.MZ]: "portrait" === a }),
                                            "data-testid": "discord-web-video-player-transcript",
                                            style: {
                                                marginBottom: (0, u.to)(
                                                    [rM, rI],
                                                    (e, t) => `${e * nQ.barHeightPx + t}px`,
                                                ),
                                            },
                                            children: (0, r.jsx)(F.X, {
                                                text: ec,
                                                onClose: function () {
                                                    na(!1);
                                                },
                                            }),
                                        }),
                                    ],
                                }),
                            tz &&
                                (0, r.jsx)(u.animated.div, {
                                    className: z.Jp,
                                    style: {
                                        opacity: (0, u.to)([rM.to({ range: [0, 1], output: [0, 1] })], (e) => `${e}`),
                                    },
                                }),
                            (0, r.jsx)(
                                "div",
                                {
                                    className: i()(z.yf, {
                                        [z.ZH]: tQ.current && tf === d.Q6.PLAYING,
                                        [z.v7]: tQ.current && tf === d.Q6.PAUSED,
                                    }),
                                    style: { "--custom-play-pause-pop-ms": "1000ms" },
                                    children:
                                        tf === d.Q6.PLAYING
                                            ? (0, r.jsx)(v.PlayIcon, { className: z.PK })
                                            : (0, r.jsx)(x.PauseIcon, { className: z.PK }),
                                },
                                tf,
                            ),
                            ni &&
                                null != nL &&
                                !rF &&
                                (0, r.jsx)(u.animated.div, {
                                    className: z.o$,
                                    ref: rD,
                                    "data-testid": "discord-web-video-player-captions",
                                    style: {
                                        translateY: (0, u.to)(
                                            [rM.to({ range: [0, 1], output: [-rt, -nQ.barHeightPx] })],
                                            (e) => `${e}px`,
                                        ),
                                    },
                                    children: (0, r.jsx)(g.E, {
                                        variant: "body-lg/semibold",
                                        color: "text-overlay-light",
                                        className: z.qh,
                                        children: nL.text,
                                    }),
                                }),
                            tz &&
                                (0, r.jsxs)(u.animated.div, {
                                    className: z.r8,
                                    style: {
                                        height: (0, u.to)(
                                            [rM.to({ range: [0, 1], output: [0, nQ.barHeightPx] })],
                                            (e) => `${e}px`,
                                        ),
                                    },
                                    onFocus: rh,
                                    onBlur: rv,
                                    children: [
                                        (0, r.jsx)(u.animated.div, {
                                            className: z.oB,
                                            style: {
                                                opacity: (0, u.to)([rM], (e) => `${eq ? 1 : e}`),
                                                visibility:
                                                    eq || rp || tU
                                                        ? void 0
                                                        : rM.to((e) => (0 === e ? "hidden" : "visible")),
                                                transform: (0, u.to)(
                                                    [rM.to({ range: [1, 0], output: [0, 1] })],
                                                    (e) => `translateY(-${e * rt}px)`,
                                                ),
                                            },
                                            children: (0, r.jsx)(B.Ay, {
                                                percent: null != tC ? tC : ty,
                                                animate:
                                                    !0 !== np.current &&
                                                    !tL &&
                                                    tf === d.Q6.PLAYING &&
                                                    nI &&
                                                    tM === d.h$.READY,
                                                interactionEnabled: tG && nF > 0,
                                                backgroundColor: rp || eq ? void 0 : "rgba(0, 0, 0, 0.0)",
                                                playerState: tf,
                                                preloadedBuffers: rp ? tB : void 0,
                                                durationSec: nk > 0 ? nk : +!nI,
                                                isFullyVisible: rp && tG,
                                                maxSeekableTime: null != eo && nF > 0 ? nF : void 0,
                                                progressClassName: eW,
                                                persistPlayhead: eJ,
                                                onClick: rk,
                                                onScrubBack: ry,
                                                onScrubForward: rS,
                                                onDragStateChange: function (e) {
                                                    if (((tK.current = e), eL?.(e), t_(e), e))
                                                        ((t$.current = tf === d.Q6.PLAYING),
                                                            (tO.current = tf === d.Q6.ENDED),
                                                            t$.current
                                                                ? nc.current?.pause()
                                                                : tO.current && rl(d.Q6.PAUSED, d.KB.SEEK));
                                                    else {
                                                        let e = nc.current,
                                                            t =
                                                                null != e &&
                                                                !Number.isNaN(e.duration) &&
                                                                e.currentTime >= e.duration;
                                                        t$.current
                                                            ? ((t$.current = !1),
                                                              t ? rl(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE) : e?.play())
                                                            : tO.current
                                                              ? ((tO.current = !1),
                                                                t
                                                                    ? rl(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE)
                                                                    : rl(d.Q6.PLAYING, d.KB.USER))
                                                              : t && rl(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE);
                                                    }
                                                },
                                                indicatorConfig: e6,
                                                scrubPreviewCues: ng,
                                                onIndicatorSeek: rk,
                                                getCurrentTimeSec: nE,
                                                "data-testid": "discord-web-video-player-timeline",
                                            }),
                                        }),
                                        (0, r.jsx)(u.animated.div, {
                                            className: z.EG,
                                            "data-testid": "discord-web-video-player-controls",
                                            style: {
                                                visibility: nJ ? "hidden" : void 0,
                                                paddingTop: (0, u.to)(
                                                    [rM.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => `${e * e * rt}px`,
                                                ),
                                                paddingBottom: (0, u.to)(
                                                    [rM.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => `${e * e * rt}px`,
                                                ),
                                                pointerEvents: (0, u.to)(
                                                    [rM.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => (e < 0.3 ? "none" : "auto"),
                                                ),
                                            },
                                            children: (0, r.jsx)(R.A, {
                                                playerState: tf,
                                                animSpring: rM,
                                                visible: rp,
                                                seekForwardEnabled:
                                                    null == eo || (nc.current?.currentTime ?? 0) + 1 < nF,
                                                hideCaptionBtn: null == es,
                                                hideTranscriptBtn: null == ec,
                                                hideFullScreenBtn: eO,
                                                hidePlaybackSpeedBtn: nH,
                                                hideSkipButtons: n8,
                                                compactTimeDisplay: n4,
                                                size: nO,
                                                downloadUrl: eB,
                                                downloadContentType: eU,
                                                extraButtons: e_,
                                                expandButton: nX,
                                                autoFocus: e0,
                                                keyDownHandlerRef: r$,
                                                volume: tZ,
                                                muted: tJ,
                                                transcriptEnabled: nl,
                                                captionEnabled: ni,
                                                handlePlaybackBtnClick: rw,
                                                handleTranscriptBtnClick: function () {
                                                    na(!nl);
                                                },
                                                handleCaptionBtnClick: function () {
                                                    nu(!ni);
                                                },
                                                handleFullScreenBtnClick: function () {
                                                    let e = !t1;
                                                    if (e) {
                                                        let e = rE();
                                                        if (null == e) return;
                                                        try {
                                                            (0, C.tl)(e);
                                                        } catch {
                                                            return;
                                                        }
                                                        ((nW.current = e), e.addEventListener(C.Wb, rb), ep?.(!0));
                                                    } else {
                                                        let e = nW.current ?? rE();
                                                        ((nW.current = null),
                                                            null != e &&
                                                                (e.removeEventListener(C.Wb, rb),
                                                                ep?.(!1),
                                                                (0, C.sP)(e)));
                                                    }
                                                    t2(e);
                                                },
                                                handleSeekBackBtnClick: ry,
                                                handleSeekForwardBtnClick: rS,
                                                autoHideVolumeSlider: nt,
                                                floatingVolumeSlider: n6,
                                                hideVolumeSlider: ne,
                                                handleControlBarPendingInteraction: t_,
                                                onVolumeChange: function (e) {
                                                    (tq(e), eh?.(e));
                                                },
                                                onMutedChange: r_,
                                                onVolumeExpandedChange: function (e) {
                                                    nr(e || !n9);
                                                },
                                            }),
                                        }),
                                    ],
                                }),
                            null != ek &&
                                (0, r.jsx)("div", {
                                    className: z.MU,
                                    children: ek({
                                        playerState: tf,
                                        isControlBarExpanded: rp,
                                        controlBarAnimationSpring: rM,
                                        videoRef: nc,
                                        isActive: tz,
                                        isVolumeExpanded: nn,
                                    }),
                                }),
                            !tz &&
                                (0, r.jsx)("div", {
                                    className: z.mF,
                                    ref: tR,
                                    children: (0, r.jsx)(v.PlayIcon, {
                                        size: "xs",
                                        color: "currentColor",
                                        className: z.z_,
                                    }),
                                }),
                            (0, r.jsx)(k, {}),
                            (0, r.jsx)(s.P, {}),
                        ],
                    }),
                }),
            }),
        });
    return (0, r.jsx)(s.Jh, { enabled: t1, children: rG });
}
