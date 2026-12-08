var l = n(582128),
    i = n(855986),
    r = n(212245),
    s = n(793574),
    a = n(688810),
    o = n(607180),
    u = n(151271),
    c = n(287809),
    d = n(129230),
    h = n(942875),
    m = n(807348),
    f = n(458976),
    p = n(368309),
    g = n(797179),
    x = n(652215),
    S = n(682901);
let y = {
    [m.Cx.SEARCH]: s.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [m.Cx.DEFAULTS]: s.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [m.Cx.NITRO_PREMIUM]: s.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
    [m.Cx.GUILD]: s.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [m.Cx.FAVORITES]: s.A.SOUNDBOARD_FAVORITES_SECTION,
    [m.Cx.FREQUENTLY_USED]: s.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [m.Cx.TOP_SOUNDS]: s.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function E(e, t) {
    return [...e, y[t]];
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    onClose: n,
                    onSelect: s,
                    shouldValidateSelectedSound: y,
                    suppressPlaySound: C,
                    shouldShowLockedSounds: A,
                    shouldIncludeNitroPremiumSounds: I,
                } = e,
                { analyticsLocations: b } = (0, a.Ay)(),
                { location: N } = (0, r.p)(),
                v = l.useMemo(() => ({ ...N, section: x.JJy.SOUNDBOARD_SOUND_PICKER }), [N]),
                T = (0, i.bG)([c.default], () => c.default.getCurrentUser()),
                k = (0, u.RQ)((e) => e.searchQuery),
                j = null != k && "" !== k,
                _ = l.useCallback(() => {
                    (n(),
                        (0, p.p)(b, {
                            upsellType: S.e.SOUND_PICKER_SOUND_CLICKED,
                            location: { ...v, object: x.ZSU.SOUNDBOARD_SOUND },
                        }));
                }, [n, b, v]),
                R = l.useCallback(
                    (e, n, l, i) => {
                        if ((0, h.LS)(e) && !I) return;
                        if ((0, f.do)(T, e)) return void _();
                        if (null != s && !y) return s(e, l);
                        let r = (0, f.Ir)(T, e, t, !1);
                        if (null != s && y && r) s(e, l);
                        else if (!C && r && (0, f.Au)(t))
                            ((0, f.Ak)(e, t?.id ?? "", n, i),
                                j &&
                                    d.default.track(x.HAw.SEARCH_RESULT_SELECTED, {
                                        ...(0, o.v9)(),
                                        search_type: x.I4_.SOUNDBOARD,
                                        channel_id: t?.id,
                                        query: k,
                                        location_stack: n,
                                    }));
                        else {
                            if ((0, f.Ir)(T, e, t)) return;
                            A && _();
                        }
                    },
                    [C, T, t, A, j, k, s, y, I, _],
                ),
                w = l.useCallback(
                    (e, t) => {
                        switch (e.item.type) {
                            case m.uq.SOUND:
                                return R(e.item.sound, E(b, e.category), t?.shiftKey !== !0, e.item.index);
                            case m.uq.ADD_SOUND:
                                return (n(), (0, g.A)(e.item.guild.id));
                        }
                    },
                    [b, R, n],
                );
            return {
                analyticsLocations: b,
                analyticsLocation: v,
                currentUser: T,
                handleSelectItem: w,
                openPremiumUpsellForSound: _,
            };
        },
        M: E,
    },
);
