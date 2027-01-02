l.d(t, { qC: () => c, Ay: () => m, zU: () => f });
var n = l(582128),
    i = l(858899),
    r = l(381991),
    a = l(716594),
    s = l(949757),
    u = l(314116),
    o = l(215380),
    d = l(146587);
function c(e) {
    let { projectId: t, projectName: l, file: n, onBeforeImport: r } = e,
        c = (0, s.vt)(n);
    null != c
        ? (0, i.P0)({ text: c, variant: "critical" })
        : (function (e) {
              let { projectName: t, fileName: l, onReplace: n } = e;
              (0, u.A)({
                  title: d.intl.formatToPlainString(o.default["Gm+u1+"], { name: t }),
                  subtitle: d.intl.formatToPlainString(o.default.M7H3sJ, { fileName: l }),
                  confirmText: d.intl.string(o.default.gFHykw),
                  variant: "critical",
                  onConfirm: n,
              });
          })({
              projectName: l,
              fileName: n.name,
              onReplace: async () => {
                  r?.();
                  try {
                      await (0, a.hs)(t, n, n.name);
                  } catch (e) {
                      (0, i.P0)({ text: (0, a.TX)(e), variant: "critical" });
                  }
              },
          });
}
function f(e) {
    let t = e?.id,
        l = e?.name,
        r = n.useRef(!1);
    return n.useCallback(() => {
        null == t ||
            null == l ||
            r.current ||
            ((r.current = !0),
            (0, i.P0)({ text: d.intl.formatToPlainString(o.default.aN2JdD, { name: l }) }),
            (0, s.iG)(t, l)
                .catch((e) => {
                    let l;
                    (console.error("[conjure] project export failed", t, e),
                        (0, i.P0)({
                            text:
                                409 === (l = e instanceof a.xE ? e.status : null)
                                    ? d.intl.string(o.default["9oqbEw"])
                                    : 404 === l
                                      ? d.intl.string(o.default["0W8uLq"])
                                      : d.intl.string(o.default.N8753A),
                            variant: "critical",
                        }));
                })
                .finally(() => {
                    r.current = !1;
                }));
    }, [t, l]);
}
function m(e) {
    let t = e.id,
        l = e.name,
        i = f(e),
        a = n.useCallback(
            (e) => {
                c({ projectId: t, projectName: l, file: e, onBeforeImport: () => (0, r.A)(t) });
            },
            [t, l],
        ),
        u = (0, s.yN)(a);
    return { onExport: i, onImport: u.open, importInput: u.input };
}
