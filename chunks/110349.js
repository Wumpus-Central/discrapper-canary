n.d(e, { A: () => u });
var r = n(477900),
    i = n(582128),
    a = n(503698),
    s = n.n(a),
    p = n(834730),
    o = n(46054),
    c = n(610708);
class l {
    content;
    channelId;
    interactive;
    prepared = !1;
    markup;
    listeners = new Set();
    constructor(t, e, n) {
        ((this.content = t), (this.channelId = e), (this.interactive = n), (this.markup = t));
    }
    getSnapshot = () => this.markup;
    getServerSnapshot = () => this.content;
    subscribe = (t) => (
        this.listeners.add(t),
        this.prepare(),
        () => {
            this.listeners.delete(t);
        }
    );
    prepare() {
        if (!this.prepared) {
            this.prepared = !0;
            try {
                this.markup = o.A.parse(
                    this.content,
                    !0,
                    {
                        allowHeading: !0,
                        allowList: !0,
                        allowLinks: !0,
                        noStyleAndInteraction: !this.interactive,
                        formatInline: !0,
                        channelId: this.channelId,
                    },
                    (t) =>
                        (function (t) {
                            let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            function n(t) {
                                if ("image" === t.type) return [];
                                if ("newline" === t.type || "br" === t.type) return [{ type: "text", content: " " }];
                                if ("codeBlock" === t.type)
                                    return [
                                        { type: "inlineCode", content: String(t.content).trim().replace(/\s+/g, " ") },
                                    ];
                                if ("list" === t.type)
                                    return t.items.flatMap((t, e) => [
                                        ...(0 === e ? [] : [{ type: "text", content: " \xb7 " }]),
                                        ...r(t),
                                    ]);
                                let n = Array.isArray(t.content) ? r(t.content) : t.content;
                                return "paragraph" === t.type || "blockQuote" === t.type
                                    ? [...r(t.content), { type: "text", content: " " }]
                                    : e ||
                                        ("link" !== t.type &&
                                            "url" !== t.type &&
                                            "autolink" !== t.type &&
                                            "attachmentLink" !== t.type)
                                      ? "heading" === t.type
                                          ? [
                                                { type: "strong", content: n },
                                                { type: "text", content: " " },
                                            ]
                                          : [{ ...t, content: n }]
                                      : "string" == typeof n
                                        ? [{ type: "text", content: n }]
                                        : (n ?? []);
                            }
                            function r(t) {
                                return (Array.isArray(t) ? t : [t]).flatMap(n);
                            }
                            return r(t);
                        })(t, this.interactive),
                );
            } catch (t) {
                (0, c.f3)("Unable to prepare Cap preview text", t);
            }
            for (let t of this.listeners) t();
        }
    }
}
var h = n(195679),
    y = n(165648);
function u(t) {
    let {
            content: e,
            channelId: n,
            lines: a = 3,
            className: o,
            variant: c = "body-sm/normal",
            interactive: u = !1,
            color: d = "text-muted",
        } = t,
        m = i.useMemo(() => new l(e, n, u), [e, n, u]),
        f = i.useSyncExternalStore(m.subscribe, m.getSnapshot, m.getServerSnapshot);
    return (0, r.jsx)(p.E, {
        tag: "span",
        variant: c,
        color: d,
        lineClamp: a,
        className: s()(u && "body-xs/normal" !== c && y.PT, "body-xs/normal" === c && h.o, o),
        children: f,
    });
}
