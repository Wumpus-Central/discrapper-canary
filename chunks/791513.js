(n.d(t, { xu: () => el, go: () => em, wF: () => eg, Ay: () => en }), n(321073), n(667532));
var i = n(284009),
    r = n.n(i),
    a = n(435558),
    s = n.n(a),
    l = n(933958),
    o = n(587895),
    d = n(309698),
    u = n(717125),
    c = n(473529),
    _ = n(698441),
    E = n(164956),
    f = n(855986),
    A = n(73153);
let h = {
        enable_recently_active: "Enable recently active channels",
        theme_setting_in_account_sheet: "Show theme settings in the Account action sheet",
        nav_experiment_server_drawer_enabled: "[NavI] Enable expandable server drawer",
        show_icymi_debug_scores: "Show ICYMI debug scores",
        channel_list_scrim: "Dim the channel list when chat appears",
        mana_radio_large_variant: "Larger Radio",
        mana_checkbox_large_variant: "Larger Checkbox",
        mana_switch_large_variant: "Larger Switch",
        show_header_debug_info: "Show header component debug overlays",
    },
    I = {};
class p extends f.Ay.DeviceSettingsStore {
    static displayName = "DevToolsDesignTogglesStore";
    static persistKey = "DevToolsDesignTogglesStore";
    getUserAgnosticState() {
        return { toggleStates: I };
    }
    initialize(e) {
        for (var t in h) {
            let n = e?.toggleStates?.[t] ?? !1;
            I[t] = n;
        }
    }
    get(e) {
        return I[e] ?? !1;
    }
    set(e, t) {
        return ((I[e] = t), t);
    }
    all() {
        return I;
    }
    allWithDescriptions() {
        return Object.entries(I).map((e) => {
            let [t, n] = e;
            return [t, n, h[t]];
        });
    }
}
let m = new p(A.h, {
    DEV_TOOLS_DESIGN_TOGGLE_SET: function (e) {
        I[e.toggle] = e.value;
    },
});
var g = n(734057),
    T = n(309010),
    S = n(543465);
let N = {},
    C = {},
    O = {};
function R() {
    let e = T.Ay.getChannelId();
    if (null == e) return;
    let t = g.A.getChannel(e);
    if (null == t || null == t.guild_id) return;
    let n = t.guild_id;
    if (
        (null == O[e] && (O[e] = 0),
        t.isThread() || (S.Ay.isOptInEnabled(n) && !S.Ay.isChannelOrParentOptedIn(n, t.id)))
    ) {
        (delete O[e], null != N[n] && N[n].delete(e));
        return;
    }
    return (O[e]++, null == N[n] && (N[n] = new Set()), S.Ay.isFavorite(n, e))
        ? void N[n].delete(e)
        : (null == C[n] || !C[n].has(e)) && O[e] > 50
          ? (N[n].add(e), !0)
          : void 0;
}
class y extends f.Ay.PersistedStore {
    static displayName = "FavoritesSuggestionStore";
    static persistKey = "FavoritesSuggestionStore";
    initialize(e) {
        if ((this.waitFor(g.A, T.Ay, S.Ay), this.syncWith([T.Ay], R), null == e)) return;
        let { suggestedChannels: t, dismissedSuggestions: n, channelOpensByChannelId: i } = e;
        if (null != t) for (let e in t) N[e] = new Set(t[e]) ?? new Set();
        if (null != n) for (let e in n) C[e] = new Set(n[e]) ?? new Set();
        O = i ?? {};
    }
    getSuggestedChannelId(e) {
        return null;
    }
    getState() {
        return { suggestedChannels: {}, dismissedSuggestions: {}, channelOpensByChannelId: {} };
    }
}
let L = new y(A.h, {
        DISMISS_FAVORITE_SUGGESTION: function (e) {
            let { guildId: t, channelId: n } = e;
            return (null == C[t] && (C[t] = new Set()), C[t].add(n), N[t].delete(n), !0);
        },
    }),
    b = new Set();
class D extends f.Ay.PersistedStore {
    static displayName = "RecentlyActiveCollapseStore";
    static persistKey = "RecentlyActiveCollapseStore";
    initialize(e) {
        (b.clear(), e?.guilds.forEach((e) => b.add(e)));
    }
    isCollapsed(e) {
        return b.has(e);
    }
    getState() {
        return { guilds: b };
    }
}
let v = new D(A.h, {
    SET_RECENTLY_ACTIVE_COLLAPSED: function (e) {
        let { guildId: t, collapsed: n } = e;
        n ? b.add(t) : b.delete(t);
    },
});
var P = n(395504),
    M = n(454058),
    U = n(272720),
    w = n(278976),
    G = n(863005),
    x = n(152007),
    k = n(95701),
    F = n(924985),
    B = n(945886),
    V = n(71393),
    H = n(576705),
    j = n(217366),
    W = n(977997),
    Y = n(607567),
    K = n(403362),
    $ = n(661191),
    z = n(669715),
    X = n(551851),
    q = n(281405),
    Q = n(652215),
    J = n(746080),
    Z = n(818348);
let ee = "placeholder-channel-id",
    et = new Set([String(q.n.GUILD_DIRECTORY)]);
