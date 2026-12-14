var l = n(323350),
    i = n(339200);
let r = new Set(["line", "blockQuote"]);
function s(e, t) {
    let n = i.VW.richValue(e),
        s = 0;
    function a(t) {
        return { highlightStart: i.VW.start(e, [t]), cutStart: t > 0 ? i.VW.end(e, [t - 1]) : i.VW.start(e, [t]) };
    }
    for (let u = 0; u < n.length; u++) {
        let c = n[u];
        if (u > 0) {
            if (s >= t) return a(u);
            s += 1;
        }
        if (!i.AS.isInTypes(c, r)) {
            if ((s += (0, l.IQ)(c, { mode: "raw", allowBlockQuotePrefix: !0 }).length) > t) return a(u);
            continue;
        }
        if ("blockQuote" === c.type && (s += 2) > t) return a(u);
        for (let n = 0; n < c.children.length; n++) {
            let r = c.children[n],
                a = [u, n];
            if (i.l5.isText(r)) {
                if (s + r.text.length > t) {
                    var o;
                    let e = t - s;
                    e > 0 && (o = r.text.charCodeAt(e - 1)) >= 55296 && o <= 56319 && (e -= 1);
                    let n = { path: a, offset: e };
                    return { highlightStart: n, cutStart: n };
                }
                s += r.text.length;
            } else {
                let o = (0, l.IQ)(r, { mode: "raw" }).length;
                if (s + o > t)
                    return {
                        highlightStart: i.VW.start(e, a),
                        cutStart: n > 0 ? i.VW.end(e, [u, n - 1]) : i.VW.start(e, a),
                    };
                s += o;
            }
        }
    }
    return null;
}
n.d(
    t,
    {},
    {
        V: function (e, t) {
            let n = s(e, t);
            return null == n ? null : { anchor: n.cutStart, focus: i.VW.end(e, []) };
        },
        W: function (e, t) {
            let n = s(e, t);
            return null == n ? null : { anchor: n.highlightStart, focus: i.VW.end(e, []) };
        },
    },
);
