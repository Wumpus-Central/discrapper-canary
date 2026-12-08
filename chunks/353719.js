var i = n(271434);
((t.exports = function t(e, n, r) {
    if ((i(n) || ((r = n || r), (n = [])), (r = r || {}), e instanceof RegExp)) {
        var a,
            s,
            l = n,
            c = e.source.match(/\((?!\?)/g);
        if (c)
            for (var p = 0; p < c.length; p++)
                l.push({
                    name: p,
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
        for (var f, d = n, g = r, m = [], v = 0; v < e.length; v++) m.push(t(e[v], d, g).source);
        return (((f = RegExp("(?:" + m.join("|") + ")", u(g))).keys = d), f);
    }
    return ((a = n), h(o(e, (s = r)), a, s));
}),
    (t.exports.parse = o),
    (t.exports.compile = function (t, e) {
        return s(o(t, e));
    }),
    (t.exports.tokensToFunction = s),
    (t.exports.tokensToRegExp = h));
var r = RegExp(
    "(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))",
    "g",
);
function o(t, e) {
    for (var n, i = [], o = 0, a = 0, s = "", u = (e && e.delimiter) || "/"; null != (n = r.exec(t));) {
        var h = n[0],
            c = n[1],
            p = n.index;
        if (((s += t.slice(a, p)), (a = p + h.length), c)) {
            s += c[1];
            continue;
        }
        var f = t[a],
            d = n[2],
            g = n[3],
            m = n[4],
            v = n[5],
            y = n[6],
            b = n[7];
        s && (i.push(s), (s = ""));
        var x = null != d && null != f && f !== d,
            _ = "+" === y || "*" === y,
            w = "?" === y || "*" === y,
            E = n[2] || u,
            S = m || v;
        i.push({
            name: g || o++,
            prefix: d || "",
            delimiter: E,
            optional: w,
            repeat: _,
            partial: x,
            asterisk: !!b,
            pattern: S ? S.replace(/([=!:$\/()])/g, "\\$1") : b ? ".*" : "[^" + l(E) + "]+?",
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
        for (var o = "", s = n || {}, l = (r || {}).pretty ? a : encodeURIComponent, u = 0; u < t.length; u++) {
            var h,
                c = t[u];
            if ("string" == typeof c) {
                o += c;
                continue;
            }
            var p = s[c.name];
            if (null == p)
                if (c.optional) {
                    c.partial && (o += c.prefix);
                    continue;
                } else throw TypeError('Expected "' + c.name + '" to be defined');
            if (i(p)) {
                if (!c.repeat)
                    throw TypeError(
                        'Expected "' + c.name + '" to not repeat, but received `' + JSON.stringify(p) + "`",
                    );
                if (0 === p.length)
                    if (c.optional) continue;
                    else throw TypeError('Expected "' + c.name + '" to not be empty');
                for (var f = 0; f < p.length; f++) {
                    if (((h = l(p[f])), !e[u].test(h)))
                        throw TypeError(
                            'Expected all "' +
                                c.name +
                                '" to match "' +
                                c.pattern +
                                '", but received `' +
                                JSON.stringify(h) +
                                "`",
                        );
                    o += (0 === f ? c.prefix : c.delimiter) + h;
                }
                continue;
            }
            if (
                ((h = c.asterisk
                    ? encodeURI(p).replace(/[?#]/g, function (t) {
                          return "%" + t.charCodeAt(0).toString(16).toUpperCase();
                      })
                    : l(p)),
                !e[u].test(h))
            )
                throw TypeError('Expected "' + c.name + '" to match "' + c.pattern + '", but received "' + h + '"');
            o += c.prefix + h;
        }
        return o;
    };
}
function l(t) {
    return t.replace(/([.+*?=^!:${}()[\]|\/\\])/g, "\\$1");
}
function u(t) {
    return t.sensitive ? "" : "i";
}
function h(t, e, n) {
    i(e) || ((n = e || n), (e = []));
    for (var r, o = (n = n || {}).strict, a = !1 !== n.end, s = "", h = 0; h < t.length; h++) {
        var c = t[h];
        if ("string" == typeof c) s += l(c);
        else {
            var p = l(c.prefix),
                f = "(?:" + c.pattern + ")";
            (e.push(c),
                c.repeat && (f += "(?:" + p + f + ")*"),
                (s += f =
                    c.optional ? (c.partial ? p + "(" + f + ")?" : "(?:" + p + "(" + f + "))?") : p + "(" + f + ")"));
        }
    }
    var d = l(n.delimiter || "/"),
        g = s.slice(-d.length) === d;
    return (
        o || (s = (g ? s.slice(0, -d.length) : s) + "(?:" + d + "(?=$))?"),
        a ? (s += "$") : (s += o && g ? "" : "(?=" + d + "|$)"),
        ((r = RegExp("^" + s, u(n))).keys = e),
        r
    );
}
