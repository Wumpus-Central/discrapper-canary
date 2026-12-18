let i, r, a, s;
(n(323874), n(14289), n(35956), n(321073));
var l = n(830845),
    o = n(626584),
    d = n(203982),
    u = n(824865),
    c = n(652215);
let _ = new o.A("Routing/Utils"),
    E = [c.dSh.DEVELOPER_PORTAL],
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
    if (d._.hasSubscribers(c.jej.MODAL_CLOSE)) {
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
        u = t?.sourceLocationStack,
        c = s?.(o, i.location.pathname) ?? o;
    ((n = i.location).pathname === c.pathname && n.search === m(c.search, "?") && n.hash === m(c.hash, "#")
        ? i.replace(c)
        : c !== o
          ? i.push(c)
          : null == t
            ? i.push(e)
            : i.push(o),
        (r = d),
        (a = u));
}
n.d(
    t,
    {},
    {
        EL: function () {
            return null != r && u.n.has(r);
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
            if ((null == e && (e = i.location.pathname ?? ""), e.startsWith(c.BVt.LOGIN))) return c.S3d.LOGIN;
            if (e.startsWith(c.BVt.REGISTER)) return c.S3d.REGISTER;
            if (e.startsWith(c.BVt.INVITE(""))) return c.S3d.INVITE;
            if (e.startsWith(c.BVt.VERIFY)) return c.S3d.VERIFY;
            if (e.startsWith(c.BVt.DISABLE_EMAIL_NOTIFICATIONS)) return c.S3d.DISABLE_EMAIL_NOTIFICATIONS;
            else if (e.startsWith(c.BVt.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS))
                return c.S3d.DISABLE_SERVER_HIGHLIGHT_NOTIFICATIONS;
            else if (e.startsWith(c.BVt.REJECT_IP)) return c.S3d.REJECT_IP;
            else if (e.startsWith(c.BVt.REJECT_MFA)) return c.S3d.REJECT_MFA;
            else if (e.startsWith(c.BVt.AUTHORIZE_IP)) return c.S3d.AUTHORIZE_IP;
            else if (e.startsWith(c.BVt.AUTHORIZE_PAYMENT)) return c.S3d.AUTHORIZE_PAYMENT;
            else if (e.startsWith(c.BVt.RESET)) return c.S3d.RESET;
            else if (e.startsWith(c.BVt.REPORT)) return c.S3d.REPORT;
            else if (e.startsWith(c.BVt.REPORT_SECOND_LOOK)) return c.S3d.REPORT_SECOND_LOOK;
            else if (e.startsWith(c.BVt.ACCOUNT_REVERT(""))) return c.S3d.ACCOUNT_REVERT;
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
            return (null == e && (e = i.location.pathname ?? ""), !e.startsWith(c.BVt.HANDOFF));
        },
        pX: g,
        sY: function () {
            I() && ((r = null), i.goForward());
        },
        uh: function (e, t, n, i) {
            (_.log(
                `transitionToGuild - Transitioning to ${JSON.stringify({ guildId: e, channelId: t, messageId: n })}`,
            ),
                g(c.BVt.CHANNEL(e, t, n), i));
        },
    },
);
