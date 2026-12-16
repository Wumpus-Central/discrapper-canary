n.d(t, { W: () => u, V: () => c });
var l = n(308050);
function i(e) {
    return e >= 55296 && e <= 56319;
}
var r = n(323350),
    s = n(339200);
let a = new Set(["line", "blockQuote"]);
function o(e, t) {
    let n = s.VW.richValue(e),
        { overflow: o } = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                l = 0,
                i = null,
                r = 0;
            for (let s of e) {
                if (null == i && l + s.content.length > t) {
                    let e = s.isAtomic ? 0 : Math.max(0, t - l);
                    i = { segment: s, index: r, offset: e };
                }
                if (((l += s.content.length), null != i && n)) break;
                r++;
            }
            return { contentLength: l, overflow: i };
        })(
            (function* () {
                for (let t = 0; t < n.length; t++) {
                    let o = n[t],
                        u = () => {
                            var n;
                            return (
                                (n = t),
                                {
                                    highlightStart: s.VW.start(e, [n]),
                                    cutStart: n > 0 ? s.VW.end(e, [n - 1]) : s.VW.start(e, [n]),
                                }
                            );
                        };
                    if ((t > 0 && (yield { content: "\n", isAtomic: !0, getOverflow: u }), !s.AS.isInTypes(o, a))) {
                        yield {
                            content: (0, r.IQ)(o, { mode: "raw", allowBlockQuotePrefix: !0 }),
                            isAtomic: !0,
                            getOverflow: u,
                        };
                        continue;
                    }
                    "blockQuote" === o.type && (yield { content: "> ", isAtomic: !0, getOverflow: u });
                    for (let n = 0; n < o.children.length; n++) {
                        let a = o.children[n],
                            u = [t, n];
                        s.l5.isText(a)
                            ? yield {
                                  content: a.text,
                                  isAtomic: !1,
                                  getOverflow: (e) => {
                                      let t = {
                                          path: u,
                                          offset: (function (e, t) {
                                              let n,
                                                  r = Math.max(0, Math.min(t, e.length)),
                                                  s = e.charCodeAt(r);
                                              for (
                                                  r > 0 && s >= 56320 && s <= 57343 && i(e.charCodeAt(r - 1)) && r--,
                                                      "\r" === e[r - 1] && "\n" === e[r] && r--;
                                                  r > 0 && /^\p{M}/u.test(e.slice(r, r + 2));
                                              )
                                                  !(function () {
                                                      r--;
                                                      let t = e.charCodeAt(r);
                                                      r > 0 &&
                                                          t >= 56320 &&
                                                          t <= 57343 &&
                                                          i(e.charCodeAt(r - 1)) &&
                                                          r--;
                                                  })();
                                              if (0 === r || r === e.length) return r;
                                              let a = (0, l.A)();
                                              for (; null != (n = a.exec(e)) && n.index < r;)
                                                  if (a.lastIndex > r) return n.index;
                                              return r;
                                          })(a.text, e),
                                      };
                                      return { highlightStart: t, cutStart: t };
                                  },
                              }
                            : yield {
                                  content: (0, r.IQ)(a, { mode: "raw" }),
                                  isAtomic: !0,
                                  getOverflow: () => ({
                                      highlightStart: s.VW.start(e, u),
                                      cutStart: n > 0 ? s.VW.end(e, [t, n - 1]) : s.VW.start(e, u),
                                  }),
                              };
                    }
                }
            })(),
            t,
            !0,
        );
    return o?.segment.getOverflow(o.offset) ?? null;
}
function u(e, t) {
    let n = o(e, t);
    return null == n ? null : { anchor: n.highlightStart, focus: s.VW.end(e, []) };
}
function c(e, t) {
    let n = o(e, t);
    return null == n ? null : { anchor: n.cutStart, focus: s.VW.end(e, []) };
}
