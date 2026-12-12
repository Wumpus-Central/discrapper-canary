t.d(n, { Ay: () => l4, fD: () => l2 });
var l,
    r,
    i,
    a = t(477900),
    s = t(582128),
    o = t(503698),
    u = t.n(o),
    c = t(140735),
    d = t(155718),
    m = t(383233),
    h = t(911408),
    p = t(953756),
    x = t(435558),
    f = t(862482),
    g = t(165862),
    v = t(477782),
    C = t(34188),
    j = t(811893),
    I = t(863610),
    y = t(442433),
    N = t(565645);
t(938796);
var A = t(855986),
    E = t(620632),
    b = t(192308),
    S = t(73153),
    T = t(163437),
    L = t(97352),
    R = t(67480),
    O = t(328968),
    _ = t(927578),
    P = t(580630),
    M = t(963179),
    k = t(168393),
    w = t(652215),
    U = t(146587);
let D = (0, A.UT)([R.A, L.A, O.A], {
    getQueryId: w.fic.APP_PREMIUM_BUTTON,
    get: (e) => {
        if (null == e) return;
        let n = R.A.get(e),
            t = L.A.getForSKU(e) ?? [],
            l = O.A.getForSKU(e),
            r = R.A.getParentSKU(e);
        return null == n || null == l || (null != n && n.type === w.Puh.SUBSCRIPTION && null == r)
            ? null
            : { parentSku: r, sku: n, storeListing: l, subscriptionPlans: t };
    },
    load: async (e) => {
        if (null == e) return;
        let n = { url: w.Rsh.STOREFRONT_PREMIUM_BUTTON(e), rejectWithError: !1 },
            { body: t } = await E.Bo.get(n);
        (S.h.dispatch({ type: "STORE_LISTINGS_FETCH_SUCCESS", storeListings: t.store_listings }),
            null != t.subscription_plans &&
                S.h.dispatch({
                    type: "SUBSCRIPTION_PLANS_FETCH_SUCCESS",
                    skuId: e,
                    subscriptionPlans: t.subscription_plans,
                }),
            null != t.skus &&
                t.skus.forEach((e) => {
                    S.h.dispatch({ type: "SKU_FETCH_SUCCESS", sku: e });
                }));
    },
});
var F = t(957565),
    B = t(421682),
    z = t(489414),
    G = t(684946);
