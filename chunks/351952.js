var i = n(582128),
    r = n(736653),
    a = n(88686),
    s = n(780898),
    l = n(818348);
n.d(
    t,
    {},
    {
        K: function (e) {
            let t = (0, r.Ay)(),
                [n, a] = (0, i.useState)({});
            return (
                (0, i.useEffect)(() => {
                    null == e ||
                        a({
                            "--custom-nameplate":
                                (t === l.NJ.LIGHT ? e.palette.lightBackground : e.palette.darkBackground) + "33",
                            "--custom-nameplate-neutral":
                                t !== l.NJ.LIGHT ? "rgba(0, 0, 0, 0.22)" : "rgba(255, 255, 255  , 0.22)",
                            "--custom-nameplate-neutral-hovered":
                                t !== l.NJ.LIGHT ? "rgba(0, 0, 0, 0.33)" : "rgba(255, 255, 255  , 0.33)",
                        });
                }, [e, t]),
                n
            );
        },
        _: function (e, t, n, o, d) {
            let u = (0, r.Ay)(),
                c = (0, i.useMemo)(
                    () =>
                        null == t
                            ? null
                            : (function (e) {
                                  let { palette: t, theme: n, hover: i, selected: r, placement: o } = e;
                                  if (!(0, s.wT)(t)) return;
                                  let d = n === l.NJ.LIGHT,
                                      u = d ? t.lightBackground : t.darkBackground;
                                  if (o === a.u.MEMBER_LIST || o === a.u.CHANNEL || o === a.u.FRIENDS_LIST) {
                                      let e = `${r ? "80" : i && o === a.u.MEMBER_LIST ? "4D" : "33"}`;
                                      return `linear-gradient(90deg, transparent 0%, ${u}14 20%, ${u}14 50%, ${u}${e} 100%)`;
                                  }
                                  let c = o === a.u.MINI_PREVIEW ? "33" : "1A";
                                  return `linear-gradient(90deg, ${u}${c} 0%, ${u}${d ? "4D" : "66"} 100%)`;
                              })({ palette: t.palette, theme: u, hover: n, selected: o, placement: d }),
                    [t, n, o, u, d],
                ),
                [_, E] = (0, i.useState)(null != c ? { background: c } : {}),
                f = d === a.u.MEMBER_LIST;
            return (
                (0, i.useEffect)(() => {
                    if (null == c) return;
                    if (null == e || null == e.current) return void E({ background: c });
                    let t = new ResizeObserver((e) => {
                        let t = e[0].contentRect.width + (f ? 10 : -5);
                        E({
                            background: c,
                            maskImage: `linear-gradient(to right, rgba(0, 0, 0, .3) ${t}px, rgba(0, 0, 0, 1) ${t + 50}px)`,
                        });
                    });
                    return (t.observe(e.current), () => t.disconnect());
                }, [e, c, f]),
                _
            );
        },
    },
);
