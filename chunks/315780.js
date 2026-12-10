var r = n(855986),
    s = n(73153);
let i = [],
    o = new Map();
class l extends r.Ay.Store {
    getActiveUserIds(e) {
        return o.get(e) ?? i;
    }
}
let a = new l(s.h, {
    CONJURE_ACTIVE_USERS_SET: function (e) {
        let { projectId: t, userIds: n } = e;
        o.set(t, n);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        return "open" !== n && o.delete(t);
    },
});
n.d(t, {}, { A: a });