function H(e) {
    let { url: n, onSelect: t } = e;
    return F.p5 && null != n
        ? (0, a.jsx)(g.W, {
              "data-menu-migrated-auto": !0,
              navId: "component-button",
              onClose: y.Z_,
              "aria-label": U.intl.string(U.t.tvTXy8),
              onSelect: t,
              children: (0, a.jsx)(v.rX, {
                  children: (0, a.jsx)(v.Dr, {
                      id: "copy",
                      label: U.intl.string(U.t.uHhnfa),
                      action: () => (0, F.C)(n),
                  }),
              }),
          })
        : null;
}
function V(e) {
    let n,
        { label: t, style: l, disabled: r, emoji: i, url: o, skuId: c } = e,
        { executeStateUpdate: m, visualState: p, isDisabled: g } = (0, h.At)(e),
        v = (function (e) {
            let { data: n } = D(e),
                t = n?.parentSku,
                l = n?.sku,
                r = n?.storeListing,
                i = n?.subscriptionPlans,
                o = s.useCallback(() => {
                    if (l?.applicationId == null || l?.id == null || l?.flags == null) return null;
                    (0, b.qf)((e) => {
                        let { onClose: n, transitionState: t } = e;
                        return (0, a.jsx)(k.SubscriptionDetailsModal, {
                            appId: l.applicationId,
                            subscriptionType: (0, T.bg)(l.flags) ? "user" : "guild",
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
                        return (0, a.jsx)(M.ItemDetailsModal, {
                            appId: l.applicationId,
                            skuId: l.id,
                            onClose: n,
                            transitionState: t,
                        });
                    });
                }, [l]);
            if (null != l && null != r && (null == l || l.type !== w.Puh.SUBSCRIPTION || null != t)) {
                if (null == e || (null != l && !l.available)) return { disabled: !0, label: U.intl.string(U.t.CHa0vN) };
                if (l.type === w.Puh.SUBSCRIPTION) {
                    if (null == i || 0 === i.length) return { disabled: !0, label: U.intl.string(U.t.CHa0vN) };
                    let e = i[0],
                        n = (0, _.y8)(e.id);
                    return {
                        disabled: !1,
                        label: U.intl.formatToPlainString(U.t["c6Q+B3"], {
                            skuName: l.name,
                            price: (0, P.$g)(n.amount, n.currency),
                        }),
                        onClick: o,
                    };
                }
                return null == l.price
                    ? { disabled: !0, label: U.intl.string(U.t.CHa0vN) }
                    : {
                          disabled: !1,
                          label: U.intl.formatToPlainString(U.t["c6Q+B3"], {
                              skuName: l.name,
                              price: (0, P.$g)(l.price.amount, l.price.currency),
                          }),
                          onClick: u,
                      };
            }
        })(c),
        A = null != c && l === d.in.PREMIUM,
        E = A && v?.disabled,
        S = A ? v?.label : t,
        L = null != i,
        R = null != S && S.length > 0,
        O = l === d.in.LINK && null != o && o.length > 0,
        F = p === z.BB.LOADING || (A && null == v);
    return (
        (n = O
            ? () => {
                  (0, B.h)({ href: o ?? "", shouldConfirm: !0 });
              }
            : A
              ? null != v && !1 === v.disabled
                  ? v.onClick
                  : x.noop
              : () => m()),
        (0, a.jsxs)(f.$n, {
            "data-migration-pending": !0,
            color: (function (e) {
                switch (e) {
                    case d.in.PRIMARY:
                    case d.in.PREMIUM:
                        return f.$n.Colors.BRAND;
                    case d.in.SUCCESS:
                        return f.$n.Colors.GREEN;
                    case d.in.DESTRUCTIVE:
                        return f.$n.Colors.RED;
                    default:
                        return f.$n.Colors.PRIMARY;
                }
            })(l),
            size: f.$n.Sizes.SMALL,
            disabled: r || p === z.BB.DISABLED || g || E,
            onClick: n,
            onContextMenu: (e) => {
                O && (0, y.jA)(e, (e) => (0, a.jsx)(H, { ...e, url: o }));
            },
            role: O ? "link" : "button",
            children: [
                (0, a.jsxs)("div", {
                    className: u()(G.Qs, { [G.R]: F, [G.M2]: A }),
                    "aria-hidden": F,
                    children: [
                        A
                            ? (0, a.jsx)("div", {
                                  className: G.sV,
                                  children: (0, a.jsx)(C.ShopIcon, { size: "xs", color: "white" }),
                              })
                            : null,
                        L
                            ? (0, a.jsx)(N.A, {
                                  className: u()({ [G.MR]: R }),
                                  src: i.src,
                                  emojiId: i.id,
                                  emojiName: i.name,
                                  animated: i.animated,
                              })
                            : null,
                        R ? (0, a.jsx)("div", { className: G.Pf, children: S }) : null,
                        O
                            ? (0, a.jsx)(j.WindowLaunchIcon, { size: "xs", color: "currentColor", className: G.LE })
                            : null,
                    ],
                }),
                F
                    ? (0, a.jsx)("div", { className: G.Lq, children: (0, a.jsx)(I.n, { dotRadius: 3.5, themed: !0 }) })
                    : null,
            ],
        })
    );
}
var W = t(678708),
    Y = t(713654),
    K = t(734057),
    q = t(71393),
    X = (((l = {}).USER = "user"), (l.ROLE = "role"), (l.CHANNEL = "channel"), l),
    $ = t(47167),
    Z = t(696451),
    J = t(317525),
    Q = t(994500),
    ee = t(287809),
    en = t(53799),
    et = t(403362),
    el = t(562153);
function er(e, n) {
    let t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
    if (null == e) return;
    let l = q.A.getGuild(n);
    return e
        .map((e) => {
            switch (e.type) {
                case X.USER: {
                    let n = ee.default.getUser(e.id);
                    if (null == n) return null;
                    let t = null != l ? Z.Ay.getNick(l.id, n.id) : void 0;
                    return { type: z.iw.USER, value: n.id, label: t ?? n.globalName ?? n.username };
                }
                case X.ROLE: {
                    if (null == l) return null;
                    let n = J.A.getRole(l.id, e.id);
                    if (null == n) return null;
                    return { type: z.iw.ROLE, value: n.id, label: n.name };
                }
                case X.CHANNEL: {
                    if (null == l) return null;
                    let n = K.A.getChannel(e.id);
                    if (null == n || n.guild_id !== l.id || (t.length > 0 && !t.includes(n.type))) return null;
                    return { type: z.iw.CHANNEL, value: n.id, label: (0, $.m1)(n, ee.default, Q.A) };
                }
            }
        })
        .filter(et.Vq);
}
t(935548);
var ei = t(284009),
    ea = t.n(ei),
    es = t(444550),
    eo = t(594808),
    eu = t(257249),
    ec = t(483334),
    ed = t(219025);
function em(e) {
    let { icon: n, iconSize: t } = e;
    return (0, a.jsx)("div", { className: ec.zc, style: { height: t, width: t }, children: n });
}
var eh = (((r = {})[(r.PILL_ICON_SIZE = 16)] = "PILL_ICON_SIZE"), (r[(r.ROW_ICON_SIZE = 24)] = "ROW_ICON_SIZE"), r);
function ep(e) {
    let {
            selectActionComponent: n,
            queryOptions: t,
            renderIcon: l,
            renderOptionLabel: r,
            defaultValues: i,
            onClose: o,
        } = e,
        { type: c, customId: m, maxValues: p, disabled: x } = n,
        f = (0, eu.c7)(n),
        [g, v] = s.useState(!1),
        [C, j] = s.useState(!1),
        [I, y] = s.useState(new Map(i?.map((e) => [e.value, e]))),
        [N, A] = s.useState(new Set(I.keys())),
        E = s.useRef((i ?? []).map((e) => e.value)),
        b = s.useRef(c),
        S = s.useRef(m),
        [T, L] = s.useState(0);
    s.useEffect(() => {
        let e = (i ?? []).map((e) => e.value);
        if (
            e.every((e) => E.current.includes(e)) &&
            E.current.every((n) => e.includes(n)) &&
            c === b.current &&
            m === S.current
        )
            return;
        ((E.current = e), (b.current = c), (S.current = m));
        let n = new Map(i?.map((e) => [e.value, e]));
        (y(n), A(new Set(n.keys())), L((e) => e + 1));
    }, [i, c, m]);
    let R = (0, h.jc)();
    ea()(null != R, "SearchableSelectActionComponent must be rendered inside a ComponentStateContext");
    let {
            state: O,
            executeStateUpdate: _,
            visualState: P,
            isDisabled: M,
            error: k,
        } = R.useComponentState(n, I.size > 0 ? { type: c, selectedOptions: Array.from(I.values()) } : void 0),
        w = null != R.modal,
        U = P === z.BB.LOADING,
        D = !0 === x || P === z.BB.DISABLED || M;
    (D && g && v(!1),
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
        g || C || (I.size === N.size && Array.from(I.keys()).every((e) => N.has(e))) || F();
    }, [g, C, N, I, F]);
    let B = 0 === I.size || g,
        G = {
            isProcessing: U,
            isDisabled: D,
            wrapperClassName: u()(ec.Lt, { [ec.zE]: w }),
            options: function (e) {
                return new Promise((n) => {
                    n(t(e));
                });
            },
            filter: !1,
            placeholder: B ? f : void 0,
            onClose: () => {
                (v(!1), o?.());
            },
            onOpen: () => v(!0),
            onBlur: () => j(!1),
            maxVisibleItems: 5,
            renderOptionPrefix: function (e, n) {
                let { inPill: t } = n,
                    r = t ? 16 : 24,
                    i = l(e, r);
                return null != i ? (0, a.jsx)(em, { icon: i, iconSize: r }) : null;
            },
            renderOptionLabel: r,
        };
    return (0, a.jsxs)(s.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: ec.kL,
                children:
                    p > 1
                        ? (0, a.jsx)(
                              es.p,
                              {
                                  value: Array.from(I.values()),
                                  onChange: function (e) {
                                      D || (g || j(!0), y(new Map(e.map((e) => [e.value, e]))));
                                  },
                                  multi: !0,
                                  inputClassNames: u()({ [ec.R]: !B }),
                                  closeOnSelect: !1,
                                  ...G,
                                  "data-migration-pending": !0,
                              },
                              T,
                          )
                        : (0, a.jsx)(
                              es.p,
                              {
                                  value: [...I.values()][0],
                                  onChange: function (e) {
                                      if (!D) return y(null != e ? new Map([[e.value, e]]) : new Map());
                                  },
                                  clearable: !0,
                                  ...G,
                                  "data-migration-pending": !0,
                              },
                              T,
                          ),
            }),
            null == k || w ? null : (0, a.jsx)(eo.S0, { ...(0, eo.PS)(k), className: ed.z3 }),
        ],
    });
}
var ex = t(726088);
function ef(e) {
    let { channelTypes: n } = e,
        t = (0, h.jc)(),
        l = t?.channelId,
        r = K.A.getChannel(l),
        i = q.A.getGuild(r?.getGuildId()),
        o = s.useMemo(() => er(e.defaultValues, i?.id, n), [e.defaultValues, i, n]);
    return (0, a.jsx)(ep, {
        selectActionComponent: e,
        queryOptions: function (e) {
            let t;
            return null == (t = K.A.getChannel(l))
                ? []
                : en.Ay.queryApplicationCommandChannelResults({
                      query: e,
                      channel: t,
                      channelTypes: n,
                      limit: 15,
                  }).channels.map((e) => ({ type: z.iw.CHANNEL, value: e.id, label: (0, $.m1)(e, ee.default, Q.A) }));
        },
        renderIcon: function (e, n) {
            let t = K.A.getChannel(e?.value);
            if (null == t) return null;
            let l = t.type === w.rbe.GUILD_CATEGORY ? W.FolderIcon : (0, Y.gU)(t);
            return null != l ? (0, a.jsx)(l, { size: "custom", color: "currentColor", width: n, height: n }) : null;
        },
        renderOptionLabel: function (e) {
            return (0, a.jsx)("span", { className: ex.Pf, children: e.label });
        },
        defaultValues: o,
    });
}
var eg = t(150934);
function ev(e) {
    let { type: n, default: t } = e,
        l = (0, h.jc)();
    ea()(null != l, "CheckboxActionComponent must be rendered inside a ComponentStateContext");
    let { state: r, executeStateUpdate: i } = l.useComponentState(e, null != t ? { type: n, value: t } : void 0),
        o = s.useMemo(() => r?.type === n && r.value, [r, n]),
        u = l.getParents(e)?.[0],
        c = u?.type === d.I5.LABEL ? u : void 0;
    return (
        ea()(null != c, "CheckboxActionComponent must be a child of a Label component"),
        (0, a.jsx)(eg.S, {
            label: c.label,
            description: c.description,
            checked: o,
            onChange: function (e) {
                i({ type: n, value: e });
            },
        })
    );
}
var eC = t(167417);
function ej(e) {
    let { type: n, options: t, required: l, maxValues: r } = e,
        i = s.useMemo(() => t.filter((e) => e.default).map((e) => e.value), [t]),
        { state: o, executeStateUpdate: u } = (0, h.At)(e, i.length > 0 ? { type: n, values: i } : void 0),
        c = s.useMemo(() => (o?.type === n ? o.values : []), [o, n]);
    return (0, a.jsx)(eC.$, {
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
var eI = t(317097),
    ey = t(668639),
    eN = t(265872),
    eA = t(79800),
    eE = t(601973),
    eb = t(939249),
    eS = t(834730),
    eT = t(799693);
function eL(e) {
    let { type: n, required: t, default: l } = e,
        r = (0, h.jc)();
    ea()(null != r, "ColorPickerActionComponent must be rendered inside a ComponentStateContext");
    let { state: i, executeStateUpdate: o } = r.useComponentState(e, null != l ? { type: n, value: l } : void 0),
        c = null != (0, h.bO)(e),
        { errorId: m } = (0, ey.xW)(),
        p = r.getParents(e)?.[0],
        x = p?.type === d.I5.LABEL ? p : void 0,
        f = i?.type === n ? i.value : null,
        g = null != f ? (0, eI.Hl)(f).toUpperCase() : null,
        v = g ?? U.intl.string(U.t["c+eVbX"]),
        [C, j] = s.useState(!1),
        I = s.useRef(null),
        y = s.useRef(null),
        N = s.useCallback((e) => o({ type: n, value: e }), [o, n]);
    function A() {
        (j(!1), o({ type: n, value: null }), requestAnimationFrame(() => y.current?.focus()));
    }
    return (0, a.jsx)(eN.Y, {
        shouldShow: C,
        onRequestOpen: () => j(!0),
        onRequestClose: () => j(!1),
        targetElementRef: I,
        position: "bottom",
        align: "left",
        renderPopout: () =>
            (0, a.jsx)(ey.hN, {
                titleId: void 0,
                children: (0, a.jsx)(eA.H7, { value: f, onChange: N, eagerUpdate: !0 }),
            }),
        children: (e, n) => {
            let { isShown: l } = n;
            return (0, a.jsx)(eE.p, {
                ref: I,
                isOpen: l,
                hasValue: null != g,
                hasError: c,
                clearable: !t,
                fullWidth: !0,
                handleToggle: () => j(!C),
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
                        null != x ? U.intl.formatToPlainString(U.t.IprHdI, { label: x.label, value: v }) : void 0,
                    focusProps: { enabled: !1 },
                    className: eT.hZ,
                    children: [
                        (0, a.jsx)("span", {
                            "aria-hidden": !0,
                            className: u()(eT.nf, { [eT.EI]: null == g }),
                            style: null != g ? { backgroundColor: g } : void 0,
                        }),
                        (0, a.jsx)(eS.E, {
                            variant: "body-md/normal",
                            color: null != g ? "text-default" : "text-subtle",
                            className: eT.Uq,
                            children: v,
                        }),
                    ],
                }),
            });
        },
    });
}
var eR = t(81369),
    eO = t(646514),
    e_ = t(628284),
    eP = t(241326),
    eM = t(608299),
    ek = t(307955),
    ew = t(16407),
    eU = t(851023),
    eD = t(198554),
    eF = t(65250),
    eB = t(101555),
    ez = t(424170),
    eG = t(409481),
    eH = t(274652),
    eV = t(31717),
    eW = t(255438),
    eY = t(453771),
    eK = t(518960),
    eq = t(382287),
    eX = t(522602),
    e$ = t(283655);
function eZ(e) {
    let { dropping: n, fileInputRef: t, minValues: l, maxValues: r, types: i, guildId: s } = e,
        o = (0, eG.C)((0, eY.o2)(s)),
        c = (0, eW.Xq)(o / 1024, { useKibibytes: !0, useSpace: !0 });
    return (0, a.jsxs)("div", {
        className: e$.pp,
        children: [
            (0, a.jsxs)("div", {
                className: u()(e$.e8, { [e$.R]: n }),
                children: [
                    (0, a.jsx)(eR.FileUpIcon, { color: eO.A.colors.ICON_STRONG, size: "refresh_sm" }),
                    (0, a.jsx)(eS.E, {
                        variant: "body-md/normal",
                        color: "text-muted",
                        children: U.intl.format(U.t.y68I8P, {
                            onClick: () => t.current?.activateUploadDialogue(),
                            maxValues: r,
                        }),
                    }),
                    (0, a.jsx)(eS.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: (0, eu.fw)(l, r, i, c),
                    }),
                ],
            }),
            n &&
                (0, a.jsxs)("div", {
                    className: u()(e$.e8, e$.r$),
                    children: [
                        (0, a.jsx)(eR.FileUpIcon, { color: eO.A.colors.ICON_STRONG, size: "refresh_sm" }),
                        (0, a.jsx)(eS.E, {
                            variant: "body-md/normal",
                            color: "text-strong",
                            children: U.intl.string(U.t["8OJlsH"]),
                        }),
                    ],
                }),
        ],
    });
}
function eJ() {
    return (0, a.jsxs)("div", {
        className: u()(e$.pp, e$.e8),
        children: [
            (0, a.jsx)(e_.CircleCheckIcon, { color: eO.A.colors.ICON_STRONG, size: "refresh_sm" }),
            (0, a.jsx)(eS.E, {
                variant: "body-md/normal",
                color: "text-strong",
                children: U.intl.string(U.t["0PhgpK"]),
            }),
            (0, a.jsx)(eS.E, { variant: "body-xs/normal", color: "text-muted", children: U.intl.string(U.t.HYg2Hn) }),
        ],
    });
}
function eQ(e) {
    let { upload: n, handleRemoveFile: t, singleFileInput: l } = e;
    return (0, a.jsxs)(
        "div",
        {
            className: u()(e$.NJ, { [e$.j1]: l }),
            children: [
                (0, a.jsx)(eF.J, { upload: n, size: l ? eD.L.XSMALL : eD.L.XXSMALL }),
                (0, a.jsx)(eS.E, {
                    variant: `body-${l ? "md" : "xs"}/medium`,
                    className: e$.iW,
                    children: n.filename ?? U.intl.string(U.t.ZMirp0),
                }),
                (0, a.jsx)(eB.Ay, {
                    className: e$.BX,
                    children: (0, a.jsx)(eU.A, {
                        className: e$.XI,
                        tooltip: U.intl.string(U.t.N86XcP),
                        onClick: () => t(n.id),
                        dangerous: !0,
                        children: (0, a.jsx)(eP.TrashIcon, { size: "xs", color: "currentColor", className: e$.gE }),
                    }),
                }),
            ],
        },
        n.id,
    );
}
function e0(e) {
    let { minValues: n, maxValues: t } = e,
        l = s.useRef(null),
        r = s.useRef(null),
        [i, o] = s.useState(!1),
        c = (0, h.jc)();
    ea()(null != c, "FileUploadActionComponent must be used within a ComponentStateContextProvider");
    let m = c.channelId;
    ea()(null != m, "FileUploadActionComponent must be used inside a channel");
    let p = c.modal?.customId;
    ea()(null != p, "FileUploadActionComponent requires modalCustomId from context");
    let {
            allowedExtensions: x,
            typesFormattedString: f,
            validateFilenames: g,
            showInvalidFileTypeAlert: v,
        } = (0, ez.M1)(e.fileTypes),
        {
            uploadIds: C,
            setUploadIds: j,
            currentUploads: I,
            error: y,
        } = (function (e) {
            let n = (0, h.jc)();
            ea()(null != n, "useFileUploadComponentState must be used within a ComponentStateContextProvider");
            let t = n.channelId;
            ea()(null != t, "useFileUploadComponentState must be used inside a channel");
            let { state: l, executeStateUpdate: r, error: i } = n.useComponentState(e),
                a = s.useMemo(() => (l?.type === d.I5.FILE_UPLOAD ? l.uploadIds : []), [l]),
                o = eX.A.getUploads(t, eV.C.InteractionModal),
                u = s.useMemo(() => a.map((e) => o.find((n) => n.id === e)).filter((e) => null != e), [a, o]),
                c = s.useCallback((e) => r({ type: d.I5.FILE_UPLOAD, uploadIds: e }), [r]);
            return (
                s.useEffect(() => {
                    a.length > u.length && c(a.filter((e) => u.some((n) => n.id === e)));
                }, [a, u, c]),
                { uploadIds: a, setUploadIds: c, currentUploads: u, error: i }
            );
        })(e),
        N = (0, A.bG)([K.A], () => K.A.getBasicChannel(m));
    ea()(null != N, "FileUploadActionComponent requires a valid channel");
    let E = s.useCallback((e) => {
            (e.preventDefault(), e.dataTransfer?.types.includes("Files") && o(!0));
        }, []),
        b = s.useCallback((e) => {
            r.current?.contains(e.relatedTarget) || o(!1);
        }, []),
        S = s.useCallback(
            (e, n) => {
                if (0 === e.length) return;
                if (C.length + e.length > t)
                    return (0, ew.openUploadError)({
                        title: U.intl.string(U.t.wOr6hB),
                        help: U.intl.formatToPlainString(U.t.dy6viJ, { maxValues: t }),
                    });
                if ((0, eq.fJ)({ files: e, guildId: N.guild_id, canDeferSizeChecks: !1 })) return (0, eK.V)(N, e);
                if (!g(e.map((e) => e.name))) return v();
                let l = e.map((e) => {
                    let t = (0, eu.so)(p),
                        l = { id: t, file: e, platform: eH.x.WEB, origin: n };
                    return (
                        eM.A.setFile({
                            channelId: m,
                            id: t,
                            file: l,
                            draftType: eV.C.InteractionModal,
                            allowOptimization: !1,
                        }),
                        t
                    );
                });
                j(C.concat(l));
            },
            [C, t, N, j, p, m, g, v],
        ),
        T = s.useCallback(
            (e) => {
                (e.preventDefault(), o(!1), S(Array.from(e.dataTransfer?.files ?? []), "drag_drop"));
            },
            [S],
        );
    function L(e) {
        null == m || (eM.A.remove(m, e, eV.C.InteractionModal), j(C.filter((n) => n !== e)));
    }
    return (s.useEffect(() => {
        let e = r.current;
        return (
            e?.addEventListener("dragover", E),
            e?.addEventListener("dragleave", b),
            e?.addEventListener("drop", T),
            () => {
                (e?.removeEventListener("dragover", E),
                    e?.removeEventListener("dragleave", b),
                    e?.removeEventListener("drop", T));
            }
        );
    }, [E, b, T]),
    1 === t && 1 === I.length)
        ? (0, a.jsx)(eQ, { upload: I[0], handleRemoveFile: L, singleFileInput: !0 })
        : (0, a.jsxs)("div", {
              ref: r,
              className: u()(e$.kL, { [e$.Ke]: i, [e$.z3]: null != y }),
              children: [
                  C.length >= t
                      ? (0, a.jsx)(eJ, {})
                      : (0, a.jsx)(eZ, {
                            dropping: i,
                            fileInputRef: l,
                            minValues: n,
                            maxValues: t,
                            types: f,
                            guildId: N.guild_id,
                        }),
                  I.length > 0 &&
                      (0, a.jsx)("div", {
                          className: e$.aq,
                          children: I.map((e) => (0, a.jsx)(eQ, { upload: e, handleRemoveFile: L }, e.id)),
                      }),
                  (0, a.jsx)(ek.A, {
                      ref: l,
                      onChange: function (e) {
                          (S(Array.from(e.currentTarget.files ?? []), "file_picker"), (e.currentTarget.value = ""));
                      },
                      multiple: t > 1,
                      filters: x.length > 0 ? [{ name: "", extensions: x }] : void 0,
                      tabIndex: -1,
                      className: e$.Fg,
                  }),
              ],
          });
}
var e1 = t(97808),
    e5 = t(778712),
    e8 = t(179866),
    e2 = t(950305),
    e4 = t(297413),
    e3 = t(376304),
    e7 = t(462446);
