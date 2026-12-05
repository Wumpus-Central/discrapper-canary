var i = n(855986),
    r = n(73153);
let a = [],
    s = !1,
    l = null;
class o extends i.Ay.PersistedStore {
    static displayName = "InterestPickerSessionStore";
    static persistKey = "InterestPickerSessionStore";
    initialize(e) {
        ((a = e?.ownerId != null ? (e.picks ?? []) : []), (l = e?.ownerId ?? null), (s = !1));
    }
    getState() {
        return { picks: a, ownerId: l };
    }
    getPicks() {
        return [...a];
    }
    isPickerOpen() {
        return s;
    }
}
let d = new o(r.h, {
    WATERWHEELS_INTEREST_PICKER_SET_PICKS: function (e) {
        let { gameIds: t } = e;
        a = [...t];
    },
    WATERWHEELS_INTEREST_PICKER_OPEN_CHANGE: function (e) {
        let { open: t } = e;
        if (s === t) return !1;
        s = t;
    },
    LOGOUT: function () {
        ((a = []), (s = !1), (l = null));
    },
    CONNECTION_OPEN: function (e) {
        let { user: t } = e;
        (null != l && l !== t.id && ((a = []), (s = !1)), (l = t.id));
    },
});
n.d(t, {}, { A: d });
