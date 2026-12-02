var i = n(508602),
    r = n(923457),
    a = n(138399),
    s = n(439372),
    l = n(755364),
    o = n(626584),
    d = n(473503),
    c = n(207560),
    u = n(594061),
    _ = n(799704),
    E = n(734057),
    A = n(596344),
    f = n(309010),
    h = n(287809),
    I = n(424743),
    p = n(36149),
    m = n(277861),
    g = n(652215);
let T = new o.A("AgeVerificationManager");
function S(e) {
    let { channelId: t, message: n } = e,
        r = A.A.getMessage(t, n.id);
    if (r?.embeds?.[0]?.type !== i.A.AGE_VERIFICATION_SYSTEM_NOTIFICATION) return;
    let a = r?.embeds?.[0]?.fields?.find((e) => e.rawName === I.uN.CONTENT_TYPE);
    a?.rawValue === I.Wv.MANUAL_REVIEW_SUBMITTED && (0, m.xf)();
}
function N(e) {
    a.A.fetchMessages({ channelId: e, limit: 30 });
}
class C extends s.A {
    _previousAgeVerificationStatus = null;
    handlePostConnectionOpen = () => {
        this._previousAgeVerificationStatus = h.default.getCurrentUser()?.ageVerificationStatus ?? null;
    };
    handleCurrentUserUpdate = (e) => {
        let { user: t } = e,
            n = (0, h.oV)(t).ageVerificationStatus ?? null,
            i = this._previousAgeVerificationStatus !== n,
            a = i && (0, p.Lb)(n);
        i && (0, m.a6)();
        try {
            if (a) {
                ((0, c.To)(r.p.PROFILE_VISIBILITY_FRIENDS_ONLY) &&
                    (async function () {
                        try {
                            await u.wc.loadIfNecessary(!0);
                        } catch (e) {
                            T.warn("Error reloading settings", e);
                        }
                    })(),
                    l.A.forEach((e) => {
                        let { channelId: t } = e;
                        return l.A.clear(t);
                    }));
                let e = f.Ay.getChannelId();
                if (null != e) {
                    let t;
                    (N(e),
                        (t = E.A.getChannel(e)),
                        (t?.type === g.rbe.GUILD_FORUM || t?.type === g.rbe.GUILD_MEDIA) && (0, d.kB)(t));
                    let n = _.Ay.getCurrentSidebarChannelId(e);
                    null != n && N(n);
                }
            }
        } catch (e) {
            T.warn("Error clearing cache and refetching messages", e);
        } finally {
            this._previousAgeVerificationStatus = n;
        }
    };
    actions = {
        POST_CONNECTION_OPEN: this.handlePostConnectionOpen,
        CURRENT_USER_UPDATE: this.handleCurrentUserUpdate,
        MESSAGE_CREATE: S,
    };
}
let O = new C();
n.d(t, {}, { A: O });
