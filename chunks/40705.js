(n.d(t, { A: () => el }), n(321073));
var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    u = n(156150),
    o = n(621466),
    s = n(855986),
    c = n(876230),
    d = n(717421),
    m = n(205513),
    f = n(265872),
    p = n(86147),
    h = n(729475),
    v = n(261958),
    x = n(455793),
    g = n(699285),
    E = n(32880),
    b = n(165862),
    y = n(477782),
    S = n(365199),
    w = n(268791),
    P = n(834730),
    N = n(315710),
    A = n(534514),
    C = n(893007),
    R = n(765548),
    T = n(775602),
    L = n(129230),
    k = n(683574),
    M = n(530567),
    j = n(646514),
    I = n(61491),
    D = n(113494),
    B = n(782134),
    F = n(417270),
    U = n(939249),
    _ = n(866665),
    $ = n(792996),
    K = n(862649);
let O = "-:--",
    Q = {
        [c.Q6.PLAYING]: { icon: D.PauseIcon, label: $.t.ZcgDJX },
        [c.Q6.PAUSED]: { icon: B.PlayIcon, label: $.t.RscU7I },
        [c.Q6.ENDED]: { icon: F.RetryIcon, label: $.t.hsvh0i },
    },
    G = { [c.oA.SM]: c.n4.SM, [c.oA.MD]: c.n4.MD, [c.oA.LG]: c.n4.LG };
function H(e) {
    let { compact: t = !1 } = e,
        [n, a] = l.useState(null),
        [u, o] = l.useState(null),
        [s, d] = l.useState(!1),
        { videoRef: m, controlBarConfig: f, isControlBarExpanded: p } = (0, k.X$)(),
        h = (f ?? M.X4[c.oA.MD]).timeTextVariant;
    l.useEffect(() => {
        let e = m.current;
        function t() {
            null != e && (a(e.currentTime), o(e.duration));
        }
        if (null != e)
            return (
                e.addEventListener("timeupdate", t),
                e.addEventListener("loadedmetadata", t),
                e.addEventListener("durationchange", t),
                () => {
                    (e.removeEventListener("timeupdate", t),
                        e.removeEventListener("loadedmetadata", t),
                        e.removeEventListener("durationchange", t));
                }
            );
    }, [m]);
    let v = Number.isFinite(n) && Number.isFinite(u) ? Math.max(0, u - n) : null,
        x = s ? (null != v ? `-${(0, I.rB)(v)}` : O) : Number.isFinite(n) ? (0, I.rB)(n) : O,
        g = Number.isFinite(u) ? (0, I.rB)(u) : O;
    return (0, r.jsxs)(U.D, {
        className: i()(K.d$, K.jk),
        focusProps: { enabled: p, ringClassName: K.KE },
        "data-testid": "discord-web-video-player-duration",
        onClick: () => d((e) => !e),
        children: [
            (0, r.jsx)(P.E, { variant: h, className: K.Ue, tabularNumbers: !0, children: x }),
            !t &&
                (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(P.E, { variant: h, className: K.zO, children: "/" }),
                        (0, r.jsx)(P.E, { variant: h, className: K.Ue, tabularNumbers: !0, children: g }),
                    ],
                }),
        ],
    });
}
function V(e) {
    let {
            iconComponent: t,
            visible: n,
            ariaLabel: l,
            active: a,
            disabled: u,
            overlay: o,
            tooltipLabel: s,
            tooltipDelayMs: d = 1500,
            hideTooltip: m = !1,
            shortcut: f,
            onClick: p,
            buttonSize: h = c.n4.MD,
            className: v,
            "data-testid": x,
            clickableProps: g,
            ref: E,
        } = e,
        { controlBarConfig: b } = (0, k.X$)(),
        y = b ?? M.X4[h],
        S = y.iconSize,
        w = "" !== (f ?? "").trim();
    return (0, r.jsx)(_.m, {
        text: n ? s : void 0,
        keyboardShortcut: w ? f : void 0,
        ariaHidden: !0,
        shouldShow: !m,
        delay: d,
        children: (0, r.jsx)(U.D, {
            onClick: !0 === u ? void 0 : p,
            className: i()(K.K5, { [K.Iy]: u }, v),
            "aria-label": l,
            "aria-keyshortcuts": w ? f : void 0,
            "aria-disabled": u,
            focusProps: { enabled: n, ringClassName: K.KE },
            "data-testid": x,
            "data-active": !0 === a,
            innerRef: E,
            ...g,
            children: (0, r.jsx)("div", {
                className: K.K5,
                style: { height: `${y.buttonHeightPx}px` },
                children:
                    null != o
                        ? (0, r.jsxs)("span", {
                              className: K.bT,
                              children: [
                                  (0, r.jsx)(t, {
                                      size: S,
                                      color: !0 !== u ? j.A.colors.WHITE : j.A.colors.TEXT_MUTED,
                                      className: i()(K.jk, { [K.x2]: a, [K.Wr]: !u }),
                                  }),
                                  o,
                              ],
                          })
                        : (0, r.jsx)(t, {
                              size: S,
                              color: !0 !== u ? j.A.colors.WHITE : j.A.colors.TEXT_MUTED,
                              className: i()(K.jk, { [K.x2]: a, [K.Wr]: !u }),
                          }),
            }),
        }),
    });
}
var Y = n(636537),
    X = n(260612),
    z = n(953727);
