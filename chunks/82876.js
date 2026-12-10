n.d(t, { A: () => eO });
var i,
    l,
    r = n(477900),
    a = n(582128),
    s = n(231723),
    o = n(289873),
    u = n(331322),
    c = n(534514),
    d = n(834730),
    m = n(43990),
    f = n(964486),
    p = n(240248),
    h = n(613412);
n(181658);
var g = n(499785),
    A = n(652215);
let C = a.createContext(null);
function v() {
    let e = a.useContext(C);
    if (null == e) throw Error("useSafetyFlowTask must be used within a SafetyFlowTaskContext Provider");
    return e;
}
var x = n(713040),
    E = n(792996),
    _ =
        (((i = {})[(i.REFRESH_APP = -1)] = "REFRESH_APP"),
        (i[(i.EMAIL_VERIFICATION = 3)] = "EMAIL_VERIFICATION"),
        (i[(i.AGE_VERIFICATION = 9)] = "AGE_VERIFICATION"),
        (i[(i.PARENTAL_CONSENT_CONNECTION = 10)] = "PARENTAL_CONSENT_CONNECTION"),
        (i[(i.APP_STORE_PARENTAL_REVOCATION = 11)] = "APP_STORE_PARENTAL_REVOCATION"),
        i);
let b = {
        EMAIL_VERIFICATION: "email_verification",
        PHONE_VERIFICATION: "phone_verification",
        GENERIC_CALL_TO_ACTION: "generic_call_to_action",
        REFRESH_APP: "refresh_app",
        AGE_VERIFICATION: "age_verification",
        PARENTAL_CONSENT_CONNECTION: "parental_consent_connection",
        APP_STORE_PARENTAL_REVOCATION: "app_store_parental_revocation",
    },
    y = new Set(Object.values(b)),
    T = new Set([10]),
    S = new Set([11]);
(E.intl.string(x.default["Qm6K/s"]),
    E.intl.string(x.default["dSkE/A"]),
    E.intl.string(x.default.dMMSA0),
    E.intl.string(x.default.Z87TFb));
var I = (((l = {}).Empty = "empty"), (l.VerificationCode = "verification_code"), l),
    j = n(192308),
    N = n(830215);
function R(e) {
    ((0, j.s7)(), N.A.logout(e));
}
var O = n(855986),
    M = n(155718),
    P = n(478835),
    k = n(171576),
    L = n(287809),
    D = n(430993),
    w = n(503698),
    U = n.n(w),
    G = n(825484),
    F = n(745848);
function B(e) {
    let { actions: t, footerInput: n, actionsFullWidth: i = !1, showDivider: l = !1 } = e;
    return 0 === t.length && null == n
        ? null
        : (0, r.jsxs)("footer", {
              className: U()(F.qr, { [F.$6]: l }),
              children: [
                  null != n && (0, r.jsx)("div", { children: n }),
                  (0, r.jsx)(G.e, {
                      className: U()(F.GC, { [F.Z7]: i }),
                      justify: "end",
                      fullWidth: i,
                      children: t.map((e, t) => (0, r.jsx)(m.$, { ...e }, t)),
                  }),
              ],
          });
}
let V = { bottom: 40, left: 32, right: 32, top: 32 };
var H = n(588900);
function W(e) {
    let { children: t, actions: n, footerInput: i, title: l, variant: a = "default" } = e,
        s = "app_store_lockdown" === a;
    return (0, r.jsxs)(u.B, {
        direction: "vertical",
        justify: "start",
        padding: V,
        className: H.kL,
        children: [
            (0, r.jsx)(c.D, { variant: "heading-lg/semibold", className: s ? void 0 : H.R_, children: l }),
            (0, r.jsx)(D.c, { children: t }),
            (0, r.jsx)("div", { className: H.Ic }),
            (0, r.jsx)(B, { actions: n, footerInput: i, actionsFullWidth: s, showDivider: s }),
        ],
    });
}
var z = n(509434),
    K = n(858899),
    Y = n(234103),
    q = n(921853),
    Q = n(20742),
    $ = n(696208),
    X = n(695515),
    Z = n(491815),
    J = n(10005),
    ee = n(453322),
    et = n(834981),
    en = n(509914),
    ei = n(196359);
