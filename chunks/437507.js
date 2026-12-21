(s.d(t, { rB: () => Y, Ay: () => J }), s(321073));
var a = s(477900),
    i = s(582128),
    n = s(503698),
    l = s.n(n),
    r = s(435558),
    o = s.n(r),
    u = s(615300),
    h = s(621466),
    d = s(939249),
    c = s(113494),
    m = s(782134),
    p = s(559106),
    f = s(821609),
    g = s(607470),
    y = s(384015),
    v = s(953051),
    S = s(423562),
    T = s(953727);
function C(e) {
    let { width: t = 16, height: s = 16, color: i = "currentColor", foreground: n, ...l } = e;
    return (0, a.jsx)("svg", {
        ...(0, T.A)(l),
        width: t,
        height: s,
        viewBox: "0 0 24 24",
        children: (0, a.jsx)("path", {
            className: n,
            fill: i,
            d: "M12,5 L12,1 L7,6 L12,11 L12,7 C15.31,7 18,9.69 18,13 C18,16.31 15.31,19 12,19 C8.69,19 6,16.31 6,13 L4,13 C4,17.42 7.58,21 12,21 C16.42,21 20,17.42 20,13 C20,8.58 16.42,5 12,5 L12,5 Z",
        }),
    });
}
var A = s(927813),
    _ = s(824744),
    x = s(475815),
    M = s(953584),
    w = s(892414),
    k = s(122641),
    D = s(584307),
    P = s(287221),
    b = s(242254),
    E = s(875149),
    R = s(338659),
    I = s(410694),
    V = s(20504),
    N = s(652215),
    j = s(838541),
    U = s(650583),
    O = s(146587),
    L = s(311225),
    F = s(938442);
let W = "-:--",
    H = { friction: 14, tension: 200 },
    B = { VIDEO: "VIDEO", AUDIO: "AUDIO" },
    z = { width: "100%", height: "100%", backgroundColor: "black" };
