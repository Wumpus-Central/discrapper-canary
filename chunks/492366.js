n.d(t, { g: () => b, A: () => M });
var i,
    r = n(517846),
    a = n(620632),
    s = n(765178),
    l = n(73153),
    o = n(315982),
    d = n(125233),
    u = n(652215),
    c = n(235627),
    _ = n(517273),
    E = n(146587),
    f = n(669700),
    A = n(700241),
    h = n(440121),
    I = n(323484),
    p = n(30076),
    m = n(417869),
    g = n(994500),
    T = n(287809),
    S = n(395422),
    N = n(427262),
    C = n(157559),
    O = n(442433),
    R = n(835002);
let y = [c.w.SPAM, c.w.IGNORED];
function L(e) {
    ((0, O.Z_)(), C.A.show(e));
}
var b =
    (((i = {})[(i.SHOW_ALWAYS = 0)] = "SHOW_ALWAYS"),
    (i[(i.SHOW_ONLY_IF_ACTION_NEEDED = 1)] = "SHOW_ONLY_IF_ACTION_NEEDED"),
    i);
function D(e, t, n, i) {
    let { status: r, body: a } = e,
        s = a && a.code,
        l = i === u.eA$.BLOCKED;
    switch (r) {
        case 429:
            0 === t &&
                L(
                    l
                        ? {
                              title: E.intl.string(E.t.Whhv4w),
                              body: E.intl.string(E.t.GX91jv),
                              confirmText: E.intl.string(E.t.BddRzS),
                          }
                        : {
                              title: E.intl.string(E.t["3D5eox"]),
                              body: E.intl.string(E.t.TuJriJ),
                              confirmText: E.intl.string(E.t.DppXIx),
                          },
                );
            break;
        case 403:
            if (s === u.t02.EMAIL_VERIFICATION_REQUIRED) {
                L({
                    title: E.intl.string(E.t.Gqf33E),
                    body: E.intl.string(E.t.GHOBdx),
                    confirmText: E.intl.string(E.t.HbTSE6),
                    onConfirm: () => {
                        o.R();
                    },
                });
                break;
            }
        default:
            if (s === u.t02.USER_QUARANTINED) ((0, O.Z_)(), (0, A.default)());
            else if ((0, p.O)(r, s)) break;
            else if (s === u.t02.RELATIONSHIP_INVALID_NO_CONFIRMATION) break;
            else if (0 === t) {
                let t = null != n ? (0, S.vU)(s || 0, n) : E.intl.string(E.t.paDJBM),
                    i = s === u.t02.TOO_MANY_BLOCKED_USERS ? E.intl.string(E.t.sIGo1i) : E.intl.string(E.t.fEptJP),
                    r = (0, d.A)(e) ?? (l ? i : t);
                L({
                    title: l ? E.intl.string(E.t.R0RpRX) : E.intl.string(E.t["6moJ8s"]),
                    body: r,
                    confirmText: E.intl.string(E.t.BddRzS),
                });
            }
    }
    throw e;
}
function v(e) {
    e === u.eA$.PENDING_INCOMING
        ? f.Ay.fireSurveyAction(r.w.FRIEND_REQUEST_ACCEPTED)
        : e === u.eA$.NONE && f.Ay.fireSurveyAction(r.w.FRIEND_REQUEST_SENT);
}
let P = {
        async sendRequest(e) {
            let { discordTag: t, context: n, captchaPayload: i, note: r, errorUxConfig: s = 0 } = e,
                [l, o] = t.split("#"),
                d = T.default.findByTag(l, o),
                c = null != d ? g.A.getRelationshipType(d.id) : u.eA$.NONE;
            try {
                let e = await a.Bo.post({
                    url: u.Rsh.USER_RELATIONSHIPS(),
                    body: { username: l, discriminator: parseInt(o), note: r, ...i },
                    context: n,
                    oldFormErrors: !0,
                    rejectWithError: (0, a.fT)(),
                });
                return (v(c), e);
            } catch (e) {
                D(e, s, t);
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
                    steamAccountId: c,
                } = e,
                A = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
                h = T.default.getUser(n),
                I = g.A.getRelationshipType(n),
                p = (function (e) {
                    let { location: t, steamAccountId: n, relationshipType: i, type: r, accounts: a } = e;
                    if (
                        null == n ||
                        ("add_friend_steam_modal" !== t && "mobile_nuf_steam_contact_sync" !== t) ||
                        (null != r && r !== u.eA$.FRIEND) ||
                        (i !== u.eA$.NONE && i !== u.eA$.SUGGESTION)
                    )
                        return;
                    let s = a.filter((e) => e.type === u.fg2.STEAM && !e.revoked);
                    if (1 !== s.length) return;
                    let [l] = s;
                    if (l.id !== n || "string" != typeof l.name || 0 === l.name.trim().length) return;
                    let o = l.name.replace(/\s+/g, " ").trim(),
                        d = E.intl.formatToPlainString(_.default.WP1h68, { name: o });
                    return d.length <= 120 ? d : void 0;
                })({
                    location: i?.location,
                    steamAccountId: c,
                    relationshipType: I,
                    type: s,
                    accounts: m.A.getAccounts(),
                });
            return a.Bo.put({
                url: u.Rsh.USER_RELATIONSHIP(n),
                body: {
                    type: s,
                    from_friend_suggestion: l,
                    confirm_stranger_request: o,
                    ...(null == p ? {} : { note: p }),
                    ...d,
                },
                context: i,
                oldFormErrors: !0,
                rejectWithError: (0, a.fT)(),
            })
                .then(() => {
                    (s === u.eA$.BLOCKED && I !== u.eA$.BLOCKED
                        ? f.Ay.fireSurveyAction(r.w.USER_BLOCKED)
                        : (null == s || s === u.eA$.FRIEND) && v(I),
                        t?.());
                })
                .catch((e) => (D(e, A, N.Ay.getUserTag(h), s), Promise.reject(e)));
        },
        acceptFriendRequest: (e) =>
            P.addRelationship(e, function () {
                s.O.announce(E.intl.string(E.t["3goNa5"]));
            }),
        cancelFriendRequest: (e, t) =>
            P.removeRelationship(e, t, function () {
                s.O.announce(E.intl.string(E.t.pLUaxR));
            }),
        removeFriend(e, t) {
            P.removeRelationship(e, t, function () {
                s.O.announce(E.intl.string(E.t.vGSLa2));
            });
        },
        blockUser: (e, t, n) =>
            P.addRelationship({ userId: e, context: t, type: u.eA$.BLOCKED }, function () {
                s.O.announce((0, I.$)(R.OB.BLOCK_SUCCESS, e, n));
            }),
        unblockUser: (e, t, n, i) =>
            P.removeRelationship(
                e,
                t,
                function () {
                    (s.O.announce((0, I.$)(R.OB.UNBLOCK_SUCCESS, e, n)), i?.onSuccess?.());
                },
                i?.onError,
            ),
        removeRelationship: (e, t, n, i) =>
            a.Bo.del({ url: u.Rsh.USER_RELATIONSHIP(e), context: t, oldFormErrors: !0, rejectWithError: (0, a.fT)() })
                .then(() => {
                    n?.();
                })
                .catch(() => {
                    (s.O.announce(E.intl.string(E.t.n6Jo3E)), null != i ? i() : h.A.showFailedToast());
                }),
        updateRelationship: (e, t) =>
            a.Bo.patch({ url: u.Rsh.USER_RELATIONSHIP(e), body: { nickname: t }, rejectWithError: (0, a.fT)() }),
        fetchRelationships() {
            a.Bo.get({ url: u.Rsh.USER_RELATIONSHIPS(), oldFormErrors: !0, rejectWithError: !0 }).then(
                (e) => l.h.dispatch({ type: "LOAD_RELATIONSHIPS_SUCCESS", relationships: e.body }),
                () => l.h.dispatch({ type: "LOAD_RELATIONSHIPS_FAILURE" }),
            );
        },
        clearPendingRelationships: () =>
            a.Bo.del({
                url: u.Rsh.USER_RELATIONSHIPS(),
                query: { relationship_type: u.eA$.PENDING_INCOMING },
                rejectWithError: (0, a.fT)(),
            })
                .then(() => {
                    l.h.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED" });
                })
                .catch(() => {
                    s.O.announce(E.intl.string(E.t.n6Jo3E));
                }),
        clearPendingSpamAndIgnored: () =>
            a.Bo.del({
                url: u.Rsh.USER_RELATIONSHIPS(),
                query: { relationship_type: u.eA$.PENDING_INCOMING },
                body: { filters: y },
                rejectWithError: (0, a.fT)(),
            })
                .then(() => {
                    l.h.dispatch({ type: "RELATIONSHIP_PENDING_INCOMING_REMOVED", filters: y });
                })
                .catch(() => {
                    s.O.announce(E.intl.string(E.t.n6Jo3E));
                }),
        ignoreUser: (e, t, n) =>
            a.Bo.put({ url: u.Rsh.IGNORE_USER(e), context: { location: t }, rejectWithError: (0, a.fT)() })
                .then(() => {
                    (l.h.dispatch({ type: "RELATIONSHIP_IGNORE_USER_SUCCESS", userId: e, timestamp: Date.now() }),
                        h.A.showIgnoreSuccessToast(e, n),
                        s.O.announce((0, I.$)(R.OB.IGNORE_SUCCESS, e, n)));
                })
                .catch(() => {
                    (h.A.showFailedToast(), s.O.announce(E.intl.string(E.t.n6Jo3E)));
                }),
        unignoreUser: (e, t, n) =>
            a.Bo.del({ url: u.Rsh.IGNORE_USER(e), context: { location: t }, rejectWithError: (0, a.fT)() })
                .then(() => {
                    (l.h.dispatch({ type: "RELATIONSHIP_UNIGNORE_USER_SUCCESS", userId: e }),
                        h.A.showUnignoreSuccessToast(e, n),
                        s.O.announce((0, I.$)(R.OB.UNIGNORE_SUCCESS, e, n)));
                })
                .catch(() => {
                    (h.A.showFailedToast(), s.O.announce(E.intl.string(E.t.n6Jo3E)));
                }),
    },
    M = P;
