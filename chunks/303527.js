n.d(
    t,
    {},
    {
        A: function (e) {
            return function (t) {
                var n,
                    r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    a = r.width,
                    o = (a && e.matchPatterns[a]) || e.matchPatterns[e.defaultMatchWidth],
                    i = t.match(o);
                if (!i) return null;
                var u = i[0],
                    l = (a && e.parsePatterns[a]) || e.parsePatterns[e.defaultParseWidth],
                    s = Array.isArray(l)
                        ? (function (e, t) {
                              for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
                          })(l, function (e) {
                              return e.test(u);
                          })
                        : (function (e, t) {
                              for (var n in e) if (e.hasOwnProperty(n) && t(e[n])) return n;
                          })(l, function (e) {
                              return e.test(u);
                          });
                return (
                    (n = e.valueCallback ? e.valueCallback(s) : s),
                    { value: (n = r.valueCallback ? r.valueCallback(n) : n), rest: t.slice(u.length) }
                );
            };
        },
    },
);
