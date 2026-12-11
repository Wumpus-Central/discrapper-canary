(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.FormatBuilder = void 0),
    (t.bindFormatValuesWithBuilder = o),
    (t.bindFormatValues = s));
let n = r(968534),
    i = r(533309);
t.FormatBuilder = class {
    constructor(e) {
        this.context = e;
    }
};
class a extends Error {
    constructor(e, t, r) {
        (super(`No value for variable '${e}' was provided for the localized message '${t}'`),
            (this.variableName = e),
            (this.originalMessage = t),
            (this.nodeType = r));
    }
}
function o(e) {
    var t;
    let {
        builder: r,
        originalMessage: l,
        nodes: u,
        locales: c,
        values: d,
        dataFormatters: f,
        formatConfig: h,
        currentPluralValue: p,
        keyPrefix: m,
    } = e;
    if (1 === u.length && "string" == typeof u[0]) return void r.pushLiteralText(u[0]);
    for (let e = 0; e < u.length; e++) {
        let g = u[e];
        if ("string" == typeof g) {
            r.pushLiteralText(g);
            continue;
        }
        let y = g[0];
        if (y === i.FormatJsNodeType.Pound) {
            if ("number" == typeof p) {
                let e = f.formatNumber(p);
                r.pushLiteralText(e);
            }
            continue;
        }
        let v = g[1];
        if (!(v in d) && "$" !== v[0]) throw new a(v, l, y);
        let b = d[v];
        switch (y) {
            case i.FormatJsNodeType.Argument:
                "object" == typeof b || "function" == typeof b ? r.pushObject(b) : r.pushLiteralText(String(b));
                break;
            case i.FormatJsNodeType.Date: {
                let e = g[2],
                    t = e in h.date ? h.date[e] : null != e ? (0, n.parseDateTimeSkeleton)(e) : void 0;
                r.pushLiteralText(f.formatDate(b, t));
                break;
            }
            case i.FormatJsNodeType.Time: {
                let e = g[2],
                    t = e in h.time ? h.time[e] : null != e ? (0, n.parseDateTimeSkeleton)(e) : void 0;
                r.pushLiteralText(f.formatTime(b, t));
                break;
            }
            case i.FormatJsNodeType.Number: {
                let e = g[2],
                    i =
                        e in h.number
                            ? h.number[e]
                            : null != e
                              ? (0, n.parseNumberSkeleton)((0, n.parseNumberSkeletonFromString)(e))
                              : void 0,
                    a = "number" != typeof b ? b : b * (null != (t = null == i ? void 0 : i.scale) ? t : 1);
                r.pushLiteralText(f.formatNumber(a, i));
                break;
            }
            case i.FormatJsNodeType.Tag: {
                let t = g[2],
                    n = g[3],
                    i = s({
                        Builder: r.constructor,
                        nodes: t,
                        locales: c,
                        dataFormatters: f,
                        formatConfig: h,
                        values: d,
                        currentPluralValue: p,
                        keyPrefix: `${m}.${e}`,
                    }),
                    a =
                        null != n
                            ? s({
                                  Builder: r.constructor,
                                  nodes: n,
                                  locales: c,
                                  dataFormatters: f,
                                  formatConfig: h,
                                  values: d,
                                  currentPluralValue: p,
                                  keyPrefix: `${m}.${e}-control`,
                              })
                            : [];
                if ("$" === v[0]) r.pushRichTextTag(v, i, a);
                else {
                    if ("function" != typeof b)
                        throw `expected a function type for a Tag formatting value, ${v}. got ${typeof b}: ${b}`;
                    let t = b(i, `${m}.${e}`);
                    for (let e of (t = Array.isArray(t) ? t : [t]))
                        "string" == typeof e ? r.pushLiteralText(e) : r.pushObject(e);
                }
                break;
            }
            case i.FormatJsNodeType.Select: {
                let t = g[2],
                    n = b in t ? t[b] : t.other;
                if (null == n)
                    throw `${b} is not a known option for select value ${v}. Valid options are ${Object.keys(t).join(", ")}`;
                o({
                    builder: r,
                    nodes: n,
                    locales: c,
                    dataFormatters: f,
                    formatConfig: h,
                    values: d,
                    keyPrefix: `${m}.${e}`,
                });
                break;
            }
            case i.FormatJsNodeType.Plural: {
                let t = g[2],
                    n = g[3],
                    i = g[4],
                    a = (() => {
                        var e;
                        let r = `=${b}`;
                        return r in t
                            ? t[r]
                            : null != (e = t[f.getPluralRules({ type: i }).select(b - (null != n ? n : 0))])
                              ? e
                              : t.other;
                    })();
                if (null == a)
                    throw `${b} is not a known option for plural value ${v}. Valid options are ${Object.keys(t).join(", ")}`;
                o({
                    builder: r,
                    nodes: a,
                    locales: c,
                    dataFormatters: f,
                    formatConfig: h,
                    values: d,
                    currentPluralValue: b - (null != n ? n : 0),
                    keyPrefix: `${m}.${e}`,
                });
            }
        }
    }
}
function s(e) {
    let {
            Builder: t,
            originalMessage: r,
            nodes: n,
            locales: i,
            dataFormatters: a,
            formatConfig: s,
            values: l,
            currentPluralValue: u,
            keyPrefix: c,
        } = e,
        d = new t({ keyPrefix: c });
    return (
        "string" == typeof n
            ? d.pushLiteralText(n)
            : o({
                  builder: d,
                  originalMessage: r,
                  nodes: n,
                  locales: i,
                  dataFormatters: a,
                  formatConfig: s,
                  values: l,
                  currentPluralValue: u,
                  keyPrefix: c,
              }),
        d.finish()
    );
}
