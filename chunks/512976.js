var n = l(661095);
function r(e, t) {
    let l = t.schema.find((t) => t.key === e),
        r = t.secrets.find((t) => t.name === e);
    return null != r || l?.type === "secret"
        ? { kind: "secret", filled: r?.set === !0, def: l }
        : null == l
          ? null
          : { kind: "value", filled: null != (0, n.MQ)(t, l), def: l };
}
function i(e) {
    return [...new Set(e ?? [])];
}
function a(e) {
    return "secret" === e.kind || !0 === e.def.required;
}
l.d(
    t,
    {},
    {
        C3: function (e, t, l) {
            if (null == t) return 0;
            let n = i(e.keys).flatMap((e) => r(e, t) ?? []),
                s = n.filter(a);
            return s.length > 0
                ? s.filter((e) => !e.filled).length
                : l || 0 === (null == t ? [] : i(e.keys).filter((e) => r(e, t)?.filled === !1)).length
                  ? 0
                  : n.length;
        },
        CK: i,
        Fk: r,
        Nx: function (e, t) {
            let l = e.filter((e) => r(e, t)?.kind === "secret"),
                n = e.filter((e) => r(e, t)?.kind === "value");
            return { secretKeys: l, valueKeys: n, sectioned: l.length > 0 && n.length > 0 };
        },
        ZX: a,
        f8: function (e, t) {
            let l = i(e.keys);
            return l.length > 0 ? l : t.schema.map((e) => e.key);
        },
        xn: function (e, t) {
            if (null == t) return "button";
            let l = i(e.keys).flatMap((e) => r(e, t) ?? []);
            return 0 === l.length || l.length > 2 || l.some((e) => "secret" === e.kind) ? "button" : "inline";
        },
    },
);
