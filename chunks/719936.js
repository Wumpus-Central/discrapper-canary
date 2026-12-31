t.d(n, { Ay: () => l7, fD: () => l3 });
var l,
    r,
    i,
    a = t(477900),
    s = t(582128),
    o = t(503698),
    u = t.n(o),
    c = t(140735),
    d = t(155718),
    m = t(343257),
    h = t(383233),
    p = t(911408),
    f = t(953756),
    x = t(435558),
    g = t(862482),
    C = t(165862),
    v = t(477782),
    j = t(34188),
    I = t(811893),
    y = t(863610),
    N = t(442433),
    A = t(565645);
t(938796);
var E = t(855986),
    S = t(620632),
    b = t(192308),
    T = t(73153),
    L = t(163437),
    R = t(97352),
    O = t(67480),
    _ = t(328968),
    M = t(927578),
    P = t(580630),
    k = t(963179),
    w = t(168393),
    U = t(652215),
    D = t(146587);
let F = (0, E.UT)([O.A, R.A, _.A], {
    getQueryId: U.fic.APP_PREMIUM_BUTTON,
    get: (e) => {
        if (null == e) return;
        let n = O.A.get(e),
            t = R.A.getForSKU(e) ?? [],
            l = _.A.getForSKU(e),
            r = O.A.getParentSKU(e);
        return null == n || null == l || (null != n && n.type === U.Puh.SUBSCRIPTION && null == r)
            ? null
            : { parentSku: r, sku: n, storeListing: l, subscriptionPlans: t };
    },
    load: async (e) => {
        if (null == e) return;
        let n = { url: U.Rsh.STOREFRONT_PREMIUM_BUTTON(e), rejectWithError: !1 },
            { body: t } = await S.Bo.get(n);
        (T.h.dispatch({ type: "STORE_LISTINGS_FETCH_SUCCESS", storeListings: t.store_listings }),
            null != t.subscription_plans &&
                T.h.dispatch({
                    type: "SUBSCRIPTION_PLANS_FETCH_SUCCESS",
                    skuId: e,
                    subscriptionPlans: t.subscription_plans,
                }),
            null != t.skus &&
                t.skus.forEach((e) => {
                    T.h.dispatch({ type: "SKU_FETCH_SUCCESS", sku: e });
                }));
    },
});
var B = t(957565),
    z = t(421682),
    G = t(489414),
    H = t(684946);
function V(e) {
    let { url: n, onSelect: t } = e;
    return B.p5 && null != n
        ? (0, a.jsx)(C.W, {
              "data-menu-migrated-auto": !0,
              navId: "component-button",
              onClose: N.Z_,
              "aria-label": D.intl.string(D.t.tvTXy8),
              onSelect: t,
              children: (0, a.jsx)(v.rX, {
                  children: (0, a.jsx)(v.Dr, {
                      id: "copy",
                      label: D.intl.string(D.t.uHhnfa),
                      action: () => (0, B.C)(n),
                  }),
              }),
          })
        : null;
}
function q(e) {
    let n,
        { label: t, style: l, disabled: r, emoji: i, url: o, skuId: c } = e,
        { executeStateUpdate: m, visualState: h, isDisabled: f } = (0, p.At)(e),
        C = (function (e) {
            let { data: n } = F(e),
                t = n?.parentSku,
                l = n?.sku,
                r = n?.storeListing,
                i = n?.subscriptionPlans,
                o = s.useCallback(() => {
                    if (l?.applicationId == null || l?.id == null || l?.flags == null) return null;
                    (0, b.qf)((e) => {
                        let { onClose: n, transitionState: t } = e;
                        return (0, a.jsx)(w.SubscriptionDetailsModal, {
                            appId: l.applicationId,
                            subscriptionType: (0, L.bg)(l.flags) ? "user" : "guild",
                            onClose: n,
                            skuId: l.id,
                            transitionState: t,
                            guildId: null,
                        });
                    });
                }, [l?.applicationId, l?.id, l?.flags]),
                u = s.useCallback(() => {
                    if (null == l) return null;
                    (0, b.qf)((e) => {
                        let { onClose: n, transitionState: t } = e;
                        return (0, a.jsx)(k.ItemDetailsModal, {
                            appId: l.applicationId,
                            skuId: l.id,
                            onClose: n,
                            transitionState: t,
                        });
                    });
                }, [l]);
            if (null != l && null != r && (null == l || l.type !== U.Puh.SUBSCRIPTION || null != t)) {
                if (null == e || (null != l && !l.available)) return { disabled: !0, label: D.intl.string(D.t.CHa0vN) };
                if (l.type === U.Puh.SUBSCRIPTION) {
                    if (null == i || 0 === i.length) return { disabled: !0, label: D.intl.string(D.t.CHa0vN) };
                    let e = i[0],
                        n = (0, M.y8)(e.id);
                    return {
                        disabled: !1,
                        label: D.intl.formatToPlainString(D.t["c6Q+B3"], {
                            skuName: l.name,
                            price: (0, P.$g)(n.amount, n.currency),
                        }),
                        onClick: o,
                    };
                }
                return null == l.price
                    ? { disabled: !0, label: D.intl.string(D.t.CHa0vN) }
                    : {
                          disabled: !1,
                          label: D.intl.formatToPlainString(D.t["c6Q+B3"], {
                              skuName: l.name,
                              price: (0, P.$g)(l.price.amount, l.price.currency),
                          }),
                          onClick: u,
                      };
            }
        })(c),
        v = null != c && l === d.in.PREMIUM,
        E = v && C?.disabled,
        S = v ? C?.label : t,
        T = null != i,
        R = null != S && S.length > 0,
        O = l === d.in.LINK && null != o && o.length > 0,
        _ = h === G.BB.LOADING || (v && null == C);
    return (
        (n = O
            ? () => {
                  (0, z.h)({ href: o ?? "", shouldConfirm: !0 });
              }
            : v
              ? null != C && !1 === C.disabled
                  ? C.onClick
                  : x.noop
              : () => m()),
        (0, a.jsxs)(g.$n, {
            "data-migration-pending": !0,
            color: (function (e) {
                switch (e) {
                    case d.in.PRIMARY:
                    case d.in.PREMIUM:
                        return g.$n.Colors.BRAND;
                    case d.in.SUCCESS:
                        return g.$n.Colors.GREEN;
                    case d.in.DESTRUCTIVE:
                        return g.$n.Colors.RED;
                    default:
                        return g.$n.Colors.PRIMARY;
                }
            })(l),
            size: g.$n.Sizes.SMALL,
            disabled: r || h === G.BB.DISABLED || f || E,
            onClick: n,
            onContextMenu: (e) => {
                O && (0, N.jA)(e, (e) => (0, a.jsx)(V, { ...e, url: o }));
            },
            role: O ? "link" : "button",
            children: [
                (0, a.jsxs)("div", {
                    className: u()(H.Qs, { [H.R]: _, [H.M2]: v }),
                    "aria-hidden": _,
                    children: [
                        v
                            ? (0, a.jsx)("div", {
                                  className: H.sV,
                                  children: (0, a.jsx)(j.ShopIcon, { size: "xs", color: "white" }),
                              })
                            : null,
                        T
                            ? (0, a.jsx)(A.A, {
                                  className: u()({ [H.MR]: R }),
                                  src: i.src,
                                  emojiId: i.id,
                                  emojiName: i.name,
                                  animated: i.animated,
                              })
                            : null,
                        R ? (0, a.jsx)("div", { className: H.Pf, children: S }) : null,
                        O
                            ? (0, a.jsx)(I.WindowLaunchIcon, { size: "xs", color: "currentColor", className: H.LE })
                            : null,
                    ],
                }),
                _
                    ? (0, a.jsx)("div", { className: H.Lq, children: (0, a.jsx)(y.n, { dotRadius: 3.5, themed: !0 }) })
                    : null,
            ],
        })
    );
}
var W = t(678708),
    K = t(713654),
    Y = t(734057),
    X = t(71393),
    $ = (((l = {}).USER = "user"), (l.ROLE = "role"), (l.CHANNEL = "channel"), l),
    Z = t(47167),
    J = t(696451),
    Q = t(317525),
    ee = t(994500),
    en = t(287809),
    et = t(53799),
    el = t(403362),
    er = t(562153);
function ei(e, n) {
    let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
    if (null == e) return;
    let l = X.A.getGuild(n);
    return e
        .map((e) => {
            switch (e.type) {
                case $.USER: {
                    let n = en.default.getUser(e.id);
                    if (null == n) return null;
                    let t = null != l ? J.Ay.getNick(l.id, n.id) : void 0;
                    return { type: G.iw.USER, value: n.id, label: t ?? n.globalName ?? n.username };
                }
                case $.ROLE: {
                    if (null == l) return null;
                    let n = Q.A.getRole(l.id, e.id);
                    if (null == n) return null;
                    return { type: G.iw.ROLE, value: n.id, label: n.name };
                }
                case $.CHANNEL: {
                    if (null == l) return null;
                    let n = Y.A.getChannel(e.id);
                    if (null == n || n.guild_id !== l.id || (t.length > 0 && !t.includes(n.type))) return null;
                    return { type: G.iw.CHANNEL, value: n.id, label: (0, Z.m1)(n, en.default, ee.A) };
                }
            }
        })
        .filter(el.Vq);
}
t(935548);
var ea = t(284009),
    es = t.n(ea),
    eo = t(444550),
    eu = t(594808),
    ec = t(257249),
    ed = t(483334),
    em = t(219025);