function el() {
    return (0, r.jsx)(d.E, {
        variant: "body-md/normal",
        color: "text-subtle",
        className: ei.Q,
        children: E.intl.format(x.default.ifObbX, {
            handleAgeVerifyHook: () =>
                P.A.showAgeVerificationGetStartedModal({ entryPoint: k.q1.PARENTAL_CONSENT_LOCKOUT }),
        }),
    });
}
n(321073);
var er = n(191627),
    ea = n(778712),
    es = n(97808),
    eo = n(939249),
    eu = n(947641),
    ec = n(789645),
    ed = n(486020),
    em = n(923531);
let ef = () => ({
    seconds: E.intl.string(x.default.M4NOO3),
    minutes: x.default["9nem85"],
    hours: x.default.sJjWRY,
    yesterday: E.intl.string(x.default["7SxW32"]),
    days: x.default.tVHevX,
    date: x.default.q6jzya,
});
var ep = n(564382),
    eh = n(838131);
function eg(e) {
    var t;
    let {
            request: n,
            hasMaxConnections: i,
            isAcceptLoading: l,
            isDeclineLoading: s,
            actionsDisabled: u,
            onAccept: c,
            onDecline: m,
        } = e,
        f = (0, O.bG)([L.default], () => L.default.getUser(n.parent_id)),
        p = f?.globalName ?? f?.username ?? n.parent_username,
        h = f?.username ?? n.parent_username,
        g = h !== p,
        A = f?.avatar ?? n.parent_avatar,
        { isConnected: C, isResolved: v } = (function (e) {
            let t = (0, O.bG)([X.A], () => X.A.getLinkedUsers()[e]?.link_status),
                [n, i] = a.useState(() =>
                    t === er.Ef.ACTIVE ? "connected" : null == t || t === er.Ef.PENDING ? null : "declined",
                ),
                [l, r] = a.useState(t);
            t !== l &&
                (r(t),
                t === er.Ef.ACTIVE
                    ? i("connected")
                    : t === er.Ef.PENDING
                      ? i(null)
                      : null != t
                        ? i("declined")
                        : null != l && l !== er.Ef.ACTIVE && i("declined"));
            let s = "connected" === n,
                o = "declined" === n;
            return { isConnected: s, isDeclined: o, isResolved: s || o };
        })(n.parent_id),
        _ = ((t = n.created_at), (0, em.mV)(Date.parse(t), ef)),
        b = ed.Ay.getUserAvatarURL({ id: n.parent_id, avatar: A }, !1, (0, ea.FT)(ea._3.SIZE_40));
    return (0, r.jsxs)("div", {
        className: eh.nM,
        children: [
            (0, r.jsx)("div", {
                className: eh.R3,
                children: (0, r.jsx)(es.eu, { src: b, size: ea._3.SIZE_40, "aria-label": h }),
            }),
            (0, r.jsxs)("div", {
                className: eh.zH,
                children: [
                    (0, r.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "mobile-text-heading-primary",
                        lineClamp: 1,
                        children: p,
                    }),
                    g &&
                        (0, r.jsx)(d.E, {
                            variant: "body-sm/normal",
                            color: "text-default",
                            lineClamp: 1,
                            children: h,
                        }),
                    (0, r.jsx)(d.E, { variant: "body-xs/normal", color: "text-muted", children: _ }),
                ],
            }),
            v
                ? (0, r.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: E.intl.string(C ? x.default.YQP5dE : x.default["2HvOvh"]),
                  })
                : (0, r.jsxs)("div", {
                      className: eh.o1,
                      children: [
                          !i &&
                              (0, r.jsx)(eo.D, {
                                  "aria-label": E.intl.formatToPlainString(ep.default.jc1Ip7, {
                                      name: n.parent_username,
                                  }),
                                  className: U()(eh.hP, eh.xG),
                                  onClick: () => !u && c(n.parent_id),
                                  children: l
                                      ? (0, r.jsx)(o.y, { type: o.y.Type.SPINNING_CIRCLE_SIMPLE })
                                      : (0, r.jsx)(eu.CheckmarkLargeBoldIcon, {
                                            className: eh.gE,
                                            color: "currentColor",
                                        }),
                              }),
                          (0, r.jsx)(eo.D, {
                              "aria-label": E.intl.formatToPlainString(ep.default["4GtllP"], {
                                  name: n.parent_username,
                              }),
                              className: U()(eh.hP, eh.rr),
                              onClick: () => !u && m(n.parent_id),
                              children: s
                                  ? (0, r.jsx)(o.y, { type: o.y.Type.SPINNING_CIRCLE_SIMPLE })
                                  : (0, r.jsx)(ec.XSmallIcon, { className: eh.gE, color: "currentColor" }),
                          }),
                      ],
                  }),
        ],
    });
}
function eA(e) {
    let { pendingRequests: t, linkedUsersProcessed: n } = e,
        {
            seenRequests: i,
            hasMaxConnections: l,
            actioningUserId: s,
            isAcceptLoading: o,
            isDeclineLoading: u,
            actionsDisabled: c,
            handleAccept: d,
            handleDecline: m,
        } = (function (e) {
            let { pendingRequests: t, linkedUsersProcessed: n, onActionError: i } = e,
                l = (0, et.xr)(),
                [r, s] = a.useState(null),
                {
                    acceptLinkRequest: o,
                    declineLinkRequest: u,
                    isAcceptLoading: c,
                    isDeclineLoading: d,
                } = (0, J.A)({
                    onSuccess: () => s(null),
                    onError: () => {
                        (s(null), i());
                    },
                }),
                m = c || d,
                [f, p] = a.useState(() => new Set()),
                h = a.useCallback((e) => {
                    p((t) => {
                        if (t.has(e)) return t;
                        let n = new Set(t);
                        return (n.add(e), n);
                    });
                }, []),
                g = a.useCallback(
                    (e) => {
                        m || (h(e), s(e), o(e));
                    },
                    [m, h, o],
                ),
                A = a.useCallback(
                    (e) => {
                        m || (h(e), s(e), u(e));
                    },
                    [m, h, u],
                ),
                [C, v] = a.useState(t),
                [x, E] = a.useState(t),
                [_, b] = a.useState(n);
            return (
                n && !_
                    ? (b(!0),
                      E(t),
                      v((e) => {
                          let n = new Map();
                          for (let t of e) f.has(t.parent_id) && n.set(t.parent_id, t);
                          for (let e of t) n.set(e.parent_id, e);
                          return Array.from(n.values());
                      }))
                    : t !== x &&
                      (E(t),
                      v((e) => {
                          let n = new Map(e.map((e) => [e.parent_id, e]));
                          for (let e of t) n.set(e.parent_id, e);
                          return Array.from(n.values());
                      })),
                {
                    seenRequests: C,
                    hasMaxConnections: l,
                    actioningUserId: r,
                    isAcceptLoading: c,
                    isDeclineLoading: d,
                    actionsDisabled: m,
                    handleAccept: g,
                    handleDecline: A,
                }
            );
        })({
            pendingRequests: t,
            linkedUsersProcessed: n,
            onActionError: () => {
                (0, K.P0)({ text: E.intl.string(ep.default.Wu8BK2), variant: "critical" });
            },
        });
    return 0 === i.length
        ? null
        : (0, r.jsx)("div", {
              className: eh.Nr,
              children: i.map((e) =>
                  (0, r.jsx)(
                      eg,
                      {
                          request: e,
                          hasMaxConnections: l,
                          isAcceptLoading: o && s === e.parent_id,
                          isDeclineLoading: u && s === e.parent_id,
                          actionsDisabled: c,
                          onAccept: d,
                          onDecline: m,
                      },
                      e.parent_id,
                  ),
              ),
          });
}
var eC = n(818348),
    ev = n(703687);
