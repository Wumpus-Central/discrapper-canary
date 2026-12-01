(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.reactFormatter = t.DEFAULT_REACT_RICH_TEXT_ELEMENTS = void 0),
    (t.formatReact = o),
    (t.makeReactFormatter = s));
let n = r(582128),
    i = r(524641),
    a = n.createElement;
function o(e, t, r) {
    return "string" == typeof e ? e : this.bindFormatValues(r, e, t);
}
function s(e) {
    return {
        format: o,
        builder: class extends i.FormatBuilder {
            constructor() {
                (super(...arguments), (this._nodeKey = 0), (this.result = []));
            }
            pushRichTextTag(t, r, n) {
                this.result.push(e[t](r, `${this.context.keyPrefix}.tag-${this._nodeKey++}`, n));
            }
            pushLiteralText(e) {
                "string" == typeof this.result[this.result.length - 1]
                    ? (this.result[this.result.length - 1] += e)
                    : this.result.push(e);
            }
            pushObject(e) {
                this.result.push(e);
            }
            finish() {
                return this.result;
            }
        },
    };
}
((t.DEFAULT_REACT_RICH_TEXT_ELEMENTS = {
    $b: (e, t) => a("strong", { key: t }, e),
    $i: (e, t) => a("em", { key: t }, e),
    $del: (e, t) => a("del", { key: t }, e),
    $code: (e, t) => a("code", { key: t }, e),
    $link: (e, t, [r]) => a("a", { href: r, key: t }, e),
    $p: (e, t) => a("p", { key: t }, e),
}),
    (t.reactFormatter = s(t.DEFAULT_REACT_RICH_TEXT_ELEMENTS)));