function eh(e) {
    let { icon: n, iconSize: t } = e;
    return (0, a.jsx)("div", { className: ed.zc, style: { height: t, width: t }, children: n });
}
var ep = (((r = {})[(r.PILL_ICON_SIZE = 16)] = "PILL_ICON_SIZE"), (r[(r.ROW_ICON_SIZE = 24)] = "ROW_ICON_SIZE"), r);
function ef(e) {
    let {
            selectActionComponent: n,
            queryOptions: t,
            renderIcon: l,
            renderOptionLabel: r,
            defaultValues: i,
            onClose: o,
        } = e,
        { type: c, customId: m, maxValues: h, disabled: f } = n,
        x = (0, ec.c7)(n),
        [g, C] = s.useState(!1),
        [v, j] = s.useState(!1),
        [I, y] = s.useState(new Map(i?.map((e) => [e.value, e]))),
        [N, A] = s.useState(new Set(I.keys())),
        E = s.useRef((i ?? []).map((e) => e.value)),
        S = s.useRef(c),
        b = s.useRef(m),
        [T, L] = s.useState(0);
    s.useEffect(() => {
        let e = (i ?? []).map((e) => e.value);
        if (
            e.every((e) => E.current.includes(e)) &&
            E.current.every((n) => e.includes(n)) &&
            c === S.current &&
            m === b.current
        )
            return;
        ((E.current = e), (S.current = c), (b.current = m));
        let n = new Map(i?.map((e) => [e.value, e]));
        (y(n), A(new Set(n.keys())), L((e) => e + 1));
    }, [i, c, m]);
    let R = (0, p.jc)();
    es()(null != R, "SearchableSelectActionComponent must be rendered inside a ComponentStateContext");
    let {
            state: O,
            executeStateUpdate: _,
            visualState: M,
            isDisabled: P,
            error: k,
        } = R.useComponentState(n, I.size > 0 ? { type: c, selectedOptions: Array.from(I.values()) } : void 0),
        w = null != R.modal,
        U = M === G.BB.LOADING,
        D = !0 === f || M === G.BB.DISABLED || P;
    (D && g && C(!1),
        s.useEffect(() => {
            if (
                O?.type === d.I5.USER_SELECT ||
                O?.type === d.I5.ROLE_SELECT ||
                O?.type === d.I5.MENTIONABLE_SELECT ||
                O?.type === d.I5.CHANNEL_SELECT
            ) {
                let e = new Map(O.selectedOptions.map((e) => [e.value, e]));
                (y(e), A(new Set(e.keys())));
            }
        }, [O]));
    let F = s.useCallback(() => {
        !D && _({ type: c, selectedOptions: Array.from(I.values()) }) && A(new Set(I.keys()));
    }, [D, _, c, I]);
    s.useEffect(() => {
        g || v || (I.size === N.size && Array.from(I.keys()).every((e) => N.has(e))) || F();
    }, [g, v, N, I, F]);
    let B = 0 === I.size || g,
        z = {
            isProcessing: U,
            isDisabled: D,
            wrapperClassName: u()(ed.Lt, { [ed.zE]: w }),
            options: function (e) {
                return new Promise((n) => {
                    n(t(e));
                });
            },
            filter: !1,
            placeholder: B ? x : void 0,
            onClose: () => {
                (C(!1), o?.());
            },
            onOpen: () => C(!0),
            onBlur: () => j(!1),
            maxVisibleItems: 5,
            renderOptionPrefix: function (e, n) {
                let { inPill: t } = n,
                    r = t ? 16 : 24,
                    i = l(e, r);
                return null != i ? (0, a.jsx)(eh, { icon: i, iconSize: r }) : null;
            },
            renderOptionLabel: r,
        };
    return (0, a.jsxs)(s.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: ed.kL,
                children:
                    h > 1
                        ? (0, a.jsx)(
                              eo.p,
                              {
                                  value: Array.from(I.values()),
                                  onChange: function (e) {
                                      D || (g || j(!0), y(new Map(e.map((e) => [e.value, e]))));
                                  },
                                  multi: !0,
                                  inputClassNames: u()({ [ed.R]: !B }),
                                  closeOnSelect: !1,
                                  ...z,
                                  "data-migration-pending": !0,
                              },
                              T,
                          )
                        : (0, a.jsx)(
                              eo.p,
                              {
                                  value: [...I.values()][0],
                                  onChange: function (e) {
                                      if (!D) return y(null != e ? new Map([[e.value, e]]) : new Map());
                                  },
                                  clearable: !0,
                                  ...z,
                                  "data-migration-pending": !0,
                              },
                              T,
                          ),
            }),
            null == k || w ? null : (0, a.jsx)(eu.S0, { ...(0, eu.PS)(k), className: em.z3 }),
        ],
    });
}
var ex = t(726088);
function eg(e) {
    let { channelTypes: n } = e,
        t = (0, p.jc)(),
        l = t?.channelId,
        r = Y.A.getChannel(l),
        i = X.A.getGuild(r?.getGuildId()),
        o = s.useMemo(() => ei(e.defaultValues, i?.id, n), [e.defaultValues, i, n]);
    return (0, a.jsx)(ef, {
        selectActionComponent: e,
        queryOptions: function (e) {
            let t;
            return null == (t = Y.A.getChannel(l))
                ? []
                : et.Ay.queryApplicationCommandChannelResults({
                      query: e,
                      channel: t,
                      channelTypes: n,
                      limit: 15,
                  }).channels.map((e) => ({ type: G.iw.CHANNEL, value: e.id, label: (0, Z.m1)(e, en.default, ee.A) }));
        },
        renderIcon: function (e, n) {
            let t = Y.A.getChannel(e?.value);
            if (null == t) return null;
            let l = t.type === U.rbe.GUILD_CATEGORY ? W.FolderIcon : (0, K.gU)(t);
            return null != l ? (0, a.jsx)(l, { size: "custom", color: "currentColor", width: n, height: n }) : null;
        },
        renderOptionLabel: function (e) {
            return (0, a.jsx)("span", { className: ex.Pf, children: e.label });
        },
        defaultValues: o,
    });
}
var eC = t(150934);
function ev(e) {
    let { type: n, default: t } = e,
        l = (0, p.jc)();
    es()(null != l, "CheckboxActionComponent must be rendered inside a ComponentStateContext");
    let { state: r, executeStateUpdate: i } = l.useComponentState(e, null != t ? { type: n, value: t } : void 0),
        o = s.useMemo(() => r?.type === n && r.value, [r, n]),
        u = l.getParents(e)?.[0],
        c = u?.type === d.I5.LABEL ? u : void 0;
    return (
        es()(null != c, "CheckboxActionComponent must be a child of a Label component"),
        (0, a.jsx)(eC.S, {
            label: c.label,
            description: c.description,
            checked: o,
            onChange: function (e) {
                i({ type: n, value: e });
            },
        })
    );
}
var ej = t(167417);
function eI(e) {
    let { type: n, options: t, required: l, maxValues: r } = e,
        i = s.useMemo(() => t.filter((e) => e.default).map((e) => e.value), [t]),
        { state: o, executeStateUpdate: u } = (0, p.At)(e, i.length > 0 ? { type: n, values: i } : void 0),
        c = s.useMemo(() => (o?.type === n ? o.values : []), [o, n]);
    return (0, a.jsx)(ej.$, {
        options: t.map((e) => ({
            label: e.label,
            value: e.value,
            description: e.description,
            disabled: c.length >= r && !c.includes(e.value),
        })),
        selectedValues: c,
        onChange: function (e) {
            u({ type: n, values: e });
        },
        required: l,
    });
}
var ey = t(317097),
    eN = t(668639),
    eA = t(954040),
    eE = t(79800),
    eS = t(601973),
    eb = t(939249),
    eT = t(834730),
    eL = t(799693);
function eR(e) {
    let { type: n, required: t, default: l } = e,
        r = (0, p.jc)();
    es()(null != r, "ColorPickerActionComponent must be rendered inside a ComponentStateContext");
    let { state: i, executeStateUpdate: o } = r.useComponentState(e, null != l ? { type: n, value: l } : void 0),
        c = null != (0, p.bO)(e),
        { errorId: m } = (0, eN.xW)(),
        h = r.getParents(e)?.[0],
        f = h?.type === d.I5.LABEL ? h : void 0,
        x = i?.type === n ? i.value : null,
        g = null != x ? (0, ey.Hl)(x).toUpperCase() : null,
        C = g ?? D.intl.string(D.t["c+eVbX"]),
        [v, j] = s.useState(!1),
        I = s.useRef(null),
        y = s.useRef(null),
        N = s.useCallback((e) => o({ type: n, value: e }), [o, n]);
    function A() {
        (j(!1), o({ type: n, value: null }), requestAnimationFrame(() => y.current?.focus()));
    }
    return (0, a.jsx)(eA.Y, {
        shouldShow: v,
        onRequestOpen: () => j(!0),
        onRequestClose: () => j(!1),
        targetElementRef: I,
        position: "bottom",
        align: "left",
        renderPopout: () =>
            (0, a.jsx)(eN.hN, {
                titleId: void 0,
                children: (0, a.jsx)(eE.H7, { value: x, onChange: N, eagerUpdate: !0 }),
            }),
        children: (e, n) => {
            let { isShown: l } = n;
            return (0, a.jsx)(eS.p, {
                ref: I,
                isOpen: l,
                hasValue: null != g,
                hasError: c,
                clearable: !t,
                fullWidth: !0,
                handleToggle: () => j(!v),
                handleClear: A,
                children: (0, a.jsxs)(eb.D, {
                    ...e,
                    innerRef: y,
                    tag: "div",
                    role: "button",
                    "aria-haspopup": "dialog",
                    "aria-expanded": l,
                    "aria-required": t,
                    "aria-invalid": c,
                    "aria-describedby": m,
                    "aria-label":
                        null != f ? D.intl.formatToPlainString(D.t.IprHdI, { label: f.label, value: C }) : void 0,
                    focusProps: { enabled: !1 },
                    className: eL.hZ,
                    children: [
                        (0, a.jsx)("span", {
                            "aria-hidden": !0,
                            className: u()(eL.nf, { [eL.EI]: null == g }),
                            style: null != g ? { backgroundColor: g } : void 0,
                        }),
                        (0, a.jsx)(eT.E, {
                            variant: "body-md/normal",
                            color: null != g ? "text-default" : "text-subtle",
                            className: eL.Uq,
                            children: C,
                        }),
                    ],
                }),
            });
        },
    });
}
var eO = t(81369),
    e_ = t(646514),
    eM = t(628284),
    eP = t(241326),
    ek = t(732276),
    ew = t(307955),
    eU = t(16407),
    eD = t(851023),
    eF = t(198554),
    eB = t(65250),
    ez = t(101555),
    eG = t(424170),
    eH = t(409481),
    eV = t(274652),
    eq = t(31717),
    eW = t(255438),
    eK = t(453771),
    eY = t(518960),
    eX = t(382287),
    e$ = t(522602),
    eZ = t(283655);