let ex = "https://support.discord.com/hc/articles/14155060633623";
var eE = n(846330);
let e_ = {
        refresh_app: (e) => {
            let { onSubmit: t, disabled: n } = e,
                i = a.useCallback(async () => {
                    (await t({ type: I.Empty }), window.location.reload());
                }, [t]);
            return (0, r.jsxs)("div", {
                className: eE.kL,
                children: [
                    (0, r.jsx)(c.D, {
                        variant: "heading-lg/semibold",
                        className: eE.DD,
                        children: E.intl.string(x.default.v52itt),
                    }),
                    (0, r.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-muted",
                        className: eE.h_,
                        children: E.intl.string(x.default["5am8D3"]),
                    }),
                    (0, r.jsx)(u.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, r.jsx)(m.$, {
                            variant: "primary",
                            text: E.intl.string(x.default["GDsHl+"]),
                            onClick: i,
                            disabled: n,
                        }),
                    }),
                ],
            });
        },
        age_verification: function (e) {
            let { onSubmit: t } = e,
                n = (0, O.bG)([L.default], () => L.default.getCurrentUser());
            return (0, r.jsx)(W, {
                title: "Lorem ipsum dolor",
                actions: [
                    {
                        text: "Consectetur adipiscing",
                        variant: "primary",
                        onClick: function () {
                            n?.ageVerificationStatus === M.Tk.UNVERIFIED
                                ? P.A.showAgeVerificationGetStartedModal({
                                      entryPoint: k.q1.SAFETY_FLOWS,
                                      onClose: () => t({ type: I.Empty }),
                                  })
                                : t({ type: I.Empty });
                        },
                    },
                ],
                children: (0, r.jsxs)(u.B, {
                    gap: 8,
                    children: [
                        (0, r.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
                        }),
                        (0, r.jsx)(d.E, {
                            variant: "body-md/normal",
                            children: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                        }),
                        (0, r.jsx)(d.E, { variant: "body-md/normal", children: "Ut enim ad minim veniam quis" }),
                    ],
                }),
            });
        },
        parental_consent_connection: (e) => {
            var t;
            let n,
                i,
                { configData: l, onSubmit: o, disabled: c, transitionState: p = s.ip.ENTERED } = e,
                { getLinkCode: h } = (0, J.A)();
            (0, f.Ay)(() => {
                (0, Z._z)();
            });
            let g = a.useMemo(() => {
                    let e;
                    return {
                        link_code: "string" == typeof (e = l ?? {}).link_code ? e.link_code : "",
                        link_code_expires_at: "string" == typeof e.link_code_expires_at ? e.link_code_expires_at : "",
                        pending_requests: Array.isArray(e.pending_requests) ? e.pending_requests : [],
                    };
                }, [l]),
                A = (0, et.VT)(),
                C = (0, et.Du)(),
                v = (0, O.bG)([X.A], () => X.A.getLinkedUsers()),
                _ = (0, O.bG)([X.A], () => X.A.getAreLinkedUsersProcessed()),
                b =
                    ((t = g.pending_requests),
                    (n = (0, O.bG)([X.A], () => X.A.getLinkedUsers())),
                    (i = (0, O.bG)([L.default], () => L.default.getCurrentUser()?.id)),
                    a.useMemo(() => {
                        if (!_) return t;
                        let e = new Map(t.map((e) => [e.parent_id, e])),
                            l = [];
                        for (let t of Object.values(n)) {
                            if (null == t || t.link_status !== er.Ef.PENDING || t.requestor_id === i) continue;
                            let n = L.default.getUser(t.user_id),
                                r = e.get(t.user_id);
                            l.push({
                                parent_id: t.user_id,
                                parent_username: n?.username ?? r?.parent_username ?? t.user_id,
                                parent_avatar: n?.avatar ?? r?.parent_avatar ?? null,
                                created_at: t.created_at,
                            });
                        }
                        return l;
                    }, [_, n, i, t])),
                y = _ ? Object.values(v).some((e) => null != e) : g.pending_requests.length > 0,
                T = _ ? A : g.pending_requests.length,
                S = (0, O.bG)([X.A], () => X.A.getLinkCode()),
                j = (0, O.bG)([X.A], () => X.A.getLinkCodeExpiresAt()),
                N = S ?? g.link_code,
                M = j ?? Date.parse(g.link_code_expires_at),
                P = a.useCallback(async () => {
                    try {
                        await o({ type: I.Empty });
                    } catch {
                        (0, K.P0)({ text: E.intl.string(x.default["+QRSxc"]), variant: "critical" });
                    }
                }, [o]),
                [k, w] = a.useState(y);
            y && !k && w(!0);
            let [U, G] = a.useState(!1),
                F = a.useCallback(() => {
                    (G(!1), h());
                }, [h]);
            (0, ee.A)(F);
            let B = !k || U,
                V = B
                    ? E.intl.format(x.default["6GaRTu"], { link: ex })
                    : E.intl.format(x.default["Ke+kz5"], { pendingCount: T, link: ex });
            return (0, r.jsxs)(Y.d, {
                transitionState: p,
                onClose: eC.tE,
                dismissable: !1,
                size: "md",
                "aria-label": E.intl.string(x.default.dMMSA0),
                children: [
                    U &&
                        (0, r.jsx)("div", {
                            className: ev.g,
                            children: (0, r.jsx)(m.$, {
                                variant: "secondary",
                                size: "sm",
                                icon: q.ChevronSmallLeftIcon,
                                text: E.intl.string(x.default.CLAQas),
                                onClick: () => G(!1),
                            }),
                        }),
                    (0, r.jsx)(Q.rQ, { alignCenter: !0, title: E.intl.string(x.default.dMMSA0), subtitle: V }),
                    (0, r.jsxs)(D.c, {
                        children: [
                            B &&
                                (0, r.jsx)(u.B, {
                                    direction: "vertical",
                                    align: "center",
                                    gap: 16,
                                    children: (0, r.jsx)(en.r, { linkCode: N, expiresAt: M, onRefresh: h }),
                                }),
                            (0, r.jsx)("div", {
                                hidden: B,
                                children: (0, r.jsx)(eA, { pendingRequests: b, linkedUsersProcessed: _ }),
                            }),
                        ],
                    }),
                    (0, r.jsx)($.H, {
                        actionsFullWidth: !0,
                        actions:
                            k && !U
                                ? [
                                      {
                                          text: E.intl.string(x.default["RD76/V"]),
                                          variant: "secondary",
                                          onClick: function () {
                                              G(!0);
                                          },
                                      },
                                      {
                                          text: E.intl.string(x.default.OaHZUf),
                                          variant: "primary",
                                          onClick: P,
                                          disabled: !C || c,
                                      },
                                  ]
                                : void 0,
                    }),
                    (0, r.jsx)(el, {}),
                    (0, r.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        className: ev.r,
                        children: E.intl.format(x.default["0DHxym"], {
                            handleLogOut: () => R("safety_flows_parental_consent_connection"),
                        }),
                    }),
                ],
            });
        },
        app_store_parental_revocation: (e) => {
            let { disabled: t } = e,
                n = a.useCallback(() => {
                    window.open(
                        "https://support.discord.com/hc/en-us/articles/42855178312087",
                        "_blank",
                        "noopener,noreferrer",
                    );
                }, []);
            return (0, r.jsx)(W, {
                title: E.intl.string(x.default.Z87TFb),
                variant: "app_store_lockdown",
                actions: [
                    {
                        text: E.intl.string(x.default["6FXIU6"]),
                        variant: "primary",
                        icon: z.LinkExternalSmallIcon,
                        iconPosition: "end",
                        onClick: n,
                        disabled: t,
                    },
                ],
                children: (0, r.jsxs)(u.B, {
                    gap: 16,
                    children: [
                        (0, r.jsx)(d.E, {
                            variant: "body-md/normal",
                            color: "text-subtle",
                            children: E.intl.string(x.default["1YhkP1"]),
                        }),
                        (0, r.jsxs)(u.B, {
                            children: [
                                (0, r.jsx)(c.D, {
                                    variant: "body-md/normal",
                                    children: E.intl.string(x.default.z1L5Wt),
                                }),
                                (0, r.jsx)(d.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: E.intl.string(x.default.BaI6L4),
                                }),
                            ],
                        }),
                    ],
                }),
            });
        },
    },
    eb = (e) => {
        let { onSubmit: t, disabled: n, transitionState: i } = e,
            { task: l } = v(),
            a = e_[l.ui_component.component.type];
        return null == a
            ? null
            : (0, r.jsx)(a, {
                  configData: l.ui_component.component,
                  onSubmit: t,
                  taskId: l.task_id,
                  flowId: l.flow_context?.flow_id,
                  assignmentId: l.assignment_id,
                  disabled: n,
                  transitionState: i,
              });
    };
