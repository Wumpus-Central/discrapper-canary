(n.d(t, { A: () => ei }), n(321073));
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
    L = n(775602),
    T = n(129230),
    k = n(683574),
    M = n(530567),
    I = n(646514),
    j = n(61491),
    D = n(113494),
    B = n(782134),
    F = n(417270),
    U = n(939249),
    _ = n(866665),
    $ = n(146587),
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
        x = s ? (null != v ? `-${(0, j.rB)(v)}` : O) : Number.isFinite(n) ? (0, j.rB)(n) : O,
        g = Number.isFinite(u) ? (0, j.rB)(u) : O;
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
                                      color: !0 !== u ? I.A.colors.WHITE : I.A.colors.TEXT_MUTED,
                                      className: i()(K.jk, { [K.x2]: a, [K.Wr]: !u }),
                                  }),
                                  o,
                              ],
                          })
                        : (0, r.jsx)(t, {
                              size: S,
                              color: !0 !== u ? I.A.colors.WHITE : I.A.colors.TEXT_MUTED,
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
    let { size: t = "md", width: n, height: l, color: a = I.A.colors.WHITE, ...i } = e,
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
var Z = n(289873);
function q(e) {
    let { size: t = "md", width: n, height: l, className: a } = e,
        i = (0, X.J)(t);
    return (0, r.jsx)(Z.y, {
        type: Z.t.PULSING_ELLIPSIS,
        className: a,
        style: { width: i?.width ?? n, height: i?.height ?? l },
    });
}
var J = n(710434),
    ee = n(634156),
    et = n(652215),
    en = n(230972);
let er = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
    el = er[0],
    ea = er[er.length - 1];
function ei(e) {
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
            downloadContentType: I,
            onDownload: j,
            extraButtons: D,
            expandButton: B,
            autoFocus: F = !1,
            keyDownHandlerRef: U,
            volume: _,
            muted: O,
            transcriptEnabled: X,
            captionEnabled: z,
            handlePlaybackBtnClick: Z,
            handleTranscriptBtnClick: er,
            handleCaptionBtnClick: el,
            handleFullScreenBtnClick: ea,
            handleSeekBackBtnClick: ei,
            handleSeekForwardBtnClick: eo,
            autoHideVolumeSlider: ec = !1,
            floatingVolumeSlider: ed = !1,
            hideVolumeSlider: em = !1,
            compactTimeDisplay: ef = !1,
            handleControlBarPendingInteraction: ep,
            onVolumeChange: eh,
            onMutedChange: ev,
            onVolumeExpandedChange: ex,
        } = e,
        eg = (0, s.bG)([L.Ay], () => L.Ay.useReducedMotion),
        eE = (0, s.bG)([L.Ay], () => L.Ay.keyboardModeEnabled),
        { isFullscreen: eb, videoRef: ey, activeLayer: eS, controlBarConfig: ew } = (0, k.X$)(),
        eP = ew ?? M.X4[A],
        [eN, eA] = l.useState(O ? 0 : _),
        [eC, eR] = l.useState(!1),
        [eL, eT] = l.useState(!1),
        [ek, eM] = l.useState(!1),
        eI = l.useRef(null),
        ej = l.useId(),
        eD = l.useRef(void 0),
        [eB, eF] = l.useState(ed);
    ed !== eB && (eF(ed), eR(!1), eM(!1), eT(!1));
    let eU = ed && !em,
        e_ = eU && (eC || ek || eL),
        [{ volumeAnimSpring: e$ }, eK] = (0, d.z)(() => ({
            from: { volumeAnimSpring: 0 },
            config: { tension: 100, friction: 3, clamp: !0 },
        })),
        eO = l.useRef(null),
        [eQ, eG] = l.useState(1),
        [eH, eV] = l.useState(_),
        [eY, eX] = l.useState(O);
    (_ !== eH || O !== eY) && (eV(_), eX(O), eA(O ? 0 : _));
    let ez = l.useCallback(
            (e) => {
                (eG(e), null != ey.current && (ey.current.playbackRate = e));
            },
            [ey],
        ),
        [eW, eZ] = l.useState(!1),
        eq = l.useCallback(async () => {
            if (null == C || eW) return;
            let e = I?.split("/");
            T.default.track(et.HAw.MEDIA_DOWNLOAD_BUTTON_TAPPED, {
                attachment_type: e?.[0],
                attachment_subtype: e?.[1],
            });
            let t = j?.();
            if (null == t) return void window.open(C, "_blank");
            eZ(!0);
            try {
                await t;
            } finally {
                eZ(!1);
            }
        }, [C, I, j, eW]),
        eJ = l.useCallback(
            (e) => {
                null != ey.current &&
                    (e !== ey.current.volume && (ey.current.volume = e),
                    (ey.current.muted = 0 === e),
                    e !== eN && eA(e));
            },
            [ey, eN],
        );
    function e0(e) {
        (eJ(e), eh(e), eL && (eT(!1), ed || ep(!1)), O && e > 0 ? ev(!1) : O || 0 !== e || ev(!0));
    }
    let e1 = l.useCallback(() => {
        if (null != ey.current)
            if (0 === eN) {
                let e = 0 === _ ? 0.3 : _;
                (eJ(e), ev(!1), eh(e));
            } else (eh(eN), eJ(0), ev(!0));
    }, [ey, eN, eJ, _, ev, eh]);
    function e2() {
        (eR(!0), ex(!0));
    }
    function e6() {
        (eR(!1), ex(!1));
    }
    function e3() {
        (window.clearTimeout(eD.current), eR(!0));
    }
    function e7() {
        (window.clearTimeout(eD.current), (eD.current = window.setTimeout(() => eR(!1), 150)));
    }
    function e4(e) {
        if ("ArrowUp" !== e.key && "ArrowDown" !== e.key) return;
        (e.preventDefault(), e.stopPropagation());
        let t = Math.round(100 * eN),
            n = Math.min(1, Math.max(0, ("ArrowUp" === e.key ? Math.floor(t / 10) + 1 : Math.ceil(t / 10) - 1) / 10));
        n !== eN && e0(n);
    }
    l.useEffect(() => () => window.clearTimeout(eD.current), []);
    let e5 = (0, R.A)(ex);
    l.useEffect(() => {
        if (e_)
            return (
                ep(!0),
                e5(!0),
                () => {
                    (ep(!1), e5(!1));
                }
            );
    }, [e_, ep, e5]);
    let e8 = l.useCallback(
        (e) => {
            if (!(e.metaKey || ((0, o.vq)(e.target) && (0, o.Cw)(e.target))))
                switch (e.key) {
                    case c.TJ.PLAYBACK:
                        (e.stopPropagation(), Z());
                        break;
                    case c.TJ.SPACE:
                        (e.stopPropagation(), eE || (e.preventDefault(), Z()));
                        break;
                    case c.TJ.SEEK_BACK:
                    case c.TJ.SEEK_BACK_ALT:
                        (e.stopPropagation(), ei());
                        break;
                    case c.TJ.SEEK_FORWARD:
                    case c.TJ.SEEK_FORWARD_ALT:
                        (e.stopPropagation(), eo());
                        break;
                    case c.TJ.CAPTION:
                        (e.stopPropagation(), y || el());
                        break;
                    case c.TJ.FULLSCREEN:
                        (e.stopPropagation(), P || ea());
                        break;
                    case c.TJ.MUTE:
                        (e.stopPropagation(), e1());
                }
        },
        [el, ea, Z, ei, eo, e1, y, P, eE],
    );
    (l.useEffect(() => {
        F && null != eO.current && eO.current.focus();
    }, [F]),
        l.useEffect(
            () => (
                null != U && (U.current = e8),
                () => {
                    null != U && (U.current = null);
                }
            ),
            [e8, U],
        ),
        l.useEffect(
            () => (
                eK({ volumeAnimSpring: !ec || eL || eC ? 1 : 0, immediate: eg }),
                () => {
                    e$.stop();
                }
            ),
            [ec, eL, eC, eK, eg, e$],
        ));
    let e9 = $.intl.string(0 === eN ? $.t.YqAjXy : $.t.w4m945),
        { icon: te, label: tt } = Q[t],
        tn = $.intl.string(tt),
        tr = (0, r.jsx)(V, {
            iconComponent: W,
            visible: a,
            onClick: e1,
            ariaLabel: e9,
            tooltipLabel: e9,
            hideTooltip: e_,
            className: !em && (e_ || eC || eL) ? K.jN : void 0,
            shortcut: c.TJ.MUTE,
            buttonSize: G[A],
            clickableProps: {
                style: {
                    "--custom-volume-wave-1": Math.min(1, Math.max(0, 3 * eN)),
                    "--custom-volume-wave-2": Math.min(1, Math.max(0, 3 * eN - 1)),
                    "--custom-volume-wave-3": Math.min(1, Math.max(0, 3 * eN - 2)),
                    "--custom-volume-muted": +(0 === eN),
                },
                ...(eU
                    ? {
                          "aria-expanded": e_,
                          "aria-controls": e_ ? ej : void 0,
                          "aria-keyshortcuts": `${c.TJ.MUTE} ArrowUp ArrowDown`,
                      }
                    : void 0),
            },
            "data-testid": "discord-web-video-player-volume-btn",
        }),
        tl = (0, r.jsx)(m.G, {
            mini: !0,
            className: K.nA,
            barClassName: K.i1,
            grabberClassName: K.VA,
            value: eN,
            keyboardStep: 0.1,
            minValue: 0,
            maxValue: 1,
            onValueChange: e0,
            asValueChanges: function (e) {
                (eJ(e), !eL && (eT(!0), ed || ep(!0)));
            },
            fillStyles: { background: "var(--custom-dvp-slider-fill)" },
            orientation: "horizontal",
            "aria-label": $.intl.string(en.default.XiLvuG),
            getAriaValueText: (e) => $.intl.formatToPlainString(en.default["5L6uDs"], { percent: Math.round(100 * e) }),
        });
    return (0, r.jsxs)(u.animated.div, {
        className: K.uN,
        style: { opacity: (0, u.to)([n], (e) => `${e}`) },
        children: [
            (0, r.jsxs)("div", {
                className: K.X3,
                children: [
                    (0, r.jsx)(V, {
                        iconComponent: te,
                        visible: a,
                        ariaLabel: tn,
                        tooltipLabel: tn,
                        shortcut: c.TJ.PLAYBACK,
                        onClick: Z,
                        ref: eO,
                        buttonSize: G[A],
                        "data-testid": "discord-web-video-player-play-pause-btn",
                    }),
                    !w &&
                        (0, r.jsxs)(r.Fragment, {
                            children: [
                                (0, r.jsx)(V, {
                                    iconComponent: J.q,
                                    visible: a,
                                    onClick: ei,
                                    ariaLabel: $.intl.string(en.default["dRVF+Z"]),
                                    tooltipLabel: $.intl.string(en.default["dRVF+Z"]),
                                    shortcut: c.TJ.SEEK_BACK,
                                    buttonSize: G[A],
                                    "data-testid": "discord-web-video-player-seek-backward-btn",
                                }),
                                (0, r.jsx)(V, {
                                    iconComponent: ee.i,
                                    visible: a,
                                    onClick: eo,
                                    disabled: !b,
                                    ariaLabel: b ? $.intl.string(en.default.yV2FLL) : $.intl.string(en.default.YWbiPw),
                                    tooltipLabel: b
                                        ? $.intl.string(en.default.yV2FLL)
                                        : $.intl.string(en.default.YWbiPw),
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
                    em
                        ? (0, r.jsx)("div", {
                              className: K.RD,
                              "data-testid": "discord-web-video-player-volume-control",
                              children: tr,
                          })
                        : ed
                          ? (0, r.jsx)(f.Y, {
                                targetElementRef: eI,
                                shouldShow: e_,
                                scrollBehavior: "close",
                                onRequestClose: () => {
                                    (window.clearTimeout(eD.current), eR(!1), eM(!1), eT(!1));
                                },
                                layerContext: eS,
                                position: "top",
                                align: "center",
                                renderPopout: () =>
                                    (0, r.jsx)("div", {
                                        id: ej,
                                        className: i()(Y.i.blurple, K.p8, K.Gl),
                                        onMouseEnter: e3,
                                        onMouseLeave: e7,
                                        "data-testid": "discord-web-video-player-volume-popout",
                                        children: (0, r.jsx)("div", {
                                            "data-testid": "discord-web-video-player-volume-slider",
                                            children: tl,
                                        }),
                                    }),
                                children: () =>
                                    (0, r.jsx)("div", {
                                        ref: eI,
                                        onMouseEnter: e3,
                                        onMouseLeave: e7,
                                        onFocus: () => eM(L.Ay.keyboardModeEnabled),
                                        onBlur: () => eM(!1),
                                        onKeyDown: e4,
                                        className: K.RD,
                                        "data-testid": "discord-web-video-player-volume-control",
                                        children: tr,
                                    }),
                            })
                          : (0, r.jsxs)("div", {
                                onMouseEnter: e2,
                                onMouseLeave: e6,
                                onFocus: e2,
                                onBlur: e6,
                                className: i()(K.RD, K.u3),
                                "data-testid": "discord-web-video-player-volume-control",
                                children: [
                                    tr,
                                    (0, r.jsx)(u.animated.div, {
                                        className: K.MQ,
                                        "data-testid": "discord-web-video-player-volume-slider",
                                        style: {
                                            opacity: (0, u.to)([e$], (e) => `${e}`),
                                            width: (0, u.to)(
                                                [e$.to({ range: [0, 1], output: [0, eP.volumeSliderWidthPx] })],
                                                (e) => `${e}px`,
                                            ),
                                        },
                                        children: tl,
                                    }),
                                ],
                            }),
                    (0, r.jsx)(H, { compact: ef }),
                ],
            }),
            (0, r.jsxs)("div", {
                className: i()(K.X3, K.ST),
                children: [
                    (0, r.jsx)(eu, {
                        canCollapse: null != D && D.length > 0,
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
                                    downloading: s,
                                    handleDownloadButtonClick: d,
                                    extraButtons: m,
                                } = e,
                                f = [];
                            return (
                                t ||
                                    f.push({
                                        id: "transcript",
                                        iconComponent: v.PaperIcon,
                                        label: $.intl.string(en.default["6EjGUv"]),
                                        onClick: i,
                                        active: r && a !== c.Q6.ENDED,
                                        disabled: a === c.Q6.ENDED,
                                        "data-testid": "discord-web-video-player-transcript-btn",
                                    }),
                                n ||
                                    f.push({
                                        id: "caption",
                                        iconComponent: l ? x.ClosedCaptionsIcon : g.ClosedCaptionsOutlineIcon,
                                        label: $.intl.string(en.default["0DbPcL"]),
                                        onClick: u,
                                        active: l,
                                        shortcut: c.TJ.CAPTION,
                                        "data-testid": "discord-web-video-player-captions-btn",
                                    }),
                                null != o &&
                                    f.push({
                                        id: "download",
                                        iconComponent: s ? q : E.DownloadIcon,
                                        label: $.intl.string($.t["1WjMbC"]),
                                        onClick: d,
                                        "data-testid": "discord-web-video-player-download-btn",
                                    }),
                                null != m && f.push(...m),
                                f
                            );
                        })({
                            hideTranscriptBtn: S,
                            hideCaptionBtn: y,
                            transcriptEnabled: X,
                            captionEnabled: z,
                            playerState: t,
                            handleTranscriptBtnClick: er,
                            handleCaptionBtnClick: el,
                            downloadUrl: C,
                            downloading: eW,
                            handleDownloadButtonClick: eq,
                            extraButtons: D,
                        }),
                        visible: a,
                        size: A,
                    }),
                    !(!0 === N || ("inline" === N && !eb)) &&
                        (0, r.jsx)(es, {
                            playbackRate: eQ,
                            onPlaybackRateChange: ez,
                            visible: a,
                            size: A,
                            handleControlBarPendingInteraction: ep,
                        }),
                    null != B &&
                        !eb &&
                        (0, r.jsx)(V, {
                            iconComponent: B.iconComponent,
                            visible: a,
                            onClick: B.onClick,
                            disabled: B.disabled,
                            ariaLabel: B.label,
                            tooltipLabel: B.label,
                            tooltipDelayMs: B.tooltipDelayMs,
                            shortcut: B.shortcut,
                            buttonSize: G[A],
                            "data-testid": B["data-testid"],
                        }),
                    !P &&
                        (0, r.jsx)(V, {
                            iconComponent: eb ? p.FullscreenExitIcon : h.FullscreenEnterIcon,
                            visible: a,
                            onClick: ea,
                            ariaLabel: $.intl.string(en.default.z9Cnzv),
                            tooltipLabel: $.intl.string(en.default.z9Cnzv),
                            shortcut: c.TJ.FULLSCREEN,
                            buttonSize: G[A],
                            "data-testid": "discord-web-video-player-fullscreen-btn",
                        }),
                ],
            }),
        ],
    });
}
function eu(e) {
    let { buttons: t, canCollapse: n, visible: l, size: a } = e;
    return 0 === t.length
        ? null
        : (0, M.Kj)(t.length, n)
          ? (0, r.jsx)(eo, { buttons: t, visible: l, size: a })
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
function eo(e) {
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
function es(e) {
    let { playbackRate: t, onPlaybackRateChange: n, visible: a, size: i, handleControlBarPendingInteraction: u } = e,
        o = l.useRef(null),
        s = $.intl.string(en.default.ZwPhbB),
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
        renderPopout: () => (0, r.jsx)(ec, { playbackRate: t, onPlaybackRateChange: n, label: s }),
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
function ec(e) {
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
                    minValue: el,
                    maxValue: ea,
                    marks: er,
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