function eJ(e) {
    let { dropping: n, fileInputRef: t, minValues: l, maxValues: r, types: i, guildId: s } = e,
        o = (0, eH.C)((0, eK.o2)(s)),
        c = (0, eW.Xq)(o / 1024, { useKibibytes: !0, useSpace: !0 });
    return (0, a.jsxs)("div", {
        className: eZ.pp,
        children: [
            (0, a.jsxs)("div", {
                className: u()(eZ.e8, { [eZ.R]: n }),
                children: [
                    (0, a.jsx)(eO.FileUpIcon, { color: e_.A.colors.ICON_STRONG, size: "refresh_sm" }),
                    (0, a.jsx)(eT.E, {
                        variant: "body-md/normal",
                        color: "text-muted",
                        children: D.intl.format(D.t.y68I8P, {
                            onClick: () => t.current?.activateUploadDialogue(),
                            maxValues: r,
                        }),
                    }),
                    (0, a.jsx)(eT.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: (0, ec.fw)(l, r, i, c),
                    }),
                ],
            }),
            n &&
                (0, a.jsxs)("div", {
                    className: u()(eZ.e8, eZ.r$),
                    children: [
                        (0, a.jsx)(eO.FileUpIcon, { color: e_.A.colors.ICON_STRONG, size: "refresh_sm" }),
                        (0, a.jsx)(eT.E, {
                            variant: "body-md/normal",
                            color: "text-strong",
                            children: D.intl.string(D.t["8OJlsH"]),
                        }),
                    ],
                }),
        ],
    });
}
function eQ() {
    return (0, a.jsxs)("div", {
        className: u()(eZ.pp, eZ.e8),
        children: [
            (0, a.jsx)(eM.CircleCheckIcon, { color: e_.A.colors.ICON_STRONG, size: "refresh_sm" }),
            (0, a.jsx)(eT.E, {
                variant: "body-md/normal",
                color: "text-strong",
                children: D.intl.string(D.t["0PhgpK"]),
            }),
            (0, a.jsx)(eT.E, { variant: "body-xs/normal", color: "text-muted", children: D.intl.string(D.t.HYg2Hn) }),
        ],
    });
}
function e0(e) {
    let { upload: n, handleRemoveFile: t, singleFileInput: l } = e;
    return (0, a.jsxs)(
        "div",
        {
            className: u()(eZ.NJ, { [eZ.j1]: l }),
            children: [
                (0, a.jsx)(eB.J, { upload: n, size: l ? eF.L.XSMALL : eF.L.XXSMALL }),
                (0, a.jsx)(eT.E, {
                    variant: `body-${l ? "md" : "xs"}/medium`,
                    className: eZ.iW,
                    children: n.filename ?? D.intl.string(D.t.ZMirp0),
                }),
                (0, a.jsx)(ez.Ay, {
                    className: eZ.BX,
                    children: (0, a.jsx)(eD.A, {
                        className: eZ.XI,
                        tooltip: D.intl.string(D.t.N86XcP),
                        onClick: () => t(n.id),
                        dangerous: !0,
                        children: (0, a.jsx)(eP.TrashIcon, { size: "xs", color: "currentColor", className: eZ.gE }),
                    }),
                }),
            ],
        },
        n.id,
    );
}
function e1(e) {
    let { minValues: n, maxValues: t } = e,
        l = s.useRef(null),
        r = s.useRef(null),
        [i, o] = s.useState(!1),
        c = (0, p.jc)();
    es()(null != c, "FileUploadActionComponent must be used within a ComponentStateContextProvider");
    let m = c.channelId;
    es()(null != m, "FileUploadActionComponent must be used inside a channel");
    let h = c.modal?.customId;
    es()(null != h, "FileUploadActionComponent requires modalCustomId from context");
    let {
            allowedExtensions: f,
            typesFormattedString: x,
            validateFilenames: g,
            showInvalidFileTypeAlert: C,
        } = (0, eG.M1)(e.fileTypes),
        {
            uploadIds: v,
            setUploadIds: j,
            currentUploads: I,
            error: y,
        } = (function (e) {
            let n = (0, p.jc)();
            es()(null != n, "useFileUploadComponentState must be used within a ComponentStateContextProvider");
            let t = n.channelId;
            es()(null != t, "useFileUploadComponentState must be used inside a channel");
            let { state: l, executeStateUpdate: r, error: i } = n.useComponentState(e),
                a = s.useMemo(() => (l?.type === d.I5.FILE_UPLOAD ? l.uploadIds : []), [l]),
                o = e$.A.getUploads(t, eq.C.InteractionModal),
                u = s.useMemo(() => a.map((e) => o.find((n) => n.id === e)).filter((e) => null != e), [a, o]),
                c = s.useCallback((e) => r({ type: d.I5.FILE_UPLOAD, uploadIds: e }), [r]);
            return (
                s.useEffect(() => {
                    a.length > u.length && c(a.filter((e) => u.some((n) => n.id === e)));
                }, [a, u, c]),
                { uploadIds: a, setUploadIds: c, currentUploads: u, error: i }
            );
        })(e),
        N = (0, E.bG)([Y.A], () => Y.A.getBasicChannel(m));
    es()(null != N, "FileUploadActionComponent requires a valid channel");
    let A = s.useCallback((e) => {
            (e.preventDefault(), e.dataTransfer?.types.includes("Files") && o(!0));
        }, []),
        S = s.useCallback((e) => {
            r.current?.contains(e.relatedTarget) || o(!1);
        }, []),
        b = s.useCallback(
            (e, n) => {
                if (0 === e.length) return;
                if (v.length + e.length > t)
                    return (0, eU.openUploadError)({
                        title: D.intl.string(D.t.wOr6hB),
                        help: D.intl.formatToPlainString(D.t.dy6viJ, { maxValues: t }),
                    });
                if ((0, eX.fJ)({ files: e, guildId: N.guild_id, canDeferSizeChecks: !1 })) return (0, eY.V)(N, e);
                if (!g(e.map((e) => e.name))) return C();
                let l = e.map((e) => {
                    let t = (0, ec.so)(h),
                        l = { id: t, file: e, platform: eV.x.WEB, origin: n };
                    return (
                        ek.A.setFile({
                            channelId: m,
                            id: t,
                            file: l,
                            draftType: eq.C.InteractionModal,
                            allowOptimization: !1,
                        }),
                        t
                    );
                });
                j(v.concat(l));
            },
            [v, t, N, j, h, m, g, C],
        ),
        T = s.useCallback(
            (e) => {
                (e.preventDefault(), o(!1), b(Array.from(e.dataTransfer?.files ?? []), "drag_drop"));
            },
            [b],
        );
    function L(e) {
        null == m || (ek.A.remove(m, e, eq.C.InteractionModal), j(v.filter((n) => n !== e)));
    }
    return (s.useEffect(() => {
        let e = r.current;
        return (
            e?.addEventListener("dragover", A),
            e?.addEventListener("dragleave", S),
            e?.addEventListener("drop", T),
            () => {
                (e?.removeEventListener("dragover", A),
                    e?.removeEventListener("dragleave", S),
                    e?.removeEventListener("drop", T));
            }
        );
    }, [A, S, T]),
    1 === t && 1 === I.length)
        ? (0, a.jsx)(e0, { upload: I[0], handleRemoveFile: L, singleFileInput: !0 })
        : (0, a.jsxs)("div", {
              ref: r,
              className: u()(eZ.kL, { [eZ.Ke]: i, [eZ.z3]: null != y }),
              children: [
                  v.length >= t
                      ? (0, a.jsx)(eQ, {})
                      : (0, a.jsx)(eJ, {
                            dropping: i,
                            fileInputRef: l,
                            minValues: n,
                            maxValues: t,
                            types: x,
                            guildId: N.guild_id,
                        }),
                  I.length > 0 &&
                      (0, a.jsx)("div", {
                          className: eZ.aq,
                          children: I.map((e) => (0, a.jsx)(e0, { upload: e, handleRemoveFile: L }, e.id)),
                      }),
                  (0, a.jsx)(ew.A, {
                      ref: l,
                      onChange: function (e) {
                          (b(Array.from(e.currentTarget.files ?? []), "file_picker"), (e.currentTarget.value = ""));
                      },
                      multiple: t > 1,
                      filters: f.length > 0 ? [{ name: "", extensions: f }] : void 0,
                      tabIndex: -1,
                      className: eZ.Fg,
                  }),
              ],
          });
}
var e5 = t(97808),
    e8 = t(778712),
    e2 = t(179866),
    e4 = t(950305),
    e3 = t(297413),
    e7 = t(376304),
    e6 = t(462446);
let e9 = 0;
function ne() {
    let e = null,
        n = (n) => {
            let t = `${e9}:${n}`;
            return t !== e && ((e = t), !0);
        };
    return (
        (n.reset = () => {
            e = null;
        }),
        n
    );
}
T.h.subscribe("CONNECTION_OPEN", () => {
    e9 += 1;
});
var nn = t(386784),
    nt = t(69282),
    nl = t(657048),
    nr = t(290863);
function ni(e) {
    let n = (0, p.jc)(),
        t = n?.channelId,
        l = Y.A.getChannel(t),
        r = X.A.getGuild(l?.getGuildId()),
        i = (0, nn.A)(r?.id, 1e3),
        o = (0, e6.A)(r?.id);
    (0, E.bG)([J.Ay], () => J.Ay.getMemberVersion());
    let u = (function () {
            let [e] = s.useState(ne);
            return e;
        })(),
        c = s.useMemo(() => ei(e.defaultValues, r?.id), [e.defaultValues, r]);
    return (0, a.jsx)(ef, {
        selectActionComponent: e,
        queryOptions: function (n) {
            let l = (function (e, n, t) {
                let { request: l = !0 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    r = Y.A.getChannel(t);
                if (null == r) return [];
                let i = e === d.I5.USER_SELECT || e === d.I5.MENTIONABLE_SELECT,
                    a = e === d.I5.ROLE_SELECT || e === d.I5.MENTIONABLE_SELECT,
                    { users: s, roles: o } = et.Ay.queryMentionResults({
                        query: n,
                        channel: r,
                        canMentionEveryone: !1,
                        canMentionHere: !1,
                        canMentionUsers: i,
                        canMentionRoles: a,
                        includeAllGuildUsers: !0,
                        includeNonMentionableRoles: !0,
                        checkRecentlyTalkedOnEmptyQuery: !1,
                        request: l,
                        limit: 15,
                    }),
                    u = s.map((e) => {
                        let n = er.Ay.getNickname(r.getGuildId(), t, e.user);
                        return { type: G.iw.USER, value: e.user.id, label: n ?? e.user.globalName ?? e.user.username };
                    }),
                    c = o.map((e) => ({ type: G.iw.ROLE, value: e.id, label: e.name }));
                return [...u, ...c];
            })(e.type, n, t, { request: u(n) });
            return (o(l.flatMap((e) => (e.type === G.iw.USER ? [e.value] : []))), l);
        },
        renderIcon: function (e, n) {
            let t = n === ep.PILL_ICON_SIZE;
            if (e?.type === G.iw.USER) {
                let l = en.default.getUser(e.value);
                if (null == l) return;
                return (0, a.jsx)(e5.eu, {
                    size: t ? e8._3.SIZE_16 : e8._3.SIZE_24,
                    src: l.getAvatarURL(r?.id, n),
                    status: t ? null : nr.A.getStatus(l.id),
                    "aria-hidden": !0,
                });
            }
            if (e?.type === G.iw.ROLE) {
                let t = null != r ? Q.A.getRole(r.id, e.value) : void 0;
                if (null == t || null == r) return;
                let l = (0, e7.fm)(r, t) ? (0, nt.ox)(t, n) : null;
                return null != l
                    ? (0, a.jsx)(nl.A, { ...l })
                    : (0, a.jsx)(e2.ShieldUserIcon, {
                          size: "custom",
                          color: t.colorString ?? U.TpD,
                          height: n,
                          width: n,
                      });
            }
        },
        renderOptionLabel: function (e) {
            let n = null;
            if (e.type === G.iw.USER) {
                let t = en.default.getUser(e.value);
                null != t &&
                    (n = (0, a.jsx)(e3.A, {
                        className: ex.Tc,
                        usernameClass: ex.Xh,
                        discriminatorClass: ex.D2,
                        botClass: ex.Od,
                        user: t,
                        forceUsername: !0,
                    }));
            } else if (e.type === G.iw.ROLE) {
                let t = null != r ? Q.A.getRole(r.id, e.value) : void 0,
                    l = null == t ? null : i?.[t.id];
                null != l &&
                    (n = (0, a.jsxs)("div", {
                        className: ex.Ly,
                        children: [
                            (0, a.jsx)(e4.UserIcon, { size: "sm", color: "currentColor", className: ex.jh }),
                            (0, a.jsx)("span", { className: ex.NT, children: l }),
                        ],
                    }));
            }
            return (0, a.jsxs)("span", {
                className: ex.Pf,
                children: [(0, a.jsx)("span", { className: ex.QK, children: e.label }), n],
            });
        },
        defaultValues: c,
        onClose: function () {
            (u.reset(), o.cancel());
        },
    });
}
var na = t(771871),
    ns = t(43990),
    no = t(897132);
function nu(e) {
    let { type: n, options: t, required: l } = e,
        r = s.useMemo(() => t.find((e) => e.default)?.value, [t]),
        { state: i, executeStateUpdate: o } = (0, p.At)(e, null != r ? { type: n, value: r } : void 0),
        c = s.useMemo(() => (i?.type === n ? i.value : null), [i, n]),
        d = null != c,
        m = s.useMemo(() => t.map((e) => ({ name: e.label, value: e.value, desc: e.description })), [t]);
    function h(e) {
        o({ type: n, value: e });
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(na.z, { options: m, value: c ?? "", onChange: h, required: l }),
            !l &&
                (0, a.jsx)("div", {
                    className: u()(no.H, { [no.d]: !d }),
                    "aria-hidden": !d,
                    children: (0, a.jsx)(ns.$, {
                        text: D.intl.string(D.t["5uAtZN"]),
                        variant: "secondary",
                        size: "sm",
                        onClick: () => h(null),
                    }),
                }),
        ],
    });
}
var nc = t(843282);
function nd(e) {
    let { emoji: n, label: t, description: l, isDisabled: r, isOffset: i } = e,
        s = u()(em._A, { [em.r9]: r, [em.cY]: null == n && i });
    return (0, a.jsxs)("div", {
        className: em.uK,
        children: [
            null != n
                ? (0, a.jsx)(A.A, { className: em.Zg, emojiId: n.id, emojiName: n.name, animated: n.animated })
                : null,
            (0, a.jsxs)("div", {
                className: s,
                children: [
                    (0, a.jsx)("strong", { className: em.Pf, children: t }),
                    null != l ? (0, a.jsx)("span", { className: em.h_, children: l }) : null,
                ],
            }),
        ],
    });
}
function nm(e) {
    let { emoji: n, label: t } = e;
    return (0, a.jsx)("div", {
        className: em.uK,
        children: (0, a.jsxs)("div", {
            className: u()(em.Uq, em.u9),
            children: [
                null != n
                    ? (0, a.jsx)(A.A, {
                          className: em.Zg,
                          src: n.src,
                          emojiId: n.id,
                          emojiName: n.name,
                          animated: n.animated,
                      })
                    : null,
                (0, a.jsx)("span", { className: em.oX, children: t }),
            ],
        }),
    });
}
function nh(e) {
    let { options: n } = e;
    return (0, a.jsx)("div", {
        className: em.uK,
        children: (0, a.jsx)("div", {
            className: em.Uq,
            children: n.map((e, n) =>
                (0, a.jsxs)(
                    "div",
                    {
                        className: em.mK,
                        children: [
                            null != e.emoji
                                ? (0, a.jsx)(A.A, {
                                      className: em.eh,
                                      src: e.emoji.src,
                                      emojiId: e.emoji.id,
                                      emojiName: e.emoji.name,
                                      animated: e.emoji.animated,
                                  })
                                : null,
                            (0, a.jsx)("span", { className: em.Tc, children: e.label }, e.value),
                        ],
                    },
                    n,
                ),
            ),
        }),
    });
}
function np(e) {
    let { type: n, options: t, id: l, maxValues: r, disabled: i } = e,
        o = (0, ec.c7)(e),
        c = s.useMemo(() => t.filter((e) => e.default).map((e) => e.value), [t]),
        m = (0, p.jc)();
    es()(null != m, "StringSelectActionComponent must be rendered inside a ComponentStateContext");
    let {
            state: h,
            executeStateUpdate: f,
            visualState: x,
            isDisabled: g,
            error: C,
        } = m.useComponentState(e, c.length > 0 ? { type: n, values: c } : void 0),
        v = null != m.modal,
        j = r > 1,
        I = x === G.BB.LOADING,
        [y, N] = s.useState(!1),
        [A, E] = s.useState(() => new Set(t.filter((e) => e.default).map((e) => e.value))),
        [S, b] = s.useState(A),
        T = s.useMemo(() => t.some((e) => null != e.emoji), [t]);
    s.useEffect(() => {
        if (h?.type === d.I5.STRING_SELECT) {
            let e = new Set(h.values);
            (E(e), b(e));
        } else {
            let e = new Set(c);
            (E(e), b(e));
        }
    }, [l, c, h]);
    let L = s.useCallback(() => {
        S !== A && f({ type: d.I5.STRING_SELECT, values: Array.from(A) }) && b(A);
    }, [A, S, b, f]);
    s.useEffect(() => {
        y || (A.size === S.size && Array.from(S).every((e) => A.has(e))) || L();
    }, [y, A, S, L]);
    let R = (0, ec.Lr)(e, v ? "modal" : "message"),
        O = nc.lS;
    j ? (O = nc.M8) : R && (O = nc.$l);
    let _ = (0, nc.Ev)({ value: A, onChange: (e) => E(e), onSelectInteraction: O });
    return (0, a.jsxs)(s.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: em.kL,
                children: (0, a.jsx)(nc.Pw, {
                    isProcessing: I,
                    isDisabled: i || x === G.BB.DISABLED || g,
                    className: u()(em.Lt, { [em.zE]: v }),
                    options: t.map((e) => ({ ...e, disabled: j && !A.has(e.value) && A.size === r })),
                    placeholder: o,
                    onClose: () => N(!1),
                    onOpen: () => N(!0),
                    maxVisibleItems: 5,
                    closeOnSelect: !j,
                    optionClassName: em.MT,
                    renderOptionLabel: (e) =>
                        (0, a.jsx)(nd, { ...e, isDisabled: j && !A.has(e.value) && A.size === r, isOffset: T }),
                    renderOptionValue: (e) => (j ? (0, a.jsx)(nh, { options: e }) : (0, a.jsx)(nm, { ...e[0] })),
                    ..._,
                    "data-migration-pending": !0,
                }),
            }),
            null == C || v ? null : (0, a.jsx)(eu.S0, { ...(0, eu.PS)(C), className: em.z3 }),
        ],
    });
}
var nf = t(95477),
    nx = t(103557),
    ng = t(321471),
    nC = t(969508),
    nv = t(565469);