class en {
    guilds = {};
    _areGuildActionRowsUpdated(e, t) {
        return !s().isEqual(
            this.guilds[e]
                ?.getGuildActionSection()
                .getRows()
                .filter((e) => !et.has(e)),
            t,
        );
    }
    _areChannelNoticeRowsUpdated(e, t) {
        return !s().isEqual(this.guilds[e]?.getChannelNoticeSection().getRows(), t);
    }
    _areGuildVocalChannelsInRecentsInNeedOfAppearingInActiveNow(e) {
        let t = this.guilds[e];
        if (null == t) return !1;
        let n = t.getCategoryFromSection(t.voiceChannelsSectionNumber),
            i = t.getCategoryFromSection(t.recentsSectionNumber);
        for (let e in i.channels) {
            let t = i.channels[e];
            if (
                2 === t.renderLevel &&
                t.record.isGuildVocal() &&
                null == n.channels[t.id] &&
                s().some(W.A.getVoiceStatesForChannel(t.id)) &&
                j.Ay.getMentionCount(t.id) > 0
            )
                return !0;
        }
        return !1;
    }
    getGuild(e, t, n) {
        return (
            (!(e in this.guilds) ||
                this._areGuildActionRowsUpdated(e, t) ||
                this._areChannelNoticeRowsUpdated(e, n) ||
                this._areGuildVocalChannelsInRecentsInNeedOfAppearingInActiveNow(e)) &&
                (this.guilds[e] = new ei(e, t, n)),
            this.guilds[e]
        );
    }
    getGuildChannelRowsOnly(e) {
        return (e in this.guilds || (this.guilds[e] = new ei(e, [], [])), this.guilds[e]);
    }
    clear() {
        this.guilds = {};
    }
    clearGuildId(e) {
        return null != e && e in this.guilds && (delete this.guilds[e], !0);
    }
    updateRecentsCategory(e) {
        return null != e && e in this.guilds && (this.guilds[e]?.updateRecentsCategory() ?? !1);
    }
    nonPositionalChannelIdUpdate(e) {
        let t = g.A.getBasicChannel(e);
        return (
            null != t &&
            null != t.guild_id &&
            null != this.guilds[t.guild_id] &&
            (t instanceof k.YB || null != (t = g.A.getChannel(e))) &&
            this.nonPositionalChannelUpdate(t)
        );
    }
    nonPositionalChannelUpdate(e) {
        if (null == e.guild_id) return !1;
        let t = this.guilds[e.guild_id];
        if (null == t) return !1;
        let n = !1;
        return (
            e.isThread() && (n = this.nonPositionalChannelIdUpdate(e.parent_id)), t.nonPositionalChannelUpdate(e) || n
        );
    }
    updateSubtitles(e, t) {
        (null == e ? Object.values(this.guilds) : e in this.guilds ? [this.guilds[e]] : []).forEach((e) =>
            e.updateSubtitles(t),
        );
    }
}
class ei {
    id;
    hideMutedChannels;
    favoritesSectionNumber;
    recentsSectionNumber;
    voiceChannelsSectionNumber;
    mutedChannelIds;
    optedInChannels;
    optInEnabled;
    hideResourceChannels;
    favoriteChannelIds;
    suggestedFavoriteChannelId;
    collapsedCategoryIds;
    moderatorReportChannelId;
    moderatorReportChannelEnabled;
    categories;
    noParentCategory;
    favoritesCategory;
    recentsCategory;
    voiceChannelsCategory;
    guildActionSection;
    channelNoticeSection;
    sortedNamedCategories = null;
    sections = null;
    rows = null;
    firstVoiceChannel = void 0;
    allChannelsById = null;
    version = 0;
    constructor(e, t, n) {
        ((this.id = e),
            (this.hideMutedChannels = S.Ay.isGuildCollapsed(this.id)),
            (this.mutedChannelIds = S.Ay.getMutedChannels(this.id)),
            (this.optedInChannels =
                S.Ay.getOptedInChannelsWithPendingUpdates(this.id) ?? S.Ay.getOptedInChannels(this.id)),
            (this.optInEnabled = (0, P.WW)(this.id)),
            (this.hideResourceChannels = (0, c.K)(this.id)),
            (this.favoriteChannelIds = new Set(S.Ay.getGuildFavorites(this.id) ?? [])),
            (this.suggestedFavoriteChannelId = L.getSuggestedChannelId(this.id)),
            (this.collapsedCategoryIds = F.A.getCollapsedCategories()));
        let i = g.A.getMutableGuildChannelsForGuild(this.id),
            a = V.A.getGuild(this.id);
        ((this.moderatorReportChannelId = null != a ? (0, U.A)(a) : null),
            (this.moderatorReportChannelEnabled = null != a && (0, w.A)(a)));
        let l = {},
            o = [],
            d = {};
        for (let e in i) {
            let t = i[e];
            t.type === Q.rbe.GUILD_CATEGORY && ((l[t.id] = t), (d[t.id] = []));
        }
        let u = [],
            _ = [],
            E = [],
            f = this.initializationData;
        for (let e in i) {
            let t = i[e];
            if (t.type !== Q.rbe.GUILD_CATEGORY && t.type !== Q.rbe.GUILD_SPACE) {
                if (t.type === Q.rbe.GUILD_DIRECTORY) {
                    null == a || a.features.has(Q.GuildFeatures.HUB) || E.push(t);
                    continue;
                }
                (eN(this, t, f)
                    ? u.push(t)
                    : (t.type === Q.rbe.GUILD_VOICE || t.type === Q.rbe.GUILD_STAGE_VOICE) &&
                      (null != t.parent_id && null != l[t.parent_id] && _.push(l[t.parent_id]), _.push(t)),
                    null != t.parent_id && t.parent_id in d ? d[t.parent_id].push(t) : o.push(t));
            }
        }
        for (let e in ((this.categories = {}), d)) this.categories[e] = new es(this, l[e], d[e], f);
        ((this.recentsSectionNumber = 3),
            (this.favoritesSectionNumber = 2),
            (this.noParentCategory = new ea(this, o, f)),
            (this.favoritesCategory = new el(this, f)),
            (this.recentsCategory = m.get("enable_recently_active") ? new eo(this, i, f) : new ed(this, u, f)),
            (this.voiceChannelsCategory = new eu(this, _, l, f)),
            (this.guildActionSection = new e_(t, E.length > 0)),
            (this.channelNoticeSection = new ec(n)),
            r()(!("null" in this.categories), "somehow a null got into categories"),
            (this.voiceChannelsSectionNumber = 5 + s().size(this.categories)));
    }
    get initializationData() {
        return {
            selectedChannel: g.A.getChannel(T.Ay.getChannelId()),
            selectedVoiceChannelId: T.Ay.getVoiceChannelId(),
            activeJoinedRelevantThreads: G.A.getActiveJoinedRelevantThreadsForGuild(this.id),
            activeJoinedUnreadThreads: G.A.getActiveJoinedUnreadThreadsForGuild(this.id),
        };
    }
    invalidate() {
        ((this.sections = null),
            (this.rows = null),
            (this.sortedNamedCategories = null),
            (this.firstVoiceChannel = void 0),
            this.version++);
    }
    getSortedNamedCategories() {
        return (null == this.sortedNamedCategories && this.getRows(), this.sortedNamedCategories);
    }
    getSortedCategories() {
        return [
            this.favoritesCategory,
            this.recentsCategory,
            this.noParentCategory,
            ...this.getSortedNamedCategories(),
            this.voiceChannelsCategory,
        ];
    }
    getSections() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return (null == this.sections && (this.sections = this.getRows().map((e) => e.length)), e)
            ? [...this.sections]
            : this.sections;
    }
    getRows() {
        if (null == this.rows) {
            ((this.sortedNamedCategories = s().sortBy(Object.values(this.categories), (e) => e.record.position)),
                (this.rows = [
                    this.channelNoticeSection,
                    this.guildActionSection,
                    this.favoritesCategory,
                    this.recentsCategory,
                    this.noParentCategory,
                    ...this.sortedNamedCategories,
                    this.voiceChannelsCategory,
                ].map((e) => e.getRows())));
            let e = 0;
            for (let t of [this.noParentCategory, ...this.sortedNamedCategories])
                for (let n of ((t.position = ++e), t.getShownChannelIds())) t.channels[n].position = ++e;
        }
        return this.rows;
    }
    getCategoryFromSection(e) {
        switch (e) {
            case 0:
                throw Error("Invalid section. Use getChannelNoticeSection instead");
            case 1:
                throw Error("Invalid section. Use getGuildActionSection instead");
            case 2:
                return this.favoritesCategory;
            case 4:
                return this.noParentCategory;
            case this.recentsSectionNumber:
                return this.recentsCategory;
            case this.voiceChannelsSectionNumber:
                return this.voiceChannelsCategory;
            default:
                return this.getSortedNamedCategories()[e - 5];
        }
    }
    getNamedCategoryFromSection(e) {
        return (
            (e -= 5),
            r()(e >= 0 && e < this.getSortedNamedCategories().length, `invalid section index ${e}`),
            this.getSortedNamedCategories()[e]
        );
    }
    getGuildActionSection() {
        return this.guildActionSection;
    }
    getChannelNoticeSection() {
        return this.channelNoticeSection;
    }
    getChannelFromSectionRow(e, t) {
        let n = this.getCategoryFromSection(e);
        if (null == n) return null;
        let i = n.channels[n.getShownChannelIds()[t]];
        return null == i ? null : { category: n, channel: i };
    }
    isPlaceholderRow(e, t) {
        return (r()(e > 1, "Invalid section"), e !== this.recentsSectionNumber && this.getRows()[e][t] === ee);
    }
    getFirstVoiceChannel(e) {
        if (void 0 === this.firstVoiceChannel) {
            if (
                ((this.firstVoiceChannel = this.favoritesCategory.getFirstVoiceChannel(e)),
                null != this.firstVoiceChannel ||
                    ((this.firstVoiceChannel = this.noParentCategory.getFirstVoiceChannel(e)),
                    null != this.firstVoiceChannel))
            )
                return this.firstVoiceChannel;
            for (let t of this.getSortedNamedCategories())
                if (null != t.getFirstVoiceChannel(e)) {
                    this.firstVoiceChannel = t.getFirstVoiceChannel(e);
                    break;
                }
        }
        return this.firstVoiceChannel;
    }
    getSectionRowsFromChannel(e) {
        let t = (function (e) {
            if (null == e) return null;
            if (eC.has(e)) return e;
            let t = g.A.getChannel(e);
            return t?.isDirectory() ? q.n.GUILD_DIRECTORY : null;
        })(e);
        if (null != t) return [{ row: this.getGuildActionSection().getRows().indexOf(t), section: 1 }];
        let n = [],
            i = g.A.getChannel(e);
        if (null == i || null == e) return n;
        let r = i.isThread();
        if ((r && (i = g.A.getChannel(i.parent_id)), null == i)) return n;
        let a = this.favoritesCategory.getShownChannelIds().indexOf(i.id);
        a >= 0 && n.push({ section: 2, row: a });
        let l = this.recentsCategory.getShownChannelIds().indexOf(i.id);
        if ((l >= 0 && n.push({ section: this.recentsSectionNumber, row: l }), i.type === Q.rbe.GUILD_CATEGORY))
            return [{ section: s().findIndex(this.getSortedNamedCategories(), (e) => e.id === i?.id) + 5 }];
        let o = this.getCategory(i),
            d = o instanceof ea ? 4 : this.getSortedNamedCategories().indexOf(o) + 5,
            u = o.getShownChannelIds().indexOf(i.id);
        if (d >= 0 && u >= 0) {
            let t = r ? o.channels[i.id].threadIds.indexOf(e) : 0;
            n.push({ section: d, row: u, threadOffset: t });
        }
        let c = this.voiceChannelsCategory.getShownChannelIds().indexOf(i.id);
        return (c >= 0 && n.push({ section: this.voiceChannelsSectionNumber, row: c }), n);
    }
    getCategory(e) {
        return null != e.parent_id && e.parent_id in this.categories
            ? this.categories[e.parent_id]
            : this.noParentCategory;
    }
    updateRecentsCategory() {
        let e = this.recentsCategory.updateAllChannels(this.initializationData);
        return (e && this.invalidate(), e);
    }
    nonPositionalChannelUpdate(e) {
        let t = this.initializationData,
            n = this.getCategory(e).updateChannel(e, t);
        return (
            this.favoritesCategory.updateChannel(e, t) && (n = !0),
            this.recentsCategory.updateChannel(e, t) && (n = !0),
            this.voiceChannelsCategory.updateChannel(e, t) && (n = !0),
            n && this.invalidate(),
            n
        );
    }
    getSlicedChannels(e, t) {
        r()(e.length > 0, "must have at least one channel in the slice");
        let n = e[0],
            i = e[e.length - 1],
            a = !0,
            s = !1,
            l = [],
            o = [];
        for (let e of this.getSortedCategories()) {
            let r = t?.ignoreRecents && e === this.recentsCategory;
            for (let t of e.getShownChannelIds()) {
                let d = e.channels[t];
                (a && (d.id === n.id ? (a = !1) : r || l.push(d)),
                    s && !r && o.push(d),
                    a || s || d.id !== i.id || (s = !0));
            }
        }
        return [l, e, o];
    }
    _initializeAllChannelsById() {
        if (null == this.allChannelsById)
            for (let e of ((this.allChannelsById = {}), this.getSortedCategories()))
                for (let t in e.channels) this.allChannelsById[t] = e.channels[t];
        return this.allChannelsById;
    }
    getChannels(e) {
        let t = [],
            n = this._initializeAllChannelsById();
        for (let i of e) null != n[i] && t.push(n[i]);
        return t;
    }
    getChannel(e) {
        return this._initializeAllChannelsById()[e] ?? null;
    }
    updateSubtitles(e) {
        let t = [];
        if (null != e) {
            let n = g.A.getChannel(e);
            if (null != n)
                if (n.id in this.favoritesCategory.channels) t = [this.favoritesCategory.channels[n.id]];
                else if (n.id in this.recentsCategory.channels) t = [this.recentsCategory.channels[n.id]];
                else {
                    let i = this.getCategory(n);
                    null != i && null != i.channels[e] && (t = [i.channels[e]]);
                }
        } else
            t = s()(this.getSortedCategories())
                .map((e) => Object.values(e.channels))
                .flatten()
                .value();
        let n = !1;
        return (
            t.forEach((e) => {
                e.updateSubtitle() && (n = !0);
            }),
            n && this.version++,
            n
        );
    }
    forEachShownChannel(e, t) {
        for (let n of this.getSortedCategories())
            if (!t?.ignoreRecents || n !== this.recentsCategory)
                for (let t of n.getShownChannelIds()) {
                    let i = n.channels[t];
                    for (let t of (e(i.record), i.threadIds)) {
                        let n = g.A.getChannel(t);
                        null != n && e(n);
                    }
                }
    }
    forEachChannel(e, t) {
        for (let n of this.getSortedCategories())
            if (!t?.ignoreRecents || n !== this.recentsCategory) for (let t of n.getChannelRecords()) e(t);
    }
}
class er {
    guild;
    isMuted = !1;
    isCollapsed = !1;
    position = -1;
    channels = {};
    shownChannelIds = null;
    constructor(e) {
        this.guild = e;
    }
    updateChannel(e, t) {
        return !!(e.id in this.channels && this.channels[e.id].updateChannel(e, t)) && (this.invalidate(), !0);
    }
    invalidate() {
        this.shownChannelIds = null;
    }
    getRows() {
        let e = this.getShownChannelIds();
        return 0 === e.length && this.shouldShowEmptyCategory() ? [ee] : e;
    }
    shouldShowEmptyCategory() {
        return s().some(this.channels, (e) => e.renderLevel >= 3);
    }
    getShownChannelIds() {
        return (
            null == this.shownChannelIds &&
                (this.shownChannelIds = s()(this.channels)
                    .values()
                    .filter((e) => 4 === e.renderLevel)
                    .sortBy((e) => {
                        let { record: t } = e;
                        return t.isGuildVocal() ? t.position + 1e4 : t.position;
                    })
                    .map((e) => e.id)
                    .value()),
            this.shownChannelIds
        );
    }
    getShownChannelAndThreadIds() {
        let e = s()(this.channels)
            .values()
            .flatMap((e) => e.threadIds)
            .value();
        return this.getShownChannelIds().concat(e);
    }
    isEmpty() {
        return 0 === this.getShownChannelIds().length;
    }
    getChannelRecords() {
        return s()(this.channels)
            .values()
            .filter((e) => e.renderLevel > 1)
            .map((e) => e.record)
            .value();
    }
    getFirstVoiceChannel(e) {
        for (let t of this.getShownChannelIds())
            if (e && this.channels[t].record.isGuildStageVoice()) return this.channels[t];
            else if (!e && this.channels[t].record.isGuildVocal()) return this.channels[t];
        return null;
    }
}
class ea extends er {
    constructor(e, t, n) {
        (super(e),
            (this.channels = s()(t)
                .map((e) => new ef(this, e, n))
                .keyBy((e) => e.id)
                .value()));
    }
}
class es extends er {
    id;
    record;
    constructor(e, t, n, i) {
        for (let r of (super(e),
        (this.record = t),
        (this.id = t.id),
        (this.isCollapsed = !0 === e.collapsedCategoryIds[t.id]),
        (this.isMuted = e.mutedChannelIds.has(t.id)),
        (this.channels = {}),
        n))
            this.channels[r.id] = new ef(this, r, i);
    }
    shouldShowEmptyCategory() {
        return !!(
            super.shouldShowEmptyCategory() ||
            (H.A.can(Z.xB.MANAGE_CHANNELS, this.record) &&
                H.A.can(Z.xB.VIEW_CHANNEL, this.record) &&
                s().isEmpty(this.channels) &&
                (!this.guild.optInEnabled || this.guild.optedInChannels.has(this.id)))
        );
    }
}
class el extends er {
    constructor(e, t) {
        (super(e),
            (this.channels = s()(S.Ay.getGuildFavorites(e.id) ?? [])
                .map((e) => g.A.getChannel(e))
                .filter(K.Vq)
                .map((e) => new eA(this, e, t))
                .keyBy((e) => e.id)
                .value()));
        let n = L.getSuggestedChannelId(e.id),
            i = g.A.getChannel(n);
        null != i &&
            null != n &&
            (this.channels[n] = new eA(this, i, {
                ...t,
                activeJoinedRelevantThreads: {},
                activeJoinedUnreadThreads: {},
            }));
    }
    updateChannel(e, t) {
        let n = e.id in this.channels && S.Ay.isFavorite(e.guild_id, e.id),
            i = L.getSuggestedChannelId(e.guild_id);
        return (e.id !== i || n || (t = { ...t, activeJoinedRelevantThreads: {}, activeJoinedUnreadThreads: {} }),
        e.id in this.channels && this.channels[e.id].updateChannel(e, t))
            ? (this.invalidate(), !0)
            : e.id in this.channels && e.id !== i && !n && (delete this.channels[e.id], this.invalidate(), !0);
    }
    getFirstVoiceChannel(e) {
        return null;
    }
}
class eo extends er {
    static MIN_READABLE_CHANNELS = 7;
    static MAX_RECENT_CHANNELS = 10;
    static MAX_TIMESTAMP_DELTA = 6048e5;
    enabled = !1;
    constructor(e, t, n) {
        if ((super(e), (this.isCollapsed = v.isCollapsed(e.id)), (this.enabled = !1), this.enabled))
            for (let e of Object.values(t))
                (0, k.ig)(e.type) && !(0, k.fT)(e.type) && (this.channels[e.id] = new eI(this, e, n));
    }
    shouldShowEmptyCategory() {
        return this.enabled && this.isCollapsed && super.shouldShowEmptyCategory();
    }
    updateAllChannels(e) {
        return Object.values(this.channels).reduce((t, n) => this.updateChannel(n.record, e) || t, !1);
    }
    updateChannel(e, t) {
        if (!this.enabled) return !1;
        if ((0, k.fT)(e.type)) {
            let t = this.channels[e.parent_id];
            return null != t && this.updateShownChannelIds(t);
        }
        if (!(0, k.ig)(e.type)) return !1;
        let n = super.updateChannel(e, t),
            i = this.channels[e.id];
        return null == i
            ? ((i = new eI(this, e, t)), (this.channels[e.id] = i), this.invalidate(), !0)
            : this.updateShownChannelIds(i) || n;
    }
    getFirstVoiceChannel(e) {
        return null;
    }
    getShownChannelIds() {
        if (null == this.shownChannelIds) {
            let e = this.isCollapsed ? 4 : 3;
            this.shownChannelIds = this.enabled
                ? s()(this.channels)
                      .filter((t) => t.renderLevel >= e)
                      .map((e) => [e.id, e.lastMessageTimestamp, e.renderLevel])
                      .filter((e) => {
                          let [, t, n] = e;
                          return 4 === n || (t > 0 && Date.now() - t < eo.MAX_TIMESTAMP_DELTA);
                      })
                      .sortBy((e) => {
                          let [, t, n] = e;
                          return -(t - (4 === n ? 0 : $.Z));
                      })
                      .take(eo.MAX_RECENT_CHANNELS)
                      .sortBy((e) => {
                          let [, t] = e;
                          return -t;
                      })
                      .map((e) => {
                          let [t] = e;
                          return t;
                      })
                      .value()
                : [];
        }
        return this.shownChannelIds;
    }
    updateShownChannelIds(e) {
        let t = this.isCollapsed ? 4 : 3;
        if (null == this.shownChannelIds || e.renderLevel < t) return !1;
        if (e.lastMessageTimestamp > this.channels[this.shownChannelIds[0]]?.lastMessageTimestamp) {
            let t = this.shownChannelIds.indexOf(e.id);
            return (
                t > -1 && this.shownChannelIds.splice(t, 1),
                this.shownChannelIds.splice(0, 0, e.id),
                this.shownChannelIds.length > eo.MAX_RECENT_CHANNELS &&
                    (this.shownChannelIds = this.shownChannelIds.slice(0, eo.MAX_RECENT_CHANNELS)),
                !0
            );
        }
        return !1;
    }
}
class ed extends er {
    constructor(e, t, n) {
        if ((super(e), !e.optInEnabled || E.A.isFullServerPreview(e.id))) return;
        ((this.isCollapsed = !1),
            (this.isMuted = !1),
            (this.channels = s()(t)
                .map((e) => new eh(this, e, n))
                .keyBy((e) => e.id)
                .value()));
    }
    updateAllChannels(e) {
        let t = !1;
        return (
            $.default.keys(this.channels).forEach((n) => {
                this.updateChannel(this.channels[n].record, e) && (t = !0);
            }),
            t
        );
    }
    updateChannel(e, t) {
        let n = super.updateChannel(e, t);
        if (this.guild.optInEnabled) {
            let n = this.channels[e.id];
            if (eN(this.guild, e, t) && null == n)
                return ((this.channels[e.id] = new eh(this, e, t)), this.invalidate(), !0);
        }
        return n;
    }
    getFirstVoiceChannel(e) {
        return null;
    }
    getShownChannelIds() {
        if (null == this.shownChannelIds) {
            let e = s()(this.channels)
                    .values()
                    .filter((e) => 4 === e.renderLevel || 3 === e.renderLevel),
                t = e
                    .sortBy((e) => {
                        let { record: t } = e;
                        return t.position;
                    })
                    .take(5)
                    .value(),
                n = new Set([...e.filter((e) => 4 === e.renderLevel).value(), ...t]);
            this.shownChannelIds = s()([...n])
                .sortBy((e) => {
                    let { record: t } = e;
                    return t.position;
                })
                .map((e) => e.id)
                .value();
        }
        return this.shownChannelIds;
    }
}
class eu extends er {
    categoriesById;
    hiddenChannelIds = null;
    constructor(e, t, n, i) {
        if ((super(e), (this.categoriesById = n), !e.optInEnabled)) return;
        ((this.isCollapsed = X.A.isVoiceCategoryCollapsed(e.id)),
            (this.isMuted = !1),
            (this.categoriesById = n),
            (this.channels = s()(t)
                .map((e) => new ep(this, e, i))
                .keyBy((e) => e.id)
                .value()));
    }
    invalidate() {
        (super.invalidate(), (this.hiddenChannelIds = null));
    }
    getHiddenChannelIds() {
        if (!this.guild.optInEnabled) return [];
        if (null == this.hiddenChannelIds) {
            let e = s()(this.channels)
                .filter((e) => 3 === e.renderLevel)
                .value();
            if (e.every((e) => e.record.isCategory())) return ((this.hiddenChannelIds = []), this.hiddenChannelIds);
            this.hiddenChannelIds = e.map((e) => e.id);
        }
        return this.hiddenChannelIds;
    }
    getRows() {
        if (!this.guild.optInEnabled) return [];
        let e = this.getShownChannelIds();
        return 0 === e.length && this.getHiddenChannelIds().length > 0 ? [ee] : e;
    }
    getShownChannelIds() {
        if (!this.guild.optInEnabled) return [];
        if (null == this.shownChannelIds) {
            let e = s()(this.channels)
                .filter((e) => 4 === e.renderLevel)
                .orderBy(
                    [
                        (e) => {
                            var t;
                            return (
                                (t = this.categoriesById),
                                e.record.type === Q.rbe.GUILD_CATEGORY
                                    ? e.record.position
                                    : null != e.record.parent_id
                                      ? (t[e.record.parent_id]?.position ?? -1)
                                      : -1
                            );
                        },
                        (e) => (e.record.type === Q.rbe.GUILD_CATEGORY ? -1 : e.record.position),
                    ],
                    ["asc", "asc"],
                )
                .value();
            this.shownChannelIds = [];
            for (let t = 0; t < e.length; t++) {
                let n = e[t];
                (t < e.length - 1 &&
                    n.record.type === Q.rbe.GUILD_CATEGORY &&
                    e[t + 1]?.record.type === Q.rbe.GUILD_CATEGORY) ||
                    ((t !== e.length - 1 || n.record.type !== Q.rbe.GUILD_CATEGORY) && this.shownChannelIds.push(n.id));
            }
        }
        return this.shownChannelIds;
    }
    getFirstVoiceChannel(e) {
        return null;
    }
}
class ec {
    rows;
    constructor(e) {
        this.rows = e;
    }
    isEmpty() {
        return 0 === this.rows.length;
    }
    getRows() {
        return this.rows;
    }
    getRow(e) {
        return this.rows[e];
    }
}
class e_ {
    guildActionRows;
    constructor(e, t) {
        ((this.guildActionRows = e.map(String)), t && this.guildActionRows.push(String(q.n.GUILD_DIRECTORY)));
    }
    isEmpty() {
        return 0 === this.guildActionRows.length;
    }
    getRows() {
        return this.guildActionRows;
    }
    getRow(e) {
        return this.guildActionRows[e];
    }
}
class eE {
    category;
    record;
    id;
    position = -1;
    threadIds = [];
    threadCount = 0;
    subtitle = null;
    renderLevel = 1;
    constructor(e, t, n) {
        ((this.category = e), (this.record = t), (this.id = t.id));
        let { renderLevel: i, threadIds: r } = this.computeState(n);
        ((this.renderLevel = i),
            (this.threadCount = s().size(r)),
            (this.threadIds = r),
            4 === i && (this.subtitle = this.computeSubtitle()));
    }
    get isMuted() {
        return this.category.guild.mutedChannelIds.has(this.id);
    }
    get isCollapsed() {
        return B.A.isCollapsed(this.id);
    }
    get isFirstVoiceChannel() {
        return this.category.getFirstVoiceChannel() === this;
    }
    get lastMessageTimestamp() {
        return Math.max(j.Ay.lastMessageTimestamp(this.id), ...this.threadIds.map(j.Ay.lastMessageTimestamp));
    }
    updateChannel(e, t) {
        let n = !1;
        null != e && e !== this.record && ((this.record = e), (n = !0));
        let i = this.computeState(t);
        return (
            (i.renderLevel === this.renderLevel && s().isEqual(i.threadIds, this.threadIds)) ||
                ((this.renderLevel = i.renderLevel),
                (this.threadIds = i.threadIds),
                (this.threadCount = s().size(i.threadIds)),
                (n = !0)),
            4 === this.renderLevel && this.updateSubtitle() && (n = !0),
            n
        );
    }
    updateSubtitle() {
        let e = this.computeSubtitle();
        return !s().isEqual(this.subtitle, e) && ((this.subtitle = e), !0);
    }
    computeSubtitle() {
        return em(this.record, this.isCollapsed || this.category.isCollapsed, this.category.guild.optInEnabled);
    }
}
class ef extends eE {
    computeState(e) {
        let {
            selectedChannel: t,
            selectedVoiceChannelId: n,
            activeJoinedRelevantThreads: i,
            activeJoinedUnreadThreads: r,
        } = e;
        if (!H.A.can(Z.xB.VIEW_CHANNEL, this.record)) {
            if (this.id === n) return { renderLevel: 4, threadIds: [] };
            else if (!u.A.isChannelGatedAndVisible(this.record.guild_id, this.record.id))
                return { renderLevel: 1, threadIds: [] };
        }
        let a = this.record.parent_id,
            l = this.category.guild;
        if (eT(l, this.record)) return { renderLevel: 1, threadIds: [] };
        let o = t?.id === this.id || n === this.id,
            d = null != t && t.isThread() && t.parent_id === this.id,
            c = (o || d || (!this.category.isCollapsed && !this.isMuted) ? i[this.id] : r[this.id]) ?? {},
            _ = eg(this.record, c, t, n, l.hideMutedChannels);
        return this.id !== l.moderatorReportChannelId || l.moderatorReportChannelEnabled
            ? l.optInEnabled && l.hideResourceChannels && this.record.hasFlag(J.lx.IS_GUILD_RESOURCE_CHANNEL)
                ? { renderLevel: o ? 4 : 1, threadIds: _ }
                : !l.optInEnabled || l.optedInChannels.has(this.id) || (null != a && l.optedInChannels.has(a))
                  ? o || d || !s().isEmpty(_) || j.Ay.getMentionCount(this.id) > 0
                      ? { renderLevel: 4, threadIds: _ }
                      : l.hideMutedChannels && l.mutedChannelIds.has(this.id)
                        ? { renderLevel: 2, threadIds: _ }
                        : this.category.isCollapsed &&
                            (l.mutedChannelIds.has(this.id) ||
                                (null != a && l.mutedChannelIds.has(a)) ||
                                this.record.isGuildVocal() ||
                                this.record.type === Q.rbe.GUILD_STORE ||
                                ((0, k.ig)(this.record.type) && !j.Ay.hasUnread(this.record.id)))
                          ? { renderLevel: 3, threadIds: _ }
                          : { renderLevel: 4, threadIds: _ }
                  : { renderLevel: 2, threadIds: _ }
            : { renderLevel: 2, threadIds: _ };
    }
}
class eA extends eE {
    computeState(e) {
        let { selectedChannel: t, selectedVoiceChannelId: n, activeJoinedRelevantThreads: i } = e;
        return H.A.can(Z.xB.VIEW_CHANNEL, this.record)
            ? { renderLevel: 4, threadIds: eg(this.record, i[this.id] ?? {}, t, n, !1) }
            : { renderLevel: 1, threadIds: [] };
    }
}
class eh extends eE {
    computeState(e) {
        let { selectedChannel: t, selectedVoiceChannelId: n, activeJoinedRelevantThreads: i } = e;
        return H.A.can(Z.xB.VIEW_CHANNEL, this.record)
            ? eN(this.category.guild, this.record, e)
                ? { renderLevel: eS(this, e) ? 4 : 3, threadIds: eg(this.record, i[this.id] ?? {}, t, n, !1) }
                : { renderLevel: 2, threadIds: [] }
            : { renderLevel: 1, threadIds: [] };
    }
}
class eI extends ef {
    computeState(e) {
        let { renderLevel: t, threadIds: n } = super.computeState(e);
        if (t > 1) {
            let i = this.record.parent_id,
                r = this.category.guild;
            (r.mutedChannelIds.has(this.id) || (null != i && r.mutedChannelIds.has(i))
                ? (t = 2)
                : 4 === t
                  ? (t = 3)
                  : 2 === t && eN(this.category.guild, this.record, e) && (t = 3),
                3 === t && eS(this, e) && (t = 4),
                (n = s().sortBy(n, (e) => -j.Ay.lastMessageTimestamp(e))));
        }
        return { renderLevel: t, threadIds: n };
    }
}
class ep extends ef {
    getRenderLevel(e) {
        let t = this.category.guild;
        return !H.A.can(Z.xB.VIEW_CHANNEL, this.record) || 4 === e || 3 === e || eT(t, this.record)
            ? 1
            : this.category.isCollapsed
              ? s().some(W.A.getVoiceStatesForChannel(this.record.id))
                  ? 4
                  : 3
              : 4;
    }
    computeState(e) {
        let t = super.computeState(e),
            n = this.getRenderLevel(t.renderLevel);
        return (
            4 === n &&
                (this.subtitle = em(
                    this.record,
                    this.isCollapsed || this.category.isCollapsed,
                    this.category.guild.optInEnabled,
                )),
            { threadIds: [], renderLevel: n }
        );
    }
}
function em(e, t, n) {
    switch (e.type) {
        case Q.rbe.GUILD_VOICE: {
            let i = _.Ay.getActiveEventByChannel(e.id);
            if (null != i) return { type: "event", name: i.name };
            let r = Y.Ay.getVoiceStatesForChannel(e);
            if (n && t && (0, z.t)(r)) return { type: "go-live" };
            let a = d.A.getChannelStatus(e);
            if (null != a && a.length > 0) return { type: "voice", text: a };
            let s = l.Ay.getEmbeddedActivitiesForChannel(e.id)
                .map((e) => o.A.getApplication(e.applicationId)?.name)
                .filter(K.Vq);
            if (s.length > 0) return { type: "embedded-activities", name: s.join(", ") };
            return null;
        }
        case Q.rbe.GUILD_STAGE_VOICE: {
            let t = _.Ay.getActiveEventByChannel(e.id);
            if (null != t) return { type: "event", name: t.name };
            return null;
        }
        default:
            return null;
    }
}
function eg(e, t, n, i, r) {
    let a = null != n && (n.id === e.id || i === e.id),
        l = null != n && n.isThread() && n.parent_id === e.id;
    if (k.wE.has(e.type)) {
        let e = s()
            .sortBy(Object.values(t), (e) => -e.joinTimestamp)
            .map((e) => e.channel.id);
        return a
            ? e
            : l
              ? (n.id in t || e.unshift(n.id), e)
              : r
                ? e.filter((e) => !x.A.isMuted(e) || j.Ay.getMentionCount(e) > 0)
                : e;
    }
    return [];
}
function eT(e, t) {
    return e.favoriteChannelIds.has(t.id);
}
function eS(e, t) {
    let { selectedChannel: n, activeJoinedRelevantThreads: i } = t;
    if (j.Ay.getMentionCount(e.id) > 0) return !0;
    for (let t in i[e.id]) if (j.Ay.getMentionCount(t) > 0) return !0;
    if (null != n && (n.id === e.id || (n.isThread() && n.parent_id === e.id))) return !0;
    let r = M.A.getNewChannelIds(e.category.guild.id);
    if (r.size > 2);
    else if (r.has(e.id)) return !0;
    return !1;
}
function eN(e, t, n) {
    let { selectedChannel: i, activeJoinedRelevantThreads: r } = n;
    if (
        t.type === Q.rbe.GUILD_DIRECTORY ||
        !e.optInEnabled ||
        e.optedInChannels.has(t.id) ||
        t.isThread() ||
        (null != t.parent_id && e.optedInChannels.has(t.parent_id)) ||
        (e.hideResourceChannels && t.hasFlag(J.lx.IS_GUILD_RESOURCE_CHANNEL)) ||
        (t.isGuildVocal() && (!X.A.isVoiceCategoryCollapsed(e.id) || s().some(W.A.getVoiceStatesForChannel(t.id))))
    )
        return !1;
    if ((null != i && (i.id === t.id || (i.isThread() && i.parent_id === t.id))) || j.Ay.getMentionCount(t.id) > 0)
        return !0;
    for (let e in r[t.id])
        if (j.Ay.getMentionCount(e) > 0 || j.Ay.hasUnread(e) || j.Ay.hasRecentlyVisitedAndRead(e)) return !0;
    if (e.mutedChannelIds.has(t.id) || (null != t.parent_id && e.mutedChannelIds.has(t.parent_id))) return !1;
    let a = M.A.getNewChannelIds(e.id),
        l = Array.from(a).sort((e, t) => $.default.compare(t, e));
    return !!((a.has(t.id) && 2 > l.indexOf(t.id)) || j.Ay.hasRecentlyVisitedAndRead(t.id));
}
let eC = new Set(Object.values(q.n));
