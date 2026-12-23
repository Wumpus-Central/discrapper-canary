var n = t(661095);
function r(e, l) {
    let t = l.schema.find((l) => l.key === e),
        r = l.secrets.find((l) => l.name === e);
    return null != r || t?.type === "secret"
        ? { kind: "secret", filled: r?.set === !0, def: t }
        : null == t
          ? null
          : { kind: "value", filled: null != (0, n.MQ)(l, t), def: t };
}
function i(e) {
    return [...new Set(e ?? [])];
}
function a(e) {
    return "secret" === e.kind || !0 === e.def.required;
}
t.d(
    l,
    {},
    {
        C3: function (e, l, t) {
            if (null == l) return 0;
            let n = i(e.keys).flatMap((e) => r(e, l) ?? []),
                s = n.filter(a);
            return s.length > 0
                ? s.filter((e) => !e.filled).length
                : t || 0 === (null == l ? [] : i(e.keys).filter((e) => r(e, l)?.filled === !1)).length
                  ? 0
                  : n.length;
        },
        CK: i,
        Fk: r,
        Nx: function (e, l) {
            let t = e.filter((e) => r(e, l)?.kind === "secret"),
                n = e.filter((e) => r(e, l)?.kind === "value");
            return { secretKeys: t, valueKeys: n, sectioned: t.length > 0 && n.length > 0 };
        },
        ZX: a,
        f8: function (e, l) {
            let t = i(e.keys);
            return t.length > 0 ? t : l.schema.map((e) => e.key);
        },
        xn: function (e, l) {
            if (null == l) return "button";
            let t = i(e.keys).flatMap((e) => r(e, l) ?? []);
            return 0 === t.length || t.length > 2 || t.some((e) => "secret" === e.kind) ? "button" : "inline";
        },
    },
);