function Y(e) {
    let t = 0 | e,
        s = t % 60;
    return `${(t - s) / 60}:${String(s).padStart(2, "0")}`;
}
function q(e) {
    let { current: t, duration: s } = e,
        i = null != t ? Y(t) : W,
        n = null != s ? Y(s) : W;
    return (
        (i = i.padStart(n.length, "0")),
        (0, a.jsxs)("div", {
            className: L.d$,
            children: [
                (0, a.jsx)("span", { className: L.Ue, children: i }),
                (0, a.jsx)("span", { className: L.zO, children: "/" }),
                (0, a.jsx)("span", { className: L.Ue, children: n }),
            ],
        })
    );
}
class K extends i.Component {
    static defaultProps = { disabled: !1 };
    state = { translateY: new u.A.Value(0) };
    volumeButton;
    durationBar;
    componentDidMount() {
        this.state.translateY.setValue(+!!this.props.autoPlay);
    }
    componentDidUpdate(e) {
        let { hide: t, playing: s } = this.props;
        t && !e.hide
            ? (this.animateControls(1, s), this.volumeButton?.blur(), this.props.onControlsHide?.())
            : !t && e.hide && (this.animateControls(0, s), this.props.onControlsShow?.());
    }
    updateProgress(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            { durationBar: s } = this;
        null != s && s.setGrabber(e, t);
    }
    animateControls(e, t) {
        let { translateY: s } = this.state;
        t ? u.A.spring(s, { toValue: e, ...H }).start() : s.setValue(e);
    }
    setDurationRef = (e) => {
        this.durationBar = e;
    };
    setVolumeButtonRef = (e) => {
        this.volumeButton = e;
    };
    getAnimatedStyle() {
        let { translateY: e } = this.state;
        return { transform: [{ translateY: e.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) }] };
    }
    renderPlayIcon() {
        let { playing: e, currentTime: t, duration: s, onPause: i, onPlay: n, disabled: l } = this.props;
        return e
            ? (0, a.jsx)(d.D, {
                  className: L.CY,
                  focusProps: { offset: 4 * (this.props.type === B.VIDEO) },
                  onClick: i,
                  tabIndex: l ? -1 : 0,
                  "aria-label": O.intl.string(O.t.ZcgDJX),
                  children: (0, a.jsx)(c.PauseIcon, { size: "xs", color: "currentColor", className: L.pd }, "pause"),
              })
            : null != t && t === s
              ? (0, a.jsx)(d.D, {
                    className: L.CY,
                    focusProps: { offset: 4 * (this.props.type === B.VIDEO) },
                    onClick: n,
                    tabIndex: l ? -1 : 0,
                    "aria-label": O.intl.string(O.t.hsvh0i),
                    children: (0, a.jsx)(C, { className: L.pd }, "replay"),
                })
              : (0, a.jsx)(d.D, {
                    className: L.CY,
                    focusProps: { offset: 4 * (this.props.type === B.VIDEO) },
                    onClick: n,
                    tabIndex: l ? -1 : 0,
                    "aria-label": O.intl.string(O.t.RscU7I),
                    children: (0, a.jsx)(m.PlayIcon, { size: "xs", color: "currentColor", className: L.pd }, "play"),
                });
    }
    render() {
        let {
            buffers: e,
            children: t,
            currentTime: s,
            duration: i,
            muted: n,
            onDrag: l,
            onDragEnd: r,
            onDragStart: o,
            onToggleMuted: h,
            onVolumeShow: d,
            onVolumeHide: c,
            width: m,
            volume: p,
            type: f,
        } = this.props;
        return (0, a.jsxs)(u.A.div, {
            className: f === B.VIDEO ? L._v : L.dH,
            onClick: (e) => e.stopPropagation(),
            onDoubleClick: (e) => e.stopPropagation(),
            style: this.getAnimatedStyle(),
            children: [
                this.renderPlayIcon(),
                "string" == typeof m || m > 250 ? (0, a.jsx)(q, { current: s, duration: i }) : null,
                (0, a.jsx)(k.A, {
                    buffers: e,
                    value: i ?? 0,
                    onDrag: l,
                    onDragEnd: r,
                    onDragStart: o,
                    type: k.A.Types.DURATION,
                    ref: this.setDurationRef,
                }),
                (0, a.jsx)("div", {
                    className: F.Uu,
                    children: (0, a.jsx)(V.A, {
                        focusProps: { offset: 4 * (f === B.VIDEO) },
                        ref: this.setVolumeButtonRef,
                        muted: n,
                        value: p,
                        minValue: 0,
                        maxValue: 1,
                        currentWindow: window,
                        onValueChange: (e) => l(e, k.A.Types.VOLUME),
                        onToggleMute: h,
                        onVolumeShow: d,
                        onVolumeHide: c,
                        iconClassName: L.pd,
                        iconColor: "currentColor",
                        sliderWrapperClassName: L.L9,
                    }),
                }),
                t,
            ],
        });
    }
}
function X(e) {
    let { fileName: t, fileSize: s, src: i, disabled: n, mimeType: l, hideDownloadButton: r } = e;
    return (0, a.jsxs)("div", {
        className: L.WU,
        children: [
            (0, a.jsxs)("div", {
                className: L.xe,
                children: [
                    n
                        ? t
                        : (0, a.jsx)(y.A, { href: i, className: L.kH, iconClassName: L.XR, mimeType: l, fileName: t }),
                    (0, a.jsx)("div", { className: L.fL, children: s }),
                ],
            }),
            !r && (0, a.jsx)(y.A, { href: i, className: L.kH, iconClassName: L.XR, mimeType: l }),
        ],
    });
}
class G extends i.Component {
    state = { play: !1, scale: new u.A.Value(0), opacity: new u.A.Value(0) };
    pop() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.setState({ play: e }, this.popAnimation);
    }
    popAnimation = () => {
        let { opacity: e, scale: t } = this.state;
        (t.setValue(0),
            e.setValue(0),
            u.A.parallel([
                u.A.sequence([
                    u.A.timing(e, { toValue: 1, duration: 200 }),
                    u.A.timing(e, { toValue: 0, duration: 200 }),
                ]),
                u.A.spring(t, { toValue: 1.5, ...H, friction: 80 }),
            ]).start());
    };
    getAnimatedStyle() {
        let { opacity: e, scale: t } = this.state;
        return u.A.accelerate({
            opacity: e.interpolate({ inputRange: [0, 1], outputRange: [0, 0.8] }),
            transform: [{ scale: t.interpolate({ inputRange: [0, 1], outputRange: [1, 2] }) }],
        });
    }
    render() {
        let { play: e } = this.state,
            t = e ? m.PlayIcon : c.PauseIcon;
        return (0, a.jsx)(u.A.div, {
            className: L.kO,
            style: this.getAnimatedStyle(),
            children: (0, a.jsx)(t, { className: L.PK }),
        });
    }
}
class Z extends i.PureComponent {
    static contextType = w.zR;
    static Types = B;
    static defaultProps = {
        width: 400,
        height: 300,
        forceExternal: !1,
        playable: !0,
        downloadable: !0,
        autoPlay: !1,
        autoMute: !1,
        volume: 1,
    };
    static minWidth = 150;
    static minHeight = 110;
    _unmounted = !1;
    _lastMove = 0;
    _analytics;
    _playbackStart = new P.A();
    _disarmLatestPlay = () => {};
    _statsCollector = null;
    _hasStatsListener = !1;
    mediaRef = i.createRef();
    controlsRef = i.createRef();
    handleVideoRef = (e) => {
        ((this.mediaRef.current = e), null != this.props.videoRef && (this.props.videoRef.current = e));
    };
    playPausePopRef = i.createRef();
    containerRef = i.createRef();
    releaseHostedRoot;
    releaseHostedController;
    static getDerivedStateFromProps(e, t) {
        return !e.playable && t.playing ? { playing: !1, hideControls: !1 } : null;
    }
    constructor(e) {
        (super(e),
            (this._analytics = new D.A({ src: e.src, mimeType: e.mimeType?.join("/"), fileSize: e.fileSizeBytes })));
        let { autoPlay: t, autoMute: s, volume: a, playable: i } = this.props,
            n = "function" == typeof a ? a() : a,
            l = "function" == typeof s ? s() : s;
        this.state = {
            buffers: [],
            currentTime: null,
            dragging: null,
            duration: null,
            fullscreen: !1,
            hasClickedPlay: !1,
            hasLoadedMetadata: !1,
            hideControls: !i,
            muted: l,
            volume: n,
            playing: t,
            preload: "none",
            width: Z.minWidth,
            height: Z.minHeight,
            hovering: !1,
            showStats: !1,
            videoStats: null,
        };
    }
    componentDidMount() {
        (null != this.containerRef.current &&
            (this.releaseHostedRoot = this.context?.registerRoot(this.containerRef.current)),
            (this.releaseHostedController = this.context?.register({
                pause: () => {
                    (this.mediaRef.current?.pause(), this.setPlay(!1));
                },
                isSeeking: () => this.state.dragging === k.A.Types.DURATION,
                reportsPlayback: !1,
                onFullscreenExit: this.handleFullScreenExit,
            })));
        let { playing: e, muted: t, volume: s } = this.state,
            { type: a, src: i } = this.props;
        if (
            a === B.VIDEO &&
            (M.Ay.addChangeListener(this.handleStatsStoreChange),
            (this._hasStatsListener = !0),
            M.Ay.isVideoStatsEnabled(i) && !this.state.showStats)
        )
            try {
                this.toggleStats();
            } catch (e) {
                M.Ay.setVideoStats(i, !1);
            }
        let { current: n } = this.mediaRef;
        null != n && (t && (n.muted = t), e && (this.play(!0), this.handleUIUpdate()), (n.volume = s));
    }
    componentDidUpdate(e, t) {
        let {
            props: { onPause: s, onVolumeChange: a, onMute: i, src: n, type: l },
            state: { playing: r, fullscreen: o, muted: u, dragging: h, volume: d, showStats: c },
        } = this;
        if (n !== e.src && l === B.VIDEO) {
            (null != this._statsCollector && this._statsCollector.resetCodecInfo(this.props.fileSizeBytes),
                M.Ay.clearVideoStats(e.src));
            let t = M.Ay.isVideoStatsEnabled(n);
            c !== t && (t ? this.toggleStats() : c && this.toggleStats());
        }
        n !== e.src && this._playbackStart.disarm();
        let { current: m } = this.mediaRef,
            { current: p } = this.playPausePopRef;
        if (null == m) return;
        (r && !t.playing
            ? (this.play(), this.handleMouseMove(), this.handleUIUpdate(), t.hasClickedPlay && p?.pop(r))
            : !r && t.playing && (this._playbackStart.disarm(), m.pause(), p?.pop(r), s?.()),
            r &&
                null == this._analytics.metadata.hasValidFrame &&
                this._analytics.checkVideoDecodability(this.mediaRef.current, this.props.type === B.VIDEO));
        let f = (0, x.qf)(m.parentNode, m);
        (o && !t.fullscreen && null != f
            ? ((0, x.tl)(f), f.addEventListener(x.Wb, this.handleFullScreenExit))
            : !o &&
              t.fullscreen &&
              null != f &&
              (f.removeEventListener(x.Wb, this.handleFullScreenExit),
              f.contains((0, x.UE)(m.ownerDocument)) && (0, x.sP)(f, m.ownerDocument)),
            h === k.A.Types.DURATION && t.dragging !== k.A.Types.DURATION && r
                ? m.pause()
                : h !== k.A.Types.DURATION &&
                  t.dragging === k.A.Types.DURATION &&
                  r &&
                  this.playMedia(m, this._disarmLatestPlay),
            u !== t.muted && ((m.muted = u), i?.(u)),
            d !== t.volume && ((m.volume = d), a?.(d)));
    }
    componentWillUnmount() {
        (this.releaseHostedRoot?.(),
            this.releaseHostedController?.(),
            (this._unmounted = !0),
            null != this._statsCollector && (this._statsCollector.destroy(), (this._statsCollector = null)),
            this._hasStatsListener &&
                (M.Ay.removeChangeListener(this.handleStatsStoreChange),
                (this._hasStatsListener = !1),
                this.props.type === B.VIDEO && M.Ay.clearVideoStats(this.props.src)));
        let { current: e } = this.mediaRef;
        if (null == e) return;
        let t = (0, x.qf)(e.parentNode, e);
        null != t &&
            (t.removeEventListener(x.Wb, this.handleFullScreenExit),
            t.contains((0, x.UE)(e.ownerDocument)) && (0, x.sP)(t, e.ownerDocument));
    }
    play() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { onPlay: t, volume: s, autoMute: a } = this.props,
            { current: i } = this.mediaRef;
        if (null != i) {
            let n = this.state.volume;
            if ("function" == typeof s) {
                let e = s();
                e !== this.state.volume && ((i.volume = e), (n = e));
            }
            let l = this.state.muted;
            if ("function" == typeof a) {
                let e = a();
                e !== this.state.muted && ((i.muted = e), (l = e));
            }
            (this.setState({ volume: n, muted: l }),
                (this._disarmLatestPlay = this._playbackStart.arm(e, i.currentTime)),
                this.playMedia(i, this._disarmLatestPlay),
                t?.(e, i.currentTime * A.A.Millis.SECOND, i.duration * A.A.Millis.SECOND));
        }
    }
    async playMedia(e, t) {
        try {
            await e.play();
        } catch {
            if (this.state.dragging === k.A.Types.DURATION) return;
            t();
        }
    }
    getWidth() {
        let { width: e } = this.props;
        return "100%" === e ? e : Math.max(e, Z.minWidth);
    }
    getHeight() {
        let { height: e } = this.props;
        return "100%" === e ? e : Math.max(e, Z.minHeight);
    }
    handleFullScreenExit = () => {
        let { current: e } = this.mediaRef;
        if (null == e) return;
        let t = (0, x.qf)(e.parentNode, e);
        (null != t && (0, x._U)(t, t?.ownerDocument)) || this.setState({ fullscreen: !1 });
    };
    toggleFullscreen = () => {
        if (null != this.props.onFullscreenChange) return void this.props.onFullscreenChange(!this.state.fullscreen);
        let e = !this.state.fullscreen;
        this.setState({ fullscreen: e });
    };
    setMuted = (e) => {
        this.setState({ muted: e });
    };
    toggleMuted = () => {
        this.setMuted(!this.state.muted);
    };
    setTime = (() => {
        var e = this;
        return function (t) {
            let s = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                { current: a } = e.mediaRef;
            null != a &&
                isFinite(a.duration) &&
                isFinite(a.currentTime) &&
                ((a.currentTime = t), e.updateValue(t / a.duration, s), e.updateTime(t, a.duration));
        };
    })();
    updateValue(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            { current: s } = this.controlsRef;
        null != s && s.updateProgress(e, t);
    }
    updateTime(e, t) {
        let s = 0 | e,
            a = 0 | t;
        (this.state.currentTime !== s || this.state.duration !== a) && this.setState({ currentTime: s, duration: a });
    }
    updateControlsVisibility() {
        let { dragging: e, fullscreen: t } = this.state,
            s = Math.max(0, Date.now() - this._lastMove) > (t ? 1e3 : 3e3);
        s !== this.state.hideControls && null == e && this.setState({ hideControls: s });
    }
    handleUIUpdate = () => {
        if (!this.state.playing || this._unmounted) return;
        let { current: e } = this.mediaRef;
        null != e &&
            (e.duration > 0 && this.updateValue(e.currentTime / e.duration),
            this.updateTime(e.currentTime, e.duration),
            this.updateControlsVisibility(),
            requestAnimationFrame(this.handleUIUpdate));
    };
    handleDrag = (e, t) => {
        let { current: s } = this.mediaRef;
        if (t === k.A.Types.DURATION) null != s && isFinite(s.duration) && this.setTime(s.duration * e, !1);
        else if (t === k.A.Types.VOLUME) {
            let t = (0, _.w)(e, 1);
            0 === t
                ? this.setState({ muted: !0, volume: t })
                : this.state.muted && t > 0
                  ? this.setState({ muted: !1, volume: t })
                  : this.setState({ volume: t });
        }
    };
    handleLoaded = (e) => {
        this._analytics.onLoadedMetadata(e);
        let { current: t } = this.mediaRef;
        null != t &&
            (null != this.props.initialTimeSec &&
                this.props.initialTimeSec > 0 &&
                (t.currentTime = this.props.initialTimeSec),
            this.updateTime(t.currentTime, t.duration),
            this.setState({ hasLoadedMetadata: !0, currentTime: t.currentTime, duration: t.duration }));
    };
    handleDurationChange = () => {
        let { current: e } = this.mediaRef;
        null != e && (this.updateTime(e.currentTime, e.duration), this.setState({ duration: e.duration }));
    };
    handleBuffer = o().debounce(() => {
        let { current: e } = this.mediaRef;
        null == e
            ? this.setState({ buffers: [] })
            : this.setState({
                  buffers: (function (e) {
                      let t = [],
                          { duration: s } = e;
                      for (let a = 0; a < e.buffered.length; a++) {
                          let i = e.buffered.start(a),
                              n = e.buffered.end(a);
                          if (n - i < 1) continue;
                          let l = (n - i) / s,
                              r = i / s;
                          t.push([r, l]);
                      }
                      return t;
                  })(e),
              });
    }, 400);
    handleTimeUpdate = (e) => {
        this._analytics.onTimeUpdate(e);
        let { currentTime: t, duration: s } = e.currentTarget,
            a = this._playbackStart.observe(t, s);
        null != a && this.props.onFirstFrame?.(a.isAutoPlay, a.positionMs, a.durationMs);
    };
    handleSeeking = (e) => {
        (this._analytics.onSeeking(e), this._playbackStart.seek(e.currentTarget.currentTime));
    };
    handleEnded = (e) => {
        let { onEnded: t } = this.props;
        (null != t && t(e), this.setState({ playing: !1, hideControls: !1 }));
    };
    handleMouseMove = () => {
        this._lastMove = Date.now();
    };
    handleMouseLeave = () => {
        (this.state.playing && (this._lastMove = 0), this.setState({ hovering: !1 }));
    };
    handleMouseEnter = () => {
        ("none" === this.state.preload && this.setState({ preload: "metadata" }), this.setState({ hovering: !0 }));
    };
    shouldUnmuteOnFirstInteraction() {
        let {
            props: { autoMute: e, disableClickToUnmute: t },
            state: { hasClickedPlay: s, muted: a },
        } = this;
        return !t && !s && e && a;
    }
    handleVideoClick = (e) => {
        let {
            state: { playing: t },
            props: { onClick: s, autoPlay: a },
        } = this;
        null != s
            ? s(e)
            : (e.stopPropagation(),
              a && t && this.shouldUnmuteOnFirstInteraction()
                  ? this.setState({ muted: !1, hasClickedPlay: !0 })
                  : this.setPlay(!this.state.playing));
    };
    togglePlayback = () => {
        this.setPlay(!this.state.playing);
    };
    setPlay = (e) => {
        let {
            state: { muted: t },
        } = this;
        e !== this.state.playing &&
            (e
                ? this.setState({ playing: e, hasClickedPlay: !0, muted: !this.shouldUnmuteOnFirstInteraction() && t })
                : this.setState({ playing: !1, hideControls: !1 }));
    };
    handleDragStart = (e) => {
        (this.setState({ dragging: e }), this._analytics.onDragStart(this.mediaRef.current?.currentTime ?? null));
    };
    handleDragEnd = () => {
        (this.setState({ dragging: null }), (this._lastMove = Date.now()));
    };
    handleKeyDown = (e) => {
        let { current: t } = this.mediaRef,
            { disableArrowKeySeek: s } = this.props;
        if (e.key === U.dh.SPACE) (e.preventDefault(), this.setPlay(!this.state.playing));
        else if (e.key !== U.dh.ARROW_LEFT || null == t || s)
            if (e.key !== U.dh.ARROW_RIGHT || null == t || s) {
                if ((0, v.A)(e.key) && null != t) {
                    (e.preventDefault(), e.stopPropagation());
                    let s = Number(e.key) / 10;
                    ((t.currentTime = t.duration * s), this.setPlay(!0));
                }
            } else {
                (e.preventDefault(), e.stopPropagation());
                let s = Math.min(isFinite(t.duration) ? t.duration : 0, t.currentTime + 5);
                this.setTime(s);
            }
        else {
            (e.preventDefault(), e.stopPropagation());
            let s = Math.max(0, t.currentTime - 5);
            this.setTime(s);
        }
    };
    handleError = (e) => {
        let t = e.currentTarget;
        ((this._analytics.errorCode = t.error?.code ?? null),
            (this._analytics.errorMessage = t.error?.message ?? null),
            this._analytics.onError(e));
    };
    _isUpdatingStats = !1;
    toggleStats = () => {
        let { showStats: e } = this.state,
            { current: t } = this.mediaRef,
            { src: s } = this.props;
        if (e)
            (null != this._statsCollector && this._statsCollector.stopTracking(),
                (this._isUpdatingStats = !0),
                this.setState({ showStats: !1 }, () => {
                    ((this._isUpdatingStats = !1), this._unmounted || M.Ay.setVideoStats(this.props.src, !1));
                }));
        else if (null != t && (0, h.vq)(t, HTMLVideoElement))
            try {
                (null == this._statsCollector && (this._statsCollector = new R.s(t, this.props.fileSizeBytes)),
                    this._statsCollector.startTracking(this.handleStatsUpdate),
                    (this._isUpdatingStats = !0),
                    this.setState({ showStats: !0, videoStats: this._statsCollector.getStats() }, () => {
                        ((this._isUpdatingStats = !1), this._unmounted || M.Ay.setVideoStats(this.props.src, !0));
                    }));
            } catch (e) {
                (null != this._statsCollector && (this._statsCollector.destroy(), (this._statsCollector = null)),
                    (this._isUpdatingStats = !1),
                    this._unmounted || M.Ay.setVideoStats(this.props.src, !1));
            }
        else M.Ay.setVideoStats(s, !1);
    };
    handleStatsUpdate = (e) => {
        this.setState({ videoStats: e });
    };
    handleStatsStoreChange = () => {
        let { src: e, type: t } = this.props;
        t !== B.VIDEO ||
            this._isUpdatingStats ||
            (M.Ay.isVideoStatsEnabled(e) !== this.state.showStats && this.toggleStats());
    };
    renderVideo() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { alt: t, src: s, poster: i, forceExternal: n, responsive: l, mediaLayoutType: r } = this.props,
            { playing: o, fullscreen: u } = this.state,
            h = this.getWidth(),
            d = this.getHeight();
        return n
            ? (0, a.jsx)(g.A, {
                  alt: t,
                  className: L.Ki,
                  controls: !1,
                  height: d,
                  poster: i,
                  width: h,
                  responsive: l && !u,
                  mediaLayoutType: r,
                  playsInline: !0,
                  autoPlay: o,
              })
            : (0, a.jsx)(g.A, {
                  alt: t,
                  className: L.Ki,
                  controls: !1,
                  playsInline: !0,
                  autoPlay: o,
                  height: d,
                  responsive: l && !u,
                  mediaLayoutType: u ? j.d.STATIC : e ? j.d.MOSAIC : r,
                  onClick: this.handleVideoClick,
                  onEnded: this.handleEnded,
                  onError: this.handleError,
                  onWaiting: this._analytics.onWaiting,
                  onSeeking: this.handleSeeking,
                  onSeeked: this._analytics.onSeeked,
                  onPause: (e) => {
                      (this._analytics.onPause(e), this.handleNativePause());
                  },
                  onPlaying: this._analytics.onPlaying,
                  onTimeUpdate: this.handleTimeUpdate,
                  onLoadedMetadata: this.handleLoaded,
                  onProgress: this.handleBuffer,
                  poster: i,
                  preload: this.state.preload,
                  ref: this.handleVideoRef,
                  width: h,
                  src: s,
              });
    }
    handleNativePause = () => {
        null != this.context && this.state.dragging !== k.A.Types.DURATION && this.setPlay(!1);
    };
    renderAudio() {
        return (0, a.jsx)("audio", {
            className: L.z7,
            controls: !1,
            onClick: this.handleVideoClick,
            onEnded: this.handleEnded,
            onLoadedMetadata: this.handleLoaded,
            onProgress: this.handleBuffer,
            preload: this.state.preload,
            ref: this.mediaRef,
            onPause: this.handleNativePause,
            children: (0, a.jsx)("source", { src: this.props.src }),
        });
    }
    renderControls() {
        let { current: e } = this.mediaRef,
            {
                props: {
                    type: t,
                    autoPlay: s,
                    playable: i = !0,
                    onVolumeShow: n,
                    onVolumeHide: l,
                    onControlsHide: r,
                    onControlsShow: o,
                },
                state: {
                    buffers: u,
                    currentTime: h,
                    duration: d,
                    hasClickedPlay: c,
                    hideControls: m,
                    muted: p,
                    playing: f,
                    fullscreen: g,
                    volume: y,
                    dragging: v,
                },
            } = this,
            T = this.getWidth();
        return c || s || t === B.AUDIO
            ? (0, a.jsx)(K, {
                  buffers: u,
                  currentTime: h,
                  duration: d,
                  volume: (0, _.M)(y, 1),
                  hide: t === B.VIDEO && m,
                  muted: p,
                  autoPlay: s,
                  onDrag: this.handleDrag,
                  onDragEnd: this.handleDragEnd,
                  onDragStart: this.handleDragStart,
                  onPause: () => this.setPlay(!1),
                  onPlay: () => this.setPlay(!0),
                  onToggleMuted: this.toggleMuted,
                  onVolumeShow: n,
                  onVolumeHide: l,
                  onControlsShow: o,
                  onControlsHide: r,
                  playing: f,
                  dragging: v,
                  type: t,
                  ref: this.controlsRef,
                  width: g ? window.screen.width : T,
                  disabled: !i,
                  children:
                      t === B.VIDEO && !1 !== this.props.allowFullScreen
                          ? (0, a.jsx)(S.A, {
                                focusProps: { offset: 4 },
                                "aria-label": O.intl.string(O.t["2nM3Pk"]),
                                className: L.CY,
                                iconClassName: L.pd,
                                guestWindow: window,
                                onClick: this.toggleFullscreen,
                                node: (0, x.qf)(e?.parentNode, e),
                            })
                          : null,
              })
            : (0, a.jsx)(b.A, { onPlay: this.handleVideoClick, inactive: !i });
    }
    renderMetadata() {
        let { fileName: e, fileSize: t, src: s, type: i, playable: n, mimeType: l } = this.props;
        return null == e || null == t
            ? null
            : i === B.AUDIO
              ? (0, a.jsx)(X, { fileName: e, fileSize: t, src: s, disabled: !n, mimeType: l, hideDownloadButton: !0 })
              : null;
    }
    renderPlayPausePop() {
        return (0, a.jsx)(G, { ref: this.playPausePopRef });
    }
    getMediaStyle(e) {
        let { responsive: t, type: s, height: a } = this.props,
            { fullscreen: i } = this.state,
            n = this.getWidth();
        return i
            ? z
            : e
              ? { width: "100%", height: "100%" }
              : s === B.AUDIO
                ? { width: void 0, height: "auto" }
                : t
                  ? void 0
                  : { width: n, height: a };
    }
    render() {
        return (0, a.jsx)(w.wH.Consumer, {
            children: (e) => (0, a.jsx)(w.oH.Consumer, { children: (t) => this.renderPlayer(e, t) }),
        });
    }
    renderPlayer(e, t) {
        let {
                height: s,
                type: i,
                src: n,
                forceExternal: r,
                className: o,
                renderLinkComponent: u,
                responsive: h,
                mediaLayoutType: d,
                renderOverlayContent: c,
            } = this.props,
            { fullscreen: m, hideControls: g, playing: y } = this.state,
            v = L.ub;
        if ((i === B.AUDIO ? (v = L._X) : g ? (v = L.CX) : y && (v = L.sw), r && i === B.VIDEO)) {
            let e = this.getWidth();
            return (0, a.jsxs)("div", {
                className: l()(v, { [L.mE]: d === j.d.MOSAIC }),
                style: h ? void 0 : { width: e, height: s },
                onKeyDown: this.handleKeyDown,
                tabIndex: 0,
                children: [
                    this.renderMetadata(),
                    this.renderVideo(),
                    (0, a.jsx)("div", {
                        className: L.s4,
                        children: (0, a.jsx)(E.A, {
                            className: L.__invalid_playButton,
                            externalURL: n,
                            renderLinkComponent: u,
                        }),
                    }),
                ],
            });
        }
        return (0, a.jsx)("div", {
            ref: this.containerRef,
            className: l()(v, L.mr, o, {
                [L.YN]: t,
                [L.D$]: null != this.context && i === B.VIDEO,
                [L.mE]: d === j.d.MOSAIC,
            }),
            "data-fullscreen": m,
            onMouseEnter: this.handleMouseEnter,
            onMouseLeave: this.handleMouseLeave,
            onMouseMove: y ? this.handleMouseMove : void 0,
            onKeyDown: this.handleKeyDown,
            tabIndex: 0,
            style: this.getMediaStyle(t),
            children: (0, a.jsxs)(p.xp, {
                containerRef: this.containerRef,
                children: [
                    this.renderMetadata(),
                    i === B.AUDIO ? this.renderAudio() : this.renderVideo(t),
                    (0, a.jsx)(f.N, {
                        theme: N.NJ8.ONYX,
                        children: (e) => (0, a.jsx)("div", { className: e, children: this.renderControls() }),
                    }),
                    i === B.VIDEO ? this.renderPlayPausePop() : null,
                    e || null == c ? null : (0, a.jsx)("div", { className: l()({ [L.eM]: y || m }), children: c() }),
                    !e && i === B.VIDEO && this.state.showStats && null != this.state.videoStats
                        ? (0, a.jsx)(I.VideoStatsOverlay, { stats: this.state.videoStats, onClose: this.toggleStats })
                        : null,
                ],
            }),
        });
    }
}
let J = Z;
