var i = n(855986),
    r = n(73153),
    a = n(155718),
    s = n(149468),
    l = n(723702),
    o = n(861382),
    d = n(652215);
let c = new Map(),
    u = new Map(),
    _ = new Map();
function E(e) {
    return (
        u.has(e) ||
            u.set(e, {
                commandId: o.A.getActiveCommand(e)?.id,
                optionName: o.A.getActiveOptionName(e),
                optionNameToAutocompleteQueries: new Map(),
                optionNameToLastResults: new Map(),
                optionNameToNonce: new Map(),
                optionNameToLastQuery: new Map(),
                optionNameToContextKey: new Map(),
                optionNameToFailedQuery: new Map(),
                lastErrored: !1,
                lastResponseNonce: void 0,
            }),
        u.get(e)
    );
}
function f() {
    return (c.clear(), u.clear(), !0);
}
let A = (0, l.xl)();
function h(e) {
    let { channelId: t, command: n } = e;
    I(t, n?.id);
}
function I(e, t) {
    let n = o.A.getActiveOptionName(e),
        i = u.get(e);
    return (
        null != i &&
        (t !== i.commandId || n !== i.optionName) &&
        (null != t &&
            t !== i.commandId &&
            (i.optionNameToLastResults.clear(),
            i.optionNameToNonce.clear(),
            i.optionNameToLastQuery.clear(),
            i.optionNameToContextKey.clear(),
            i.optionNameToFailedQuery.clear(),
            i.optionNameToAutocompleteQueries.clear()),
        (i.lastErrored = !1),
        (i.commandId = t),
        (i.optionName = n),
        !0)
    );
}
class p extends i.Ay.Store {
    static displayName = "ApplicationCommandAutocompleteStore";
    initialize() {
        this.waitFor(o.A);
    }
    getLastErrored(e) {
        return E(e).lastErrored;
    }
    getAutocompleteFailed(e, t, n) {
        return E(e).optionNameToFailedQuery.get(t) === n;
    }
    getAutocompleteChoices(e, t, n) {
        let i = E(e);
        return i.optionNameToAutocompleteQueries.get(t)?.get(n);
    }
    getAutocompleteLastChoices(e, t) {
        return E(e).optionNameToLastResults.get(t);
    }
    getLastResponseNonce(e) {
        return E(e).lastResponseNonce;
    }
}
let m = new p(r.h, {
    CONNECTION_OPEN: f,
    LOGOUT: f,
    CHANNEL_SELECT: f,
    APPLICATION_COMMAND_AUTOCOMPLETE_REQUEST: function (e) {
        let { nonce: t, channelId: n, query: i, name: r, contextKey: a } = e,
            s = E(n);
        if (
            (s.optionNameToContextKey.get(r) !== a &&
                (s.optionNameToContextKey.set(r, a),
                s.optionNameToAutocompleteQueries.delete(r),
                s.optionNameToLastResults.delete(r),
                s.optionNameToLastQuery.delete(r)),
            s.optionNameToLastQuery.get(r) === i)
        )
            return !1;
        s.optionNameToLastQuery.set(r, i);
        let l = s.optionNameToAutocompleteQueries.get(r)?.get(i);
        if (null != l) return ((s.lastErrored = !1), s.optionNameToLastResults.set(r, l), !0);
        let o = s.optionNameToNonce.get(r);
        if (
            (null != o && c.delete(o),
            c.set(t, { channelId: n, query: i, name: r }),
            _.set(t, new Date()),
            s.optionNameToNonce.set(r, t),
            s.optionNameToFailedQuery.delete(r),
            s.lastErrored)
        )
            return ((s.lastErrored = !1), !0);
    },
    APPLICATION_COMMAND_AUTOCOMPLETE_RESPONSE: function (e) {
        let { choices: t, nonce: n } = e,
            i = c.get(n);
        if (null == i) return !1;
        c.delete(n);
        let r = E(i.channelId);
        null == r.optionNameToAutocompleteQueries.get(i.name) &&
            r.optionNameToAutocompleteQueries.set(i.name, new Map());
        let l = A && o.A.getActiveOption(i.channelId)?.type === a.n4.INTEGER,
            u =
                t?.map((e) => {
                    let { value: t, name_localized: n, name: i } = e;
                    return { displayName: n ?? i, name: i, value: (t = l ? Number(t) : t) };
                }) ?? [],
            f = _.get(n),
            h = null != f ? new Date().getTime() - f.getTime() : 0;
        return (
            (0, s.zV)(d.HAw.APPLICATION_COMMAND_OPTION_STRING_AUTOCOMPLETE_PERFORMANCE, {
                duration_ms: h,
                error: !1,
                num_options: u.length,
            }),
            _.delete(n),
            r.optionNameToAutocompleteQueries.get(i.name)?.set(i.query, u),
            r.optionNameToLastQuery.get(i.name) === i.query &&
                ((r.lastErrored = !1), r.optionNameToLastResults.set(i.name, u)),
            (r.lastResponseNonce = n),
            !0
        );
    },
    INTERACTION_FAILURE: function (e) {
        let { nonce: t } = e;
        if (null == t) return !1;
        let n = c.get(t);
        if (null == n) return !1;
        c.delete(t);
        let i = _.get(t),
            r = null != i ? new Date().getTime() - i.getTime() : 0;
        ((0, s.zV)(d.HAw.APPLICATION_COMMAND_OPTION_STRING_AUTOCOMPLETE_PERFORMANCE, { duration_ms: r, error: !0 }),
            _.delete(t));
        let a = E(n.channelId);
        return (
            (a.lastErrored = !0),
            a.optionNameToNonce.get(n.name) === t && a.optionNameToFailedQuery.set(n.name, n.query),
            !0
        );
    },
    APPLICATION_COMMAND_SET_ACTIVE_COMMAND: h,
    APP_LAUNCHER_SET_ACTIVE_COMMAND: h,
    APPLICATION_COMMAND_UPDATE_CHANNEL_STATE: function (e) {
        let { channelId: t, command: n } = e;
        I(t, n?.id);
    },
});
n.d(t, {}, { A: m });
