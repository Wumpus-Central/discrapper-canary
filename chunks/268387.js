let i;
var r = n(435558),
    a = n.n(r),
    s = n(855986),
    l = n(506774),
    o = n(73153),
    d = n(652215);
let u = "GameLibraryViewStore",
    c = d.tSW.ASCENDING,
    _ = d.DpB.LAST_PLAYED,
    E = !1,
    f = a().debounce(() => {
        ((E = !1), h.emitChange());
    }, 200);
class A extends s.Ay.Store {
    static displayName = "GameLibraryViewStore";
    initialize() {
        let e = l.w.get(u) ?? {};
        null != e.sortDirection && null != e.sortKey && ((c = e.sortDirection), (_ = e.sortKey));
    }
    get sortDirection() {
        return c;
    }
    get sortKey() {
        return _;
    }
    get activeRowKey() {
        return i;
    }
    get isNavigatingByKeyboard() {
        return E;
    }
}
let h = new A(o.h, {
    LIBRARY_TABLE_SORT_UPDATE: function (e) {
        let { direction: t, key: n } = e;
        ((c = t), (_ = n), l.w.set(u, { sortDirection: c, sortKey: _ }));
    },
    LIBRARY_TABLE_ACTIVE_ROW_ID_UPDATE: function (e) {
        let { key: t, isKeyboardEvent: n } = e;
        (n && ((E = !0), f()), (i = t));
    },
});
n.d(t, {}, { A: h });
