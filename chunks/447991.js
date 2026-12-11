var r = n(477900),
    l = n(582128),
    i = n(876230),
    a = n(625657),
    u = n(268218),
    o = n(584307),
    s = n(287221),
    d = n(530567),
    c = n(146587),
    f = n(230972);
let m = l.lazy(() =>
        (0, u.sq)({
            createPromise: () =>
                Promise.all([n.e(985768), n.e(936090), n.e(791154), n.e(384498)]).then(n.bind(n, 973513)),
            webpackId: 973513,
            name: "DiscordVideoPlayer",
        }),
    ),
    p = { width: "100%", height: "100%", objectFit: "contain" };
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    onPlay: t,
                    autoplay: n,
                    playable: u = !0,
                    mimeType: g,
                    attachmentLayout: h,
                    onOpenInMediaViewer: b,
                    playerRef: y,
                    ...C
                } = e,
                v = "single" === h,
                S = "portrait" === C.orientation,
                x =
                    null == h
                        ? {}
                        : {
                              minWidth: 0,
                              minHeight: 0,
                              autoFitControls: !0,
                              hideSkipButtons: !v,
                              autoCompactTimeDisplay: !0,
                              autoHideVolumeSlider: !v || S,
                              floatingVolumeSlider: v && S,
                              hidePlaybackSpeedBtn: !!v && !!S && "inline",
                              controlBarConfig: d.Xq,
                              objectFit: "contain",
                          },
                [E] = l.useState(() => new s.A()),
                k = l.useRef(null),
                M = l.useCallback(
                    (e, t) => {
                        e === i.Q6.PLAYING
                            ? t !== i.KB.BUFFERING_RECOVERY && E.arm(t !== i.KB.USER, k.current?.currentTime ?? 0)
                            : E.disarm();
                    },
                    [E],
                ),
                _ = l.useCallback(
                    (e, n) => {
                        let r = E.observe(e, n);
                        null != r && t?.(r.isAutoPlay, r.positionMs, r.durationMs);
                    },
                    [E, t],
                ),
                { src: w } = C,
                P = l.useRef(w);
            l.useLayoutEffect(() => {
                P.current !== w && ((P.current = w), E.disarm());
            }, [w, E]);
            let [j] = l.useState(() => new o.A({ src: C.src ?? "", mimeType: g, fileSize: C.fileSizeBytes })),
                I = l.useRef(!1),
                T = l.useCallback(
                    (e) => {
                        ((I.current = e), e ? j.onDragStart(k.current?.currentTime ?? null) : j.onDragEnd());
                    },
                    [j],
                ),
                A = l.useRef(null),
                B = l.useCallback(
                    (e) => {
                        if ((A.current?.(), (A.current = null), (k.current = e), null == e)) return;
                        let t = { currentTarget: e },
                            n = {
                                waiting: () => j.onWaiting(t),
                                seeking: () => {
                                    (j.onSeeking(t), E.seek(e.currentTime));
                                },
                                seeked: () => j.onSeeked(t),
                                timeupdate: () => j.onTimeUpdate(t),
                                loadedmetadata: () => j.onLoadedMetadata(t),
                                playing: () => {
                                    (j.onPlaying(t), j.checkVideoDecodability(e, !0));
                                },
                                pause: () => {
                                    I.current || j.onPause(t);
                                },
                                error: () => {
                                    ((j.errorCode = e.error?.code ?? null),
                                        (j.errorMessage = e.error?.message ?? null),
                                        j.onError(t));
                                },
                            };
                        for (let [t, r] of Object.entries(n)) e.addEventListener(t, r);
                        A.current = () => {
                            for (let [t, r] of Object.entries(n)) e.removeEventListener(t, r);
                        };
                    },
                    [j, E],
                ),
                R = l.useRef(null),
                D = y ?? R,
                F = l.useRef(b);
            l.useLayoutEffect(() => {
                F.current = b;
            }, [b]);
            let L = null != b,
                V = l.useMemo(() => {
                    if (L)
                        return {
                            id: "open-in-media-viewer",
                            iconComponent: a.WindowTopOutlineIcon,
                            label: c.intl.string(f.default.EyuFlE),
                            onClick: () => {
                                D.current?.pause();
                                let e = k.current,
                                    t = null == e || e.ended ? 0 : e.currentTime;
                                F.current?.(Math.round(1e3 * t));
                            },
                            "data-testid": "discord-web-video-player-open-in-media-viewer-btn",
                        };
                }, [L, D]),
                G = null != C.poster ? (0, r.jsx)("img", { src: C.poster, alt: "", style: p }) : null;
            return u
                ? (0, r.jsx)(l.Suspense, {
                      fallback: G,
                      children: (0, r.jsx)(m, {
                          ...C,
                          ...x,
                          autoplay: n,
                          onPlayerStateChange: M,
                          onProgressUpdate: _,
                          onTimelineDragStateChange: T,
                          expandButton: V,
                          playerRef: D,
                          ref: B,
                      }),
                  })
                : G;
        },
    },
);
