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
    h = i(892414),
    m = i(614269),
    g = i(829097),
    C = i(734057),
    v = i(781345),
    w = i(501687),
    S = i(54563),
    b = i(349897),
    _ = i(394039),
    k = i(215655),
    I = i(802976),
    f = i(696016),
    A = i(652215),
    M = i(636107),
    x = i(146587),
    y = i(324973);
let T = (0, p.qT)({
    createPromise: () =>
        Promise.all([i.e(985768), i.e(936090), i.e(398793), i.e(56021), i.e(791154), i.e(384498), i.e(271244)]).then(
            i.bind(i, 973513),
        ),
    webpackId: 973513,
    name: "DiscordVideoPlayer",
    renderLoader: () => (0, n.jsx)("div", { className: y.Lq }),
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
                    fillContainer: E = !1,
                    minWidth: P = 500,
                    maxWidth: R = 1 / 0,
                    maxHeight: B = 1 / 0,
                    channelId: U,
                    messageId: N,
                    showTextContent: F = R >= 250,
                    showParticipants: j = !0,
                    volume: H,
                    autoMute: L,
                    onVolumeChange: G,
                    onMutedChange: O,
                    onClick: D,
                    onContextMenu: Z,
                    onPlay: q,
                    onSeekRequest: K,
                    initialTimeSec: Q,
                    onEnded: W,
                    allowFullScreen: Y = !0,
                    downloadable: J = !0,
                    playerRef: X,
                } = e,
                z = l.useRef(null);
            (0, h.vL)(z);
            let $ = l.useContext(h.oH),
                ee = l.useContext(h.wH),
                et = t.width ?? 0,
                ei = t.height ?? 0,
                en = (0, r.bG)([C.A], () => C.A.getBasicChannel(U)?.guild_id, [U]),
                el = et > 0 && ei > 0 ? et / ei : 16 / 9;
            (el > 2 || el < 1) && (el = 16 / 9);
            let ea = l.useRef(null),
                es = X ?? ea;
            (0, k.A)(t.id, es, K);
            let eo = Math.min(et > 0 ? et : P, R),
                er = eo / el;
            (er > B && (eo = (er = B) * el), eo < P && (er = (eo = P) / el));
            let ed = Math.round(Math.min(eo, R)),
                ec = Math.round(Math.min(er, B)),
                eu = (0, _.s)(i, t, ed, ec),
                [ep, eh] = l.useState(!1),
                [em, eg] = l.useState(!0),
                [eC, ev] = l.useState(!0),
                [ew, eS] = l.useState(0),
                eb = l.useRef(0),
                e_ = l.useCallback(
                    (e, t) => {
                        t !== d.KB.BUFFERING_RECOVERY &&
                            e === d.Q6.PLAYING &&
                            q?.(t !== d.KB.USER, 1e3 * eb.current, 1e3 * ew);
                    },
                    [ew, q],
                ),
                ek = l.useCallback((e, t) => {
                    ((eb.current = e), Number.isFinite(t) && t > 0 && eS((e) => (e === t ? e : t)));
                }, []),
                eI = l.useMemo(
                    () => t.clip_events_timeline?.some((e) => null != e.speaking) ?? !1,
                    [t.clip_events_timeline],
                ),
                ef = (0, o.Lt)(t.flags ?? 0, A.sbO.HAS_TIMELINE_COMMENTS),
                eA = l.useMemo(() => {
                    let e = [];
                    return (
                        eI &&
                            e.push({
                                id: "speaking-indicators",
                                iconComponent: c.UserCircleIcon,
                                label: x.intl.string(M.default.hFWVZQ),
                                active: em,
                                onClick: () => eg((e) => !e),
                                "data-testid": "clips-player-speaking-indicators-toggle",
                            }),
                        ef &&
                            e.push({
                                id: "timeline-comments",
                                iconComponent: u.ChatIcon,
                                label: x.intl.string(M.default.XfP4bO),
                                active: eC,
                                onClick: () => ev((e) => !e),
                                "data-testid": "clips-player-timeline-comments-toggle",
                            }),
                        e
                    );
                }, [eI, em, ef, eC]),
                eM = (0, g._)({ location: f.Mu }).externalAnalyticsEnabled,
                ex = l.useMemo(
                    () =>
                        eM
                            ? {
                                  contentId: V.split("?")[0],
                                  videoStreamType: m.u.isHlsUrl(V) ? "hls" : "mp4",
                                  contentType: "clips",
                                  title: t.title,
                              }
                            : void 0,
                    [eM, V, t.title],
                ),
                ey = l.useMemo(
                    () =>
                        t.clip_participants?.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [t.clip_participants],
                ),
                [eT, eV] = l.useState(!1),
                eE = l.useCallback(
                    (e) => {
                        let {
                            playerState: i,
                            isControlBarExpanded: l,
                            videoRef: a,
                            isActive: s,
                            isVolumeExpanded: o,
                            controlBarAnimationSpring: r,
                        } = e;
                        return (0, n.jsx)(S.A, {
                            attachment: t,
                            controlBarAnimationSpring: r,
                            guildId: en,
                            isFullScreen: ep,
                            showParticipants: j,
                            showTextContent: F,
                            channelId: U,
                            messageId: N,
                            showSpeakingIndicators: em,
                            clipUserIds: ey,
                            durationSeconds: ew,
                            playerState: i,
                            isControlBarExpanded: l,
                            videoRef: a,
                            isActive: s,
                            isVolumeExpanded: o,
                            showTimelineComments: eC,
                            isGridView: eT,
                            setIsGridView: eV,
                        });
                    },
                    [t, en, ep, j, F, U, N, em, ey, ew, eC, eT],
                ),
                eP = (0, b.T)(t.clip_events_timeline ?? [], t.application?.id, t.duration_secs ?? ew),
                eR = (0, I.A)({ attachment: t, channelId: U, guildId: en, messageId: N, width: ed, height: ec }),
                eB = l.useCallback(
                    (e) =>
                        null == eR
                            ? null
                            : (0, n.jsx)(w.A, {
                                  ...e,
                                  original: eR.original,
                                  subSources: eR.subSources,
                                  isGridView: eT,
                                  setIsGridView: eV,
                                  suppressSourceSelection: eT || ee,
                              }),
                    [eR, eT, ee],
                ),
                eU = l.useCallback(() => (0, v.b)(t.url), [t.url]);
            return (0, n.jsx)("div", {
                ref: z,
                className: s()(y.kL, { [y.HA]: E || $ }, a),
                onClick: (e) => e.stopPropagation(),
                onContextMenu: Z,
                style: E || $ ? void 0 : { width: ed, height: ec },
                children: (0, n.jsx)(T, {
                    src: V,
                    downloadUrl: J ? t.url : void 0,
                    renderVideo: null != eR ? eB : void 0,
                    downloadContentType: t.content_type,
                    onDownload: J ? eU : void 0,
                    extraButtons: eA,
                    poster: eu,
                    autoplay: p,
                    initialActive: !1,
                    initialTimeSec: Q,
                    initialVolume: H,
                    initialMuted: L,
                    onVolumeChange: G,
                    onMutedChange: O,
                    onProgressUpdate: ek,
                    orientation: "landscape",
                    timelineIndicatorConfig: eP,
                    minWidth: 0,
                    minHeight: 0,
                    loadingSpinnerPosition: "center",
                    renderPersistentOverlay: eE,
                    parentTransitionState: null,
                    onFullscreenChange: eh,
                    onClick: D,
                    onPlayerStateChange: e_,
                    onEnded: W,
                    withVideoHalo: !eT,
                    objectFit: E ? "cover" : void 0,
                    muxContentMetadata: ex,
                    hideFullScreenBtn: !Y,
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
            T.preload();
        },
    },
);