function nj(e) {
    let n,
        { type: t, style: l, label: r, placeholder: i, minLength: o, maxLength: u, required: c, value: m } = e,
        [h, f] = s.useState(m ?? ""),
        { state: x, executeStateUpdate: g, error: C } = (0, p.At)(e, null != m ? { type: t, value: m } : void 0),
        v = (0, nC.FG)(e.id);
    s.useEffect(() => {
        x?.type === t && f(x.value);
    }, [t, x]);
    let j = {
        value: h,
        placeholder: i,
        minLength: o,
        maxLength: u,
        required: c,
        onChange: function (e) {
            (f(e), g({ type: t, value: e }));
        },
        autoFocus: v,
    };
    switch (l) {
        case d.qz.SMALL:
            n = (0, a.jsx)(nf.k, { ...j });
            break;
        case d.qz.PARAGRAPH:
            n = (0, a.jsx)(nx.f, { autosize: !0, ...j });
    }
    return null != r ? (0, a.jsx)(ng.e, { title: r, required: c, className: nv.k, error: C, children: n }) : n;
}
var nI = t(905394),
    ny = t(338717),
    nN = t(96782),
    nA = t(302031),
    nE = t(561323);
function nS(e) {
    let { file: n, name: t, size: l, spoiler: r } = e,
        i = s.useMemo(
            () =>
                null != n.contentType && -1 !== n.contentType.indexOf("/")
                    ? n.contentType.split("/")
                    : ["unknown", "unknown"],
            [n.contentType],
        ),
        [o, c] = s.useState(r),
        [d, m] = s.useState(r);
    r !== o && (c(r), m(r));
    let h = s.useMemo(
        () => () => (0, a.jsx)(nN.zB, { mimeType: i, downloadURL: n.url, showDownload: !0, isVisualMediaType: !1 }),
        [n, i],
    );
    function p(e) {
        return (0, a.jsx)(nI.A, {
            className: u()({ [nE.V]: e }),
            url: n.url,
            fileName: t ?? D.intl.string(D.t.GnuJ5u),
            fileSize: l ?? 0,
            renderAdjacentContent: h,
        });
    }
    return (0, a.jsx)("div", {
        className: nE.O,
        children: r
            ? (0, a.jsx)(nA.Ay, {
                  type: nA.Ay.Types.ATTACHMENT,
                  reason: ny.Oc.SPOILER,
                  obscured: d,
                  onToggleObscurity: () => m((e) => !e),
                  children: (e) => p(e),
              })
            : p(!1),
    });
}
var nb = t(665260),
    nT = t(731068),
    nL = t(348049),
    nR = t(541041),
    nO = t(269849),
    n_ = t(294520),
    nM = t(448381),
    nP = t(866665),
    nk = t(251843),
    nw = t(891694),
    nU = t(853784);
function nD(e) {
    let n = s.useRef(null),
        t = e.media;
    if (t.loadingState === d.TD.LOADED_NOT_FOUND)
        return (0, a.jsx)(nP.m, {
            text: D.intl.string(D.t.UvDfMz),
            position: "bottom",
            align: "center",
            targetElementRef: n,
            children: (0, a.jsx)("div", {
                className: u()(e.className, nU.FN, { [nU.gS]: e.hiddenSpoilers }),
                style: { width: e.placeholderWidth, height: e.placeholderHeight },
                role: "img",
                children: (0, a.jsx)(nw.A, { ref: n, className: nU.i4 }),
            }),
        });
    let l = t.loadingState === d.TD.LOADING ? U.Rv1.LOADING : U.Rv1.ERROR;
    return (0, a.jsx)(nk._, {
        className: u()(e.className, { [nU.gS]: e.hiddenSpoilers }),
        readyState: l,
        src: "",
        width: e.placeholderWidth,
        height: e.placeholderHeight,
        maxWidth: e.maxWidth,
        maxHeight: e.maxHeight,
        mediaLayoutType: e.mediaLayoutType,
        useFullWidth: e.useFullWidth,
        zoomable: !1,
    });
}
var nF = t(892414),
    nB = t(445386),
    nz = t(998218),
    nG = t(951856);
function nH(e) {
    let n = e.item.originalItem.media;
    return (0, a.jsx)(nD, {
        media: n,
        placeholderWidth: 350,
        placeholderHeight: 350,
        maxWidth: e.maxWidth,
        maxHeight: e.maxHeight,
        useFullWidth: e.useFullWidth,
        mediaLayoutType: e.mediaLayoutType,
    });
}
function nV(e) {
    let n = e.item.originalItem.media;
    return (0, nG.LL)({
        ...e,
        alt: e.item.originalItem.description,
        src: n.proxyUrl,
        original: n.url,
        placeholder: n.placeholder,
        placeholderVersion: n.placeholderVersion,
        contentType: n.contentType,
        originalContentType: n.originalContentType,
        sourceMetadata: { message: e.message },
        analyticsSource: "renderImageComponentForGalleryItem",
        srcIsAnimated: e.item.srcIsAnimated,
    });
}
function nq(e) {
    return (0, a.jsx)(nB.A, {
        id: (0, nL.qe)(e.message.id, e.item.uniqueId),
        messageId: e.message.id,
        channelId: e.message.channel_id,
        source: { kind: "gallery", key: e.item.originalItem.media.url },
        disabled: !1 === e.playable,
        width: e.width,
        height: e.height,
        children: (0, a.jsx)(nW, { ...e }),
    });
}
function nW(e) {
    let n = (0, nF.VT)(e),
        t = n.item.originalItem.media,
        l = nz.A.toURLSafe(t.proxyUrl);
    return null == l
        ? null
        : (l.searchParams.append("format", "webp"),
          (0, nG.$o)({
              ...n,
              poster: l.toString(),
              alt: n.item.originalItem.description,
              src: t.proxyUrl,
              placeholder: t.placeholder,
              placeholderVersion: t.placeholderVersion,
              sourceMetadata: { message: n.message },
          }));
}
var nK = t(564107),
    nY = t(349878),
    nX = t(644447);
function n$(e) {
    let { message: n } = (0, p.jc)(),
        t = (0, E.bG)([Y.A], () => Y.A.getChannel(n?.channel_id)),
        {
            shouldHideMediaOptions: l,
            enabledContentHarmTypeFlags: r,
            gifAutoPlay: i,
            getGifFavButton: s,
            getOnMediaItemContextMenu: o,
        } = (0, nK.X)();
    if (null == n || null == t) return null;
    let u = e.items.map((e) => (0, nR.FX)(e.media, n)).filter((e) => "INVALID" !== e.type),
        {
            srcToOnClickOverride: c,
            srcToHandlePreloadImage: d,
            srcToSeekOverride: m,
        } = u.length > 1
            ? (0, nO.o)(u, { shouldHideMediaOptions: l, enabledContentHarmTypeFlags: r }, "Media Mosaic")
            : { srcToOnClickOverride: {}, srcToHandlePreloadImage: {}, srcToSeekOverride: {} };
    function h(e, t) {
        let l = e.originalItem;
        return (0, n_.tt)(l.media, t, l.spoiler, n?.author.bot ?? !1);
    }
    let f = e.items.map((e, t) => {
        let l = e.media,
            r = o?.(l),
            a = {
                uniqueId: `${l.proxyUrl}--${t}`,
                originalItem: e,
                type: (0, nM.wz)(l),
                downloadUrl: l.url,
                height: l.height,
                width: l.width,
                spoiler: e.spoiler,
                contentType: l.contentType,
                srcIsAnimated: (0, nb.Lt)(l.flags, nT.e5.IS_ANIMATED),
            },
            u = {
                message: n,
                item: a,
                mediaId: (0, nL.qe)(n.id, a.uniqueId),
                onContextMenu: r,
                autoPlayGif: i,
                getObscureReason: h,
                renderImageComponent: nV,
                renderVideoComponent: nq,
                renderVisualPlaceholderComponent: nH,
                renderAudioComponent: U.tEg,
                renderPlaintextFilePreview: U.tEg,
                renderGenericFileComponent: U.tEg,
                gifFavoriteButton: s(l),
                onPlay: function (e, n, t) {},
                canRemoveItem: !1,
                canEditItem: !1,
                onRemoveItem: U.tEg,
                onEditItem: U.tEg,
            },
            p = (0, nX.E)({ proxyURL: l.proxyUrl, url: l.url });
        return (p in c && ((u.onClick = c[p]), (u.handlePreloadImage = d[p]), (u.onSeekRequest = m[p])), u);
    });
    return (0, a.jsx)("div", {
        children: (0, a.jsx)(nY.A, { items: f, isInAppComponentsV2: !0, hideClipMessageNotice: !0 }),
    });
}
var nZ = t(210716);
function nJ(e) {
    let { divider: n, spacing: t } = e;
    return (0, a.jsx)("div", { className: u()({ [nZ.f]: t === d.C8.LARGE, [nZ.y]: n }) });
}
var nQ = t(46054),
    n0 = t(354777),
    n1 = t(204255);
let n5 = {
        SIZE: { default: void 0, reduced: n1.k2 },
        COLOR: { default: void 0, muted: n1.JF },
        WEIGHT: { default: void 0, reduced: n1.Xj },
    },
    n8 = s.createContext({ className: void 0, size: "default", color: "default", weight: "default" });
