e.d(n, { R: () => b, A: () => d });
var t = e(582128),
    a = e(855986),
    u = e(233470),
    r = e(260498),
    s = e(951178);
e(938796);
var i = e(685033),
    c = e(258576),
    o = e(792996);
function b() {
    return [
        { value: "collaborators", label: o.intl.string(c.default["a/Tlqf"]) },
        { value: "link", label: o.intl.string(c.default.e0VakN) },
        { value: "public", label: o.intl.string(c.default["98MAcX"]) },
    ];
}
function d(l) {
    let n = (0, a.bG)([r.Ay], () => r.Ay.getProject(l) ?? null, [l]),
        { shareLinksEnabled: e, loadFailed: c, setShareLinksEnabled: o, reload: d } = (0, i.A)(l),
        [k, f] = t.useState(null),
        [h, g] = t.useState(!1),
        _ = t.useCallback(
            async (l) => {
                let t =
                    null != n && (null != e || c)
                        ? (function (l, n, e) {
                              let t = (function (l, n) {
                                  let { flags: e } = l;
                                  return null == e ? null : n ? e | s.Zh.PUBLIC : e & ~s.Zh.PUBLIC;
                              })(l, "public" === e);
                              if (null == t) return null;
                              let a = {};
                              return (
                                  t !== l.flags && (a.flags = t),
                                  "link" === e && !0 !== n && (a.share_links_enabled = !0),
                                  "collaborators" === e && !1 !== n && (a.share_links_enabled = !1),
                                  a
                              );
                          })(n, e, l)
                        : null;
                if (null == n || null == t || 0 === Object.keys(t).length) return !0;
                (f(l), g(!1));
                let a = !0;
                try {
                    (await (0, u.CW)(n.id, t), null != t.share_links_enabled && o(t.share_links_enabled));
                } catch {
                    ((a = !1), g(!0), await d());
                }
                return (f(null), a);
            },
            [n, e, c, o, d],
        ),
        p = t.useMemo(() => b(), []),
        y = null != n && (0, r.PV)(n);
    return {
        project: n,
        isOwner: y,
        options: p,
        mode: k ?? (null != n ? ((0, s.XE)(n) ? "public" : null == e ? null : e ? "link" : "collaborators") : null),
        canChange: null != n && y && (0, s.IU)(n) && (null != e || c),
        changing: null != k,
        loadFailed: c,
        saveFailed: h,
        reload: d,
        changeMode: _,
    };
}
