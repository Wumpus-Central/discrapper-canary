n.d(t, { LF: () => O, Ay: () => M });
var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(164636),
    o = n(939249),
    u = n(983851),
    c = n(866665),
    d = n(565645),
    m = n(864145),
    x = n(704591),
    h = n(470020),
    p = n(456086),
    j = n(102597),
    g = n(904054),
    v = n(584014),
    f = n(253932),
    N = n(129230),
    I = n(652215);
function b(e, t) {
    let { isPlaying: n, playSound: l } = (0, v.A)(null != e ? (0, j.A)(e.soundId) : null);
    return {
        isPlaying: n,
        playSound: s.useCallback(async () => {
            let n = (0, g.A)(e?.volume ?? 1, f.HO.getSetting());
            return (
                !!(await l({ volume: n })) &&
                (N.default.track(I.HAw.SOUNDMOJI_PLAY, {
                    guild_id: t?.guild_id,
                    channel_id: t?.id,
                    sound_guild_id: e?.guildId,
                    sound_id: e?.soundId,
                }),
                !0)
            );
        }, [t?.guild_id, t?.id, l, e?.guildId, e?.soundId, e?.volume]),
    };
}
var E = n(209932),
    A = n(807348),
    C = n(533491),
    T = n(734057),
    y = n(792996),
    _ = n(701144);
function S(e) {
    let { playSound: t } = e;
    return (0, l.jsxs)(o.D, {
        title: "Risky Click",
        tag: "span",
        onClick: t,
        className: _.Ls,
        children: [
            (0, l.jsx)(u.VoiceNormalIcon, { size: "md", color: "currentColor", className: _.uA }),
            (0, l.jsx)("span", { children: "Unknown" }),
        ],
    });
}
function O(e) {
    let { soundId: t } = e,
        n = (0, r.bG)([E.A], () => E.A.getSoundById(t)),
        s = (0, x.t)({ location: "SoundboardMentionInline" }),
        { isPlaying: a, playSound: i } = b(n);
    return s
        ? null == n
            ? (0, l.jsx)(S, {})
            : (0, l.jsx)(R, { className: _.wg, isPlaying: a, playSound: i, sound: n })
        : null;
}
function R(e) {
    let { className: t, sound: n, playSound: s, isPlaying: a } = e,
        r = n?.emojiId != null || n?.emojiName != null,
        u = y.intl.formatToPlainString(y.t.tuMUJ2, { emojiName: n?.emojiName, soundName: n?.name });
    return (0, m.X)({ location: "SoundboardMentionInline" })
        ? (0, l.jsxs)(o.D, {
              "aria-label": u,
              tag: "span",
              onClick: s,
              className: i()(_.Ls, _.oR, { [_.he]: !0 === a }, t),
              children: [
                  r && (0, l.jsx)(d.A, { emojiId: n?.emojiId, emojiName: n?.emojiName, className: _.JS }),
                  (0, l.jsx)("span", { children: ` ${n?.name} ` }),
              ],
          })
        : null;
}
let M = function (e) {
    let { channelId: t, messageId: n, soundId: a, messageSounds: i, jumbo: o = !1 } = e,
        u = f.hH.useSetting(),
        d = (0, r.bG)([E.A], () => E.A.getSoundById(a), [a]),
        x = s.useMemo(() => (0, h.A)(t, n, a, i) ?? d, [t, n, a, i, d]),
        j = (0, r.bG)([T.A], () => T.A.getChannel(t)),
        g = (0, m.X)({ location: "SoundboardMention" }),
        v = s.useRef(null),
        { isPlaying: N, playSound: I } = b(x, j),
        y = s.useCallback(async () => {
            (await I()) && v.current?.addAnimation();
        }, [I]);
    return g
        ? null == x
            ? (0, l.jsx)(S, { playSound: y })
            : o && !u
              ? (0, l.jsx)(
                    C.Ay,
                    {
                        containerClassName: _.Ti,
                        className: _.UX,
                        sound: x,
                        channel: j,
                        onSelectItem: y,
                        isPlayingSoundOverride: N,
                        isSoundmoji: !0,
                        buttonOverlay: A.If.SOUNDMOJI,
                        tooltipClassName: _.YL,
                        tooltipContentClassName: _.R3,
                        tooltipOverride: (0, l.jsx)(p.WE, { sound: x }),
                        soundmojiVisualEffectRef: v,
                    },
                    `${x.soundId}`,
                )
              : (0, l.jsx)(c.m, {
                    "aria-label": x.name,
                    "data-pending-richtooltip-migration": !0,
                    __unsupportedReactNodeAsText: (0, l.jsx)(p.WE, { sound: x }),
                    position: "top",
                    delay: 500,
                    children: (0, l.jsx)("span", { children: (0, l.jsx)(R, { sound: x, playSound: y, isPlaying: N }) }),
                })
        : null;
};
