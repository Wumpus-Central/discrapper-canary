n(321073);
var l = n(155718),
    r = n(721768),
    i = n(861382),
    a = n(300541),
    o = n(31717),
    u = n(522602),
    s = n(408018),
    c = n(323350),
    f = n(339200),
    p = n(551483);
let d = /([\p{L}\p{N}\p{sc=Deva}\p{sc=Thai}_-]+):/gu;
function h(e) {
    let t = f.VW.richValue(e)[0];
    return null == t || "applicationCommand" !== t.type ? null : [t, p.Xg];
}
function m(e) {
    let t = h(e),
        n = [],
        l = t?.[0].children;
    if (null != l) for (let e of l) f.AS.isType(e, "applicationCommandOption") && n.push(e.optionName);
    return n;
}
function g(e, t, n, r) {
    let i = n.children.map((n) => {
        if (t.type === l.n4.ATTACHMENT) {
            let e = u.A.getUpload(r, t.name, o.C.SlashCommand);
            if (null != e) return { type: "text", text: e.filename ?? "" };
        }
        if (f.l5.isText(n)) return { type: "text", text: n.text };
        if (f.VW.isVoid(e, n)) {
            let e = (0, s.QR)(n);
            if (null != e) return e;
        }
        return { type: "text", text: (0, c.IQ)(n, { mode: "raw" }) };
    });
    if (t.type !== l.n4.STRING) {
        for (; i.length > 0 && "text" === i[0].type && "" === i[0].text.trim();) i.shift();
        for (; i.length > 0 && "text" === i[i.length - 1].type && "" === i[i.length - 1].text.trim();) i.pop();
    }
    return i;
}
n.d(
    t,
    {},
    {
        FV: g,
        M3: function (e) {
            if (null == e.selection) return null;
            let t =
                f.VW.above(e, { at: e.selection.focus, match: (e) => f.AS.isType(e, "applicationCommandOption") }) ??
                null;
            return null != t || f.ZF.isCollapsed(e.selection)
                ? t
                : (f.VW.above(e, {
                      at: e.selection.anchor,
                      match: (e) => f.AS.isType(e, "applicationCommandOption"),
                  }) ?? null);
        },
        O7: m,
        SQ: function (e, t, n) {
            let l = {};
            if (null == t.options) return {};
            let r = h(e),
                i = Object.fromEntries(t.options.map((e) => [e.name, e])),
                a = r?.[0].children;
            if (null != a) {
                for (let t of a)
                    if (f.AS.isType(t, "applicationCommandOption")) {
                        let r = i[t.optionName];
                        null != r && (l[t.optionName] = g(e, r, t, n));
                    }
            }
            return l;
        },
        cd: function (e, t, n, l, i) {
            if (null == e.options) return {};
            let o = Object.fromEntries(
                e.options.map((e) => [
                    e.name,
                    a.J({ option: e, content: l[e.name] ?? null, guildId: t, channelId: n, allowEmptyValues: i }),
                ]),
            );
            return (r._y(n, o), o);
        },
        ke: function (e, t, n, l, o) {
            let [u] = l,
                s = i.A.getActiveCommand(n),
                c = s?.options?.find((e) => e.name === u.optionName);
            if (null == c) return;
            let f = g(e, c, u, n),
                p = a.J({ option: c, content: f, guildId: t, channelId: n, allowEmptyValues: o });
            return (r.H2(n, { [u.optionName]: { lastValidationResult: p } }), p);
        },
        n$: h,
        pY: function (e, t) {
            if (null == t.options || 0 === t.options.length) return [];
            let n = f.VW.richValue(e),
                l = [],
                r = new Set(m(e)),
                i = {},
                a = new Set();
            for (let e of t.options) ((i[e.displayName] = e), r.has(e.name) || a.add(e.displayName));
            let o = null;
            for (let t = 0; t < n.length; t++) {
                let r = n[t];
                if ("line" === r.type || "applicationCommand" === r.type)
                    for (let u = 0; u < r.children.length; u++) {
                        let s,
                            p = r.children[u],
                            h = [t, u];
                        if (f.AS.isType(p, "applicationCommandOption")) {
                            null != o &&
                                ((o.valueRange.focus = f.VW.before(e, h) ?? f.VW.start(e, [])),
                                (o.text = (0, c.WO)(n, { mode: "raw", range: o.valueRange }).trim()),
                                l.push(o),
                                (o = null));
                            continue;
                        }
                        if (f.l5.isText(p))
                            for (d.lastIndex = 0; null != (s = d.exec(p.text));) {
                                if (0 !== s.index && null == p.text.charAt(s.index - 1).match(/(\t|\s)/)) continue;
                                let e = s[1];
                                if (!a.has(e)) continue;
                                a.delete(e);
                                let t = i[e];
                                if (null == t) continue;
                                let r = { path: h, offset: s.index },
                                    u = { path: h, offset: r.offset + s[0].length },
                                    f = { path: h, offset: u.offset },
                                    d = {
                                        name: t.name,
                                        displayName: t.displayName,
                                        type: t.type,
                                        keyRange: { anchor: r, focus: u },
                                        valueRange: { anchor: f, focus: f },
                                        text: "",
                                    };
                                (null != o &&
                                    ((o.valueRange.focus = d.keyRange.anchor),
                                    (o.text = (0, c.WO)(n, { mode: "raw", range: o.valueRange }).trim()),
                                    l.push(o)),
                                    (o = d));
                            }
                    }
            }
            return (
                null != o &&
                    ((o.valueRange.focus = f.VW.end(e, [])),
                    (o.text = (0, c.WO)(n, { mode: "raw", range: o.valueRange }).trim()),
                    l.push(o)),
                l
            );
        },
    },
);
