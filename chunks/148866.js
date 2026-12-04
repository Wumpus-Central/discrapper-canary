var l = n(582128),
    i = n(855986),
    r = n(212245),
    s = n(793574),
    a = n(688810),
    o = n(151271),
    u = n(287809),
    c = n(129230),
    d = n(942875),
    h = n(807348),
    m = n(458976),
    f = n(49714),
    p = n(797179),
    g = n(652215),
    x = n(682901);
let S = {
    [h.Cx.SEARCH]: s.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [h.Cx.DEFAULTS]: s.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [h.Cx.NITRO_PREMIUM]: s.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
    [h.Cx.GUILD]: s.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [h.Cx.FAVORITES]: s.A.SOUNDBOARD_FAVORITES_SECTION,
    [h.Cx.FREQUENTLY_USED]: s.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [h.Cx.TOP_SOUNDS]: s.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function E(e, t) {
    return [...e, S[t]];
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
                    shouldValidateSelectedSound: S,
                    suppressPlaySound: y,
                    shouldShowLockedSounds: C,
                    shouldIncludeNitroPremiumSounds: A,
                } = e,
                { analyticsLocations: I } = (0, a.Ay)(),
                { location: b } = (0, r.p)(),
                N = l.useMemo(() => ({ ...b, section: g.JJy.SOUNDBOARD_SOUND_PICKER }), [b]),
                v = (0, i.bG)([u.default], () => u.default.getCurrentUser()),
                T = (0, o.RQ)((e) => e.searchQuery),
                k = null != T && "" !== T,
                j = l.useCallback(() => {
                    (n(),
                        (0, f.p)(I, {
                            upsellType: x.e.SOUND_PICKER_SOUND_CLICKED,
                            location: { ...N, object: g.ZSU.SOUNDBOARD_SOUND },
                        }));
                }, [n, I, N]),
                _ = l.useCallback(
                    (e, n, l, i) => {
                        if ((0, d.LS)(e) && !A) return;
                        if ((0, d.LS)(e) && !e.available) return void j();
                        if (null != s && !S) return s(e, l);
                        let r = (0, m.Ir)(v, e, t, !1);
                        if (null != s && S && r) s(e, l);
                        else if (!y && r && (0, m.Au)(t))
                            ((0, m.Ak)(e, t?.id ?? "", n, i),
                                k &&
                                    c.default.track(g.HAw.SEARCH_RESULT_SELECTED, {
                                        search_type: g.I4_.SOUNDBOARD,
                                        channel_id: t?.id,
                                        query: T,
                                        location_stack: n,
                                    }));
                        else {
                            if ((0, m.Ir)(v, e, t)) return;
                            C && j();
                        }
                    },
                    [y, v, t, C, k, T, s, S, A, j],
                ),
                R = l.useCallback(
                    (e, t) => {
                        switch (e.item.type) {
                            case h.uq.SOUND:
                                return _(e.item.sound, E(I, e.category), t?.shiftKey !== !0, e.item.index);
                            case h.uq.ADD_SOUND:
                                return (n(), (0, p.A)(e.item.guild.id));
                        }
                    },
                    [I, _, n],
                );
            return {
                analyticsLocations: I,
                analyticsLocation: N,
                currentUser: v,
                handleSelectItem: R,
                openPremiumUpsellForSound: j,
            };
        },
        M: E,
    },
);
