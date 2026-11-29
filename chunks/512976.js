var n = t(661095);
function a(e, l) {
    let t = l.schema.find((l) => l.key === e),
        a = l.secrets.find((l) => l.name === e);
    return null != a || t?.type === "secret"
        ? { kind: "secret", filled: a?.set === !0, def: t }
        : null == t
          ? null
          : { kind: "value", filled: null != (0, n.De)(l, t), def: t };
}
function r(e) {
    return [...new Set(e ?? [])];
}
function i(e) {
    return "secret" === e.kind || (!0 === e.def.required && !0 !== e.def.per_server);
}
t.d(
    l,
    {},
    {
        C3: function (e, l, t) {
            if (null == l) return 0;
            let n = r(e.keys).flatMap((e) => a(e, l) ?? []),
                s = n.filter(i);
            return s.length > 0
                ? s.filter((e) => !e.filled).length
                : t || 0 === (null == l ? [] : r(e.keys).filter((e) => a(e, l)?.filled === !1)).length
                  ? 0
                  : n.length;
        },
        CK: r,
        Fk: a,
        Nx: function (e, l) {
            let t = e.filter((e) => a(e, l)?.kind === "secret"),
                n = e.filter((e) => a(e, l)?.kind === "value");
            return { secretKeys: t, valueKeys: n, sectioned: t.length > 0 && n.length > 0 };
        },
        ZX: i,
        f8: function (e, l) {
            let t = r(e.keys);
            return t.length > 0 ? t : l.schema.map((e) => e.key);
        },
        xn: function (e, l) {
            if (null == l) return "button";
            let t = r(e.keys).flatMap((e) => a(e, l) ?? []);
            return 0 === t.length || t.length > 2 || t.some((e) => "secret" === e.kind) ? "button" : "inline";
        },
    },
);
