var l,
    s = n(894279),
    a = n(500620),
    i = (((l = {}).STRING = "string"), (l.NUMBER = "number"), (l.MEDIA = "media"), l);
let r = { [s.P.TEXT]: ["string"], [s.P.NUMBER]: ["number"], [s.P.IMAGE]: ["media"], [s.P.DURATION]: ["number"] };
n.d(
    t,
    {},
    {
        J: function (e) {
            return function (t, n) {
                return (function e(t, n, l) {
                    let { data: i, applicationAssets: o, getApplicationAssetUrl: u } = l;
                    if (null == t) return null;
                    if (t.value_type === a.o.DATA) {
                        let a = i[t.value],
                            o = t.presentation_type;
                        return null != a && r[o]?.includes(a.type) && n.includes(a.type)
                            ? "playtime_hours" === t.value && "number" === a.type && o === s.P.DURATION
                                ? { type: a.type, value: Math.floor(60 * a.value * 6e4), presentationType: o }
                                : { ...a, presentationType: o }
                            : "fallback" in t && null != t.fallback
                              ? e(t.fallback, n, l)
                              : null;
                    }
                    if (t.value_type === a.o.CUSTOM_STRING)
                        return t.presentation_type === s.P.TEXT && n.includes("string")
                            ? { type: "string", value: t.value, presentationType: s.P.TEXT }
                            : null;
                    if (t.value_type === a.o.APPLICATION_ASSET) {
                        if (!n.includes("media")) return null;
                        let e = o.find((e) => e.key === t.value);
                        return null == e
                            ? null
                            : {
                                  type: "media",
                                  media: { url: u(e), width: e.metadata.width, height: e.metadata.height },
                                  presentationType: s.P.IMAGE,
                              };
                    }
                    return null;
                })(t, n, e);
            };
        },
        o: i,
    },
);
