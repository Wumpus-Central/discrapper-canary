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
    f = n(807348),
    m = n(458976),
    p = n(368309),
    g = n(797179),
    x = n(652215),
    S = n(682901);
let E = {
    [f.Cx.SEARCH]: s.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [f.Cx.DEFAULTS]: s.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [f.Cx.NITRO_PREMIUM]: s.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
    [f.Cx.GUILD]: s.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [f.Cx.FAVORITES]: s.A.SOUNDBOARD_FAVORITES_SECTION,
    [f.Cx.FREQUENTLY_USED]: s.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [f.Cx.TOP_SOUNDS]: s.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function y(e, t) {
    return [...e, E[t]];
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
                    shouldValidateSelectedSound: E,
                    suppressPlaySound: A,
                    shouldShowLockedSounds: C,
                    shouldIncludeNitroPremiumSounds: I,
                } = e,
                { analyticsLocations: b } = (0, a.Ay)(),
                { location: v } = (0, r.p)(),
                N = l.useMemo(() => ({ ...v, section: x.JJy.SOUNDBOARD_SOUND_PICKER }), [v]),
                k = (0, i.bG)([c.default], () => c.default.getCurrentUser()),
                T = (0, u.RQ)((e) => e.searchQuery),
                j = null != T && "" !== T,
                _ = l.useCallback(() => {
                    (n(),
                        (0, p.p)(b, {
                            upsellType: S.e.SOUND_PICKER_SOUND_CLICKED,
                            location: { ...N, object: x.ZSU.SOUNDBOARD_SOUND },
                        }));
                }, [n, b, N]),
                R = l.useCallback(
                    (e, n, l, i) => {
                        if ((0, h.LS)(e) && !I) return;
                        if ((0, m.do)(k, e)) {
                            null == s && _();
                            return;
                        }
                        if (null != s && !E) return s(e, l);
                        let r = (0, m.Ir)(k, e, t, !1);
                        if (null != s && E && r) s(e, l);
                        else if (!A && r && (0, m.Au)(t))
                            ((0, m.Ak)(e, t?.id ?? "", n, i),
                                j &&
                                    d.default.track(x.HAw.SEARCH_RESULT_SELECTED, {
                                        ...(0, o.v9)(),
                                        search_type: x.I4_.SOUNDBOARD,
                                        channel_id: t?.id,
                                        query: T,
                                        location_stack: n,
                                    }));
                        else {
                            if ((0, m.Ir)(k, e, t)) return;
                            C && _();
                        }
                    },
                    [A, k, t, C, j, T, s, E, I, _],
                ),
                P = l.useCallback(
                    (e, t) => {
                        switch (e.item.type) {
                            case f.uq.SOUND:
                                return R(e.item.sound, y(b, e.category), t?.shiftKey !== !0, e.item.index);
                            case f.uq.ADD_SOUND:
                                return (n(), (0, g.A)(e.item.guild.id));
                        }
                    },
                    [b, R, n],
                );
            return {
                analyticsLocations: b,
                analyticsLocation: N,
                currentUser: k,
                handleSelectItem: P,
                openPremiumUpsellForSound: _,
            };
        },
        M: y,
    },
);
