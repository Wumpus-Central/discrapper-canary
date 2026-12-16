var i,
    r = n(517846),
    a = n(620632),
    s = n(765178),
    l = n(73153),
    o = n(315982),
    d = n(125233),
    c = n(669700),
    u = n(700241),
    _ = n(440121),
    E = n(323484),
    A = n(30076),
    f = n(994500),
    h = n(287809),
    I = n(395422),
    p = n(427262),
    m = n(157559),
    g = n(442433),
    T = n(652215),
    S = n(235627),
    N = n(835002),
    C = n(146587);
let O = [S.w.SPAM, S.w.IGNORED];
function R(e) {
    ((0, g.Z_)(), m.A.show(e));
}
var y =
    (((i = {})[(i.SHOW_ALWAYS = 0)] = "SHOW_ALWAYS"),
    (i[(i.SHOW_ONLY_IF_ACTION_NEEDED = 1)] = "SHOW_ONLY_IF_ACTION_NEEDED"),
    i);
function L(e, t, n, i) {
    let { status: r, body: a } = e,
        s = a && a.code,
        l = i === T.eA$.BLOCKED;
    switch (r) {
        case 429:
            0 === t &&
                R(
                    l
                        ? {
                              title: C.intl.string(C.t.Whhv4w),
                              body: C.intl.string(C.t.GX91jv),
                              confirmText: C.intl.string(C.t.BddRzS),
                          }
                        : {
                              title: C.intl.string(C.t["3D5eox"]),
                              body: C.intl.string(C.t.TuJriJ),
                              confirmText: C.intl.string(C.t.DppXIx),
                          },
                );
            break;
        case 403:
            if (s === T.t02.EMAIL_VERIFICATION_REQUIRED) {
                R({
                    title: C.intl.string(C.t.Gqf33E),
                    body: C.intl.string(C.t.GHOBdx),
                    confirmText: C.intl.string(C.t.HbTSE6),
                    onConfirm: () => {
                        o.R();
                    },
                });
                break;
            }
        default:
            if (s === T.t02.USER_QUARANTINED) ((0, g.Z_)(), (0, u.default)());
            else if ((0, A.O)(r, s)) break;
            else if (s === T.t02.RELATIONSHIP_INVALID_NO_CONFIRMATION) break;
            else if (0 === t) {
                let t = null != n ? (0, I.vU)(s || 0, n) : C.intl.string(C.t.paDJBM),
                    i = s === T.t02.TOO_MANY_BLOCKED_USERS ? C.intl.string(C.t.sIGo1i) : C.intl.string(C.t.fEptJP),
                    r = (0, d.A)(e) ?? (l ? i : t);
                R({
                    title: l ? C.intl.string(C.t.R0RpRX) : C.intl.string(C.t["6moJ8s"]),
                    body: r,
                    confirmText: C.intl.string(C.t.BddRzS),
                });
            }
    }
    throw e;
}
function b(e) {
    e === T.eA$.PENDING_INCOMING
        ? c.Ay.fireSurveyAction(r.w.FRIEND_REQUEST_ACCEPTED)
        : e === T.eA$.NONE && c.Ay.fireSurveyAction(r.w.FRIEND_REQUEST_SENT);
}
let D = {
    async sendRequest(e) {
        let { discordTag: t, context: n, captchaPayload: i, note: r, errorUxConfig: s = 0 } = e,
            [l, o] = t.split("#"),
            d = h.default.findByTag(l, o),
            c = null != d ? f.A.getRelationshipType(d.id) : T.eA$.NONE;
        try {
            let e = await a.Bo.post({
                url: T.Rsh.USER_RELATIONSHIPS(),
                body: { username: l, discriminator: parseInt(o), note: r, ...i },
                context: n,
                oldFormErrors: !0,
                rejectWithError: (0, a.fT)(),
            });
            return (b(c), e);
        } catch (e) {
            L(e, s, t);
        }
    },
    addRelationship(e, t) {
        let {
                userId: n,
                context: i,
                type: s,
                fromFriendSuggestion: l,
                confirmStrangerRequest: o,
                captchaPayload: d,
            } = e,
            u = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            _ = h.default.getUser(n),
            E = f.A.getRelationshipType(n);
        return a.Bo.put({
            url: T.Rsh.USER_RELATIONSHIP(n),
            body: { type: s, from_friend_suggestion: l, confirm_stranger_request: o, ...d },
            context: i,
            oldFormErrors: !0,
            rejectWithError: (0, a.fT)(),
        })
            .then(() => {
                (s === T.eA$.BLOCKED && E !== T.eA$.BLOCKED
                    ? c.Ay.fireSurveyAction(r.w.USER_BLOCKED)
                    : (null == s || s === T.eA$.FRIEND) && b(E),
                    t?.());
            })
            .catch((e) => (L(e, u, p.Ay.getUserTag(_), s), Promise.reject(e)));
    },
    acceptFriendRequest: (e) =>
        D.addRelationship(e, function () {
            s.O.announce(C.intl.string(C.t["3goNa5"]));
        }),
    cancelFriendRequest: (e, t) =>
        D.removeRelationship(e, t, function () {
            s.O.announce(C.intl.string(C.t.pLUaxR));
        }),
    removeFriend(e, t) {
        D.removeRelationship(e, t, function () {
            s.O.announce(C.intl.string(C.t.vGSLa2));
        });
    },
    blockUser: (e, t, n) =>
        D.addRelationship({ userId: e, context: t, type: T.eA$.BLOCKED }, function () {
            s.O.announce((0, E.$)(N.OB.BLOCK_SUCCESS, e, n));
        }),
    unblockUser: (e, t, n, i) =>
        D.removeRelationship(
            e,
            t,
            function () {
                (s.O.announce((0, E.$)(N.OB.UNBLOCK_SUCCESS, e, n)), i?.onSuccess?.());
            },
            i?.onError,
        ),
    removeRelationship: (e, t, n, i) =>
        a.Bo.del({ url: T.Rsh.USER_RELATIONSHIP(e), context: t, oldFormErrors: !0, rejectWithError: (0, a.fT)() })
            .then(() => {
                n?.();
            })
            .catch(() => {
                (s.O.announce(C.intl.string(C.t.n6Jo3E)), i?.());
            }),
    updateRelationship: (e, t) =>
        a.Bo.patch({ url: T.Rsh.USER_RELATIONSHIP(e), body: { nickname: t }, rejectWithError: (0, a.fT)() }),
    fetchRelationships() {
        a.Bo.get({ url: T.Rsh.USER_RELATIONSHIPS(), oldFormErrors: !0, rejectWithError: !0 }).then(
            (e) => l.h.dispatch({ type: "LOAD_RELATIONSHIPS_SUCCESS", relationships: e.body }),
            () => l.h.dispatch({ type: "LOAD_RELATIONSHIPS_FAILURE" }),
        );
    },
    clearPendingRelationships: () =>
        a.Bo.del({
            url: T.Rsh.USER_RELATIONSHIPS(),
            query: { relationship_type: T.eA$.PENDING_INCOMING },
            rejectWithError: (0, a.fT)(),
        })
            .then(() => {
                l.h.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED" });
            })
            .catch(() => {
                s.O.announce(C.intl.string(C.t.n6Jo3E));
            }),
    clearPendingSpamAndIgnored: () =>
        a.Bo.del({
            url: T.Rsh.USER_RELATIONSHIPS(),
            query: { relationship_type: T.eA$.PENDING_INCOMING },
            body: { filters: O },
            rejectWithError: (0, a.fT)(),
        })
            .then(() => {
                l.h.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED", filters: O });
            })
            .catch(() => {
                s.O.announce(C.intl.string(C.t.n6Jo3E));
            }),
    ignoreUser: (e, t, n) =>
        a.Bo.put({ url: T.Rsh.IGNORE_USER(e), context: { location: t }, rejectWithError: (0, a.fT)() })
            .then(() => {
                (l.h.dispatch({ type: "RELATIONSHIP_IGNORE_USER_SUCCESS", userId: e, timestamp: Date.now() }),
                    _.A.showIgnoreSuccessToast(e, n),
                    s.O.announce((0, E.$)(N.OB.IGNORE_SUCCESS, e, n)));
            })
            .catch(() => {
                (_.A.showFailedToast(), s.O.announce(C.intl.string(C.t.n6Jo3E)));
            }),
    unignoreUser: (e, t, n) =>
        a.Bo.del({ url: T.Rsh.IGNORE_USER(e), context: { location: t }, rejectWithError: (0, a.fT)() })
            .then(() => {
                (l.h.dispatch({ type: "RELATIONSHIP_UNIGNORE_USER_SUCCESS", userId: e }),
                    _.A.showUnignoreSuccessToast(e, n),
                    s.O.announce((0, E.$)(N.OB.UNIGNORE_SUCCESS, e, n)));
            })
            .catch(() => {
                (_.A.showFailedToast(), s.O.announce(C.intl.string(C.t.n6Jo3E)));
            }),
};
n.d(t, {}, { A: D, g: y });
