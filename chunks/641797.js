var n = r(788409),
    i = r(589841),
    a = r(404312),
    o = Object.prototype.hasOwnProperty,
    s = {
        brackets: function (e) {
            return e + "[]";
        },
        comma: "comma",
        indices: function (e, t) {
            return e + "[" + t + "]";
        },
        repeat: function (e) {
            return e;
        },
    },
    l = Array.isArray,
    u = Array.prototype.push,
    c = function (e, t) {
        u.apply(e, l(t) ? t : [t]);
    },
    d = Date.prototype.toISOString,
    f = a.default,
    p = {
        addQueryPrefix: !1,
        allowDots: !1,
        allowEmptyArrays: !1,
        arrayFormat: "indices",
        charset: "utf-8",
        charsetSentinel: !1,
        commaRoundTrip: !1,
        delimiter: "&",
        encode: !0,
        encodeDotInKeys: !1,
        encoder: i.encode,
        encodeValuesOnly: !1,
        filter: void 0,
        format: f,
        formatter: a.formatters[f],
        indices: !1,
        serializeDate: function (e) {
            return d.call(e);
        },
        skipNulls: !1,
        strictNullHandling: !1,
    },
    h = {},
    m = function e(t, r, a, o, s, u, d, f, m, g, y, v, b, w, _, E, x, C) {
        for (var T, S, P = t, M = C, k = 0, A = !1; void 0 !== (M = M.get(h)) && !A;) {
            var R = M.get(t);
            if (((k += 1), void 0 !== R))
                if (R === k) throw RangeError("Cyclic object value");
                else A = !0;
            void 0 === M.get(h) && (k = 0);
        }
        if (
            ("function" == typeof g
                ? (P = g(r, P))
                : P instanceof Date
                  ? (P = b(P))
                  : "comma" === a &&
                    l(P) &&
                    (P = i.maybeMap(P, function (e) {
                        return e instanceof Date ? b(e) : e;
                    })),
            null === P)
        ) {
            if (u) return m && !E ? m(r, p.encoder, x, "key", w) : r;
            P = "";
        }
        if (
            "string" == typeof (T = P) ||
            "number" == typeof T ||
            "boolean" == typeof T ||
            "symbol" == typeof T ||
            "bigint" == typeof T ||
            i.isBuffer(P)
        )
            return m
                ? [_(E ? r : m(r, p.encoder, x, "key", w)) + "=" + _(m(P, p.encoder, x, "value", w))]
                : [_(r) + "=" + _(String(P))];
        var O = [];
        if (void 0 === P) return O;
        if ("comma" === a && l(P))
            (E && m && (P = i.maybeMap(P, m)), (S = [{ value: P.length > 0 ? P.join(",") || null : void 0 }]));
        else if (l(g)) S = g;
        else {
            var I = Object.keys(P);
            S = y ? I.sort(y) : I;
        }
        var D = f ? String(r).replace(/\./g, "%2E") : String(r),
            N = o && l(P) && 1 === P.length ? D + "[]" : D;
        if (s && l(P) && 0 === P.length) return N + "[]";
        for (var L = 0; L < S.length; ++L) {
            var F = S[L],
                j = "object" == typeof F && F && void 0 !== F.value ? F.value : P[F];
            if (!d || null !== j) {
                var B = v && f ? String(F).replace(/\./g, "%2E") : String(F),
                    $ = l(P) ? ("function" == typeof a ? a(N, B) : N) : N + (v ? "." + B : "[" + B + "]");
                C.set(t, k);
                var U = n();
                (U.set(h, C),
                    c(O, e(j, $, a, o, s, u, d, f, "comma" === a && E && l(P) ? null : m, g, y, v, b, w, _, E, x, U)));
            }
        }
        return O;
    },
    g = function (e) {
        if (!e) return p;
        if (void 0 !== e.allowEmptyArrays && "boolean" != typeof e.allowEmptyArrays)
            throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
        if (void 0 !== e.encodeDotInKeys && "boolean" != typeof e.encodeDotInKeys)
            throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
        if (null !== e.encoder && void 0 !== e.encoder && "function" != typeof e.encoder)
            throw TypeError("Encoder has to be a function.");
        var t,
            r = e.charset || p.charset;
        if (void 0 !== e.charset && "utf-8" !== e.charset && "iso-8859-1" !== e.charset)
            throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
        var n = a.default;
        if (void 0 !== e.format) {
            if (!o.call(a.formatters, e.format)) throw TypeError("Unknown format option provided.");
            n = e.format;
        }
        var i = a.formatters[n],
            u = p.filter;
        if (
            (("function" == typeof e.filter || l(e.filter)) && (u = e.filter),
            (t =
                e.arrayFormat in s
                    ? e.arrayFormat
                    : "indices" in e
                      ? e.indices
                          ? "indices"
                          : "repeat"
                      : p.arrayFormat),
            "commaRoundTrip" in e && "boolean" != typeof e.commaRoundTrip)
        )
            throw TypeError("`commaRoundTrip` must be a boolean, or absent");
        var c = void 0 === e.allowDots ? !0 === e.encodeDotInKeys || p.allowDots : !!e.allowDots;
        return {
            addQueryPrefix: "boolean" == typeof e.addQueryPrefix ? e.addQueryPrefix : p.addQueryPrefix,
            allowDots: c,
            allowEmptyArrays: "boolean" == typeof e.allowEmptyArrays ? !!e.allowEmptyArrays : p.allowEmptyArrays,
            arrayFormat: t,
            charset: r,
            charsetSentinel: "boolean" == typeof e.charsetSentinel ? e.charsetSentinel : p.charsetSentinel,
            commaRoundTrip: !!e.commaRoundTrip,
            delimiter: void 0 === e.delimiter ? p.delimiter : e.delimiter,
            encode: "boolean" == typeof e.encode ? e.encode : p.encode,
            encodeDotInKeys: "boolean" == typeof e.encodeDotInKeys ? e.encodeDotInKeys : p.encodeDotInKeys,
            encoder: "function" == typeof e.encoder ? e.encoder : p.encoder,
            encodeValuesOnly: "boolean" == typeof e.encodeValuesOnly ? e.encodeValuesOnly : p.encodeValuesOnly,
            filter: u,
            format: n,
            formatter: i,
            serializeDate: "function" == typeof e.serializeDate ? e.serializeDate : p.serializeDate,
            skipNulls: "boolean" == typeof e.skipNulls ? e.skipNulls : p.skipNulls,
            sort: "function" == typeof e.sort ? e.sort : null,
            strictNullHandling: "boolean" == typeof e.strictNullHandling ? e.strictNullHandling : p.strictNullHandling,
        };
    };
