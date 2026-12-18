(t.d(i, { Ln: () => _, kt: () => x, Z0: () => N }), t(321073));
var n = t(582128),
    l = t(855986),
    s = t(812020),
    a = t(95701),
    r = t(696451),
    d = t(576705),
    o = t(287809),
    u = t(607567),
    c = t(488926),
    m = t(73153),
    A = t(495867);
let h = {},
    g = !1,
    f = null;
function p(e) {
    e in h && delete h[e];
}
function I() {
    if (!g && A.A.isConnected()) {
        let e = A.A.getChannelId();
        if (null != e) return (p(e), (f = e), (g = !0), !0);
    } else if (g && !A.A.isConnected() && null != f) return (p(f), (f = null), (g = !1), !0);
    return !1;
}
class v extends l.Ay.Store {
    static displayName = "VoiceInvitesuggestionsStore ";
    initialize() {
        (this.waitFor(A.A), this.syncWith([A.A], I));
    }
    getIsPopoverDismissed(e) {
        return null != e && (h[e] ?? !1);
    }
    getShouldShowPopover(e) {
        return null != e && A.A.isConnected() && A.A.getChannelId() === e && !this.getIsPopoverDismissed(e);
    }
}
let S = new v(m.h, {
    VOICE_INVITE_SUGGESTIONS_DISMISS_POPOVER: function (e) {
        let { channelId: i } = e;
        return !h[i] && ((h[i] = !0), !0);
    },
});
var y = t(652215);
function x(e) {
    let { channel: i } = e,
        t = i?.guild_id;
    return (0, l.yK)(
        [s.A, u.Ay, r.Ay, o.default],
        () => {
            if (null == i) return [];
            let e = s.A.getUserAffinitiesMap(),
                n = null != i ? u.Ay.getVoiceStatesForChannel(i) : [],
                l = new Set();
            n.forEach((e) => l.add(e.user.id));
            let d = [];
            for (let e of r.Ay.getMembers(t)) {
                if (l.has(e.userId)) continue;
                let t = o.default.getUser(e.userId);
                if (null == t || t.bot) continue;
                let n = (0, a.TA)(i.type);
                (0, c.$3)({ permission: n, user: t, context: i }) && d.push(t);
            }
            function m(i) {
                return e.get(i)?.vcProbability ?? 0;
            }
            return d.sort((e, i) => m(i.id) - m(e.id)).slice(0, 5);
        },
        [i, t],
    );
}
function N(e) {
    let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        { collapsed: t = !1 } = i,
        s = (0, l.bG)([S], () => S.getShouldShowPopover(e.id), [e.id]);
    return {
        shouldShow: s && !t,
        dismiss: n.useCallback(() => {
            var i;
            ((i = e.id), m.h.dispatch({ type: "VOICE_INVITE_SUGGESTIONS_DISMISS_POPOVER", channelId: i }));
        }, [e]),
    };
}
function _(e) {
    let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        { collapsed: t = !1 } = i,
        n = S.getShouldShowPopover(e.id),
        l = d.A.can(y.xBc.CREATE_INSTANT_INVITE, e);
    return n && l && !t;
}
