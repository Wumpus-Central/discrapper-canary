var i = n(271434);
((t.exports = function t(e, n, r) {
    if ((i(n) || ((r = n || r), (n = [])), (r = r || {}), e instanceof RegExp)) {
        var a,
            s,
            l = n,
            h = e.source.match(/\((?!\?)/g);
        if (h)
            for (var f = 0; f < h.length; f++)
                l.push({
                    name: f,
                    prefix: null,
                    delimiter: null,
                    optional: !1,
                    repeat: !1,
                    partial: !1,
                    asterisk: !1,
                    pattern: null,
                });
        return ((e.keys = l), e);
    }
    if (i(e)) {
        for (var d, p = n, g = r, m = [], v = 0; v < e.length; v++) m.push(t(e[v], p, g).source);
        return (((d = RegExp("(?:" + m.join("|") + ")", c(g))).keys = p), d);
    }
    return ((a = n), u(o(e, (s = r)), a, s));
}),
    (t.exports.parse = o),
    (t.exports.compile = function (t, e) {
        return s(o(t, e));
    }),
    (t.exports.tokensToFunction = s),
    (t.exports.tokensToRegExp = u));
var r = RegExp(
    "(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))",
    "g",
);
function o(t, e) {
    for (var n, i = [], o = 0, a = 0, s = "", c = (e && e.delimiter) || "/"; null != (n = r.exec(t));) {
        var u = n[0],
            h = n[1],
            f = n.index;
        if (((s += t.slice(a, f)), (a = f + u.length), h)) {
            s += h[1];
            continue;
        }
        var d = t[a],
            p = n[2],
            g = n[3],
            m = n[4],
            v = n[5],
            y = n[6],
            w = n[7];
        s && (i.push(s), (s = ""));
        var x = null != p && null != d && d !== p,
            b = "+" === y || "*" === y,
            _ = "?" === y || "*" === y,
            E = n[2] || c,
            T = m || v;
        i.push({
            name: g || o++,
            prefix: p || "",
            delimiter: E,
            optional: _,
            repeat: b,
            partial: x,
            asterisk: !!w,
            pattern: T ? T.replace(/([=!:$\/()])/g, "\\$1") : w ? ".*" : "[^" + l(E) + "]+?",
        });
    }
    return (a < t.length && (s += t.substr(a)), s && i.push(s), i);
}
function a(t) {
    return encodeURI(t).replace(/[\/?#]/g, function (t) {
        return "%" + t.charCodeAt(0).toString(16).toUpperCase();
    });
}
function s(t) {
    for (var e = Array(t.length), n = 0; n < t.length; n++)
        "object" == typeof t[n] && (e[n] = RegExp("^(?:" + t[n].pattern + ")$"));
    return function (n, r) {
        for (var o = "", s = n || {}, l = (r || {}).pretty ? a : encodeURIComponent, c = 0; c < t.length; c++) {
            var u,
                h = t[c];
            if ("string" == typeof h) {
                o += h;
                continue;
            }
            var f = s[h.name];
            if (null == f)
                if (h.optional) {
                    h.partial && (o += h.prefix);
                    continue;
                } else throw TypeError('Expected "' + h.name + '" to be defined');
            if (i(f)) {
                if (!h.repeat)
                    throw TypeError(
                        'Expected "' + h.name + '" to not repeat, but received `' + JSON.stringify(f) + "`",
                    );
                if (0 === f.length)
                    if (h.optional) continue;
                    else throw TypeError('Expected "' + h.name + '" to not be empty');
                for (var d = 0; d < f.length; d++) {
                    if (((u = l(f[d])), !e[c].test(u)))
                        throw TypeError(
                            'Expected all "' +
                                h.name +
                                '" to match "' +
                                h.pattern +
                                '", but received `' +
                                JSON.stringify(u) +
                                "`",
                        );
                    o += (0 === d ? h.prefix : h.delimiter) + u;
                }
                continue;
            }
            if (
                ((u = h.asterisk
                    ? encodeURI(f).replace(/[?#]/g, function (t) {
                          return "%" + t.charCodeAt(0).toString(16).toUpperCase();
                      })
                    : l(f)),
                !e[c].test(u))
            )
                throw TypeError('Expected "' + h.name + '" to match "' + h.pattern + '", but received "' + u + '"');
            o += h.prefix + u;
        }
        return o;
    };
}
function l(t) {
    return t.replace(/([.+*?=^!:${}()[\]|\/\\])/g, "\\$1");
}
function c(t) {
    return t.sensitive ? "" : "i";
}
function u(t, e, n) {
    i(e) || ((n = e || n), (e = []));
    for (var r, o = (n = n || {}).strict, a = !1 !== n.end, s = "", u = 0; u < t.length; u++) {
        var h = t[u];
        if ("string" == typeof h) s += l(h);
        else {
            var f = l(h.prefix),
                d = "(?:" + h.pattern + ")";
            (e.push(h),
                h.repeat && (d += "(?:" + f + d + ")*"),
                (s += d =
                    h.optional ? (h.partial ? f + "(" + d + ")?" : "(?:" + f + "(" + d + "))?") : f + "(" + d + ")"));
        }
    }
    var p = l(n.delimiter || "/"),
        g = s.slice(-p.length) === p;
    return (
        o || (s = (g ? s.slice(0, -p.length) : s) + "(?:" + p + "(?=$))?"),
        a ? (s += "$") : (s += o && g ? "" : "(?=" + p + "|$)"),
        ((r = RegExp("^" + s, c(n))).keys = e),
        r
    );
}
