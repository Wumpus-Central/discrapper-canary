var i = n(811315),
    r = n.n(i),
    a = n(76573);
let s = { emojis: [], typingSuggestion: a.gm.UNSPECIFIED, animation: a.pR.UNSPECIFIED };
function l(e) {
    return r()(e, s) ? null : e;
}
function o(e) {
    return 3 === e.length;
}
function d(e) {
    return {
        emojis: e.emojis.map((e) => (null != e.id ? { custom_emoji_id: e.id } : { unicode_emoji: e.name })),
        animation: e.animation,
        typing_suggestion: e.typingSuggestion,
    };
}
n.d(
    t,
    {},
    {
        El: d,
        FX: s,
        PX: function (e, t) {
            let n = null != e ? l(e) : null,
                i = null != t ? l(t) : null;
            return null == n || null == i ? null == n && null == i : r()(d(n), d(i));
        },
        Zc: function (e) {
            return o(e.emojis) ? e.animation : a.pR.UNSPECIFIED;
        },
        aj: function (e) {
            return e.map((e) => e?.id ?? e?.name ?? "").join(":");
        },
        cE: function (e) {
            return null == e
                ? null
                : {
                      emojis: (e.emojis ?? []).map((e) =>
                          null != e.custom_emoji_id
                              ? { id: e.custom_emoji_id, name: "", animated: e.animated ?? !1 }
                              : { name: e.unicode_emoji ?? "" },
                      ),
                      typingSuggestion: e.typing_suggestion ?? a.gm.UNSPECIFIED,
                      animation: e.animation ?? a.pR.UNSPECIFIED,
                  };
        },
        lq: function (e) {
            return {
                id: e.id ?? void 0,
                name:
                    null == e.id && null != e.optionallyDiverseSequence && "" !== e.optionallyDiverseSequence
                        ? e.optionallyDiverseSequence
                        : (e.name ?? ""),
                animated: e.animated,
            };
        },
        qn: l,
        zM: o,
    },
);
