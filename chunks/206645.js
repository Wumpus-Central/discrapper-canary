(n(323874), n(14289), n(35956));
var r = n(152007),
    l = n(734057),
    i = n(576705),
    a = n(287809),
    d = n(385703),
    u = n(485389),
    h = n(652215);
let o = "/channels/@cap",
    c = {
        getChannel: (e) => l.A.getChannel(e),
        hasJoined: (e) => r.A.hasJoined(e),
        canView: (e) => i.A.can(h.xBc.VIEW_CHANNEL, e),
    },
    s = 221552 == n.j ? [d.A, l.A, i.A, r.A, a.default] : null;
function g(e) {
    return "thread" === e.view ? `${o}/${e.threadId}` : `${o}?view=${e.view}`;
}
function v(e) {
    let t = e.pathname.replace(/\/$/, "");
    if (t === o) {
        let t = new URLSearchParams(e.search).get("view");
        return { view: "history" === t || "board" === t ? t : "home" };
    }
    let n = /^\/channels\/@cap\/(\d+)(?:\/\d+)?$/.exec(t)?.[1];
    return null == n ? void 0 : { view: "thread", threadId: n };
}
function f(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c;
    if (!(0, u.L)() || "ready" !== d.A.getConfigState()) return !1;
    if ("thread" !== e.view) return ["home", "history", "board"].includes(e.view);
    let n = t.getChannel(e.threadId),
        r = d.A.getRememberedThread(e.threadId),
        l = n?.guild_id ?? r?.guildId,
        i = n?.parent_id ?? r?.parentId;
    if (
        !d.A.getChannels().some((e) => {
            let { guildId: t, channelId: n } = e;
            return t === l && n === i;
        })
    )
        return !1;
    let a = t.getChannel(i);
    if (null == a || !t.canView(a) || (null != n && (!n.isThread() || !t.canView(n)))) return !1;
    let h = n?.isArchivedThread() ?? r?.archivedAt != null;
    return t.hasJoined(e.threadId) || (h && null != r);
}
n.d(
    t,
    {},
    {
        $N: g,
        Hw: s,
        WO: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c,
                t = d.A.getLastPlace();
            return null == t || "home" === t.view || ("thread" === t.view && null == e.getChannel(t.threadId))
                ? o
                : f(t, e)
                  ? g(t)
                  : o;
        },
        X_: v,
        eS: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : c;
            if (
                (null == v(e) || e.state?.channelNavigationIntent !== "enter-guild") &&
                (e.pathname.replace(/\/$/, "") !== o || new URLSearchParams(e.search).has("view"))
            )
                return;
            let n = d.A.getLastPlace();
            return g(null != n && f(n, t) ? n : { view: "home" });
        },
        f9: f,
    },
);