function n2() {
    return s.useContext(n8);
}
function n4(e) {
    let { children: n, size: t, color: l, weight: r } = e,
        i = n2(),
        o = s.useMemo(() => {
            let e = { className: void 0, size: t ?? i.size, color: l ?? i.color, weight: r ?? i.weight },
                n = u()(n5.SIZE[e.size], n5.COLOR[e.color], n5.WEIGHT[e.weight]);
            return ("" !== n && (e.className = u()(n1.zr, n)), e);
        }, [t, l, r, i]);
    return (0, a.jsx)(n8.Provider, { value: o, children: n });
}
let n3 = { allowList: !0, allowHeading: !0, allowLinks: !0, allowGameMentions: !0, previewLinkTarget: !0 };
var n7 = t(738262),
    n6 = t(165648);
function n9(e) {
    let n,
        { content: t, className: l } = e,
        r =
            ((n = (0, p.jc)()),
            (0, s.useMemo)(() => {
                let e;
                return null === n
                    ? null
                    : ((e =
                          null != n.message
                              ? (0, n0.ko)(n.message, n3)
                              : (0, n0.Le)({ channelId: n.channelId, renderOptions: n3 })),
                      nQ.A.parse(t, !0, e));
            }, [t, n])),
        i = n2();
    return (0, a.jsx)("div", { className: u()(l, n6.PT, n7.T, i.className), children: r });
}
var te = t(838541),
    tn = t(292151);
function tt(e) {
    let { media: n, spoiler: t, description: l, size: r } = e,
        i = (function (e, n) {
            switch (e) {
                case d.yR.LARGE:
                    return 85;
                case d.yR.MEDIUM_RESPONSIVE:
                    return n ? 60 : 40;
                case d.yR.MEDIUM:
                    return 60;
                case d.yR.SMALL:
                    return 40;
                case d.yR.LARGE_RESPONSIVE:
                default:
                    return n ? 85 : 60;
            }
        })(r, (0, f.QR)()),
        o = u()(tn.Dg, { [tn.Y]: 60 === i, [tn.EX]: 40 === i }),
        c = (0, nM.wz)(n),
        m = (0, nb.Lt)(n.flags, nT.e5.IS_ANIMATED),
        { gifAutoPlay: h } = (0, nK.X)(),
        [p, x] = s.useState(t),
        [g, C] = s.useState(t);
    function v(e) {
        return "IMAGE" !== c
            ? (0, a.jsx)(nD, {
                  className: o,
                  media: n,
                  placeholderWidth: i,
                  placeholderHeight: i,
                  maxWidth: i,
                  maxHeight: i,
                  hiddenSpoilers: e,
              })
            : (0, a.jsx)(nG.LL, {
                  containerClassName: u()(o, { [tn.rP]: e }),
                  imageClassName: tn._8,
                  src: n.proxyUrl,
                  alt: l,
                  original: n.url,
                  placeholder: n.placeholder,
                  placeholderVersion: n.placeholderVersion,
                  width: n.width ?? 0,
                  height: n.height ?? 0,
                  hiddenSpoilers: e,
                  maxWidth: 2 * i,
                  maxHeight: 2 * i,
                  minWidth: i,
                  minHeight: i,
                  autoPlay: h && !e,
                  mediaLayoutType: te.d.MOSAIC,
                  reducedSizeAltTextButton: !0,
                  srcIsAnimated: m,
              });
    }
    return (
        t !== p && (x(t), C(t)),
        t
            ? (0, a.jsx)(nA.Ay, {
                  type: nA.Ay.Types.ATTACHMENT,
                  reason: ny.Oc.SPOILER,
                  obscured: g,
                  onToggleObscurity: () => C((e) => !e),
                  children: (e) => v(e),
              })
            : v(!1)
    );
}
var tl = t(868281);
function tr() {
    return (0, a.jsx)("div", {
        className: tl.k,
        children: (0, a.jsx)(eT.E, {
            variant: "body-sm/medium",
            color: "text-subtle",
            children: D.intl.string(D.t.zksHZO),
        }),
    });
}
var ti = t(142617),
    ta = t(103254),
    ts = t(617390);
t(321073);
var to = t(602853),
    tu = t(534890),
    tc = t(831544),
    td = t(460905),
    tm = t(109112),
    th = t(664121),
    tp = t(534514),
    tf = t(252307),
    tx = t(989238),
    tg = t(7584),
    tC = t(682163),
    tv = t(486020),
    tj = t(742097),
    tI = t(239895);
