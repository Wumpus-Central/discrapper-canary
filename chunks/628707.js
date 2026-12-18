n.d(t, { A: () => $ });
var s = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(855986),
    c = n(43990),
    o = n(815021),
    d = n(707554),
    h = n(163328),
    u = n(534514),
    g = n(683438),
    x = n(576705),
    m = n(7909),
    j = n(406704),
    f = n(707539),
    T = n(475825),
    v = n(62617);
function b(e) {
    let { alt: t, ariaLabel: n, ariaHidden: a, role: i, width: r, height: c, className: o, style: d } = e,
        h = l.useMemo(
            () => (0, v.H)({ width: r, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [r, c, d],
        );
    return (0, s.jsx)("img", {
        style: h,
        src: "https://cdn.discordapp.com/assets/content/a55e53565529b99537f24e9111b39ad84565ad76ac91760cfb5450a069dd640c.svg",
        className: (0, v.Z)(o),
        alt: t,
        "aria-label": n,
        "aria-hidden": a,
        role: i ?? "img",
    });
}
b.asset = { kind: "illustration", width: 288, height: 162 };
var p = n(834730),
    w = n(146587),
    N = n(116379);
function S(e) {
    let { channel: t, header: n, startThread: l } = e,
        a = (0, j.n)(t),
        i = (0, j.Tb)(t);
    return (0, s.jsxs)("div", {
        className: N.kL,
        children: [
            (0, s.jsx)("div", {
                className: N.bm,
                children: (0, s.jsx)(b, { alt: "", ariaHidden: !0, width: 256, height: 144 }),
            }),
            (0, s.jsx)(u.D, { className: N.wx, variant: "heading-xl/semibold", children: n }),
            (0, s.jsx)(p.E, { color: "text-default", variant: "body-md/normal", children: w.intl.string(w.t.jmq9GC) }),
            a || i
                ? (0, s.jsx)("div", {
                      "data-button-hoisted-classname-wrapper": !0,
                      className: N.lO,
                      children: (0, s.jsx)(c.$, { variant: "primary", text: w.intl.string(w.t.rBIGBL), onClick: l }),
                  })
                : null,
        ],
    });
}
var k = n(28579),
    C = n(798393);
function H(e) {
    let { channel: t, threadIds: n, startThread: a, goToThread: r } = e,
        c = l.useCallback(
            (e) => (0, s.jsx)(k.A, { threadId: n[e.row], goToThread: r }, `${e.section}-${e.row}`),
            [n, r],
        );
    return 0 === n.length
        ? (0, s.jsx)(S, { channel: t, header: w.intl.string(w.t.HgTQ8p), startThread: a })
        : (0, s.jsx)(T.OZ, {
              className: i()(C.p_, C.uW),
              fade: !0,
              sections: [n.length],
              sectionHeight: 0,
              rowHeight: 80,
              renderRow: c,
              renderSection: () => null,
              chunkSize: 20,
          });
}
var y = n(392421),
    E = n(602137),
    A = n(289873),
    I = n(424798);
let _ = new Set();
function R(e) {
    let { channel: t, startThread: n, goToThread: a } = e,
        { joinedThreadIds: i, unjoinedThreadIds: r } = (0, I.jO)(t),
        {
            threadIds: c,
            canLoadMore: o,
            loading: d,
            loadMore: h,
        } = (0, I.Fr)(t, E.T.LATEST_ACTIVITY, _, y.n.MATCH_SOME),
        u = l.useRef(null);
    (0, I.Kk)();
    let g = l.useCallback(
            (e) => {
                let t = 0 === e.section ? i : 1 === e.section ? r : c;
                return (0, s.jsx)(k.A, { threadId: t[e.row], goToThread: a }, `${e.section}-${e.row}`);
            },
            [c, i, r, a],
        ),
        x = l.useCallback(
            (e) =>
                0 === e.section
                    ? (0, s.jsx)(z, { text: w.intl.formatToPlainString(w.t["4E27fz"], { count: i.length }) }, e.section)
                    : 1 === e.section
                      ? (0, s.jsx)(z, { text: w.intl.formatToPlainString(w.t.csPc4D, { count: r.length }) }, e.section)
                      : (0, s.jsx)(z, { text: w.intl.string(w.t["wUNQ+w"]) }, e.section),
            [i.length, r.length],
        ),
        m = l.useCallback(
            (e) => ((1 === e && i.length > 0) || (2 === e && (i.length > 0 || r.length > 0)) ? 64 : 32),
            [i.length, r.length],
        ),
        j = l.useCallback(() => {
            let e = u.current?.getScrollerState();
            if (null == e) return;
            let t = e.scrollTop + e.offsetHeight;
            e.scrollHeight - t < 200 && h();
        }, [h]);
    if (0 === i.length && 0 === r.length && 0 === c.length)
        if (d) return (0, s.jsx)("div", { className: C.p_, children: (0, s.jsx)(A.y, { className: C.u1 }) });
        else
            return (0, s.jsx)("div", {
                className: C.p_,
                children: (0, s.jsx)(S, { channel: t, header: w.intl.string(w.t.HgTQ8p), startThread: n }),
            });
    return (0, s.jsx)(T.OZ, {
        ref: u,
        className: C.p_,
        fade: !0,
        sections: [i.length, r.length, c.length],
        sectionHeight: m,
        rowHeight: 80,
        renderRow: g,
        renderSection: x,
        chunkSize: 20,
        onScroll: o ? j : void 0,
    });
}
function z(e) {
    let { text: t } = e;
    return (0, s.jsx)(p.E, { color: "text-default", variant: "body-xs/semibold", className: C.bV, children: t });
}
var D = n(747926),
    O = n(37411),
    B = n(652215),
    Q = n(37977);
function $(e) {
    let { channel: t, className: n, onClose: a, context: g } = e,
        T = (0, r.bG)([x.A], () => x.A.can(B.xBc.READ_MESSAGE_HISTORY, t)),
        v = (0, j.AI)(t);
    function b() {
        (a(), (0, D.Tv)(t, void 0, "Thread Browser Empty State"));
    }
    let p = l.useCallback(
            (e, t) => {
                (a(), (0, D.JA)(e, !t, O.H9.BROWSER));
            },
            [a],
        ),
        N = (function (e, t) {
            let [n, s] = l.useState(""),
                [a, i] = l.useState(!1),
                [r, c] = l.useState(!1),
                [o, d] = l.useState([]);
            return {
                query: n,
                setQuery: function (e) {
                    (s(e), 0 === e.length && c(!1));
                },
                isLoading: a,
                hasResults: r,
                submit: async function () {
                    if (null != n && "" !== n && !a) {
                        i(!0);
                        try {
                            let s = await m.A.searchThreads(e, t, n);
                            (c(!0), d(s));
                        } finally {
                            i(!1);
                        }
                    }
                },
                results: o,
            };
        })(t.guild_id, t.id);
    return (
        l.useEffect(() => {
            (0, f.ju)();
        }, []),
        (0, s.jsx)("div", {
            className: i()(n, Q.kL),
            children: (0, s.jsx)(d.F, {
                component: (0, s.jsxs)("div", {
                    className: Q.wx,
                    children: [
                        (0, s.jsx)(h.ThreadIcon, { size: "md", color: "currentColor", className: Q.aM }),
                        (0, s.jsx)(u.D, {
                            variant: "heading-sm/semibold",
                            className: Q.DD,
                            children: w.intl.string(w.t.E3H5lE),
                        }),
                        T
                            ? (0, s.jsxs)(s.Fragment, {
                                  children: [(0, s.jsx)("div", { className: Q.yF }), (0, s.jsx)(F, { ...N })],
                              })
                            : null,
                        (0, s.jsx)("div", { className: Q.jH }),
                        v
                            ? (0, s.jsx)("div", {
                                  className: Q.Tf,
                                  children: (0, s.jsx)(c.$, {
                                      size: "sm",
                                      onClick: function () {
                                          (a(), (0, D.Tv)(t, void 0, "Thread Browser Toolbar"));
                                      },
                                      text: w.intl.string(w.t.CumH4u),
                                  }),
                              })
                            : null,
                        "modal" === g
                            ? (0, s.jsx)("div", {
                                  className: Q.ut,
                                  children: (0, s.jsx)(o.J, { size: "sm", onClick: a }),
                              })
                            : null,
                    ],
                }),
                children: N.hasResults
                    ? (0, s.jsx)(H, { channel: t, startThread: b, goToThread: p, threadIds: N.results })
                    : (0, s.jsx)(R, { channel: t, startThread: b, goToThread: p }),
            }),
        })
    );
}
function F(e) {
    let { query: t, setQuery: n, submit: l } = e;
    return (0, s.jsx)(g.I, {
        size: "sm",
        autoFocus: !0,
        query: t,
        onChange: (e) => n(e),
        onClear: () => n(""),
        onKeyDown: (e) => "Enter" === e.key && l(),
        placeholder: w.intl.string(w.t.h0JN7Q),
        "aria-label": w.intl.string(w.t.h0JN7Q),
    });
}
