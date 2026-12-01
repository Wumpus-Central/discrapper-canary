function r(e, t, r) {
    ((this.locales = e), (this.formats = t), (this.pluralFn = r));
}
function n(e) {
    this.id = e;
}
function i(e, t, r, n, i) {
    ((this.id = e), (this.useOrdinal = t), (this.offset = r), (this.options = n), (this.pluralFn = i));
}
function a(e, t, r, n) {
    ((this.id = e), (this.offset = t), (this.numberFormat = r), (this.string = n));
}
function o(e, t) {
    ((this.id = e), (this.options = t));
}
((t.default = r),
    (r.prototype.compile = function (e) {
        return (
            (this.pluralStack = []),
            (this.currentPlural = null),
            (this.pluralNumberFormat = null),
            this.compileMessage(e)
        );
    }),
    (r.prototype.compileMessage = function (e) {
        if (!(e && "messageFormatPattern" === e.type))
            throw Error('Message AST is not of type: "messageFormatPattern"');
        var t,
            r,
            n,
            i = e.elements,
            a = [];
        for (t = 0, r = i.length; t < r; t += 1)
            switch ((n = i[t]).type) {
                case "messageTextElement":
                    a.push(this.compileMessageText(n));
                    break;
                case "argumentElement":
                    a.push(this.compileArgument(n));
                    break;
                default:
                    throw Error("Message element does not have a valid type");
            }
        return a;
    }),
    (r.prototype.compileMessageText = function (e) {
        return this.currentPlural && /(^|[^\\])#/g.test(e.value)
            ? (this.pluralNumberFormat || (this.pluralNumberFormat = new Intl.NumberFormat(this.locales)),
              new a(this.currentPlural.id, this.currentPlural.format.offset, this.pluralNumberFormat, e.value))
            : e.value.replace(/\\#/g, "#");
    }),
    (r.prototype.compileArgument = function (e) {
        var t = e.format;
        if (!t) return new n(e.id);
        var r,
            a = this.formats,
            s = this.locales,
            l = this.pluralFn;
        switch (t.type) {
            case "numberFormat":
                return ((r = a.number[t.style]), { id: e.id, format: new Intl.NumberFormat(s, r).format });
            case "dateFormat":
                return ((r = a.date[t.style]), { id: e.id, format: new Intl.DateTimeFormat(s, r).format });
            case "timeFormat":
                return ((r = a.time[t.style]), { id: e.id, format: new Intl.DateTimeFormat(s, r).format });
            case "pluralFormat":
                return ((r = this.compileOptions(e)), new i(e.id, t.ordinal, t.offset, r, l));
            case "selectFormat":
                return ((r = this.compileOptions(e)), new o(e.id, r));
            default:
                throw Error("Message element does not have a valid format type");
        }
    }),
    (r.prototype.compileOptions = function (e) {
        var t,
            r,
            n,
            i = e.format,
            a = i.options,
            o = {};
        for (
            this.pluralStack.push(this.currentPlural),
                this.currentPlural = "pluralFormat" === i.type ? e : null,
                t = 0,
                r = a.length;
            t < r;
            t += 1
        )
            o[(n = a[t]).selector] = this.compileMessage(n.value);
        return ((this.currentPlural = this.pluralStack.pop()), o);
    }),
    (n.prototype.format = function (e) {
        return e ? ("string" == typeof e ? e : String(e)) : "";
    }),
    (i.prototype.getOption = function (e) {
        var t = this.options;
        return t["=" + e] || t[this.pluralFn(e - this.offset, this.useOrdinal)] || t.other;
    }),
    (a.prototype.format = function (e) {
        var t = this.numberFormat.format(e - this.offset);
        return this.string.replace(/(^|[^\\])#/g, "$1" + t).replace(/\\#/g, "#");
    }),
    (o.prototype.getOption = function (e) {
        var t = this.options;
        return t[e] || t.other;
    }));
