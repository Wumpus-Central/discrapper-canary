n.d(t, { A: () => h });
var l = n(477900);
n(582128);
var i = n(719442),
    r = n(235599),
    s = n(192308),
    a = n(35277),
    o = n(339200),
    u = n(856383),
    c = n(186306),
    d = n(379418);
async function h(e, t, h) {
    let m = i.bP.get(e, t),
        f = { current: r.rL.toDOMNode(e, e) },
        p = i.KE.pathRef(e, t),
        g = null != e.selection ? i.KE.rangeRef(e, e.selection) : null,
        x = o.AS.isType(m, "timestampMentionInput"),
        S = !1;
    function y() {
        return f.current.isConnected && null != p.current && i.bP.has(e, p.current) && i.bP.get(e, p.current) === m;
    }
    try {
        await (0, s.mM)(
            async () => {
                let { default: t } = await Promise.all([n.e(232802), n.e(574875)]).then(n.bind(n, 437974));
                return (n) =>
                    (0, l.jsx)(t, {
                        ...n,
                        initial: h,
                        inserting: x,
                        returnRef: f,
                        onSave: (t) => {
                            y() &&
                                null != p.current &&
                                (S = x
                                    ? (function (e, t, n) {
                                          if (!i.bP.has(e, t) || !o.AS.isType(i.bP.get(e, t), "timestampMentionInput"))
                                              return !1;
                                          let l = (0, d.WA)(n);
                                          return (
                                              null != l &&
                                              (c.o.withSingleEntry(e, () => {
                                                  i.KE.withoutNormalizing(e, () => {
                                                      (a.b.removeNodes(e, { at: t }),
                                                          a.b.insertNodes(
                                                              e,
                                                              {
                                                                  type: "timestamp",
                                                                  parsed: l,
                                                                  children: [{ text: "" }],
                                                              },
                                                              { at: t },
                                                          ));
                                                  });
                                                  let n = o.VW.after(e, t);
                                                  null != n && a.b.select(e, n);
                                              }),
                                              !0)
                                          );
                                      })(e, p.current, t)
                                    : (function (e, t, n) {
                                          if (!i.bP.has(e, t)) return !1;
                                          let l = i.bP.get(e, t);
                                          if (!o.AS.isType(l, "timestamp")) return !1;
                                          let r = (0, d.WA)(n);
                                          return (
                                              null != r &&
                                              ((l.parsed.timestamp === r.timestamp && l.parsed.format === r.format) ||
                                                  (c.o.withSingleEntry(e, () => {
                                                      a.b.setNodes(e, { parsed: r }, { at: t, voids: !0 });
                                                      let n = o.VW.after(e, t);
                                                      null != n && a.b.select(e, n);
                                                  }),
                                                  !0))
                                          );
                                      })(e, p.current, t));
                        },
                    });
            },
            {
                onCloseCallback: () => {
                    let t = y(),
                        n = g?.unref();
                    (p.unref(),
                        f.current.isConnected &&
                            (S || t) &&
                            (!S && null != n && o.Ot.isValid(e, n) && a.b.select(e, n), r.rL.focus(e)));
                },
            },
        );
    } catch (e) {
        (p.unref(), g?.unref(), u.A.captureException(e));
    }
}
