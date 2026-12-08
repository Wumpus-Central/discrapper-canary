var i = n(621466),
    l = n(807348),
    s = n(832628),
    r = n(129230),
    o = n(415078),
    a = n(652215),
    c = n(732139);
function u(e) {
    return "detail" in e && 0 === e.detail ? "keyboard" : "pointer";
}
n.d(
    t,
    {},
    {
        Pk: function (e) {
            switch (e) {
                case l.Cx.FAVORITES:
                    return "favorites";
                case l.Cx.FREQUENTLY_USED:
                    return "recent";
                case l.Cx.GUILD:
                    return "guild";
                case l.Cx.DEFAULTS:
                    return "soundboard_default";
                case l.Cx.TOP_SOUNDS:
                    return "top_sounds";
                case l.Cx.NITRO_PREMIUM:
                    return "nitro_premium";
                default:
                    return "search";
            }
        },
        V$: function (e) {
            switch (e) {
                case s.Z2.FAVORITE:
                    return "favorites";
                case s.Z2.RECENT:
                    return "recent";
                case s.Z2.GUILD:
                case s.Z2.EMPTY_GUILD_UPSELL:
                    return "guild";
                case s.Z2.PACK:
                    return "pack";
                default:
                    return e.toLowerCase();
            }
        },
        m_: function (e) {
            switch (e) {
                case c.s.FAVORITES:
                    return "favorites";
                case c.s.RECENT:
                    return "recent";
                case c.s.TOP_GUILD_EMOJI:
                    return "top_guild";
                case c.s.GUILD:
                    return "guild";
                case c.s.PACK:
                    return "pack";
                case c.s.UNICODE:
                    return "standard";
                default:
                    return e.toLowerCase();
            }
        },
        sj: function (e) {
            let {
                location: t,
                tab: n,
                collapsed: i,
                section: l,
                sectionIndex: s,
                source: o,
                guildId: c = null,
                stickerPackId: u = null,
                numExpressions: d,
            } = e;
            r.default.track(a.HAw.EXPRESSION_PICKER_CATEGORY_COLLAPSE_TOGGLED, {
                location: t,
                tab: n,
                collapsed: i,
                guild_id: c,
                sticker_pack_id: u,
                num_expressions: d,
                section: l,
                section_index: s,
                source: o,
            });
        },
        t_: function (e, t) {
            let {
                location: n,
                tab: i,
                section: l,
                categoryIndex: s,
                numCategories: o,
                guildId: c = null,
                stickerPackId: d = null,
                numExpressions: m,
            } = t;
            r.default.track(a.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                location: n,
                tab: i,
                guild_id: c,
                sticker_pack_id: d,
                num_expressions: m,
                section: l,
                category_index: s,
                num_categories: o,
                num_visible_categories: (function (e) {
                    let t = e.closest('[role="list"]'),
                        n = t?.parentElement;
                    if (null == t || null == n) return null;
                    let { top: i, bottom: l } = n.getBoundingClientRect(),
                        s = 0;
                    for (let e of t.querySelectorAll('[role="listitem"]')) {
                        let t = e.getBoundingClientRect();
                        0 !== t.height && t.top >= i - 1 && t.bottom <= l + 1 && (s += 1);
                    }
                    return s;
                })(e.currentTarget),
                input_method: u(e),
            });
        },
        zs: function (e) {
            if ("keyboard" === u(e)) return "keyboard";
            let t = (0, i.vq)(e.target, Element) ? e.target : null;
            return t?.closest(`[${o.Q}]`) != null ? "preview" : "header";
        },
    },
);
