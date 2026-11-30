var i = n(439372),
    r = n(46653),
    a = n(181079),
    s = n(794412),
    l = n(117600),
    o = n(5180),
    d = n(652215);
function c(e) {
    let {
        channel: { id: t },
    } = e;
    (0, s.i_)(t, { trackAnalytics: !1 });
}
function u(e) {
    let { id: t } = e;
    (0, s._2)(!0, t);
}
function _(e) {
    let { id: t } = e;
    (0, s._2)(!1, t);
}
function E(e) {
    let { guildId: t } = e;
    (0, o.ai)(t) && (0, s._2)(!0);
}
function A(e) {
    let { guildId: t } = e;
    (0, o.ai)(t) && (0, s._2)(!1);
}
function f() {
    (0, l.CU)(l.E9);
}
function h(e) {
    return null != e && Date.now() - new Date(e).getTime() < 6e4;
}
function I(e) {
    let { id: t, addedMembers: n, removedMemberIds: i } = e,
        a = r.default.getId();
    null == a ||
        (i?.includes(a) === !0
            ? (0, s.i_)(t, { trackAnalytics: !1 })
            : n?.some((e) => e.userId === a) === !0 && (0, s.Ye)(t).catch(d.tEg));
}
function p(e) {
    let { channel: t } = e;
    t?.member != null && h(t.member.joinTimestamp) && (0, s.Ye)(t.id).catch(d.tEg);
}
function m(e) {
    let { id: t, userId: n, joinTimestamp: i } = e;
    r.default.getId() === n && h(i) && (0, s.Ye)(t).catch(d.tEg);
}
async function g(e) {
    let { channel: t } = e;
    if (t.isArchivedThread() && a.A.isFavorite(t.id))
        try {
            await (0, s.Nz)();
        } catch {
            return;
        }
}
class T extends i.A {
    actions = {
        CHANNEL_DELETE: c,
        CATEGORY_COLLAPSE: u,
        CATEGORY_EXPAND: _,
        CATEGORY_COLLAPSE_ALL: E,
        CATEGORY_EXPAND_ALL: A,
        LOGOUT: f,
        THREAD_CREATE: p,
        THREAD_MEMBERS_UPDATE: I,
        THREAD_MEMBER_UPDATE: m,
        THREAD_UPDATE: g,
    };
}
let S = new T();
n.d(t, {}, { A: S });
