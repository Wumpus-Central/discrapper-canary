var i = n(271434);
((t.exports = function t(e, n, r) {
    if ((i(n) || ((r = n || r), (n = [])), (r = r || {}), e instanceof RegExp)) {
        var a,
            s,
            l = n,
            u = e.source.match(/\((?!\?)/g);
        if (u)
            for (var f = 0; f < u.length; f++)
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
        for (var p, d = n, g = r, m = [], v = 0; v < e.length; v++) m.push(t(e[v], d, g).source);
        return (((p = RegExp("(?:" + m.join("|") + ")", c(g))).keys = d), p);
    }
    return ((a = n), h(o(e, (s = r)), a, s));
}),
    (t.exports.parse = o),
    (t.exports.compile = function (t, e) {
        return s(o(t, e), e);
    }),
    (t.exports.tokensToFunction = s),
    (t.exports.tokensToRegExp = h));
var r = RegExp(
    "(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))",
    "g",
);
function o(t, e) {
    for (var n, i = [], o = 0, a = 0, s = "", c = (e && e.delimiter) || "/"; null != (n = r.exec(t));) {
        var h,
            u,
            f = n[0],
            p = n[1],
            d = n.index;
        if (((s += t.slice(a, d)), (a = d + f.length), p)) {
            s += p[1];
            continue;
        }
        var g = t[a],
            m = n[2],
            v = n[3],
            y = n[4],
            b = n[5],
            x = n[6],
            w = n[7];
        s && (i.push(s), (s = ""));
        var _ = null != m && null != g && g !== m,
            E = "+" === x || "*" === x,
            S = "?" === x || "*" === x,
            C = m || c,
            T = y || b,
            R = m || ("string" == typeof i[i.length - 1] ? i[i.length - 1] : "");
        i.push({
            name: v || o++,
            prefix: m || "",
            delimiter: C,
            optional: S,
            repeat: E,
            partial: _,
            asterisk: !!w,
            pattern: T
                ? T.replace(/([=!:$\/()])/g, "\\$1")
                : w
                  ? ".*"
                  : ((h = C),
                    !(u = R) || u.indexOf(h) > -1
                        ? "[^" + l(h) + "]+?"
                        : l(u) + "|(?:(?!" + l(u) + ")[^" + l(h) + "])+?"),
        });
    }
    return (a < t.length && (s += t.substr(a)), s && i.push(s), i);
}
function a(t) {
    return encodeURI(t).replace(/[\/?#]/g, function (t) {
        return "%" + t.charCodeAt(0).toString(16).toUpperCase();
    });
}
function s(t, e) {
    for (var n = Array(t.length), r = 0; r < t.length; r++)
        "object" == typeof t[r] && (n[r] = RegExp("^(?:" + t[r].pattern + ")$", c(e)));
    return function (e, r) {
        for (var o = "", s = e || {}, l = (r || {}).pretty ? a : encodeURIComponent, c = 0; c < t.length; c++) {
            var h,
                u = t[c];
            if ("string" == typeof u) {
                o += u;
                continue;
            }
            var f = s[u.name];
            if (null == f)
                if (u.optional) {
                    u.partial && (o += u.prefix);
                    continue;
                } else throw TypeError('Expected "' + u.name + '" to be defined');
            if (i(f)) {
                if (!u.repeat)
                    throw TypeError(
                        'Expected "' + u.name + '" to not repeat, but received `' + JSON.stringify(f) + "`",
                    );
                if (0 === f.length)
                    if (u.optional) continue;
                    else throw TypeError('Expected "' + u.name + '" to not be empty');
                for (var p = 0; p < f.length; p++) {
                    if (((h = l(f[p])), !n[c].test(h)))
                        throw TypeError(
                            'Expected all "' +
                                u.name +
                                '" to match "' +
                                u.pattern +
                                '", but received `' +
                                JSON.stringify(h) +
                                "`",
                        );
                    o += (0 === p ? u.prefix : u.delimiter) + h;
                }
                continue;
            }
            if (
                ((h = u.asterisk
                    ? encodeURI(f).replace(/[?#]/g, function (t) {
                          return "%" + t.charCodeAt(0).toString(16).toUpperCase();
                      })
                    : l(f)),
                !n[c].test(h))
            )
                throw TypeError('Expected "' + u.name + '" to match "' + u.pattern + '", but received "' + h + '"');
            o += u.prefix + h;
        }
        return o;
    };
}
function l(t) {
    return t.replace(/([.+*?=^!:${}()[\]|\/\\])/g, "\\$1");
}
function c(t) {
    return t && t.sensitive ? "" : "i";
}
function h(t, e, n) {
    i(e) || ((n = e || n), (e = []));
    for (var r, o = (n = n || {}).strict, a = !1 !== n.end, s = "", h = 0; h < t.length; h++) {
        var u = t[h];
        if ("string" == typeof u) s += l(u);
        else {
            var f = l(u.prefix),
                p = "(?:" + u.pattern + ")";
            (e.push(u),
                u.repeat && (p += "(?:" + f + p + ")*"),
                (s += p =
                    u.optional ? (u.partial ? f + "(" + p + ")?" : "(?:" + f + "(" + p + "))?") : f + "(" + p + ")"));
        }
    }
    var d = l(n.delimiter || "/"),
        g = s.slice(-d.length) === d;
    return (
        o || (s = (g ? s.slice(0, -d.length) : s) + "(?:" + d + "(?=$))?"),
        a ? (s += "$") : (s += o && g ? "" : "(?=" + d + "|$)"),
        ((r = RegExp("^" + s, c(n))).keys = e),
        r
    );
}
