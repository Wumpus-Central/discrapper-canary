l.d(t, { P: () => s, C: () => u });
var n = l(582128),
    r = l(646514),
    a = l(515718),
    i = l(998304);
let s = r.A.unsafe_rawColors.NEUTRAL_35.resolve({ saturation: 1 }).hex();
function u(e) {
    let [t, l] = n.useState(null);
    return (n.useEffect(() => {
        if (null == e) return;
        let t = !1;
        return (
            !(async function (e) {
                try {
                    let n,
                        r,
                        u = await (0, a.S4)(e),
                        o =
                            (null != u
                                ? ((r =
                                      (n = u.filter((e) => {
                                          let [t, l, n] = e,
                                              { lightness: r } = (0, i.IB)(t, l, n);
                                          return r > 0.15 && r < 0.85;
                                      })).find((e) => {
                                          let [t, l, n] = e;
                                          return (0, i.IB)(t, l, n).saturation > 0.3;
                                      }) ?? n[0]),
                                  null != r ? (0, i.Ob)(r[0], r[1], r[2]) : null)
                                : null) ?? s;
                    t || l({ url: e, color: o });
                } catch {
                    t || l({ url: e, color: s });
                }
            })(e),
            () => {
                t = !0;
            }
        );
    }, [e]),
    null == e)
        ? s
        : t?.url === e
          ? t.color
          : void 0;
}
