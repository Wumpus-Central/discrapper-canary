e.d(n, { $: () => P, default: () => B });
var i = e(477900),
    a = e(582128),
    l = e(855986),
    s = e(404938),
    r = e(503698),
    u = e.n(r),
    o = e(559106),
    c = e(802926);
function d(t) {
    let { data: n, disabled: e } = t,
        { content: a, className: l, onClick: s, disabled: r } = n;
    return (0, i.jsx)(o.vN, {
        children: (0, i.jsx)("button", {
            type: "button",
            className: u()(c.A, l),
            onClick: s,
            disabled: e || r,
            children: a,
        }),
    });
}
let m = function (t) {
    let { buttons: n, disabled: e, className: a } = t;
    return (0, i.jsx)("div", {
        role: "group",
        className: u()(c.O, a),
        children: n.map((t, n) => (0, i.jsx)(d, { data: t, disabled: e }, n)),
    });
};
var h = e(834730),
    g = e(331322),
    D = e(534514),
    b = e(858899),
    C = e(150934),
    x = e(103557),
    p = e(262577),
    A = e(964486),
    f = e(688810),
    N = e(143133),
    _ = e(504049),
    y = e(226698),
    j = e(734057),
    O = e(287809),
    T = e(129230),
    v = e(562153),
    I = e(200700),
    k = e(652215),
    U = e(146587),
    E = e(290782),
    S = e(964079),
    R = e(456439);
function M(t) {
    return {
        value: t,
        get label() {
            return (0, I.getFriendlyDurationString)(t);
        },
    };
}
let w = [
    M(I.DisableCommunicationDuration.DURATION_60_SEC),
    M(I.DisableCommunicationDuration.DURATION_5_MIN),
    M(I.DisableCommunicationDuration.DURATION_10_MIN),
    M(I.DisableCommunicationDuration.DURATION_1_HOUR),
    M(I.DisableCommunicationDuration.DURATION_1_DAY),
    M(I.DisableCommunicationDuration.DURATION_1_WEEK),
];
function P(t) {
    let { duration: n, onChange: e } = t;
    return (0, i.jsxs)(g.B, {
        gap: 8,
        children: [
            (0, i.jsx)(D.D, { variant: "heading-xs/semibold", children: U.intl.string(U.t["9XsExm"]) }),
            (0, i.jsx)(m, {
                buttons: w.map((t) =>
                    (function (t, n, e) {
                        let { value: a, label: l } = t;
                        return {
                            content: (0, i.jsx)(h.E, {
                                variant: "body-sm/semibold",
                                className: n ? R.u$ : R.nM,
                                children: l,
                            }),
                            className: n ? R.XZ : R.aK,
                            onClick: () => e(a),
                        };
                    })(t, t.value === n, e),
                ),
            }),
        ],
    });
}
function B(t) {
    let { guildId: n, userId: e, anaylticsLocations: r, transitionState: u, onClose: o, modReportId: c } = t,
        { analyticsLocations: d } = (0, f.Ay)(),
        m = r?.[0] ?? d?.[0] ?? null,
        h = (0, l.bG)([O.default], () => O.default.getUser(e), [e]),
        [R, M] = a.useState(I.DisableCommunicationDuration.DURATION_60_SEC),
        [w, B] = a.useState(""),
        [G, H] = a.useState(!1),
        [K, L] = a.useState(!1),
        $ = (0, l.bG)([j.A], () => j.A.getChannel(c)?.isArchivedThread()),
        q = (0, _.$9)(n, { location: m, targetUserId: e }),
        F = a.useCallback(async () => {
            if (null != h) {
                H(!0);
                try {
                    (await p.A.setCommunicationDisabledDuration(n, e, R, w, m, c),
                        K && null != c && y.A.resolveFlag(c),
                        q(_.Nj.TIMEOUT),
                        (0, b.P0)({
                            text: U.intl.formatToPlainString(U.t.O9C3Nt, { user: v.Ay.getName(n, null, h) }),
                            variant: "success",
                        }),
                        o());
                } catch (t) {
                    (0, b.P0)({ text: U.intl.string(U.t.epyCuh), variant: "critical" });
                } finally {
                    H(!1);
                }
            }
        }, [n, h, e, o, R, w, m, q, c, K]);
    return ((0, A.Ay)(() => {
        null != h && T.default.track(k.HAw.OPEN_MODAL, { type: I.aZ, guild_id: n, other_user_id: h.id });
    }),
    a.useEffect(() => {
        (null == h || null == n) && o();
    }, [n, h, o]),
    null == h || null == n)
        ? null
        : (0, i.jsx)(s.a, {
              transitionState: u,
              title: U.intl.formatToPlainString(U.t.OhsOy0, { user: v.Ay.getName(n, null, h) }),
              subtitle: U.intl.format(U.t.Ns83GT, { helpdeskArticle: I.MO }),
              actions: [
                  { text: U.intl.string(U.t["ETE/oC"]), onClick: o, variant: "secondary" },
                  { text: U.intl.string(U.t.MlPTIi), onClick: F, loading: G },
              ],
              actionBarInput:
                  null == c || $
                      ? void 0
                      : (0, i.jsx)(C.S, {
                            checked: K,
                            onChange: (t) => L(t),
                            labelType: "secondary",
                            label: U.intl.string((0, N.dU)(S.default["8yIKem"], E.default["1q35pq"])),
                        }),
              onClose: o,
              children: (0, i.jsxs)(g.B, {
                  gap: 16,
                  children: [
                      (0, i.jsx)(P, { duration: R, onChange: M }),
                      (0, i.jsxs)(g.B, {
                          gap: 8,
                          children: [
                              (0, i.jsx)(D.D, { variant: "heading-xs/semibold", children: U.intl.string(U.t.ewHW15) }),
                              (0, i.jsx)(x.f, {
                                  value: w,
                                  onChange: (t) => B(t),
                                  placeholder: U.intl.string(U.t.GakiH1),
                                  rows: 4,
                                  maxLength: 512,
                              }),
                          ],
                      }),
                  ],
              }),
          });
}
