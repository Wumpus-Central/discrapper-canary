n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(164956),
    o = n(734057),
    d = n(927813),
    u = n(661191),
    c = n(112389),
    _ = n(713125),
    E = n(539916);
let f = {},
    A = {},
    h = {},
    I = !1;
function p(e, t, n) {
    return e.map((e) =>
        (function (e, t, n) {
            let i = !1,
                r = [];
            for (let t = 0; t < e.options.length; t++) {
                let a = e.options[t],
                    s = null == n[a.id];
                (s && (i = !0), r.push({ ...a, isUnseen: s }));
            }
            return { ...e, options: r, hasNewAnswers: i, isNew: null == t[e.id] };
        })(e, t, n),
    );
}
function m(e) {
    let { guildId: t, updates: n } = e,
        i = n.onboardingPromptsSeen ?? f[t]?.onboardingPromptsSeen ?? {},
        r = n.onboardingResponsesSeen ?? f[t]?.onboardingResponsesSeen ?? {},
        a = p(n.prompts ?? f[t]?.prompts ?? [], i, r);
    f[t] = { ...f[t], ...n, prompts: a };
}
function g(e, t) {
    if (null == A[e]) return;
    let n = {};
    (Object.keys(A[e]).forEach((i) => {
        !t.includes(i) && A[e][i] ? (n[i] = !0) : t.includes(i) && !1 === A[e][i] && (n[i] = !1);
    }),
        (A[e] = n));
    let i = t.filter((e) => null == n[e] || !0 === n[e]);
    (Object.keys(n).forEach((e) => {
        !0 !== n[e] || t.includes(e) || i.push(e);
    }),
        (f[e] = { ...f[e], responses: i }));
}
let T = [],
    S = [],
    N = [],
    C = [];
