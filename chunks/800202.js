var l = e(582128),
    r = e(314116),
    a = e(858899),
    i = e(381991),
    u = e(716594),
    d = e(949757),
    f = e(258576),
    c = e(146587);
function s(t) {
    let n = t?.id,
        e = t?.name,
        r = l.useRef(!1);
    return l.useCallback(() => {
        null == n ||
            null == e ||
            r.current ||
            ((r.current = !0),
            (0, a.P0)({ text: c.intl.formatToPlainString(f.default.aN2JdD, { name: e }) }),
            (0, d.iG)(n, e)
                .catch((t) => {
                    let e;
                    (console.error("[conjure] project export failed", n, t),
                        (0, a.P0)({
                            text:
                                409 === (e = t instanceof u.xE ? t.status : null)
                                    ? c.intl.string(f.default["9oqbEw"])
                                    : 404 === e
                                      ? c.intl.string(f.default["0W8uLq"])
                                      : c.intl.string(f.default.N8753A),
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
                o = s(t),
                g = l.useCallback(
                    (t) => {
                        let l = (0, d.vt)(t);
                        null != l
                            ? (0, a.P0)({ text: l, variant: "critical" })
                            : (0, r.A)({
                                  title: c.intl.formatToPlainString(f.default["Gm+u1+"], { name: e }),
                                  subtitle: c.intl.string(f.default.M7H3sJ),
                                  confirmText: c.intl.string(f.default.gFHykw),
                                  variant: "critical",
                                  onConfirm: async () => {
                                      (0, i.A)(n);
                                      try {
                                          await (0, u.hs)(n, t, t.name);
                                      } catch (t) {
                                          (0, a.P0)({ text: (0, u.TX)(t), variant: "critical" });
                                      }
                                  },
                              });
                    },
                    [n, e],
                ),
                m = (0, d.yN)(g);
            return { onExport: o, onImport: m.open, importInput: m.input };
        },
        z: s,
    },
);
