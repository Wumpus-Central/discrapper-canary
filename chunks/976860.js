let i, r, a, s;
(n(323874), n(14289), n(35956), n(321073));
var l = n(830845),
    o = n(626584),
    d = n(203982),
    c = n(824865),
    u = n(652215);
let _ = new o.A("Routing/Utils"),
    E = [u.dSh.DEVELOPER_PORTAL],
    f = new Set();
__OVERLAY__
    ? (i = (0, l.sC)())
    : (i = (0, l.zR)()).block((e, t) => {
          if ("POP" === t && !I()) return !1;
          for (let t of f) if (t(e.pathname)) return !1;
      });
let A = !1,
    h = i.listen((e, t) => {
        "REPLACE" !== t && ((A = !0), h());
    });
function I() {
    if (d._.hasSubscribers(u.jej.MODAL_CLOSE)) {
        let { doesTopModalAllowNavigation: e } = n(192308);
        if (!e()) return !1;
    }
    return (n(712687).A.close(), !0);
}
function p(e, t) {
    return (
        !!("string" == typeof e && E.some((t) => e.startsWith(t))) &&
        (_.log(`${t} - route to external path ${e}`),
        window.dispatchEvent(new Event("beforeunload")),
        window.location[t](e),
        !0)
    );
}
function m(e, t) {
    return null == e || "" === e || e === t ? "" : e.startsWith(t) ? e : t + e;
}
function g(e, t) {
    let n;
    if (p(e, "assign")) return;
    let l = new URL(e, `https:${window.GLOBAL_ENV.WEBAPP_ENDPOINT}`),
        o = { pathname: l.pathname, search: l.search, hash: l.hash, ...t };
    _.log(`transitionTo - Transitioning to ${e}`);
    let d = t?.source,
        c = t?.sourceLocationStack,
        u = s?.(o, i.location.pathname) ?? o;
    ((n = i.location).pathname === u.pathname && n.search === m(u.search, "?") && n.hash === m(u.hash, "#")
        ? i.replace(u)
        : u !== o
          ? i.push(u)
          : null == t
            ? i.push(e)
            : i.push(o),
        (r = d),
        (a = c));
}
n.d(
    t,
    {},
    {
        EL: function () {
            return null != r && c.n.has(r);
        },
        JK: function () {
            return i;
        },
        MX: function () {
            return A;
        },
        PR: function () {
            return r;
        },
        SB: function (e) {
            if ((null == e && (e = i.location.pathname ?? ""), e.startsWith(u.BVt.LOGIN))) return u.S3d.LOGIN;
            if (e.startsWith(u.BVt.REGISTER)) return u.S3d.REGISTER;
            if (e.startsWith(u.BVt.INVITE(""))) return u.S3d.INVITE;
            if (e.startsWith(u.BVt.VERIFY)) return u.S3d.VERIFY;
            if (e.startsWith(u.BVt.DISABLE_EMAIL_NOTIFICATIONS)) return u.S3d.DISABLE_EMAIL_NOTIFICATIONS;
            else if (e.startsWith(u.BVt.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS))
                return u.S3d.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS;
            else if (e.startsWith(u.BVt.REJECT_IP)) return u.S3d.REJECT_IP;
            else if (e.startsWith(u.BVt.REJECT_MFA)) return u.S3d.REJECT_MFA;
            else if (e.startsWith(u.BVt.AUTHORIZE_IP)) return u.S3d.AUTHORIZE_IP;
            else if (e.startsWith(u.BVt.AUTHORIZE_PAYMENT)) return u.S3d.AUTHORIZE_PAYMENT;
            else if (e.startsWith(u.BVt.RESET)) return u.S3d.RESET;
            else if (e.startsWith(u.BVt.REPORT)) return u.S3d.REPORT;
            else if (e.startsWith(u.BVt.REPORT_SECOND_LOOK)) return u.S3d.REPORT_SECOND_LOOK;
            else if (e.startsWith(u.BVt.ACCOUNT_REVERT(""))) return u.S3d.ACCOUNT_REVERT;
            return e;
        },
        TX: I,
        UC: function () {
            return a;
        },
        aX: function () {
            I() && ((r = null), i.goBack());
        },
        bG: function (e, t, n) {
            p(e, "replace") ||
                (_.log(`Replacing route with ${e}`), "string" == typeof e ? i.replace(e, t) : i.replace(e), (r = n));
        },
        dk: function (e) {
            s = e;
        },
        m: function (e) {
            return (null == e && (e = i.location.pathname ?? ""), !e.startsWith(u.BVt.HANDOFF));
        },
        pX: g,
        sY: function () {
            I() && ((r = null), i.goForward());
        },
        uh: function (e, t, n, i) {
            (_.log(
                `transitionToGuild - Transitioning to ${JSON.stringify({ guildId: e, channelId: t, messageId: n })}`,
            ),
                g(u.BVt.CHANNEL(e, t, n), i));
        },
    },
);