class O extends a.Ay.Store {
    static displayName = "GuildOnboardingPromptsStore";
    initialize() {
        this.waitFor(o.A, _.Ay, l.A);
    }
    getOnboardingPromptsForOnboarding(e) {
        return f[e]?.onboardingPrompts ?? T;
    }
    getOnboardingPrompts(e) {
        return f[e]?.prompts ?? T;
    }
    getOnboardingResponses(e) {
        return l.A.isFullServerPreview(e) ? Array.from(l.A.getOnboardingResponses(e) ?? S) : (f[e]?.responses ?? S);
    }
    getSelectedOptions(e) {
        let t = this.getOnboardingResponses(e);
        return this.getOnboardingPrompts(e)
            .map((e) => e.options)
            .flat()
            .filter((e) => t.includes(e.id));
    }
    getOnboardingResponsesForPrompt(e, t) {
        let n = f[e];
        if (null == n) return S;
        let i = n.prompts.find((e) => e.id === t);
        return null == i
            ? S
            : r().intersection(
                  i.options.map((e) => e.id),
                  this.getOnboardingResponses(e),
              );
    }
    getEnabledOnboardingPrompts(e) {
        let t = f[e];
        return l.A.isFullServerPreview(e) ? (t?.prompts ?? T) : null != t && t.enabled ? (t.prompts ?? T) : T;
    }
    getDefaultChannelIds(e) {
        return f[e]?.defaultChannelIds ?? N;
    }
    getEnabled(e) {
        return l.A.isFullServerPreview(e) ? null != f[e] : (f[e]?.enabled ?? !1);
    }
    getOnboardingPrompt(e) {
        return Object.values(f)
            .map((e) => e.prompts)
            .flat()
            .find((t) => t.id === e);
    }
    isLoading() {
        return I;
    }
    shouldFetchPrompts(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : d.A.Millis.HOUR;
        if (I) return !1;
        let n = h[e];
        return null == n || Date.now() - n > t;
    }
    getPendingResponseOptions(e) {
        return A[e];
    }
    ackIdForGuild(e) {
        let t = this.getEnabledOnboardingPrompts(e),
            n = "0";
        return (
            t.forEach((e) => {
                (e.options.forEach((e) => {
                    u.default.compare(e.id, n) > 0 && (n = e.id);
                }),
                    u.default.compare(e.id, n) > 0 && (n = e.id));
            }),
            n
        );
    }
    lastFetchedAt(e) {
        return h[e];
    }
    isAdvancedMode(e) {
        return null != e && f[e]?.mode === E.SD.ONBOARDING_ADVANCED;
    }
    getConnections(e) {
        return f[e]?.connections ?? C;
    }
    getOnboardingConnections(e) {
        let t = f[e];
        if (null == t) return C;
        let n = t.additionalConnections ?? [];
        return 0 === n.length ? (t.connections ?? C) : [...(t.connections ?? []), ...n];
    }
}
let R = new O(s.h, {
    CONNECTION_OPEN: function () {
        ((I = !1), (f = {}));
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        (delete f[t.id], delete A[t.id], delete h[t.id]);
    },
    GUILD_ONBOARDING_PROMPTS_FETCH_START: function () {
        I = !0;
    },
    GUILD_ONBOARDING_PROMPTS_FETCH_SUCCESS: function (e) {
        let {
            guildId: t,
            prompts: n,
            defaultChannelIds: i,
            enabled: r,
            responses: a,
            onboardingPromptsSeen: s,
            onboardingResponsesSeen: l,
            mode: o,
            belowRequirements: d,
            connections: u,
            additionalConnections: E,
        } = e;
        I = !1;
        let A = _.Ay.getOnboardingStatus(t) === _.$o.READY,
            m = p(n, s, l);
        ((f[t] = {
            enabled: r,
            mode: o,
            belowRequirements: d,
            prompts: m,
            onboardingPrompts: m.filter((e) => e.inOnboarding),
            defaultChannelIds: i.filter((e) => (0, c.S)(t, e)),
            responses: A ? [] : a,
            onboardingPromptsSeen: s,
            onboardingResponsesSeen: l,
            connections: u ?? [],
            additionalConnections: E ?? [],
        }),
            A || g(t, a),
            (h[t] = Date.now()));
    },
    GUILD_ONBOARDING_PROMPTS_FETCH_FAILURE: function () {
        I = !1;
    },
    GUILD_ONBOARDING_SELECT_OPTION: function (e) {
        let { guildId: t, optionId: n, selected: i, removedOptionIds: a } = e;
        return (
            !!l.A.isFullServerPreview(t) ||
            (null != f[t] &&
                (null != a && a.length > 0 && r().pullAll(f[t].responses, a),
                i ? f[t].responses.push(n) : r().pull(f[t].responses, n),
                null == A[t] && (A[t] = {}),
                (A[t][n] = i),
                null != a && a.forEach((e) => (A[t][e] = !1)),
                (A[t] = { ...A[t] }),
                !0))
        );
    },
    GUILD_ONBOARDING_UPDATE_RESPONSES_SUCCESS: function (e) {
        let { guildId: t, options: n, prompts_seen: i, options_seen: r } = e;
        g(t, n);
        let a = f[t];
        if (null == a) return !1;
        let s = p(a.prompts, i, r);
        f[t] = {
            ...a,
            prompts: s,
            onboardingPrompts: s.filter((e) => e.inOnboarding),
            onboardingPromptsSeen: i,
            onboardingResponsesSeen: r,
        };
    },
    GUILD_ONBOARDING_PROMPTS_LOCAL_UPDATE: m,
    GUILD_SETTINGS_ONBOARDING_PROMPTS_SAVE_SUCCESS: m,
    GUILD_SETTINGS_DEFAULT_CHANNELS_SAVE_SUCCESS: function (e) {
        let { guildId: t, channelIds: n } = e;
        f[t] = { ...f[t], defaultChannelIds: n };
    },
    GUILD_SETTINGS_ONBOARDING_CONNECTIONS_SAVE_SUCCESS: function (e) {
        let { guildId: t, connections: n } = e;
        if (null == f[t]) return !1;
        f[t] = { ...f[t], connections: n };
    },
    GUILD_SETTINGS_ONBOARDING_SET_MODE: function (e) {
        let { guildId: t, mode: n } = e,
            i = f[t];
        null != i && (i.mode = n);
    },
});
n.d(t, {}, { A: R });
