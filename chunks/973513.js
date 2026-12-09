(n.r(t),
    n.d(t, {
        ATTACHMENT_CONTROL_BAR_CONFIG: () => L.Xq,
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
    T = n(40705),
    L = n(530567);
let { Layer: k, LayerContainer: M, LayerProvider: j, layerContext: I } = (0, n(365912).Ay)("DiscordVideoPlayer");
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
    z = n(792996),
    W = n(862649);
let Z = l.lazy(() =>
        Promise.all([n.e(999272), n.e(783988), n.e(919307)])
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
            onSeek: eT,
            onTimelineDragStateChange: eL,
            renderOverlay: ek,
            renderPersistentOverlay: eM,
            transcriptClassName: ej,
            onHlsInstance: eI,
            onClick: eD,
            preload: eB,
            downloadUrl: eF,
            fileSizeBytes: eU,
            downloadContentType: e_,
            extraButtons: e$,
            expandButton: eK,
            renderTopStartOverlay: eO,
            hideFullScreenBtn: eQ = !1,
            hideSkipButtons: eG,
            compactTimeDisplay: eH = !1,
            autoCompactTimeDisplay: eV = !1,
            hidePlaybackSpeedBtn: eY = !1,
            autoFitControls: eX = !1,
            controlBarConfig: ez,
            getPlaybackBlockedMessage: eW,
            progressClassName: eZ,
            pauseOnLostVisibility: eq = !1,
            persistTimeline: eJ = !1,
            persistPlayhead: e0 = !0,
            autoFocus: e1 = !1,
            autoHideVolumeSlider: e2 = !1,
            floatingVolumeSlider: e6 = !1,
            timelineIndicatorConfig: e3,
            scrubPreviewVttUrl: e7,
            scrubPreviewImageUrl: e4,
            loadingSpinnerPosition: e5 = "top-left",
            crossOrigin: e8 = "anonymous",
            withVideoHalo: e9 = !1,
            objectFit: te = "contain",
            minWidth: tt = 240,
            minHeight: tn = 180,
            muxContentMetadata: tr,
            awaitMuxReady: tl = !1,
            playerRef: ta,
            ref: ti,
        } = e,
        tu = k ?? et,
        to = eW ?? O.u,
        { focused: ts, focusedChanged: tc } = (0, K.A7)(),
        { visible: td, visibleChanged: tm, targetRef: tf } = (0, K.O7)(),
        [tp, th] = l.useState(n ? d.Q6.PLAYING : d.Q6.PAUSED),
        [tv, tx] = l.useState(!1),
        [tg, tE] = l.useState(!1),
        [tb, ty] = l.useState(!1),
        [tS, tw] = l.useState(0),
        [tP, tN] = l.useState(null),
        tA = l.useCallback((e) => {
            (tN(null), tw(e));
        }, []),
        tC = l.useRef(null),
        tR = l.useRef(null),
        tT = l.useRef(null),
        [tL, tk] = l.useState(!1),
        tM = l.useRef(null),
        [tj, tI] = l.useState(d.h$.LOADING),
        tD = l.useRef(!1),
        tB = l.useRef(null),
        [tF, tU] = l.useState([]),
        [t_, t$] = l.useState(!1),
        tK = l.useRef(!1),
        tO = l.useRef(!1),
        tQ = l.useRef(!1),
        tG = l.useRef(!1),
        [tH, tV] = l.useState(!0),
        tY = l.useRef(!0),
        tX = l.useRef(null),
        tz = l.useRef(null),
        [tW, tZ] = l.useState(n || er),
        [tq, tJ] = l.useState(eg),
        [t0, t1] = l.useState(eE),
        [t2, t6] = l.useState(!1),
        [t3, t7] = l.useState(!1),
        [t4, t5] = l.useState(!1),
        t8 = eX && t3 && !t2,
        t9 = eX && t4 && !t2,
        ne = e6 || t8,
        nt = (function () {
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
        nn = e2 || ne,
        [nr, nl] = l.useState(!nn),
        [na, ni] = l.useState(!1),
        [nu, no] = l.useState(!1),
        ns = (0, c.bG)([S.Ay], () => S.Ay.useReducedMotion),
        nc = (0, c.bG)([S.Ay], () => S.Ay.keyboardModeEnabled),
        nd = (0, l.useRef)(null),
        nm = (0, l.useRef)(null),
        nf = (0, l.useRef)(null),
        np = (0, l.useRef)(null),
        nh = l.useRef(!0),
        [nv, nx] = l.useState(null),
        ng = l.useRef(null),
        nE = (0, D.z5)(tW, ng, e7, e4),
        nb = l.useCallback(() => nd.current?.currentTime ?? null, []),
        ny = l.useMemo(
            () => ({
                get current() {
                    return (0, $.c)(nd.current);
                },
            }),
            [],
        );
    (0, G.A)({ videoRef: ny, canvasRef: nf, enabled: tW && e9 && !ns, canvasWidth: 32, canvasHeight: 18 });
    let {
            showStats: nS,
            videoStats: nw,
            onCloseStats: nP,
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
        })({ videoRef: nd, src: tu, fileSizeBytes: eU }),
        nN = l.useCallback(
            (e, t) => {
                eo?.(e, t);
            },
            [eo],
        ),
        { isHlsActive: nA, hls: nC } = (function (e, t) {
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
        })(ny, { src: tu, initialTimeSec: ea, onError: nN, onHlsInstance: eI, crossOrigin: e8 }),
        { isReady: nR } = (0, C.A)({ videoRef: ny, hls: nC, contentMetadata: tr, isHls: nA }),
        nT = tl && !nR && !nA,
        [nL, nk] = l.useState(null),
        [nM, nj] = l.useState(0),
        [nI, nD] = l.useState(0),
        [nB, nF] = l.useState(!1),
        nU = es ?? nd.current?.duration ?? 0,
        n_ = l.useRef(null),
        [n$, nK] = l.useState(!1),
        nO = eX && t3 ? d.oA.SM : d.oA.MD,
        { size: nQ, config: nG } = l.useMemo(() => (0, L.ZH)(nO, ez, t2), [nO, ez, t2]),
        nH = (eG ?? "portrait" === a) || t9,
        nV = t9 ? void 0 : eK,
        nY = !1 !== eY ? eY : !!t9 && "inline",
        nX = (0, L.eD)({
            hideTranscriptBtn: null == ed,
            hideCaptionBtn: null == ec,
            hasDownloadBtn: null != eF,
            extraButtonCount: e$?.length ?? 0,
        }),
        nz = l.useMemo(
            () =>
                eV
                    ? (0, L.Dq)(
                          (0, L.ZH)(nO, ez).config,
                          {
                              showSkipButtons: !nH,
                              showInlineVolumeSlider: !ne && !nt,
                              trailingButtonCount: nX + +(null != nV),
                              showPlaybackSpeedBtn: !1 === nY,
                              showFullScreenBtn: !eQ,
                          },
                          nI,
                      )
                    : null,
            [eV, nO, ez, nH, ne, nt, nX, nV, nY, eQ, nI],
        ),
        nW = (0, y.A)(() => {
            let e = n_.current;
            nK(null != e && null != nz && e < nz);
        });
    l.useLayoutEffect(nW, [nz, nW]);
    let nZ = l.useRef(null),
        [nq, nJ] = l.useState(null),
        n0 = t2 && null == nq;
    l.useEffect(() => {
        if (!n0) return;
        let e = window.setTimeout(() => {
            let e = nm.current?.getBoundingClientRect().width ?? 0;
            nJ(e > 0 ? e : 1 / 0);
        }, q);
        return () => window.clearTimeout(e);
    }, [n0]);
    let n1 = l.useMemo(() => {
            if (!t2 || null == nq) return 0;
            let e = (0, L.ZH)(nO, ez, !0).config,
                t = {
                    showSkipButtons: !nH,
                    showInlineVolumeSlider: !nt,
                    trailingButtonCount: nX,
                    showPlaybackSpeedBtn: !0 !== nY,
                    showFullScreenBtn: !eQ,
                },
                n = [t, { ...t, showInlineVolumeSlider: !1 }, { ...t, showInlineVolumeSlider: !1, compactTime: !0 }],
                r = n.findIndex((t) => nq >= (0, L.Dq)(e, t, nI));
            return -1 === r ? n.length : r;
        }, [t2, nq, nO, ez, nH, nt, nX, nY, eQ, nI]),
        [n2, n6] = l.useState(t2);
    t2 !== n2 && (n6(t2), nJ(null));
    let n3 = t2 ? n1 >= 1 : ne,
        n7 = t2 ? n1 >= 2 : eH || n$,
        n4 = nH || (t2 && n1 >= 3),
        n5 = nn || n3,
        [n8, n9] = l.useState(n5);
    n5 !== n8 && (n9(n5), nl(!n5));
    let re = (0, y.A)((e) => {
            let t = e.contentRect.width;
            if (!(t <= 0)) {
                if (t2) {
                    let e = nZ.current;
                    null != e && (0, P._U)(e) && nJ(t);
                    return;
                }
                ((n_.current = t), t7(t < 400), eX && t5(t < 240), nW());
            }
        }),
        rt = eV || eX || t2;
    (0, b.g)(nm, re, [], { enabled: rt, fireOnMount: rt });
    let rn = nG.timelineVerticalPaddingPx;
    (0, E.u5)(() => {
        nh.current && (nh.current = !1);
    });
    let rr = (0, y.A)(() => {
            if (null == nd.current) return;
            let e = eb?.() ?? tq,
                t = ey?.() ?? t0;
            (e !== tq && tJ(e), t !== t0 && t1(t), (nd.current.muted = t), (nd.current.volume = t ? 0 : e));
        }),
        rl = (0, y.A)(() => {
            (tW || rr(), tZ(!0));
        }),
        ra = l.useCallback(
            function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                if (((tG.current = !0), th(e), ep?.(e, t), null != nd.current))
                    switch (e) {
                        case d.Q6.PLAYING:
                            (nx(null), rl(), nd.current.play());
                            break;
                        case d.Q6.PAUSED:
                            ((tK.current = !1), nd.current.pause(), (tY.current = !1));
                            break;
                        case d.Q6.ENDED:
                            ni(!1);
                    }
            },
            [ep, rl],
        );
    (l.useEffect(() => {
        if (!eq) return;
        let e = null != t && (t === m.ip.HIDDEN || t === m.ip.EXITING || t === m.ip.EXITED),
            n = null != t && tm && !td,
            r = tc && !ts;
        if ((e || n || r) && null != nd.current && tp === d.Q6.PLAYING) {
            let t = e || n ? d.KB.VISIBILITY : d.KB.FOCUS;
            (nx(t), ra(d.Q6.PAUSED, t));
        }
    }, [eq, t, ts, tc, td, tm, tp, ra]),
        (0, H.A)({
            videoRef: ny,
            enabled: eq,
            onPipPause: () => {
                (nx(d.KB.PICTURE_IN_PICTURE), ra(d.Q6.PAUSED, d.KB.PICTURE_IN_PICTURE));
            },
            onHiddenPause: () => {
                (nx(d.KB.FOCUS), ra(d.Q6.PAUSED, d.KB.FOCUS));
            },
        }),
        l.useEffect(() => {
            tc && eC?.(ts, tp);
        }, [ts, tc, tp, eC]),
        l.useEffect(() => {
            tm && eR?.(td, tp);
        }, [td, tm, tp, eR]));
    let [ri, ru] = l.useState(!1),
        ro = l.useRef(null),
        rs = l.useRef(0);
    l.useLayoutEffect(() => {
        rs.current = performance.now();
    }, []);
    let rc = l.useCallback(() => {
            switch ((null != ro.current && clearTimeout(ro.current), tp)) {
                case d.Q6.PLAYING:
                    ro.current = setTimeout(
                        () => {
                            ru(!0);
                        },
                        Math.max(0, 3e3 - (performance.now() - rs.current)),
                    );
                case d.Q6.PAUSED:
                case d.Q6.ENDED:
            }
        }, [tp]),
        rd = l.useCallback(() => {
            (ru(!1), (rs.current = performance.now()), rc());
        }, [rc]);
    function rm() {
        (tv || tx(!0), rd());
    }
    (l.useEffect(() => {
        if (tp !== d.Q6.PLAYING) {
            (ru(!1), null != ro.current && clearTimeout(ro.current));
            return;
        }
        return (
            rc(),
            () => {
                null != ro.current && clearTimeout(ro.current);
            }
        );
    }, [tp, rc]),
        l.useEffect(
            () => () => {
                null != tM.current && clearTimeout(tM.current);
            },
            [],
        ));
    let rf = tb && nc,
        rp = tp === d.Q6.ENDED,
        rh = rf || ((tb || tv || rp) && !ri);
    function rv() {
        ty(!0);
    }
    function rx(e) {
        ((0, o.vq)(e.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) || ty(!1);
    }
    let rg = l.useRef(!1);
    l.useEffect(() => {
        (rg.current && !rf && rd(), (rg.current = rf));
    }, [rf, rd]);
    let rE = l.useRef(eh);
    function rb() {
        return (0, P.qf)(nm.current, ny.current);
    }
    rE.current = eh;
    let ry = (0, y.A)(() => {
        let e = nZ.current;
        if (null == e) return;
        if ((0, P._U)(e)) {
            let e = nm.current?.getBoundingClientRect().width ?? 0;
            e > 0 && nJ(e);
            return;
        }
        (e.removeEventListener(P.Wb, ry), (nZ.current = null), t6(!1), rE.current?.(!1));
        let t = ny.current;
        if (e !== t) return;
        t.muted !== t0 && r$(t.muted);
        let n = t.ended ? d.Q6.ENDED : t.paused ? d.Q6.PAUSED : d.Q6.PLAYING;
        n !== tp && ra(n, d.KB.USER);
    });
    function rS() {
        null == nd.current ||
            (rP(Math.max((tB.current ?? nd.current.currentTime) - 10, 0)),
            tp === d.Q6.ENDED && ra(d.Q6.PAUSED, d.KB.SEEK));
    }
    function rw() {
        if (null == nd.current) return;
        let e = Math.min((tB.current ?? nd.current.currentTime) + 10, nU);
        (rP(e), tp !== d.Q6.ENDED && e >= nd.current.duration && ra(d.Q6.ENDED, d.KB.SEEK));
    }
    l.useEffect(
        () => () => {
            nZ.current?.removeEventListener(P.Wb, ry);
        },
        [ry],
    );
    let rP = l.useCallback(
        function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            if (null == nd.current) return;
            let n = nd.current.currentTime;
            ((tB.current = e),
                tN((e / (nd.current.duration ?? 1)) * 100),
                tk(!0),
                null != tM.current && clearTimeout(tM.current),
                (tM.current = setTimeout(() => {
                    (tk(!1), (tM.current = null));
                }, 100)),
                (tD.current = !0),
                (nd.current.currentTime = e),
                t && eT?.(n, e));
        },
        [eT],
    );
    function rN() {
        if (null != nd.current)
            switch (tp) {
                case d.Q6.ENDED:
                    (rP(0), ra(d.Q6.PLAYING, d.KB.USER));
                    break;
                case d.Q6.PLAYING:
                    (nx(d.KB.USER), ra(d.Q6.PAUSED, d.KB.USER));
                    break;
                default:
                    ra(d.Q6.PLAYING, d.KB.USER);
            }
    }
    function rA() {
        (tZ(!0), rN());
    }
    function rC(e, t) {
        return (
            e === ny.current ||
            (!tW && (e === t || e === nm.current || ((0, o.vq)(e, Node) && tT.current?.contains(e))))
        );
    }
    function rR(e) {
        null != eD ? eD(e) : rA();
    }
    let rT = (0, y.A)(() => {
        let e = nd.current?.duration;
        null != e && e > 0 && isFinite(e) && nD(e);
    });
    l.useEffect(() => {
        let e = nd.current;
        if (null != e && eV)
            return (e.addEventListener("durationchange", rT), () => e.removeEventListener("durationchange", rT));
    }, [eV, rT]);
    let rL = l.useCallback(() => {
        if (null == nd.current || 0 === nd.current.textTracks.length) return;
        let e = nd.current.textTracks[0];
        if (((e.mode = "hidden"), null != e.cues))
            for (let t = 0; t < e.cues.length; t++) {
                let n = e.cues[t];
                (0, _.C)(n) &&
                    ((n.id = `cue-${t}`),
                    (n.onenter = () => {
                        nk(n);
                    }),
                    (n.onexit = () =>
                        (function (e) {
                            nk((t) => (t?.id === e.id ? null : t));
                        })(n)));
            }
    }, []);
    function rk(e) {
        if (null != nd.current) {
            if (tj === d.h$.BUFFERING) {
                let e = null != tz.current ? performance.now() - tz.current : null;
                eA?.(e);
            } else if (tj === d.h$.LOADING) {
                let e = null != tX.current ? performance.now() - tX.current : null;
                ew?.(e);
            }
            (tI(d.h$.READY), tp === d.Q6.PLAYING && (tK.current || ra(d.Q6.PLAYING, d.KB.BUFFERING_RECOVERY)));
        }
    }
    function rM(e) {
        if ((rP(e), tp === d.Q6.ENDED && !tO.current)) {
            let t = nd.current?.duration;
            (null == t || Number.isNaN(t) || e < t) && ra(d.Q6.PLAYING, d.KB.USER);
        }
    }
    l.useEffect(() => {
        if (null == np.current) return;
        let e = np.current;
        return (
            e.addEventListener("load", rL),
            () => {
                null != e && e.removeEventListener("load", rL);
            }
        );
    }, [rL]);
    let [{ controlBarAnimSpring: rj }, rI] = (0, f.z)(() => ({
            from: { controlBarAnimSpring: 0 },
            config: J,
            onStart: () => {
                tV(!1);
            },
            onRest: () => {
                tV(!0);
            },
            onChange: {
                controlBarAnimSpring: (e) => {
                    1 === e && tV(!0);
                },
            },
        })),
        rD = (0, l.useRef)(null),
        [{ captionHeightSpring: rB }, rF] = (0, f.z)(() => ({ from: { captionHeightSpring: 0 }, config: J }));
    (l.useEffect(
        () => (
            rF({
                captionHeightSpring: nu && null != nL ? (rD.current?.clientHeight ?? 0) : 0,
                default: { immediate: ns },
            }),
            () => {
                rB.stop();
            }
        ),
        [nu, rF, ns, nL, rB],
    ),
        l.useEffect(
            () => (
                rI({ controlBarAnimSpring: rh || t_ ? 1 : 0, default: { immediate: ns } }),
                () => {
                    rj.stop();
                }
            ),
            [rh, rI, ns, t_, rj],
        ));
    let rU = tp === d.Q6.ENDED && null != em,
        r_ = l.useCallback(
            function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : d.KB.USER;
                null != nd.current && (rP(0), ra(d.Q6.PLAYING, e));
            },
            [rP, ra],
        );
    function r$(e) {
        (t1(e), ex?.(e));
    }
    let rK = l.useRef(null),
        rO = (0, y.A)(rN),
        rQ = l.useCallback(
            (e) => {
                (rd(), rK.current?.(e.nativeEvent));
            },
            [rd],
        ),
        rG = l.useContext(w.wH),
        rH = l.useRef(null);
    (0, w.vL)(rH);
    let rV = l.useContext(w.oH),
        rY = (0, w.b5)(() => ra(d.Q6.PAUSED, d.KB.USER), t_, !0, ry);
    (l.useEffect(() => {
        tp !== d.Q6.PLAYING && null != ny.current && rY?.playback(ny.current, !1);
    }, [rY, tp, ny]),
        l.useImperativeHandle(
            ta,
            () => ({
                play: () => {
                    ra(d.Q6.PLAYING, d.KB.USER);
                },
                pause: () => {
                    ra(d.Q6.PAUSED, d.KB.USER);
                },
                togglePlayback: () => {
                    rO();
                },
                seek: (e) => {
                    rP(e);
                },
            }),
            [ra, rP, rO],
        ));
    let rX = {
            ref: l.useCallback(
                (e) => {
                    nd.current = e;
                    let t = (0, $.c)(e);
                    ((tf.current = t), "function" == typeof ti ? ti(t) : null != ti && (ti.current = t));
                },
                [ti, tf],
            ),
            alt: ee,
            playsInline: !0,
            mediaLayoutType: t2 ? X.d.STATIC : X.d.RESPONSIVE,
            className: i()({ [W.R]: rU, [W.IR]: !0, [W.FP]: "cover" === te && !t2 && !rG }),
            controls: !1,
            poster: en,
            preload: tW ? eB : tg ? "metadata" : "none",
            disablePictureInPicture: !0,
            "data-testid": "discord-web-video-player-video",
            onTimeUpdate: function (e) {
                null != nd.current &&
                    (ei?.(nd.current.currentTime, nd.current.duration),
                    tD.current || tA((nd.current.currentTime / nd.current.duration) * 100));
            },
            onEnded: function (e) {
                (tI(d.h$.READY), eu?.(), tO.current || ra(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE));
            },
            onLoadedData: function (e) {
                if (tj === d.h$.LOADING) {
                    let e = null != tX.current ? performance.now() - tX.current : null;
                    (ew?.(e), tI(d.h$.READY));
                }
            },
            onLoadedMetadata: function (e) {
                if (null == nd.current) return;
                (ea > 0 && !nA && rP(ea, !1), rr());
                let t = nd.current.duration;
                (t > 0 && isFinite(t) && nj(t), rT(), nF(!0));
            },
            onLoadStart: function () {
                ((tX.current = performance.now()), eS?.());
            },
            onPlaying: function () {
                (null != ny.current && rY?.playback(ny.current, !0),
                    tY.current && (eP?.(performance.now()), (tY.current = !1)));
            },
            onWaiting: function (e) {
                ((tz.current = performance.now()), eN?.(), tI(d.h$.BUFFERING));
            },
            onProgress: function (e) {
                if (null == nd.current) return;
                let t = [];
                for (let e = 0; e < nd.current.buffered.length; e++) {
                    let n = nd.current.buffered.start(e),
                        r = nd.current.buffered.end(e);
                    r - n < 1 || t.push({ start: n / nd.current.duration, size: (r - n) / nd.current.duration });
                }
                tU(t);
            },
            onCanPlay: rk,
            onCanPlayThrough: rk,
            onSeeked: function () {
                ((tD.current = !1),
                    (tB.current = null),
                    null != nd.current && tA((nd.current.currentTime / nd.current.duration) * 100));
            },
            onAbort: function () {
                return nN(d.SB.ABORT);
            },
            onError: function () {
                return nN(d.SB.ERROR);
            },
            onEmptied: function () {
                return nN(d.SB.EMPTIED);
            },
            onStalled: function () {
                return nN(d.SB.STALLED);
            },
            onClick: rR,
            crossOrigin: e8 ?? void 0,
            src: nA || nT ? null : (tu ?? null),
            onSourceError: function () {
                return nN(d.SB.SOURCE_ERROR);
            },
            isScrubbing: t_,
            children: (0, r.jsxs)(r.Fragment, {
                children: [
                    null != ec &&
                        (0, r.jsx)("track", {
                            ref: np,
                            src: ec,
                            label: "English",
                            kind: "captions",
                            srcLang: "en",
                            default: !0,
                        }),
                    null != e7 && (0, r.jsx)("track", { ref: ng, src: e7, kind: "metadata" }),
                ],
            }),
        },
        rz = (0, r.jsx)(j, {
            children: (0, r.jsx)(R.pT, {
                activeLayer: t2 ? I : void 0,
                isFullscreen: t2,
                videoRef: nd,
                isActive: tW,
                controlBarConfig: nG,
                isControlBarExpanded: rh,
                children: (0, r.jsx)(p.D, {
                    innerRef: rH,
                    className: i()(W.W6, B.i.blurple, { [W.YN]: rV, [W.D$]: null != rY, [W.nZ]: !tW }),
                    style: rV ? void 0 : { minWidth: tt, minHeight: tn },
                    "data-fullscreen": t2,
                    "data-dvp-controls-visible": rh || t_,
                    "data-testid": "discord-web-video-player-container",
                    tabIndex: tW ? -1 : 0,
                    focusProps: tW ? void 0 : { ringTarget: tT },
                    onMouseEnter: function () {
                        (tx(!0),
                            ru(!1),
                            el && tE(!0),
                            (rs.current = performance.now()),
                            null != ro.current && clearTimeout(ro.current));
                    },
                    onMouseLeave: function () {
                        (tx(!1), ru(!1));
                    },
                    "aria-label": tW ? void 0 : z.intl.string(z.t.RscU7I),
                    onClick: tW ? void 0 : rR,
                    onKeyDown: function (e) {
                        e.key !== d.TJ.SPACE ||
                            (e.target !== e.currentTarget && e.target !== nm.current) ||
                            (e.preventDefault(), tW || e.repeat || (rd(), rA()));
                    },
                    onPointerDown: function (e) {
                        (rm(),
                            (tC.current = null),
                            (tR.current = null),
                            "touch" !== e.pointerType ||
                                (e.isPrimary &&
                                    null == eD &&
                                    rC(e.target, e.currentTarget) &&
                                    (tC.current = {
                                        pointerId: e.pointerId,
                                        x: e.clientX,
                                        y: e.clientY,
                                        startedAt: performance.now(),
                                        moved: !1,
                                    })));
                    },
                    onPointerMove: function (e) {
                        let t = tC.current;
                        null != t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 && (t.moved = !0);
                    },
                    onPointerUp: function (e) {
                        let t = tC.current;
                        ((tC.current = null),
                            null == t ||
                                "touch" !== e.pointerType ||
                                e.pointerId !== t.pointerId ||
                                !rC(e.target, e.currentTarget) ||
                                ((tR.current = { target: e.target, expiresAt: performance.now() + 1e4 }),
                                t.moved ||
                                    performance.now() - t.startedAt > 500 ||
                                    Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 ||
                                    rA()));
                    },
                    onPointerCancel: () => {
                        tC.current = null;
                    },
                    onPointerLeave: () => {
                        tC.current = null;
                    },
                    onClickCapture: function (e) {
                        let t = tR.current;
                        if (null == t || 0 === e.detail) return;
                        if (performance.now() > t.expiresAt) {
                            tR.current = null;
                            return;
                        }
                        let n = (0, o.vq)(t.target, Node) && !t.target.isConnected;
                        (e.target === t.target || n) && ((tR.current = null), e.preventDefault(), e.stopPropagation());
                    },
                    onMouseMove: rm,
                    children: (0, r.jsxs)("div", {
                        ref: nm,
                        className: i()(W.NS, { [W.DO]: "portrait" === a, [W.r7]: "landscape" === a }),
                        tabIndex: -1,
                        onKeyDown: rQ,
                        "data-testid": "discord-web-video-player-frame",
                        style: {
                            "--custom-footer-horizontal-padding": `${nG.footerHorizontalPaddingPx}px`,
                            "--custom-footer-bottom": `${nG.footerBottomPx}px`,
                            "--custom-footer-scrim-height": `${nG.scrimHeightPx}px`,
                            "--custom-controls-gap": `${nG.controlsGapPx}px`,
                            "--custom-controls-mid-gap": `${nG.midGroupGapPx}px`,
                            "--custom-duration-margin": `${nG.durationMarginPx}px`,
                            "--custom-playhead-size": `${nG.playheadSizePx}px`,
                            "--custom-timeline-hitbox-offset": `${nG.timelineHitboxOffsetPx}px`,
                            "--custom-dvp-timeline-row-gap": nQ === d.oA.LG ? "var(--space-6)" : "var(--space-4)",
                            "--custom-volume-slider-margin-start": `${nG.volumeSliderMarginStartPx}px`,
                            "--custom-volume-slider-padding-inline": `${nG.volumeSliderPaddingInlinePx}px`,
                            "--custom-volume-group-margin-end": `${nG.volumeGroupMarginEndPx}px`,
                            "--custom-volume-flex-shrink": nG.volumeFlexShrink,
                            "--custom-controls-end-width":
                                null != nG.trailingGroupWidthPx ? `${nG.trailingGroupWidthPx}px` : "auto",
                        },
                        children: [
                            tW && e9 && !ns && (0, r.jsx)("canvas", { ref: nf, className: W.Xm }),
                            rU && em?.({ replay: r_ }),
                            ef(rX),
                            tj !== d.h$.READY &&
                                tp === d.Q6.PLAYING &&
                                null != tu &&
                                (0, r.jsx)("span", {
                                    className: i()(W.S, { [W.F]: "center" === e5 }),
                                    "data-testid": "discord-web-video-player-loading-spinner",
                                    children: (0, r.jsx)(h.y, { type: h.y.Type.WANDERING_CUBES }),
                                }),
                            (0, r.jsx)(O.A, {
                                message: to({ hasVideoAsset: null != tu, playerState: tp, pauseReason: nv }),
                                showOverlay: null == tu,
                            }),
                            !rG &&
                                nS &&
                                null != nw &&
                                (0, r.jsx)(l.Suspense, {
                                    fallback: null,
                                    children: (0, r.jsx)(Z, { stats: nw, onClose: nP }),
                                }),
                            !rG &&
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
                            !rG &&
                                tW &&
                                null != eO &&
                                (0, r.jsx)("div", {
                                    className: W.Wq,
                                    "data-testid": "discord-web-video-player-top-start-overlay",
                                    onFocus: rv,
                                    onBlur: rx,
                                    children: eO({ visible: rh, animSpring: rj, size: nQ }),
                                }),
                            na &&
                                tp !== d.Q6.ENDED &&
                                null != ed &&
                                (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)(p.D, {
                                            onClick: () => {
                                                (tp === d.Q6.PAUSED && ra(d.Q6.PLAYING, d.KB.USER), ni(!1));
                                            },
                                            tabIndex: -1,
                                            children: (0, r.jsx)("div", { className: W.BG }),
                                        }),
                                        (0, r.jsx)(u.animated.div, {
                                            className: i()(W.xr, ej, { [W.MZ]: "portrait" === a }),
                                            "data-testid": "discord-web-video-player-transcript",
                                            style: {
                                                marginBottom: (0, u.to)(
                                                    [rj, rB],
                                                    (e, t) => `${e * nG.barHeightPx + t}px`,
                                                ),
                                            },
                                            children: (0, r.jsx)(U.X, {
                                                text: ed,
                                                onClose: function () {
                                                    ni(!1);
                                                },
                                            }),
                                        }),
                                    ],
                                }),
                            tW &&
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
                                        [W.ZH]: tG.current && tp === d.Q6.PLAYING,
                                        [W.v7]: tG.current && tp === d.Q6.PAUSED,
                                    }),
                                    style: { "--custom-play-pause-pop-ms": "1000ms" },
                                    children:
                                        tp === d.Q6.PLAYING
                                            ? (0, r.jsx)(v.PlayIcon, { className: W.PK })
                                            : (0, r.jsx)(x.PauseIcon, { className: W.PK }),
                                },
                                tp,
                            ),
                            nu &&
                                null != nL &&
                                !rU &&
                                (0, r.jsx)(u.animated.div, {
                                    className: W.o$,
                                    ref: rD,
                                    "data-testid": "discord-web-video-player-captions",
                                    style: {
                                        translateY: (0, u.to)(
                                            [rj.to({ range: [0, 1], output: [-rn, -nG.barHeightPx] })],
                                            (e) => `${e}px`,
                                        ),
                                    },
                                    children: (0, r.jsx)(g.E, {
                                        variant: "body-lg/semibold",
                                        color: "text-overlay-light",
                                        className: W.qh,
                                        children: nL.text,
                                    }),
                                }),
                            tW &&
                                (0, r.jsxs)(u.animated.div, {
                                    className: W.r8,
                                    style: {
                                        height: (0, u.to)(
                                            [rj.to({ range: [0, 1], output: [0, nG.barHeightPx] })],
                                            (e) => `${e}px`,
                                        ),
                                    },
                                    onFocus: rv,
                                    onBlur: rx,
                                    children: [
                                        (0, r.jsx)(u.animated.div, {
                                            className: W.oB,
                                            style: {
                                                opacity: (0, u.to)([rj], (e) => `${eJ ? 1 : e}`),
                                                visibility:
                                                    eJ || rh || t_
                                                        ? void 0
                                                        : rj.to((e) => (0 === e ? "hidden" : "visible")),
                                                transform: (0, u.to)(
                                                    [rj.to({ range: [1, 0], output: [0, 1] })],
                                                    (e) => `translateY(-${e * rn}px)`,
                                                ),
                                            },
                                            children: (0, r.jsx)(F.Ay, {
                                                percent: null != tP ? tP : tS,
                                                animate:
                                                    !0 !== nh.current &&
                                                    !tL &&
                                                    tp === d.Q6.PLAYING &&
                                                    nB &&
                                                    tj === d.h$.READY,
                                                interactionEnabled: tH && nU > 0,
                                                backgroundColor: rh || eJ ? void 0 : "rgba(0, 0, 0, 0.0)",
                                                playerState: tp,
                                                preloadedBuffers: rh ? tF : void 0,
                                                durationSec: nM > 0 ? nM : +!nB,
                                                isFullyVisible: rh && tH,
                                                maxSeekableTime: null != es && nU > 0 ? nU : void 0,
                                                progressClassName: eZ,
                                                persistPlayhead: e0,
                                                onClick: rM,
                                                onScrubBack: rS,
                                                onScrubForward: rw,
                                                onDragStateChange: function (e) {
                                                    if (((tO.current = e), eL?.(e), t$(e), e))
                                                        ((tK.current = tp === d.Q6.PLAYING),
                                                            (tQ.current = tp === d.Q6.ENDED),
                                                            tK.current
                                                                ? nd.current?.pause()
                                                                : tQ.current && ra(d.Q6.PAUSED, d.KB.SEEK));
                                                    else {
                                                        let e = nd.current,
                                                            t =
                                                                null != e &&
                                                                !Number.isNaN(e.duration) &&
                                                                e.currentTime >= e.duration;
                                                        tK.current
                                                            ? ((tK.current = !1),
                                                              t ? ra(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE) : e?.play())
                                                            : tQ.current
                                                              ? ((tQ.current = !1),
                                                                t
                                                                    ? ra(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE)
                                                                    : ra(d.Q6.PLAYING, d.KB.USER))
                                                              : t && ra(d.Q6.ENDED, d.KB.PLAYBACK_COMPLETE);
                                                    }
                                                },
                                                indicatorConfig: e3,
                                                scrubPreviewCues: nE,
                                                onIndicatorSeek: rM,
                                                getCurrentTimeSec: nb,
                                                "data-testid": "discord-web-video-player-timeline",
                                            }),
                                        }),
                                        (0, r.jsx)(u.animated.div, {
                                            className: W.EG,
                                            "data-testid": "discord-web-video-player-controls",
                                            style: {
                                                visibility: n0 ? "hidden" : void 0,
                                                paddingTop: (0, u.to)(
                                                    [rj.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => `${e * e * rn}px`,
                                                ),
                                                paddingBottom: (0, u.to)(
                                                    [rj.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => `${e * e * rn}px`,
                                                ),
                                                pointerEvents: (0, u.to)(
                                                    [rj.to({ range: [0, 1], output: [0, 1] })],
                                                    (e) => (e < 0.3 ? "none" : "auto"),
                                                ),
                                            },
                                            children: (0, r.jsx)(T.A, {
                                                playerState: tp,
                                                animSpring: rj,
                                                visible: rh,
                                                seekForwardEnabled:
                                                    null == es || (nd.current?.currentTime ?? 0) + 1 < nU,
                                                hideCaptionBtn: null == ec,
                                                hideTranscriptBtn: null == ed,
                                                hideFullScreenBtn: eQ,
                                                hidePlaybackSpeedBtn: nY,
                                                hideSkipButtons: n4,
                                                compactTimeDisplay: n7,
                                                size: nQ,
                                                downloadUrl: eF,
                                                downloadContentType: e_,
                                                extraButtons: e$,
                                                expandButton: nV,
                                                autoFocus: e1,
                                                keyDownHandlerRef: rK,
                                                volume: tq,
                                                muted: t0,
                                                transcriptEnabled: na,
                                                captionEnabled: nu,
                                                handlePlaybackBtnClick: rN,
                                                handleTranscriptBtnClick: function () {
                                                    ni(!na);
                                                },
                                                handleCaptionBtnClick: function () {
                                                    no(!nu);
                                                },
                                                handleFullScreenBtnClick: function () {
                                                    let e = !t2;
                                                    if (e) {
                                                        let e = rb();
                                                        if (null == e) return;
                                                        try {
                                                            (0, P.tl)(e);
                                                        } catch {
                                                            return;
                                                        }
                                                        ((nZ.current = e), e.addEventListener(P.Wb, ry), eh?.(!0));
                                                    } else {
                                                        let e = nZ.current ?? rb();
                                                        ((nZ.current = null),
                                                            null != e &&
                                                                (e.removeEventListener(P.Wb, ry),
                                                                eh?.(!1),
                                                                (0, P.sP)(e)));
                                                    }
                                                    t6(e);
                                                },
                                                handleSeekBackBtnClick: rS,
                                                handleSeekForwardBtnClick: rw,
                                                autoHideVolumeSlider: nn,
                                                floatingVolumeSlider: n3,
                                                hideVolumeSlider: nt,
                                                handleControlBarPendingInteraction: t$,
                                                onVolumeChange: function (e) {
                                                    (tJ(e), ev?.(e));
                                                },
                                                onMutedChange: r$,
                                                onVolumeExpandedChange: function (e) {
                                                    nl(e || !n5);
                                                },
                                            }),
                                        }),
                                    ],
                                }),
                            null != eM &&
                                (0, r.jsx)("div", {
                                    className: W.MU,
                                    children: eM({
                                        playerState: tp,
                                        isControlBarExpanded: rh,
                                        controlBarAnimationSpring: rj,
                                        videoRef: nd,
                                        isActive: tW,
                                        isVolumeExpanded: nr,
                                    }),
                                }),
                            !tW &&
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
    return (0, r.jsx)(s.Jh, { enabled: t2, children: rz });
}
