var r = e(582128),
    l = e(314116),
    i = e(858899),
    a = e(381991),
    u = e(716594),
    c = e(949757),
    o = e(215380),
    s = e(146587);
function f(t) {
    let n = t?.id,
        e = t?.name,
        l = r.useRef(!1);
    return r.useCallback(() => {
        null == n ||
            null == e ||
            l.current ||
            ((l.current = !0),
            (0, i.P0)({ text: s.intl.formatToPlainString(o.default.aN2JdD, { name: e }) }),
            (0, c.iG)(n, e)
                .catch((t) => {
                    let e;
                    (console.error("[conjure] project export failed", n, t),
                        (0, i.P0)({
                            text:
                                409 === (e = t instanceof u.xE ? t.status : null)
                                    ? s.intl.string(o.default["9oqbEw"])
                                    : 404 === e
                                      ? s.intl.string(o.default["0W8uLq"])
                                      : s.intl.string(o.default.N8753A),
                            variant: "critical",
                        }));
                })
                .finally(() => {
                    l.current = !1;
                }));
    }, [n, e]);
}
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = t.id,
                e = t.name,
                d = f(t),
                p = r.useCallback(
                    (t) => {
                        let r = (0, c.vt)(t);
                        null != r
                            ? (0, i.P0)({ text: r, variant: "critical" })
                            : (0, l.A)({
                                  title: s.intl.formatToPlainString(o.default["Gm+u1+"], { name: e }),
                                  subtitle: s.intl.string(o.default.M7H3sJ),
                                  confirmText: s.intl.string(o.default.gFHykw),
                                  variant: "critical",
                                  onConfirm: async () => {
                                      (0, a.A)(n);
                                      try {
                                          await (0, u.hs)(n, t, t.name);
                                      } catch (t) {
                                          (0, i.P0)({ text: (0, u.TX)(t), variant: "critical" });
                                      }
                                  },
                              });
                    },
                    [n, e],
                ),
                m = (0, c.yN)(p);
            return { onExport: d, onImport: m.open, importInput: m.input };
        },
        z: f,
    },
);
