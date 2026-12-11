(i.d(t, { Nj: () => E, UB: () => H, Cr: () => M, R6: () => P, I1: () => T, SX: () => V }), i(938796));
var a = i(477900),
    n = i(582128),
    l = i(665260),
    r = i(682176),
    s = i(776231),
    o = i(713021),
    d = i(892414),
    m = i(445386),
    c = i(925056),
    u = i(889767),
    h = i(608628),
    g = i(777501),
    p = i(129230),
    _ = i(652215),
    I = i(644447),
    A = i(515718),
    x = i(587481),
    S = i(998218),
    f = i(465856);
i(876230);
var y = i(383055),
    v = i(447991);
i(838541);
var C = i(739034),
    w = i(146587);
function M(e) {
    let t = e.item.originalItem;
    return (0, y.LL)({
        ...e,
        alt: t.description,
        src: (0, I.E)({ proxyURL: t.proxy_url, url: t.url }),
        original: t.url,
        placeholder: t.placeholder,
        placeholderVersion: t.placeholder_version,
        contentType: t.content_type,
        originalContentType: t.original_content_type,
        srcIsAnimated: (0, l.Lt)(t.flags ?? 0, _.sbO.IS_ANIMATED),
        sourceMetadata: {
            message: e.message,
            identifier: { type: "attachment", attachmentId: t.id, filename: t.filename, title: t.title, size: t.size },
        },
        analyticsSource: "ImageComponentForMessageAttachment",
    });
}
function T(e) {
    return (0, a.jsx)(m.A, {
        id: `attachment:${e.message.channel_id}:${e.message.id}:${e.item.originalItem.id}`,
        messageId: e.message.id,
        channelId: e.message.channel_id,
        source: { kind: "attachment", key: e.item.originalItem.id },
        disabled: !1 === e.playable,
        width: e.width,
        height: e.height,
        children: (0, a.jsx)(b, { ...e }),
    });
}
function b(e) {
    let t = (0, d.VT)(e),
        i = t.item.originalItem,
        n = (0, l.Lt)(i.flags ?? 0, _.sbO.IS_CLIP),
        s = S.A.toURLSafe(i.proxy_url);
    return null == s
        ? null
        : (s.searchParams.append("format", "webp"), n)
          ? (0, a.jsxs)(a.Fragment, {
                children: [
                    (0, a.jsx)(r.A, {
                        attachment: i,
                        src: i.url,
                        posterUrl: s.toString(),
                        channelId: t.message.channel_id,
                        className: t.className,
                        embed: !0,
                        volume: (0, x.GD)(),
                        autoMute: (0, x.uj)(),
                        messageId: t.message.id,
                        fillContainer: !t.isSingleMosaicItem,
                        onClick: t.onClick ?? void 0,
                        onSeekRequest: t.onSeekRequest,
                        onContextMenu: t.onContextMenu ?? void 0,
                        maxWidth: t.maxWidth,
                        maxHeight: t.maxHeight ?? 350,
                        showParticipants: t.isSingleMosaicItem,
                        allowFullScreen: t.allowFullScreen,
                        onPlay: t.onPlay ?? void 0,
                        onVolumeChange: x.oc,
                        onMutedChange: x.y5,
                    }),
                    t.renderAdjacentContent?.(),
                ],
            })
          : (0, C.T)(t.naturalWidth, t.naturalHeight)
            ? (0, a.jsx)(k, { attachmentProps: t, posterUrl: s.toString() })
            : j(t, s.toString());
}
function j(e, t) {
    let { onOpenInMediaViewer: i, onPlay: a, ...n } = e,
        r = n.item.originalItem;
    return (0, y.$o)({
        ...n,
        onFirstFrame: a,
        showPlaybackSpeedControl: !0,
        alt: r.description,
        poster: t,
        fileSize: r.size,
        fileName: (0, f.A)(r),
        src: r.url,
        placeholder: r.placeholder,
        placeholderVersion: r.placeholder_version,
        srcIsAnimated: (0, l.Lt)(r.flags ?? 0, _.sbO.IS_ANIMATED),
        sourceMetadata: {
            message: n.message,
            identifier: { type: "attachment", attachmentId: r.id, filename: r.filename, size: r.size },
        },
    });
}
function k(e) {
    let { attachmentProps: t, posterUrl: i } = e,
        l = t.item.originalItem,
        { useDiscordVideoPlayer: r } = (0, g.r)({ location: "VideoComponentForMessageAttachment" }),
        o = n.useContext(d.wH);
    if (r) {
        let e,
            n,
            r = null != l.width && null != l.height && l.height > l.width ? "portrait" : "landscape",
            d = !0 === t.isSingleMosaicItem,
            m = null != l.description && "" !== l.description ? l.description : w.intl.string(w.t.FlNoSV),
            { width: g, height: p } = (function (e) {
                let { width: t, height: i, maxWidth: a, maxHeight: n, fillTile: l } = e;
                if (l) return { width: a, height: n };
                let r = a >= 240 && n >= 180;
                return (0, A.Uj)({
                    width: t,
                    height: i,
                    maxWidth: a,
                    maxHeight: n,
                    minWidth: 240 * !!r,
                    minHeight: 180 * !!r,
                });
            })({
                width: t.width ?? 0,
                height: t.height ?? 0,
                maxWidth: t.maxWidth ?? 550,
                maxHeight: t.maxHeight ?? 350,
                fillTile: !d,
            }),
            _ =
                ((e = t.width ?? 0),
                (n = t.height ?? 0),
                e <= 0 || n <= 0 || g <= 0 || p <= 0
                    ? i
                    : (0, s.AE)({
                          src: i,
                          width: e,
                          height: n,
                          ratio: (t.isSingleMosaicItem ? A.U8 : A.V)({
                              width: e,
                              height: n,
                              maxWidth: g,
                              maxHeight: p,
                          }),
                          maxWidth: g,
                          maxHeight: p,
                      })),
            I = (0, y.Ir)({
                alt: l.description,
                disableAltTextDisplay: t.disableAltTextDisplay,
                hiddenSpoilers: t.hiddenSpoilers,
            })
                ? `${4 + (!0 === t.reducedSizeAltTextButton ? 18 : 32) + 4}px`
                : void 0;
        return (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsxs)("div", {
                    className: t.className ?? void 0,
                    style: {
                        width: o ? "100%" : d ? g : "100%",
                        maxWidth: "100%",
                        minWidth: 0,
                        minHeight: 0,
                        height: o ? "100%" : d ? "auto" : "100%",
                        maxHeight: o ? void 0 : d ? (!0 === t.useFullWidth ? (t.maxHeight ?? 350) : void 0) : "inherit",
                        aspectRatio: o ? void 0 : `${g} / ${p}`,
                        position: "relative",
                        display: "flex",
                        "--custom-top-start-overlay-top": I,
                    },
                    onContextMenu: t.onContextMenu ?? void 0,
                    children: [
                        (0, a.jsx)(v.A, {
                            attachmentLayout: d ? "single" : "tile",
                            crossOrigin: null,
                            alt: m,
                            src: l.url,
                            poster: _,
                            fileSizeBytes: l.size,
                            mimeType: t.mimeType?.join("/"),
                            initialActive: !1,
                            preloadOnHover: !0,
                            playable: t.playable,
                            autoplay: t.autoPlay,
                            initialVolume: (0, x.v1)(),
                            initialMuted: (0, x.uj)(),
                            getInitialVolume: x.v1,
                            getInitialMuted: x.uj,
                            orientation: r,
                            parentTransitionState: null,
                            onPlay: t.onPlay ?? void 0,
                            onVolumeChange: x.ls,
                            onMutedChange: x.y5,
                            onOpenInMediaViewer: t.onOpenInMediaViewer,
                            renderOverlay: t.renderOverlayContent ?? void 0,
                            hideFullScreenBtn: !(t.allowFullScreen ?? !0),
                            renderTopStartOverlay: (0, h.PR)((0, u.o)(l, t.message), c.u.MOSAIC),
                        }),
                        (0, a.jsx)(y._z, {
                            alt: l.description,
                            disableAltTextDisplay: t.disableAltTextDisplay,
                            hiddenSpoilers: t.hiddenSpoilers,
                            reducedSizeAltTextButton: t.reducedSizeAltTextButton,
                        }),
                    ],
                }),
                t.renderAdjacentContent?.(),
            ],
        });
    }
    return j(t, i);
}
function E(e) {
    return (0, a.jsx)(m.A, {
        id: `attachment:${e.message.channel_id}:${e.message.id}:${e.item.originalItem.id}`,
        messageId: e.message.id,
        channelId: e.message.channel_id,
        source: { kind: "attachment", key: e.item.originalItem.id },
        disabled: !1 === e.playable,
        width: 400,
        height: 96,
        children: (0, a.jsx)(z, { ...e }),
    });
}
function z(e) {
    let t = (0, d.VT)(e),
        i = t.item.originalItem;
    return (0, y.gL)({ ...t, fileSize: i.size, fileName: (0, f.A)(i), src: i.url });
}
function V(e) {
    return (0, a.jsx)(m.A, {
        id: `attachment:${e.message.channel_id}:${e.message.id}:${e.item.originalItem.id}`,
        messageId: e.message.id,
        channelId: e.message.channel_id,
        source: { kind: "attachment", key: e.item.originalItem.id },
        disabled: !1 === e.playable,
        width: 400,
        height: 96,
        children: (0, a.jsx)(O, { ...e }),
    });
}
function O(e) {
    let t = (0, d.VT)(e),
        { message: i, item: a } = t,
        l = a.originalItem,
        r = (0, o.dx)(o.k0.VOICE_MESSAGE, l.id),
        s = n.useCallback(
            (e, t, a) => {
                var n, r, s;
                ((n = i.id),
                    (r = l.duration_secs ?? null),
                    (s = i.author.id),
                    p.default.track(_.HAw.VOICE_MESSAGE_PLAYBACK_STARTED, {
                        message_id: n,
                        total_duration_secs: r,
                        start_duration_secs: Math.min(r ?? t, t),
                        sender_user_id: s,
                    }));
            },
            [i, l.duration_secs],
        ),
        m = n.useCallback(
            (e, t) => {
                var a, n, r;
                ((a = i.id),
                    (n = l.duration_secs ?? null),
                    (r = i.author.id),
                    p.default.track(_.HAw.VOICE_MESSAGE_PLAYBACK_ENDED, {
                        message_id: a,
                        total_duration_secs: n,
                        end_duration_secs: Math.min(n ?? e, e),
                        sender_user_id: r,
                        duration_listening_secs: t,
                    }));
            },
            [i, l.duration_secs],
        ),
        c = n.useCallback(
            (e) => {
                var t, a;
                ((t = i.id),
                    (a = e?.message ?? null),
                    p.default.track(_.HAw.VOICE_MESSAGE_PLAYBACK_FAILED, { message_id: t, error_message: a }));
            },
            [i],
        );
    return (0, y.P$)({
        ...t,
        fileSize: l.size,
        fileName: (0, f.A)(l),
        src: l.url,
        durationSecs: l.duration_secs,
        waveform: l.waveform,
        onPlay: s,
        onPause: m,
        onError: c,
        playbackCacheKey: r,
    });
}
function P(e) {
    let t = e.item.originalItem;
    return (0, y._d)({ ...e, url: t.url, fileName: (0, f.A)(t), fileSize: t.size, contentType: t.content_type });
}
function H(e) {
    let t = e.item.originalItem;
    return (0, y.Dk)({ ...e, url: t.url, fileName: (0, f.A)(t), fileSize: t.size });
}
