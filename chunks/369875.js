var n = a(477900),
    r = a(582128),
    l = a(404938),
    u = a(331322),
    o = a(834730),
    s = a(589228),
    i = a(146587);
let c = [
    {
        name: "welcome",
        title: s.default.lQTMTN,
        paragraphs: [s.default["7WBlDR"], s.default.nTk7yd],
        button: s.default["0HeB+i"],
    },
    {
        name: "mostly_nothing",
        title: s.default["unG+Ki"],
        paragraphs: [s.default.N3LCvc, s.default["7pN4MZ"]],
        button: s.default.eGxDpc,
    },
    { name: "yes", title: s.default["xD/Zvs"], paragraphs: [s.default["w7R0o+"]], button: s.default.WyljTh },
    {
        name: "probably_not",
        title: s.default.X3fJHg,
        paragraphs: [s.default["OHGz/d"], s.default.Ch8oI5],
        button: s.default.FHMsJh,
    },
    {
        name: "access_granted",
        title: s.default["+aS1XU"],
        paragraphs: [s.default["8PN7Jp"]],
        button: s.default["wsnhK/"],
    },
];
a.d(
    e,
    {},
    {
        default: function (t) {
            let { onAccept: e, onClose: a, analytics: s, onGuardStart: f, ...d } = t,
                [p, h] = r.useState(0),
                m = r.useRef(null),
                g = r.useRef(!1),
                b = r.useRef(0),
                y = c[p];
            return (
                r.useLayoutEffect(() => {
                    s.viewStep(p + 1, y.name);
                }, [s, p, y.name]),
                r.useLayoutEffect(() => {
                    if (p > 0) {
                        let t = performance.now() + 350;
                        ((b.current = t), f(t));
                    }
                    let t = m.current?.closest('[role="dialog"]')?.querySelector("h1");
                    null != t && ((t.tabIndex = -1), t.focus());
                }, [f, p]),
                (0, n.jsx)(l.a, {
                    ...d,
                    onClose: function () {
                        return (s.dismiss("close_button"), a());
                    },
                    title: i.intl.string(y.title),
                    actions: [
                        {
                            text: i.intl.string(y.button),
                            variant: "primary",
                            onClick: function () {
                                let t = performance.now();
                                if (g.current || t < b.current) return;
                                ((b.current = t + 350), f(b.current));
                                let n = p === c.length - 1;
                                (n && (g.current = !0), s.clickStep(), n) ? (s.complete(), e(), a()) : h(p + 1);
                            },
                            onKeyDown: function (t) {
                                t.repeat && ("Enter" === t.key || " " === t.key) && t.preventDefault();
                            },
                            autoFocus: !1,
                        },
                    ],
                    children: (0, n.jsx)(u.B, {
                        ref: m,
                        gap: 16,
                        children: y.paragraphs.map((t) => {
                            let e = i.intl.string(t);
                            return (0, n.jsx)(o.E, { tag: "p", variant: "body-md/normal", children: e }, e);
                        }),
                    }),
                })
            );
        },
    },
);
