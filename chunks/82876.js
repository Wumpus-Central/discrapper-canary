n.d(t, { A: () => eO });
var l,
    i,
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
function x() {
    let e = a.useContext(C);
    if (null == e) throw Error("useSafetyFlowTask must be used within a SafetyFlowTaskContext Provider");
    return e;
}
var E = n(713040),
    v = n(146587),
    _ =
        (((l = {})[(l.REFRESH_APP = -1)] = "REFRESH_APP"),
        (l[(l.EMAIL_VERIFICATION = 3)] = "EMAIL_VERIFICATION"),
        (l[(l.AGE_VERIFICATION = 9)] = "AGE_VERIFICATION"),
        (l[(l.PARENTAL_CONSENT_CONNECTION = 10)] = "PARENTAL_CONSENT_CONNECTION"),
        (l[(l.APP_STORE_PARENTAL_REVOCATION = 11)] = "APP_STORE_PARENTAL_REVOCATION"),
        l);
let T = {
        EMAIL_VERIFICATION: "email_verification",
        PHONE_VERIFICATION: "phone_verification",
        GENERIC_CALL_TO_ACTION: "generic_call_to_action",
        REFRESH_APP: "refresh_app",
        AGE_VERIFICATION: "age_verification",
        PARENTAL_CONSENT_CONNECTION: "parental_consent_connection",
        APP_STORE_PARENTAL_REVOCATION: "app_store_parental_revocation",
    },
    b = new Set(Object.values(T)),
    y = new Set([10]),
    I = new Set([11]);
(v.intl.string(E.default["Qm6K/s"]),
    v.intl.string(E.default["dSkE/A"]),
    v.intl.string(E.default.dMMSA0),
    v.intl.string(E.default.Z87TFb));
var N = (((i = {}).Empty = "empty"), (i.VerificationCode = "verification_code"), i),
    S = n(192308),
    j = n(830215);
function R(e) {
    ((0, S.s7)(), j.A.logout(e));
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
    let { actions: t, footerInput: n, actionsFullWidth: l = !1, showDivider: i = !1 } = e;
    return 0 === t.length && null == n
        ? null
        : (0, r.jsxs)("footer", {
              className: U()(F.qr, { [F.$6]: i }),
              children: [
                  null != n && (0, r.jsx)("div", { children: n }),
                  (0, r.jsx)(G.e, {
                      className: U()(F.GC, { [F.Z7]: l }),
                      justify: "end",
                      fullWidth: l,
                      children: t.map((e, t) => (0, r.jsx)(m.$, { ...e }, t)),
                  }),
              ],
          });
}
let V = { bottom: 40, left: 32, right: 32, top: 32 };
var H = n(588900);
function W(e) {
    let { children: t, actions: n, footerInput: l, title: i, variant: a = "default" } = e,
        s = "app_store_lockdown" === a;
    return (0, r.jsxs)(u.B, {
        direction: "vertical",
        justify: "start",
        padding: V,
        className: H.kL,
        children: [
            (0, r.jsx)(c.D, { variant: "heading-lg/semibold", className: s ? void 0 : H.R_, children: i }),
            (0, r.jsx)(D.c, { children: t }),
            (0, r.jsx)("div", { className: H.Ic }),
            (0, r.jsx)(B, { actions: n, footerInput: l, actionsFullWidth: s, showDivider: s }),
        ],
    });
}
var z = n(509434),
    K = n(858899),
    Y = n(234103),
    q = n(921853),
    Q = n(20742),
    X = n(696208),
    $ = n(695515),
    Z = n(491815),
    J = n(10005),
    ee = n(453322),
    et = n(834981),
    en = n(509914),
    el = n(196359);
