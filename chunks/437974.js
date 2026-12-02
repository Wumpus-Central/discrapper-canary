a.d(t, { default: () => j });
var n = a(477900),
    i = a(582128),
    l = a(404938),
    r = a(582306),
    s = a(201895),
    o = a(834730),
    m = a(771871),
    u = a(379418),
    d = a(883112);
let c = i.memo(function (e) {
    let { preview: t } = e;
    return (0, d.A)(t);
});
var p = a(536637),
    v = a.n(p);
let f = ["F", "f", "D", "S", "s", "d", "T", "t", "R"];
var h = a(759537),
    x = a(792996),
    g = a(430014);
function j(e) {
    let { initial: t, inserting: a, onSave: d, onClose: p, ...j } = e,
        [C, S] = i.useState(() => t.parsed.clone()),
        [b, y] = i.useState(t.format),
        k = (0, u.WA)({ timestamp: C.unix().toString(), format: b }),
        w = i.useMemo(() => {
            var e;
            return (
                (e = k?.timestamp ?? t.timestamp),
                f.flatMap((t) => {
                    let a = (0, u.WA)({ timestamp: e, format: t });
                    return null == a ? [] : [a];
                })
            );
        }, [k?.timestamp, t.timestamp]),
        F = i.useMemo(() => w.map((e) => ({ value: e.format, name: [(0, n.jsx)(c, { preview: e }, e.format)] })), [w]),
        M = x.intl.currentLocale,
        T = i.useMemo(
            () =>
                new Intl.DateTimeFormat(M, { timeZoneName: "longGeneric" })
                    .formatToParts(C.toDate())
                    .find((e) => "timeZoneName" === e.type)?.value,
            [C, M],
        );
    return (0, n.jsx)(l.a, {
        ...j,
        size: "md",
        maxHeight: "viewport",
        title: x.intl.string(a ? h.default.KC3qmW : h.default.y2BeR8),
        onClose: p,
        actions: [
            { text: x.intl.string(x.t["ETE/oC"]), variant: "secondary", onClick: p },
            {
                text: x.intl.string(x.t["R3BPH+"]),
                variant: "primary",
                disabled: null == k,
                autoFocus: !1,
                onClick: () => {
                    null != k && (d(k), p());
                },
            },
        ],
        children: (0, n.jsxs)("div", {
            className: g.OA,
            children: [
                (0, n.jsxs)("div", {
                    children: [
                        (0, n.jsxs)("div", {
                            className: g.KQ,
                            children: [
                                (0, n.jsx)(r.J, {
                                    label: x.intl.string(x.t.pSZKvM),
                                    value: C,
                                    onSelect: (e) =>
                                        S(
                                            C.isSame(e, "day")
                                                ? C.clone()
                                                : v()([
                                                      e.year(),
                                                      e.month(),
                                                      e.date(),
                                                      C.hour(),
                                                      C.minute(),
                                                      C.second(),
                                                  ]),
                                        ),
                                    required: !0,
                                }),
                                (0, n.jsx)(s.c, {
                                    label: x.intl.string(x.t.GOmEb8),
                                    value: C,
                                    onChange: S,
                                    intervalInMinutes: 30,
                                    includeSeconds: "S" === b || "T" === b,
                                    required: !0,
                                    autoFocus: !0,
                                }),
                            ],
                        }),
                        (0, n.jsx)(o.E, {
                            variant: "body-sm/normal",
                            color: "text-muted",
                            children: x.intl.format(h.default.IamGW0, {
                                zone: T ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
                                offset: (k?.parsed ?? C).format("Z"),
                            }),
                        }),
                    ],
                }),
                (0, n.jsx)(m.z, { label: x.intl.string(h.default.BuFOwE), options: F, value: b ?? "f", onChange: y }),
            ],
        }),
    });
}