function W(e) {
    let { size: t = "md", width: n, height: l, color: a = j.A.colors.WHITE, ...i } = e,
        u = (0, X.J)(t);
    return (0, r.jsxs)("svg", {
        ...(0, z.A)(i),
        xmlns: "http://www.w3.org/2000/svg",
        width: u?.width ?? n,
        height: u?.height ?? l,
        viewBox: "0 0 24 24",
        fill: "none",
        color: "string" == typeof a ? a : a.css,
        children: [
            (0, r.jsx)("path", {
                fill: "currentColor",
                d: "M10 4.5a.75.75 0 0 1 1.25.56v13.88a.75.75 0 0 1-1.25.56L5.5 16H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2.5L10 4.5Z",
            }),
            (0, r.jsxs)("g", {
                stroke: "currentColor",
                strokeWidth: "1.8",
                strokeLinecap: "round",
                children: [
                    (0, r.jsxs)("g", {
                        className: K.I4,
                        children: [
                            (0, r.jsx)("path", { className: K.Ew, pathLength: "1", d: "M14 12Q14 10.2 12.5 9" }),
                            (0, r.jsx)("path", { className: K.Ew, pathLength: "1", d: "M14 12Q14 13.8 12.5 15" }),
                        ],
                    }),
                    (0, r.jsxs)("g", {
                        className: K.RL,
                        children: [
                            (0, r.jsx)("path", { className: K.Ew, pathLength: "1", d: "M17.5 12Q17.5 8.5 15 6.5" }),
                            (0, r.jsx)("path", { className: K.Ew, pathLength: "1", d: "M17.5 12Q17.5 15.5 15 17.5" }),
                        ],
                    }),
                    (0, r.jsxs)("g", {
                        className: K.zT,
                        children: [
                            (0, r.jsx)("path", { className: K.Ew, pathLength: "1", d: "M21 12Q21 7 17.5 4" }),
                            (0, r.jsx)("path", { className: K.Ew, pathLength: "1", d: "M21 12Q21 17 17.5 20" }),
                        ],
                    }),
                    (0, r.jsx)("path", { className: K.n0, d: "m15 9 6 6m-6 0 6-6" }),
                ],
            }),
        ],
    });
}
var Z = n(710434),
    q = n(634156),
    J = n(652215),
    ee = n(230972);
let et = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
    en = et[0],
    er = et[et.length - 1];
