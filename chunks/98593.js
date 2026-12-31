(n.d(t, { p: () => tN, default: () => tO }), n(321073));
var i,
    l = n(477900),
    a = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(284009),
    d = n.n(o),
    u = n(435558),
    c = n.n(u),
    h = n(651188),
    g = n(855986),
    p = n(770880),
    A = n(276293),
    m = n(146151),
    E = n(983851),
    C = n(597050),
    I = n(56059),
    b = n(434831),
    N = n(532590),
    S = n(191023),
    _ = n(778492),
    f = n(278416),
    O = n(451394),
    L = n(901117),
    v = n(323384),
    M = n(805251),
    G = n(834730),
    T = n(954040),
    x = n(231723),
    U = n(28863),
    y = n(192308),
    D = n(95477),
    j = n(771871),
    R = n(691885),
    P = n(143129),
    k = n(530557),
    w = n(890497),
    H = n(194261),
    F = n(683071),
    B = n(234103),
    V = n(20742),
    W = n(430993),
    X = n(364840),
    Y = n(696208),
    z = n(755584),
    K = n(778858),
    Q = n(485967),
    Z = n(73153);
let J = {};
class q extends g.Ay.Store {
    static displayName = "ApplicationBranchStore";
    getBranches(e) {
        return J[e] ?? [];
    }
}
let $ = new q(Z.h, {
    OWNED_APPLICATION_BRANCHES_FETCH_SUCCESS: function (e) {
        let { applicationId: t, branches: n } = e;
        J[t] = n;
    },
    LOGOUT: function () {
        J = {};
    },
});
var ee = n(146587);
class et extends a.Component {
    static defaultProps = { includeMaster: !1 };
    componentDidMount() {
        let { applicationId: e, branches: t, onHasBranchesChange: n } = this.props;
        ((0, Q.w)(e), n?.(t.length > 0));
    }
    componentDidUpdate(e) {
        let { onHasBranchesChange: t, branches: n } = this.props,
            i = n.length > 0;
        null != t && i !== e.branches.length > 0 && t(i);
    }
    handleChange = (e) => {
        this.props.onChange(e);
    };
    render() {
        let { branches: e, selectedBranchId: t, applicationId: n, includeMaster: i, hide: a, label: s } = this.props;
        if (0 === e.length || a) return null;
        let r = i ? e : e.filter((e) => e.id !== n);
        return (0, l.jsx)(R.l, {
            label: s,
            options: r.map((e) => ({ id: e.id, label: e.getName(n), value: e.id })),
            placeholder: ee.intl.string(ee.t.Sw7pHF),
            value: t,
            onSelectionChange: this.handleChange,
            selectionMode: "single",
            fullWidth: !0,
        });
    }
}
let en = g.Ay.connectStores([$], (e) => {
    let { applicationId: t } = e;
    return { branches: $.getBranches(t) };
})(et);
var ei = n(830382),
    el = n(67480);
class ea extends a.Component {
    componentDidMount() {
        let { applicationId: e, skus: t, selectedSkuId: n, onChange: i } = this.props;
        null == t || 0 === t.length ? (0, ei.O1)(e, !1) : 1 === t.length && null == n && i(t[0].id);
    }
    componentDidUpdate() {
        let { skus: e, selectedSkuId: t, onChange: n } = this.props;
        null != e && 1 === e.length && null == t && n(e[0].id);
    }
    handleChange = (e) => {
        this.props.onChange(e);
    };
    render() {
        let { skus: e, selectedSkuId: t, label: n } = this.props,
            i = null != e && 0 === e.length;
        return (0, l.jsx)(R.l, {
            selectionMode: "single",
            label: n,
            options: null != e ? e.map((e) => ({ id: e.id, label: e.name, value: e.id })) : [],
            placeholder: i ? ee.intl.string(ee.t.hKcgP5) : ee.intl.string(ee.t.QV60Uq),
            value: t,
            onSelectionChange: this.handleChange,
            disabled: i,
        });
    }
}
let es = g.Ay.connectStores([el.A], (e) => {
    let { applicationId: t } = e;
    return { skus: el.A.getForApplication(t) };
})(ea);
var er = n(155718),
    eo = n(149468),
    ed = n(945810);
