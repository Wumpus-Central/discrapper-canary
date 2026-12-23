var n = t(661095),
    r = t(512976),
    i = t(215380),
    a = t(146587);
function s(e) {
    return e.length > 2 ? a.intl.formatToPlainString(i.default.GCBZ4y, { count: e.length }) : e.join(", ");
}
t.d(
    l,
    {},
    {
        OF: function (e) {
            let l = e?.trim() ?? "";
            return "" === l
                ? a.intl.string(i.default.AP0svk)
                : a.intl.formatToPlainString(i.default.x1ppJb, { name: l });
        },
        eX: s,
        hI: function (e, l) {
            return a.intl.formatToPlainString(i.default.fsStRX, { label: e, error: l });
        },
        q9: function (e, l) {
            if ("number" !== e.type || void 0 === l) return null;
            let t = (0, n.Ui)(e, l);
            return null === t
                ? null
                : "number" != typeof t
                  ? { kind: "invalid" }
                  : null != e.min && t < e.min
                    ? { kind: "min", min: e.min }
                    : null != e.max && t > e.max
                      ? { kind: "max", max: e.max }
                      : null;
        },
        ue: function (e, l, t) {
            return e.flatMap((e) => {
                let i = (0, r.Fk)(e, l);
                if (null == i) return [];
                if ("secret" === i.kind) {
                    let l = i.filled || "" !== (t.secrets[e] ?? "").trim();
                    return [{ key: e, label: i.def?.label ?? e, filled: l, needed: !l }];
                }
                let { def: a } = i,
                    s = t.values[e],
                    u = void 0 === s ? void 0 : (0, n.Ui)(a, s),
                    o = void 0 === u ? (0, n.MQ)(l, a) : u,
                    d = null != o && "" !== o;
                return [{ key: e, label: a.label, filled: d, needed: (0, r.ZX)(i) && !d }];
            });
        },
        xM: function (e) {
            let l = e.filter((e) => e.needed);
            return 0 === l.length
                ? e.length > 0 && e.every((e) => e.filled)
                    ? a.intl.string(i.default["7dCuuy"])
                    : null
                : e.some((e) => e.filled)
                  ? a.intl.formatToPlainString(i.default.LqdG9C, { items: s(l.map((e) => e.label)) })
                  : e.length > 1
                    ? a.intl.string(i.default.t5po6q)
                    : null;
        },
    },
);