let e6 = 0;
function e9() {
    let e = null,
        n = (n) => {
            let t = `${e6}:${n}`;
            return t !== e && ((e = t), !0);
        };
    return (
        (n.reset = () => {
            e = null;
        }),
        n
    );
}
S.h.subscribe("CONNECTION_OPEN", () => {
    e6 += 1;
});
var ne = t(386784),
    nn = t(69282),
    nt = t(657048),
    nl = t(290863);
function nr(e) {
    let n = (0, h.jc)(),
        t = n?.channelId,
        l = K.A.getChannel(t),
        r = q.A.getGuild(l?.getGuildId()),
        i = (0, ne.A)(r?.id, 1e3),
        o = (0, e7.A)(r?.id);
    (0, A.bG)([Z.Ay], () => Z.Ay.getMemberVersion());
    let u = (function () {
            let [e] = s.useState(e9);
            return e;
        })(),
        c = s.useMemo(() => er(e.defaultValues, r?.id), [e.defaultValues, r]);
    return (0, a.jsx)(ep, {
        selectActionComponent: e,
        queryOptions: function (n) {
            let l = (function (e, n, t) {
                let { request: l = !0 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    r = K.A.getChannel(t);
                if (null == r) return [];
                let i = e === d.I5.USER_SELECT || e === d.I5.MENTIONABLE_SELECT,
                    a = e === d.I5.ROLE_SELECT || e === d.I5.MENTIONABLE_SELECT,
                    { users: s, roles: o } = en.Ay.queryMentionResults({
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
                        let n = el.Ay.getNickname(r.getGuildId(), t, e.user);
                        return { type: z.iw.USER, value: e.user.id, label: n ?? e.user.globalName ?? e.user.username };
                    }),
                    c = o.map((e) => ({ type: z.iw.ROLE, value: e.id, label: e.name }));
                return [...u, ...c];
            })(e.type, n, t, { request: u(n) });
            return (o(l.flatMap((e) => (e.type === z.iw.USER ? [e.value] : []))), l);
        },
        renderIcon: function (e, n) {
            let t = n === eh.PILL_ICON_SIZE;
            if (e?.type === z.iw.USER) {
                let l = ee.default.getUser(e.value);
                if (null == l) return;
                return (0, a.jsx)(e1.eu, {
                    size: t ? e5._3.SIZE_16 : e5._3.SIZE_24,
                    src: l.getAvatarURL(r?.id, n),
                    status: t ? null : nl.A.getStatus(l.id),
                    "aria-hidden": !0,
                });
            }
            if (e?.type === z.iw.ROLE) {
                let t = null != r ? J.A.getRole(r.id, e.value) : void 0;
                if (null == t || null == r) return;
                let l = (0, e3.fm)(r, t) ? (0, nn.ox)(t, n) : null;
                return null != l
                    ? (0, a.jsx)(nt.A, { ...l })
                    : (0, a.jsx)(e8.ShieldUserIcon, {
                          size: "custom",
                          color: t.colorString ?? w.TpD,
                          height: n,
                          width: n,
                      });
            }
        },
        renderOptionLabel: function (e) {
            let n = null;
            if (e.type === z.iw.USER) {
                let t = ee.default.getUser(e.value);
                null != t &&
                    (n = (0, a.jsx)(e4.A, {
                        className: ex.Tc,
                        usernameClass: ex.Xh,
                        discriminatorClass: ex.D2,
                        botClass: ex.Od,
                        user: t,
                        forceUsername: !0,
                    }));
            } else if (e.type === z.iw.ROLE) {
                let t = null != r ? J.A.getRole(r.id, e.value) : void 0,
                    l = null == t ? null : i?.[t.id];
                null != l &&
                    (n = (0, a.jsxs)("div", {
                        className: ex.Ly,
                        children: [
                            (0, a.jsx)(e2.UserIcon, { size: "sm", color: "currentColor", className: ex.jh }),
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
var ni = t(771871),
    na = t(43990),
    ns = t(897132);
function no(e) {
    let { type: n, options: t, required: l } = e,
        r = s.useMemo(() => t.find((e) => e.default)?.value, [t]),
        { state: i, executeStateUpdate: o } = (0, h.At)(e, null != r ? { type: n, value: r } : void 0),
        c = s.useMemo(() => (i?.type === n ? i.value : null), [i, n]),
        d = null != c,
        m = s.useMemo(() => t.map((e) => ({ name: e.label, value: e.value, desc: e.description })), [t]);
    function p(e) {
        o({ type: n, value: e });
    }
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(ni.z, { options: m, value: c ?? "", onChange: p, required: l }),
            !l &&
                (0, a.jsx)("div", {
                    className: u()(ns.H, { [ns.d]: !d }),
                    "aria-hidden": !d,
                    children: (0, a.jsx)(na.$, {
                        text: U.intl.string(U.t["5uAtZN"]),
                        variant: "secondary",
                        size: "sm",
                        onClick: () => p(null),
                    }),
                }),
        ],
    });
}
var nu = t(843282);
function nc(e) {
    let { emoji: n, label: t, description: l, isDisabled: r, isOffset: i } = e,
        s = u()(ed._A, { [ed.r9]: r, [ed.cY]: null == n && i });
    return (0, a.jsxs)("div", {
        className: ed.uK,
        children: [
            null != n
                ? (0, a.jsx)(N.A, { className: ed.Zg, emojiId: n.id, emojiName: n.name, animated: n.animated })
                : null,
            (0, a.jsxs)("div", {
                className: s,
                children: [
                    (0, a.jsx)("strong", { className: ed.Pf, children: t }),
                    null != l ? (0, a.jsx)("span", { className: ed.h_, children: l }) : null,
                ],
            }),
        ],
    });
}
function nd(e) {
    let { emoji: n, label: t } = e;
    return (0, a.jsx)("div", {
        className: ed.uK,
        children: (0, a.jsxs)("div", {
            className: u()(ed.Uq, ed.u9),
            children: [
                null != n
                    ? (0, a.jsx)(N.A, {
                          className: ed.Zg,
                          src: n.src,
                          emojiId: n.id,
                          emojiName: n.name,
                          animated: n.animated,
                      })
                    : null,
                (0, a.jsx)("span", { className: ed.oX, children: t }),
            ],
        }),
    });
}
function nm(e) {
    let { options: n } = e;
    return (0, a.jsx)("div", {
        className: ed.uK,
        children: (0, a.jsx)("div", {
            className: ed.Uq,
            children: n.map((e, n) =>
                (0, a.jsxs)(
                    "div",
                    {
                        className: ed.mK,
                        children: [
                            null != e.emoji
                                ? (0, a.jsx)(N.A, {
                                      className: ed.eh,
                                      src: e.emoji.src,
                                      emojiId: e.emoji.id,
                                      emojiName: e.emoji.name,
                                      animated: e.emoji.animated,
                                  })
                                : null,
                            (0, a.jsx)("span", { className: ed.Tc, children: e.label }, e.value),
                        ],
                    },
                    n,
                ),
            ),
        }),
    });
}
function nh(e) {
    let { type: n, options: t, id: l, maxValues: r, disabled: i } = e,
        o = (0, eu.c7)(e),
        c = s.useMemo(() => t.filter((e) => e.default).map((e) => e.value), [t]),
        m = (0, h.jc)();
    ea()(null != m, "StringSelectActionComponent must be rendered inside a ComponentStateContext");
    let {
            state: p,
            executeStateUpdate: x,
            visualState: f,
            isDisabled: g,
            error: v,
        } = m.useComponentState(e, c.length > 0 ? { type: n, values: c } : void 0),
        C = null != m.modal,
        j = r > 1,
        I = f === z.BB.LOADING,
        [y, N] = s.useState(!1),
        [A, E] = s.useState(() => new Set(t.filter((e) => e.default).map((e) => e.value))),
        [b, S] = s.useState(A),
        T = s.useMemo(() => t.some((e) => null != e.emoji), [t]);
    s.useEffect(() => {
        if (p?.type === d.I5.STRING_SELECT) {
            let e = new Set(p.values);
            (E(e), S(e));
        } else {
            let e = new Set(c);
            (E(e), S(e));
        }
    }, [l, c, p]);
    let L = s.useCallback(() => {
        b !== A && x({ type: d.I5.STRING_SELECT, values: Array.from(A) }) && S(A);
    }, [A, b, S, x]);
    s.useEffect(() => {
        y || (A.size === b.size && Array.from(b).every((e) => A.has(e))) || L();
    }, [y, A, b, L]);
    let R = (0, eu.Lr)(e, C ? "modal" : "message"),
        O = nu.lS;
    j ? (O = nu.M8) : R && (O = nu.$l);
    let _ = (0, nu.Ev)({ value: A, onChange: (e) => E(e), onSelectInteraction: O });
    return (0, a.jsxs)(s.Fragment, {
        children: [
            (0, a.jsx)("div", {
                className: ed.kL,
                children: (0, a.jsx)(nu.Pw, {
                    isProcessing: I,
                    isDisabled: i || f === z.BB.DISABLED || g,
                    className: u()(ed.Lt, { [ed.zE]: C }),
                    options: t.map((e) => ({ ...e, disabled: j && !A.has(e.value) && A.size === r })),
                    placeholder: o,
                    onClose: () => N(!1),
                    onOpen: () => N(!0),
                    maxVisibleItems: 5,
                    closeOnSelect: !j,
                    optionClassName: ed.MT,
                    renderOptionLabel: (e) =>
                        (0, a.jsx)(nc, { ...e, isDisabled: j && !A.has(e.value) && A.size === r, isOffset: T }),
                    renderOptionValue: (e) => (j ? (0, a.jsx)(nm, { options: e }) : (0, a.jsx)(nd, { ...e[0] })),
                    ..._,
                    "data-migration-pending": !0,
                }),
            }),
            null == v || C ? null : (0, a.jsx)(eo.S0, { ...(0, eo.PS)(v), className: ed.z3 }),
        ],
    });
}
var np = t(95477),
    nx = t(103557),
    nf = t(321471),
    ng = t(969508),
    nv = t(565469);
function nC(e) {
    let n,
        { type: t, style: l, label: r, placeholder: i, minLength: o, maxLength: u, required: c, value: m } = e,
        [p, x] = s.useState(m ?? ""),
        { state: f, executeStateUpdate: g, error: v } = (0, h.At)(e, null != m ? { type: t, value: m } : void 0),
        C = (0, ng.FG)(e.id);
    s.useEffect(() => {
        f?.type === t && x(f.value);
    }, [t, f]);
    let j = {
        value: p,
        placeholder: i,
        minLength: o,
        maxLength: u,
        required: c,
        onChange: function (e) {
            (x(e), g({ type: t, value: e }));
        },
        autoFocus: C,
    };
    switch (l) {
        case d.qz.SMALL:
            n = (0, a.jsx)(np.k, { ...j });
            break;
        case d.qz.PARAGRAPH:
            n = (0, a.jsx)(nx.f, { autosize: !0, ...j });
    }
    return null != r ? (0, a.jsx)(nf.e, { title: r, required: c, className: nv.k, error: v, children: n }) : n;
}
var nj = t(905394),
    nI = t(338717),
    ny = t(96782),
    nN = t(302031),
    nA = t(561323);
function nE(e) {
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
        () => () => (0, a.jsx)(ny.zB, { mimeType: i, downloadURL: n.url, showDownload: !0, isVisualMediaType: !1 }),
        [n, i],
    );
    function p(e) {
        return (0, a.jsx)(nj.A, {
            className: u()({ [nA.V]: e }),
            url: n.url,
            fileName: t ?? U.intl.string(U.t.GnuJ5u),
            fileSize: l ?? 0,
            renderAdjacentContent: h,
        });
    }
    return (0, a.jsx)("div", {
        className: nA.O,
        children: r
            ? (0, a.jsx)(nN.Ay, {
                  type: nN.Ay.Types.ATTACHMENT,
                  reason: nI.Oc.SPOILER,
                  obscured: d,
                  onToggleObscurity: () => m((e) => !e),
                  children: (e) => p(e),
              })
            : p(!1),
    });
}
var nb = t(665260),
    nS = t(731068),
    nT = t(541041),
    nL = t(269849),
    nR = t(294520),
    nO = t(448381),
    n_ = t(866665),
    nP = t(251843),
    nM = t(891694),
    nk = t(853784);
function nw(e) {
    let n = s.useRef(null),
        t = e.media;
    if (t.loadingState === d.TD.LOADED_NOT_FOUND)
        return (0, a.jsx)(n_.m, {
            text: U.intl.string(U.t.UvDfMz),
            position: "bottom",
            align: "center",
            targetElementRef: n,
            children: (0, a.jsx)("div", {
                className: u()(e.className, nk.FN, { [nk.gS]: e.hiddenSpoilers }),
                style: { width: e.placeholderWidth, height: e.placeholderHeight },
                role: "img",
                children: (0, a.jsx)(nM.A, { ref: n, className: nk.i4 }),
            }),
        });
    let l = t.loadingState === d.TD.LOADING ? w.Rv1.LOADING : w.Rv1.ERROR;
    return (0, a.jsx)(nP._, {
        className: u()(e.className, { [nk.gS]: e.hiddenSpoilers }),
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
var nU = t(892414),
    nD = t(445386),
    nF = t(998218),
    nB = t(383055);
function nz(e) {
    let n = e.item.originalItem.media;
    return (0, a.jsx)(nw, {
        media: n,
        placeholderWidth: 350,
        placeholderHeight: 350,
        maxWidth: e.maxWidth,
        maxHeight: e.maxHeight,
        useFullWidth: e.useFullWidth,
        mediaLayoutType: e.mediaLayoutType,
    });
}
function nG(e) {
    let n = e.item.originalItem.media;
    return (0, nB.LL)({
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
function nH(e) {
    return (0, a.jsx)(nD.A, {
        id: `gallery:${e.message.id}:${e.item.uniqueId}`,
        messageId: e.message.id,
        channelId: e.message.channel_id,
        source: { kind: "gallery", key: e.item.originalItem.media.url },
        disabled: !1 === e.playable,
        width: e.width,
        height: e.height,
        children: (0, a.jsx)(nV, { ...e }),
    });
}
function nV(e) {
    let n = (0, nU.VT)(e),
        t = n.item.originalItem.media,
        l = nF.A.toURLSafe(t.proxyUrl);
    return null == l
        ? null
        : (l.searchParams.append("format", "webp"),
          (0, nB.$o)({
              ...n,
              poster: l.toString(),
              alt: n.item.originalItem.description,
              src: t.proxyUrl,
              placeholder: t.placeholder,
              placeholderVersion: t.placeholderVersion,
              sourceMetadata: { message: n.message },
          }));
}
var nW = t(564107),
    nY = t(349878),
    nK = t(644447);
function nq(e) {
    let { message: n } = (0, h.jc)(),
        t = (0, A.bG)([K.A], () => K.A.getChannel(n?.channel_id)),
        {
            shouldHideMediaOptions: l,
            enabledContentHarmTypeFlags: r,
            gifAutoPlay: i,
            getGifFavButton: s,
            getOnMediaItemContextMenu: o,
        } = (0, nW.X)();
    if (null == n || null == t) return null;
    let u = e.items.map((e) => (0, nT.FX)(e.media, n)).filter((e) => "INVALID" !== e.type),
        {
            srcToOnClickOverride: c,
            srcToHandlePreloadImage: d,
            srcToSeekOverride: m,
        } = u.length > 1
            ? (0, nL.o)(u, { shouldHideMediaOptions: l, enabledContentHarmTypeFlags: r }, "Media Mosaic")
            : { srcToOnClickOverride: {}, srcToHandlePreloadImage: {}, srcToSeekOverride: {} };
    function p(e, t) {
        let l = e.originalItem;
        return (0, nR.tt)(l.media, t, l.spoiler, n?.author.bot ?? !1);
    }
    let x = e.items.map((e, t) => {
        let l = e.media,
            r = o?.(l),
            a = {
                message: n,
                item: {
                    uniqueId: `${l.proxyUrl}--${t}`,
                    originalItem: e,
                    type: (0, nO.wz)(l),
                    downloadUrl: l.url,
                    height: l.height,
                    width: l.width,
                    spoiler: e.spoiler,
                    contentType: l.contentType,
                    srcIsAnimated: (0, nb.Lt)(l.flags, nS.e5.IS_ANIMATED),
                },
                onContextMenu: r,
                autoPlayGif: i,
                getObscureReason: p,
                renderImageComponent: nG,
                renderVideoComponent: nH,
                renderVisualPlaceholderComponent: nz,
                renderAudioComponent: w.tEg,
                renderPlaintextFilePreview: w.tEg,
                renderGenericFileComponent: w.tEg,
                gifFavoriteButton: s(l),
                onPlay: function (e, n, t) {},
                canRemoveItem: !1,
                canEditItem: !1,
                onRemoveItem: w.tEg,
                onEditItem: w.tEg,
            },
            u = (0, nK.E)({ proxyURL: l.proxyUrl, url: l.url });
        return (u in c && ((a.onClick = c[u]), (a.handlePreloadImage = d[u]), (a.onSeekRequest = m[u])), a);
    });
    return (0, a.jsx)("div", {
        children: (0, a.jsx)(nY.A, { items: x, isInAppComponentsV2: !0, hideClipMessageNotice: !0 }),
    });
}
var nX = t(210716);
function n$(e) {
    let { divider: n, spacing: t } = e;
    return (0, a.jsx)("div", { className: u()({ [nX.f]: t === d.C8.LARGE, [nX.y]: n }) });
}
var nZ = t(46054),
    nJ = t(354777),
    nQ = t(204255);
let n0 = {
        SIZE: { default: void 0, reduced: nQ.k2 },
        COLOR: { default: void 0, muted: nQ.JF },
        WEIGHT: { default: void 0, reduced: nQ.Xj },
    },
    n1 = s.createContext({ className: void 0, size: "default", color: "default", weight: "default" });
function n5() {
    return s.useContext(n1);
}
function n8(e) {
    let { children: n, size: t, color: l, weight: r } = e,
        i = n5(),
        o = s.useMemo(() => {
            let e = { className: void 0, size: t ?? i.size, color: l ?? i.color, weight: r ?? i.weight },
                n = u()(n0.SIZE[e.size], n0.COLOR[e.color], n0.WEIGHT[e.weight]);
            return ("" !== n && (e.className = u()(nQ.zr, n)), e);
        }, [t, l, r, i]);
    return (0, a.jsx)(n1.Provider, { value: o, children: n });
}
let n2 = { allowList: !0, allowHeading: !0, allowLinks: !0, allowGameMentions: !0, previewLinkTarget: !0 };
var n4 = t(738262),
    n3 = t(165648);
function n7(e) {
    let n,
        { content: t, className: l } = e,
        r =
            ((n = (0, h.jc)()),
            (0, s.useMemo)(() => {
                let e;
                return null === n
                    ? null
                    : ((e =
                          null != n.message
                              ? (0, nJ.ko)(n.message, n2)
                              : (0, nJ.Le)({ channelId: n.channelId, renderOptions: n2 })),
                      nZ.A.parse(t, !0, e));
            }, [t, n])),
        i = n5();
    return (0, a.jsx)("div", { className: u()(l, n3.PT, n4.T, i.className), children: r });
}
var n6 = t(838541),
    n9 = t(292151);
function te(e) {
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
        })(r, (0, p.QR)()),
        o = u()(n9.Dg, { [n9.Y]: 60 === i, [n9.EX]: 40 === i }),
        c = (0, nO.wz)(n),
        m = (0, nb.Lt)(n.flags, nS.e5.IS_ANIMATED),
        { gifAutoPlay: h } = (0, nW.X)(),
        [x, f] = s.useState(t),
        [g, v] = s.useState(t);
    function C(e) {
        return "IMAGE" !== c
            ? (0, a.jsx)(nw, {
                  className: o,
                  media: n,
                  placeholderWidth: i,
                  placeholderHeight: i,
                  maxWidth: i,
                  maxHeight: i,
                  hiddenSpoilers: e,
              })
            : (0, a.jsx)(nB.LL, {
                  containerClassName: u()(o, { [n9.rP]: e }),
                  imageClassName: n9._8,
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
                  mediaLayoutType: n6.d.MOSAIC,
                  reducedSizeAltTextButton: !0,
                  srcIsAnimated: m,
              });
    }
    return (
        t !== x && (f(t), v(t)),
        t
            ? (0, a.jsx)(nN.Ay, {
                  type: nN.Ay.Types.ATTACHMENT,
                  reason: nI.Oc.SPOILER,
                  obscured: g,
                  onToggleObscurity: () => v((e) => !e),
                  children: (e) => C(e),
              })
            : C(!1)
    );
}
var tn = t(868281);
function tt() {
    return (0, a.jsx)("div", {
        className: tn.k,
        children: (0, a.jsx)(eS.E, {
            variant: "body-sm/medium",
            color: "text-subtle",
            children: U.intl.string(U.t.zksHZO),
        }),
    });
}
var tl = t(142617),
    tr = t(103254),
    ti = t(617390);
t(321073);
var ta = t(602853),
    ts = t(534890),
    to = t(831544),
    tu = t(460905),
    tc = t(109112),
    td = t(664121),
    tm = t(534514),
    th = t(252307),
    tp = t(989238),
    tx = t(7584),
    tf = t(682163),
    tg = t(486020),
    tv = t(298533),
    tC = t(239895);
function tj(e) {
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
        h = new Intl.NumberFormat(U.intl.currentLocale, {
            notation: "compact",
            compactDisplay: "short",
            maximumFractionDigits: 2,
        }).format(l),
        p = new Intl.NumberFormat(U.intl.currentLocale, {
            notation: "compact",
            compactDisplay: "short",
            maximumFractionDigits: 2,
        }).format(i),
        x = (0, tp.oO)(r),
        f = (0, tp.OW)(t),
        g = th.f[t],
        v = (0, ta.r)(g.primaryColor).hex(),
        C = (0, ta.r)(g.secondaryColor).hex({ opacity: 0.2 }),
        j = (0, A.bG)([q.A], () => q.A.getGuild(c?.guildId)),
        I = new Intl.NumberFormat(U.intl.currentLocale, { notation: "compact", compactDisplay: "short" }),
        y = (0, tp._V)(m ?? 0),
        E = (0, s.useMemo)(() => {
            let e = [];
            e.push("/assets/390e5e747351159f.svg");
            for (let n = 0; n < 8; n++) e.push("/assets/3a6b11549118d705.svg");
            return (e.push("/assets/db1951f89e12e0e3.svg"), e);
        }, []);
    return (0, a.jsxs)("div", {
        className: tC.kL,
        style: { backgroundColor: v },
        children: [
            (0, a.jsxs)("div", {
                className: tC.Nr,
                children: [
                    (0, a.jsx)("img", { src: f, alt: "", className: tC.LY, style: { backgroundColor: v } }),
                    (0, a.jsxs)("div", {
                        className: tC.M1,
                        children: [
                            (0, a.jsxs)("div", {
                                className: tC.dJ,
                                children: [
                                    (0, a.jsx)(ts.ChatIcon, { color: eO.A.colors.BLACK, size: "xs" }),
                                    (0, a.jsx)(eS.E, { variant: "body-sm/medium", className: tC.KA, children: h }),
                                ],
                            }),
                            (0, a.jsxs)("div", {
                                className: tC.dJ,
                                children: [
                                    (0, a.jsx)(to.MicrophoneIcon, { color: eO.A.colors.BLACK, size: "xs" }),
                                    (0, a.jsx)(eS.E, { variant: "body-sm/medium", className: tC.KA, children: x }),
                                ],
                            }),
                            (0, a.jsxs)("div", {
                                className: tC.dJ,
                                children: [
                                    (0, a.jsx)(tu.ReactionIcon, { color: eO.A.colors.BLACK, size: "xs" }),
                                    (0, a.jsx)(eS.E, { variant: "body-sm/medium", className: tC.KA, children: p }),
                                ],
                            }),
                            (0, a.jsx)("div", {
                                className: tC.dJ,
                                children:
                                    null == o
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(tc.UnknownGameIcon, {
                                                      color: eO.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/medium",
                                                      className: tC.KA,
                                                      children: U.intl.string(tv.default["fn+gnp"]),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(N.A, {
                                                      emojiId: o.emojiId,
                                                      emojiName: o.emojiName,
                                                      className: tC.iY,
                                                  }),
                                                  (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/medium",
                                                      className: tC.KA,
                                                      children:
                                                          null == o.emojiId
                                                              ? tx.Ay.convertSurrogateToName(o.emojiName)
                                                              : `:${o.emojiName}:`,
                                                  }),
                                              ],
                                          }),
                            }),
                            (0, a.jsx)("div", {
                                className: tC.dJ,
                                children:
                                    null == u
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(tc.UnknownGameIcon, {
                                                      color: eO.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/medium",
                                                      className: tC.KA,
                                                      children: U.intl.string(tv.default["26V/4h"]),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)("img", {
                                                      src: tg.Ay.getApplicationIconURL({
                                                          id: u.applicationId,
                                                          icon: u.applicationImageId,
                                                      }),
                                                      alt: "",
                                                      className: tC.iY,
                                                  }),
                                                  (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/medium",
                                                      className: tC.KA,
                                                      children: u.applicationName,
                                                  }),
                                              ],
                                          }),
                            }),
                            (0, a.jsx)("div", {
                                className: tC.dJ,
                                children:
                                    null == c
                                        ? (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  (0, a.jsx)(tc.UnknownGameIcon, {
                                                      color: eO.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/medium",
                                                      className: tC.KA,
                                                      children: U.intl.string(tv.default.eoLmk1),
                                                  }),
                                              ],
                                          })
                                        : (0, a.jsxs)(a.Fragment, {
                                              children: [
                                                  null != j
                                                      ? (0, a.jsx)(tf.Ay, {
                                                            guild: j,
                                                            size: tf.Ay.Sizes.SMOL,
                                                            className: tC.iY,
                                                        })
                                                      : (0, a.jsx)(td.ServerIcon, {
                                                            color: eO.A.colors.BLACK,
                                                            size: "xs",
                                                        }),
                                                  (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/medium",
                                                      className: tC.KA,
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
                className: tC.qr,
                style: { backgroundColor: C },
                children: (0, a.jsx)(tm.D, {
                    variant: "display-sm",
                    className: tC.DD,
                    children: U.intl.string(tv.default["CdU/PF"]),
                }),
            }),
            (0, a.jsxs)("div", {
                className: tC.hC,
                style: { backgroundColor: v },
                children: [
                    (0, a.jsx)("div", {
                        className: tC.TO,
                        children: E.map((e, n) =>
                            (0, a.jsx)(
                                "img",
                                { className: tC.mG, src: e, width: 4, alt: "", style: { opacity: n >= y ? 0.3 : 1 } },
                                n,
                            ),
                        ),
                    }),
                    (0, a.jsxs)("div", {
                        className: tC.JA,
                        children: [
                            (0, a.jsx)(eS.E, { variant: "body-xs/normal", className: tC.KA, children: "LVL" }),
                            (0, a.jsx)(eS.E, {
                                variant: "body-xs/semibold",
                                className: tC.KA,
                                children: I.format(d ?? 0),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var tI = t(878358),
    ty = t(532294);
function tN(e) {
    let { checkpointData: n } = e,
        t = (0, h.jc)()?.message,
        l = (0, tl.Hd)("CheckpointCardDisplayComponent"),
        r =
            null != t
                ? () =>
                      (async function (e) {
                          let { message: n, authorId: t } = e;
                          (0, tl.w)("onTapCheckpointCard") &&
                              ((0, ti.Jt)(t, K.A.getChannel(n.channel_id)), await (0, tr.D)("message_component"));
                      })({ message: t, authorId: t.author.id })
                : void 0;
    switch (n.version) {
        case ty.wk.V2025:
            return (0, a.jsx)(tj, { checkpointData: n });
        case ty.wk.V2026:
            if (!l) return (0, a.jsx)(tt, {});
            return (0, a.jsx)(tI.A, { checkpointData: n, onCTAClick: r });
        default:
            return (0, a.jsx)(tt, {});
    }
}
var tA = t(681154);
class tE extends s.PureComponent {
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
var tb = t(211401),
    tS = t(500049),
    tT = t(429913),
    tL = t(355622),
    tR = t(583846),
    tO = t(487887),
    t_ = t(52133),
    tP = t(803306),
    tM = t(949744),
    tk = t(808380),
    tw = t(409626),
    tU = t(692969),
    tD = t(424994),
    tF = (((i = {})[(i.EMBED = 1)] = "EMBED"), i);
let tB = { [tk.Y.XBOX]: tD.a4.XBOX, [tk.Y.PLAYSTATION]: tD.a4.PLAYSTATION },
    tz = { [tF.EMBED]: tw.GameProfileSources.Embed };
function tG(e) {
    let n,
        t,
        { entry: l, location: r, baseEntryData: i } = e,
        a = (0, tT.h)(l.extra.application_id),
        s = a?.getIconURL(tO.iu.LARGE),
        o = l.extra.game_name;
    if (null != l.extra.platform) {
        let e = tB[l.extra.platform];
        null != e && (n = { type: e });
    }
    t =
        l.content_type === tA.ContentInventoryEntryType.PLAYED_GAME && (0, tR.JM)(l) && !(0, tR.I5)(l)
            ? U.t.vPg1JT
            : U.t.rPqqts;
    let u = tz[r],
        c = {
            onClick: (0, tU.A)({
                location: u,
                applicationId: l.extra.application_id,
                source: u,
                trackEntryPointImpression: !0,
                sourceUserId: l.author_id,
            }),
            ariaDescription: U.intl.formatToPlainString(U.t["9sZWVp"], { gameName: o }),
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
var tH = t(205327),
    tV = t(647092),
    tW = t(261020),
    tY = t(272984),
    tK = t(913659);
let tq = s.createContext(void 0);
function tX(e, n) {
    return s.useMemo(() => ({ parsedEntry: e, location: n }), [e, n]);
}
function t$(e) {
    let { entry: n, ...t } = e,
        l = {
            baseEntryData: (function (e) {
                let { entry: n, channel: t } = e,
                    l = s.useRef([]);
                return (
                    s.useEffect(() => {
                        (0, t_.v)(l.current, n.participants) ||
                            ((l.current = n.participants),
                            n.participants
                                .filter((e) => null == ee.default.getUser(e))
                                .forEach((e) => {
                                    null == t.guild_id ? (0, tP.wz)(e) : tM.A.requestMember(t.guild_id, e);
                                }));
                    }, [n, t.guild_id]),
                    {}
                );
            })({ entry: n, channel: t.channel }),
            ...t,
        };
    switch (n.content_type) {
        case tA.ContentInventoryEntryType.TOP_ARTIST:
            return (0, a.jsx)(tQ, { entry: n, ...l });
        case tA.ContentInventoryEntryType.TOP_GAME:
            return (0, a.jsx)(t0, { entry: n, ...l });
        case tA.ContentInventoryEntryType.PLAYED_GAME:
            return (0, a.jsx)(t1, { entry: n, ...l });
        case tA.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, a.jsx)(t5, { entry: n, ...l });
        case tA.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, a.jsx)(t8, { entry: n, ...l });
        case tA.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, a.jsx)(tJ, { entry: n, ...l });
        default:
            throw Error(`Unsupported content type: ${n.content_type}`);
    }
}
function tZ(e) {
    let { errorFallback: n, ...t } = e;
    return (0, a.jsx)(tE, { fallback: n, children: (0, a.jsx)(t$, { ...t }) });
}
function tJ(e) {
    let { entry: n, children: t, ...l } = e,
        r = tX(
            (function (e) {
                let { entry: n } = e,
                    t = (0, tT.h)(n.extra.application_id),
                    l = t?.getIconURL(tO.iu.LARGE),
                    r = n.extra.activity_name,
                    i = (0, tR.Hd)(n) ? U.t.vPg1JT : U.t.rPqqts,
                    a = {
                        onClick: function () {
                            tb.R(tS.s4.TEXT, tL.oU.NORMAL, { applicationId: n.extra.application_id });
                        },
                        ariaDescription: U.intl.formatToPlainString(U.t.NTHttN, { title: r }),
                    };
                return { thumbnailUrl: l, title: r, titleClickable: a, thumbnailClickable: a, userDescription: i };
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(tq.Provider, { value: r, children: t });
}
function tQ(e) {
    let { entry: n, children: t, ...l } = e,
        r = tX(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    { provider: r, image_url: i } = t.extra.media,
                    a = t.extra.artist.name,
                    s = {
                        onClick: () => (0, tW.n)(tY.M0.ALBUM, t.extra.media.external_parent_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, {
                            itemName: t.extra.media.parent_title,
                        }),
                    },
                    o = {
                        onClick: () => (0, tW.n)(tY.M0.ARTIST, t.extra.artist.external_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, { itemName: a }),
                    };
                return (
                    r === tH.X.SPOTIFY && (n = { type: tD.a4.SPOTIFY }),
                    {
                        ...l,
                        title: a,
                        thumbnailUrl: i,
                        titleClickable: o,
                        subtitleClickable: s,
                        thumbnailClickable: s,
                        userDescription: U.t.CcVI1T,
                        providerIconProps: n,
                    }
                );
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(tq.Provider, { value: r, children: t });
}
function t0(e) {
    let { entry: n, children: t, ...l } = e,
        r = tX(tG({ entry: n, ...l }), l.location);
    return (0, a.jsx)(tq.Provider, { value: r, children: t });
}
function t1(e) {
    let { entry: n, children: t, ...l } = e,
        r = tX(tG({ entry: n, ...l }), l.location);
    return (0, a.jsx)(tq.Provider, { value: r, children: t });
}
function t5(e) {
    let { entry: n, children: t, ...l } = e,
        r = tX(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    r = (0, tT.h)(t.extra.application_id),
                    i = r?.getIconURL(128),
                    a = (0, tK.uD)(t.extra.application_id, t.extra.media_assets_large_image, [
                        tO.iu.LARGE,
                        tO.iu.LARGE,
                    ]),
                    o = t.extra.media_title,
                    u = t.extra.media_subtitle,
                    c = (0, tR.Hd)(t) ? U.t["LH+Z3y"] : U.t.YuKgml,
                    d = { type: tD.a4.CRUNCHYROLL },
                    m = s.useMemo(() => {
                        if (null == t.extra.url) return;
                        let e = nF.A.safeParseWithQuery(t.extra.url);
                        if (null != e && null != e.protocol && null != e.hostname) return e;
                    }, [t.extra.url]);
                return (
                    null != m &&
                        (n = {
                            href: nF.A.format(m),
                            ariaDescription: U.intl.formatToPlainString(U.t.aFFQ3g, { title: o }),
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
    return (0, a.jsx)(tq.Provider, { value: r, children: t });
}
function t8(e) {
    let { entry: n, children: t, ...l } = e,
        r = tX(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    r = t.extra.entries[0].media,
                    i = r.artists?.[0],
                    { title: a, provider: s, image_url: o } = r,
                    u = r.media_type === tV.M.PODCAST,
                    c = u ? r.parent_title : i?.name,
                    d = u ? tY.M0.EPISODE : tY.M0.TRACK,
                    m = u ? tY.M0.SHOW : tY.M0.ARTIST,
                    h = u ? r.external_parent_id : i?.external_id,
                    p = {
                        onClick: () => (0, tW.n)(d, r.external_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, { itemName: a }),
                    },
                    x =
                        null != c && "" !== c && null != h && "" !== h
                            ? {
                                  onClick: () => (0, tW.n)(m, h),
                                  ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, { itemName: c }),
                              }
                            : void 0;
                return (
                    s === tH.X.SPOTIFY && (n = { type: tD.a4.SPOTIFY }),
                    {
                        ...l,
                        title: a,
                        subtitle: c,
                        thumbnailUrl: o,
                        titleClickable: p,
                        subtitleClickable: x,
                        thumbnailClickable: p,
                        userDescription: U.t.CcVI1T,
                        providerIconProps: n,
                    }
                );
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, a.jsx)(tq.Provider, { value: r, children: t });
}
var t2 = t(28863),
    t4 = t(531142),
    t3 = t(821609),
    t7 = t(696986),
    t6 = t(342952),
    t9 = t(576757),
    le = t(291594),
    ln = t(22869),
    lt = t(959),
    ll = t(968544);
function lr(e) {
    let { entry: n, channel: t, className: l } = e,
        r = s.useRef(null),
        i = s.useRef(null),
        {
            displayParticipants: o,
            participant1: c,
            participant2: d,
            numOtherParticipants: m,
            orderedParticipants: h,
        } = (0, t9.A)(n),
        p = [c, d];
    return (0, a.jsxs)("div", {
        className: u()(ll.kL, l),
        children: [
            o.length > 0
                ? (0, a.jsxs)(a.Fragment, {
                      children: [
                          (0, a.jsx)(lt.A, {
                              targetElementRef: r,
                              participants: h,
                              channel: t,
                              children: (e) =>
                                  (0, a.jsx)(eb.D, {
                                      innerRef: r,
                                      className: ll.vk,
                                      ...e,
                                      children: (0, a.jsx)(t6.A, {
                                          maxUsers: 3,
                                          users: o,
                                          size: e5._3.SIZE_20,
                                          hideOverflowCount: !0,
                                          disableUsernameTooltip: !0,
                                      }),
                                  }),
                          }),
                          (0, a.jsx)(t7.h, { size: 6, horizontal: !0 }),
                      ],
                  })
                : null,
            (0, a.jsx)(tm.D, {
                variant: "body-sm/semibold",
                color: "text-subtle",
                className: u()(ll.IY, ll.Io),
                scaleFontToUserSetting: !0,
                children: U.intl.format(U.t.rH95Gu, {
                    user0: el.Ay.getName(t.guild_id, t.id, p[0]),
                    user1: el.Ay.getName(t.guild_id, t.id, p[1]),
                    countOthers: m,
                    name0Hook: (e, n) => (0, a.jsx)(ln.A, { text: e, user: p[0], channel: t }, n),
                    name1Hook: (e, n) => (0, a.jsx)(ln.A, { text: e, user: p[1], channel: t }, n),
                    countOthersHook: (e, n) =>
                        (0, a.jsx)(
                            lt.A,
                            {
                                targetElementRef: i,
                                participants: h,
                                channel: t,
                                children: (n) =>
                                    (0, a.jsx)(le.A, {
                                        ...n,
                                        tag: "span",
                                        children: (0, a.jsx)(eS.E, {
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
var li = t(263577),
    la = t(347306),
    ls = t(790381),
    lo = t(266080),
    lu = t(121090),
    lc = t(18282);
let ld = {
        [tD.a4.SPOTIFY]: lu.A,
        [tD.a4.CRUNCHYROLL]: la.CrunchyrollNeutralIcon,
        [tD.a4.XBOX]: lo.A,
        [tD.a4.PLAYSTATION]: ls.A,
    },
    lm = {
        [tD.a4.SPOTIFY]: () => U.intl.string(U.t["0ZB/XE"]),
        [tD.a4.CRUNCHYROLL]: () => U.intl.string(U.t.jdJYXw),
        [tD.a4.XBOX]: () => U.intl.string(U.t.Nfvo72),
        [tD.a4.PLAYSTATION]: () => U.intl.string(U.t.fFl4jo),
    };
function lh(e) {
    let { type: n, "aria-label": t, ...l } = e,
        r = ld[n];
    if (null == r) return null;
    let i = t ?? lm[n]?.();
    return (0, a.jsx)(lc.A, { Icon: r, ...l, "aria-label": i });
}
var lp = t(823545),
    lx = t(506326),
    lf = t(915089),
    lg = t(818348),
    lv = t(167848),
    lC = t(154342);
function lj(e) {
    let { className: n, clickableClassName: t, clickable: l, children: r } = e,
        i = (0, lf.GV)();
    if (null != l && "href" in l) {
        let { ariaDescription: e, href: s } = l;
        return (0, a.jsxs)(a.Fragment, {
            children: [
                (0, a.jsx)(c.A, { id: i, children: e }),
                (0, a.jsx)(t2.Anchor, { className: u()(n, t), href: s, "aria-describedby": i, children: r }),
            ],
        });
    }
    let { onClick: s, ariaDescription: o } = l ?? {};
    return (0, a.jsxs)(t4.g.Provider, {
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
function lI(e) {
    let { clickable: n, ...t } = e;
    return (0, a.jsx)(lj, { ...t, clickable: { ...n, ariaDescription: "" }, clickableClassName: lC.v });
}
function ly(e) {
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
        h = (0, lf.GV)(),
        { primaryColor: p, secondaryColor: x } = (0, lp.A)(i);
    return (
        null != i && (m.background = `linear-gradient(45deg, ${p}, ${x})`),
        (0, a.jsx)(t3.N, {
            theme: lg.NJ.DARK,
            disableAdaptiveTheme: !0,
            children: (e) =>
                (0, a.jsxs)("figure", {
                    "aria-roledescription": U.intl.string(U.t.zFfUhF),
                    "aria-labelledby": h,
                    className: u()(lv.kL, e),
                    style: m,
                    children: [
                        (0, a.jsx)(lj, {
                            className: lv.iT,
                            clickableClassName: lv.vk,
                            clickable: c,
                            children: (0, a.jsx)(li.V, { src: i, constrain: "width", size: 64, "aria-hidden": !0 }),
                        }),
                        (0, a.jsxs)("div", {
                            className: lv.op,
                            children: [
                                (0, a.jsx)(lr, { channel: t, entry: n, className: lv.VV }),
                                (0, a.jsx)(t7.h, { size: 2 }),
                                (0, a.jsx)(lI, {
                                    clickable: s,
                                    className: lv.sd,
                                    children: (0, a.jsx)(tm.D, {
                                        id: h,
                                        variant: "heading-sm/medium",
                                        lineClamp: 1,
                                        className: u()(lv.ek, lv.IY),
                                        scaleFontToUserSetting: !0,
                                        children: l,
                                    }),
                                }),
                                null != r
                                    ? (0, a.jsxs)(a.Fragment, {
                                          children: [
                                              (0, a.jsx)(t7.h, { size: 2 }),
                                              (0, a.jsx)(lI, {
                                                  clickable: o,
                                                  className: lv.sd,
                                                  children: (0, a.jsx)(eS.E, {
                                                      variant: "body-sm/normal",
                                                      className: u()(lv.c1, lv.IY),
                                                      lineClamp: 1,
                                                      scaleFontToUserSetting: !0,
                                                      children: r,
                                                  }),
                                              }),
                                          ],
                                      })
                                    : null,
                                (0, a.jsx)(lx.iT, { className: lv.jp, entry: n, location: lx.N5.EMBED }),
                            ],
                        }),
                        (0, a.jsx)("div", { className: lv.Y, children: null != d ? (0, a.jsx)(lh, { ...d }) : null }),
                    ],
                }),
        })
    );
}
function lN(e) {
    let n,
        { contentInventoryEntry: t, channel: l } = e,
        { parsedEntry: r } =
            ((n = s.useContext(tq)),
            ea()(null != n, "useEntryDataContext must be used within a EntryDataContextProvider"),
            n);
    return (0, a.jsx)(ly, { ...r, entry: t, channel: l });
}
function lA(e) {
    let n = (0, h.jc)();
    ea()(
        null != n,
        "Component context is not defined. Did you forget to wrap your component in a ComponentStateContextProvider?",
    );
    let { channelId: t } = n,
        l = (0, A.bG)([K.A], () => K.A.getChannel(t));
    return (
        ea()(null != l, "channel must be defined"),
        (0, a.jsx)(tZ, {
            location: tF.EMBED,
            entry: e.contentInventoryEntry,
            channel: l,
            errorFallback: null,
            children: (0, a.jsx)(lN, { ...e, channel: l }),
        })
    );
}
var lE = t(689592);
function lb(e) {
    let { components: n, renderComponents: t } = e,
        { message: l } = (0, h.jc)();
    return null == n || 0 === n.length
        ? null
        : (0, a.jsxs)("div", {
              className: lE.kL,
              children: [
                  (0, a.jsx)("div", { className: lE.Y_, children: t(n) }),
                  null != l ? (0, a.jsx)(eo.Ay, { className: lE.z3, message: l, component: e }) : null,
              ],
          });
}
var lS = t(647364),
    lT = t(51340),
    lL = t(715482),
    lR = t(928903),
    lO = t(559106),
    l_ = t(331322),
    lP = t(770178);
let lM = s.createContext(!1);
function lk(e) {
    let { children: n } = e;
    return (0, a.jsx)(lM.Provider, { value: !0, children: n });
}
var lw = t(31046);
function lU(e) {
    let { items: n, renderComponents: t } = e,
        l = s.useContext(lM),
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
        : (0, a.jsx)(lS.Tw, {
              allowsMultipleExpanded: !0,
              defaultExpandedKeys: r,
              className: u()(lw.qv, { [lw.Bc]: l, [lw.gI]: !l }),
              children: n.map((e, n) => (0, a.jsx)(lD, { id: String(n), item: e, renderComponents: t }, n)),
          });
}
function lD(e) {
    let { id: n, item: t, renderComponents: l } = e,
        r = s.useId(),
        i = `${r}-panel`,
        o = s.useRef(null),
        c = (0, lR.O)(),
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
    return (0, a.jsx)(lS.EN, {
        ref: o,
        id: n,
        className: lw.kl,
        children: (e) => {
            let { isExpanded: n } = e;
            return (0, a.jsxs)(a.Fragment, {
                children: [
                    (0, a.jsx)(lO.vN, {
                        children: (0, a.jsxs)(lT.$, {
                            slot: "trigger",
                            id: r,
                            "aria-controls": i,
                            className: lw.hZ,
                            children: [
                                (0, a.jsxs)(l_.B, {
                                    gap: 0,
                                    className: lw.GA,
                                    children: [
                                        (0, a.jsx)(eS.E, {
                                            color: "text-default",
                                            variant: "body-sm/medium",
                                            lineClamp: 1,
                                            children: t.label,
                                        }),
                                        null != t.description &&
                                            (0, a.jsx)(eS.E, {
                                                color: "text-muted",
                                                variant: "body-xs/normal",
                                                lineClamp: 2,
                                                children: t.description,
                                            }),
                                    ],
                                }),
                                (0, a.jsx)(lL.ChevronLargeDownIcon, {
                                    className: u()(lw.ai, { [lw.d8]: !n }),
                                    color: eO.A.colors.ICON_STRONG,
                                    size: "sm",
                                }),
                            ],
                        }),
                    }),
                    (0, a.jsx)(lF, {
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
function lF(e) {
    let { id: n, triggerId: t, isExpanded: l, onTransitionStart: r, onTransitionEnd: i, children: o } = e,
        u = s.useRef(null),
        c = s.useRef(null),
        d = (function (e, n, t, l) {
            let [r, i] = s.useState(void 0),
                a = s.useRef(!0),
                o = s.useCallback(() => {
                    null != n.current && i(n.current.scrollHeight);
                }, [n]);
            (0, lP.g)(n, o, [], { fireOnMount: !0 });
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
        className: lw.nd,
        style: { "--__panel-height": l ? (null != d ? `${d}px` : "auto") : "0px" },
        children: (0, a.jsx)("div", { ref: c, className: lw.SV, children: o }),
    });
}
var lB = t(796951);
function lz(e) {
    let { components: n, accentColor: t, spoiler: l, renderComponents: r } = e,
        [i, o] = s.useState(l),
        [c, d] = s.useState(l);
    function m(e) {
        return (0, a.jsx)(p.O7.AutoMeasuredNestedContainer, {
            children: (l) =>
                (0, a.jsx)("div", {
                    ref: l,
                    className: u()(lB.kL, { [lB.dK]: e, [lB._7]: null != t }),
                    style: { "--__accent-color": null != t ? (0, eI.$k)(t, !0) : void 0 },
                    children: (0, a.jsx)(lk, { children: (0, a.jsx)(n8, { size: "reduced", children: r(n) }) }),
                }),
        });
    }
    return (l !== i && (o(l), d(l)), null == n || 0 === n.length)
        ? null
        : l
          ? (0, a.jsx)(nN.Ay, {
                type: nN.Ay.Types.ATTACHMENT,
                reason: nI.Oc.SPOILER,
                obscured: c,
                onToggleObscurity: () => d((e) => !e),
                children: (e) => m(e),
            })
          : m(!1);
}
var lG = t(244367),
    lH = t(405388);
function lV(e) {
    let { label: n, description: t, component: l, renderComponent: r } = e,
        i = (0, h.bO)(l);
    return l.type === d.I5.CHECKBOX
        ? r(l, "label-child")
        : (0, a.jsxs)(nf.e, {
              title: n,
              required: l.required,
              error: i,
              children: [
                  null != t && (0, a.jsx)(lG.a, { type: lG.t.DESCRIPTION, className: lH.h, children: t }),
                  r(l, "label-child"),
              ],
          });
}
var lW = t(509434),
    lY = t(408278),
    lK = t(365199),
    lq = t(690521),
    lX = t(475743);
function l$(e) {
    var n;
    let t,
        l,
        r,
        i,
        o,
        { component: u, closePopout: c } = e,
        { id: m, groups: p } = u,
        x = (0, h.iP)(),
        f = (0, h.k8)(),
        C = s.useCallback(
            (e) => {
                let { loading: n } = e;
                n || c();
            },
            [c],
        ),
        { loading: j } =
            ((n = s.useMemo(() => [u], [u])),
            (t = s.useMemo(() => Array.from((0, eu.p4)(n).values()).filter(eu.U), [n])),
            (l = (0, h.iP)()),
            (r = t.find((e) => l(e) === z.BB.LOADING)),
            (i = s.useMemo(
                () => (null != r ? { loading: !0, component: r } : { loading: !1, component: void 0 }),
                [r],
            )),
            (o = (0, lX.Ay)(i.loading)),
            s.useEffect(() => {
                null != o && o !== i.loading && C?.(i);
            }, [o, i, C]),
            i);
    return (0, a.jsx)(g.W, {
        navId: `message-overflow-menu-${m}`,
        "aria-label": U.intl.string(U.t.asPo8x),
        onClose: c,
        onSelect: void 0,
        children: p.map((e, n) =>
            (0, a.jsx)(
                v.rX,
                {
                    label: e.label,
                    children: e.components.map((e) => {
                        var n;
                        if (e.type !== d.I5.MENU_ACTION_ITEM) return null;
                        let t = x(e),
                            l = e.style === d.Ge.LINK;
                        return (0, a.jsx)(
                            v.Dr,
                            {
                                id: String(e.id),
                                label: e.label,
                                subtext: e.description,
                                disabled: e.disabled || t === z.BB.DISABLED,
                                loading: t === z.BB.LOADING,
                                dontCloseOnAction: !l,
                                color: e.style === d.Ge.DANGER ? "danger" : void 0,
                                leadingAccessory:
                                    null != e.emoji
                                        ? null != (n = e.emoji).id
                                            ? { type: "emoji", emojiId: n.id, animated: n.animated }
                                            : { type: "emoji", src: lq.Ay.getURL(n.name) }
                                        : void 0,
                                trailingIndicator: l ? { type: "icon", icon: lW.LinkExternalSmallIcon } : void 0,
                                action: () =>
                                    (function (e) {
                                        if (e.style === d.Ge.LINK) {
                                            null != e.url && (0, B.h)({ href: e.url, shouldConfirm: !0 });
                                            return;
                                        }
                                        j || f(e);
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
function lZ(e) {
    let n = s.useRef(null);
    return (0, a.jsx)(eN.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "left",
        animation: eN.Y.Animation.FADE,
        renderPopout: (n) => {
            let { closePopout: t } = n;
            return (0, a.jsx)(l$, { component: e, closePopout: t });
        },
        children: (e) =>
            (0, a.jsx)(lY.K, {
                ...e,
                buttonRef: n,
                icon: lK.MoreHorizontalIcon,
                size: "sm",
                variant: "secondary",
                "aria-label": U.intl.string(U.t.asPo8x),
                "aria-haspopup": "menu",
            }),
    });
}
var lJ = t(755071);
function lQ(e) {
    let { leadingAccessory: n } = e,
        t = (0, a.jsx)(l0, { ...e });
    return null == n ? t : (0, a.jsx)(l1, { leadingAccessory: n, children: t });
}
function l0(e) {
    let { components: n, trailingAccessory: t, renderComponents: l } = e,
        { message: r } = (0, h.jc)(),
        [i, o] = (0, p.zn)(),
        c = (0, p.Hq)(o),
        m = t?.type === d.I5.BUTTON || t?.type === d.I5.OVERFLOW_MENU,
        {
            textRef: x,
            accessoryRef: f,
            accessorySpaceRef: g,
            sizerRef: v,
            isTextShorterThanAccessory: C,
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
        j = m && C;
    return (0, a.jsxs)("div", {
        className: lJ.uW,
        ref: i,
        children: [
            (0, a.jsxs)("div", {
                className: u()(lJ.Y_, { [lJ.M6]: null != t && !j, [lJ.xx]: !C, [lJ.R8]: null != t && j }),
                children: [
                    null != t ? (0, a.jsx)("div", { className: lJ.bN, ref: g, "aria-hidden": !0 }) : null,
                    (0, a.jsx)("div", { className: lJ.zt, ref: x, children: l(n) }),
                    null != t
                        ? (0, a.jsx)("div", {
                              className: u()(lJ.LP, { [lJ.HQ]: c }),
                              ref: f,
                              children: (function (e) {
                                  switch (e.type) {
                                      case d.I5.BUTTON:
                                          return (0, a.jsx)(V, { ...e });
                                      case d.I5.THUMBNAIL:
                                          return (0, a.jsx)(te, { ...e });
                                      case d.I5.OVERFLOW_MENU:
                                          return (0, a.jsx)(lZ, { ...e });
                                  }
                              })(t),
                          })
                        : null,
                    null != t ? (0, a.jsx)("div", { className: lJ.St, ref: v, "aria-hidden": !0 }) : null,
                ],
            }),
            null != r ? (0, a.jsx)(eo.Ay, { message: r, component: e }) : null,
        ],
    });
}
function l1(e) {
    let { leadingAccessory: n, children: t } = e,
        [l, r] = (0, p.zn)(),
        [i, s] = (0, p.zn)();
    return (0, a.jsxs)("div", {
        className: lJ.W6,
        ref: l,
        children: [
            (0, a.jsx)("div", { className: lJ.Vy, children: (0, a.jsx)(te, { ...n }) }),
            (0, a.jsx)("div", {
                className: lJ.EY,
                ref: i,
                children: (0, a.jsx)(p.O7.NestedContainer, {
                    containerOuterWidth: r,
                    containerInnerWidth: s,
                    children: t,
                }),
            }),
        ],
    });
}
function l5(e) {
    let { accessory: n, ...t } = e;
    return (0, a.jsx)(lQ, { ...t, type: d.I5.SECTION_V2, leadingAccessory: null, trailingAccessory: n });
}
var l8 = t(359886);
function l2(e) {
    let n = e.length - 1;
    return e.map((e, t) =>
        (0, a.jsxs)(
            s.Fragment,
            {
                children: [
                    (function e(n, t) {
                        switch (n.type) {
                            case d.I5.ACTION_ROW:
                                return (0, a.jsx)(lb, { ...n, renderComponents: l2 }, t);
                            case d.I5.BUTTON:
                                return (0, a.jsx)(V, { ...n }, t);
                            case d.I5.STRING_SELECT:
                                return (0, a.jsx)(nh, { ...n }, t);
                            case d.I5.TEXT_INPUT:
                                return (0, a.jsx)(nC, { ...n }, t);
                            case d.I5.USER_SELECT:
                            case d.I5.ROLE_SELECT:
                            case d.I5.MENTIONABLE_SELECT:
                                return (0, a.jsx)(nr, { ...n }, t);
                            case d.I5.CHANNEL_SELECT:
                                return (0, a.jsx)(ef, { ...n }, t);
                            case d.I5.SECTION:
                                return (0, a.jsx)(l5, { ...n, renderComponents: l2 }, t);
                            case d.I5.TEXT_DISPLAY:
                                return (0, a.jsx)(n7, { ...n }, t);
                            case d.I5.THUMBNAIL:
                                return (0, a.jsx)(te, { ...n }, t);
                            case d.I5.MEDIA_GALLERY:
                                return (0, a.jsx)(nq, { ...n }, t);
                            case d.I5.FILE:
                                return (0, a.jsx)(nE, { ...n }, t);
                            case d.I5.SEPARATOR:
                                return (0, a.jsx)(n$, { ...n }, t);
                            case d.I5.CONTENT_INVENTORY_ENTRY:
                                return (0, a.jsx)(lA, { ...n }, t);
                            case d.I5.CONTAINER:
                                return (0, a.jsx)(lz, { ...n, renderComponents: l2 }, t);
                            case d.I5.LABEL:
                                return (0, a.jsx)(lV, { ...n, renderComponent: e }, t);
                            case d.I5.FILE_UPLOAD:
                                return (0, a.jsx)(e0, { ...n }, t);
                            case d.I5.CHECKPOINT_CARD:
                                return (0, a.jsx)(tN, { ...n }, t);
                            case d.I5.RADIO_GROUP:
                                return (0, a.jsx)(no, { ...n }, t);
                            case d.I5.CHECKBOX_GROUP:
                                return (0, a.jsx)(ej, { ...n }, t);
                            case d.I5.CHECKBOX:
                                return (0, a.jsx)(ev, { ...n }, t);
                            case d.I5.COLLAPSIBLE:
                                return (0, a.jsx)(lU, { ...n, renderComponents: l2 }, t);
                            case d.I5.OVERFLOW_MENU:
                                return (0, a.jsx)(lZ, { ...n }, t);
                            case d.I5.MENU_ACTION_ITEM:
                                return null;
                            case d.I5.COLOR_PICKER:
                                return (0, a.jsx)(eL, { ...n }, t);
                            case d.I5.SECTION_V2:
                                return (0, a.jsx)(lQ, { ...n, renderComponents: l2 }, t);
                            default:
                                return (0, a.jsx)(tt, {}, t);
                        }
                    })(e),
                    t !== n ? (0, a.jsx)(c.A, { children: "," }) : null,
                ],
            },
            t.toString(),
        ),
    );
}
function l4(e) {
    let { message: n, shouldDisableInteractiveComponents: t } = e,
        { components: l } = n,
        [r, i] = (0, p.zn)();
    return 0 === l.length
        ? null
        : (0, a.jsx)(h.f5, {
              message: n,
              shouldDisableInteractiveComponents: t,
              children: (0, a.jsx)(p.O7.Root, {
                  containerInnerWidth: i,
                  children: (0, a.jsx)("div", {
                      style: { width: "100%" },
                      ref: r,
                      children: (0, a.jsx)(p.O7.AutoMeasuredNestedContainer, {
                          children: (e) =>
                              (0, a.jsx)("div", {
                                  ref: e,
                                  className: u()([l8.k, { [l8.z]: (0, m._c)(n) }]),
                                  children: l2(l),
                              }),
                      }),
                  }),
              }),
          });
}
