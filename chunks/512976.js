var n = l(661095);
function i(e, t) {
    let l = t.schema.find((t) => t.key === e),
        i = t.secrets.find((t) => t.name === e);
    return null != i || l?.type === "secret"
        ? { kind: "secret", filled: i?.set === !0, def: l }
        : null == l
          ? null
          : { kind: "value", filled: null != (0, n.MQ)(t, l), def: l };
}
function a(e) {
    return [...new Set(e ?? [])];
}
function r(e) {
    return "secret" === e.kind || !0 === e.def.required;
}
l.d(
    t,
    {},
    {
        C3: function (e, t, l) {
            if (null == t) return 0;
            let n = a(e.keys).flatMap((e) => i(e, t) ?? []),
                s = n.filter(r);
            return s.length > 0
                ? s.filter((e) => !e.filled).length
                : l || 0 === (null == t ? [] : a(e.keys).filter((e) => i(e, t)?.filled === !1)).length
                  ? 0
                  : n.length;
        },
        CK: a,
        Fk: i,
        Nx: function (e, t) {
            let l = e.filter((e) => i(e, t)?.kind === "secret"),
                n = e.filter((e) => i(e, t)?.kind === "value");
            return { secretKeys: l, valueKeys: n, sectioned: l.length > 0 && n.length > 0 };
        },
        ZX: r,
        f8: function (e, t) {
            let l = a(e.keys);
            return l.length > 0 ? l : t.schema.map((e) => e.key);
        },
        xn: function (e, t) {
            if (null == t) return "button";
            let l = a(e.keys).flatMap((e) => i(e, t) ?? []);
            return 0 === l.length || l.length > 2 || l.some((e) => "secret" === e.kind) ? "button" : "inline";
        },
    },
);
