l.d(e, { default: () => w });
var a = l(477900),
    n = l(582128),
    i = l(837381),
    r = l(404938),
    s = l(765178),
    u = l(858899),
    o = l(683438),
    c = l(43990),
    d = l(834730),
    f = l(928039),
    h = l(662090),
    p = l(143133),
    g = l(61916),
    m = l(223863),
    x = l(151054),
    S = l(403362),
    b = l(794412),
    k = l(129230),
    C = l(652215),
    j = l(462617),
    v = l(714572),
    D = l(146587);
l(349828);
var P = l(290782),
    R = l(548654);
function w(t) {
    let { transitionState: e, onClose: l, parentId: d, source: w } = t;
    n.useEffect(() => {
        k.default.track(C.HAw.FAVORITES_GUILD_ADD_MODAL_OPENED, { source: w });
    }, [w]);
    let [A, E] = n.useState(""),
        [_, O] = n.useState([]),
        [y, M] = n.useState(!1),
        N = (0, j.A)(),
        { results: H, updateSearchText: L } = (0, x.R)({
            includeMissingDMs: !0,
            channelFilter: N,
            selectedDestinations: _,
        }),
        U = _.length,
        F = U >= 20,
        Q = n.useCallback(
            (t) => {
                (E(t), L(t));
            },
            [L],
        ),
        T = n.useCallback(
            (t, e) => {
                let l = (0, m.I)(t),
                    a = !_.some((t) => (0, m.I)(t) === l);
                (a && F) ||
                    (null != e &&
                        s.O.announce(
                            D.intl.formatToPlainString(a ? v.default.mvPjcC : v.default.SgkNaU, {
                                name: e,
                                count: a ? U + 1 : U - 1,
                            }),
                            "polite",
                        ),
                    O(a ? [..._, t] : _.filter((t) => (0, m.I)(t) !== l)));
            },
            [U, _, F],
        ),
        q = n.useCallback(async () => {
            M(!0);
            let t = (await Promise.all(_.map(m.pk))).filter(S.Vq);
            if (0 === t.length) {
                ((0, u.P0)({ text: D.intl.string((0, p.dU)(D.t.R0RpRX, P.default.cS8bw3)), variant: "critical" }),
                    M(!1));
                return;
            }
            ((0, b.S_)({ channelIds: t, parentId: d ?? null, source: "modal" }), l());
        }, [l, d, _]),
        V = n.useMemo(() => H.filter((t) => t.type !== h.rD.HEADER), [H]),
        X = (0, g.s)({ rowData: V, selectedDestinations: _, handleToggleDestination: T, disableSelection: F }),
        z = n.useRef(null),
        B = (0, f.A)("favorites-add-channel-modal", z),
        G = n.useMemo(
            () => ({ sections: [1], sectionHeight: 0, rowHeight: 72, renderRow: () => (0, a.jsx)(I, {}) }),
            [],
        );
    return (0, a.jsx)(i.hD, {
        navigator: B,
        children: (0, a.jsx)(i.PR, {
            children: (t) => {
                let { ref: n, ...i } = t;
                return (0, a.jsx)(r.a, {
                    title: D.intl.string(v.default.Rp35U1),
                    actions: [],
                    transitionState: e,
                    onClose: l,
                    input: (0, a.jsx)(o.I, {
                        query: A,
                        onChange: Q,
                        onClear: () => Q(""),
                        placeholder: D.intl.string(D.t["5h0QOP"]),
                        "aria-label": D.intl.string(D.t["5h0QOP"]),
                        autoFocus: !0,
                    }),
                    actionBarInput: (0, a.jsx)("div", {
                        className: R.c,
                        children: (0, a.jsx)(c.$, {
                            variant: "primary",
                            size: "md",
                            fullWidth: !0,
                            text:
                                U >= 2
                                    ? D.intl.formatToPlainString(v.default.LbCa8x, { count: U })
                                    : D.intl.string(v.default.xKXcSu),
                            onClick: q,
                            disabled: 0 === U,
                            loading: y,
                        }),
                    }),
                    listProps: {
                        ...(0 === V.length ? G : X),
                        ...i,
                        ref: (t) => {
                            ((z.current = t), (n.current = t?.getScrollerNode() ?? null));
                        },
                    },
                });
            },
        }),
    });
}
function I() {
    return (0, a.jsx)("div", {
        className: R.p,
        children: (0, a.jsx)(d.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: D.intl.string(v.default.kQL9be),
        }),
    });
}
