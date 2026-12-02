(i(938796), i(321073));
var n = i(477900),
    a = i(582128),
    l = i(503698),
    s = i.n(l),
    o = i(665260),
    r = i(855986),
    d = i(876230),
    c = i(26137),
    u = i(534890),
    p = i(268218),
    m = i(614269),
    h = i(829097),
    g = i(734057),
    C = i(501687),
    S = i(54563),
    v = i(349897),
    b = i(394039),
    _ = i(215655),
    k = i(802976),
    w = i(696016),
    y = i(652215),
    I = i(636107),
    M = i(792996),
    A = i(324973);
let P = (0, p.qT)({
    createPromise: () =>
        Promise.all([
            i.e(985768),
            i.e(936090),
            i.e(146733),
            i.e(398793),
            i.e(56021),
            i.e(791154),
            i.e(384498),
            i.e(271244),
        ]).then(i.bind(i, 973513)),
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
                    className: l,
                    autoPlay: p,
                    src: V,
                    fillContainer: f = !1,
                    minWidth: x = 500,
                    maxWidth: T = 1 / 0,
                    maxHeight: E = 1 / 0,
                    channelId: B,
                    messageId: R,
                    showTextContent: U = T >= 250,
                    showParticipants: F = !0,
                    volume: G,
                    autoMute: N,
                    onVolumeChange: j,
                    onMutedChange: H,
                    onClick: L,
                    onContextMenu: O,
                    onPlay: q,
                    onSeekRequest: D,
                    initialTimeSec: K,
                    onEnded: Q,
                    allowFullScreen: W = !0,
                    playerRef: Y,
                } = e,
                X = t.width ?? 0,
                Z = t.height ?? 0,
                z = (0, r.bG)([g.A], () => g.A.getBasicChannel(B)?.guild_id, [B]),
                J = X > 0 && Z > 0 ? X / Z : 16 / 9;
            (J > 2 || J < 1) && (J = 16 / 9);
            let $ = a.useRef(null),
                ee = Y ?? $;
            (0, _.A)(t.id, ee, D);
            let et = Math.min(X > 0 ? X : x, T),
                ei = et / J;
            (ei > E && (et = (ei = E) * J), et < x && (ei = (et = x) / J));
            let en = Math.round(Math.min(et, T)),
                ea = Math.round(Math.min(ei, E)),
                el = (0, b.s)(i, t, en, ea),
                [es, eo] = a.useState(!1),
                [er, ed] = a.useState(!0),
                [ec, eu] = a.useState(!0),
                [ep, em] = a.useState(0),
                eh = a.useRef(0),
                eg = a.useCallback(
                    (e, t) => {
                        t !== d.KB.BUFFERING_RECOVERY &&
                            e === d.Q6.PLAYING &&
                            q?.(t !== d.KB.USER, 1e3 * eh.current, 1e3 * ep);
                    },
                    [ep, q],
                ),
                eC = a.useCallback((e, t) => {
                    ((eh.current = e), Number.isFinite(t) && t > 0 && em((e) => (e === t ? e : t)));
                }, []),
                eS = a.useMemo(
                    () => t.clip_events_timeline?.some((e) => null != e.speaking) ?? !1,
                    [t.clip_events_timeline],
                ),
                ev = (0, o.Lt)(t.flags ?? 0, y.sbO.HAS_TIMELINE_COMMENTS),
                eb = a.useMemo(() => {
                    let e = [];
                    return (
                        eS &&
                            e.push({
                                id: "speaking-indicators",
                                iconComponent: c.UserCircleIcon,
                                label: M.intl.string(I.default.hFWVZQ),
                                active: er,
                                onClick: () => ed((e) => !e),
                                "data-testid": "clips-player-speaking-indicators-toggle",
                            }),
                        ev &&
                            e.push({
                                id: "timeline-comments",
                                iconComponent: u.ChatIcon,
                                label: M.intl.string(I.default.XfP4bO),
                                active: ec,
                                onClick: () => eu((e) => !e),
                                "data-testid": "clips-player-timeline-comments-toggle",
                            }),
                        e
                    );
                }, [eS, er, ev, ec]),
                e_ = (0, h._)({ location: w.Mu }).externalAnalyticsEnabled,
                ek = a.useMemo(
                    () =>
                        e_
                            ? {
                                  contentId: V.split("?")[0],
                                  videoStreamType: m.u.isHlsUrl(V) ? "hls" : "mp4",
                                  contentType: "clips",
                                  title: t.title,
                              }
                            : void 0,
                    [e_, V, t.title],
                ),
                ew = a.useMemo(
                    () =>
                        t.clip_participants?.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [t.clip_participants],
                ),
                [ey, eI] = a.useState(!1),
                eM = a.useCallback(
                    (e) => {
                        let {
                            playerState: i,
                            isControlBarExpanded: a,
                            videoRef: l,
                            isActive: s,
                            isVolumeExpanded: o,
                            controlBarAnimationSpring: r,
                        } = e;
                        return (0, n.jsx)(S.A, {
                            attachment: t,
                            controlBarAnimationSpring: r,
                            guildId: z,
                            isFullScreen: es,
                            showParticipants: F,
                            showTextContent: U,
                            channelId: B,
                            messageId: R,
                            showSpeakingIndicators: er,
                            clipUserIds: ew,
                            durationSeconds: ep,
                            playerState: i,
                            isControlBarExpanded: a,
                            videoRef: l,
                            isActive: s,
                            isVolumeExpanded: o,
                            showTimelineComments: ec,
                            isGridView: ey,
                            setIsGridView: eI,
                        });
                    },
                    [t, z, es, F, U, B, R, er, ew, ep, ec, ey],
                ),
                eA = (0, v.T)(t.clip_events_timeline ?? [], t.application?.id, t.duration_secs ?? ep),
                eP = (0, k.A)({ attachment: t, channelId: B, guildId: z, messageId: R, width: en, height: ea }),
                eV = a.useCallback(
                    (e) =>
                        null == eP
                            ? null
                            : (0, n.jsx)(C.A, {
                                  ...e,
                                  original: eP.original,
                                  subSources: eP.subSources,
                                  isGridView: ey,
                                  setIsGridView: eI,
                                  suppressSourceSelection: ey,
                              }),
                    [eP, ey],
                );
            return (0, n.jsx)("div", {
                className: s()(A.kL, { [A.HA]: f }, l),
                onClick: (e) => e.stopPropagation(),
                onContextMenu: O,
                style: f ? void 0 : { width: en, height: ea },
                children: (0, n.jsx)(P, {
                    src: V,
                    downloadUrl: t.url,
                    renderVideo: null != eP ? eV : void 0,
                    downloadContentType: t.content_type,
                    extraButtons: eb,
                    poster: el,
                    autoplay: p,
                    initialActive: !1,
                    initialTimeSec: K,
                    initialVolume: G,
                    initialMuted: N,
                    onVolumeChange: j,
                    onMutedChange: H,
                    onProgressUpdate: eC,
                    orientation: "landscape",
                    timelineIndicatorConfig: eA,
                    minWidth: 0,
                    minHeight: 0,
                    loadingSpinnerPosition: "center",
                    renderPersistentOverlay: eM,
                    parentTransitionState: null,
                    onFullscreenChange: eo,
                    onClick: L,
                    onPlayerStateChange: eg,
                    onEnded: Q,
                    withVideoHalo: !ey,
                    objectFit: f ? "cover" : void 0,
                    muxContentMetadata: ek,
                    hideFullScreenBtn: !W,
                    hideSkipButtons: !0,
                    compactTimeDisplay: !0,
                    autoHideVolumeSlider: !0,
                    hidePlaybackSpeedBtn: !0,
                    playerRef: ee,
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
