var n = r(542113),
    i = r(404555),
    a = r.n(i),
    o = {
        CASE_SENSITIVE_EQUAL: 7,
        EQUAL: 6,
        STARTS_WITH: 5,
        WORD_STARTS_WITH: 4,
        CONTAINS: 3,
        ACRONYM: 2,
        MATCHES: 1,
        NO_MATCH: 0,
    };
l.rankings = o;
var s = function (e, t) {
    return String(e.rankedValue).localeCompare(String(t.rankedValue));
};
function l(e, t, r) {
    void 0 === r && (r = {});
    var i = r,
        a = i.keys,
        l = i.threshold,
        c = void 0 === l ? o.MATCHES : l,
        f = i.baseSort,
        p = void 0 === f ? s : f,
        h = i.sorter;
    return (
        void 0 === h
            ? function (e) {
                  return e.sort(function (e, t) {
                      var r, n, i, a, o, s, l;
                      return (
                          (r = e),
                          (n = t),
                          (i = p),
                          (a = r.rank),
                          (o = r.keyIndex),
                          (s = n.rank),
                          (l = n.keyIndex),
                          a !== s ? (a > s ? -1 : 1) : o === l ? i(r, n) : o < l ? -1 : 1
                      );
                  });
              }
            : h
    )(
        e.reduce(function (e, i, s) {
            var l,
                f,
                p,
                h,
                m =
                    ((l = i),
                    (f = a),
                    (p = t),
                    (h = r),
                    f
                        ? (function (e, t) {
                              for (var r = [], i = 0, a = t.length; i < a; i++) {
                                  for (
                                      var o,
                                          s = t[i],
                                          l = "string" == typeof (o = s) ? d : (0, n.A)({}, d, o),
                                          u = (function (e, t) {
                                              var r;
                                              if (("object" == typeof t && (t = t.key), "function" == typeof t))
                                                  r = t(e);
                                              else if (null == e) r = null;
                                              else if (Object.hasOwnProperty.call(e, t)) r = e[t];
                                              else {
                                                  if (t.includes("."))
                                                      return (function (e, t) {
                                                          for (
                                                              var r = e.split("."), n = [t], i = 0, a = r.length;
                                                              i < a;
                                                              i++
                                                          ) {
                                                              for (
                                                                  var o = r[i], s = [], l = 0, u = n.length;
                                                                  l < u;
                                                                  l++
                                                              ) {
                                                                  var c = n[l];
                                                                  if (null != c)
                                                                      if (Object.hasOwnProperty.call(c, o)) {
                                                                          var d = c[o];
                                                                          null != d && s.push(d);
                                                                      } else "*" === o && (s = s.concat(c));
                                                              }
                                                              n = s;
                                                          }
                                                          if (Array.isArray(n[0])) {
                                                              var f = [];
                                                              return f.concat.apply(f, n);
                                                          }
                                                          return n;
                                                      })(t, e);
                                                  r = null;
                                              }
                                              return null == r ? [] : Array.isArray(r) ? r : [String(r)];
                                          })(e, s),
                                          c = 0,
                                          f = u.length;
                                      c < f;
                                      c++
                                  )
                                      r.push({ itemValue: u[c], attributes: l });
                              }
                              return r;
                          })(l, f).reduce(
                              function (e, t, r) {
                                  var n = e.rank,
                                      i = e.rankedValue,
                                      a = e.keyIndex,
                                      s = e.keyThreshold,
                                      l = t.itemValue,
                                      c = t.attributes,
                                      d = u(l, p, h),
                                      f = i,
                                      m = c.minRanking,
                                      g = c.maxRanking,
                                      y = c.threshold;
                                  return (
                                      d < m && d >= o.MATCHES ? (d = m) : d > g && (d = g),
                                      d > n && ((n = d), (a = r), (s = y), (f = l)),
                                      { rankedValue: f, rank: n, keyIndex: a, keyThreshold: s }
                                  );
                              },
                              { rankedValue: l, rank: o.NO_MATCH, keyIndex: -1, keyThreshold: h.threshold },
                          )
                        : { rankedValue: l, rank: u(l, p, h), keyIndex: -1, keyThreshold: h.threshold }),
                g = m.rank,
                y = m.keyThreshold;
            return (g >= (void 0 === y ? c : y) && e.push((0, n.A)({}, m, { item: i, index: s })), e);
        }, []),
    ).map(function (e) {
        return e.item;
    });
}
function u(e, t, r) {
    var n;
    return ((e = c(e, r)), (t = c(t, r)).length > e.length)
        ? o.NO_MATCH
        : e === t
          ? o.CASE_SENSITIVE_EQUAL
          : (e = e.toLowerCase()) === (t = t.toLowerCase())
            ? o.EQUAL
            : e.startsWith(t)
              ? o.STARTS_WITH
              : e.includes(" " + t)
                ? o.WORD_STARTS_WITH
                : e.includes(t)
                  ? o.CONTAINS
                  : 1 === t.length
                    ? o.NO_MATCH
                    : ((n = ""),
                        e.split(" ").forEach(function (e) {
                            e.split("-").forEach(function (e) {
                                n += e.substr(0, 1);
                            });
                        }),
                        n).includes(t)
                      ? o.ACRONYM
                      : (function (e, t) {
                            var r,
                                n,
                                i = 0,
                                a = 0;
                            function s(e, t, r) {
                                for (var n = r, a = t.length; n < a; n++) if (t[n] === e) return ((i += 1), n + 1);
                                return -1;
                            }
                            var l = s(t[0], e, 0);
                            if (l < 0) return o.NO_MATCH;
                            a = l;
                            for (var u = 1, c = t.length; u < c; u++)
                                if (!((a = s(t[u], e, a)) > -1)) return o.NO_MATCH;
                            return ((r = a - l), (n = i / t.length), o.MATCHES + (1 / r) * n);
                        })(e, t);
}
function c(e, t) {
    return ((e = "" + e), t.keepDiacritics || (e = a()(e)), e);
}
var d = { maxRanking: 1 / 0, minRanking: -1 / 0 };
r.d(t, {}, { Ht: l });