e.exports = function (e, t) {
    var r,
        i = e,
        a = g(t);
    "function" == typeof a.filter ? (i = (0, a.filter)("", i)) : l(a.filter) && (r = a.filter);
    var o = [];
    if ("object" != typeof i || null === i) return "";
    var u = s[a.arrayFormat],
        d = "comma" === u && a.commaRoundTrip;
    (r || (r = Object.keys(i)), a.sort && r.sort(a.sort));
    for (var f = n(), p = 0; p < r.length; ++p) {
        var h = r[p],
            y = i[h];
        (a.skipNulls && null === y) ||
            c(
                o,
                m(
                    y,
                    h,
                    u,
                    d,
                    a.allowEmptyArrays,
                    a.strictNullHandling,
                    a.skipNulls,
                    a.encodeDotInKeys,
                    a.encode ? a.encoder : null,
                    a.filter,
                    a.sort,
                    a.allowDots,
                    a.serializeDate,
                    a.format,
                    a.formatter,
                    a.encodeValuesOnly,
                    a.charset,
                    f,
                ),
            );
    }
    var v = o.join(a.delimiter),
        b = !0 === a.addQueryPrefix ? "?" : "";
    return (
        a.charsetSentinel && ("iso-8859-1" === a.charset ? (b += "utf8=%26%2310003%3B&") : (b += "utf8=%E2%9C%93&")),
        v.length > 0 ? b + v : ""
    );
};
