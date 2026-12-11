t.default = (function () {
    function e(e, t, r, n, i, a) {
        ((this.message = e),
            (this.expected = t),
            (this.found = r),
            (this.offset = n),
            (this.line = i),
            (this.column = a),
            (this.name = "SyntaxError"));
    }
    function t() {
        this.constructor = e;
    }
    return (
        (t.prototype = Error.prototype),
        (e.prototype = new t()),
        {
            SyntaxError: e,
            parse: function (t) {
                var r,
                    n,
                    i,
                    a,
                    o,
                    s = arguments.length > 1 ? arguments[1] : {},
                    l = {},
                    u = { start: en },
                    c = en,
                    d = function (e) {
                        var t,
                            r,
                            n,
                            i,
                            a,
                            o = "";
                        for (t = 0, n = e.length; t < n; t += 1)
                            for (r = 0, a = (i = e[t]).length; r < a; r += 1) o += i[r];
                        return o;
                    },
                    f = /^[^ \t\n\r,.+={}#]/,
                    h = { type: "class", value: "[^ \\t\\n\\r,.+={}#]", description: "[^ \\t\\n\\r,.+={}#]" },
                    p = { type: "literal", value: "{", description: '"{"' },
                    m = { type: "literal", value: ",", description: '","' },
                    g = { type: "literal", value: "}", description: '"}"' },
                    y = "number",
                    v = { type: "literal", value: "number", description: '"number"' },
                    b = "date",
                    _ = { type: "literal", value: "date", description: '"date"' },
                    w = "time",
                    E = { type: "literal", value: "time", description: '"time"' },
                    x = "plural",
                    T = { type: "literal", value: "plural", description: '"plural"' },
                    C = "selectordinal",
                    P = { type: "literal", value: "selectordinal", description: '"selectordinal"' },
                    S = "select",
                    k = { type: "literal", value: "select", description: '"select"' },
                    A = { type: "literal", value: "=", description: '"="' },
                    M = "offset:",
                    R = { type: "literal", value: "offset:", description: '"offset:"' },
                    O = { type: "other", description: "whitespace" },
                    I = /^[ \t\n\r]/,
                    D = { type: "class", value: "[ \\t\\n\\r]", description: "[ \\t\\n\\r]" },
                    L = { type: "other", description: "optionalWhitespace" },
                    N = /^[0-9]/,
                    F = { type: "class", value: "[0-9]", description: "[0-9]" },
                    j = /^[0-9a-f]/i,
                    V = { type: "class", value: "[0-9a-f]i", description: "[0-9a-f]i" },
                    B = { type: "literal", value: "0", description: '"0"' },
                    U = /^[1-9]/,
                    $ = { type: "class", value: "[1-9]", description: "[1-9]" },
                    W = /^[^{}\\\0-\x1F \t\n\r]/,
                    H = {
                        type: "class",
                        value: "[^{}\\\\\\0-\\x1F\x7f \\t\\n\\r]",
                        description: "[^{}\\\\\\0-\\x1F\x7f \\t\\n\\r]",
                    },
                    z = { type: "literal", value: "\\\\", description: '"\\\\\\\\"' },
                    K = { type: "literal", value: "\\#", description: '"\\\\#"' },
                    G = { type: "literal", value: "\\{", description: '"\\\\{"' },
                    Y = { type: "literal", value: "\\}", description: '"\\\\}"' },
                    q = { type: "literal", value: "\\u", description: '"\\\\u"' },
                    X = 0,
                    J = 0,
                    Z = { line: 1, column: 1, seenCR: !1 },
                    Q = 0,
                    ee = [],
                    et = 0;
                if ("startRule" in s) {
                    if (!(s.startRule in u)) throw Error("Can't start parsing from rule \"" + s.startRule + '".');
                    c = u[s.startRule];
                }
                function er(e) {
                    X < Q || (X > Q && ((Q = X), (ee = [])), ee.push(e));
                }
                function en() {
                    return ei();
                }
                function ei() {
                    var e, t;
                    for (e = [], t = ea(); t !== l;) (e.push(t), (t = ea()));
                    return (e !== l && (e = { type: "messageFormatPattern", elements: e }), e);
                }
                function ea() {
                    var e, r;
                    return (
                        (r = (function () {
                            var e, r, n, i, a, o;
                            if (
                                ((e = X),
                                (r = []),
                                (n = X),
                                (i = eu()) !== l && (a = ep()) !== l && (o = eu()) !== l
                                    ? (n = i = [i, a, o])
                                    : ((X = n), (n = l)),
                                n !== l)
                            )
                                for (; n !== l;)
                                    (r.push(n),
                                        (n = X),
                                        (i = eu()) !== l && (a = ep()) !== l && (o = eu()) !== l
                                            ? (n = i = [i, a, o])
                                            : ((X = n), (n = l)));
                            else r = l;
                            return (
                                r !== l && (r = d(r)),
                                (e = r) === l && ((e = X), (r = el()) !== l && (r = t.substring(e, X)), (e = r)),
                                e
                            );
                        })()) !== l && (r = { type: "messageTextElement", value: r }),
                        (e = r) === l &&
                            (e = (function () {
                                var e, r, n, i, a, o, s, u, c, d, A, M, R, O, I, D;
                                if (
                                    ((e = X),
                                    123 === t.charCodeAt(X) ? ((r = "{"), X++) : ((r = l), 0 === et && er(p)),
                                    r !== l)
                                )
                                    if (eu() !== l)
                                        if (
                                            (n = (function () {
                                                var e, r, n;
                                                if ((e = ef()) === l) {
                                                    if (
                                                        ((e = X),
                                                        (r = []),
                                                        f.test(t.charAt(X))
                                                            ? ((n = t.charAt(X)), X++)
                                                            : ((n = l), 0 === et && er(h)),
                                                        n !== l)
                                                    )
                                                        for (; n !== l;)
                                                            (r.push(n),
                                                                f.test(t.charAt(X))
                                                                    ? ((n = t.charAt(X)), X++)
                                                                    : ((n = l), 0 === et && er(h)));
                                                    else r = l;
                                                    (r !== l && (r = t.substring(e, X)), (e = r));
                                                }
                                                return e;
                                            })()) !== l
                                        )
                                            if (eu() !== l) {
                                                if (
                                                    ((i = X),
                                                    44 === t.charCodeAt(X)
                                                        ? ((a = ","), X++)
                                                        : ((a = l), 0 === et && er(m)),
                                                    a !== l &&
                                                    (o = eu()) !== l &&
                                                    (((d = X),
                                                    t.substr(X, 6) === y
                                                        ? ((A = y), (X += 6))
                                                        : ((A = l), 0 === et && er(v)),
                                                    A === l &&
                                                        (t.substr(X, 4) === b
                                                            ? ((A = b), (X += 4))
                                                            : ((A = l), 0 === et && er(_)),
                                                        A === l &&
                                                            (t.substr(X, 4) === w
                                                                ? ((A = w), (X += 4))
                                                                : ((A = l), 0 === et && er(E)))),
                                                    A !== l &&
                                                        eu() !== l &&
                                                        ((M = X),
                                                        44 === t.charCodeAt(X)
                                                            ? ((R = ","), X++)
                                                            : ((R = l), 0 === et && er(m)),
                                                        R !== l && (O = eu()) !== l && (I = ep()) !== l
                                                            ? (M = R = [R, O, I])
                                                            : ((X = M), (M = l)),
                                                        M === l && (M = null),
                                                        M !== l))
                                                        ? (d = A = { type: A + "Format", style: (D = M) && D[2] })
                                                        : ((X = d), (d = l)),
                                                    (c = d) === l &&
                                                        (c = (function () {
                                                            var e, r, n, i;
                                                            return (
                                                                ((e = X),
                                                                t.substr(X, 6) === x
                                                                    ? ((r = x), (X += 6))
                                                                    : ((r = l), 0 === et && er(T)),
                                                                r !== l &&
                                                                    eu() !== l &&
                                                                    (44 === t.charCodeAt(X)
                                                                        ? ((n = ","), X++)
                                                                        : ((n = l), 0 === et && er(m)),
                                                                    n !== l && eu() !== l && (i = es()) !== l))
                                                                    ? (e = r =
                                                                          {
                                                                              type: i.type,
                                                                              ordinal: !1,
                                                                              offset: i.offset || 0,
                                                                              options: i.options,
                                                                          })
                                                                    : ((X = e), (e = l)),
                                                                e
                                                            );
                                                        })()) === l &&
                                                        (c = (function () {
                                                            var e, r, n, i;
                                                            return (
                                                                ((e = X),
                                                                t.substr(X, 13) === C
                                                                    ? ((r = C), (X += 13))
                                                                    : ((r = l), 0 === et && er(P)),
                                                                r !== l &&
                                                                    eu() !== l &&
                                                                    (44 === t.charCodeAt(X)
                                                                        ? ((n = ","), X++)
                                                                        : ((n = l), 0 === et && er(m)),
                                                                    n !== l && eu() !== l && (i = es()) !== l))
                                                                    ? (e = r =
                                                                          {
                                                                              type: i.type,
                                                                              ordinal: !0,
                                                                              offset: i.offset || 0,
                                                                              options: i.options,
                                                                          })
                                                                    : ((X = e), (e = l)),
                                                                e
                                                            );
                                                        })()) === l &&
                                                        (c = (function () {
                                                            var e, r, n, i, a;
                                                            if (
                                                                ((e = X),
                                                                t.substr(X, 6) === S
                                                                    ? ((r = S), (X += 6))
                                                                    : ((r = l), 0 === et && er(k)),
                                                                r !== l)
                                                            )
                                                                if (eu() !== l)
                                                                    if (
                                                                        (44 === t.charCodeAt(X)
                                                                            ? ((n = ","), X++)
                                                                            : ((n = l), 0 === et && er(m)),
                                                                        n !== l)
                                                                    )
                                                                        if (eu() !== l) {
                                                                            if (((i = []), (a = eo()) !== l))
                                                                                for (; a !== l;)
                                                                                    (i.push(a), (a = eo()));
                                                                            else i = l;
                                                                            i !== l
                                                                                ? (e = r =
                                                                                      {
                                                                                          type: "selectFormat",
                                                                                          options: i,
                                                                                      })
                                                                                : ((X = e), (e = l));
                                                                        } else ((X = e), (e = l));
                                                                    else ((X = e), (e = l));
                                                                else ((X = e), (e = l));
                                                            else ((X = e), (e = l));
                                                            return e;
                                                        })()),
                                                    (s = c) !== l)
                                                        ? (i = a = [a, o, s])
                                                        : ((X = i), (i = l)),
                                                    i === l && (i = null),
                                                    i !== l)
                                                )
                                                    (a = eu()) !== l &&
                                                    (125 === t.charCodeAt(X)
                                                        ? ((o = "}"), X++)
                                                        : ((o = l), 0 === et && er(g)),
                                                    o !== l)
                                                        ? (e = r =
                                                              {
                                                                  type: "argumentElement",
                                                                  id: n,
                                                                  format: (u = i) && u[2],
                                                              })
                                                        : ((X = e), (e = l));
                                                else ((X = e), (e = l));
                                            } else ((X = e), (e = l));
                                        else ((X = e), (e = l));
                                    else ((X = e), (e = l));
                                else ((X = e), (e = l));
                                return e;
                            })()),
                        e
                    );
                }
                function eo() {
                    var e, r, n, i, a, o, s, u, c;
                    return (
                        ((e = X),
                        eu() !== l &&
                            ((o = X),
                            (s = X),
                            61 === t.charCodeAt(X) ? ((u = "="), X++) : ((u = l), 0 === et && er(A)),
                            u !== l && (c = ef()) !== l ? (s = u = [u, c]) : ((X = s), (s = l)),
                            s !== l && (s = t.substring(o, X)),
                            (o = s) === l && (o = ep()),
                            (r = o) !== l &&
                                eu() !== l &&
                                (123 === t.charCodeAt(X) ? ((n = "{"), X++) : ((n = l), 0 === et && er(p)),
                                n !== l &&
                                    eu() !== l &&
                                    (i = ei()) !== l &&
                                    eu() !== l &&
                                    (125 === t.charCodeAt(X) ? ((a = "}"), X++) : ((a = l), 0 === et && er(g)),
                                    a !== l))))
                            ? (e = { type: "optionalFormatPattern", selector: r, value: i })
                            : ((X = e), (e = l)),
                        e
                    );
                }
                function es() {
                    var e, r, n, i, a, o, s;
                    if (
                        ((e = X),
                        ((a = X),
                        t.substr(X, 7) === M ? ((o = M), (X += 7)) : ((o = l), 0 === et && er(R)),
                        o !== l && eu() !== l && (s = ef()) !== l)
                            ? (a = o = s)
                            : ((X = a), (a = l)),
                        (r = a) === l && (r = null),
                        r !== l)
                    )
                        if (eu() !== l) {
                            if (((n = []), (i = eo()) !== l)) for (; i !== l;) (n.push(i), (i = eo()));
                            else n = l;
                            n !== l ? (e = r = { type: "pluralFormat", offset: r, options: n }) : ((X = e), (e = l));
                        } else ((X = e), (e = l));
                    else ((X = e), (e = l));
                    return e;
                }
                function el() {
                    var e, r;
                    if (
                        (et++,
                        (e = []),
                        I.test(t.charAt(X)) ? ((r = t.charAt(X)), X++) : ((r = l), 0 === et && er(D)),
                        r !== l)
                    )
                        for (; r !== l;)
                            (e.push(r), I.test(t.charAt(X)) ? ((r = t.charAt(X)), X++) : ((r = l), 0 === et && er(D)));
                    else e = l;
                    return (et--, e === l && ((r = l), 0 === et && er(O)), e);
                }
                function eu() {
                    var e, r, n;
                    for (et++, e = X, r = [], n = el(); n !== l;) (r.push(n), (n = el()));
                    return (
                        r !== l && (r = t.substring(e, X)), (e = r), et--, e === l && ((r = l), 0 === et && er(L)), e
                    );
                }
                function ec() {
                    var e;
                    return (N.test(t.charAt(X)) ? ((e = t.charAt(X)), X++) : ((e = l), 0 === et && er(F)), e);
                }
                function ed() {
                    var e;
                    return (j.test(t.charAt(X)) ? ((e = t.charAt(X)), X++) : ((e = l), 0 === et && er(V)), e);
                }
                function ef() {
                    var e, r, n, i, a;
                    if ((48 === t.charCodeAt(X) ? ((e = "0"), X++) : ((e = l), 0 === et && er(B)), e === l)) {
                        if (
                            ((e = X),
                            (r = X),
                            U.test(t.charAt(X)) ? ((n = t.charAt(X)), X++) : ((n = l), 0 === et && er($)),
                            n !== l)
                        ) {
                            for (i = [], a = ec(); a !== l;) (i.push(a), (a = ec()));
                            i !== l ? (r = n = [n, i]) : ((X = r), (r = l));
                        } else ((X = r), (r = l));
                        (r !== l && (r = t.substring(e, X)), (e = r));
                    }
                    return (e !== l && (e = parseInt(e, 10)), e);
                }
                function eh() {
                    var e, r, n, i, a, o, s, u;
                    return (
                        W.test(t.charAt(X)) ? ((e = t.charAt(X)), X++) : ((e = l), 0 === et && er(H)),
                        e === l &&
                            ((e = X),
                            "\\\\" === t.substr(X, 2) ? ((r = "\\\\"), (X += 2)) : ((r = l), 0 === et && er(z)),
                            r !== l && (r = "\\"),
                            (e = r) === l &&
                                ((e = X),
                                "\\#" === t.substr(X, 2) ? ((r = "\\#"), (X += 2)) : ((r = l), 0 === et && er(K)),
                                r !== l && (r = "\\#"),
                                (e = r) === l &&
                                    ((e = X),
                                    "\\{" === t.substr(X, 2) ? ((r = "\\{"), (X += 2)) : ((r = l), 0 === et && er(G)),
                                    r !== l && (r = "{"),
                                    (e = r) === l))) &&
                            ((e = X),
                            "\\}" === t.substr(X, 2) ? ((r = "\\}"), (X += 2)) : ((r = l), 0 === et && er(Y)),
                            r !== l && (r = "}"),
                            (e = r) === l) &&
                            (((e = X),
                            "\\u" === t.substr(X, 2) ? ((r = "\\u"), (X += 2)) : ((r = l), 0 === et && er(q)),
                            r !== l &&
                                ((n = X),
                                (i = X),
                                (a = ed()) !== l && (o = ed()) !== l && (s = ed()) !== l && (u = ed()) !== l
                                    ? (i = a = [a, o, s, u])
                                    : ((X = i), (i = l)),
                                i !== l && (i = t.substring(n, X)),
                                (n = i) !== l))
                                ? (e = r = String.fromCharCode(parseInt(n, 16)))
                                : ((X = e), (e = l))),
                        e
                    );
                }
                function ep() {
                    var e, t;
                    if (((e = []), (t = eh()) !== l)) for (; t !== l;) (e.push(t), (t = eh()));
                    else e = l;
                    return (e !== l && (e = e.join("")), e);
                }
                if ((o = c()) !== l && X === t.length) return o;
                throw (
                    o !== l && X < t.length && er({ type: "end", description: "end of input" }),
                    (r = ee),
                    (i = (function (e) {
                        if (J !== e) {
                            J > e && ((J = 0), (Z = { line: 1, column: 1, seenCR: !1 }));
                            var r,
                                n,
                                i = Z;
                            for (r = J; r < e; r++)
                                "\n" === (n = t.charAt(r))
                                    ? (!i.seenCR && i.line++, (i.column = 1), (i.seenCR = !1))
                                    : "\r" === n || "\u2028" === n || "\u2029" === n
                                      ? (i.line++, (i.column = 1), (i.seenCR = !0))
                                      : (i.column++, (i.seenCR = !1));
                            J = e;
                        }
                        return Z;
                    })((n = Q))),
                    (a = n < t.length ? t.charAt(n) : null),
                    null !== r &&
                        (function (e) {
                            var t = 1;
                            for (
                                e.sort(function (e, t) {
                                    return e.description < t.description ? -1 : +(e.description > t.description);
                                });
                                t < e.length;
                            )
                                e[t - 1] === e[t] ? e.splice(t, 1) : t++;
                        })(r),
                    new e(
                        (function (e, t) {
                            var r,
                                n = Array(e.length);
                            for (r = 0; r < e.length; r++) n[r] = e[r].description;
                            return (
                                "Expected " +
                                (e.length > 1 ? n.slice(0, -1).join(", ") + " or " + n[e.length - 1] : n[0]) +
                                " but " +
                                (t
                                    ? '"' +
                                      (function (e) {
                                          function t(e) {
                                              return e.charCodeAt(0).toString(16).toUpperCase();
                                          }
                                          return e
                                              .replace(/\\/g, "\\\\")
                                              .replace(/"/g, '\\"')
                                              .replace(/\x08/g, "\\b")
                                              .replace(/\t/g, "\\t")
                                              .replace(/\n/g, "\\n")
                                              .replace(/\f/g, "\\f")
                                              .replace(/\r/g, "\\r")
                                              .replace(/[\x00-\x07\x0B\x0E\x0F]/g, function (e) {
                                                  return "\\x0" + t(e);
                                              })
                                              .replace(/[\x10-\x1F\x80-\xFF]/g, function (e) {
                                                  return "\\x" + t(e);
                                              })
                                              .replace(/[\u0180-\u0FFF]/g, function (e) {
                                                  return "\\u0" + t(e);
                                              })
                                              .replace(/[\u1080-\uFFFF]/g, function (e) {
                                                  return "\\u" + t(e);
                                              });
                                      })(t) +
                                      '"'
                                    : "end of input") +
                                " found."
                            );
                        })(r, a),
                        r,
                        a,
                        n,
                        i.line,
                        i.column,
                    )
                );
            },
        }
    );
})();
