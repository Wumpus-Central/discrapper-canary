var i = n(582128),
    l = n(832628),
    s = n(378058),
    r = n(998304),
    a = n(515718),
    o = n(85883);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = null != e && e.format_type !== l.TG.LOTTIE ? (0, s.zg)(e, { isPreview: !0, size: 32 }) : null,
                n = i.useCallback(
                    async () =>
                        null == t
                            ? []
                            : ((await (0, a.S4)(t)) ?? []).map((e) => {
                                  let [t, n, i] = e;
                                  return (0, r.Ob)(t, n, i);
                              }),
                    [t],
                );
            return (0, o.A)(t, n);
        },
    },
);