function ei() {
    return (0, r.jsx)(d.E, {
        variant: "body-md/normal",
        color: "text-subtle",
        className: el.Q,
        children: v.intl.format(E.default.ifObbX, {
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
    seconds: v.intl.string(E.default.M4NOO3),
    minutes: E.default["9nem85"],
    hours: E.default.sJjWRY,
    yesterday: v.intl.string(E.default["7SxW32"]),
    days: E.default.tVHevX,
    date: E.default.q6jzya,
});
var ep = n(564382),
    eh = n(838131);
function eg(e) {
    var t;
    let {
            request: n,
            hasMaxConnections: l,
            isAcceptLoading: i,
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
        { isConnected: C, isResolved: x } = (function (e) {
            let t = (0, O.bG)([$.A], () => $.A.getLinkedUsers()[e]?.link_status),
                [n, l] = a.useState(() =>
                    t === er.Ef.ACTIVE ? "connected" : null == t || t === er.Ef.PENDING ? null : "declined",
                ),
                [i, r] = a.useState(t);
            t !== i &&
                (r(t),
                t === er.Ef.ACTIVE
                    ? l("connected")
                    : t === er.Ef.PENDING
                      ? l(null)
                      : null != t
                        ? l("declined")
                        : null != i && i !== er.Ef.ACTIVE && l("declined"));
            let s = "connected" === n,
                o = "declined" === n;
            return { isConnected: s, isDeclined: o, isResolved: s || o };
        })(n.parent_id),
        _ = ((t = n.created_at), (0, em.mV)(Date.parse(t), ef)),
        T = ed.Ay.getUserAvatarURL({ id: n.parent_id, avatar: A }, !1, (0, ea.FT)(ea._3.SIZE_40));
    return (0, r.jsxs)("div", {
        className: eh.nM,
        children: [
            (0, r.jsx)("div", {
                className: eh.R3,
                children: (0, r.jsx)(es.eu, { src: T, size: ea._3.SIZE_40, "aria-label": h }),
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
            x
                ? (0, r.jsx)(d.E, {
                      variant: "body-sm/normal",
                      color: "text-muted",
                      children: v.intl.string(C ? E.default.YQP5dE : E.default["2HvOvh"]),
                  })
                : (0, r.jsxs)("div", {
                      className: eh.o1,
                      children: [
                          !l &&
                              (0, r.jsx)(eo.D, {
                                  "aria-label": v.intl.formatToPlainString(ep.default.jc1Ip7, {
                                      name: n.parent_username,
                                  }),
                                  className: U()(eh.hP, eh.xG),
                                  onClick: () => !u && c(n.parent_id),
                                  children: i
                                      ? (0, r.jsx)(o.y, { type: o.y.Type.SPINNING_CIRCLE_SIMPLE })
                                      : (0, r.jsx)(eu.CheckmarkLargeBoldIcon, {
                                            className: eh.gE,
                                            color: "currentColor",
                                        }),
                              }),
                          (0, r.jsx)(eo.D, {
                              "aria-label": v.intl.formatToPlainString(ep.default["4GtllP"], {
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
            seenRequests: l,
            hasMaxConnections: i,
            actioningUserId: s,
            isAcceptLoading: o,
            isDeclineLoading: u,
            actionsDisabled: c,
            handleAccept: d,
            handleDecline: m,
        } = (function (e) {
            let { pendingRequests: t, linkedUsersProcessed: n, onActionError: l } = e,
                i = (0, et.xr)(),
                [r, s] = a.useState(null),
                {
                    acceptLinkRequest: o,
                    declineLinkRequest: u,
                    isAcceptLoading: c,
                    isDeclineLoading: d,
                } = (0, J.A)({
                    onSuccess: () => s(null),
                    onError: () => {
                        (s(null), l());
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
                [C, x] = a.useState(t),
                [E, v] = a.useState(t),
                [_, T] = a.useState(n);
            return (
                n && !_
                    ? (T(!0),
                      v(t),
                      x((e) => {
                          let n = new Map();
                          for (let t of e) f.has(t.parent_id) && n.set(t.parent_id, t);
                          for (let e of t) n.set(e.parent_id, e);
                          return Array.from(n.values());
                      }))
                    : t !== E &&
                      (v(t),
                      x((e) => {
                          let n = new Map(e.map((e) => [e.parent_id, e]));
                          for (let e of t) n.set(e.parent_id, e);
                          return Array.from(n.values());
                      })),
                {
                    seenRequests: C,
                    hasMaxConnections: i,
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
                (0, K.P0)({ text: v.intl.string(ep.default.Wu8BK2), variant: "critical" });
            },
        });
    return 0 === l.length
        ? null
        : (0, r.jsx)("div", {
              className: eh.Nr,
              children: l.map((e) =>
                  (0, r.jsx)(
                      eg,
                      {
                          request: e,
                          hasMaxConnections: i,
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
    ex = n(703687);
let eE = "https://support.discord.com/hc/articles/14155060633623";
var ev = n(846330);
let e_ = {
        refresh_app: (e) => {
            let { onSubmit: t, disabled: n } = e,
                l = a.useCallback(async () => {
                    (await t({ type: N.Empty }), window.location.reload());
                }, [t]);
            return (0, r.jsxs)("div", {
                className: ev.kL,
                children: [
                    (0, r.jsx)(c.D, {
                        variant: "heading-lg/semibold",
                        className: ev.DD,
                        children: v.intl.string(E.default.v52itt),
                    }),
                    (0, r.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-muted",
                        className: ev.h_,
                        children: v.intl.string(E.default["5am8D3"]),
                    }),
                    (0, r.jsx)(u.B, {
                        direction: "horizontal",
                        justify: "end",
                        children: (0, r.jsx)(m.$, {
                            variant: "primary",
                            text: v.intl.string(E.default["GDsHl+"]),
                            onClick: l,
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
                                      onClose: () => t({ type: N.Empty }),
                                  })
                                : t({ type: N.Empty });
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
                l,
                { configData: i, onSubmit: o, disabled: c, transitionState: p = s.ip.ENTERED } = e,
                { getLinkCode: h } = (0, J.A)();
            (0, f.Ay)(() => {
                (0, Z._z)();
            });
            let g = a.useMemo(() => {
                    let e;
                    return {
                        link_code: "string" == typeof (e = i ?? {}).link_code ? e.link_code : "",
                        link_code_expires_at: "string" == typeof e.link_code_expires_at ? e.link_code_expires_at : "",
                        pending_requests: Array.isArray(e.pending_requests) ? e.pending_requests : [],
                    };
                }, [i]),
                A = (0, et.VT)(),
                C = (0, et.Du)(),
                x = (0, O.bG)([$.A], () => $.A.getLinkedUsers()),
                _ = (0, O.bG)([$.A], () => $.A.getAreLinkedUsersProcessed()),
                T =
                    ((t = g.pending_requests),
                    (n = (0, O.bG)([$.A], () => $.A.getLinkedUsers())),
                    (l = (0, O.bG)([L.default], () => L.default.getCurrentUser()?.id)),
                    a.useMemo(() => {
                        if (!_) return t;
                        let e = new Map(t.map((e) => [e.parent_id, e])),
                            i = [];
                        for (let t of Object.values(n)) {
                            if (null == t || t.link_status !== er.Ef.PENDING || t.requestor_id === l) continue;
                            let n = L.default.getUser(t.user_id),
                                r = e.get(t.user_id);
                            i.push({
                                parent_id: t.user_id,
                                parent_username: n?.username ?? r?.parent_username ?? t.user_id,
                                parent_avatar: n?.avatar ?? r?.parent_avatar ?? null,
                                created_at: t.created_at,
                            });
                        }
                        return i;
                    }, [_, n, l, t])),
                b = _ ? Object.values(x).some((e) => null != e) : g.pending_requests.length > 0,
                y = _ ? A : g.pending_requests.length,
                I = (0, O.bG)([$.A], () => $.A.getLinkCode()),
                S = (0, O.bG)([$.A], () => $.A.getLinkCodeExpiresAt()),
                j = I ?? g.link_code,
                M = S ?? Date.parse(g.link_code_expires_at),
                P = a.useCallback(async () => {
                    try {
                        await o({ type: N.Empty });
                    } catch {
                        (0, K.P0)({ text: v.intl.string(E.default["+QRSxc"]), variant: "critical" });
                    }
                }, [o]),
                [k, w] = a.useState(b);
            b && !k && w(!0);
            let [U, G] = a.useState(!1),
                F = a.useCallback(() => {
                    (G(!1), h());
                }, [h]);
            (0, ee.A)(F);
            let B = !k || U,
                V = B
                    ? v.intl.format(E.default["6GaRTu"], { link: eE })
                    : v.intl.format(E.default["Ke+kz5"], { pendingCount: y, link: eE });
            return (0, r.jsxs)(Y.d, {
                transitionState: p,
                onClose: eC.tE,
                dismissable: !1,
                size: "md",
                "aria-label": v.intl.string(E.default.dMMSA0),
                children: [
                    U &&
                        (0, r.jsx)("div", {
                            className: ex.g,
                            children: (0, r.jsx)(m.$, {
                                variant: "secondary",
                                size: "sm",
                                icon: q.ChevronSmallLeftIcon,
                                text: v.intl.string(E.default.CLAQas),
                                onClick: () => G(!1),
                            }),
                        }),
                    (0, r.jsx)(Q.rQ, { alignCenter: !0, title: v.intl.string(E.default.dMMSA0), subtitle: V }),
                    (0, r.jsxs)(D.c, {
                        children: [
                            B &&
                                (0, r.jsx)(u.B, {
                                    direction: "vertical",
                                    align: "center",
                                    gap: 16,
                                    children: (0, r.jsx)(en.r, { linkCode: j, expiresAt: M, onRefresh: h }),
                                }),
                            (0, r.jsx)("div", {
                                hidden: B,
                                children: (0, r.jsx)(eA, { pendingRequests: T, linkedUsersProcessed: _ }),
                            }),
                        ],
                    }),
                    (0, r.jsx)(X.H, {
                        actionsFullWidth: !0,
                        actions:
                            k && !U
                                ? [
                                      {
                                          text: v.intl.string(E.default["RD76/V"]),
                                          variant: "secondary",
                                          onClick: function () {
                                              G(!0);
                                          },
                                      },
                                      {
                                          text: v.intl.string(E.default.OaHZUf),
                                          variant: "primary",
                                          onClick: P,
                                          disabled: !C || c,
                                      },
                                  ]
                                : void 0,
                    }),
                    (0, r.jsx)(ei, {}),
                    (0, r.jsx)(d.E, {
                        variant: "body-md/normal",
                        color: "text-subtle",
                        className: ex.r,
                        children: v.intl.format(E.default["0DHxym"], {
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
                title: v.intl.string(E.default.Z87TFb),
                variant: "app_store_lockdown",
                actions: [
                    {
                        text: v.intl.string(E.default["6FXIU6"]),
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
                            children: v.intl.string(E.default["1YhkP1"]),
                        }),
                        (0, r.jsxs)(u.B, {
                            children: [
                                (0, r.jsx)(c.D, {
                                    variant: "body-md/normal",
                                    children: v.intl.string(E.default.z1L5Wt),
                                }),
                                (0, r.jsx)(d.E, {
                                    variant: "body-md/normal",
                                    color: "text-subtle",
                                    children: v.intl.string(E.default.BaI6L4),
                                }),
                            ],
                        }),
                    ],
                }),
            });
        },
    },
    eT = (e) => {
        let { onSubmit: t, disabled: n, transitionState: l } = e,
            { task: i } = x(),
            a = e_[i.ui_component.component.type];
        return null == a
            ? null
            : (0, r.jsx)(a, {
                  configData: i.ui_component.component,
                  onSubmit: t,
                  taskId: i.task_id,
                  flowId: i.flow_context?.flow_id,
                  assignmentId: i.assignment_id,
                  disabled: n,
                  transitionState: l,
              });
    };
var eb = n(754302),
    ey = n(700265);
let eI = {
        [_.EMAIL_VERIFICATION]: v.intl.string(E.default.HC4IiR),
        [_.REFRESH_APP]: v.intl.string(E.default.SzfxQ3),
        [_.AGE_VERIFICATION]: v.intl.string(E.default["dSkE/A"]),
        [_.PARENTAL_CONSENT_CONNECTION]: v.intl.string(E.default.dMMSA0),
        [_.APP_STORE_PARENTAL_REVOCATION]: v.intl.string(E.default.Z87TFb),
    },
    eN = function () {
        let { task: e } = x(),
            t = e.flow_context.tasks,
            n = t.findIndex((t) => t.task_type === e.task_type),
            l = !I.has(e.task_type);
        return (0, r.jsxs)(u.B, {
            direction: "vertical",
            justify: "space-between",
            padding: V,
            className: ey.k,
            children: [
                (0, r.jsxs)(u.B, {
                    direction: "vertical",
                    justify: "space-between",
                    children: [
                        (0, r.jsx)(c.D, {
                            variant: "display-md",
                            className: ey.D,
                            children: v.intl.string(E.default["/OpRAP"]),
                        }),
                        l &&
                            (0, r.jsx)(u.B, {
                                direction: "vertical",
                                justify: "space-between",
                                gap: 0,
                                children: t.map((e, t) =>
                                    (0, r.jsx)(
                                        eb.B,
                                        {
                                            title: eI[e.task_type] ?? "",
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
                    children: v.intl.format(E.default["0DHxym"], { handleLogOut: () => R("safety_flows_sidebar") }),
                }),
            ],
        });
    };
var eS = n(450165);
let ej = n(843020);
function eR(e) {
    let { task: t, handleSubmit: n, disabled: l, transitionState: i } = e,
        [s, o] = a.useState(t),
        u = a.useMemo(() => ({ task: s, setTask: o }), [s, o]);
    a.useEffect(() => {
        o(t);
    }, [t]);
    let c = y.has(s.task_type);
    return (0, r.jsxs)(C.Provider, {
        value: u,
        children: [!c && (0, r.jsx)(eN, {}), (0, r.jsx)(eT, { onSubmit: n, disabled: l, transitionState: i })],
    });
}
let eO = function (e) {
    let { transitionState: t, onClose: n } = e,
        [l, i] = a.useState(null),
        [C, x] = a.useState(!0),
        [I, N] = a.useState(null),
        [S, j] = a.useState(!1),
        O = a.useCallback(async () => {
            (x(!0), N(null));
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
                !(0, p.uJ)(e.ui_component?.component.type) && b.has(e.ui_component.component.type)
                    ? i(e)
                    : i({
                          task_id: e.task_id,
                          task_type: _.REFRESH_APP,
                          assignment_id: e.assignment_id,
                          ui_component: { component: { type: T.REFRESH_APP, data: {} } },
                          flow_context: { tasks: [], flow_id: e.flow_context.flow_id },
                      });
            } catch {
                N(v.intl.string(E.default["/f++3g"]));
            } finally {
                x(!1);
            }
        }, [n]),
        M = a.useCallback(
            async (e) => {
                if (null !== l) {
                    j(!0);
                    try {
                        let t = { task_id: l.task_id, flow_id: l.flow_context.flow_id, data: e };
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
                        if (y.has(l.task_type)) throw e;
                        N(v.intl.string(E.default["+QRSxc"]));
                    } finally {
                        j(!1);
                    }
                }
            },
            [l, O],
        );
    (0, f.Ay)(() => {
        O();
    });
    let P = null != l && null === I && y.has(l.task_type);
    return (0, r.jsxs)("div", {
        className: eS.Tp,
        children: [
            (0, r.jsx)("img", { className: eS.xX, src: ej, alt: "" }),
            P && null != l
                ? (0, r.jsx)(eR, { task: l, handleSubmit: M, disabled: S, transitionState: t ?? s.ip.ENTERED })
                : (0, r.jsx)("div", {
                      className: eS.nA,
                      children: C
                          ? (0, r.jsx)(o.y, { type: o.y.Type.SPINNING_CIRCLE })
                          : (0, r.jsx)("div", {
                                className: eS.kL,
                                children: (0, r.jsxs)(u.B, {
                                    direction: "horizontal",
                                    justify: "start",
                                    className: eS.rf,
                                    children: [
                                        null !== I &&
                                            (0, r.jsxs)(u.B, {
                                                direction: "vertical",
                                                justify: "space-between",
                                                align: "center",
                                                className: eS.Nj,
                                                padding: 16,
                                                children: [
                                                    (0, r.jsxs)(u.B, {
                                                        direction: "vertical",
                                                        gap: 4,
                                                        children: [
                                                            (0, r.jsx)(c.D, {
                                                                variant: "heading-xl/semibold",
                                                                children: v.intl.string(v.t.c6kn6F),
                                                            }),
                                                            (0, r.jsx)(d.E, {
                                                                variant: "body-md/normal",
                                                                color: "text-muted",
                                                                children: v.intl.string(v.t.ZUEGFn),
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
                                                                text: v.intl.string(v.t["2jxGer"]),
                                                                onClick: () => {
                                                                    R("safety_flows_modal");
                                                                },
                                                            }),
                                                            (0, r.jsx)(m.$, {
                                                                fullWidth: !0,
                                                                text: v.intl.string(v.t["7NqTJn"]),
                                                                onClick: () => {
                                                                    O();
                                                                },
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                        null === I &&
                                            null != l &&
                                            (0, r.jsx)(eR, { task: l, handleSubmit: M, disabled: S }),
                                    ],
                                }),
                            }),
                  }),
        ],
    });
};
