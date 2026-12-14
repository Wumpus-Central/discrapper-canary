(i(938796), i(321073));
var n = i(477900),
    l = i(582128),
    a = i(503698),
    s = i.n(a),
    o = i(665260),
    r = i(855986),
    d = i(876230),
    c = i(26137),
    u = i(534890),
    p = i(268218),
    m = i(892414),
    h = i(614269),
    g = i(829097),
    C = i(734057),
    S = i(781345),
    v = i(501687),
    b = i(54563),
    k = i(349897),
    w = i(394039),
    _ = i(215655),
    y = i(802976),
    I = i(696016),
    M = i(652215),
    f = i(636107),
    x = i(146587),
    A = i(324973);
let P = (0, p.qT)({
    createPromise: () =>
        Promise.all([i.e(985768), i.e(936090), i.e(398793), i.e(56021), i.e(791154), i.e(384498), i.e(271244)]).then(
            i.bind(i, 973513),
        ),
    webpackId: 973513,
    name: "DiscordVideoPlayer",
    renderLoader: () => (0, n.jsx)("div", { className: A.Lq }),
});
i.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    attachment: t,
                    posterUrl: i,
                    className: a,
                    autoPlay: p,
                    src: V,
                    fillContainer: T = !1,
                    minWidth: E = 500,
                    maxWidth: B = 1 / 0,
                    maxHeight: R = 1 / 0,
                    channelId: U,
                    messageId: F,
                    showTextContent: H = B >= 250,
                    showParticipants: G = !0,
                    volume: L,
                    autoMute: N,
                    onVolumeChange: j,
                    onMutedChange: O,
                    onClick: D,
                    onContextMenu: q,
                    onPlay: K,
                    onSeekRequest: Q,
                    initialTimeSec: W,
                    onEnded: Y,
                    allowFullScreen: X = !0,
                    downloadable: Z = !0,
                    playerRef: z,
                } = e,
                J = l.useRef(null);
            (0, m.vL)(J);
            let $ = l.useContext(m.oH),
                ee = l.useContext(m.wH),
                et = t.width ?? 0,
                ei = t.height ?? 0,
                en = (0, r.bG)([C.A], () => C.A.getBasicChannel(U)?.guild_id, [U]),
                el = et > 0 && ei > 0 ? et / ei : 16 / 9;
            (el > 2 || el < 1) && (el = 16 / 9);
            let ea = l.useRef(null),
                es = z ?? ea;
            (0, _.A)(t.id, es, Q);
            let eo = Math.min(et > 0 ? et : E, B),
                er = eo / el;
            (er > R && (eo = (er = R) * el), eo < E && (er = (eo = E) / el));
            let ed = Math.round(Math.min(eo, B)),
                ec = Math.round(Math.min(er, R)),
                eu = (0, w.s)(i, t, ed, ec),
                [ep, em] = l.useState(!1),
                [eh, eg] = l.useState(!0),
                [eC, eS] = l.useState(!0),
                [ev, eb] = l.useState(0),
                ek = l.useRef(0),
                ew = l.useCallback(
                    (e, t) => {
                        t !== d.KB.BUFFERING_RECOVERY &&
                            e === d.Q6.PLAYING &&
                            K?.(t !== d.KB.USER, 1e3 * ek.current, 1e3 * ev);
                    },
                    [ev, K],
                ),
                e_ = l.useCallback((e, t) => {
                    ((ek.current = e), Number.isFinite(t) && t > 0 && eb((e) => (e === t ? e : t)));
                }, []),
                ey = l.useMemo(
                    () => t.clip_events_timeline?.some((e) => null != e.speaking) ?? !1,
                    [t.clip_events_timeline],
                ),
                eI = (0, o.Lt)(t.flags ?? 0, M.sbO.HAS_TIMELINE_COMMENTS),
                eM = l.useMemo(() => {
                    let e = [];
                    return (
                        ey &&
                            e.push({
                                id: "speaking-indicators",
                                iconComponent: c.UserCircleIcon,
                                label: x.intl.string(f.default.hFWVZQ),
                                active: eh,
                                onClick: () => eg((e) => !e),
                                "data-testid": "clips-player-speaking-indicators-toggle",
                            }),
                        eI &&
                            e.push({
                                id: "timeline-comments",
                                iconComponent: u.ChatIcon,
                                label: x.intl.string(f.default.XfP4bO),
                                active: eC,
                                onClick: () => eS((e) => !e),
                                "data-testid": "clips-player-timeline-comments-toggle",
                            }),
                        e
                    );
                }, [ey, eh, eI, eC]),
                ef = (0, g._)({ location: I.Mu }).externalAnalyticsEnabled,
                ex = l.useMemo(
                    () =>
                        ef
                            ? {
                                  contentId: V.split("?")[0],
                                  videoStreamType: h.u.isHlsUrl(V) ? "hls" : "mp4",
                                  contentType: "clips",
                                  title: t.title,
                              }
                            : void 0,
                    [ef, V, t.title],
                ),
                eA = l.useMemo(
                    () =>
                        t.clip_participants?.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [t.clip_participants],
                ),
                [eP, eV] = l.useState(!1),
                eT = l.useCallback(
                    (e) => {
                        let {
                            playerState: i,
                            isControlBarExpanded: l,
                            videoRef: a,
                            isActive: s,
                            isVolumeExpanded: o,
                            controlBarAnimationSpring: r,
                        } = e;
                        return (0, n.jsx)(b.A, {
                            attachment: t,
                            controlBarAnimationSpring: r,
                            guildId: en,
                            isFullScreen: ep,
                            showParticipants: G,
                            showTextContent: H,
                            channelId: U,
                            messageId: F,
                            showSpeakingIndicators: eh,
                            clipUserIds: eA,
                            durationSeconds: ev,
                            playerState: i,
                            isControlBarExpanded: l,
                            videoRef: a,
                            isActive: s,
                            isVolumeExpanded: o,
                            showTimelineComments: eC,
                            isGridView: eP,
                            setIsGridView: eV,
                        });
                    },
                    [t, en, ep, G, H, U, F, eh, eA, ev, eC, eP],
                ),
                eE = (0, k.T)(t.clip_events_timeline ?? [], t.application?.id, t.duration_secs ?? ev),
                eB = (0, y.A)({ attachment: t, channelId: U, guildId: en, messageId: F, width: ed, height: ec }),
                eR = l.useCallback(
                    (e) =>
                        null == eB
                            ? null
                            : (0, n.jsx)(v.A, {
                                  ...e,
                                  original: eB.original,
                                  subSources: eB.subSources,
                                  isGridView: eP,
                                  setIsGridView: eV,
                                  suppressSourceSelection: eP || ee,
                              }),
                    [eB, eP, ee],
                ),
                eU = l.useCallback(() => (0, S.b)(t.url), [t.url]);
            return (0, n.jsx)("div", {
                ref: J,
                className: s()(A.kL, { [A.HA]: T || $ }, a),
                onClick: (e) => e.stopPropagation(),
                onContextMenu: q,
                style: T || $ ? void 0 : { width: ed, height: ec },
                children: (0, n.jsx)(P, {
                    src: V,
                    downloadUrl: Z ? t.url : void 0,
                    renderVideo: null != eB ? eR : void 0,
                    downloadContentType: t.content_type,
                    onDownload: Z ? eU : void 0,
                    extraButtons: eM,
                    poster: eu,
                    autoplay: p,
                    initialActive: !1,
                    initialTimeSec: W,
                    initialVolume: L,
                    initialMuted: N,
                    onVolumeChange: j,
                    onMutedChange: O,
                    onProgressUpdate: e_,
                    orientation: "landscape",
                    timelineIndicatorConfig: eE,
                    minWidth: 0,
                    minHeight: 0,
                    loadingSpinnerPosition: "center",
                    renderPersistentOverlay: eT,
                    parentTransitionState: null,
                    onFullscreenChange: em,
                    onClick: D,
                    onPlayerStateChange: ew,
                    onEnded: Y,
                    withVideoHalo: !eP,
                    objectFit: T ? "cover" : void 0,
                    muxContentMetadata: ex,
                    hideFullScreenBtn: !X,
                    hideSkipButtons: !0,
                    compactTimeDisplay: !0,
                    autoHideVolumeSlider: !0,
                    hidePlaybackSpeedBtn: !0,
                    playerRef: es,
                    scrubPreviewVttUrl: t.spritesheet_vtt_url,
                    scrubPreviewImageUrl: t.spritesheet_image_url,
                }),
            });
        },
        v: function () {
            P.preload();
        },
    },
);
