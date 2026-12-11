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
    h = {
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
    p = {},
    m = function e(t, r, a, o, s, u, d, f, m, g, y, v, b, _, w, E, x, T) {
        for (var C, P, S = t, k = T, A = 0, M = !1; void 0 !== (k = k.get(p)) && !M;) {
            var R = k.get(t);
            if (((A += 1), void 0 !== R))
                if (R === A) throw RangeError("Cyclic object value");
                else M = !0;
            void 0 === k.get(p) && (A = 0);
        }
        if (
            ("function" == typeof g
                ? (S = g(r, S))
                : S instanceof Date
                  ? (S = b(S))
                  : "comma" === a &&
                    l(S) &&
                    (S = i.maybeMap(S, function (e) {
                        return e instanceof Date ? b(e) : e;
                    })),
            null === S)
        ) {
            if (u) return m && !E ? m(r, h.encoder, x, "key", _) : r;
            S = "";
        }
        if (
            "string" == typeof (C = S) ||
            "number" == typeof C ||
            "boolean" == typeof C ||
            "symbol" == typeof C ||
            "bigint" == typeof C ||
            i.isBuffer(S)
        )
            return m
                ? [w(E ? r : m(r, h.encoder, x, "key", _)) + "=" + w(m(S, h.encoder, x, "value", _))]
                : [w(r) + "=" + w(String(S))];
        var O = [];
        if (void 0 === S) return O;
        if ("comma" === a && l(S))
            (E && m && (S = i.maybeMap(S, m)), (P = [{ value: S.length > 0 ? S.join(",") || null : void 0 }]));
        else if (l(g)) P = g;
        else {
            var I = Object.keys(S);
            P = y ? I.sort(y) : I;
        }
        var D = f ? String(r).replace(/\./g, "%2E") : String(r),
            L = o && l(S) && 1 === S.length ? D + "[]" : D;
        if (s && l(S) && 0 === S.length) return L + "[]";
        for (var N = 0; N < P.length; ++N) {
            var F = P[N],
                j = "object" == typeof F && F && void 0 !== F.value ? F.value : S[F];
            if (!d || null !== j) {
                var V = v && f ? String(F).replace(/\./g, "%2E") : String(F),
                    B = l(S) ? ("function" == typeof a ? a(L, V) : L) : L + (v ? "." + V : "[" + V + "]");
                T.set(t, A);
                var U = n();
                (U.set(p, T),
                    c(O, e(j, B, a, o, s, u, d, f, "comma" === a && E && l(S) ? null : m, g, y, v, b, _, w, E, x, U)));
            }
        }
        return O;
    },
    g = function (e) {
        if (!e) return h;
        if (void 0 !== e.allowEmptyArrays && "boolean" != typeof e.allowEmptyArrays)
            throw TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
        if (void 0 !== e.encodeDotInKeys && "boolean" != typeof e.encodeDotInKeys)
            throw TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
        if (null !== e.encoder && void 0 !== e.encoder && "function" != typeof e.encoder)
            throw TypeError("Encoder has to be a function.");
        var t,
            r = e.charset || h.charset;
        if (void 0 !== e.charset && "utf-8" !== e.charset && "iso-8859-1" !== e.charset)
            throw TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
        var n = a.default;
        if (void 0 !== e.format) {
            if (!o.call(a.formatters, e.format)) throw TypeError("Unknown format option provided.");
            n = e.format;
        }
        var i = a.formatters[n],
            u = h.filter;
        if (
            (("function" == typeof e.filter || l(e.filter)) && (u = e.filter),
            (t =
                e.arrayFormat in s
                    ? e.arrayFormat
                    : "indices" in e
                      ? e.indices
                          ? "indices"
                          : "repeat"
                      : h.arrayFormat),
            "commaRoundTrip" in e && "boolean" != typeof e.commaRoundTrip)
        )
            throw TypeError("`commaRoundTrip` must be a boolean, or absent");
        var c = void 0 === e.allowDots ? !0 === e.encodeDotInKeys || h.allowDots : !!e.allowDots;
        return {
            addQueryPrefix: "boolean" == typeof e.addQueryPrefix ? e.addQueryPrefix : h.addQueryPrefix,
            allowDots: c,
            allowEmptyArrays: "boolean" == typeof e.allowEmptyArrays ? !!e.allowEmptyArrays : h.allowEmptyArrays,
            arrayFormat: t,
            charset: r,
            charsetSentinel: "boolean" == typeof e.charsetSentinel ? e.charsetSentinel : h.charsetSentinel,
            commaRoundTrip: !!e.commaRoundTrip,
            delimiter: void 0 === e.delimiter ? h.delimiter : e.delimiter,
            encode: "boolean" == typeof e.encode ? e.encode : h.encode,
            encodeDotInKeys: "boolean" == typeof e.encodeDotInKeys ? e.encodeDotInKeys : h.encodeDotInKeys,
            encoder: "function" == typeof e.encoder ? e.encoder : h.encoder,
            encodeValuesOnly: "boolean" == typeof e.encodeValuesOnly ? e.encodeValuesOnly : h.encodeValuesOnly,
            filter: u,
            format: n,
            formatter: i,
            serializeDate: "function" == typeof e.serializeDate ? e.serializeDate : h.serializeDate,
            skipNulls: "boolean" == typeof e.skipNulls ? e.skipNulls : h.skipNulls,
            sort: "function" == typeof e.sort ? e.sort : null,
            strictNullHandling: "boolean" == typeof e.strictNullHandling ? e.strictNullHandling : h.strictNullHandling,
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
    for (var f = n(), h = 0; h < r.length; ++h) {
        var p = r[h],
            y = i[p];
        (a.skipNulls && null === y) ||
            c(
                o,
                m(
                    y,
                    p,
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
