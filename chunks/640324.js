var n = r(582128),
    i = r(230240);
let a = (0, n.createContext)(null),
    o = {
        CollectionRoot(e) {
            let { collection: t, renderDropIndicator: r } = e;
            return s(t, null, r);
        },
        CollectionBranch(e) {
            let { collection: t, parent: r, renderDropIndicator: n } = e;
            return s(t, r, n);
        },
    };
function s(e, t, r) {
    return (0, i.p)({
        items: t ? e.getChildren(t.key) : e,
        dependencies: [r],
        children(t) {
            if ("content" === t.type) return n.createElement(n.Fragment, null);
            let i = t.render(t);
            return r && "item" === t.type
                ? n.createElement(
                      n.Fragment,
                      null,
                      r({ type: "item", key: t.key, dropPosition: "before" }),
                      i,
                      (function (e, t, r) {
                          let i = t.key,
                              a = e.getKeyAfter(i),
                              o = null != a ? e.getItem(a) : null;
                          for (; null != o && "item" !== o.type;)
                              o = null != (a = e.getKeyAfter(o.key)) ? e.getItem(a) : null;
                          let s = null != t.nextKey ? e.getItem(t.nextKey) : null;
                          for (; null != s && "item" !== s.type;) s = null != s.nextKey ? e.getItem(s.nextKey) : null;
                          let l = [];
                          if (null == s) {
                              let i = t;
                              for (
                                  ;
                                  i?.type === "item" && (!o || (i.parentKey !== o.parentKey && o.level < i.level));
                              ) {
                                  let t = r({ type: "item", key: i.key, dropPosition: "after" });
                                  ((0, n.isValidElement)(t) &&
                                      l.push((0, n.cloneElement)(t, { key: `${i.key}-after` })),
                                      (i = null != i.parentKey ? e.getItem(i.parentKey) : null));
                              }
                          }
                          return l;
                      })(e, t, r),
                  )
                : i;
        },
    });
}
let l = (0, n.createContext)(o);
r.d(
    t,
    {},
    {
        N: o,
        P2: a,
        l2: function (e) {
            return (0, n.useMemo)(() => (null != e ? new Set([e]) : null), [e]);
        },
        zL: l,
    },
);
