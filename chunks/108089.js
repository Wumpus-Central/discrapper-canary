function l(e) {
    if (0 === e) return 0;
    let t = Math.floor(Math.log10(e));
    for (; 10 ** t > e;) t--;
    for (; 10 ** (t + 1) <= e;) t++;
    return t;
}
n.d(
    t,
    {},
    {
        e: function (e) {
            let t = (function (e) {
                    let t = new Intl.NumberFormat(e, { useGrouping: !1 }),
                        n = new Map();
                    for (let e = 0; e <= 9; e++) n.set(t.format(e), String(e));
                    return n;
                })(e),
                n = new Intl.NumberFormat(e, { notation: "compact", compactDisplay: "short" }),
                s = new Map();
            return {
                format(e) {
                    var a;
                    let i, r;
                    if (0 === e || !Number.isFinite(e)) return n.format(e);
                    let o = l(Math.abs(e)),
                        c =
                            o >= 0
                                ? (function (e) {
                                      let l = s.get(e);
                                      if (void 0 === l) {
                                          let a = 10 ** e,
                                              i = (function (e, t) {
                                                  let n = "";
                                                  for (let l of e)
                                                      "integer" === l.type || "fraction" === l.type
                                                          ? (n += (function (e, t) {
                                                                let n = "";
                                                                for (let l of e) n += t.get(l) ?? l;
                                                                return n;
                                                            })(l.value, t))
                                                          : "decimal" === l.type && (n += ".");
                                                  return Number(n);
                                              })(n.formatToParts(a), t);
                                          ((l = i > 0 ? a / i : 1), s.set(e, l));
                                      }
                                      return l;
                                  })(o)
                                : 1,
                        u =
                            ((i = Math.max(Math.min(l(Math.abs((a = e / c))) - 1, 0), -15)),
                            (Math.floor(a * (r = 10 ** -i)) / r) * c);
                    return n.format(Number.isFinite(u) ? u : e);
                },
            };
        },
    },
);
