var r = n(855986),
    l = n(73153);
let i = [],
    s = new Map();
class a extends r.Ay.Store {
    getActiveUserIds(e) {
        return s.get(e) ?? i;
    }
}
let o = new a(l.h, {
    CONJURE_ACTIVE_USERS_SET: function (e) {
        let { projectId: t, userIds: n } = e;
        s.set(t, n);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        return "open" !== n && s.delete(t);
    },
});
n.d(t, {}, { A: o });
