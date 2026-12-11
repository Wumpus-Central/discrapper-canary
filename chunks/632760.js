n.d(t, { LF: () => D, Ay: () => P });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(164636),
    o = n(939249),
    d = n(983851),
    c = n(866665),
    u = n(565645),
    _ = n(864145),
    E = n(704591),
    A = n(470020),
    f = n(456086),
    h = n(102597),
    I = n(904054),
    p = n(584014),
    m = n(253932),
    g = n(129230),
    T = n(652215);
function S(e, t) {
    let { isPlaying: n, playSound: i } = (0, p.A)(null != e ? (0, h.A)(e.soundId) : null);
    return {
        isPlaying: n,
        playSound: r.useCallback(async () => {
            let n = (0, I.A)(e?.volume ?? 1, m.HO.getSetting());
            return (
                !!(await i({ volume: n })) &&
                (g.default.track(T.HAw.SOUNDMOJI_PLAY, {
                    guild_id: t?.guild_id,
                    channel_id: t?.id,
                    sound_guild_id: e?.guildId,
                    sound_id: e?.soundId,
                }),
                !0)
            );
        }, [t?.guild_id, t?.id, i, e?.guildId, e?.soundId, e?.volume]),
    };
}
var N = n(209932),
    C = n(807348),
    O = n(533491),
    R = n(734057),
    y = n(146587),
    L = n(701144);
function b(e) {
    let { playSound: t } = e;
    return (0, i.jsxs)(o.D, {
        title: "Risky Click",
        tag: "span",
        onClick: t,
        className: L.Ls,
        children: [
            (0, i.jsx)(d.VoiceNormalIcon, { size: "md", color: "currentColor", className: L.uA }),
            (0, i.jsx)("span", { children: "Unknown" }),
        ],
    });
}
function D(e) {
    let { soundId: t } = e,
        n = (0, l.bG)([N.A], () => N.A.getSoundById(t)),
        r = (0, E.t)({ location: "SoundboardMentionInline" }),
        { isPlaying: a, playSound: s } = S(n);
    return r
        ? null == n
            ? (0, i.jsx)(b, {})
            : (0, i.jsx)(v, { className: L.wg, isPlaying: a, playSound: s, sound: n })
        : null;
}
function v(e) {
    let { className: t, sound: n, playSound: r, isPlaying: a } = e,
        l = n?.emojiId != null || n?.emojiName != null,
        d = y.intl.formatToPlainString(y.t.tuMUJ2, { emojiName: n?.emojiName, soundName: n?.name });
    return (0, _.X)({ location: "SoundboardMentionInline" })
        ? (0, i.jsxs)(o.D, {
              "aria-label": d,
              tag: "span",
              onClick: r,
              className: s()(L.Ls, L.oR, { [L.he]: !0 === a }, t),
              children: [
                  l && (0, i.jsx)(u.A, { emojiId: n?.emojiId, emojiName: n?.emojiName, className: L.JS }),
                  (0, i.jsx)("span", { children: ` ${n?.name} ` }),
              ],
          })
        : null;
}
let P = function (e) {
    let { channelId: t, messageId: n, soundId: a, messageSounds: s, jumbo: o = !1 } = e,
        d = m.hH.useSetting(),
        u = (0, l.bG)([N.A], () => N.A.getSoundById(a), [a]),
        E = r.useMemo(() => (0, A.A)(t, n, a, s) ?? u, [t, n, a, s, u]),
        h = (0, l.bG)([R.A], () => R.A.getChannel(t)),
        I = (0, _.X)({ location: "SoundboardMention" }),
        p = r.useRef(null),
        { isPlaying: g, playSound: T } = S(E, h),
        y = r.useCallback(async () => {
            (await T()) && p.current?.addAnimation();
        }, [T]);
    return I
        ? null == E
            ? (0, i.jsx)(b, { playSound: y })
            : o && !d
              ? (0, i.jsx)(
                    O.Ay,
                    {
                        containerClassName: L.Ti,
                        className: L.UX,
                        sound: E,
                        channel: h,
                        onSelectItem: y,
                        isPlayingSoundOverride: g,
                        isSoundmoji: !0,
                        buttonOverlay: C.If.SOUNDMOJI,
                        tooltipClassName: L.YL,
                        tooltipContentClassName: L.R3,
                        tooltipOverride: (0, i.jsx)(f.WE, { sound: E }),
                        soundmojiVisualEffectRef: p,
                    },
                    `${E.soundId}`,
                )
              : (0, i.jsx)(c.m, {
                    "aria-label": E.name,
                    "data-pending-richtooltip-migration": !0,
                    __unsupportedReactNodeAsText: (0, i.jsx)(f.WE, { sound: E }),
                    position: "top",
                    delay: 500,
                    children: (0, i.jsx)("span", { children: (0, i.jsx)(v, { sound: E, playSound: y, isPlaying: g }) }),
                })
        : null;
};
