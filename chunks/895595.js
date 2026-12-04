var i = n(462714),
    r = n(645769),
    a = n(757319);
let s = null;
n.d(
    t,
    {},
    {
        L: function (e) {
            return (0, a._)(e)
                ? null != s
                    ? s
                    : (s = (async () => {
                          try {
                              let e = await (0, r.X)();
                              if (null != e.outageBannerMessage) return !1;
                              let t = await (0, i.Y)(e.methods);
                              return 0 === t.length;
                          } catch {
                              return !1;
                          }
                      })().finally(() => {
                          s = null;
                      }))
                : Promise.resolve(!1);
        },
    },
);
