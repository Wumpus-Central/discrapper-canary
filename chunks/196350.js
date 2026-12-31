l.d(t, { A: () => E });
var n = l(477900),
    a = l(582128),
    s = l(503698),
    r = l.n(s),
    i = l(834730),
    o = l(140735),
    c = l(97808),
    d = l(778712),
    m = l(486020),
    u = l(46054),
    g = l(200700),
    f = l(215380),
    h = l(146587);
let p = {
        alert: { label: () => h.intl.string(f.default.Vi4cjL), blockedStyle: !1 },
        block: { label: () => h.intl.string(f.default.YdnZ8q), blockedStyle: !0 },
        timeout: { label: () => h.intl.string(f.default.QGrx9O), blockedStyle: !0 },
        allow: { label: () => h.intl.string(f.default.RGzFNK), blockedStyle: !1 },
    },
    x = {
        blocked: { label: () => h.intl.string(f.default.YdnZ8q), tone: "red" },
        alert: { label: () => h.intl.string(f.default["8ockl9"]), tone: "blurple" },
        allowed: { label: () => h.intl.string(f.default.RGzFNK), tone: "green" },
    },
    b = ["blocked", "alert", "allowed"],
    v = { block: "blocked", timeout: "blocked", alert: "alert", allow: "allowed" };
function j(e) {
    var t, l;
    let n,
        a = [
            "timeout" !== (t = e).outcome || null == t.timeout_seconds
                ? null
                : h.intl.formatToPlainString(h.t["3LYql6"], {
                      duration:
                          ((l = t.timeout_seconds),
                          null != (n = (0, g.getFriendlyDurationString)(l))
                              ? n
                              : l % 604800 == 0
                                ? h.intl.formatToPlainString(h.t.EmoBD2, { weeks: l / 604800 })
                                : l % 86400 == 0
                                  ? h.intl.formatToPlainString(h.t["k2UNz+"], { days: l / 86400 })
                                  : l % 3600 == 0
                                    ? h.intl.formatToPlainString(h.t.xCjYxK, { hours: l / 3600 })
                                    : l % 60 == 0
                                      ? h.intl.formatToPlainString(h.t.opVZ9q, { mins: l / 60 })
                                      : h.intl.formatToPlainString(h.t["4zv/jq"], { secs: l })),
                  }),
            e.reason,
        ]
            .filter((e) => null != e && "" !== e)
            .join(" ");
    return "" === a ? null : a;
}
var k = l(984097),
    N = l(13673);
let A = { blurple: "text-brand", red: "text-feedback-critical", green: "text-feedback-positive" };
function y(e) {
    let { example: t } = e,
        l = j(t);
    return null == l
        ? null
        : (0, n.jsx)(i.E, {
              variant: "body-xs/normal",
              color: "text-muted",
              lineClamp: 2,
              selectable: !0,
              children: l,
          });
}
let C = ["glazedgamer", "sprinkles", "donutking"];
function S(e) {
    var t;
    let { example: l, username: a, showReason: s } = e,
        { label: g, blockedStyle: x } = p[l.outcome];
    return (0, n.jsxs)("li", {
        className: r()(k.nM, { [r()(k.HV, N.DX)]: x }),
        children: [
            (0, n.jsx)(o.A, { children: `${g()}: ` }),
            (0, n.jsx)("span", {
                className: k.my,
                children: (0, n.jsx)(c.eu, {
                    src: (0, m.AE)(void 0, void 0),
                    size: d._3.SIZE_24,
                    "aria-label": h.intl.string(f.default["1yI0xV"]),
                }),
            }),
            (0, n.jsxs)("div", {
                className: k.fw,
                children: [
                    (0, n.jsx)(i.E, { variant: "body-sm/semibold", color: "text-strong", children: a }),
                    (0, n.jsx)(i.E, {
                        variant: "body-sm/normal",
                        color: "text-default",
                        selectable: !0,
                        children: ((t = l.content), u.A.parseEmbedTitleWithoutLinks(t, !0)),
                    }),
                    s ? (0, n.jsx)(y, { example: l }) : null,
                ],
            }),
        ],
    });
}
function M(e) {
    let { group: t, firstIndex: l } = e,
        s = a.useId(),
        r = x[t.section],
        o = new Set(t.examples.map(j)),
        c = 1 === o.size ? t.examples.map(j)[0] : null;
    return (0, n.jsxs)("div", {
        className: k.UO,
        children: [
            (0, n.jsxs)("div", {
                className: k.RZ,
                children: [
                    (0, n.jsx)(i.E, {
                        id: s,
                        variant: "body-xs/semibold",
                        color: A[r.tone],
                        tag: "span",
                        children: r.label(),
                    }),
                    null != c
                        ? (0, n.jsxs)(n.Fragment, {
                              children: [
                                  (0, n.jsx)(i.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      className: k.IQ,
                                      "aria-hidden": !0,
                                      children: "\xb7",
                                  }),
                                  (0, n.jsx)(i.E, {
                                      variant: "body-xs/semibold",
                                      color: "text-muted",
                                      tag: "span",
                                      children: c,
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
            (0, n.jsx)("ul", {
                className: k.m7,
                "aria-labelledby": s,
                children: t.examples.map((e, t) =>
                    (0, n.jsx)(S, { example: e, username: C[(l + t) % C.length], showReason: o.size > 1 }, t),
                ),
            }),
        ],
    });
}
function E(e) {
    var t;
    let { automod: l } = e,
        a =
            ((t = l.examples),
            b
                .map((e) => ({ section: e, examples: t.filter((t) => v[t.outcome] === e) }))
                .filter((e) => e.examples.length > 0)),
        s = l.rule_name.trim();
    return (0, n.jsxs)("div", {
        className: k.Nr,
        children: [
            "" !== s
                ? (0, n.jsx)("div", {
                      className: k.hk,
                      children: (0, n.jsx)(i.E, {
                          variant: "body-sm/normal",
                          color: "text-default",
                          lineClamp: 1,
                          children: s,
                      }),
                  })
                : null,
            a.map((e, t) =>
                (0, n.jsx)(
                    M,
                    {
                        group: e,
                        firstIndex: a.slice(0, t).reduce((e, t) => {
                            let { examples: l } = t;
                            return e + l.length;
                        }, 0),
                    },
                    e.section,
                ),
            ),
        ],
    });
}