let eu = (0, ed.mj)({
    kind: "guild",
    name: "2026-07-app-channels",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var ec = n(458350),
    eh = n(587895),
    eg = n(495273),
    ep = n(904630),
    eA = n(86944),
    em = n(554146),
    eE = n(315629),
    eC = n(815021),
    eI = n(775602),
    eb = n(263775),
    eN = n(872587),
    eS = n(325137),
    e_ = n(964349),
    ef = n(49999),
    eO = n(215380),
    eL = n(693948),
    ev = n(915089),
    eM = n(375499),
    eG = n(770335),
    eT = n(298737),
    ex = n(611371),
    eU = n(769015);
let ey = (0, ed.mj)({
    kind: "guild",
    name: "2026-06-game-invites-channel",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
n(807632);
var eD = n(778747),
    ej = n(518805),
    eR = n(219444);
n(938796);
var eP = n(279116),
    ek = n(97411),
    ew =
        (((i = {}).ALL_CONTENT = "all_content"),
        (i.SUMMARIES = "summaries"),
        (i.MESSAGES = "messages"),
        (i.NONE = "none"),
        i);
let eH = eP.D.SWP_CHANNEL_SUMMARIES_EXCLUDED,
    eF = eP.D.SWP_CHANNEL_MESSAGES_EXCLUDED,
    eB = eH | eF,
    eV = { all_content: 0, summaries: eF, messages: eH, none: eB },
    eW = { all_content: ek.default.QsbbMS, summaries: ee.t.q21fUr, messages: ee.t.OIgYlQ, none: ee.t.PoWNfe };
var eX = n(452027),
    eY = n(998445),
    ez = n(975571),
    eK = n(278296),
    eQ = n(734057),
    eZ = n(317525),
    eJ = n(71393),
    eq = n(576705),
    e$ = n(677166),
    e0 = n(652215);
let e1 = {
    [ew.ALL_CONTENT]: [ew.ALL_CONTENT, ew.SUMMARIES, ew.MESSAGES, ew.NONE],
    [ew.SUMMARIES]: [ew.SUMMARIES, ew.NONE],
    [ew.MESSAGES]: [ew.MESSAGES, ew.NONE],
    [ew.NONE]: [],
};
function e7(e) {
    let t = (e & eP.D.SWP_CHANNEL_SUMMARIES_EXCLUDED) == 0,
        n = (e & eP.D.SWP_CHANNEL_MESSAGES_EXCLUDED) == 0;
    return t && n ? ew.ALL_CONTENT : t ? ew.SUMMARIES : n ? ew.MESSAGES : ew.NONE;
}
function e8() {
    return (0, l.jsx)(eX.D, {
        label: ee.intl.string(ek.default.uneDIi),
        icon: eY.GlobeEarthIcon,
        description: ee.intl.string(ek.default["MrI+fw"]),
        layout: "horizontal",
        role: "group",
        children: (0, l.jsx)(G.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: ee.intl.string(ee.t.PoWNfe),
        }),
    });
}
function e5(e) {
    let { value: t, options: n, readOnly: i, onChange: s } = e,
        r = a.useMemo(() => n.map((e) => ({ id: e, value: e, label: ee.intl.string(eW[e]) })), [n]);
    return (0, l.jsx)(R.l, {
        label: ee.intl.string(ek.default.uneDIi),
        icon: eY.GlobeEarthIcon,
        description: ee.intl.format(ek.default["o3+MNm"], {
            learnMoreURL: ez.A.getArticleURL(e0.MVz.SERVER_WEB_PAGES_ADMIN),
        }),
        layout: "vertical",
        fullWidth: !0,
        readOnly: i,
        selectionMode: "single",
        value: t,
        options: r,
        onSelectionChange: s,
    });
}
function e3(e) {
    let t,
        n,
        i,
        a,
        { guildId: s, isPrivate: r, flags: o, onChange: d } = e,
        u =
            ((t = (0, e$.C)(s, "create_guild_channel")),
            (n = (0, e$.Zu)(t ? s : null, "create_guild_channel")),
            (i = (0, g.bG)([eJ.A], () => eJ.A.getGuild(s), [s])),
            (a = (0, g.bG)([eq.A], () => eq.A.can(e0.xBc.MANAGE_GUILD, i), [i])),
            t && n && null != i
                ? (function (e) {
                      let { guild: t, flags: n, isPrivate: i, canManageGuild: l } = e,
                          a = Object.values(eK.tR).reduce((e, n) => ((0, eK.Ml)(t, n) ? e : e | n.channelFlag), 0),
                          s = e1[e7(a)];
                      return 0 === s.length
                          ? { kind: "hidden" }
                          : i
                            ? { kind: "private" }
                            : { kind: "select", value: e7(n | a), options: s, serverFlags: a, readOnly: !l };
                  })({ guild: i, flags: o, isPrivate: r, canManageGuild: a })
                : { kind: "hidden" });
    switch (u.kind) {
        case "hidden":
            return null;
        case "private":
            return (0, l.jsx)(e8, {});
        case "select":
            return (0, l.jsx)(e5, {
                value: u.value,
                options: u.options,
                readOnly: u.readOnly,
                onChange: (e) => {
                    var t;
                    return d(((t = u.serverFlags), "none" === e ? eV[e] : eV[e] & ~t));
                },
            });
    }
}
function e4(e) {
    var t;
    let { categoryId: n, channelType: i, isPrivate: a, ...s } = e,
        r =
            ((t = s.guildId),
            (0, g.bG)(
                [eQ.A, eJ.A, eZ.A],
                () => {
                    let e = null != n ? eQ.A.getChannel(n) : eJ.A.getGuild(t);
                    return null != e && !(0, eK.Wz)(e);
                },
                [t, n],
            ));
    return eK.lo.has(i) ? (0, l.jsx)(e3, { ...s, isPrivate: a || r }) : null;
}
var e9 = n(976860),
    e2 = n(233993),
    e6 = n(284738),
    te = n(841811),
    tt = n(95701),
    tn = n(696451),
    ti = n(994500),
    tl = n(287809),
    ta = n(147036),
    ts = n(403362),
    tr = n(188186),
    to = n(47167),
    td = n(280513),
    tu = n(837011),
    tc = n(90084);
function th(e) {
    let { guildId: t, channelType: n, className: i } = e,
        { guildProfile: s, fetchGuildProfile: r, fetchStatus: o } = (0, tc.u)(t),
        d = o !== tu.X.FETCHED,
        u = null != s && td.i.VISIBLE.has(s.visibility);
    a.useEffect(() => {
        r();
    }, [t, r]);
    let c = [];
    if (
        n === e0.rbe.GUILD_ANNOUNCEMENT &&
        (c.push(ee.intl.format(ee.t.tI7KNX, { documentationLink: ez.A.getArticleURL(e0.MVz.ANNOUNCEMENT_CHANNELS) })),
        !d && !u)
    ) {
        let e = ee.intl.string(ee.t["2Ab4Id"]);
        c.push(e);
    }
    return 0 === c.length
        ? null
        : (0, l.jsx)(l.Fragment, {
              children: c.map((e, t) =>
                  (0, l.jsx)(G.E, { className: i, variant: "body-sm/normal", children: e }, `description-${t}`),
              ),
          });
}
var tg = n(746080),
    tp = n(290261),
    tA = n(307731),
    tm = n(818348),
    tE = n(307687),
    tC = n(236048);
let tI = "GAME_INVITES_CHANNEL_OPTION";
function tb(e) {
    return e === tI ? e0.rbe.GUILD_FORUM : e;
}
function tN(e) {
    let { isNew: t, isBeta: n } = e,
        i = null;
    return (
        !0 === t
            ? (i = (0, l.jsx)("div", {
                  className: tC.Ad,
                  children: (0, l.jsx)(M.E, { type: { text: ee.intl.string(ee.t.psHMa6) }, variant: "primary" }),
              }))
            : !0 === n && (i = (0, l.jsx)(ex.A, { className: tC.Ad })),
        i
    );
}
function tS(e) {
    let t,
        {
            transitionState: n,
            onClose: i,
            channelType: s,
            iconComponent: r,
            error: o,
            name: d,
            guildId: u,
            onBack: c,
            canSubmit: h,
            onMembersChange: p,
            pendingPermissionOverwrites: A,
        } = e,
        [m, E] = a.useState(""),
        [C, I] = a.useState({}),
        b = a.useRef(null),
        N = (0, g.bG)([eJ.A], () => eJ.A.getGuild(u)),
        S = s === e0.rbe.GUILD_STAGE_VOICE,
        { roles: _, members: f, getRichTag: O } = (0, eA.K)(N, null, S ? e2.QY : (0, tt.TA)(s), m, S),
        L = ep.A.useSections({ roles: _, members: f });
    return (a.useEffect(() => {
        p(C);
    }, [C, p]),
    null == N)
        ? null
        : ((t =
              0 === Object.keys(A).length
                  ? ee.intl.string(ee.t["5Wxrcd"])
                  : s === e0.rbe.GUILD_CATEGORY
                    ? ee.intl.string(ee.t["ISN+NM"])
                    : ee.intl.string(ee.t["fUYU+j"])),
          (0, l.jsx)(ep.A.Provider, {
              listRef: b,
              query: m,
              setQuery: E,
              pendingAdditions: C,
              setPendingAdditions: I,
              roles: _,
              members: f,
              getRichTag: O,
              children: (0, l.jsx)(ep.A.Modal, {
                  transitionState: n,
                  onClose: i,
                  title: S ? ee.intl.string(ee.t["S/6zHM"]) : ee.intl.string(ee.t.dMJ3Y6),
                  subtitle: { text: d, leadingIcon: r },
                  input: (0, l.jsxs)(l.Fragment, {
                      children: [
                          S
                              ? (0, l.jsx)(G.E, {
                                    color: "text-default",
                                    className: tC.h_,
                                    variant: "body-sm/normal",
                                    children: ee.intl.string(ee.t.f7VbhF),
                                })
                              : void 0,
                          (0, l.jsx)(ep.A.SearchBox, { placeholderText: ee.intl.string(ee.t.iezLLn) }),
                          (0, l.jsx)(G.E, {
                              className: tC.pK,
                              variant: "body-xs/normal",
                              children: ee.intl.string(ee.t.rwFx85),
                          }),
                      ],
                  }),
                  preview: o,
                  listProps: {
                      sectionHeight: ep.A.SECTION_HEIGHT,
                      renderSection: ep.A.renderSection,
                      rowHeight: ep.A.ROW_HEIGHT,
                      renderRow: ep.A.renderRow,
                      sections: L,
                      innerAriaOrientation: "vertical",
                      innerRole: "listbox",
                  },
                  actions: [
                      { variant: "secondary", text: ee.intl.string(ee.t["13/7kX"]), onClick: c },
                      { variant: "primary", text: t, type: "submit", disabled: !h },
                  ],
              }),
          }));
}
function t_(e) {
    let { onEmojiPicked: t, guildId: n } = e,
        i = a.useRef(null),
        s = a.useMemo(
            () => ({
                popoutLocation: {
                    page: e0.liQ.CREATE_CHANNEL_MODAL,
                    section: e0.JJy.CHANNEL_NAME,
                    object: e0.ZSU.EMOJI_PICKER_BUTTON,
                },
            }),
            [],
        ),
        r = a.useCallback(
            (e) => {
                let { closePopout: i } = e;
                return (0, l.jsx)(eT.A, {
                    location: "create_channel_name",
                    channel: null,
                    guildId: n,
                    pickerIntention: tA.EmojiIntention.NO_CUSTOM_EMOJI,
                    closePopout: i,
                    onNavigateAway: i,
                    onSelectEmoji: (e) => {
                        let { emoji: n, willClose: l } = e;
                        (null != n && n.type === eG.i.UNICODE && t(n.surrogates), l && i());
                    },
                    showOnlyUnicode: !0,
                    analyticsOverride: s,
                });
            },
            [s, n, t],
        );
    return (0, l.jsx)(T.Y, {
        targetElementRef: i,
        renderPopout: r,
        animation: T.Y.Animation.NONE,
        position: "bottom",
        align: "right",
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, l.jsx)(eM.A, { ...e, ref: i, active: n, className: tC.Z8, tabIndex: 0 });
        },
    });
}
class tf extends a.PureComponent {
    headerId = (0, ev.Ld)();
    _input;
    constructor(e) {
        super(e);
        let { channelType: t, cloneChannel: n, prefillChannelName: i } = e;
        ((this.state = {
            channelTypeOption: t ?? e0.rbe.GUILD_TEXT,
            name: null != n ? (0, to.m1)(n, tl.default, ti.A) : (i ?? ""),
            pendingPermissionOverwrites: {},
            isPrivate: !1,
            contentFlags: 0,
            prevGuildId: e.guildId,
            applicationId: n?.application_id ?? null,
            skuId: null,
            branchId: null,
            showBranches: !1,
            hasBranches: !1,
            slide: "CHANNEL_INFO",
            errors: {},
            submitting: !1,
        }),
            (this.handlePermissionOverwriteChange = this.handlePermissionOverwriteChange.bind(this)));
    }
    componentDidMount() {
        let { _input: e } = this;
        null != e && (e.focus(), e.select());
        let { guildId: t, applications: n, canCreateStoreChannel: i } = this.props;
        (i && null == n && K.A.fetchApplications(t),
            eo.Ay.trackWithMetadata(e0.HAw.OPEN_MODAL, { type: "Create Channel" }));
    }
    componentDidUpdate(e, t) {
        (!t.isPrivate &&
            this.state.isPrivate &&
            this.state.channelTypeOption === e0.rbe.GUILD_ANNOUNCEMENT &&
            this.setState({ channelTypeOption: e0.rbe.GUILD_TEXT }),
            !t.isPrivate &&
                this.state.isPrivate &&
                eo.Ay.trackWithMetadata(e0.HAw.OPEN_MODAL, { type: "Create Private Channel" }));
    }
    getGuildId() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props;
        return e.guildId;
    }
    setInputRef = (e) => {
        this._input = e;
    };
    handleNameChange = (e) => {
        let t = tb(this.state.channelTypeOption);
        e = (0, tr.A)(e, t);
        let n = this._input?.selectionStart ?? 0;
        this.setState({ name: e }, () => {
            this._input?.setSelectionRange(n, n);
        });
    };
    insertEmojiAtPosition = (e) => {
        let t = this._input?.selectionStart ?? 0,
            n = this._input?.selectionEnd ?? 0,
            i = this.state.name,
            l = i.substring(0, t) + e + i.substring(n);
        this.setState({ name: l }, () => {
            let n = t + e.length;
            (this._input?.focus(), this._input?.setSelectionRange(n, n));
        });
    };
    handleTypeChange = (e) => {
        let t = tb(e),
            n = (0, tr.A)(this.state.name, t);
        (t === e0.rbe.GUILD_STAGE_VOICE && this.setState({ isPrivate: !1 }),
            this.setState({
                channelTypeOption: e,
                name: n,
                applicationId: null,
                skuId: null,
                branchId: null,
                contentFlags: 0,
            }));
    };
    handlePrivacyChange = (e) => {
        this.setState({ isPrivate: e, contentFlags: 0 });
    };
    handleContentFlagsChange = (e) => {
        this.setState({ contentFlags: e });
    };
    handleApplicationChange = (e) => {
        this.setState({ applicationId: e });
    };
    handleSKUChange = (e) => {
        this.setState({ skuId: e });
    };
    handleShowBranchesToggle = (e) => {
        this.setState({ showBranches: e, branchId: null });
    };
    handleBranchChange = (e) => {
        this.setState({ branchId: e });
    };
    handleHasBranchesChange = (e) => {
        this.setState({ hasBranches: e });
    };
    canSubmit() {
        let { canViewChannels: e, canConnect: t, transitionState: n, selectedGame: i } = this.props,
            { isPrivate: l, channelTypeOption: a, skuId: s, applicationId: r, name: o, submitting: d } = this.state,
            u = tb(a);
        return (
            !d &&
            n !== x.ip.EXITING &&
            "" !== o &&
            "" !== o.trim() &&
            (!l || !!(0, eg.n0)(u, e, t)) &&
            (u !== e0.rbe.GUILD_STORE || null != s) &&
            (a !== tI || null != i) &&
            (u !== e0.rbe.GUILD_APP || null != r) &&
            !0
        );
    }
    handleSubmit = async (e) => {
        let t, n, i;
        e.preventDefault();
        let {
                cloneChannel: l,
                categoryId: a,
                user: s,
                memberRoleIds: r,
                isAdmin: o,
                onClose: d,
                owner: u,
                selectedGame: h,
            } = this.props,
            {
                name: g,
                pendingPermissionOverwrites: p,
                channelTypeOption: A,
                skuId: m,
                branchId: E,
                applicationId: C,
                isPrivate: I,
                contentFlags: b,
            } = this.state,
            N = tb(A),
            S = ((A === tI ? tg.lx.IS_GAME_INVITES_CHANNEL : null) ?? 0) | b | ((l?.flags ?? 0) & eB),
            _ = (function (e) {
                if (e === tI) return [{ name: "No Mic" }];
            })(A),
            f = this.getGuildId();
        if (null != f) {
            if (null != l) ((t = c().values(l.permissionOverwrites)), (n = l.bitrate), (i = l.userLimit));
            else if (N === e0.rbe.GUILD_ANNOUNCEMENT) t = (0, ta.IP)(f);
            else {
                if (I) {
                    t = (0, ta.CG)(f, N, [], !0);
                    let e = (0, eg.D4)(p, N);
                    e.length > 0 && (t = t.concat(e));
                    let n = null != u && s.id === u.id;
                    t.some((e) => r.has(e.id)) || o || n || t.push((0, ta.n3)(s.id, N));
                }
                N === e0.rbe.GUILD_STAGE_VOICE &&
                    ((t = []),
                    Object.values(p).forEach((e) => {
                        let { row: n } = e;
                        null != n.id &&
                            "" !== n.id &&
                            (n.rowType === tp.T6.ROLE
                                ? t.push((0, te.j)(n.id, er.r2.ROLE))
                                : n.rowType === tp.T6.MEMBER && t.push((0, te.j)(n.id, er.r2.MEMBER)));
                    }));
            }
            this.setState({ errors: {}, submitting: !0 });
            try {
                let e = await z.A.createChannel({
                    guildId: f,
                    type: N,
                    name: g,
                    permissionOverwrites: t,
                    bitrate: n,
                    userLimit: i,
                    parentId: N !== e0.rbe.GUILD_CATEGORY ? a : null,
                    skuId: m,
                    branchId: E,
                    applicationId: C,
                    flags: 0 !== S ? S : null,
                    availableTags: _,
                    gameId: h?.id,
                });
                if (null == e || 201 !== e.status) return void this.setState({ submitting: !1 });
                let l = e.body;
                ((0, tt.ig)(N) && (0, e9.uh)(l.guild_id, l.id),
                    this.setState({ submitting: !1 }),
                    this.props.onChannelCreated?.(N),
                    d());
            } catch (e) {
                null != e.body && "object" == typeof e.body
                    ? this.setState({ errors: e.body, submitting: !1 })
                    : this.setState({ errors: { message: ee.intl.string(ee.t.fEptJP) }, submitting: !1 });
            }
        }
    };
    getIconComponent() {
        let { isPrivate: e, channelTypeOption: t } = this.state;
        switch (t) {
            case e0.rbe.GUILD_TEXT:
                return e ? p.TextLockIcon : A.TextIcon;
            case e0.rbe.GUILD_FORUM:
                return I.ForumIcon;
            case e0.rbe.GUILD_MEDIA:
                return S.ImageIcon;
            case e0.rbe.GUILD_VOICE:
                return e ? m.VoiceLockIcon : E.VoiceNormalIcon;
            case e0.rbe.GUILD_STORE:
                return f.TagIcon;
            case e0.rbe.GUILD_ANNOUNCEMENT:
                return _.AnnouncementsIcon;
            case e0.rbe.GUILD_STAGE_VOICE:
                return O.StageIcon;
            case tI:
                return b.ExperimentalLfgIcon;
            case e0.rbe.GUILD_APP:
                return e ? L.AppsLockIcon : v.AppsIcon;
            default:
                let n = tb(t);
                return (0, tt.ke)(n) ? A.TextIcon : tm.FX;
        }
    }
    getHelperText() {
        let { cloneChannel: e, channelType: t, guildId: i } = this.props;
        return null != e
            ? ee.intl.format(ee.t.s2ZzZZ, { name: (0, to.m1)(e, tl.default, ti.A, !0) })
            : t === e0.rbe.GUILD_FORUM
              ? ee.intl.format(ee.t.tbVWyR, {
                    forumUpsellHook: (e, t) =>
                        (0, l.jsx)(
                            U.Anchor,
                            {
                                onClick: () =>
                                    (0, y.mM)(async () => {
                                        let { default: e } = await Promise.all([
                                            n.e(790853),
                                            n.e(571331),
                                            n.e(841157),
                                            n.e(66748),
                                        ]).then(n.bind(n, 774538));
                                        return (t) => (0, l.jsx)(e, { ...t, guildId: i });
                                    }),
                                children: e,
                            },
                            t,
                        ),
                })
              : void 0;
    }
    renderName() {
        let e,
            { guildId: t } = this.props,
            { errors: n, channelTypeOption: i } = this.state,
            a = tb(i);
        n?.name != null && (e = Array.isArray(n.name) ? n.name.join(", ") : n.name);
        let s = a === e0.rbe.GUILD_CATEGORY,
            r = s ? ee.intl.string(ee.t.OCAkGP) : ee.intl.string(ee.t.PVbHDl),
            o = this.getIconComponent();
        return (0, l.jsx)(D.k, {
            label: r,
            helperText: this.getHelperText(),
            error: e,
            value: this.state.name,
            onChange: this.handleNameChange,
            inputRef: this.setInputRef,
            maxLength: 100,
            placeholder: (function (e) {
                switch (e) {
                    case e0.rbe.GUILD_CATEGORY:
                        return ee.intl.string(ee.t.eTVbtx);
                    case e0.rbe.GUILD_FORUM:
                        return ee.intl.string(ee.t["5z1Xat"]);
                    default:
                        return ee.intl.string(ee.t["bw/b8E"]);
                }
            })(i),
            leading: s ? void 0 : o,
            trailing: {
                type: "emoji",
                button: (0, l.jsx)(t_, {
                    onEmojiPicked: this.insertEmojiAtPosition,
                    isPrivateChannel: this.state.isPrivate,
                    guildId: t,
                }),
            },
        });
    }
    renderType() {
        let {
                cloneChannel: e,
                applications: t,
                canCreateStoreChannel: n,
                canCreateAnnouncementChannel: i,
                canCreateStageChannel: a,
                canCreateMediaChannel: s,
                canCreateGameInvitesChannel: r,
                canCreateAppChannel: o,
            } = this.props,
            { channelTypeOption: d, isPrivate: u } = this.state;
        if (null != e || d === e0.rbe.GUILD_CATEGORY) return;
        let c = null != t && t.length > 0;
        return (0, l.jsx)(j.z, {
            label: ee.intl.string(ee.t["7ZcXG2"]),
            options: (function (e) {
                let {
                        isPrivate: t,
                        showStoreChannelOption: n,
                        showAnnouncementChannelOption: i,
                        canCreateStageChannel: l,
                        canCreateMediaChannel: a,
                        canCreateGameInvitesChannel: s,
                        canCreateAppChannel: r,
                    } = e,
                    o = [
                        {
                            leadingIcon: t ? p.TextLockIcon : A.TextIcon,
                            name: ee.intl.string(ee.t.pnuRXC),
                            value: e0.rbe.GUILD_TEXT,
                            desc: ee.intl.string(ee.t["Hf5Lb+"]),
                        },
                        {
                            leadingIcon: t ? m.VoiceLockIcon : E.VoiceNormalIcon,
                            name: ee.intl.string(ee.t.Sx55Oh),
                            value: e0.rbe.GUILD_VOICE,
                            desc: ee.intl.string(ee.t.pqfkoF),
                        },
                        {
                            leadingIcon: t ? C.ForumLockIcon : I.ForumIcon,
                            name: ee.intl.string(ee.t.eAVID5),
                            value: e0.rbe.GUILD_FORUM,
                            desc: ee.intl.string(ee.t.iZ5pgg),
                        },
                    ];
                return (
                    s &&
                        o.push({
                            leadingIcon: b.ExperimentalLfgIcon,
                            name: ee.intl.string(tE.default["h/GwWL"]),
                            value: tI,
                            desc: ee.intl.string(tE.default.DxwBMf),
                        }),
                    a &&
                        o.push({
                            leadingIcon: t ? N.ImageLockIcon : S.ImageIcon,
                            name: ee.intl.string(ee.t["6x6fVg"]),
                            value: e0.rbe.GUILD_MEDIA,
                            desc: ee.intl.string(ee.t.JyCrwS),
                        }),
                    i &&
                        o.push({
                            leadingIcon: _.AnnouncementsIcon,
                            name: ee.intl.string(ee.t.qr9dEP),
                            value: e0.rbe.GUILD_ANNOUNCEMENT,
                            desc: ee.intl.string(ee.t.gBkfzu),
                        }),
                    n &&
                        o.push({
                            leadingIcon: f.TagIcon,
                            name: ee.intl.string(ee.t.SxjkXf),
                            value: e0.rbe.GUILD_STORE,
                            desc: ee.intl.string(ee.t.nmCPMC),
                        }),
                    l &&
                        o.push({
                            leadingIcon: O.StageIcon,
                            name: ee.intl.string(ee.t.pNWst0),
                            value: e0.rbe.GUILD_STAGE_VOICE,
                            desc: ee.intl.string(ee.t.VPAwgo),
                        }),
                    r &&
                        o.push({
                            leadingIcon: t ? L.AppsLockIcon : v.AppsIcon,
                            name: ee.intl.string(ee.t["A+8d6M"]),
                            value: e0.rbe.GUILD_APP,
                            desc: ee.intl.string(ee.t.LVQQ3Z),
                        }),
                    o
                );
            })({
                isPrivate: u,
                showStoreChannelOption: n && c,
                showAnnouncementChannelOption: i,
                canCreateStageChannel: a,
                canCreateMediaChannel: s,
                canCreateGameInvitesChannel: r,
                canCreateAppChannel: o,
            }),
            value: d,
            onChange: this.handleTypeChange,
        });
    }
    renderStoreOptions() {
        let { applications: e } = this.props,
            { applicationId: t, skuId: n, branchId: i, showBranches: a, hasBranches: s } = this.state;
        if (null == e || 0 === e.length) throw Error("Unexpected empty applications");
        return (0, l.jsxs)("div", {
            children: [
                (0, l.jsx)(R.l, {
                    label: ee.intl.string(ee.t.vPIW2L),
                    options: e.map((e) => ({ id: e.id, label: e.name, value: e.id })),
                    placeholder: ee.intl.string(ee.t["3XfCPX"]),
                    value: t,
                    onSelectionChange: this.handleApplicationChange,
                    selectionMode: "single",
                    fullWidth: !0,
                }),
                null != t
                    ? (0, l.jsx)(
                          es,
                          {
                              label: ee.intl.string(ee.t.XNIWFj),
                              applicationId: t,
                              onChange: this.handleSKUChange,
                              selectedSkuId: n,
                              className: tC.dE,
                          },
                          t,
                      )
                    : null,
                null != t && s
                    ? (0, l.jsx)(P.d, {
                          label: ee.intl.string(ee.t["3e9mH5"]),
                          description: ee.intl.format(ee.t.UVXL1R, {
                              devPortalUrl: e0.X7G.API_DOCS_GAME_AND_SERVER_MANAGEMENT,
                          }),
                          icon: k.KeyIcon,
                          onChange: this.handleShowBranchesToggle,
                          checked: a,
                      })
                    : null,
                null != t
                    ? (0, l.jsx)("div", {
                          className: tC.dE,
                          children: (0, l.jsx)(
                              en,
                              {
                                  label: a ? ee.intl.string(ee.t.o7DqF3) : void 0,
                                  applicationId: t,
                                  onChange: this.handleBranchChange,
                                  selectedBranchId: i,
                                  hide: !a,
                                  includeMaster: a,
                                  onHasBranchesChange: this.handleHasBranchesChange,
                              },
                              t,
                          ),
                      })
                    : null,
            ],
        });
    }
    renderGameInvitesChannelOptions() {
        let {
                games: e,
                onGameQueryChange: t,
                isGamesQueryLoading: n,
                selectedGame: i,
                onSelectedGameChange: a,
            } = this.props,
            s =
                e?.map((e) => ({
                    id: e.id,
                    label: e.name,
                    value: e.id,
                    leading: (0, l.jsx)(eU.A, { game: e, size: eU.M.XSMALL }),
                })) ?? [];
        return (
            (null != i && s.some((e) => e.id === i.id)) ||
                null == i ||
                s.push({
                    id: i.id,
                    label: i.name,
                    value: i.id,
                    leading: (0, l.jsx)(eU.A, { game: i, size: eU.M.XSMALL }),
                }),
            (0, l.jsx)(w.Z, {
                label: ee.intl.string(tE.default["2wS18o"]),
                options: s,
                placeholder: ee.intl.string(tE.default.Mbd4OZ),
                value: i?.id ?? null,
                onSelectionChange: function (t) {
                    a(e?.find((e) => e.id === t) ?? null);
                },
                selectionMode: "single",
                fullWidth: !0,
                onQueryChange: (e) => t(e.target.value),
                loading: n,
            })
        );
    }
    renderAppChannelOptions() {
        let { guildId: e, categoryId: t } = this.props,
            { applicationId: n } = this.state;
        return (0, l.jsx)(ec.A, {
            guildId: e,
            channelId: t,
            selectedApplicationId: n,
            onChange: this.handleApplicationChange,
        });
    }
    renderPrivacyOptions() {
        let { cloneChannel: e } = this.props,
            { channelTypeOption: t, isPrivate: n } = this.state;
        if (null != e || t === e0.rbe.GUILD_ANNOUNCEMENT) return null;
        let i = t === e0.rbe.GUILD_CATEGORY ? ee.intl.string(ee.t.lEPAZ5) : ee.intl.string(ee.t.aUI70g),
            a = t === e0.rbe.GUILD_CATEGORY ? ee.intl.string(ee.t.RQUk61) : ee.intl.string(ee.t.YguuKq);
        return (0, l.jsx)(P.d, {
            label: i,
            description: a,
            icon: H.LockIcon,
            onChange: this.handlePrivacyChange,
            checked: n,
        });
    }
    renderError(e) {
        let t,
            { channelTypeOption: n, isPrivate: i, errors: a } = this.state,
            s = tb(n),
            { canConnect: o, canViewChannels: d } = this.props;
        if (Object.values(a).length > 0) {
            if (null != a.message && "" !== a.message) t = Array.isArray(a.message) ? a.message.join(" ") : a.message;
            else if (e || null == a.name) {
                let e = Object.values(a)[0];
                e.length > 0 && (t = Array.isArray(e) ? e.join(" ") : e);
            }
        } else i && !(0, eg.n0)(s, d, o) && (t = (0, eg.ld)(s));
        if (null != t)
            return (0, l.jsx)("div", {
                className: r()(tC.$5, { [tC.SE]: e }),
                children: (0, l.jsx)(F.w, { type: "critical", message: t, role: "alert" }),
            });
    }
    handlePermissionOverwriteChange(e) {
        this.setState({ pendingPermissionOverwrites: e });
    }
    renderCreateChannelModal() {
        let e,
            t,
            { channelTypeOption: n, isPrivate: i, contentFlags: a } = this.state,
            s = tb(n),
            {
                guildId: r,
                transitionState: o,
                cloneChannel: d,
                categoryId: u,
                onClose: c,
                conjureBanner: h,
            } = this.props,
            g =
                null != d
                    ? ee.intl.string(ee.t.dEaPc4)
                    : s === e0.rbe.GUILD_CATEGORY
                      ? ee.intl.string(ee.t["ISN+NM"])
                      : ee.intl.string(ee.t["fUYU+j"]);
        if (null != u) {
            let t = eQ.A.getChannel(u);
            e = ee.intl.format(ee.t.L1zJgb, { categoryName: t?.name ?? "" });
        }
        t = s === e0.rbe.GUILD_CATEGORY ? ee.intl.string(ee.t["ISN+NM"]) : ee.intl.string(ee.t["fUYU+j"]);
        let p = i || s === e0.rbe.GUILD_STAGE_VOICE;
        return (0, l.jsx)("form", {
            onSubmit: this.handleSubmit,
            children: (0, l.jsxs)(B.d, {
                transitionState: o,
                onClose: c,
                "aria-label": g,
                children: [
                    (0, l.jsx)(V.rQ, { title: g, subtitle: e }),
                    (0, l.jsx)(W.c, {
                        children: (0, l.jsxs)("div", {
                            className: tC.hM,
                            children: [
                                this.renderType(),
                                this.renderName(),
                                s === e0.rbe.GUILD_STORE ? this.renderStoreOptions() : null,
                                n === tI ? this.renderGameInvitesChannelOptions() : null,
                                s === e0.rbe.GUILD_APP && null == d ? this.renderAppChannelOptions() : null,
                                (0, l.jsx)(th, { guildId: r, channelType: s, className: tC.wI }),
                                s === e0.rbe.GUILD_STAGE_VOICE ? null : this.renderPrivacyOptions(),
                                null == d
                                    ? (0, l.jsx)(e4, {
                                          guildId: r,
                                          categoryId: s !== e0.rbe.GUILD_ANNOUNCEMENT ? u : null,
                                          channelType: s,
                                          isPrivate: i && s !== e0.rbe.GUILD_ANNOUNCEMENT,
                                          flags: a,
                                          onChange: this.handleContentFlagsChange,
                                      })
                                    : null,
                            ],
                        }),
                    }),
                    (0, l.jsx)(X.j, { children: this.renderError() }),
                    (0, l.jsx)(Y.H, {
                        actionsFullWidth: !0,
                        actions: [
                            { variant: "secondary", text: ee.intl.string(ee.t["ETE/oC"]), onClick: c },
                            p
                                ? {
                                      variant: "primary",
                                      text: ee.intl.string(ee.t.PDTjLN),
                                      type: "button",
                                      disabled: !this.canSubmit(),
                                      onClick: () => {
                                          this.setState({ slide: "ADD_MEMBERS", errors: {} });
                                      },
                                  }
                                : { variant: "primary", type: "submit", disabled: !this.canSubmit(), text: t },
                        ],
                    }),
                    h,
                ],
            }),
        });
    }
    renderAddMemberSlideContent() {
        let { name: e, channelTypeOption: t, pendingPermissionOverwrites: n } = this.state,
            { guildId: i, onClose: a, transitionState: s } = this.props,
            r = () => {
                this.setState({ slide: "CHANNEL_INFO" });
            },
            o = this.canSubmit();
        return (0, l.jsx)("form", {
            onSubmit: this.handleSubmit,
            children: (0, l.jsx)(tS, {
                onClose: a,
                transitionState: s,
                channelType: tb(t),
                iconComponent: this.getIconComponent(),
                error: this.renderError(!0),
                name: e,
                guildId: i,
                onBack: r,
                canSubmit: o,
                onMembersChange: this.handlePermissionOverwriteChange,
                pendingPermissionOverwrites: n,
            }),
        });
    }
    render() {
        let { slide: e } = this.state;
        return "CHANNEL_INFO" === e ? this.renderCreateChannelModal() : this.renderAddMemberSlideContent();
    }
}
function tO(e) {
    let { ref: t, ...n } = e,
        { channelType: i, guildId: s, cloneChannelId: o } = n,
        u = (0, g.cf)([eJ.A, tl.default, eq.A, eQ.A, tn.Ay], () => {
            let e = eJ.A.getGuild(s),
                t = tl.default.getCurrentUser();
            d()(null != t, "CreateChannel: user cannot be undefined");
            let n = null != e && null != e.ownerId ? tl.default.getUser(e.ownerId) : null,
                l = eq.A.can(e0.xBc.ADMINISTRATOR, e),
                a = eQ.A.getChannel(o);
            return {
                guild: e,
                canCreateStoreChannel: null != e && e.features.has(e0.GuildFeatures.COMMERCE),
                canCreateAnnouncementChannel: null != e && e.features.has(e0.GuildFeatures.NEWS),
                user: t,
                owner: n,
                memberRoles: tn.Ay.getMember(s, t.id)?.roles ?? [],
                canViewChannels: eq.A.can(e0.xBc.VIEW_CHANNEL, e),
                canConnect: eq.A.can(e0.xBc.CONNECT, e),
                isAdmin: l,
                cloneChannel: a,
                channelType: a?.type ?? i,
                canManageRoles: eq.A.can(e0.xBc.MANAGE_ROLES, e),
                canManageChannels: eq.A.can(e0.xBc.MANAGE_CHANNELS, e),
            };
        }),
        c = (0, g.yK)([eh.A], () =>
            eh.A.getGuildApplicationIds(s)
                .map((e) => eh.A.getApplication(e))
                .filter(ts.Vq),
        ),
        p = new Set(u.memberRoles),
        { canManageRoles: A, canManageChannels: m } = u,
        E = (0, e6.R)(s) && A && m,
        C = (0, eR.V)(u?.guild),
        I = ey.useConfig({ guildId: s, location: "CreateChannel" }).enabled,
        b = eu.useConfig({ guildId: s, location: "CreateChannel web" }).enabled,
        N = (function (e) {
            let { guildId: t, enabled: n, onClose: i } = e,
                s = (0, eS.A)(t, "ConjureCreateChannelBanner", n),
                [o, d] = (0, eb.kn)(s ? [em.M.CONJURE_CREATE_CHANNEL_BANNER] : [], { bypassAutoDismiss: !0 }),
                [u, c] = a.useState(!1),
                h = (0, g.bG)([eI.Ay], () => eI.Ay.useReducedMotion);
            u && h && c(!1);
            let p = a.useCallback(() => {
                    (c(!eI.Ay.useReducedMotion), d(ef.i.USER_DISMISS));
                }, [d]),
                A = a.useCallback((e) => {
                    e.target === e.currentTarget && c(!1);
                }, []),
                m = a.useCallback(() => {
                    (i(), (0, eN.A)(t, "app"));
                }, [i, t]);
            return null != o || u
                ? (0, l.jsxs)("div", {
                      className: r()(eL.vK, { [eL.dv]: u }),
                      onAnimationEnd: A,
                      children: [
                          (0, l.jsx)(eE.h, { color: "blue", className: eL.ys }),
                          (0, l.jsxs)("div", {
                              className: eL.C,
                              children: [
                                  (0, l.jsx)(G.E, {
                                      variant: "body-md/medium",
                                      color: "text-strong",
                                      children: ee.intl.string(eO.default.AQ8TQS),
                                  }),
                                  (0, l.jsx)(G.E, {
                                      variant: "body-xs/normal",
                                      color: "text-muted",
                                      children: ee.intl.string(eO.default["H0NU+9"]),
                                  }),
                              ],
                          }),
                          (0, l.jsx)(e_.A, { text: ee.intl.string(eO.default.GSE3jm), size: "md", onClick: m }),
                          (0, l.jsx)("div", {
                              className: eL.X8,
                              children: (0, l.jsx)(eC.J, {
                                  size: "xs",
                                  variant: "overlay-secondary",
                                  "aria-label": ee.intl.string(eO.default["6iKgKK"]),
                                  onClick: p,
                              }),
                          }),
                      ],
                  })
                : null;
        })({ guildId: s, enabled: null == o && i !== e0.rbe.GUILD_CATEGORY, onClose: n.onClose }),
        [S, _] = a.useState(""),
        [f, O] = a.useState(null),
        {
            results: L,
            isLoading: v,
            onSelect: M,
        } = (0, ej.J)(S, { surface: eD.K.CREATE_CHANNEL, filterGroup: h.m.DEFAULT }),
        T = a.useCallback(
            (e) => {
                (null != e && M(e.id), O(e));
            },
            [M],
        );
    return (0, l.jsx)(tf, {
        ...n,
        ...u,
        memberRoleIds: p,
        applications: c,
        canCreateStageChannel: E,
        canCreateMediaChannel: C,
        canCreateGameInvitesChannel: I,
        canCreateAppChannel: b,
        ref: t,
        width: 496,
        conjureBanner: N,
        games: L,
        isGamesQueryLoading: v,
        onGameQueryChange: _,
        selectedGame: f,
        onSelectedGameChange: T,
    });
}
