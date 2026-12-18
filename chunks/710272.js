(n.d(e, { i: () => w }), n(582128));
var l = n(73153),
    i = n(157559),
    r = n(870801),
    o = n(101392),
    a = n(287809),
    s = n(129230),
    u = n(284009),
    d = n.n(u),
    c = n(451909),
    f = n(963307),
    g = n(576705),
    h = n(652215);
let p = new RegExp(/@(:?everyone|here)/);
function y(t, e) {
    let n = 0;
    return e.isThread()
        ? (e.memberCount ?? 0)
        : (f.Ay.getProps(e.getGuildId(), e.id).groups.forEach((e) => {
              ("@everyone" === t || e.id !== h.clD.OFFLINE) && (n += e.count);
          }),
          n);
}
let E = function (t, e) {
        let n = e.getGuildId();
        return (d()(null != n, "isGuildChannel with null guildId"), y(t, e) > 30 && g.A.can(h.xBc.MENTION_EVERYONE, e));
    },
    v = function (t, e) {
        for (let n of c.Ay.parsePreprocessor(e, t)) {
            let t = (function t(e) {
                if ("string" == typeof e.content) {
                    if ("inlineCode" === e.type || "codeBlock" === e.type) return null;
                    let t = e.content?.match(p);
                    if (null != t) {
                        let [e] = t;
                        return e;
                    }
                } else if (Array.isArray(e.content))
                    for (let n of e.content) {
                        let e = t(n);
                        if (null != e) return e;
                    }
                return null;
            })(n);
            if (null != t) return t;
        }
        return null;
    };
var A = n(146587);
let m = [
    {
        check(t, e, n) {
            if (!n || null == e.getGuildId()) return !1;
            let l = v(t, e);
            if (null == l || !E(l, e)) return !1;
            let i = y(l, e),
                r = Math.pow(10, Math.floor(Math.log10(i))),
                o = A.t["47E5Rz"];
            return (
                e.isForumPost() ? (o = A.t.sYW2cy) : e.isThread() && (o = A.t["2YaiQ1"]),
                {
                    body: A.intl.formatToPlainString(o, { role: l, count: (Math.trunc(i / r) * r).toLocaleString() }),
                    footer: A.intl.string(A.t.mVyrtu),
                }
            );
        },
        analyticsType: "@Everyone Warning",
        animation: {
            dark: () => n.e(480467).then(n.t.bind(n, 661022, 19)),
            light: () => n.e(892705).then(n.t.bind(n, 111992, 19)),
        },
    },
    { check: (t) => !!h.AKn.test(t) && { body: A.intl.string(A.t.sTwS1a) }, analyticsType: "API Token Warning" },
];
var T = n(927578);
function w(t) {
    let {
            openWarningPopout: e,
            type: n,
            content: u,
            channel: d,
            restrictMentions: c = !0,
            respectCooldown: f = !0,
            hasStickers: g = !1,
            hasAttachments: p = !1,
            hasComponents: y = !1,
        } = t,
        E = T.Ay.canUseIncreasedMessageLength(a.default.getCurrentUser());
    return new Promise((t) =>
        (function (t) {
            let {
                openWarningPopout: e,
                type: n,
                content: a,
                channel: u,
                restrictMentions: d,
                respectCooldown: c,
                userCanUsePremiumMessageLength: f,
                hasStickers: g,
                hasAttachments: p,
                hasComponents: y,
                resolve: E,
            } = t;
            if (0 === a.length && !n.submit?.allowEmptyMessage && !g && !p && !y)
                return void E({ valid: !1, failureReason: h.X8x.EMPTY_MESSAGE });
            let v = f ? 4e3 : 2e3;
            if (a.length > v) {
                if (f || null == u) {
                    var T;
                    ((T = a.length),
                        i.A.show({
                            title: A.intl.string(A.t.l8rYLt),
                            body: A.intl.formatToPlainString(A.t.FfjF15, { currentLength: T, maxLength: v }),
                            confirmText: A.intl.string(A.t.BddRzS),
                        }),
                        s.default.track(h.HAw.OPEN_MODAL, {
                            type: "Message Too Long Alert",
                            message_content_length: T,
                        }));
                } else l.h.dispatch({ type: "MESSAGE_LENGTH_UPSELL", channel: u, content: a });
                E({ valid: !1, failureReason: h.X8x.MESSAGE_TOO_LONG });
                return;
            }
            if (null != u) {
                if (null != u.getGuildId() && c && o.A.getSlowmodeCooldownGuess(u.id) > 0)
                    return void E({ valid: !1, failureReason: h.X8x.SLOWMODE_COOLDOWN });
                if (null != e)
                    for (let { check: t, analyticsType: n, animation: l } of m) {
                        let i = t(a, u, d);
                        if (!1 !== i)
                            return void e({
                                analyticsType: n,
                                channel: u,
                                onCancel: () => E({ valid: !1, failureReason: h.X8x.SHOUTING_CANCELLED }),
                                onConfirm: () => E({ valid: !0 }),
                                popoutText: i,
                                animation: l,
                            });
                    }
            }
            if (r.Ay.isFull()) {
                (i.A.show({
                    title: A.intl.string(A.t["7Q4eo2"]),
                    body: A.intl.string(A.t.gi6XHp),
                    confirmText: A.intl.string(A.t["Z4U1g/"]),
                }),
                    E({ valid: !1, failureReason: h.X8x.RATE_LIMITED }));
                return;
            }
            E({ valid: !0 });
        })({
            openWarningPopout: e,
            type: n,
            content: u,
            channel: d,
            restrictMentions: c,
            respectCooldown: f,
            userCanUsePremiumMessageLength: E,
            hasStickers: g,
            hasAttachments: p,
            hasComponents: y,
            resolve: t,
        }),
    );
}