function el(e) {
    let {
            playerState: t,
            animSpring: n,
            visible: a,
            seekForwardEnabled: b,
            hideCaptionBtn: y = !1,
            hideTranscriptBtn: S = !1,
            hideSkipButtons: w = !1,
            hideFullScreenBtn: P = !1,
            hidePlaybackSpeedBtn: N = !1,
            size: A,
            downloadUrl: C,
            downloadContentType: j,
            extraButtons: I,
            expandButton: D,
            autoFocus: B = !1,
            keyDownHandlerRef: F,
            volume: U,
            muted: _,
            transcriptEnabled: O,
            captionEnabled: X,
            handlePlaybackBtnClick: z,
            handleTranscriptBtnClick: et,
            handleCaptionBtnClick: en,
            handleFullScreenBtnClick: er,
            handleSeekBackBtnClick: el,
            handleSeekForwardBtnClick: ei,
            autoHideVolumeSlider: eo = !1,
            floatingVolumeSlider: es = !1,
            hideVolumeSlider: ec = !1,
            compactTimeDisplay: ed = !1,
            handleControlBarPendingInteraction: em,
            onVolumeChange: ef,
            onMutedChange: ep,
            onVolumeExpandedChange: eh,
        } = e,
        ev = (0, s.bG)([T.Ay], () => T.Ay.useReducedMotion),
        ex = (0, s.bG)([T.Ay], () => T.Ay.keyboardModeEnabled),
        { isFullscreen: eg, videoRef: eE, activeLayer: eb, controlBarConfig: ey } = (0, k.X$)(),
        eS = ey ?? M.X4[A],
        [ew, eP] = l.useState(_ ? 0 : U),
        [eN, eA] = l.useState(!1),
        [eC, eR] = l.useState(!1),
        [eT, eL] = l.useState(!1),
        ek = l.useRef(null),
        eM = l.useId(),
        ej = l.useRef(void 0),
        [eI, eD] = l.useState(es);
    es !== eI && (eD(es), eA(!1), eL(!1), eR(!1));
    let eB = es && !ec,
        eF = eB && (eN || eT || eC),
        [{ volumeAnimSpring: eU }, e_] = (0, d.z)(() => ({
            from: { volumeAnimSpring: 0 },
            config: { tension: 100, friction: 3, clamp: !0 },
        })),
        e$ = l.useRef(null),
        [eK, eO] = l.useState(1),
        [eQ, eG] = l.useState(U),
        [eH, eV] = l.useState(_);
    (U !== eQ || _ !== eH) && (eG(U), eV(_), eP(_ ? 0 : U));
    let eY = l.useCallback(
            (e) => {
                (eO(e), null != eE.current && (eE.current.playbackRate = e));
            },
            [eE],
        ),
        eX = l.useCallback(() => {
            if (null == C) return;
            let e = j?.split("/");
            (L.default.track(J.HAw.MEDIA_DOWNLOAD_BUTTON_TAPPED, {
                attachment_type: e?.[0],
                attachment_subtype: e?.[1],
            }),
                window.open(C, "_blank"));
        }, [C, j]),
        ez = l.useCallback(
            (e) => {
                null != eE.current &&
                    (e !== eE.current.volume && (eE.current.volume = e),
                    (eE.current.muted = 0 === e),
                    e !== ew && eP(e));
            },
            [eE, ew],
        );
    function eW(e) {
        (ez(e), ef(e), eC && (eR(!1), es || em(!1)), _ && e > 0 ? ep(!1) : _ || 0 !== e || ep(!0));
    }
    let eZ = l.useCallback(() => {
        if (null != eE.current)
            if (0 === ew) {
                let e = 0 === U ? 0.3 : U;
                (ez(e), ep(!1), ef(e));
            } else (ef(ew), ez(0), ep(!0));
    }, [eE, ew, ez, U, ep, ef]);
    function eq() {
        (eA(!0), eh(!0));
    }
    function eJ() {
        (eA(!1), eh(!1));
    }
    function e0() {
        (window.clearTimeout(ej.current), eA(!0));
    }
    function e1() {
        (window.clearTimeout(ej.current), (ej.current = window.setTimeout(() => eA(!1), 150)));
    }
    function e2(e) {
        if ("ArrowUp" !== e.key && "ArrowDown" !== e.key) return;
        (e.preventDefault(), e.stopPropagation());
        let t = Math.round(100 * ew),
            n = Math.min(1, Math.max(0, ("ArrowUp" === e.key ? Math.floor(t / 10) + 1 : Math.ceil(t / 10) - 1) / 10));
        n !== ew && eW(n);
    }
    l.useEffect(() => () => window.clearTimeout(ej.current), []);
    let e6 = (0, R.A)(eh);
    l.useEffect(() => {
        if (eF)
            return (
                em(!0),
                e6(!0),
                () => {
                    (em(!1), e6(!1));
                }
            );
    }, [eF, em, e6]);
    let e3 = l.useCallback(
        (e) => {
            if (!(e.metaKey || ((0, o.vq)(e.target) && (0, o.Cw)(e.target))))
                switch (e.key) {
                    case c.TJ.PLAYBACK:
                        (e.stopPropagation(), z());
                        break;
                    case c.TJ.SPACE:
                        (e.stopPropagation(), ex || (e.preventDefault(), z()));
                        break;
                    case c.TJ.SEEK_BACK:
                    case c.TJ.SEEK_BACK_ALT:
                        (e.stopPropagation(), el());
                        break;
                    case c.TJ.SEEK_FORWARD:
                    case c.TJ.SEEK_FORWARD_ALT:
                        (e.stopPropagation(), ei());
                        break;
                    case c.TJ.CAPTION:
                        (e.stopPropagation(), y || en());
                        break;
                    case c.TJ.FULLSCREEN:
                        (e.stopPropagation(), P || er());
                        break;
                    case c.TJ.MUTE:
                        (e.stopPropagation(), eZ());
                }
        },
        [en, er, z, el, ei, eZ, y, P, ex],
    );
    (l.useEffect(() => {
        B && null != e$.current && e$.current.focus();
    }, [B]),
        l.useEffect(
            () => (
                null != F && (F.current = e3),
                () => {
                    null != F && (F.current = null);
                }
            ),
            [e3, F],
        ),
        l.useEffect(
            () => (
                e_({ volumeAnimSpring: !eo || eC || eN ? 1 : 0, immediate: ev }),
                () => {
                    eU.stop();
                }
            ),
            [eo, eC, eN, e_, ev, eU],
        ));
    let e7 = $.intl.string(0 === ew ? $.t.YqAjXy : $.t.w4m945),
        { icon: e4, label: e5 } = Q[t],
        e8 = $.intl.string(e5),
        e9 = (0, r.jsx)(V, {
            iconComponent: W,
            visible: a,
            onClick: eZ,
            ariaLabel: e7,
            tooltipLabel: e7,
            hideTooltip: eF,
            className: !ec && (eF || eN || eC) ? K.jN : void 0,
            shortcut: c.TJ.MUTE,
            buttonSize: G[A],
            clickableProps: {
                style: {
                    "--custom-volume-wave-1": Math.min(1, Math.max(0, 3 * ew)),
                    "--custom-volume-wave-2": Math.min(1, Math.max(0, 3 * ew - 1)),
                    "--custom-volume-wave-3": Math.min(1, Math.max(0, 3 * ew - 2)),
                    "--custom-volume-muted": +(0 === ew),
                },
                ...(eB
                    ? {
                          "aria-expanded": eF,
                          "aria-controls": eF ? eM : void 0,
                          "aria-keyshortcuts": `${c.TJ.MUTE} ArrowUp ArrowDown`,
                      }
                    : void 0),
            },
            "data-testid": "discord-web-video-player-volume-btn",
        }),
        te = (0, r.jsx)(m.G, {
            mini: !0,
            className: K.nA,
            barClassName: K.i1,
            grabberClassName: K.VA,
            value: ew,
            keyboardStep: 0.1,
            minValue: 0,
            maxValue: 1,
            onValueChange: eW,
            asValueChanges: function (e) {
                (ez(e), !eC && (eR(!0), es || em(!0)));
            },
            fillStyles: { background: "var(--custom-dvp-slider-fill)" },
            orientation: "horizontal",
            "aria-label": $.intl.string(ee.default.XiLvuG),
            getAriaValueText: (e) => $.intl.formatToPlainString(ee.default["5L6uDs"], { percent: Math.round(100 * e) }),
        });
    return (0, r.jsxs)(u.animated.div, {
        className: K.uN,
        style: { opacity: (0, u.to)([n], (e) => `${e}`) },
        children: [
            (0, r.jsxs)("div", {
                className: K.X3,
                children: [
                    (0, r.jsx)(V, {
                        iconComponent: e4,
                        visible: a,
                        ariaLabel: e8,
                        tooltipLabel: e8,
                        shortcut: c.TJ.PLAYBACK,
                        onClick: z,
                        ref: e$,
                        buttonSize: G[A],
                        "data-testid": "discord-web-video-player-play-pause-btn",
                    }),
                    !w &&
                        (0, r.jsxs)(r.Fragment, {
                            children: [
                                (0, r.jsx)(V, {
                                    iconComponent: Z.q,
                                    visible: a,
                                    onClick: el,
                                    ariaLabel: $.intl.string(ee.default["dRVF+Z"]),
                                    tooltipLabel: $.intl.string(ee.default["dRVF+Z"]),
                                    shortcut: c.TJ.SEEK_BACK,
                                    buttonSize: G[A],
                                    "data-testid": "discord-web-video-player-seek-backward-btn",
                                }),
                                (0, r.jsx)(V, {
                                    iconComponent: q.i,
                                    visible: a,
                                    onClick: ei,
                                    disabled: !b,
                                    ariaLabel: b ? $.intl.string(ee.default.yV2FLL) : $.intl.string(ee.default.YWbiPw),
                                    tooltipLabel: b
                                        ? $.intl.string(ee.default.yV2FLL)
                                        : $.intl.string(ee.default.YWbiPw),
                                    tooltipDelayMs: 1500 * !!b,
                                    shortcut: c.TJ.SEEK_FORWARD,
                                    buttonSize: G[A],
                                    "data-testid": "discord-web-video-player-seek-forward-btn",
                                }),
                            ],
                        }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: i()(K.X3, K.L1),
                children: [
                    ec
                        ? (0, r.jsx)("div", {
                              className: K.RD,
                              "data-testid": "discord-web-video-player-volume-control",
                              children: e9,
                          })
                        : es
                          ? (0, r.jsx)(f.Y, {
                                targetElementRef: ek,
                                shouldShow: eF,
                                scrollBehavior: "close",
                                onRequestClose: () => {
                                    (window.clearTimeout(ej.current), eA(!1), eL(!1), eR(!1));
                                },
                                layerContext: eb,
                                position: "top",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        id: eM,
                                        className: i()(Y.i.blurple, K.p8, K.Gl),
                                        onMouseEnter: e0,
                                        onMouseLeave: e1,
                                        "data-testid": "discord-web-video-player-volume-popout",
                                        children: (0, r.jsx)("div", {
                                            "data-testid": "discord-web-video-player-volume-slider",
                                            children: te,
                                        }),
                                    }),
                                children: () =>
                                    (0, r.jsx)("div", {
                                        ref: ek,
                                        onMouseEnter: e0,
                                        onMouseLeave: e1,
                                        onFocus: () => eL(T.Ay.keyboardModeEnabled),
                                        onBlur: () => eL(!1),
                                        onKeyDown: e2,
                                        className: K.RD,
                                        "data-testid": "discord-web-video-player-volume-control",
                                        children: e9,
                                    }),
                            })
                          : (0, r.jsxs)("div", {
                                onMouseEnter: eq,
                                onMouseLeave: eJ,
                                onFocus: eq,
                                onBlur: eJ,
                                className: i()(K.RD, K.u3),
                                "data-testid": "discord-web-video-player-volume-control",
                                children: [
                                    e9,
                                    (0, r.jsx)(u.animated.div, {
                                        className: K.MQ,
                                        "data-testid": "discord-web-video-player-volume-slider",
                                        style: {
                                            opacity: (0, u.to)([eU], (e) => `${e}`),
                                            width: (0, u.to)(
                                                [eU.to({ range: [0, 1], output: [0, eS.volumeSliderWidthPx] })],
                                                (e) => `${e}px`,
                                            ),
                                        },
                                        children: te,
                                    }),
                                ],
                            }),
                    (0, r.jsx)(H, { compact: ed }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: i()(K.X3, K.ST),
                children: [
                    (0, r.jsx)(ea, {
                        canCollapse: null != I && I.length > 0,
                        buttons: (function (e) {
                            let {
                                    hideTranscriptBtn: t = !1,
                                    hideCaptionBtn: n = !1,
                                    transcriptEnabled: r,
                                    captionEnabled: l,
                                    playerState: a,
                                    handleTranscriptBtnClick: i,
                                    handleCaptionBtnClick: u,
                                    downloadUrl: o,
                                    handleDownloadButtonClick: s,
                                    extraButtons: d,
                                } = e,
                                m = [];
                            return (
                                t ||
                                    m.push({
                                        id: "transcript",
                                        iconComponent: v.PaperIcon,
                                        label: $.intl.string(ee.default["6EjGUv"]),
                                        onClick: i,
                                        active: r && a !== c.Q6.ENDED,
                                        disabled: a === c.Q6.ENDED,
                                        "data-testid": "discord-web-video-player-transcript-btn",
                                    }),
                                n ||
                                    m.push({
                                        id: "caption",
                                        iconComponent: l ? x.ClosedCaptionsIcon : g.ClosedCaptionsOutlineIcon,
                                        label: $.intl.string(ee.default["0DbPcL"]),
                                        onClick: u,
                                        active: l,
                                        shortcut: c.TJ.CAPTION,
                                        "data-testid": "discord-web-video-player-captions-btn",
                                    }),
                                null != o &&
                                    m.push({
                                        id: "download",
                                        iconComponent: E.DownloadIcon,
                                        label: $.intl.string($.t["1WjMbC"]),
                                        onClick: s,
                                        "data-testid": "discord-web-video-player-download-btn",
                                    }),
                                null != d && m.push(...d),
                                m
                            );
                        })({
                            hideTranscriptBtn: S,
                            hideCaptionBtn: y,
                            transcriptEnabled: O,
                            captionEnabled: X,
                            playerState: t,
                            handleTranscriptBtnClick: et,
                            handleCaptionBtnClick: en,
                            downloadUrl: C,
                            handleDownloadButtonClick: eX,
                            extraButtons: I,
                        }),
                        visible: a,
                        size: A,
                    }),
                    !(!0 === N || ("inline" === N && !eg)) &&
                        (0, r.jsx)(eu, {
                            playbackRate: eK,
                            onPlaybackRateChange: eY,
                            visible: a,
                            size: A,
                            handleControlBarPendingInteraction: em,
                        }),
                    null != D &&
                        !eg &&
                        (0, r.jsx)(V, {
                            iconComponent: D.iconComponent,
                            visible: a,
                            onClick: D.onClick,
                            disabled: D.disabled,
                            ariaLabel: D.label,
                            tooltipLabel: D.label,
                            tooltipDelayMs: D.tooltipDelayMs,
                            shortcut: D.shortcut,
                            buttonSize: G[A],
                            "data-testid": D["data-testid"],
                        }),
                    !P &&
                        (0, r.jsx)(V, {
                            iconComponent: eg ? p.FullscreenExitIcon : h.FullscreenEnterIcon,
                            visible: a,
                            onClick: er,
                            ariaLabel: $.intl.string(ee.default.z9Cnzv),
                            tooltipLabel: $.intl.string(ee.default.z9Cnzv),
                            shortcut: c.TJ.FULLSCREEN,
                            buttonSize: G[A],
                            "data-testid": "discord-web-video-player-fullscreen-btn",
                        }),
                ],
            }),
        ],
    });
}
function ea(e) {
    let { buttons: t, canCollapse: n, visible: l, size: a } = e;
    return 0 === t.length
        ? null
        : (0, M.Kj)(t.length, n)
          ? (0, r.jsx)(ei, { buttons: t, visible: l, size: a })
          : (0, r.jsx)(r.Fragment, {
                children: t.map((e) =>
                    (0, r.jsx)(
                        V,
                        {
                            iconComponent: e.iconComponent,
                            visible: l,
                            onClick: e.onClick,
                            active: e.active,
                            clickableProps: null != e.active ? { "aria-pressed": e.active } : void 0,
                            disabled: e.disabled,
                            ariaLabel: e.label,
                            tooltipLabel: e.label,
                            tooltipDelayMs: e.tooltipDelayMs,
                            shortcut: e.shortcut,
                            buttonSize: G[a],
                            "data-testid": e["data-testid"],
                        },
                        e.id,
                    ),
                ),
            });
}
function ei(e) {
    let { buttons: t, visible: n, size: a } = e,
        i = l.useRef(null),
        u = $.intl.string($.t.PdRCRg),
        { activeLayer: o } = (0, k.X$)();
    return (0, r.jsx)(f.Y, {
        targetElementRef: i,
        position: "top",
        align: "right",
        layerContext: o,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, r.jsx)(b.W, {
                navId: "video-player-overflow",
                "aria-label": u,
                onClose: n,
                onSelect: n,
                children: t.map((e) => {
                    let t = { type: "icon", icon: e.iconComponent };
                    return null != e.active
                        ? (0, r.jsx)(
                              y.sL,
                              {
                                  id: e.id,
                                  label: e.label,
                                  checked: e.active,
                                  disabled: e.disabled,
                                  leadingAccessory: t,
                                  action: e.onClick,
                              },
                              e.id,
                          )
                        : (0, r.jsx)(
                              y.Dr,
                              {
                                  id: e.id,
                                  label: e.label,
                                  disabled: e.disabled,
                                  shortcut: e.shortcut,
                                  leadingAccessory: t,
                                  action: e.onClick,
                              },
                              e.id,
                          );
                }),
            });
        },
        children: (e) =>
            (0, r.jsx)(V, {
                ref: i,
                iconComponent: S.MoreHorizontalIcon,
                visible: n,
                ariaLabel: u,
                tooltipLabel: u,
                buttonSize: G[a],
                clickableProps: e,
                "data-testid": "discord-web-video-player-overflow-menu-button",
            }),
    });
}
function eu(e) {
    let { playbackRate: t, onPlaybackRateChange: n, visible: a, size: i, handleControlBarPendingInteraction: u } = e,
        o = l.useRef(null),
        s = $.intl.string(ee.default.ZwPhbB),
        { activeLayer: c } = (0, k.X$)();
    return (0, r.jsx)(f.Y, {
        targetElementRef: o,
        layerContext: c,
        position: "top",
        align: "right",
        onRequestOpen: () => u(!0),
        scrollBehavior: "close",
        onRequestClose: () => {
            (u(!1), o.current?.focus({ preventScroll: !0 }));
        },
        renderPopout: () => (0, r.jsx)(eo, { playbackRate: t, onPlaybackRateChange: n, label: s }),
        children: (e) => {
            let n = 1 !== t;
            return (0, r.jsx)(V, {
                ref: o,
                iconComponent: w.SpeedometerIcon,
                visible: a,
                active: n,
                overlay: n
                    ? (0, r.jsx)(P.E, {
                          "aria-hidden": !0,
                          variant: "footnote/semibold",
                          color: "none",
                          className: K.IG,
                          tabularNumbers: !0,
                          children: `${t}x`,
                      })
                    : void 0,
                ariaLabel: s,
                tooltipLabel: s,
                buttonSize: G[i],
                className: n ? K.CX : void 0,
                clickableProps: { ...e, "aria-haspopup": "dialog" },
                "data-testid": "discord-web-video-player-playback-speed-btn",
            });
        },
    });
}
function eo(e) {
    let { playbackRate: t, onPlaybackRateChange: n, label: a } = e,
        u = l.useRef(null);
    return (
        (0, N.tj)(u),
        (0, r.jsxs)("div", {
            ref: u,
            className: i()(Y.i.blurple, K.p8, K.qp),
            role: "dialog",
            "aria-label": a,
            "data-testid": "discord-web-video-player-playback-speed-popout",
            children: [
                (0, r.jsx)(A.D, {
                    variant: "heading-sm/semibold",
                    color: "text-default",
                    className: K.xl,
                    children: a,
                }),
                (0, r.jsx)(C.A, {
                    value: t,
                    minValue: en,
                    maxValue: er,
                    marks: et,
                    snapToMarks: !0,
                    defaultMark: 1,
                    onChange: n,
                    formatValue: (e) => `${e}x`,
                    "aria-label": a,
                }),
            ],
        })
    );
}
