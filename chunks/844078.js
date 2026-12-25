var n = r(582128);
let i = (0, n.createContext)({}),
    a = (0, n.createContext)(null),
    o = (0, n.forwardRef)(function (e, t) {
        let { render: r } = (0, n.useContext)(a);
        return n.createElement(n.Fragment, null, r(e, t));
    });
r.d(
    t,
    {},
    {
        U5: a,
        Ux: i,
        XW: function (e, t, r) {
            let i = e.focusedKey,
                a = null;
            if (
                t?.isVirtualDragging?.() &&
                r?.target?.type === "item" &&
                ((a = r.target.key), "after" === r.target.dropPosition)
            ) {
                let e = r.collection.getKeyAfter(a),
                    t = null;
                if (null != e) {
                    let n = r.collection.getItem(a)?.level ?? 0;
                    for (; null != e;) {
                        let i = r.collection.getItem(e);
                        if (!i) break;
                        if ("item" !== i.type) {
                            e = r.collection.getKeyAfter(e);
                            continue;
                        }
                        if ((i.level ?? 0) <= n) break;
                        ((t = e), (e = r.collection.getKeyAfter(e)));
                    }
                }
                a = e ?? t ?? a;
            }
            return (0, n.useMemo)(() => new Set([i, a].filter((e) => null != e)), [i, a]);
        },
        oC: function (e, t) {
            let r = e?.renderDropIndicator,
                i = e?.isVirtualDragging?.(),
                a = (0, n.useCallback)(
                    (e) => {
                        if (i || t?.isDropTarget(e)) return r ? r(e) : n.createElement(o, { target: e });
                    },
                    [t?.target, i, r],
                );
            return e?.useDropIndicator ? a : void 0;
        },
    },
);
