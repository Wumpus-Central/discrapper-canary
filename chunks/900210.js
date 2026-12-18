var l,
    i = n(855986),
    s = n(73153),
    r = (((l = {}).HOVER = "HOVER"), (l.EXTERNAL = "EXTERNAL"), (l.RANDOM = "RANDOM"), l);
let o = {},
    a = {},
    c = {};
function u(e, t) {
    let n = null != t.id ? t.id : t.name;
    return `${e}:${n}`;
}
class d extends i.Ay.Store {
    static displayName = "BurstReactionEffectsStore";
    getReactionPickerAnimation(e, t, n) {
        return o[`${e}:${t}:${n ?? ""}`];
    }
    getEffectForEmojiId(e, t, n) {
        let l = u(t, n);
        return a[e]?.[l];
    }
}
let m = new d(s.h, {
    BURST_REACTION_EFFECT_CLEAR: function (e) {
        let { channelId: t, messageId: n, emoji: l } = e,
            i = u(n, l);
        delete a[t]?.[i];
    },
    BURST_REACTION_EFFECT_PLAY: function (e) {
        let { channelId: t, messageId: n, emoji: l, key: i } = e,
            s = u(n, l);
        if (
            (function (e, t) {
                let n;
                switch (e) {
                    case "HOVER":
                        n = "HOVER";
                        break;
                    case "RANDOM":
                        n = "RANDOM";
                        break;
                    default:
                        n = "EXTERNAL";
                }
                let l = Object.fromEntries(
                    Object.entries(a[t] ?? {}).filter((e) => {
                        let [, t] = e;
                        return t === n;
                    }),
                );
                if (Object.keys(l).length >= 5 && "EXTERNAL" === e) {
                    for (let e in l)
                        if (null == c[t] || null == c[t][e]) {
                            (delete a[t][e], delete l[e]);
                            break;
                        }
                }
                return Object.keys(l).length;
            })(i, t) >= 5
        )
            return;
        let r = a[t] ?? {},
            o = (c[t] ?? {})[s],
            d = r[s];
        ("HOVER" !== i || null == d) &&
            ("HOVER" === d &&
                "EXTERNAL" === i &&
                null != o &&
                ("function" == typeof o.destroy && o.destroy(), delete c[t]?.[s], (d = void 0)),
            null == d && (null != a[t] ? (a[t][s] = i) : (a[t] = { [s]: i })));
    },
    BURST_REACTION_ANIMATION_ADD: function (e) {
        let { channelId: t, messageId: n, emoji: l, animation: i } = e,
            s = u(n, l);
        (null == c[t] && (c[t] = {}), (c[t][s] = i));
    },
    BURST_REACTION_PICKER_ANIMATION_ADD: function (e) {
        let { messageId: t, emojiName: n, emojiId: l, startPosition: i } = e;
        o[`${t}:${n}:${l ?? ""}`] = i;
    },
    BURST_REACTION_PICKER_ANIMATION_CLEAR: function (e) {
        let { messageId: t, emojiName: n, emojiId: l } = e;
        delete o[`${t}:${n}:${l ?? ""}`];
    },
});
n.d(t, {}, { A: m, W: r });
