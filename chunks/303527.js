n.d(
    t,
    {},
    {
        A: function (e) {
            return function (t) {
                var n,
                    r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    i = r.width,
                    a = (i && e.matchPatterns[i]) || e.matchPatterns[e.defaultMatchWidth],
                    o = t.match(a);
                if (!o) return null;
                var u = o[0],
                    s = (i && e.parsePatterns[i]) || e.parsePatterns[e.defaultParseWidth],
                    l = Array.isArray(s)
                        ? (function (e, t) {
                              for (var n = 0; n < e.length; n++) if (t(e[n])) return n;
                          })(s, function (e) {
                              return e.test(u);
                          })
                        : (function (e, t) {
                              for (var n in e) if (e.hasOwnProperty(n) && t(e[n])) return n;
                          })(s, function (e) {
                              return e.test(u);
                          });
                return (
                    (n = e.valueCallback ? e.valueCallback(l) : l),
                    { value: (n = r.valueCallback ? r.valueCallback(n) : n), rest: t.slice(u.length) }
                );
            };
        },
    },
);