var ey = n(754302),
    eT = n(700265);
let eS = {
        [_.EMAIL_VERIFICATION]: E.intl.string(x.default.HC4IiR),
        [_.REFRESH_APP]: E.intl.string(x.default.SzfxQ3),
        [_.AGE_VERIFICATION]: E.intl.string(x.default["dSkE/A"]),
        [_.PARENTAL_CONSENT_CONNECTION]: E.intl.string(x.default.dMMSA0),
        [_.APP_STORE_PARENTAL_REVOCATION]: E.intl.string(x.default.Z87TFb),
    },
    eI = function () {
        let { task: e } = v(),
            t = e.flow_context.tasks,
            n = t.findIndex((t) => t.task_type === e.task_type),
            i = !S.has(e.task_type);
        return (0, r.jsxs)(u.B, {
            direction: "vertical",
            justify: "space-between",
            padding: V,
            className: eT.k,
            children: [
                (0, r.jsxs)(u.B, {
                    direction: "vertical",
                    justify: "space-between",
                    children: [
                        (0, r.jsx)(c.D, {
                            variant: "display-md",
                            className: eT.D,
                            children: E.intl.string(x.default["/OpRAP"]),
                        }),
                        i &&
                            (0, r.jsx)(u.B, {
                                direction: "vertical",
                                justify: "space-between",
                                gap: 0,
                                children: t.map((e, t) =>
                                    (0, r.jsx)(
                                        ey.B,
                                        {
                                            title: eS[e.task_type] ?? "",
                                            listType: "numbered",
                                            index: t,
                                            color: t === n ? "text-strong" : t < n ? "feedback-positive" : "text-muted",
                                            completed: t < n,
                                        },
                                        e.task_type,
                                    ),
                                ),
                            }),
                    ],
                }),
                (0, r.jsx)(d.E, {
                    variant: "body-md/normal",
                    color: "text-subtle",
                    children: E.intl.format(x.default["0DHxym"], { handleLogOut: () => R("safety_flows_sidebar") }),
                }),
            ],
        });
    };
