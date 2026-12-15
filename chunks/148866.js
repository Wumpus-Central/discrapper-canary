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
    m = n(316747),
    p = n(21234),
    g = n(368309),
    x = n(797179),
    S = n(652215),
    E = n(682901);
let A = {
    [f.Cx.SEARCH]: s.A.SOUNDBOARD_SEARCH_RESULTS_SECTION,
    [f.Cx.DEFAULTS]: s.A.SOUNDBOARD_DEFAULT_SOUNDS_SECTION,
    [f.Cx.NITRO_PREMIUM]: s.A.SOUNDBOARD_NITRO_SOUNDS_SECTION,
    [f.Cx.GUILD]: s.A.SOUNDBOARD_GUILD_SOUNDS_SECTION,
    [f.Cx.FAVORITES]: s.A.SOUNDBOARD_FAVORITES_SECTION,
    [f.Cx.FREQUENTLY_USED]: s.A.SOUNDBOARD_FREQUENTLY_USED_SECTION,
    [f.Cx.TOP_SOUNDS]: s.A.SOUNDBOARD_TOP_SOUNDS_SECTION,
};
function y(e, t) {
    return [...e, A[t]];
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
                    shouldValidateSelectedSound: A,
                    suppressPlaySound: C,
                    shouldShowLockedSounds: I,
                    shouldIncludeNitroPremiumSounds: b,
                } = e,
                { analyticsLocations: N } = (0, a.Ay)(),
                { location: v } = (0, r.p)(),
                T = l.useMemo(() => ({ ...v, section: S.JJy.SOUNDBOARD_SOUND_PICKER }), [v]),
                k = (0, i.bG)([c.default], () => c.default.getCurrentUser()),
                _ = (0, u.RQ)((e) => e.searchQuery),
                j = null != _ && "" !== _,
                R = l.useCallback(() => {
                    (n(),
                        (0, g.p)(N, {
                            upsellType: E.e.SOUND_PICKER_SOUND_CLICKED,
                            location: { ...T, object: S.ZSU.SOUNDBOARD_SOUND },
                        }));
                }, [n, N, T]),
                O = l.useCallback(
                    (e, t, l) => {
                        (n(),
                            (0, p.af)({
                                source: p.ET.COLLECTION,
                                subtype: j ? p.TH.SEARCH_LOCKED_SOUND : p.TH.COLLECTION_LOCKED_SOUND,
                                sound: e,
                                analyticsLocations: t,
                                baseLocation: v,
                                sectionType: l,
                            }));
                    },
                    [n, j, v],
                ),
                P = l.useCallback(
                    (e, n, l, i) => {
                        let r = y(N, n);
                        if ((0, h.LS)(e) && !b) return;
                        if ((0, m.do)(k, e)) {
                            null == s && O(e, r, n);
                            return;
                        }
                        if (null != s && !A) return s(e, l);
                        let a = (0, m.Ir)(k, e, t, !1);
                        if (null != s && A && a) s(e, l);
                        else if (!C && a && (0, m.Au)(t))
                            ((0, m.Ak)(e, t?.id ?? "", r, i),
                                j &&
                                    d.default.track(S.HAw.SEARCH_RESULT_SELECTED, {
                                        ...(0, o.v9)(),
                                        search_type: S.I4_.SOUNDBOARD,
                                        channel_id: t?.id,
                                        query: _,
                                        location_stack: r,
                                    }));
                        else {
                            if ((0, m.Ir)(k, e, t)) return;
                            I && R();
                        }
                    },
                    [N, C, k, t, I, j, _, s, A, b, R, O],
                );
            return {
                analyticsLocations: N,
                analyticsLocation: T,
                currentUser: k,
                handleSelectItem: l.useCallback(
                    (e, t) => {
                        switch (e.item.type) {
                            case f.uq.SOUND:
                                return P(e.item.sound, e.category, t?.shiftKey !== !0, e.item.index);
                            case f.uq.ADD_SOUND:
                                return (n(), (0, x.A)(e.item.guild.id));
                        }
                    },
                    [P, n],
                ),
                openPremiumUpsellForSound: R,
            };
        },
        M: y,
    },
);