function ty(e) {
    let { checkpointData: n } = e,
        {
            cardId: t,
            numMessagesSent: l = 0,
            totalVoiceMinutes: r = 0,
            numEmojisSent: i = 0,
            topEmoji: o,
            topGame: u,
            topGuild: c,
            powerLevel: d,
            powerLevelPercentile: m,
        } = n,
        h = new Intl.NumberFormat(D.intl.currentLocale, {
            notation: "compact",
            compactDisplay: "short",
            maximumFractionDigits: 2,
        }).format(l),
        p = new Intl.NumberFormat(D.intl.currentLocale, {
            notation: "compact",
            compactDisplay: "short",
            maximumFractionDigits: 2,
        }).format(i),
        f = (0, tx.oO)(r),
        x = (0, tx.OW)(t),
        g = tf.f[t],
        C = (0, to.r)(g.primaryColor).hex(),
        v = (0, to.r)(g.secondaryColor).hex({ opacity: 0.2 }),
        j = (0, E.bG)([X.A], () => X.A.getGuild(c?.guildId)),
        I = new Intl.NumberFormat(D.intl.currentLocale, { notation: "compact", compactDisplay: "short" }),
        y = (0, tx._V)(m ?? 0),
        N = (0, s.useMemo)(() => {
            let e = [];
            e.push("/assets/390e5e747351159f.svg");
            for (let n = 0; n < 8; n++) e.push("/assets/3a6b11549118d705.svg");
            return (e.push("/assets/db1951f89e12e0e3.svg"), e);
        }, []);
    return (0, a.jsxs)("div", {
        className: tI.kL,
        style: { backgroundColor: C },
        children: [
            (0, a.jsxs)("div", {
                className: tI.Nr,
                children: [
                    (0, a.jsx)("img", { src: x, alt: "", className: tI.LY, style: { backgroundColor: C } }),
                    (0, a.jsxs)("div", {
                        className: tI.M1,
                        children: [
                            (0, a.jsxs)("div", {
                                className: tI.dJ,
                                children: [
                                    (0, a.jsx)(tu.ChatIcon, { color: e_.A.colors.BLACK, size: "xs" }),
                                    (0, a.jsx)(eT.E, { variant: "body-sm/medium", className: tI.KA, children: h }),
                                ],
                            }),
                            (0, a.jsxs)("div", {
                                className: tI.dJ,
                                children: [
                                    (0, a.jsx)(tc.MicrophoneIcon, { color: e_.A.colors.BLACK, size: "xs" }),
                                    (0, a.jsx)(eT.E, { variant: "body-sm/medium", className: tI.KA, children: f }),
                                ],
                            }),
                            (0, a.jsxs)("div", {
                                className: tI.dJ,
                                children: [
                                    (0, a.jsx)(td.ReactionIcon, { color: e_.A.colors.BLACK, size: "xs" }),
                                    (0, a.jsx)(eT.E, { variant: "body-sm/medium", className: tI.KA, children: p }),
                                ],
                            }),
                            (0, a.jsx)("div", {
                                className: tI.dJ,
                                children:
                                    null == o
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(tm.UnknownGameIcon, {
                                                      color: e_.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/medium",
                                                      className: tI.KA,
                                                      children: D.intl.string(tj.default["fn+gnp"]),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(A.A, {
                                                      emojiId: o.emojiId,
                                                      emojiName: o.emojiName,
                                                      className: tI.iY,
                                                  }),
                                                  (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/medium",
                                                      className: tI.KA,
                                                      children:
                                                          null == o.emojiId
                                                              ? tg.Ay.convertSurrogateToName(o.emojiName)
                                                              : `:${o.emojiName}:`,
                                                  }),
                                              ],
                                          }),
                            }),
                            (0, a.jsx)("div", {
                                className: tI.dJ,
                                children:
                                    null == u
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(tm.UnknownGameIcon, {
                                                      color: e_.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/medium",
                                                      className: tI.KA,
                                                      children: D.intl.string(tj.default["26V/4h"]),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)("img", {
                                                      src: tv.Ay.getApplicationIconURL({
                                                          id: u.applicationId,
                                                          icon: u.applicationImageId,
                                                      }),
                                                      alt: "",
                                                      className: tI.iY,
                                                  }),
                                                  (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/medium",
                                                      className: tI.KA,
                                                      children: u.applicationName,
                                                  }),
                                              ],
                                          }),
                            }),
                            (0, a.jsx)("div", {
                                className: tI.dJ,
                                children:
                                    null == c
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(tm.UnknownGameIcon, {
                                                      color: e_.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/medium",
                                                      className: tI.KA,
                                                      children: D.intl.string(tj.default.eoLmk1),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  null != j
                                                      ? (0, a.jsx)(tC.Ay, {
                                                            guild: j,
                                                            size: tC.Ay.Sizes.SMOL,
                                                            className: tI.iY,
                                                        })
                                                      : (0, a.jsx)(th.ServerIcon, {
                                                            color: e_.A.colors.BLACK,
                                                            size: "xs",
                                                        }),
                                                  (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/medium",
                                                      className: tI.KA,
                                                      children: c.guildName,
                                                  }),
                                              ],
                                          }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: tI.qr,
                style: { backgroundColor: v },
                children: (0, a.jsx)(tp.D, {
                    variant: "display-sm",
                    className: tI.DD,
                    children: D.intl.string(tj.default["CdU/PF"]),
                }),
            }),
            (0, a.jsxs)("div", {
                className: tI.hC,
                style: { backgroundColor: C },
                children: [
                    (0, a.jsx)("div", {
                        className: tI.TO,
                        children: N.map((e, n) =>
                            (0, a.jsx)(
                                "img",
                                { className: tI.mG, src: e, width: 4, alt: "", style: { opacity: n >= y ? 0.3 : 1 } },
                                n,
                            ),
                        ),
                    }),
                    (0, a.jsxs)("div", {
                        className: tI.JA,
                        children: [
                            (0, a.jsx)(eT.E, { variant: "body-xs/normal", className: tI.KA, children: "LVL" }),
                            (0, a.jsx)(eT.E, {
                                variant: "body-xs/semibold",
                                className: tI.KA,
                                children: I.format(d ?? 0),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var tN = t(878358),
    tA = t(532294);
function tE(e) {
    let { checkpointData: n } = e,
        t = (0, p.jc)()?.message,
        l = (0, ti.Hd)("CheckpointCardDisplayComponent"),
        r =
            null != t
                ? () =>
                      (async function (e) {
                          let { message: n, authorId: t } = e;
                          (0, ti.w)("onTapCheckpointCard") &&
                              ((0, ts.Jt)(t, Y.A.getChannel(n.channel_id)), await (0, ta.D)("message_component"));
                      })({ message: t, authorId: t.author.id })
                : void 0;
    switch (n.version) {
        case tA.wk.V2025:
            return (0, a.jsx)(ty, { checkpointData: n });
        case tA.wk.V2026:
            if (!l) return (0, a.jsx)(tr, {});
            return (0, a.jsx)(tN.A, { checkpointData: n, onCTAClick: r });
        default:
            return (0, a.jsx)(tr, {});
    }
}
var tS = t(681154);
class tb extends s.PureComponent {
    state = { error: null };
    static getDerivedStateFromError(e) {
        return { error: e };
    }
    componentDidCatch(e, n) {
        console.error("ErrorBoundary caught an error", e, n);
    }
    render() {
        return null != this.state.error ? this.props.fallback : this.props.children;
    }
}
var tT = t(211401),
    tL = t(500049),
    tR = t(429913),
    tO = t(355622),
    t_ = t(583846),
    tM = t(487887),
    tP = t(52133),
    tk = t(803306),
    tw = t(949744),
    tU = t(808380),
    tD = t(409626),
    tF = t(692969),
    tB = t(424994),
    tz = (((i = {})[(i.EMBED = 1)] = "EMBED"), i);
let tG = { [tU.Y.XBOX]: tB.a4.XBOX, [tU.Y.PLAYSTATION]: tB.a4.PLAYSTATION },
    tH = { [tz.EMBED]: tD.GameProfileSources.Embed };
function tV(e) {
    let n,
        t,
        { entry: l, location: r, baseEntryData: i } = e,
        a = (0, tR.h)(l.extra.application_id),
        s = a?.getIconURL(tM.iu.LARGE),
        o = l.extra.game_name;
    if (null != l.extra.platform) {
        let e = tG[l.extra.platform];
        null != e && (n = { type: e });
    }
    t =
        l.content_type === tS.ContentInventoryEntryType.PLAYED_GAME && (0, t_.JM)(l) && !(0, t_.I5)(l)
            ? D.t.vPg1JT
            : D.t.rPqqts;
    let u = tH[r],
        c = {
            onClick: (0, tF.A)({
                location: u,
                applicationId: l.extra.application_id,
                source: u,
                trackEntryPointImpression: !0,
                sourceUserId: l.author_id,
            }),
            ariaDescription: D.intl.formatToPlainString(D.t["9sZWVp"], { gameName: o }),
        };
    return {
        ...i,
        thumbnailUrl: s,
        title: o,
        titleClickable: c,
        thumbnailClickable: c,
        userDescription: t,
        providerIconProps: n,
    };
}
var tq = t(205327),
    tW = t(647092),
    tK = t(261020),
    tY = t(272984),
    tX = t(913659);
let t$ = s.createContext(void 0);
function tZ(e, n) {
    return s.useMemo(() => ({ parsedEntry: e, location: n }), [e, n]);
}
function tJ(e) {
    let { entry: n, ...t } = e,
        l = {
            baseEntryData: (function (e) {
                let { entry: n, channel: t } = e,
                    l = s.useRef([]);
                return (
                    s.useEffect(() => {
                        (0, tP.v)(l.current, n.participants) ||
                            ((l.current = n.participants),
                            n.participants
                                .filter((e) => null == en.default.getUser(e))
                                .forEach((e) => {
                                    null == t.guild_id ? (0, tk.wz)(e) : tw.A.requestMember(t.guild_id, e);
                                }));
                    }, [n, t.guild_id]),
                    {}
                );
            })({ entry: n, channel: t.channel }),
            ...t,
        };
    switch (n.content_type) {
        case tS.ContentInventoryEntryType.TOP_ARTIST:
            return (0, a.jsx)(t1, { entry: n, ...l });
        case tS.ContentInventoryEntryType.TOP_GAME:
            return (0, a.jsx)(t5, { entry: n, ...l });
        case tS.ContentInventoryEntryType.PLAYED_GAME:
            return (0, a.jsx)(t8, { entry: n, ...l });
        case tS.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, a.jsx)(t2, { entry: n, ...l });
        case tS.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, a.jsx)(t4, { entry: n, ...l });
        case tS.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, a.jsx)(t0, { entry: n, ...l });
        default:
            throw Error(`Unsupported content type: ${n.content_type}`);
    }
}
function tQ(e) {
    let { errorFallback: n, ...t } = e;
    return (0, a.jsx)(tb, { fallback: n, children: (0, a.jsx)(tJ, { ...t }) });
}
function t0(e) {
    let { entry: n, children: t, ...l } = e,
        r = tZ(
            (function (e) {
                let { entry: n } = e,
                    t = (0, tR.h)(n.extra.application_id),
                    l = t?.getIconURL(tM.iu.LARGE),
                    r = n.extra.activity_name,
                    i = (0, t_.Hd)(n) ? D.t.vPg1JT : D.t.rPqqts,
                    a = {
                        onClick: function () {
                            tT.R(tL.s4.TEXT, tO.oU.NORMAL, { applicationId: n.extra.application_id });
                        },
                        ariaDescription: D.intl.formatToPlainString(D.t.NTHttN, { title: r }),
                    };
                return { thumbnailUrl: l, title: r, titleClickable: a, thumbnailClickable: a, userDescription: i };
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(t$.Provider, { value: r, children: t });
}
function t1(e) {
    let { entry: n, children: t, ...l } = e,
        r = tZ(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    { provider: r, image_url: i } = t.extra.media,
                    a = t.extra.artist.name,
                    s = {
                        onClick: () => (0, tK.n)(tY.M0.ALBUM, t.extra.media.external_parent_id),
                        ariaDescription: D.intl.formatToPlainString(D.t.xTsar2, {
                            itemName: t.extra.media.parent_title,
                        }),
                    },
                    o = {
                        onClick: () => (0, tK.n)(tY.M0.ARTIST, t.extra.artist.external_id),
                        ariaDescription: D.intl.formatToPlainString(D.t.xTsar2, { itemName: a }),
                    };
                return (
                    r === tq.X.SPOTIFY && (n = { type: tB.a4.SPOTIFY }),
                    {
                        ...l,
                        title: a,
                        thumbnailUrl: i,
                        titleClickable: o,
                        subtitleClickable: s,
                        thumbnailClickable: s,
                        userDescription: D.t.CcVI1T,
                        providerIconProps: n,
                    }
                );
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(t$.Provider, { value: r, children: t });
}
function t5(e) {
    let { entry: n, children: t, ...l } = e,
        r = tZ(tV({ entry: n, ...l }), l.location);
    return (0, a.jsx)(t$.Provider, { value: r, children: t });
}
function t8(e) {
    let { entry: n, children: t, ...l } = e,
        r = tZ(tV({ entry: n, ...l }), l.location);
    return (0, a.jsx)(t$.Provider, { value: r, children: t });
}
function t2(e) {
    let { entry: n, children: t, ...l } = e,
        r = tZ(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    r = (0, tR.h)(t.extra.application_id),
                    i = r?.getIconURL(128),
                    a = (0, tX.uD)(t.extra.application_id, t.extra.media_assets_large_image, [
                        tM.iu.LARGE,
                        tM.iu.LARGE,
                    ]),
                    o = t.extra.media_title,
                    u = t.extra.media_subtitle,
                    c = (0, t_.Hd)(t) ? D.t["LH+Z3y"] : D.t.YuKgml,
                    d = { type: tB.a4.CRUNCHYROLL },
                    m = s.useMemo(() => {
                        if (null == t.extra.url) return;
                        let e = nz.A.safeParseWithQuery(t.extra.url);
                        if (null != e && null != e.protocol && null != e.hostname) return e;
                    }, [t.extra.url]);
                return (
                    null != m &&
                        (n = {
                            href: nz.A.format(m),
                            ariaDescription: D.intl.formatToPlainString(D.t.aFFQ3g, { title: o }),
                        }),
                    {
                        ...l,
                        thumbnailUrl: a ?? i,
                        title: o,
                        titleClickable: n,
                        thumbnailClickable: n,
                        subtitle: u,
                        userDescription: c,
                        providerIconProps: d,
                    }
                );
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(t$.Provider, { value: r, children: t });
}
function t4(e) {
    let { entry: n, children: t, ...l } = e,
        r = tZ(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    r = t.extra.entries[0].media,
                    i = r.artists?.[0],
                    { title: a, provider: s, image_url: o } = r,
                    u = r.media_type === tW.M.PODCAST,
                    c = u ? r.parent_title : i?.name,
                    d = u ? tY.M0.EPISODE : tY.M0.TRACK,
                    m = u ? tY.M0.SHOW : tY.M0.ARTIST,
                    h = u ? r.external_parent_id : i?.external_id,
                    p = {
                        onClick: () => (0, tK.n)(d, r.external_id),
                        ariaDescription: D.intl.formatToPlainString(D.t.xTsar2, { itemName: a }),
                    },
                    f =
                        null != c && "" !== c && null != h && "" !== h
                            ? {
                                  onClick: () => (0, tK.n)(m, h),
                                  ariaDescription: D.intl.formatToPlainString(D.t.xTsar2, { itemName: c }),
                              }
                            : void 0;
                return (
                    s === tq.X.SPOTIFY && (n = { type: tB.a4.SPOTIFY }),
                    {
                        ...l,
                        title: a,
                        subtitle: c,
                        thumbnailUrl: o,
                        titleClickable: p,
                        subtitleClickable: f,
                        thumbnailClickable: p,
                        userDescription: D.t.CcVI1T,
                        providerIconProps: n,
                    }
                );
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(t$.Provider, { value: r, children: t });
}
var t3 = t(28863),
    t7 = t(531142),
    t6 = t(821609),
    t9 = t(696986),
    le = t(342952),
    ln = t(576757),
    lt = t(291594),
    ll = t(22869),
    lr = t(959),
    li = t(968544);
function la(e) {
    let { entry: n, channel: t, className: l } = e,
        r = s.useRef(null),
        i = s.useRef(null),
        {
            displayParticipants: o,
            participant1: c,
            participant2: d,
            numOtherParticipants: m,
            orderedParticipants: h,
        } = (0, ln.A)(n),
        p = [c, d];
    return (0, a.jsxs)("div", {
        className: u()(li.kL, l),
        children: [
            o.length > 0
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(lr.A, {
                              targetElementRef: r,
                              participants: h,
                              channel: t,
                              children: (e) =>
                                  (0, a.jsx)(eb.D, {
                                      innerRef: r,
                                      className: li.vk,
                                      ...e,
                                      children: (0, a.jsx)(le.A, {
                                          maxUsers: 3,
                                          users: o,
                                          size: e8._3.SIZE_20,
                                          hideOverflowCount: !0,
                                          disableUsernameTooltip: !0,
                                      }),
                                  }),
                          }),
                          (0, a.jsx)(t9.h, { size: 6, horizontal: !0 }),
                      ],
                  })
                : null,
            (0, a.jsx)(tp.D, {
                variant: "body-sm/semibold",
                color: "text-subtle",
                className: u()(li.IY, li.Io),
                scaleFontToUserSetting: !0,
                children: D.intl.format(D.t.rH95Gu, {
                    user0: er.Ay.getName(t.guild_id, t.id, p[0]),
                    user1: er.Ay.getName(t.guild_id, t.id, p[1]),
                    countOthers: m,
                    name0Hook: (e, n) => (0, a.jsx)(ll.A, { text: e, user: p[0], channel: t }, n),
                    name1Hook: (e, n) => (0, a.jsx)(ll.A, { text: e, user: p[1], channel: t }, n),
                    countOthersHook: (e, n) =>
                        (0, a.jsx)(
                            lr.A,
                            {
                                targetElementRef: i,
                                participants: h,
                                channel: t,
                                children: (n) =>
                                    (0, a.jsx)(lt.A, {
                                        ...n,
                                        tag: "span",
                                        children: (0, a.jsx)(eT.E, {
                                            ref: i,
                                            variant: "body-sm/semibold",
                                            color: "text-strong",
                                            lineClamp: 1,
                                            scaleFontToUserSetting: !0,
                                            children: e,
                                        }),
                                    }),
                            },
                            n,
                        ),
                }),
            }),
        ],
    });
}
var ls = t(263577),
    lo = t(347306),
    lu = t(790381),
    lc = t(266080),
    ld = t(121090),
    lm = t(18282);
let lh = {
        [tB.a4.SPOTIFY]: ld.A,
        [tB.a4.CRUNCHYROLL]: lo.CrunchyrollNeutralIcon,
        [tB.a4.XBOX]: lc.A,
        [tB.a4.PLAYSTATION]: lu.A,
    },
    lp = {
        [tB.a4.SPOTIFY]: () => D.intl.string(D.t["0ZB/XE"]),
        [tB.a4.CRUNCHYROLL]: () => D.intl.string(D.t.jdJYXw),
        [tB.a4.XBOX]: () => D.intl.string(D.t.Nfvo72),
        [tB.a4.PLAYSTATION]: () => D.intl.string(D.t.fFl4jo),
    };
function lf(e) {
    let { type: n, "aria-label": t, ...l } = e,
        r = lh[n];
    if (null == r) return null;
    let i = t ?? lp[n]?.();
    return (0, a.jsx)(lm.A, { Icon: r, ...l, "aria-label": i });
}
var lx = t(823545),
    lg = t(506326),
    lC = t(915089),
    lv = t(818348),
    lj = t(167848),
    lI = t(154342);
function ly(e) {
    let { className: n, clickableClassName: t, clickable: l, children: r } = e,
        i = (0, lC.GV)();
    if (null != l && "href" in l) {
        let { ariaDescription: e, href: s } = l;
        return (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(c.A, { id: i, children: e }),
                (0, a.jsx)(t3.Anchor, { className: u()(n, t), href: s, "aria-describedby": i, children: r }),
            ],
        });
    }
    let { onClick: s, ariaDescription: o } = l ?? {};
    return (0, a.jsxs)(t7.g.Provider, {
        value: null == s,
        children: [
            null != s && null != o && (0, a.jsx)(c.A, { id: i, children: o }),
            (0, a.jsx)(eb.D, {
                onClick: s,
                "aria-describedby": null == s ? void 0 : i,
                className: u()(n, null != s && t),
                children: r,
            }),
        ],
    });
}
function lN(e) {
    let { clickable: n, ...t } = e;
    return (0, a.jsx)(ly, { ...t, clickable: { ...n, ariaDescription: "" }, clickableClassName: lI.v });
}
function lA(e) {
    let {
            entry: n,
            channel: t,
            title: l,
            subtitle: r,
            thumbnailUrl: i,
            titleClickable: s,
            subtitleClickable: o,
            thumbnailClickable: c,
            providerIconProps: d,
            style: m = {},
        } = e,
        h = (0, lC.GV)(),
        { primaryColor: p, secondaryColor: f } = (0, lx.A)(i);
    return (
        null != i && (m.background = `linear-gradient(45deg, ${p}, ${f})`),
        (0, a.jsx)(t6.N, {
            theme: lv.NJ.DARK,
            disableAdaptiveTheme: !0,
            children: (e) =>
                (0, a.jsxs)("figure", {
                    "aria-roledescription": D.intl.string(D.t.zFfUhF),
                    "aria-labelledby": h,
                    className: u()(lj.kL, e),
                    style: m,
                    children: [
                        (0, a.jsx)(ly, {
                            className: lj.iT,
                            clickableClassName: lj.vk,
                            clickable: c,
                            children: (0, a.jsx)(ls.V, { src: i, constrain: "width", size: 64, "aria-hidden": !0 }),
                        }),
                        (0, a.jsxs)("div", {
                            className: lj.op,
                            children: [
                                (0, a.jsx)(la, { channel: t, entry: n, className: lj.VV }),
                                (0, a.jsx)(t9.h, { size: 2 }),
                                (0, a.jsx)(lN, {
                                    clickable: s,
                                    className: lj.sd,
                                    children: (0, a.jsx)(tp.D, {
                                        id: h,
                                        variant: "heading-sm/medium",
                                        lineClamp: 1,
                                        className: u()(lj.ek, lj.IY),
                                        scaleFontToUserSetting: !0,
                                        children: l,
                                    }),
                                }),
                                null != r
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)(t9.h, { size: 2 }),
                                              (0, a.jsx)(lN, {
                                                  clickable: o,
                                                  className: lj.sd,
                                                  children: (0, a.jsx)(eT.E, {
                                                      variant: "body-sm/normal",
                                                      className: u()(lj.c1, lj.IY),
                                                      lineClamp: 1,
                                                      scaleFontToUserSetting: !0,
                                                      children: r,
                                                  }),
                                              }),
                                          ],
                                      })
                                    : null,
                                (0, a.jsx)(lg.iT, { className: lj.jp, entry: n, location: lg.N5.EMBED }),
                            ],
                        }),
                        (0, a.jsx)("div", { className: lj.Y, children: null != d ? (0, a.jsx)(lf, { ...d }) : null }),
                    ],
                }),
        })
    );
}
function lE(e) {
    let n,
        { contentInventoryEntry: t, channel: l } = e,
        { parsedEntry: r } =
            ((n = s.useContext(t$)),
            es()(null != n, "useEntryDataContext must be used within a EntryDataContextProvider"),
            n);
    return (0, a.jsx)(lA, { ...r, entry: t, channel: l });
}
function lS(e) {
    let n = (0, p.jc)();
    es()(
        null != n,
        "Component context is not defined. Did you forget to wrap your component in a ComponentStateContextProvider?",
    );
    let { channelId: t } = n,
        l = (0, E.bG)([Y.A], () => Y.A.getChannel(t));
    return (
        es()(null != l, "channel must be defined"),
        (0, a.jsx)(tQ, {
            location: tz.EMBED,
            entry: e.contentInventoryEntry,
            channel: l,
            errorFallback: null,
            children: (0, a.jsx)(lE, { ...e, channel: l }),
        })
    );
}
var lb = t(689592);
function lT(e) {
    let { components: n, renderComponents: t } = e,
        { message: l } = (0, p.jc)();
    return null == n || 0 === n.length
        ? null
        : (0, a.jsxs)("div", {
              className: lb.kL,
              children: [
                  (0, a.jsx)("div", { className: lb.Y_, children: t(n) }),
                  null != l ? (0, a.jsx)(eu.Ay, { className: lb.z3, message: l, component: e }) : null,
              ],
          });
}
var lL = t(647364),
    lR = t(51340),
    lO = t(715482),
    l_ = t(928903),
    lM = t(559106),
    lP = t(331322),
    lk = t(770178);
let lw = s.createContext(!1);
function lU(e) {
    let { children: n } = e;
    return (0, a.jsx)(lw.Provider, { value: !0, children: n });
}
var lD = t(31046);
function lF(e) {
    let { items: n, renderComponents: t } = e,
        l = s.useContext(lw),
        r = s.useMemo(() => {
            let e = [];
            return (
                n.forEach((n, t) => {
                    n.expanded && e.push(String(t));
                }),
                e
            );
        }, [n]);
    return 0 === n.length
        ? null
        : (0, a.jsx)(lL.Tw, {
              allowsMultipleExpanded: !0,
              defaultExpandedKeys: r,
              className: u()(lD.qv, { [lD.Bc]: l, [lD.gI]: !l }),
              children: n.map((e, n) => (0, a.jsx)(lB, { id: String(n), item: e, renderComponents: t }, n)),
          });
}
function lB(e) {
    let { id: n, item: t, renderComponents: l } = e,
        r = s.useId(),
        i = `${r}-panel`,
        o = s.useRef(null),
        c = (0, l_.O)(),
        d = s.useRef(null),
        m = s.useCallback(() => {
            (d.current?.(), (d.current = c?.lockScrollPosition() ?? null));
        }, [c]),
        h = s.useCallback(
            (e) => {
                (d.current?.(),
                    (d.current = null),
                    e &&
                        null != o.current &&
                        null != c &&
                        (function (e, n) {
                            let t = n.getScrollerElement();
                            if (null == t) return;
                            let l = t.getBoundingClientRect(),
                                r = e.getBoundingClientRect(),
                                { top: i, bottom: a } = n.padding,
                                s = l.bottom - a,
                                o = r.bottom - s;
                            if (o <= 0) return;
                            let u = Math.min(o, Math.max(0, r.top - l.top - (i + 16)));
                            u > 0 && t.scrollBy({ top: u, behavior: "smooth" });
                        })(o.current, c));
            },
            [c],
        );
    return (0, a.jsx)(lL.EN, {
        ref: o,
        id: n,
        className: lD.kl,
        children: (e) => {
            let { isExpanded: n } = e;
            return (0, a.jsxs)(a.Fragment, {
                children: [
                    (0, a.jsx)(lM.vN, {
                        children: (0, a.jsxs)(lR.$, {
                            slot: "trigger",
                            id: r,
                            "aria-controls": i,
                            className: lD.hZ,
                            children: [
                                (0, a.jsxs)(lP.B, {
                                    gap: 0,
                                    className: lD.GA,
                                    children: [
                                        (0, a.jsx)(eT.E, {
                                            color: "text-default",
                                            variant: "body-sm/medium",
                                            lineClamp: 1,
                                            children: t.label,
                                        }),
                                        null != t.description &&
                                            (0, a.jsx)(eT.E, {
                                                color: "text-muted",
                                                variant: "body-xs/normal",
                                                lineClamp: 2,
                                                children: t.description,
                                            }),
                                    ],
                                }),
                                (0, a.jsx)(lO.ChevronLargeDownIcon, {
                                    className: u()(lD.ai, { [lD.d8]: !n }),
                                    color: e_.A.colors.ICON_STRONG,
                                    size: "sm",
                                }),
                            ],
                        }),
                    }),
                    (0, a.jsx)(lz, {
                        id: i,
                        triggerId: r,
                        isExpanded: n,
                        onTransitionStart: m,
                        onTransitionEnd: h,
                        children: l(t.components),
                    }),
                ],
            });
        },
    });
}
function lz(e) {
    let { id: n, triggerId: t, isExpanded: l, onTransitionStart: r, onTransitionEnd: i, children: o } = e,
        u = s.useRef(null),
        c = s.useRef(null),
        d = (function (e, n, t, l) {
            let [r, i] = s.useState(void 0),
                a = s.useRef(!0),
                o = s.useCallback(() => {
                    null != n.current && i(n.current.scrollHeight);
                }, [n]);
            (0, lk.g)(n, o, [], { fireOnMount: !0 });
            let u = s.useRef(l.onTransitionStart),
                c = s.useRef(l.onTransitionEnd);
            return (
                s.useEffect(() => {
                    ((u.current = l.onTransitionStart), (c.current = l.onTransitionEnd));
                }),
                s.useLayoutEffect(() => {
                    if (a.current) {
                        ((a.current = !1), t || o());
                        return;
                    }
                    o();
                    let n = e.current;
                    if (null == n) return;
                    u.current?.();
                    let l = !1,
                        r = (e) => {
                            l || ((l = !0), c.current?.(e && t));
                        },
                        i = getComputedStyle(n);
                    if (i.transitionProperty.includes("height") && parseFloat(i.transitionDuration) > 0) {
                        let e = (t) => {
                            t.target === n &&
                                "height" === t.propertyName &&
                                (r(!0), n.removeEventListener("transitionend", e));
                        };
                        return (
                            n.addEventListener("transitionend", e),
                            () => {
                                (n.removeEventListener("transitionend", e), r(!1));
                            }
                        );
                    }
                    {
                        let e = requestAnimationFrame(() => r(!0));
                        return () => {
                            (cancelAnimationFrame(e), r(!1));
                        };
                    }
                }, [t, e, o]),
                r
            );
        })(u, c, l, { onTransitionStart: r, onTransitionEnd: i });
    return (0, a.jsx)("div", {
        ref: u,
        id: n,
        role: "group",
        "aria-labelledby": t,
        inert: !l || void 0,
        className: lD.nd,
        style: { "--__panel-height": l ? (null != d ? `${d}px` : "auto") : "0px" },
        children: (0, a.jsx)("div", { ref: c, className: lD.SV, children: o }),
    });
}
var lG = t(796951);
function lH(e) {
    let { components: n, accentColor: t, spoiler: l, renderComponents: r } = e,
        [i, o] = s.useState(l),
        [c, d] = s.useState(l);
    function m(e) {
        return (0, a.jsx)(f.O7.AutoMeasuredNestedContainer, {
            children: (l) =>
                (0, a.jsx)("div", {
                    ref: l,
                    className: u()(lG.kL, { [lG.dK]: e, [lG._7]: null != t }),
                    style: { "--__accent-color": null != t ? (0, ey.$k)(t, !0) : void 0 },
                    children: (0, a.jsx)(lU, { children: (0, a.jsx)(n4, { size: "reduced", children: r(n) }) }),
                }),
        });
    }
    return (l !== i && (o(l), d(l)), null == n || 0 === n.length)
        ? null
        : l
          ? (0, a.jsx)(nA.Ay, {
                type: nA.Ay.Types.ATTACHMENT,
                reason: ny.Oc.SPOILER,
                obscured: c,
                onToggleObscurity: () => d((e) => !e),
                children: (e) => m(e),
            })
          : m(!1);
}
var lV = t(244367),
    lq = t(405388);
function lW(e) {
    let { label: n, description: t, component: l, renderComponent: r } = e,
        i = (0, p.bO)(l);
    return l.type === d.I5.CHECKBOX
        ? r(l, "label-child")
        : (0, a.jsxs)(ng.e, {
              title: n,
              required: l.required,
              error: i,
              children: [
                  null != t && (0, a.jsx)(lV.a, { type: lV.t.DESCRIPTION, className: lq.h, children: t }),
                  r(l, "label-child"),
              ],
          });
}
var lK = t(509434),
    lY = t(408278),
    lX = t(365199),
    l$ = t(690521),
    lZ = t(475743);
function lJ(e) {
    var n;
    let t,
        l,
        r,
        i,
        o,
        { component: u, closePopout: c } = e,
        { id: m, groups: h } = u,
        f = (0, p.iP)(),
        x = (0, p.k8)(),
        g = s.useCallback(
            (e) => {
                let { loading: n } = e;
                n || c();
            },
            [c],
        ),
        { loading: j } =
            ((n = s.useMemo(() => [u], [u])),
            (t = s.useMemo(() => Array.from((0, ec.p4)(n).values()).filter(ec.U), [n])),
            (l = (0, p.iP)()),
            (r = t.find((e) => l(e) === G.BB.LOADING)),
            (i = s.useMemo(
                () => (null != r ? { loading: !0, component: r } : { loading: !1, component: void 0 }),
                [r],
            )),
            (o = (0, lZ.Ay)(i.loading)),
            s.useEffect(() => {
                null != o && o !== i.loading && g?.(i);
            }, [o, i, g]),
            i);
    return (0, a.jsx)(C.W, {
        navId: `message-overflow-menu-${m}`,
        "aria-label": D.intl.string(D.t.asPo8x),
        onClose: c,
        onSelect: void 0,
        children: h.map((e, n) =>
            (0, a.jsx)(
                v.rX,
                {
                    label: e.label,
                    children: e.components.map((e) => {
                        var n;
                        if (e.type !== d.I5.MENU_ACTION_ITEM) return null;
                        let t = f(e),
                            l = e.style === d.Ge.LINK;
                        return (0, a.jsx)(
                            v.Dr,
                            {
                                id: String(e.id),
                                label: e.label,
                                subtext: e.description,
                                disabled: e.disabled || t === G.BB.DISABLED,
                                loading: t === G.BB.LOADING,
                                dontCloseOnAction: !l,
                                color: e.style === d.Ge.DANGER ? "danger" : void 0,
                                leadingAccessory:
                                    null != e.emoji
                                        ? null != (n = e.emoji).id
                                            ? { type: "emoji", emojiId: n.id, animated: n.animated }
                                            : { type: "emoji", src: l$.Ay.getURL(n.name) }
                                        : void 0,
                                trailingIndicator: l ? { type: "icon", icon: lK.LinkExternalSmallIcon } : void 0,
                                action: () =>
                                    (function (e) {
                                        if (e.style === d.Ge.LINK) {
                                            null != e.url && (0, z.h)({ href: e.url, shouldConfirm: !0 });
                                            return;
                                        }
                                        j || x(e);
                                    })(e),
                            },
                            e.id,
                        );
                    }),
                },
                n,
            ),
        ),
    });
}
function lQ(e) {
    let n = s.useRef(null);
    return (0, a.jsx)(eA.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "left",
        animation: eA.Y.Animation.FADE,
        renderPopout: (n) => {
            let { closePopout: t } = n;
            return (0, a.jsx)(lJ, { component: e, closePopout: t });
        },
        children: (e) =>
            (0, a.jsx)(lY.K, {
                ...e,
                buttonRef: n,
                icon: lX.MoreHorizontalIcon,
                size: "sm",
                variant: "secondary",
                "aria-label": D.intl.string(D.t.asPo8x),
                "aria-haspopup": "menu",
            }),
    });
}
var l0 = t(755071);
function l1(e) {
    let { leadingAccessory: n } = e,
        t = (0, a.jsx)(l5, { ...e });
    return null == n ? t : (0, a.jsx)(l8, { leadingAccessory: n, children: t });
}
function l5(e) {
    let { components: n, trailingAccessory: t, renderComponents: l } = e,
        { message: r } = (0, p.jc)(),
        [i, o] = (0, f.zn)(),
        c = (0, f.Hq)(o),
        m = t?.type === d.I5.BUTTON || t?.type === d.I5.OVERFLOW_MENU,
        {
            textRef: h,
            accessoryRef: x,
            accessorySpaceRef: g,
            sizerRef: C,
            isTextShorterThanAccessory: v,
        } = (function (e, n) {
            let t = s.useRef(null),
                l = s.useRef(null),
                r = s.useRef(null),
                i = s.useRef(null),
                [a, o] = s.useState(!1);
            return (
                s.useLayoutEffect(() => {
                    let n = t.current,
                        a = l.current,
                        s = r.current,
                        u = i.current;
                    if (!e || null == n || null == a || null == s || null == u) return;
                    let c = null,
                        d = 0;
                    function m() {
                        if (null == n || null == a || null == s || null == u) return;
                        let e = a.getBoundingClientRect(),
                            t = Math.ceil(e.width),
                            l = Math.ceil(e.height),
                            r = parseFloat(getComputedStyle(s).marginInlineStart);
                        (s.style.setProperty("width", `${t}px`), s.style.setProperty("height", `${l}px`));
                        let i = n.getBoundingClientRect();
                        ((null == c || (i.width === c.width && i.height !== c.height)) &&
                            (n.style.setProperty("flex", "none"),
                            n.style.setProperty("width", "max-content"),
                            (d = Math.ceil(n.getBoundingClientRect().width)),
                            n.style.removeProperty("width"),
                            n.style.removeProperty("flex")),
                            (c = i),
                            u.style.setProperty("width", `${d + r + t}px`),
                            o(n.getBoundingClientRect().height <= l));
                    }
                    m();
                    let h = new ResizeObserver(m);
                    return (h.observe(n), h.observe(a), () => h.disconnect());
                }, [e, n]),
                { textRef: t, accessoryRef: l, accessorySpaceRef: r, sizerRef: i, isTextShorterThanAccessory: a }
            );
        })(null != t, n),
        j = m && v;
    return (0, a.jsxs)("div", {
        className: l0.uW,
        ref: i,
        children: [
            (0, a.jsxs)("div", {
                className: u()(l0.Y_, { [l0.M6]: null != t && !j, [l0.xx]: !v, [l0.R8]: null != t && j }),
                children: [
                    null != t ? (0, a.jsx)("div", { className: l0.bN, ref: g, "aria-hidden": !0 }) : null,
                    (0, a.jsx)("div", { className: l0.zt, ref: h, children: l(n) }),
                    null != t
                        ? (0, a.jsx)("div", {
                              className: u()(l0.LP, { [l0.HQ]: c }),
                              ref: x,
                              children: (function (e) {
                                  switch (e.type) {
                                      case d.I5.BUTTON:
                                          return (0, a.jsx)(q, { ...e });
                                      case d.I5.THUMBNAIL:
                                          return (0, a.jsx)(tt, { ...e });
                                      case d.I5.OVERFLOW_MENU:
                                          return (0, a.jsx)(lQ, { ...e });
                                  }
                              })(t),
                          })
                        : null,
                    null != t ? (0, a.jsx)("div", { className: l0.St, ref: C, "aria-hidden": !0 }) : null,
                ],
            }),
            null != r ? (0, a.jsx)(eu.Ay, { message: r, component: e }) : null,
        ],
    });
}
function l8(e) {
    let { leadingAccessory: n, children: t } = e,
        [l, r] = (0, f.zn)(),
        [i, s] = (0, f.zn)();
    return (0, a.jsxs)("div", {
        className: l0.W6,
        ref: l,
        children: [
            (0, a.jsx)("div", { className: l0.Vy, children: (0, a.jsx)(tt, { ...n }) }),
            (0, a.jsx)("div", {
                className: l0.EY,
                ref: i,
                children: (0, a.jsx)(f.O7.NestedContainer, {
                    containerOuterWidth: r,
                    containerInnerWidth: s,
                    children: t,
                }),
            }),
        ],
    });
}
function l2(e) {
    let { accessory: n, ...t } = e;
    return (0, a.jsx)(l1, { ...t, type: d.I5.SECTION_V2, leadingAccessory: null, trailingAccessory: n });
}
var l4 = t(359886);
function l3(e) {
    let n = e.length - 1;
    return e.map((e, t) =>
        (0, a.jsxs)(
            s.Fragment,
            {
                children: [
                    (function e(n, t) {
                        switch (n.type) {
                            case d.I5.ACTION_ROW:
                                return (0, a.jsx)(lT, { ...n, renderComponents: l3 }, t);
                            case d.I5.BUTTON:
                                return (0, a.jsx)(q, { ...n }, t);
                            case d.I5.STRING_SELECT:
                                return (0, a.jsx)(np, { ...n }, t);
                            case d.I5.TEXT_INPUT:
                                return (0, a.jsx)(nj, { ...n }, t);
                            case d.I5.USER_SELECT:
                            case d.I5.ROLE_SELECT:
                            case d.I5.MENTIONABLE_SELECT:
                                return (0, a.jsx)(ni, { ...n }, t);
                            case d.I5.CHANNEL_SELECT:
                                return (0, a.jsx)(eg, { ...n }, t);
                            case d.I5.SECTION:
                                return (0, a.jsx)(l2, { ...n, renderComponents: l3 }, t);
                            case d.I5.TEXT_DISPLAY:
                                return (0, a.jsx)(n9, { ...n }, t);
                            case d.I5.THUMBNAIL:
                                return (0, a.jsx)(tt, { ...n }, t);
                            case d.I5.MEDIA_GALLERY:
                                return (0, a.jsx)(n$, { ...n }, t);
                            case d.I5.FILE:
                                return (0, a.jsx)(nS, { ...n }, t);
                            case d.I5.SEPARATOR:
                                return (0, a.jsx)(nJ, { ...n }, t);
                            case d.I5.CONTENT_INVENTORY_ENTRY:
                                return (0, a.jsx)(lS, { ...n }, t);
                            case d.I5.CONTAINER:
                                return (0, a.jsx)(lH, { ...n, renderComponents: l3 }, t);
                            case d.I5.LABEL:
                                return (0, a.jsx)(lW, { ...n, renderComponent: e }, t);
                            case d.I5.FILE_UPLOAD:
                                return (0, a.jsx)(e1, { ...n }, t);
                            case d.I5.CHECKPOINT_CARD:
                                return (0, a.jsx)(tE, { ...n }, t);
                            case d.I5.RADIO_GROUP:
                                return (0, a.jsx)(nu, { ...n }, t);
                            case d.I5.CHECKBOX_GROUP:
                                return (0, a.jsx)(eI, { ...n }, t);
                            case d.I5.CHECKBOX:
                                return (0, a.jsx)(ev, { ...n }, t);
                            case d.I5.COLLAPSIBLE:
                                return (0, a.jsx)(lF, { ...n, renderComponents: l3 }, t);
                            case d.I5.OVERFLOW_MENU:
                                return (0, a.jsx)(lQ, { ...n }, t);
                            case d.I5.MENU_ACTION_ITEM:
                                return null;
                            case d.I5.COLOR_PICKER:
                                return (0, a.jsx)(eR, { ...n }, t);
                            case d.I5.SECTION_V2:
                                return (0, a.jsx)(l1, { ...n, renderComponents: l3 }, t);
                            default:
                                return (0, a.jsx)(tr, {}, t);
                        }
                    })(e),
                    t !== n ? (0, a.jsx)(c.A, { children: "," }) : null,
                ],
            },
            t.toString(),
        ),
    );
}
function l7(e) {
    let { message: n, shouldDisableInteractiveComponents: t } = e,
        l = (0, m.Nc)(n.channel_id),
        r = s.useMemo(() => (l ? (0, m.h9)(n.components) : n.components), [l, n.components]),
        [i, o] = (0, f.zn)();
    return 0 === r.length
        ? null
        : (0, a.jsx)(p.f5, {
              message: n,
              shouldDisableInteractiveComponents: t,
              children: (0, a.jsx)(f.O7.Root, {
                  containerInnerWidth: o,
                  children: (0, a.jsx)("div", {
                      style: { width: "100%" },
                      ref: i,
                      children: (0, a.jsx)(f.O7.AutoMeasuredNestedContainer, {
                          children: (e) =>
                              (0, a.jsx)("div", {
                                  ref: e,
                                  className: u()([l4.k, { [l4.z]: (0, h._c)(n) }]),
                                  children: l3(r),
                              }),
                      }),
                  }),
              }),
          });
}