var ej = n(450165);
let eN = n(843020);
function eR(e) {
    let { task: t, handleSubmit: n, disabled: i, transitionState: l } = e,
        [s, o] = a.useState(t),
        u = a.useMemo(() => ({ task: s, setTask: o }), [s, o]);
    a.useEffect(() => {
        o(t);
    }, [t]);
    let c = T.has(s.task_type);
    return (0, r.jsxs)(C.Provider, {
        value: u,
        children: [!c && (0, r.jsx)(eI, {}), (0, r.jsx)(eb, { onSubmit: n, disabled: i, transitionState: l })],
    });
}
let eO = function (e) {
    let { transitionState: t, onClose: n } = e,
        [i, l] = a.useState(null),
        [C, v] = a.useState(!0),
        [S, I] = a.useState(null),
        [j, N] = a.useState(!1),
        O = a.useCallback(async () => {
            (v(!0), I(null));
            try {
                let e = await (async function () {
                    let e = await g.A.get({
                        url: A.Rsh.SAFETY_FLOWS_TASK,
                        trackedActionData: { event: h.NetworkActionNames.USER_VERIFY },
                        rejectWithError: !0,
                    });
                    return 204 === e.status ? null : e.body;
                })();
                if (null == e) return void n();
                !(0, p.uJ)(e.ui_component?.component.type) && y.has(e.ui_component.component.type)
                    ? l(e)
                    : l({
                          task_id: e.task_id,
                          task_type: _.REFRESH_APP,
                          assignment_id: e.assignment_id,
                          ui_component: { component: { type: b.REFRESH_APP, data: {} } },
                          flow_context: { tasks: [], flow_id: e.flow_context.flow_id },
                      });
            } catch {
                I(E.intl.string(x.default["/f++3g"]));
            } finally {
                v(!1);
            }
        }, [n]),
        M = a.useCallback(
            async (e) => {
                if (null !== i) {
                    N(!0);
                    try {
                        let t = { task_id: i.task_id, flow_id: i.flow_context.flow_id, data: e };
                        (await (async function (e) {
                            return (
                                await g.A.post({
                                    url: A.Rsh.SAFETY_FLOWS_TASK,
                                    body: e,
                                    trackedActionData: { event: h.NetworkActionNames.USER_VERIFY },
                                    rejectWithError: !0,
                                })
                            ).body;
                        })(t),
                            O());
                    } catch (e) {
                        if (T.has(i.task_type)) throw e;
                        I(E.intl.string(x.default["+QRSxc"]));
                    } finally {
                        N(!1);
                    }
                }
            },
            [i, O],
        );
    (0, f.Ay)(() => {
        O();
    });
    let P = null != i && null === S && T.has(i.task_type);
    return (0, r.jsxs)("div", {
        className: ej.Tp,
        children: [
            (0, r.jsx)("img", { className: ej.xX, src: eN, alt: "" }),
            P && null != i
                ? (0, r.jsx)(eR, { task: i, handleSubmit: M, disabled: j, transitionState: t ?? s.ip.ENTERED })
                : (0, r.jsx)("div", {
                      className: ej.nA,
                      children: C
                          ? (0, r.jsx)(o.y, { type: o.y.Type.SPINNING_CIRCLE })
                          : (0, r.jsx)("div", {
                                className: ej.kL,
                                children: (0, r.jsxs)(u.B, {
                                    direction: "horizontal",
                                    justify: "start",
                                    className: ej.rf,
                                    children: [
                                        null !== S &&
                                            (0, r.jsxs)(u.B, {
                                                direction: "vertical",
                                                justify: "space-between",
                                                align: "center",
                                                className: ej.Nj,
                                                padding: 16,
                                                children: [
                                                    (0, r.jsxs)(u.B, {
                                                        direction: "vertical",
                                                        gap: 4,
                                                        children: [
                                                            (0, r.jsx)(c.D, {
                                                                variant: "heading-xl/semibold",
                                                                children: E.intl.string(E.t.c6kn6F),
                                                            }),
                                                            (0, r.jsx)(d.E, {
                                                                variant: "body-md/normal",
                                                                color: "text-muted",
                                                                children: E.intl.string(E.t.ZUEGFn),
                                                            }),
                                                        ],
                                                    }),
                                                    (0, r.jsxs)(u.B, {
                                                        direction: "horizontal",
                                                        justify: "center",
                                                        align: "center",
                                                        children: [
                                                            (0, r.jsx)(m.$, {
                                                                fullWidth: !0,
                                                                variant: "secondary",
                                                                text: E.intl.string(E.t["2jxGer"]),
                                                                onClick: () => {
                                                                    R("safety_flows_modal");
                                                                },
                                                            }),
                                                            (0, r.jsx)(m.$, {
                                                                fullWidth: !0,
                                                                text: E.intl.string(E.t["7NqTJn"]),
                                                                onClick: () => {
                                                                    O();
                                                                },
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        null === S &&
                                            null != i &&
                                            (0, r.jsx)(eR, { task: i, handleSubmit: M, disabled: j }),
                                    ],
                                }),
                            }),
                  }),
        ],
    });
};
