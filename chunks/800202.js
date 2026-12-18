var l = e(582128),
    r = e(314116),
    i = e(858899),
    a = e(381991),
    u = e(716594),
    f = e(949757),
    o = e(817784),
    d = e(146587);
function c(t) {
    let n = t?.id,
        e = t?.name,
        r = l.useRef(!1);
    return l.useCallback(() => {
        null == n ||
            null == e ||
            r.current ||
            ((r.current = !0),
            (0, i.P0)({ text: d.intl.formatToPlainString(o.default.aN2JdD, { name: e }) }),
            (0, f.iG)(n, e)
                .catch((t) => {
                    let e;
                    (console.error("[conjure] project export failed", n, t),
                        (0, i.P0)({
                            text:
                                409 === (e = t instanceof u.xE ? t.status : null)
                                    ? d.intl.string(o.default["9oqbEw"])
                                    : 404 === e
                                      ? d.intl.string(o.default["0W8uLq"])
                                      : d.intl.string(o.default.N8753A),
                            variant: "critical",
                        }));
                })
                .finally(() => {
                    r.current = !1;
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
                s = c(t),
                m = l.useCallback(
                    (t) => {
                        let l = (0, f.vt)(t);
                        null != l
                            ? (0, i.P0)({ text: l, variant: "critical" })
                            : (0, r.A)({
                                  title: d.intl.formatToPlainString(o.default["Gm+u1+"], { name: e }),
                                  subtitle: d.intl.string(o.default.M7H3sJ),
                                  confirmText: d.intl.string(o.default.gFHykw),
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
                g = (0, f.yN)(m);
            return { onExport: s, onImport: g.open, importInput: g.input };
        },
        z: c,
    },
);
