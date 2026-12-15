var r = n(855986),
    l = n(73153);
let s = [],
    i = new Map();
class a extends r.Ay.Store {
    getActiveUserIds(e) {
        return i.get(e) ?? s;
    }
}
let o = new a(l.h, {
    CONJURE_ACTIVE_USERS_SET: function (e) {
        let { projectId: t, userIds: n } = e;
        i.set(t, n);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        return "open" !== n && i.delete(t);
    },
});
n.d(t, {}, { A: o });
