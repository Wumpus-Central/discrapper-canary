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
    S = i(501687),
    v = i(54563),
    b = i(349897),
    _ = i(394039),
    k = i(215655),
    w = i(802976),
    y = i(696016),
    I = i(652215),
    M = i(636107),
    f = i(792996),
    x = i(324973);
let A = (0, p.qT)({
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
    renderLoader: () => (0, n.jsx)("div", { className: x.Lq }),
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
                    src: P,
                    fillContainer: V = !1,
                    minWidth: T = 500,
                    maxWidth: E = 1 / 0,
                    maxHeight: B = 1 / 0,
                    channelId: R,
                    messageId: U,
                    showTextContent: F = E >= 250,
                    showParticipants: H = !0,
                    volume: G,
                    autoMute: L,
                    onVolumeChange: N,
                    onMutedChange: j,
                    onClick: O,
                    onContextMenu: q,
                    onPlay: D,
                    onSeekRequest: K,
                    initialTimeSec: Q,
                    onEnded: W,
                    allowFullScreen: Y = !0,
                    playerRef: X,
                } = e,
                Z = l.useRef(null);
            (0, m.vL)(Z);
            let z = l.useContext(m.oH),
                J = l.useContext(m.wH),
                $ = t.width ?? 0,
                ee = t.height ?? 0,
                et = (0, r.bG)([C.A], () => C.A.getBasicChannel(R)?.guild_id, [R]),
                ei = $ > 0 && ee > 0 ? $ / ee : 16 / 9;
            (ei > 2 || ei < 1) && (ei = 16 / 9);
            let en = l.useRef(null),
                el = X ?? en;
            (0, k.A)(t.id, el, K);
            let ea = Math.min($ > 0 ? $ : T, E),
                es = ea / ei;
            (es > B && (ea = (es = B) * ei), ea < T && (es = (ea = T) / ei));
            let eo = Math.round(Math.min(ea, E)),
                er = Math.round(Math.min(es, B)),
                ed = (0, _.s)(i, t, eo, er),
                [ec, eu] = l.useState(!1),
                [ep, em] = l.useState(!0),
                [eh, eg] = l.useState(!0),
                [eC, eS] = l.useState(0),
                ev = l.useRef(0),
                eb = l.useCallback(
                    (e, t) => {
                        t !== d.KB.BUFFERING_RECOVERY &&
                            e === d.Q6.PLAYING &&
                            D?.(t !== d.KB.USER, 1e3 * ev.current, 1e3 * eC);
                    },
                    [eC, D],
                ),
                e_ = l.useCallback((e, t) => {
                    ((ev.current = e), Number.isFinite(t) && t > 0 && eS((e) => (e === t ? e : t)));
                }, []),
                ek = l.useMemo(
                    () => t.clip_events_timeline?.some((e) => null != e.speaking) ?? !1,
                    [t.clip_events_timeline],
                ),
                ew = (0, o.Lt)(t.flags ?? 0, I.sbO.HAS_TIMELINE_COMMENTS),
                ey = l.useMemo(() => {
                    let e = [];
                    return (
                        ek &&
                            e.push({
                                id: "speaking-indicators",
                                iconComponent: c.UserCircleIcon,
                                label: f.intl.string(M.default.hFWVZQ),
                                active: ep,
                                onClick: () => em((e) => !e),
                                "data-testid": "clips-player-speaking-indicators-toggle",
                            }),
                        ew &&
                            e.push({
                                id: "timeline-comments",
                                iconComponent: u.ChatIcon,
                                label: f.intl.string(M.default.XfP4bO),
                                active: eh,
                                onClick: () => eg((e) => !e),
                                "data-testid": "clips-player-timeline-comments-toggle",
                            }),
                        e
                    );
                }, [ek, ep, ew, eh]),
                eI = (0, g._)({ location: y.Mu }).externalAnalyticsEnabled,
                eM = l.useMemo(
                    () =>
                        eI
                            ? {
                                  contentId: P.split("?")[0],
                                  videoStreamType: h.u.isHlsUrl(P) ? "hls" : "mp4",
                                  contentType: "clips",
                                  title: t.title,
                              }
                            : void 0,
                    [eI, P, t.title],
                ),
                ef = l.useMemo(
                    () =>
                        t.clip_participants?.map((e) => {
                            let { id: t } = e;
                            return t;
                        }) ?? [],
                    [t.clip_participants],
                ),
                [ex, eA] = l.useState(!1),
                eP = l.useCallback(
                    (e) => {
                        let {
                            playerState: i,
                            isControlBarExpanded: l,
                            videoRef: a,
                            isActive: s,
                            isVolumeExpanded: o,
                            controlBarAnimationSpring: r,
                        } = e;
                        return (0, n.jsx)(v.A, {
                            attachment: t,
                            controlBarAnimationSpring: r,
                            guildId: et,
                            isFullScreen: ec,
                            showParticipants: H,
                            showTextContent: F,
                            channelId: R,
                            messageId: U,
                            showSpeakingIndicators: ep,
                            clipUserIds: ef,
                            durationSeconds: eC,
                            playerState: i,
                            isControlBarExpanded: l,
                            videoRef: a,
                            isActive: s,
                            isVolumeExpanded: o,
                            showTimelineComments: eh,
                            isGridView: ex,
                            setIsGridView: eA,
                        });
                    },
                    [t, et, ec, H, F, R, U, ep, ef, eC, eh, ex],
                ),
                eV = (0, b.T)(t.clip_events_timeline ?? [], t.application?.id, t.duration_secs ?? eC),
                eT = (0, w.A)({ attachment: t, channelId: R, guildId: et, messageId: U, width: eo, height: er }),
                eE = l.useCallback(
                    (e) =>
                        null == eT
                            ? null
                            : (0, n.jsx)(S.A, {
                                  ...e,
                                  original: eT.original,
                                  subSources: eT.subSources,
                                  isGridView: ex,
                                  setIsGridView: eA,
                                  suppressSourceSelection: ex || J,
                              }),
                    [eT, ex, J],
                );
            return (0, n.jsx)("div", {
                ref: Z,
                className: s()(x.kL, { [x.HA]: V || z }, a),
                onClick: (e) => e.stopPropagation(),
                onContextMenu: q,
                style: V || z ? void 0 : { width: eo, height: er },
                children: (0, n.jsx)(A, {
                    src: P,
                    downloadUrl: t.url,
                    renderVideo: null != eT ? eE : void 0,
                    downloadContentType: t.content_type,
                    extraButtons: ey,
                    poster: ed,
                    autoplay: p,
                    initialActive: !1,
                    initialTimeSec: Q,
                    initialVolume: G,
                    initialMuted: L,
                    onVolumeChange: N,
                    onMutedChange: j,
                    onProgressUpdate: e_,
                    orientation: "landscape",
                    timelineIndicatorConfig: eV,
                    minWidth: 0,
                    minHeight: 0,
                    loadingSpinnerPosition: "center",
                    renderPersistentOverlay: eP,
                    parentTransitionState: null,
                    onFullscreenChange: eu,
                    onClick: O,
                    onPlayerStateChange: eb,
                    onEnded: W,
                    withVideoHalo: !ex,
                    objectFit: V ? "cover" : void 0,
                    muxContentMetadata: eM,
                    hideFullScreenBtn: !Y,
                    hideSkipButtons: !0,
                    compactTimeDisplay: !0,
                    autoHideVolumeSlider: !0,
                    hidePlaybackSpeedBtn: !0,
                    playerRef: el,
                    scrubPreviewVttUrl: t.spritesheet_vtt_url,
                    scrubPreviewImageUrl: t.spritesheet_image_url,
                }),
            });
        },
        v: function () {
            A.preload();
        },
    },
);
