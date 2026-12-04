var i = n(435558),
    r = n(855986),
    a = n(73153),
    s = n(799704),
    l = n(309010),
    o = n(168186);
let d = {};
function c() {
    return ((d = {}), !0);
}
function u(e) {
    return (
        e in d ||
            (d[e] = {
                activeCommand: null,
                activeCommandSection: null,
                activeOptionName: null,
                preferredCommandId: null,
                optionStates: {},
                initialValues: {},
                commandOrigin: null,
            }),
        d[e]
    );
}
function _(e) {
    let {
            channelId: t,
            command: n,
            section: i,
            initialValues: r,
            location: a,
            triggerSection: s,
            queryLength: l,
            sectionName: d,
            query: c,
            searchResultsPosition: _,
            source: E,
            commandOrigin: A,
        } = e,
        f = u(t);
    if (n?.id === f.activeCommand?.id) return !1;
    ((f.activeCommand = n),
        (f.activeCommandSection = i),
        (f.activeOptionName = null),
        (f.preferredCommandId = null),
        (f.initialValues = r ?? {}),
        (f.commandOrigin = A ?? null),
        (f.source = E));
    let h = {};
    return (
        n?.options != null &&
            n.options.forEach((e) => {
                h[e.name] = { isActive: !1, hasValue: !1, lastValidationResult: null, optionValue: null };
            }),
        (f.optionStates = h),
        null != n &&
            (0, o.my)({
                command: n,
                location: a,
                triggerSection: s,
                queryLength: l,
                sectionName: d,
                query: c,
                searchResultsPosition: _,
                source: E,
            }),
        !0
    );
}
function E(e) {
    let { channelId: t, commandId: n } = e,
        i = u(t);
    return (
        n !== i.preferredCommandId &&
        (null !== i.preferredCommandId || n !== (i.activeCommand?.id ?? null)) &&
        ((i.activeCommand = null), (i.activeOptionName = null), (i.preferredCommandId = n), (i.optionStates = {}), !0)
    );
}
function A(e) {
    let { channelId: t, changedOptionStates: n } = e,
        i = u(t),
        r = { ...i.optionStates };
    for (let [e, t] of Object.entries(n)) {
        if (!(e in i.optionStates)) continue;
        if (!(void 0 !== t.hasValue ? t.hasValue : r[e].hasValue)) {
            ((r[e] = {
                hasValue: !1,
                isActive: !1,
                lastValidationResult: null,
                optionValue: null,
                location: void 0,
                length: void 0,
            }),
                i.activeOptionName === e && (i.activeOptionName = null));
            continue;
        }
        let n = r[e];
        ((r[e] = {
            hasValue: !0,
            isActive: void 0 !== t.isActive ? t.isActive : n.isActive,
            lastValidationResult: void 0 !== t.lastValidationResult ? t.lastValidationResult : n.lastValidationResult,
            optionValue: t.optionValue ?? n.optionValue,
            location: t.location ?? n.location,
            length: t.length ?? n.length,
        }),
            void 0 !== t.isActive &&
                (t.isActive
                    ? (null != i.activeOptionName &&
                          i.activeOptionName !== e &&
                          ((r[i.activeOptionName] = { ...r[i.activeOptionName] }),
                          (r[i.activeOptionName].isActive = !1)),
                      (i.activeOptionName = e))
                    : e === i.activeOptionName && (i.activeOptionName = null)));
    }
    return ((i.optionStates = r), !0);
}
let f = [];
class h extends r.Ay.Store {
    static displayName = "ApplicationCommandStore";
    initialize() {
        (this.waitFor(s.Ay, l.Ay),
            s.Ay.addChangeListener(() => {
                let e = l.Ay.getChannelId();
                if (null == e) return ((d = {}), !0);
                let t = s.Ay.getCurrentSidebarChannelId(e);
                if (null != t && t in d) return !1;
                d = e in d ? { [e]: d[e] } : {};
            }));
    }
    getActiveCommand(e) {
        return u(e).activeCommand;
    }
    getActiveCommandSection(e) {
        return u(e).activeCommandSection;
    }
    getActiveOptionName(e) {
        return u(e).activeOptionName;
    }
    getActiveOption(e) {
        let t = u(e);
        return t.activeCommand?.options?.find((e) => e.name === t.activeOptionName) ?? null;
    }
    getPreferredCommandId(e) {
        return u(e).preferredCommandId;
    }
    getOptionStates(e) {
        return u(e).optionStates;
    }
    getOptionState(e, t) {
        return u(e).optionStates[t];
    }
    getCommandOrigin(e) {
        return u(e).commandOrigin;
    }
    getSource(e) {
        return u(e).source;
    }
    getOption(e, t) {
        let n = u(e);
        return n.activeCommand?.options?.find((e) => e.name === t);
    }
    getMentionInputErrorLocations(e) {
        return u(e).mentionInputErrorLocations ?? f;
    }
    getState(e) {
        return { ...u(e) };
    }
}
let I = new h(a.h, {
    CONNECTION_OPEN: c,
    CHANNEL_SELECT: c,
    LOGOUT: c,
    APPLICATION_COMMAND_SET_ACTIVE_COMMAND: _,
    APPLICATION_COMMAND_SET_PREFERRED_COMMAND: E,
    APPLICATION_COMMAND_UPDATE_OPTIONS: A,
    APPLICATION_COMMAND_UPDATE_CHANNEL_STATE: function (e) {
        let { channelId: t, preferredCommandId: n, command: i, section: r, location: a, changedOptionStates: s } = e,
            l = _({
                type: "APPLICATION_COMMAND_SET_ACTIVE_COMMAND",
                channelId: t,
                command: i,
                section: r,
                location: a,
            }),
            o = E({ type: "APPLICATION_COMMAND_SET_PREFERRED_COMMAND", channelId: t, commandId: n }),
            d = A({ type: "APPLICATION_COMMAND_UPDATE_OPTIONS", channelId: t, changedOptionStates: s });
        return l || o || d;
    },
    APPLICATION_COMMAND_SET_MENTION_INPUT_ERROR: function (e) {
        let { channelId: t, locations: n } = e,
            r = u(t);
        return !(0, i.isEqual)(r.mentionInputErrorLocations ?? f, n) && ((r.mentionInputErrorLocations = n), !0);
    },
});
n.d(t, {}, { A: I });
