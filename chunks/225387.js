t.d(n, { Ay: () => lQ, fD: () => lJ });
var l,
    r,
    a,
    i = t(477900),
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
    N = t(442433),
    y = t(565645);
t(938796);
var A = t(855986),
    E = t(620632),
    b = t(192308),
    S = t(73153),
    T = t(163437),
    L = t(97352),
    R = t(67480),
    O = t(328968),
    _ = t(448645),
    P = t(580630),
    k = t(963179),
    M = t(168393),
    w = t(652215),
    U = t(792996);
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
    B = t(889558),
    z = t(489414),
    G = t(684946);
function H(e) {
    let { url: n, onSelect: t } = e;
    return F.p5 && null != n
        ? (0, i.jsx)(g.W, {
              "data-menu-migrated-auto": !0,
              navId: "component-button",
              onClose: N.Z_,
              "aria-label": U.intl.string(U.t.tvTXy8),
              onSelect: t,
              children: (0, i.jsx)(v.rX, {
                  children: (0, i.jsx)(v.Dr, {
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
        { label: t, style: l, disabled: r, emoji: a, url: o, skuId: c } = e,
        { executeStateUpdate: m, visualState: p, isDisabled: g } = (0, h.At)(e),
        v = (function (e) {
            let { data: n } = D(e),
                t = n?.parentSku,
                l = n?.sku,
                r = n?.storeListing,
                a = n?.subscriptionPlans,
                o = s.useCallback(() => {
                    if (l?.applicationId == null || l?.id == null || l?.flags == null) return null;
                    (0, b.qf)((e) => {
                        let { onClose: n, transitionState: t } = e;
                        return (0, i.jsx)(M.SubscriptionDetailsModal, {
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
                        return (0, i.jsx)(k.ItemDetailsModal, {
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
                    if (null == a || 0 === a.length) return { disabled: !0, label: U.intl.string(U.t.CHa0vN) };
                    let e = a[0],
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
        L = null != a,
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
        (0, i.jsxs)(f.$n, {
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
                O && (0, N.jA)(e, (e) => (0, i.jsx)(H, { ...e, url: o }));
            },
            role: O ? "link" : "button",
            children: [
                (0, i.jsxs)("div", {
                    className: u()(G.Qs, { [G.R]: F, [G.M2]: A }),
                    "aria-hidden": F,
                    children: [
                        A
                            ? (0, i.jsx)("div", {
                                  className: G.sV,
                                  children: (0, i.jsx)(C.ShopIcon, { size: "xs", color: "white" }),
                              })
                            : null,
                        L
                            ? (0, i.jsx)(y.A, {
                                  className: u()({ [G.MR]: R }),
                                  src: a.src,
                                  emojiId: a.id,
                                  emojiName: a.name,
                                  animated: a.animated,
                              })
                            : null,
                        R ? (0, i.jsx)("div", { className: G.Pf, children: S }) : null,
                        O
                            ? (0, i.jsx)(j.WindowLaunchIcon, { size: "xs", color: "currentColor", className: G.LE })
                            : null,
                    ],
                }),
                F
                    ? (0, i.jsx)("div", { className: G.Lq, children: (0, i.jsx)(I.n, { dotRadius: 3.5, themed: !0 }) })
                    : null,
            ],
        })
    );
}
var K = t(678708),
    Y = t(713654),
    W = t(734057),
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
                    let n = W.A.getChannel(e.id);
                    if (null == n || n.guild_id !== l.id || (t.length > 0 && !t.includes(n.type))) return null;
                    return { type: z.iw.CHANNEL, value: n.id, label: (0, $.m1)(n, ee.default, Q.A) };
                }
            }
        })
        .filter(et.Vq);
}
t(935548);
var ea = t(284009),
    ei = t.n(ea),
    es = t(444550),
    eo = t(594808),
    eu = t(257249),
    ec = t(483334),
    ed = t(219025);
function em(e) {
    let { icon: n, iconSize: t } = e;
    return (0, i.jsx)("div", { className: ec.zc, style: { height: t, width: t }, children: n });
}
var eh = (((r = {})[(r.PILL_ICON_SIZE = 16)] = "PILL_ICON_SIZE"), (r[(r.ROW_ICON_SIZE = 24)] = "ROW_ICON_SIZE"), r);
function ep(e) {
    let {
            selectActionComponent: n,
            queryOptions: t,
            renderIcon: l,
            renderOptionLabel: r,
            defaultValues: a,
            onClose: o,
        } = e,
        { type: c, customId: m, maxValues: p, disabled: x } = n,
        f = (0, eu.c7)(n),
        [g, v] = s.useState(!1),
        [C, j] = s.useState(!1),
        [I, N] = s.useState(new Map(a?.map((e) => [e.value, e]))),
        [y, A] = s.useState(new Set(I.keys())),
        E = s.useRef((a ?? []).map((e) => e.value)),
        b = s.useRef(c),
        S = s.useRef(m),
        [T, L] = s.useState(0);
    s.useEffect(() => {
        let e = (a ?? []).map((e) => e.value);
        if (
            e.every((e) => E.current.includes(e)) &&
            E.current.every((n) => e.includes(n)) &&
            c === b.current &&
            m === S.current
        )
            return;
        ((E.current = e), (b.current = c), (S.current = m));
        let n = new Map(a?.map((e) => [e.value, e]));
        (N(n), A(new Set(n.keys())), L((e) => e + 1));
    }, [a, c, m]);
    let R = (0, h.jc)();
    ei()(null != R, "SearchableSelectActionComponent must be rendered inside a ComponentStateContext");
    let {
            state: O,
            executeStateUpdate: _,
            visualState: P,
            isDisabled: k,
            error: M,
        } = R.useComponentState(n, I.size > 0 ? { type: c, selectedOptions: Array.from(I.values()) } : void 0),
        w = null != R.modal,
        U = P === z.BB.LOADING;
    s.useEffect(() => {
        if (
            O?.type === d.I5.USER_SELECT ||
            O?.type === d.I5.ROLE_SELECT ||
            O?.type === d.I5.MENTIONABLE_SELECT ||
            O?.type === d.I5.CHANNEL_SELECT
        ) {
            let e = new Map(O.selectedOptions.map((e) => [e.value, e]));
            (N(e), A(new Set(e.keys())));
        }
    }, [O]);
    let D = s.useCallback(() => {
        _({ type: c, selectedOptions: Array.from(I.values()) }) && A(new Set(I.keys()));
    }, [_, c, I]);
    s.useEffect(() => {
        g || C || (I.size === y.size && Array.from(I.keys()).every((e) => y.has(e))) || D();
    }, [g, C, y, I, D]);
    let F = 0 === I.size || g,
        B = {
            isProcessing: U,
            isDisabled: x || P === z.BB.DISABLED || k,
            wrapperClassName: u()(ec.Lt, { [ec.zE]: w }),
            options: function (e) {
                return new Promise((n) => {
                    n(t(e));
                });
            },
            filter: !1,
            placeholder: F ? f : void 0,
            onClose: () => {
                (v(!1), o?.());
            },
            onOpen: () => v(!0),
            onBlur: () => j(!1),
            maxVisibleItems: 5,
            renderOptionPrefix: function (e, n) {
                let { inPill: t } = n,
                    r = t ? 16 : 24,
                    a = l(e, r);
                return null != a ? (0, i.jsx)(em, { icon: a, iconSize: r }) : null;
            },
            renderOptionLabel: r,
        };
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: ec.kL,
                children:
                    p > 1
                        ? (0, i.jsx)(
                              es.p,
                              {
                                  value: Array.from(I.values()),
                                  onChange: function (e) {
                                      (g || j(!0), N(new Map(e.map((e) => [e.value, e]))));
                                  },
                                  multi: !0,
                                  inputClassNames: u()({ [ec.R]: !F }),
                                  closeOnSelect: !1,
                                  ...B,
                                  "data-migration-pending": !0,
                              },
                              T,
                          )
                        : (0, i.jsx)(
                              es.p,
                              {
                                  value: [...I.values()][0],
                                  onChange: function (e) {
                                      return N(null != e ? new Map([[e.value, e]]) : new Map());
                                  },
                                  clearable: !0,
                                  ...B,
                                  "data-migration-pending": !0,
                              },
                              T,
                          ),
            }),
            null == M || w ? null : (0, i.jsx)(eo.S0, { ...(0, eo.PS)(M), className: ed.z3 }),
        ],
    });
}
var ex = t(726088);
function ef(e) {
    let { channelTypes: n } = e,
        t = (0, h.jc)(),
        l = t?.channelId,
        r = W.A.getChannel(l),
        a = q.A.getGuild(r?.getGuildId()),
        o = s.useMemo(() => er(e.defaultValues, a?.id, n), [e.defaultValues, a, n]);
    return (0, i.jsx)(ep, {
        selectActionComponent: e,
        queryOptions: function (e) {
            let t;
            return null == (t = W.A.getChannel(l))
                ? []
                : en.Ay.queryApplicationCommandChannelResults({
                      query: e,
                      channel: t,
                      channelTypes: n,
                      limit: 15,
                  }).channels.map((e) => ({ type: z.iw.CHANNEL, value: e.id, label: (0, $.m1)(e, ee.default, Q.A) }));
        },
        renderIcon: function (e, n) {
            let t = W.A.getChannel(e?.value);
            if (null == t) return null;
            let l = t.type === w.rbe.GUILD_CATEGORY ? K.FolderIcon : (0, Y.gU)(t);
            return null != l ? (0, i.jsx)(l, { size: "custom", color: "currentColor", width: n, height: n }) : null;
        },
        renderOptionLabel: function (e) {
            return (0, i.jsx)("span", { className: ex.Pf, children: e.label });
        },
        defaultValues: o,
    });
}
var eg = t(150934);
function ev(e) {
    let { type: n, default: t } = e,
        l = (0, h.jc)();
    ei()(null != l, "CheckboxActionComponent must be rendered inside a ComponentStateContext");
    let { state: r, executeStateUpdate: a } = l.useComponentState(e, null != t ? { type: n, value: t } : void 0),
        o = s.useMemo(() => r?.type === n && r.value, [r, n]),
        u = l.getParents(e)?.[0],
        c = u?.type === d.I5.LABEL ? u : void 0;
    return (
        ei()(null != c, "CheckboxActionComponent must be a child of a Label component"),
        (0, i.jsx)(eg.S, {
            label: c.label,
            description: c.description,
            checked: o,
            onChange: function (e) {
                a({ type: n, value: e });
            },
        })
    );
}
var eC = t(167417);
function ej(e) {
    let { type: n, options: t, required: l, maxValues: r } = e,
        a = s.useMemo(() => t.filter((e) => e.default).map((e) => e.value), [t]),
        { state: o, executeStateUpdate: u } = (0, h.At)(e, a.length > 0 ? { type: n, values: a } : void 0),
        c = s.useMemo(() => (o?.type === n ? o.values : []), [o, n]);
    return (0, i.jsx)(eC.$, {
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
    eN = t(668639),
    ey = t(265872),
    eA = t(79800),
    eE = t(939249),
    eb = t(834730),
    eS = t(847374),
    eT = t(789645),
    eL = t(799693);
function eR(e) {
    let { type: n, required: t, default: l } = e,
        r = (0, h.jc)();
    ei()(null != r, "ColorPickerActionComponent must be rendered inside a ComponentStateContext");
    let { state: a, executeStateUpdate: o } = r.useComponentState(e, null != l ? { type: n, value: l } : void 0),
        c = null != (0, h.bO)(e),
        { errorId: m } = (0, eN.xW)(),
        p = r.getParents(e)?.[0],
        x = p?.type === d.I5.LABEL ? p : void 0,
        f = a?.type === n ? a.value : null,
        g = null != f ? (0, eI.Hl)(f).toUpperCase() : null,
        v = g ?? U.intl.string(U.t["c+eVbX"]),
        C = !t && null != g,
        [j, I] = s.useState(!1),
        N = s.useRef(null),
        y = s.useRef(null),
        A = s.useCallback((e) => o({ type: n, value: e }), [o, n]);
    function E() {
        (I(!1), o({ type: n, value: null }), requestAnimationFrame(() => y.current?.focus()));
    }
    return (0, i.jsx)(ey.Y, {
        shouldShow: j,
        onRequestOpen: () => I(!0),
        onRequestClose: () => I(!1),
        targetElementRef: N,
        position: "bottom",
        align: "left",
        renderPopout: () => (0, i.jsx)(eA.H7, { value: f, onChange: A, eagerUpdate: !0 }),
        children: (e, n) => {
            let { isShown: l } = n;
            return (0, i.jsxs)("div", {
                ref: N,
                className: eL.kL,
                children: [
                    (0, i.jsxs)(eE.D, {
                        ...e,
                        innerRef: y,
                        tag: "div",
                        role: "button",
                        "aria-haspopup": "dialog",
                        "aria-required": t,
                        "aria-invalid": c,
                        "aria-describedby": m,
                        "aria-label":
                            null != x ? U.intl.formatToPlainString(U.t.IprHdI, { label: x.label, value: v }) : void 0,
                        className: u()(eL.ZZ, { [eL.uA]: C }),
                        "data-open": l,
                        "data-error": c,
                        children: [
                            (0, i.jsx)("span", {
                                "aria-hidden": !0,
                                className: u()(eL.nf, { [eL.EI]: null == g }),
                                style: null != g ? { backgroundColor: g } : void 0,
                            }),
                            (0, i.jsx)(eb.E, {
                                variant: "body-md/normal",
                                color: null != g ? "text-default" : "text-subtle",
                                className: eL.Uq,
                                children: v,
                            }),
                            (0, i.jsx)(eS.ChevronSmallDownIcon, {
                                size: "sm",
                                color: "currentColor",
                                className: eL.ai,
                                "data-open": l,
                            }),
                        ],
                    }),
                    C
                        ? (0, i.jsx)(eE.D, {
                              className: eL.mt,
                              "aria-label":
                                  null != x
                                      ? U.intl.formatToPlainString(U.t.xVq7HE, { label: x.label })
                                      : U.intl.string(U.t.VkKicb),
                              onClick: E,
                              children: (0, i.jsx)(eT.XSmallIcon, { size: "xs", color: "currentColor" }),
                          })
                        : null,
                ],
            });
        },
    });
}
var eO = t(81369),
    e_ = t(646514),
    eP = t(628284),
    ek = t(241326),
    eM = t(608299),
    ew = t(307955),
    eU = t(23658),
    eD = t(851023),
    eF = t(198554),
    eB = t(914905),
    ez = t(101555),
    eG = t(424170),
    eH = t(409481),
    eV = t(274652),
    eK = t(31717),
    eY = t(255438),
    eW = t(453771),
    eq = t(518960),
    eX = t(382287),
    e$ = t(522602),
    eZ = t(283655);
function eJ(e) {
    let { dropping: n, fileInputRef: t, minValues: l, maxValues: r, types: a, guildId: s } = e,
        o = (0, eH.C)((0, eW.o2)(s)),
        c = (0, eY.Xq)(o / 1024, { useKibibytes: !0, useSpace: !0 });
    return (0, i.jsxs)("div", {
        className: eZ.pp,
        children: [
            (0, i.jsxs)("div", {
                className: u()(eZ.e8, { [eZ.R]: n }),
                children: [
                    (0, i.jsx)(eO.FileUpIcon, { color: e_.A.colors.ICON_STRONG, size: "refresh_sm" }),
                    (0, i.jsx)(eb.E, {
                        variant: "body-md/normal",
                        color: "text-muted",
                        children: U.intl.format(U.t.y68I8P, {
                            onClick: () => t.current?.activateUploadDialogue(),
                            maxValues: r,
                        }),
                    }),
                    (0, i.jsx)(eb.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: (0, eu.fw)(l, r, a, c),
                    }),
                ],
            }),
            n &&
                (0, i.jsxs)("div", {
                    className: u()(eZ.e8, eZ.r$),
                    children: [
                        (0, i.jsx)(eO.FileUpIcon, { color: e_.A.colors.ICON_STRONG, size: "refresh_sm" }),
                        (0, i.jsx)(eb.E, {
                            variant: "body-md/normal",
                            color: "text-strong",
                            children: U.intl.string(U.t["8OJlsH"]),
                        }),
                    ],
                }),
        ],
    });
}
function eQ() {
    return (0, i.jsxs)("div", {
        className: u()(eZ.pp, eZ.e8),
        children: [
            (0, i.jsx)(eP.CircleCheckIcon, { color: e_.A.colors.ICON_STRONG, size: "refresh_sm" }),
            (0, i.jsx)(eb.E, {
                variant: "body-md/normal",
                color: "text-strong",
                children: U.intl.string(U.t["0PhgpK"]),
            }),
            (0, i.jsx)(eb.E, { variant: "body-xs/normal", color: "text-muted", children: U.intl.string(U.t.HYg2Hn) }),
        ],
    });
}
function e0(e) {
    let { upload: n, handleRemoveFile: t, singleFileInput: l } = e;
    return (0, i.jsxs)(
        "div",
        {
            className: u()(eZ.NJ, { [eZ.j1]: l }),
            children: [
                (0, i.jsx)(eB.J, { upload: n, size: l ? eF.L.XSMALL : eF.L.XXSMALL }),
                (0, i.jsx)(eb.E, {
                    variant: `body-${l ? "md" : "xs"}/medium`,
                    className: eZ.iW,
                    children: n.filename ?? U.intl.string(U.t.ZMirp0),
                }),
                (0, i.jsx)(ez.Ay, {
                    className: eZ.BX,
                    children: (0, i.jsx)(eD.A, {
                        className: eZ.XI,
                        tooltip: U.intl.string(U.t.N86XcP),
                        onClick: () => t(n.id),
                        dangerous: !0,
                        children: (0, i.jsx)(ek.TrashIcon, { size: "xs", color: "currentColor", className: eZ.gE }),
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
        [a, o] = s.useState(!1),
        c = (0, h.jc)();
    ei()(null != c, "FileUploadActionComponent must be used within a ComponentStateContextProvider");
    let m = c.channelId;
    ei()(null != m, "FileUploadActionComponent must be used inside a channel");
    let p = c.modal?.customId;
    ei()(null != p, "FileUploadActionComponent requires modalCustomId from context");
    let {
            allowedExtensions: x,
            typesFormattedString: f,
            validateFilenames: g,
            showInvalidFileTypeAlert: v,
        } = (0, eG.M1)(e.fileTypes),
        {
            uploadIds: C,
            setUploadIds: j,
            currentUploads: I,
            error: N,
        } = (function (e) {
            let n = (0, h.jc)();
            ei()(null != n, "useFileUploadComponentState must be used within a ComponentStateContextProvider");
            let t = n.channelId;
            ei()(null != t, "useFileUploadComponentState must be used inside a channel");
            let { state: l, executeStateUpdate: r, error: a } = n.useComponentState(e),
                i = s.useMemo(() => (l?.type === d.I5.FILE_UPLOAD ? l.uploadIds : []), [l]),
                o = e$.A.getUploads(t, eK.C.InteractionModal),
                u = s.useMemo(() => i.map((e) => o.find((n) => n.id === e)).filter((e) => null != e), [i, o]),
                c = s.useCallback((e) => r({ type: d.I5.FILE_UPLOAD, uploadIds: e }), [r]);
            return (
                s.useEffect(() => {
                    i.length > u.length && c(i.filter((e) => u.some((n) => n.id === e)));
                }, [i, u, c]),
                { uploadIds: i, setUploadIds: c, currentUploads: u, error: a }
            );
        })(e),
        y = (0, A.bG)([W.A], () => W.A.getBasicChannel(m));
    ei()(null != y, "FileUploadActionComponent requires a valid channel");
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
                    return (0, eU.openUploadError)({
                        title: U.intl.string(U.t.wOr6hB),
                        help: U.intl.formatToPlainString(U.t.dy6viJ, { maxValues: t }),
                    });
                if ((0, eX.fJ)({ files: e, guildId: y.guild_id, canDeferSizeChecks: !1 })) return (0, eq.V)(y, e);
                if (!g(e.map((e) => e.name))) return v();
                let l = e.map((e) => {
                    let t = (0, eu.so)(p),
                        l = { id: t, file: e, platform: eV.x.WEB, origin: n };
                    return (
                        eM.A.setFile({
                            channelId: m,
                            id: t,
                            file: l,
                            draftType: eK.C.InteractionModal,
                            allowOptimization: !1,
                        }),
                        t
                    );
                });
                j(C.concat(l));
            },
            [C, t, y, j, p, m, g, v],
        ),
        T = s.useCallback(
            (e) => {
                (e.preventDefault(), o(!1), S(Array.from(e.dataTransfer?.files ?? []), "drag_drop"));
            },
            [S],
        );
    function L(e) {
        null == m || (eM.A.remove(m, e, eK.C.InteractionModal), j(C.filter((n) => n !== e)));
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
        ? (0, i.jsx)(e0, { upload: I[0], handleRemoveFile: L, singleFileInput: !0 })
        : (0, i.jsxs)("div", {
              ref: r,
              className: u()(eZ.kL, { [eZ.Ke]: a, [eZ.z3]: null != N }),
              children: [
                  C.length >= t
                      ? (0, i.jsx)(eQ, {})
                      : (0, i.jsx)(eJ, {
                            dropping: a,
                            fileInputRef: l,
                            minValues: n,
                            maxValues: t,
                            types: f,
                            guildId: y.guild_id,
                        }),
                  I.length > 0 &&
                      (0, i.jsx)("div", {
                          className: eZ.aq,
                          children: I.map((e) => (0, i.jsx)(e0, { upload: e, handleRemoveFile: L }, e.id)),
                      }),
                  (0, i.jsx)(ew.A, {
                      ref: l,
                      onChange: function (e) {
                          (S(Array.from(e.currentTarget.files ?? []), "file_picker"), (e.currentTarget.value = ""));
                      },
                      multiple: t > 1,
                      filters: x.length > 0 ? [{ name: "", extensions: x }] : void 0,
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
S.h.subscribe("CONNECTION_OPEN", () => {
    e9 += 1;
});
var nn = t(386784),
    nt = t(69282),
    nl = t(657048),
    nr = t(290863);
function na(e) {
    let n = (0, h.jc)(),
        t = n?.channelId,
        l = W.A.getChannel(t),
        r = q.A.getGuild(l?.getGuildId()),
        a = (0, nn.A)(r?.id, 1e3),
        o = (0, e6.A)(r?.id);
    (0, A.bG)([Z.Ay], () => Z.Ay.getMemberVersion());
    let u = (function () {
            let [e] = s.useState(ne);
            return e;
        })(),
        c = s.useMemo(() => er(e.defaultValues, r?.id), [e.defaultValues, r]);
    return (0, i.jsx)(ep, {
        selectActionComponent: e,
        queryOptions: function (n) {
            let l = (function (e, n, t) {
                let { request: l = !0 } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
                    r = W.A.getChannel(t);
                if (null == r) return [];
                let a = e === d.I5.USER_SELECT || e === d.I5.MENTIONABLE_SELECT,
                    i = e === d.I5.ROLE_SELECT || e === d.I5.MENTIONABLE_SELECT,
                    { users: s, roles: o } = en.Ay.queryMentionResults({
                        query: n,
                        channel: r,
                        canMentionEveryone: !1,
                        canMentionHere: !1,
                        canMentionUsers: a,
                        canMentionRoles: i,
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
                return (0, i.jsx)(e5.eu, {
                    size: t ? e8._3.SIZE_16 : e8._3.SIZE_24,
                    src: l.getAvatarURL(r?.id, n),
                    status: t ? null : nr.A.getStatus(l.id),
                    "aria-hidden": !0,
                });
            }
            if (e?.type === z.iw.ROLE) {
                let t = null != r ? J.A.getRole(r.id, e.value) : void 0;
                if (null == t || null == r) return;
                let l = (0, e7.fm)(r, t) ? (0, nt.ox)(t, n) : null;
                return null != l
                    ? (0, i.jsx)(nl.A, { ...l })
                    : (0, i.jsx)(e2.ShieldUserIcon, {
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
                    (n = (0, i.jsx)(e3.A, {
                        className: ex.Tc,
                        usernameClass: ex.Xh,
                        discriminatorClass: ex.D2,
                        botClass: ex.Od,
                        user: t,
                        forceUsername: !0,
                    }));
            } else if (e.type === z.iw.ROLE) {
                let t = null != r ? J.A.getRole(r.id, e.value) : void 0,
                    l = null == t ? null : a?.[t.id];
                null != l &&
                    (n = (0, i.jsxs)("div", {
                        className: ex.Ly,
                        children: [
                            (0, i.jsx)(e4.UserIcon, { size: "sm", color: "currentColor", className: ex.jh }),
                            (0, i.jsx)("span", { className: ex.NT, children: l }),
                        ],
                    }));
            }
            return (0, i.jsxs)("span", {
                className: ex.Pf,
                children: [(0, i.jsx)("span", { className: ex.QK, children: e.label }), n],
            });
        },
        defaultValues: c,
        onClose: function () {
            (u.reset(), o.cancel());
        },
    });
}
var ni = t(771871),
    ns = t(43990),
    no = t(897132);
function nu(e) {
    let { type: n, options: t, required: l } = e,
        r = s.useMemo(() => t.find((e) => e.default)?.value, [t]),
        { state: a, executeStateUpdate: o } = (0, h.At)(e, null != r ? { type: n, value: r } : void 0),
        c = s.useMemo(() => (a?.type === n ? a.value : null), [a, n]),
        d = null != c,
        m = s.useMemo(() => t.map((e) => ({ name: e.label, value: e.value, desc: e.description })), [t]);
    function p(e) {
        o({ type: n, value: e });
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(ni.z, { options: m, value: c ?? "", onChange: p, required: l }),
            !l &&
                (0, i.jsx)("div", {
                    className: u()(no.H, { [no.d]: !d }),
                    "aria-hidden": !d,
                    children: (0, i.jsx)(ns.$, {
                        text: U.intl.string(U.t["5uAtZN"]),
                        variant: "secondary",
                        size: "sm",
                        onClick: () => p(null),
                    }),
                }),
        ],
    });
}
var nc = t(843282);
function nd(e) {
    let { emoji: n, label: t, description: l, isDisabled: r, isOffset: a } = e,
        s = u()(ed._A, { [ed.r9]: r, [ed.cY]: null == n && a });
    return (0, i.jsxs)("div", {
        className: ed.uK,
        children: [
            null != n
                ? (0, i.jsx)(y.A, { className: ed.Zg, emojiId: n.id, emojiName: n.name, animated: n.animated })
                : null,
            (0, i.jsxs)("div", {
                className: s,
                children: [
                    (0, i.jsx)("strong", { className: ed.Pf, children: t }),
                    null != l ? (0, i.jsx)("span", { className: ed.h_, children: l }) : null,
                ],
            }),
        ],
    });
}
function nm(e) {
    let { emoji: n, label: t } = e;
    return (0, i.jsx)("div", {
        className: ed.uK,
        children: (0, i.jsxs)("div", {
            className: u()(ed.Uq, ed.u9),
            children: [
                null != n
                    ? (0, i.jsx)(y.A, {
                          className: ed.Zg,
                          src: n.src,
                          emojiId: n.id,
                          emojiName: n.name,
                          animated: n.animated,
                      })
                    : null,
                (0, i.jsx)("span", { className: ed.oX, children: t }),
            ],
        }),
    });
}
function nh(e) {
    let { options: n } = e;
    return (0, i.jsx)("div", {
        className: ed.uK,
        children: (0, i.jsx)("div", {
            className: ed.Uq,
            children: n.map((e, n) =>
                (0, i.jsxs)(
                    "div",
                    {
                        className: ed.mK,
                        children: [
                            null != e.emoji
                                ? (0, i.jsx)(y.A, {
                                      className: ed.eh,
                                      src: e.emoji.src,
                                      emojiId: e.emoji.id,
                                      emojiName: e.emoji.name,
                                      animated: e.emoji.animated,
                                  })
                                : null,
                            (0, i.jsx)("span", { className: ed.Tc, children: e.label }, e.value),
                        ],
                    },
                    n,
                ),
            ),
        }),
    });
}
function np(e) {
    let { type: n, options: t, id: l, maxValues: r, disabled: a } = e,
        o = (0, eu.c7)(e),
        c = s.useMemo(() => t.filter((e) => e.default).map((e) => e.value), [t]),
        m = (0, h.jc)();
    ei()(null != m, "StringSelectActionComponent must be rendered inside a ComponentStateContext");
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
        [N, y] = s.useState(!1),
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
        N || (A.size === b.size && Array.from(b).every((e) => A.has(e))) || L();
    }, [N, A, b, L]);
    let R = (0, eu.Lr)(e, C ? "modal" : "message"),
        O = nc.lS;
    j ? (O = nc.M8) : R && (O = nc.$l);
    let _ = (0, nc.Ev)({ value: A, onChange: (e) => E(e), onSelectInteraction: O });
    return (0, i.jsxs)(s.Fragment, {
        children: [
            (0, i.jsx)("div", {
                className: ed.kL,
                children: (0, i.jsx)(nc.Pw, {
                    isProcessing: I,
                    isDisabled: a || f === z.BB.DISABLED || g,
                    className: u()(ed.Lt, { [ed.zE]: C }),
                    options: t.map((e) => ({ ...e, disabled: j && !A.has(e.value) && A.size === r })),
                    placeholder: o,
                    onClose: () => y(!1),
                    onOpen: () => y(!0),
                    maxVisibleItems: 5,
                    closeOnSelect: !j,
                    optionClassName: ed.MT,
                    renderOptionLabel: (e) =>
                        (0, i.jsx)(nd, { ...e, isDisabled: j && !A.has(e.value) && A.size === r, isOffset: T }),
                    renderOptionValue: (e) => (j ? (0, i.jsx)(nh, { options: e }) : (0, i.jsx)(nm, { ...e[0] })),
                    ..._,
                    "data-migration-pending": !0,
                }),
            }),
            null == v || C ? null : (0, i.jsx)(eo.S0, { ...(0, eo.PS)(v), className: ed.z3 }),
        ],
    });
}
var nx = t(95477),
    nf = t(103557),
    ng = t(321471),
    nv = t(969508),
    nC = t(565469);
function nj(e) {
    let n,
        { type: t, style: l, label: r, placeholder: a, minLength: o, maxLength: u, required: c, value: m } = e,
        [p, x] = s.useState(m ?? ""),
        { state: f, executeStateUpdate: g, error: v } = (0, h.At)(e, null != m ? { type: t, value: m } : void 0),
        C = (0, nv.FG)(e.id);
    s.useEffect(() => {
        f?.type === t && x(f.value);
    }, [t, f]);
    let j = {
        value: p,
        placeholder: a,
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
            n = (0, i.jsx)(nx.k, { ...j });
            break;
        case d.qz.PARAGRAPH:
            n = (0, i.jsx)(nf.f, { autosize: !0, ...j });
    }
    return null != r ? (0, i.jsx)(ng.e, { title: r, required: c, className: nC.k, error: v, children: n }) : n;
}
var nI = t(905394),
    nN = t(338717),
    ny = t(96782),
    nA = t(302031),
    nE = t(561323);
function nb(e) {
    let { file: n, name: t, size: l, spoiler: r } = e,
        a = s.useMemo(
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
        () => () => (0, i.jsx)(ny.zB, { mimeType: a, downloadURL: n.url, showDownload: !0, isVisualMediaType: !1 }),
        [n, a],
    );
    function p(e) {
        return (0, i.jsx)(nI.A, {
            className: u()({ [nE.V]: e }),
            url: n.url,
            fileName: t ?? U.intl.string(U.t.GnuJ5u),
            fileSize: l ?? 0,
            renderAdjacentContent: h,
        });
    }
    return (0, i.jsx)("div", {
        className: nE.O,
        children: r
            ? (0, i.jsx)(nA.Ay, {
                  type: nA.Ay.Types.ATTACHMENT,
                  reason: nN.Oc.SPOILER,
                  obscured: d,
                  onToggleObscurity: () => m((e) => !e),
                  children: (e) => p(e),
              })
            : p(!1),
    });
}
var nS = t(665260),
    nT = t(731068),
    nL = t(541041),
    nR = t(269849),
    nO = t(294520),
    n_ = t(448381),
    nP = t(866665),
    nk = t(251843),
    nM = t(891694),
    nw = t(853784);
function nU(e) {
    let n = s.useRef(null),
        t = e.media;
    if (t.loadingState === d.TD.LOADED_NOT_FOUND)
        return (0, i.jsx)(nP.m, {
            text: U.intl.string(U.t.UvDfMz),
            position: "bottom",
            align: "center",
            targetElementRef: n,
            children: (0, i.jsx)("div", {
                className: u()(e.className, nw.FN, { [nw.gS]: e.hiddenSpoilers }),
                style: { width: e.placeholderWidth, height: e.placeholderHeight },
                role: "img",
                children: (0, i.jsx)(nM.A, { ref: n, className: nw.i4 }),
            }),
        });
    let l = t.loadingState === d.TD.LOADING ? w.Rv1.LOADING : w.Rv1.ERROR;
    return (0, i.jsx)(nk._, {
        className: u()(e.className, { [nw.gS]: e.hiddenSpoilers }),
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
var nD = t(998218),
    nF = t(383055);
function nB(e) {
    let n = e.item.originalItem.media;
    return (0, i.jsx)(nU, {
        media: n,
        placeholderWidth: 350,
        placeholderHeight: 350,
        maxWidth: e.maxWidth,
        maxHeight: e.maxHeight,
        useFullWidth: e.useFullWidth,
        mediaLayoutType: e.mediaLayoutType,
    });
}
function nz(e) {
    let n = e.item.originalItem.media;
    return (0, nF.LL)({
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
function nG(e) {
    let n = e.item.originalItem.media,
        t = nD.A.toURLSafe(n.proxyUrl);
    return null == t
        ? null
        : (t.searchParams.append("format", "webp"),
          (0, nF.$o)({
              ...e,
              poster: t.toString(),
              alt: e.item.originalItem.description,
              src: n.proxyUrl,
              placeholder: n.placeholder,
              placeholderVersion: n.placeholderVersion,
              sourceMetadata: { message: e.message },
          }));
}
var nH = t(564107),
    nV = t(349878),
    nK = t(644447);
function nY(e) {
    let { message: n } = (0, h.jc)(),
        t = (0, A.bG)([W.A], () => W.A.getChannel(n?.channel_id)),
        {
            shouldHideMediaOptions: l,
            enabledContentHarmTypeFlags: r,
            gifAutoPlay: a,
            getGifFavButton: s,
            getOnMediaItemContextMenu: o,
        } = (0, nH.X)();
    if (null == n || null == t) return null;
    let u = e.items.map((e) => (0, nL.FX)(e.media, n)).filter((e) => "INVALID" !== e.type),
        {
            srcToOnClickOverride: c,
            srcToHandlePreloadImage: d,
            srcToSeekOverride: m,
        } = u.length > 1
            ? (0, nR.o)(u, { shouldHideMediaOptions: l, enabledContentHarmTypeFlags: r }, "Media Mosaic")
            : { srcToOnClickOverride: {}, srcToHandlePreloadImage: {}, srcToSeekOverride: {} };
    function p(e, t) {
        let l = e.originalItem;
        return (0, nO.tt)(l.media, t, l.spoiler, n?.author.bot ?? !1);
    }
    let x = e.items.map((e, t) => {
        let l = e.media,
            r = o?.(l),
            i = {
                message: n,
                item: {
                    uniqueId: `${l.proxyUrl}--${t}`,
                    originalItem: e,
                    type: (0, n_.wz)(l),
                    downloadUrl: l.url,
                    height: l.height,
                    width: l.width,
                    spoiler: e.spoiler,
                    contentType: l.contentType,
                    srcIsAnimated: (0, nS.Lt)(l.flags, nT.e5.IS_ANIMATED),
                },
                onContextMenu: r,
                autoPlayGif: a,
                getObscureReason: p,
                renderImageComponent: nz,
                renderVideoComponent: nG,
                renderVisualPlaceholderComponent: nB,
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
        return (u in c && ((i.onClick = c[u]), (i.handlePreloadImage = d[u]), (i.onSeekRequest = m[u])), i);
    });
    return (0, i.jsx)("div", {
        children: (0, i.jsx)(nV.A, { items: x, isInAppComponentsV2: !0, hideClipMessageNotice: !0 }),
    });
}
var nW = t(210716);
function nq(e) {
    let { divider: n, spacing: t } = e;
    return (0, i.jsx)("div", { className: u()({ [nW.f]: t === d.C8.LARGE, [nW.y]: n }) });
}
var nX = t(46054),
    n$ = t(354777),
    nZ = t(204255);
let nJ = {
        SIZE: { default: void 0, reduced: nZ.k2 },
        COLOR: { default: void 0, muted: nZ.JF },
        WEIGHT: { default: void 0, reduced: nZ.Xj },
    },
    nQ = s.createContext({ className: void 0, size: "default", color: "default", weight: "default" });
function n0() {
    return s.useContext(nQ);
}
function n1(e) {
    let { children: n, size: t, color: l, weight: r } = e,
        a = n0(),
        o = s.useMemo(() => {
            let e = { className: void 0, size: t ?? a.size, color: l ?? a.color, weight: r ?? a.weight },
                n = u()(nJ.SIZE[e.size], nJ.COLOR[e.color], nJ.WEIGHT[e.weight]);
            return ("" !== n && (e.className = u()(nZ.zr, n)), e);
        }, [t, l, r, a]);
    return (0, i.jsx)(nQ.Provider, { value: o, children: n });
}
let n5 = { allowList: !0, allowHeading: !0, allowLinks: !0, allowGameMentions: !0, previewLinkTarget: !0 };
var n8 = t(738262),
    n2 = t(165648);
function n4(e) {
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
                              ? (0, n$.ko)(n.message, n5)
                              : (0, n$.Le)({ channelId: n.channelId, renderOptions: n5 })),
                      nX.A.parse(t, !0, e));
            }, [t, n])),
        a = n0();
    return (0, i.jsx)("div", { className: u()(l, n2.PT, n8.T, a.className), children: r });
}
var n3 = t(838541),
    n7 = t(292151);
function n6(e) {
    let { media: n, spoiler: t, description: l, size: r } = e,
        a = (function (e, n) {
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
        o = u()(n7.Dg, { [n7.Y]: 60 === a, [n7.EX]: 40 === a }),
        c = (0, n_.wz)(n),
        m = (0, nS.Lt)(n.flags, nT.e5.IS_ANIMATED),
        { gifAutoPlay: h } = (0, nH.X)(),
        [x, f] = s.useState(t),
        [g, v] = s.useState(t);
    function C(e) {
        return "IMAGE" !== c
            ? (0, i.jsx)(nU, {
                  className: o,
                  media: n,
                  placeholderWidth: a,
                  placeholderHeight: a,
                  maxWidth: a,
                  maxHeight: a,
                  hiddenSpoilers: e,
              })
            : (0, i.jsx)(nF.LL, {
                  containerClassName: u()(o, { [n7.rP]: e }),
                  imageClassName: n7._8,
                  src: n.proxyUrl,
                  alt: l,
                  original: n.url,
                  placeholder: n.placeholder,
                  placeholderVersion: n.placeholderVersion,
                  width: n.width ?? 0,
                  height: n.height ?? 0,
                  hiddenSpoilers: e,
                  maxWidth: 2 * a,
                  maxHeight: 2 * a,
                  minWidth: a,
                  minHeight: a,
                  autoPlay: h && !e,
                  mediaLayoutType: n3.d.MOSAIC,
                  reducedSizeAltTextButton: !0,
                  srcIsAnimated: m,
              });
    }
    return (
        t !== x && (f(t), v(t)),
        t
            ? (0, i.jsx)(nA.Ay, {
                  type: nA.Ay.Types.ATTACHMENT,
                  reason: nN.Oc.SPOILER,
                  obscured: g,
                  onToggleObscurity: () => v((e) => !e),
                  children: (e) => C(e),
              })
            : C(!1)
    );
}
var n9 = t(868281);
function te() {
    return (0, i.jsx)("div", {
        className: n9.k,
        children: (0, i.jsx)(eb.E, {
            variant: "body-sm/medium",
            color: "text-subtle",
            children: U.intl.string(U.t.zksHZO),
        }),
    });
}
var tn = t(142617),
    tt = t(323692),
    tl = t(617390);
t(321073);
var tr = t(602853),
    ta = t(534890),
    ti = t(831544),
    ts = t(460905),
    to = t(109112),
    tu = t(664121),
    tc = t(534514),
    td = t(252307),
    tm = t(989238),
    th = t(7584),
    tp = t(682163),
    tx = t(486020),
    tf = t(298533),
    tg = t(239895);
function tv(e) {
    let { checkpointData: n } = e,
        {
            cardId: t,
            numMessagesSent: l = 0,
            totalVoiceMinutes: r = 0,
            numEmojisSent: a = 0,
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
        }).format(a),
        x = (0, tm.oO)(r),
        f = (0, tm.OW)(t),
        g = td.f[t],
        v = (0, tr.r)(g.primaryColor).hex(),
        C = (0, tr.r)(g.secondaryColor).hex({ opacity: 0.2 }),
        j = (0, A.bG)([q.A], () => q.A.getGuild(c?.guildId)),
        I = new Intl.NumberFormat(U.intl.currentLocale, { notation: "compact", compactDisplay: "short" }),
        N = (0, tm._V)(m ?? 0),
        E = (0, s.useMemo)(() => {
            let e = [];
            e.push("/assets/390e5e747351159f.svg");
            for (let n = 0; n < 8; n++) e.push("/assets/3a6b11549118d705.svg");
            return (e.push("/assets/db1951f89e12e0e3.svg"), e);
        }, []);
    return (0, i.jsxs)("div", {
        className: tg.kL,
        style: { backgroundColor: v },
        children: [
            (0, i.jsxs)("div", {
                className: tg.Nr,
                children: [
                    (0, i.jsx)("img", { src: f, alt: "", className: tg.LY, style: { backgroundColor: v } }),
                    (0, i.jsxs)("div", {
                        className: tg.M1,
                        children: [
                            (0, i.jsxs)("div", {
                                className: tg.dJ,
                                children: [
                                    (0, i.jsx)(ta.ChatIcon, { color: e_.A.colors.BLACK, size: "xs" }),
                                    (0, i.jsx)(eb.E, { variant: "body-sm/medium", className: tg.KA, children: h }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: tg.dJ,
                                children: [
                                    (0, i.jsx)(ti.MicrophoneIcon, { color: e_.A.colors.BLACK, size: "xs" }),
                                    (0, i.jsx)(eb.E, { variant: "body-sm/medium", className: tg.KA, children: x }),
                                ],
                            }),
                            (0, i.jsxs)("div", {
                                className: tg.dJ,
                                children: [
                                    (0, i.jsx)(ts.ReactionIcon, { color: e_.A.colors.BLACK, size: "xs" }),
                                    (0, i.jsx)(eb.E, { variant: "body-sm/medium", className: tg.KA, children: p }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: tg.dJ,
                                children:
                                    null == o
                                        ? (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)(to.UnknownGameIcon, {
                                                      color: e_.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/medium",
                                                      className: tg.KA,
                                                      children: U.intl.string(tf.default["fn+gnp"]),
                                                  }),
                                              ],
                                          })
                                        : (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)(y.A, {
                                                      emojiId: o.emojiId,
                                                      emojiName: o.emojiName,
                                                      className: tg.iY,
                                                  }),
                                                  (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/medium",
                                                      className: tg.KA,
                                                      children:
                                                          null == o.emojiId
                                                              ? th.Ay.convertSurrogateToName(o.emojiName)
                                                              : `:${o.emojiName}:`,
                                                  }),
                                              ],
                                          }),
                            }),
                            (0, i.jsx)("div", {
                                className: tg.dJ,
                                children:
                                    null == u
                                        ? (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)(to.UnknownGameIcon, {
                                                      color: e_.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/medium",
                                                      className: tg.KA,
                                                      children: U.intl.string(tf.default["26V/4h"]),
                                                  }),
                                              ],
                                          })
                                        : (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)("img", {
                                                      src: tx.Ay.getApplicationIconURL({
                                                          id: u.applicationId,
                                                          icon: u.applicationImageId,
                                                      }),
                                                      alt: "",
                                                      className: tg.iY,
                                                  }),
                                                  (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/medium",
                                                      className: tg.KA,
                                                      children: u.applicationName,
                                                  }),
                                              ],
                                          }),
                            }),
                            (0, i.jsx)("div", {
                                className: tg.dJ,
                                children:
                                    null == c
                                        ? (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  (0, i.jsx)(to.UnknownGameIcon, {
                                                      color: e_.A.colors.BLACK,
                                                      size: "xs",
                                                  }),
                                                  (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/medium",
                                                      className: tg.KA,
                                                      children: U.intl.string(tf.default.eoLmk1),
                                                  }),
                                              ],
                                          })
                                        : (0, i.jsxs)(i.Fragment, {
                                              children: [
                                                  null != j
                                                      ? (0, i.jsx)(tp.Ay, {
                                                            guild: j,
                                                            size: tp.Ay.Sizes.SMOL,
                                                            className: tg.iY,
                                                        })
                                                      : (0, i.jsx)(tu.ServerIcon, {
                                                            color: e_.A.colors.BLACK,
                                                            size: "xs",
                                                        }),
                                                  (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/medium",
                                                      className: tg.KA,
                                                      children: c.guildName,
                                                  }),
                                              ],
                                          }),
                            }),
                        ],
                    }),
                ],
            }),
            (0, i.jsx)("div", {
                className: tg.qr,
                style: { backgroundColor: C },
                children: (0, i.jsx)(tc.D, {
                    variant: "display-sm",
                    className: tg.DD,
                    children: U.intl.string(tf.default["CdU/PF"]),
                }),
            }),
            (0, i.jsxs)("div", {
                className: tg.hC,
                style: { backgroundColor: v },
                children: [
                    (0, i.jsx)("div", {
                        className: tg.TO,
                        children: E.map((e, n) =>
                            (0, i.jsx)(
                                "img",
                                { className: tg.mG, src: e, width: 4, alt: "", style: { opacity: n >= N ? 0.3 : 1 } },
                                n,
                            ),
                        ),
                    }),
                    (0, i.jsxs)("div", {
                        className: tg.JA,
                        children: [
                            (0, i.jsx)(eb.E, { variant: "body-xs/normal", className: tg.KA, children: "LVL" }),
                            (0, i.jsx)(eb.E, {
                                variant: "body-xs/semibold",
                                className: tg.KA,
                                children: I.format(d ?? 0),
                            }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
var tC = t(878358),
    tj = t(532294);
function tI(e) {
    let { checkpointData: n } = e,
        t = (0, h.jc)()?.message,
        l = (0, tn.Hd)("CheckpointCardDisplayComponent"),
        r =
            null != t
                ? () =>
                      (async function (e) {
                          let { message: n, authorId: t } = e;
                          (0, tn.w)("onTapCheckpointCard") &&
                              ((0, tl.Jt)(t, W.A.getChannel(n.channel_id)), await (0, tt.D)("message_component"));
                      })({ message: t, authorId: t.author.id })
                : void 0;
    switch (n.version) {
        case tj.wk.V2025:
            return (0, i.jsx)(tv, { checkpointData: n });
        case tj.wk.V2026:
            if (!l) return (0, i.jsx)(te, {});
            return (0, i.jsx)(tC.A, { checkpointData: n, onCTAClick: r });
        default:
            return (0, i.jsx)(te, {});
    }
}
var tN = t(681154);
class ty extends s.PureComponent {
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
var tA = t(211401),
    tE = t(500049),
    tb = t(429913),
    tS = t(355622),
    tT = t(583846),
    tL = t(487887),
    tR = t(52133),
    tO = t(803306),
    t_ = t(949744),
    tP = t(808380),
    tk = t(409626),
    tM = t(692969),
    tw = t(424994),
    tU = (((a = {})[(a.EMBED = 1)] = "EMBED"), a);
let tD = { [tP.Y.XBOX]: tw.a4.XBOX, [tP.Y.PLAYSTATION]: tw.a4.PLAYSTATION },
    tF = { [tU.EMBED]: tk.GameProfileSources.Embed };
function tB(e) {
    let n,
        t,
        { entry: l, location: r, baseEntryData: a } = e,
        i = (0, tb.h)(l.extra.application_id),
        s = i?.getIconURL(tL.iu.LARGE),
        o = l.extra.game_name;
    if (null != l.extra.platform) {
        let e = tD[l.extra.platform];
        null != e && (n = { type: e });
    }
    t =
        l.content_type === tN.ContentInventoryEntryType.PLAYED_GAME && (0, tT.JM)(l) && !(0, tT.I5)(l)
            ? U.t.vPg1JT
            : U.t.rPqqts;
    let u = tF[r],
        c = {
            onClick: (0, tM.A)({
                location: u,
                applicationId: l.extra.application_id,
                source: u,
                trackEntryPointImpression: !0,
                sourceUserId: l.author_id,
            }),
            ariaDescription: U.intl.formatToPlainString(U.t["9sZWVp"], { gameName: o }),
        };
    return {
        ...a,
        thumbnailUrl: s,
        title: o,
        titleClickable: c,
        thumbnailClickable: c,
        userDescription: t,
        providerIconProps: n,
    };
}
var tz = t(205327),
    tG = t(261020),
    tH = t(272984),
    tV = t(913659);
let tK = s.createContext(void 0);
function tY(e, n) {
    return s.useMemo(() => ({ parsedEntry: e, location: n }), [e, n]);
}
function tW(e) {
    let { entry: n, ...t } = e,
        l = {
            baseEntryData: (function (e) {
                let { entry: n, channel: t } = e,
                    l = s.useRef([]);
                return (
                    s.useEffect(() => {
                        (0, tR.v)(l.current, n.participants) ||
                            ((l.current = n.participants),
                            n.participants
                                .filter((e) => null == ee.default.getUser(e))
                                .forEach((e) => {
                                    null == t.guild_id ? (0, tO.wz)(e) : t_.A.requestMember(t.guild_id, e);
                                }));
                    }, [n, t.guild_id]),
                    {}
                );
            })({ entry: n, channel: t.channel }),
            ...t,
        };
    switch (n.content_type) {
        case tN.ContentInventoryEntryType.TOP_ARTIST:
            return (0, i.jsx)(t$, { entry: n, ...l });
        case tN.ContentInventoryEntryType.TOP_GAME:
            return (0, i.jsx)(tZ, { entry: n, ...l });
        case tN.ContentInventoryEntryType.PLAYED_GAME:
            return (0, i.jsx)(tJ, { entry: n, ...l });
        case tN.ContentInventoryEntryType.WATCHED_MEDIA:
            return (0, i.jsx)(tQ, { entry: n, ...l });
        case tN.ContentInventoryEntryType.LISTENED_SESSION:
            return (0, i.jsx)(t0, { entry: n, ...l });
        case tN.ContentInventoryEntryType.LAUNCHED_ACTIVITY:
            return (0, i.jsx)(tX, { entry: n, ...l });
        default:
            throw Error(`Unsupported content type: ${n.content_type}`);
    }
}
function tq(e) {
    let { errorFallback: n, ...t } = e;
    return (0, i.jsx)(ty, { fallback: n, children: (0, i.jsx)(tW, { ...t }) });
}
function tX(e) {
    let { entry: n, children: t, ...l } = e,
        r = tY(
            (function (e) {
                let { entry: n } = e,
                    t = (0, tb.h)(n.extra.application_id),
                    l = t?.getIconURL(tL.iu.LARGE),
                    r = n.extra.activity_name,
                    a = (0, tT.Hd)(n) ? U.t.vPg1JT : U.t.rPqqts,
                    i = {
                        onClick: function () {
                            tA.R(tE.s4.TEXT, tS.oU.NORMAL, { applicationId: n.extra.application_id });
                        },
                        ariaDescription: U.intl.formatToPlainString(U.t.NTHttN, { title: r }),
                    };
                return { thumbnailUrl: l, title: r, titleClickable: i, thumbnailClickable: i, userDescription: a };
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, i.jsx)(tK.Provider, { value: r, children: t });
}
function t$(e) {
    let { entry: n, children: t, ...l } = e,
        r = tY(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    { provider: r, image_url: a } = t.extra.media,
                    i = t.extra.artist.name,
                    s = {
                        onClick: () => (0, tG.n)(tH.M0.ALBUM, t.extra.media.external_parent_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, {
                            itemName: t.extra.media.parent_title,
                        }),
                    },
                    o = {
                        onClick: () => (0, tG.n)(tH.M0.ARTIST, t.extra.artist.external_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, { itemName: i }),
                    };
                return (
                    r === tz.X.SPOTIFY && (n = { type: tw.a4.SPOTIFY }),
                    {
                        ...l,
                        title: i,
                        thumbnailUrl: a,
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
    return (0, i.jsx)(tK.Provider, { value: r, children: t });
}
function tZ(e) {
    let { entry: n, children: t, ...l } = e,
        r = tY(tB({ entry: n, ...l }), l.location);
    return (0, i.jsx)(tK.Provider, { value: r, children: t });
}
function tJ(e) {
    let { entry: n, children: t, ...l } = e,
        r = tY(tB({ entry: n, ...l }), l.location);
    return (0, i.jsx)(tK.Provider, { value: r, children: t });
}
function tQ(e) {
    let { entry: n, children: t, ...l } = e,
        r = tY(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    r = (0, tb.h)(t.extra.application_id),
                    a = r?.getIconURL(128),
                    i = (0, tV.uD)(t.extra.application_id, t.extra.media_assets_large_image, [
                        tL.iu.LARGE,
                        tL.iu.LARGE,
                    ]),
                    o = t.extra.media_title,
                    u = t.extra.media_subtitle,
                    c = (0, tT.Hd)(t) ? U.t["LH+Z3y"] : U.t.YuKgml,
                    d = { type: tw.a4.CRUNCHYROLL },
                    m = s.useMemo(() => {
                        if (null == t.extra.url) return;
                        let e = nD.A.safeParseWithQuery(t.extra.url);
                        if (null != e && null != e.protocol && null != e.hostname) return e;
                    }, [t.extra.url]);
                return (
                    null != m &&
                        (n = {
                            href: nD.A.format(m),
                            ariaDescription: U.intl.formatToPlainString(U.t.aFFQ3g, { title: o }),
                        }),
                    {
                        ...l,
                        thumbnailUrl: i ?? a,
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
    return (0, i.jsx)(tK.Provider, { value: r, children: t });
}
function t0(e) {
    let { entry: n, children: t, ...l } = e,
        r = tY(
            (function (e) {
                let n,
                    { entry: t, baseEntryData: l } = e,
                    r = t.extra.entries[0].media,
                    a = r.artists[0],
                    { title: i, provider: s, image_url: o } = r,
                    u = a.name,
                    c = {
                        onClick: () => (0, tG.n)(tH.M0.TRACK, r.external_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, { itemName: i }),
                    },
                    d = {
                        onClick: () => (0, tG.n)(tH.M0.ARTIST, a.external_id),
                        ariaDescription: U.intl.formatToPlainString(U.t.xTsar2, { itemName: u }),
                    };
                return (
                    s === tz.X.SPOTIFY && (n = { type: tw.a4.SPOTIFY }),
                    {
                        ...l,
                        title: i,
                        subtitle: u,
                        thumbnailUrl: o,
                        titleClickable: c,
                        subtitleClickable: d,
                        thumbnailClickable: c,
                        userDescription: U.t.CcVI1T,
                        providerIconProps: n,
                    }
                );
            })({ entry: n, ...l }),
            l.location,
        );
    return (0, i.jsx)(tK.Provider, { value: r, children: t });
}
var t1 = t(28863),
    t5 = t(531142),
    t8 = t(821609),
    t2 = t(696986),
    t4 = t(342952),
    t3 = t(576757),
    t7 = t(291594),
    t6 = t(22869),
    t9 = t(959),
    le = t(968544);
function ln(e) {
    let { entry: n, channel: t, className: l } = e,
        r = s.useRef(null),
        a = s.useRef(null),
        {
            displayParticipants: o,
            participant1: c,
            participant2: d,
            numOtherParticipants: m,
            orderedParticipants: h,
        } = (0, t3.A)(n),
        p = [c, d];
    return (0, i.jsxs)("div", {
        className: u()(le.kL, l),
        children: [
            o.length > 0
                ? (0, i.jsxs)(i.Fragment, {
                      children: [
                          (0, i.jsx)(t9.A, {
                              targetElementRef: r,
                              participants: h,
                              channel: t,
                              children: (e) =>
                                  (0, i.jsx)(eE.D, {
                                      innerRef: r,
                                      className: le.vk,
                                      ...e,
                                      children: (0, i.jsx)(t4.A, {
                                          maxUsers: 3,
                                          users: o,
                                          size: e8._3.SIZE_20,
                                          hideOverflowCount: !0,
                                          disableUsernameTooltip: !0,
                                      }),
                                  }),
                          }),
                          (0, i.jsx)(t2.h, { size: 6, horizontal: !0 }),
                      ],
                  })
                : null,
            (0, i.jsx)(tc.D, {
                variant: "body-sm/semibold",
                color: "text-subtle",
                className: u()(le.IY, le.Io),
                scaleFontToUserSetting: !0,
                children: U.intl.format(U.t.rH95Gu, {
                    user0: el.Ay.getName(t.guild_id, t.id, p[0]),
                    user1: el.Ay.getName(t.guild_id, t.id, p[1]),
                    countOthers: m,
                    name0Hook: (e, n) => (0, i.jsx)(t6.A, { text: e, user: p[0], channel: t }, n),
                    name1Hook: (e, n) => (0, i.jsx)(t6.A, { text: e, user: p[1], channel: t }, n),
                    countOthersHook: (e, n) =>
                        (0, i.jsx)(
                            t9.A,
                            {
                                targetElementRef: a,
                                participants: h,
                                channel: t,
                                children: (n) =>
                                    (0, i.jsx)(t7.A, {
                                        ...n,
                                        tag: "span",
                                        children: (0, i.jsx)(eb.E, {
                                            ref: a,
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
var lt = t(263577),
    ll = t(347306),
    lr = t(790381),
    la = t(266080),
    li = t(121090),
    ls = t(18282);
let lo = {
        [tw.a4.SPOTIFY]: li.A,
        [tw.a4.CRUNCHYROLL]: ll.CrunchyrollNeutralIcon,
        [tw.a4.XBOX]: la.A,
        [tw.a4.PLAYSTATION]: lr.A,
    },
    lu = {
        [tw.a4.SPOTIFY]: () => U.intl.string(U.t["0ZB/XE"]),
        [tw.a4.CRUNCHYROLL]: () => U.intl.string(U.t.jdJYXw),
        [tw.a4.XBOX]: () => U.intl.string(U.t.Nfvo72),
        [tw.a4.PLAYSTATION]: () => U.intl.string(U.t.fFl4jo),
    };
function lc(e) {
    let { type: n, "aria-label": t, ...l } = e,
        r = lo[n];
    if (null == r) return null;
    let a = t ?? lu[n]?.();
    return (0, i.jsx)(ls.A, { Icon: r, ...l, "aria-label": a });
}
var ld = t(823545),
    lm = t(506326),
    lh = t(915089),
    lp = t(818348),
    lx = t(167848),
    lf = t(154342);
function lg(e) {
    let { className: n, clickableClassName: t, clickable: l, children: r } = e,
        a = (0, lh.GV)();
    if (null != l && "href" in l) {
        let { ariaDescription: e, href: s } = l;
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(c.A, { id: a, children: e }),
                (0, i.jsx)(t1.Anchor, { className: u()(n, t), href: s, "aria-describedby": a, children: r }),
            ],
        });
    }
    let { onClick: s, ariaDescription: o } = l ?? {};
    return (0, i.jsxs)(t5.g.Provider, {
        value: null == s,
        children: [
            null != s && null != o && (0, i.jsx)(c.A, { id: a, children: o }),
            (0, i.jsx)(eE.D, {
                onClick: s,
                "aria-describedby": null == s ? void 0 : a,
                className: u()(n, null != s && t),
                children: r,
            }),
        ],
    });
}
function lv(e) {
    let { clickable: n, ...t } = e;
    return (0, i.jsx)(lg, { ...t, clickable: { ...n, ariaDescription: "" }, clickableClassName: lf.v });
}
function lC(e) {
    let {
            entry: n,
            channel: t,
            title: l,
            subtitle: r,
            thumbnailUrl: a,
            titleClickable: s,
            subtitleClickable: o,
            thumbnailClickable: c,
            providerIconProps: d,
            style: m = {},
        } = e,
        h = (0, lh.GV)(),
        { primaryColor: p, secondaryColor: x } = (0, ld.A)(a);
    return (
        null != a && (m.background = `linear-gradient(45deg, ${p}, ${x})`),
        (0, i.jsx)(t8.N, {
            theme: lp.NJ.DARK,
            disableAdaptiveTheme: !0,
            children: (e) =>
                (0, i.jsxs)("figure", {
                    "aria-roledescription": U.intl.string(U.t.zFfUhF),
                    "aria-labelledby": h,
                    className: u()(lx.kL, e),
                    style: m,
                    children: [
                        (0, i.jsx)(lg, {
                            className: lx.iT,
                            clickableClassName: lx.vk,
                            clickable: c,
                            children: (0, i.jsx)(lt.V, { src: a, constrain: "width", size: 64, "aria-hidden": !0 }),
                        }),
                        (0, i.jsxs)("div", {
                            className: lx.op,
                            children: [
                                (0, i.jsx)(ln, { channel: t, entry: n, className: lx.VV }),
                                (0, i.jsx)(t2.h, { size: 2 }),
                                (0, i.jsx)(lv, {
                                    clickable: s,
                                    className: lx.sd,
                                    children: (0, i.jsx)(tc.D, {
                                        id: h,
                                        variant: "heading-sm/medium",
                                        lineClamp: 1,
                                        className: u()(lx.ek, lx.IY),
                                        scaleFontToUserSetting: !0,
                                        children: l,
                                    }),
                                }),
                                null != r
                                    ? (0, i.jsxs)(i.Fragment, {
                                          children: [
                                              (0, i.jsx)(t2.h, { size: 2 }),
                                              (0, i.jsx)(lv, {
                                                  clickable: o,
                                                  className: lx.sd,
                                                  children: (0, i.jsx)(eb.E, {
                                                      variant: "body-sm/normal",
                                                      className: u()(lx.c1, lx.IY),
                                                      lineClamp: 1,
                                                      scaleFontToUserSetting: !0,
                                                      children: r,
                                                  }),
                                              }),
                                          ],
                                      })
                                    : null,
                                (0, i.jsx)(lm.iT, { className: lx.jp, entry: n, location: lm.N5.EMBED }),
                            ],
                        }),
                        (0, i.jsx)("div", { className: lx.Y, children: null != d ? (0, i.jsx)(lc, { ...d }) : null }),
                    ],
                }),
        })
    );
}
function lj(e) {
    let n,
        { contentInventoryEntry: t, channel: l } = e,
        { parsedEntry: r } =
            ((n = s.useContext(tK)),
            ei()(null != n, "useEntryDataContext must be used within a EntryDataContextProvider"),
            n);
    return (0, i.jsx)(lC, { ...r, entry: t, channel: l });
}
function lI(e) {
    let n = (0, h.jc)();
    ei()(
        null != n,
        "Component context is not defined. Did you forget to wrap your component in a ComponentStateContextProvider?",
    );
    let { channelId: t } = n,
        l = (0, A.bG)([W.A], () => W.A.getChannel(t));
    return (
        ei()(null != l, "channel must be defined"),
        (0, i.jsx)(tq, {
            location: tU.EMBED,
            entry: e.contentInventoryEntry,
            channel: l,
            errorFallback: null,
            children: (0, i.jsx)(lj, { ...e, channel: l }),
        })
    );
}
var lN = t(689592);
function ly(e) {
    let { components: n, renderComponents: t } = e,
        { message: l } = (0, h.jc)();
    return null == n || 0 === n.length
        ? null
        : (0, i.jsxs)("div", {
              className: lN.kL,
              children: [
                  (0, i.jsx)("div", { className: lN.Y_, children: t(n) }),
                  null != l ? (0, i.jsx)(eo.Ay, { className: lN.z3, message: l, component: e }) : null,
              ],
          });
}
var lA = t(647364),
    lE = t(51340),
    lb = t(715482),
    lS = t(928903),
    lT = t(559106),
    lL = t(331322),
    lR = t(770178);
let lO = s.createContext(!1);
function l_(e) {
    let { children: n } = e;
    return (0, i.jsx)(lO.Provider, { value: !0, children: n });
}
var lP = t(31046);
function lk(e) {
    let { items: n, renderComponents: t } = e,
        l = s.useContext(lO),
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
        : (0, i.jsx)(lA.Tw, {
              allowsMultipleExpanded: !0,
              defaultExpandedKeys: r,
              className: u()(lP.qv, { [lP.Bc]: l, [lP.gI]: !l }),
              children: n.map((e, n) => (0, i.jsx)(lM, { id: String(n), item: e, renderComponents: t }, n)),
          });
}
function lM(e) {
    let { id: n, item: t, renderComponents: l } = e,
        r = s.useId(),
        a = `${r}-panel`,
        o = s.useRef(null),
        c = (0, lS.O)(),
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
                                { top: a, bottom: i } = n.padding,
                                s = l.bottom - i,
                                o = r.bottom - s;
                            if (o <= 0) return;
                            let u = Math.min(o, Math.max(0, r.top - l.top - (a + 16)));
                            u > 0 && t.scrollBy({ top: u, behavior: "smooth" });
                        })(o.current, c));
            },
            [c],
        );
    return (0, i.jsx)(lA.EN, {
        ref: o,
        id: n,
        className: lP.kl,
        children: (e) => {
            let { isExpanded: n } = e;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(lT.vN, {
                        children: (0, i.jsxs)(lE.$, {
                            slot: "trigger",
                            id: r,
                            "aria-controls": a,
                            className: lP.hZ,
                            children: [
                                (0, i.jsxs)(lL.B, {
                                    gap: 0,
                                    className: lP.GA,
                                    children: [
                                        (0, i.jsx)(eb.E, {
                                            color: "text-default",
                                            variant: "body-sm/medium",
                                            lineClamp: 1,
                                            children: t.label,
                                        }),
                                        null != t.description &&
                                            (0, i.jsx)(eb.E, {
                                                color: "text-muted",
                                                variant: "body-xs/normal",
                                                lineClamp: 2,
                                                children: t.description,
                                            }),
                                    ],
                                }),
                                (0, i.jsx)(lb.ChevronLargeDownIcon, {
                                    className: u()(lP.ai, { [lP.d8]: !n }),
                                    color: e_.A.colors.ICON_STRONG,
                                    size: "sm",
                                }),
                            ],
                        }),
                    }),
                    (0, i.jsx)(lw, {
                        id: a,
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
function lw(e) {
    let { id: n, triggerId: t, isExpanded: l, onTransitionStart: r, onTransitionEnd: a, children: o } = e,
        u = s.useRef(null),
        c = s.useRef(null),
        d = (function (e, n, t, l) {
            let [r, a] = s.useState(void 0),
                i = s.useRef(!0),
                o = s.useCallback(() => {
                    null != n.current && a(n.current.scrollHeight);
                }, [n]);
            (0, lR.g)(n, o, [], { fireOnMount: !0 });
            let u = s.useRef(l.onTransitionStart),
                c = s.useRef(l.onTransitionEnd);
            return (
                s.useEffect(() => {
                    ((u.current = l.onTransitionStart), (c.current = l.onTransitionEnd));
                }),
                s.useLayoutEffect(() => {
                    if (i.current) {
                        ((i.current = !1), t || o());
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
                        a = getComputedStyle(n);
                    if (a.transitionProperty.includes("height") && parseFloat(a.transitionDuration) > 0) {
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
        })(u, c, l, { onTransitionStart: r, onTransitionEnd: a });
    return (0, i.jsx)("div", {
        ref: u,
        id: n,
        role: "group",
        "aria-labelledby": t,
        inert: !l || void 0,
        className: lP.nd,
        style: { "--__panel-height": l ? (null != d ? `${d}px` : "auto") : "0px" },
        children: (0, i.jsx)("div", { ref: c, className: lP.SV, children: o }),
    });
}
var lU = t(796951);
function lD(e) {
    let { components: n, accentColor: t, spoiler: l, renderComponents: r } = e,
        [a, o] = s.useState(l),
        [c, d] = s.useState(l);
    function m(e) {
        return (0, i.jsx)(p.O7.AutoMeasuredNestedContainer, {
            children: (l) =>
                (0, i.jsx)("div", {
                    ref: l,
                    className: u()(lU.kL, { [lU.dK]: e, [lU._7]: null != t }),
                    style: { "--__accent-color": null != t ? (0, eI.$k)(t, !0) : void 0 },
                    children: (0, i.jsx)(l_, { children: (0, i.jsx)(n1, { size: "reduced", children: r(n) }) }),
                }),
        });
    }
    return (l !== a && (o(l), d(l)), null == n || 0 === n.length)
        ? null
        : l
          ? (0, i.jsx)(nA.Ay, {
                type: nA.Ay.Types.ATTACHMENT,
                reason: nN.Oc.SPOILER,
                obscured: c,
                onToggleObscurity: () => d((e) => !e),
                children: (e) => m(e),
            })
          : m(!1);
}
var lF = t(244367),
    lB = t(405388);
function lz(e) {
    let { label: n, description: t, component: l, renderComponent: r } = e,
        a = (0, h.bO)(l);
    return l.type === d.I5.CHECKBOX
        ? r(l, "label-child")
        : (0, i.jsxs)(ng.e, {
              title: n,
              required: l.required,
              error: a,
              children: [
                  null != t && (0, i.jsx)(lF.a, { type: lF.t.DESCRIPTION, className: lB.h, children: t }),
                  r(l, "label-child"),
              ],
          });
}
var lG = t(509434),
    lH = t(408278),
    lV = t(365199),
    lK = t(690521),
    lY = t(475743);
function lW(e) {
    var n;
    let t,
        l,
        r,
        a,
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
            (a = s.useMemo(
                () => (null != r ? { loading: !0, component: r } : { loading: !1, component: void 0 }),
                [r],
            )),
            (o = (0, lY.Ay)(a.loading)),
            s.useEffect(() => {
                null != o && o !== a.loading && C?.(a);
            }, [o, a, C]),
            a);
    return (0, i.jsx)(g.W, {
        navId: `message-overflow-menu-${m}`,
        "aria-label": U.intl.string(U.t.asPo8x),
        onClose: c,
        onSelect: void 0,
        children: p.map((e, n) =>
            (0, i.jsx)(
                v.rX,
                {
                    label: e.label,
                    children: e.components.map((e) => {
                        var n;
                        if (e.type !== d.I5.MENU_ACTION_ITEM) return null;
                        let t = x(e),
                            l = e.style === d.Ge.LINK;
                        return (0, i.jsx)(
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
                                            : { type: "emoji", src: lK.Ay.getURL(n.name) }
                                        : void 0,
                                trailingIndicator: l ? { type: "icon", icon: lG.LinkExternalSmallIcon } : void 0,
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
function lq(e) {
    let n = s.useRef(null);
    return (0, i.jsx)(ey.Y, {
        targetElementRef: n,
        position: "bottom",
        align: "left",
        animation: ey.Y.Animation.FADE,
        renderPopout: (n) => {
            let { closePopout: t } = n;
            return (0, i.jsx)(lW, { component: e, closePopout: t });
        },
        children: (e) =>
            (0, i.jsx)(lH.K, {
                ...e,
                buttonRef: n,
                icon: lV.MoreHorizontalIcon,
                size: "sm",
                variant: "secondary",
                "aria-label": U.intl.string(U.t.asPo8x),
                "aria-haspopup": "menu",
            }),
    });
}
var lX = t(572891);
function l$(e) {
    let { components: n, accessory: t, renderComponents: l } = e,
        { message: r } = (0, h.jc)(),
        [a, o] = (0, p.zn)(),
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
                a = s.useRef(null),
                [i, o] = s.useState(!1);
            return (
                s.useLayoutEffect(() => {
                    let n = t.current,
                        i = l.current,
                        s = r.current,
                        u = a.current;
                    if (!e || null == n || null == i || null == s || null == u) return;
                    let c = null,
                        d = 0;
                    function m() {
                        if (null == n || null == i || null == s || null == u) return;
                        let e = i.getBoundingClientRect(),
                            t = Math.ceil(e.width),
                            l = Math.ceil(e.height),
                            r = parseFloat(getComputedStyle(s).marginInlineStart);
                        (s.style.setProperty("width", `${t}px`), s.style.setProperty("height", `${l}px`));
                        let a = n.getBoundingClientRect();
                        ((null == c || (a.width === c.width && a.height !== c.height)) &&
                            (n.style.setProperty("flex", "none"),
                            n.style.setProperty("width", "max-content"),
                            (d = Math.ceil(n.getBoundingClientRect().width)),
                            n.style.removeProperty("width"),
                            n.style.removeProperty("flex")),
                            (c = a),
                            u.style.setProperty("width", `${d + r + t}px`),
                            o(n.getBoundingClientRect().height <= l));
                    }
                    m();
                    let h = new ResizeObserver(m);
                    return (h.observe(n), h.observe(i), () => h.disconnect());
                }, [e, n]),
                { textRef: t, accessoryRef: l, accessorySpaceRef: r, sizerRef: a, isTextShorterThanAccessory: i }
            );
        })(null != t, n),
        j = m && C;
    return (0, i.jsxs)("div", {
        className: lX.uW,
        ref: a,
        children: [
            (0, i.jsxs)("div", {
                className: u()(lX.Y_, { [lX.M6]: null != t && !j, [lX.xx]: !C, [lX.R8]: null != t && j }),
                children: [
                    null != t ? (0, i.jsx)("div", { className: lX.bN, ref: g, "aria-hidden": !0 }) : null,
                    (0, i.jsx)("div", { className: lX.zt, ref: x, children: l(n) }),
                    null != t
                        ? (0, i.jsx)("div", {
                              className: u()(lX.LP, { [lX.HQ]: c }),
                              ref: f,
                              children: (function (e) {
                                  switch (e.type) {
                                      case d.I5.BUTTON:
                                          return (0, i.jsx)(V, { ...e });
                                      case d.I5.THUMBNAIL:
                                          return (0, i.jsx)(n6, { ...e });
                                      case d.I5.OVERFLOW_MENU:
                                          return (0, i.jsx)(lq, { ...e });
                                  }
                              })(t),
                          })
                        : null,
                    null != t ? (0, i.jsx)("div", { className: lX.St, ref: v, "aria-hidden": !0 }) : null,
                ],
            }),
            null != r ? (0, i.jsx)(eo.Ay, { message: r, component: e }) : null,
        ],
    });
}
var lZ = t(359886);
function lJ(e) {
    let n = e.length - 1;
    return e.map((e, t) =>
        (0, i.jsxs)(
            s.Fragment,
            {
                children: [
                    (function e(n, t) {
                        switch (n.type) {
                            case d.I5.ACTION_ROW:
                                return (0, i.jsx)(ly, { ...n, renderComponents: lJ }, t);
                            case d.I5.BUTTON:
                                return (0, i.jsx)(V, { ...n }, t);
                            case d.I5.STRING_SELECT:
                                return (0, i.jsx)(np, { ...n }, t);
                            case d.I5.TEXT_INPUT:
                                return (0, i.jsx)(nj, { ...n }, t);
                            case d.I5.USER_SELECT:
                            case d.I5.ROLE_SELECT:
                            case d.I5.MENTIONABLE_SELECT:
                                return (0, i.jsx)(na, { ...n }, t);
                            case d.I5.CHANNEL_SELECT:
                                return (0, i.jsx)(ef, { ...n }, t);
                            case d.I5.SECTION:
                                return (0, i.jsx)(l$, { ...n, renderComponents: lJ }, t);
                            case d.I5.TEXT_DISPLAY:
                                return (0, i.jsx)(n4, { ...n }, t);
                            case d.I5.THUMBNAIL:
                                return (0, i.jsx)(n6, { ...n }, t);
                            case d.I5.MEDIA_GALLERY:
                                return (0, i.jsx)(nY, { ...n }, t);
                            case d.I5.FILE:
                                return (0, i.jsx)(nb, { ...n }, t);
                            case d.I5.SEPARATOR:
                                return (0, i.jsx)(nq, { ...n }, t);
                            case d.I5.CONTENT_INVENTORY_ENTRY:
                                return (0, i.jsx)(lI, { ...n }, t);
                            case d.I5.CONTAINER:
                                return (0, i.jsx)(lD, { ...n, renderComponents: lJ }, t);
                            case d.I5.LABEL:
                                return (0, i.jsx)(lz, { ...n, renderComponent: e }, t);
                            case d.I5.FILE_UPLOAD:
                                return (0, i.jsx)(e1, { ...n }, t);
                            case d.I5.CHECKPOINT_CARD:
                                return (0, i.jsx)(tI, { ...n }, t);
                            case d.I5.RADIO_GROUP:
                                return (0, i.jsx)(nu, { ...n }, t);
                            case d.I5.CHECKBOX_GROUP:
                                return (0, i.jsx)(ej, { ...n }, t);
                            case d.I5.CHECKBOX:
                                return (0, i.jsx)(ev, { ...n }, t);
                            case d.I5.COLLAPSIBLE:
                                return (0, i.jsx)(lk, { ...n, renderComponents: lJ }, t);
                            case d.I5.OVERFLOW_MENU:
                                return (0, i.jsx)(lq, { ...n }, t);
                            case d.I5.MENU_ACTION_ITEM:
                                return null;
                            case d.I5.COLOR_PICKER:
                                return (0, i.jsx)(eR, { ...n }, t);
                            default:
                                return (0, i.jsx)(te, {}, t);
                        }
                    })(e),
                    t !== n ? (0, i.jsx)(c.A, { children: "," }) : null,
                ],
            },
            t.toString(),
        ),
    );
}
function lQ(e) {
    let { message: n, shouldDisableInteractiveComponents: t } = e,
        { components: l } = n,
        [r, a] = (0, p.zn)();
    return 0 === l.length
        ? null
        : (0, i.jsx)(h.f5, {
              message: n,
              shouldDisableInteractiveComponents: t,
              children: (0, i.jsx)(p.O7.Root, {
                  containerInnerWidth: a,
                  children: (0, i.jsx)("div", {
                      style: { width: "100%" },
                      ref: r,
                      children: (0, i.jsx)(p.O7.AutoMeasuredNestedContainer, {
                          children: (e) =>
                              (0, i.jsx)("div", {
                                  ref: e,
                                  className: u()([lZ.k, { [lZ.z]: (0, m._c)(n) }]),
                                  children: lJ(l),
                              }),
                      }),
                  }),
              }),
          });
}
