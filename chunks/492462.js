var n = r(948055),
    i = r(724039),
    a = r(389293);
function o(e, t) {
    return t.encode ? (t.strict ? n(e) : encodeURIComponent(e)) : e;
}
((t.qg = function (e, t) {
    var r = (function (e) {
            var t;
            switch (e.arrayFormat) {
                case "index":
                    return function (e, r, n) {
                        if (((t = /\[(\d*)\]$/.exec(e)), (e = e.replace(/\[\d*\]$/, "")), !t)) {
                            n[e] = r;
                            return;
                        }
                        (void 0 === n[e] && (n[e] = {}), (n[e][t[1]] = r));
                    };
                case "bracket":
                    return function (e, r, n) {
                        if (((t = /(\[\])$/.exec(e)), (e = e.replace(/\[\]$/, "")), t)) {
                            if (void 0 === n[e]) {
                                n[e] = [r];
                                return;
                            }
                        } else {
                            n[e] = r;
                            return;
                        }
                        n[e] = [].concat(n[e], r);
                    };
                default:
                    return function (e, t, r) {
                        if (void 0 === r[e]) {
                            r[e] = t;
                            return;
                        }
                        r[e] = [].concat(r[e], t);
                    };
            }
        })((t = i({ arrayFormat: "none" }, t))),
        n = Object.create(null);
    return "string" == typeof e && (e = e.trim().replace(/^(\?|#|&)/, ""))
        ? (e.split("&").forEach(function (e) {
              var t = e.replace(/\+/g, " ").split("="),
                  i = t.shift(),
                  o = t.length > 0 ? t.join("=") : void 0;
              ((o = void 0 === o ? null : a(o)), r(a(i), o, n));
          }),
          Object.keys(n)
              .sort()
              .reduce(function (e, t) {
                  var r = n[t];
                  return (
                      r && "object" == typeof r && !Array.isArray(r)
                          ? (e[t] = (function e(t) {
                                return Array.isArray(t)
                                    ? t.sort()
                                    : "object" == typeof t
                                      ? e(Object.keys(t))
                                            .sort(function (e, t) {
                                                return Number(e) - Number(t);
                                            })
                                            .map(function (e) {
                                                return t[e];
                                            })
                                      : t;
                            })(r))
                          : (e[t] = r),
                      e
                  );
              }, Object.create(null)))
        : n;
}),
    (t.As = function (e, t) {
        var r = (function (e) {
            switch (e.arrayFormat) {
                case "index":
                    return function (t, r, n) {
                        return null === r
                            ? [o(t, e), "[", n, "]"].join("")
                            : [o(t, e), "[", o(n, e), "]=", o(r, e)].join("");
                    };
                case "bracket":
                    return function (t, r) {
                        return null === r ? o(t, e) : [o(t, e), "[]=", o(r, e)].join("");
                    };
                default:
                    return function (t, r) {
                        return null === r ? o(t, e) : [o(t, e), "=", o(r, e)].join("");
                    };
            }
        })((t = i({ encode: !0, strict: !0, arrayFormat: "none" }, t)));
        return e
            ? Object.keys(e)
                  .sort()
                  .map(function (n) {
                      var i = e[n];
                      if (void 0 === i) return "";
                      if (null === i) return o(n, t);
                      if (Array.isArray(i)) {
                          var a = [];
                          return (
                              i.slice().forEach(function (e) {
                                  void 0 !== e && a.push(r(n, e, a.length));
                              }),
                              a.join("&")
                          );
                      }
                      return o(n, t) + "=" + o(i, t);
                  })
                  .filter(function (e) {
                      return e.length > 0;
                  })
                  .join("&")
            : "";
    }));
