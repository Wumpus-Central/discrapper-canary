var n =
    (this && this.__importDefault) ||
    function (e) {
        return e && e.__esModule ? e : { default: e };
    };
(Object.defineProperty(t, "__esModule", { value: !0 }),
    (t.strict =
        t.casual =
        t.Weekday =
        t.Meridiem =
        t.ReferenceWithTimezone =
        t.ParsingComponents =
        t.ParsingResult =
        t.Chrono =
            void 0),
    (t.parse = function (e, r, n) {
        return t.casual.parse(e, r, n);
    }),
    (t.parseDate = function (e, r, n) {
        return t.casual.parseDate(e, r, n);
    }),
    (t.createCasualConfiguration = v),
    (t.createConfiguration = b));
let i = n(r(882202)),
    a = n(r(720130)),
    o = n(r(542030)),
    s = n(r(17827)),
    l = n(r(619959)),
    u = n(r(587184)),
    c = n(r(486636)),
    d = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return d.Chrono;
    },
});
let f = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return f.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return f.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return f.ReferenceWithTimezone;
        },
    }));
let h = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return h.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return h.Weekday;
        },
    }));
let p = n(r(169728)),
    m = n(r(787833)),
    g = r(550550),
    y = n(r(6310));
function v() {
    let e = b(!1);
    return (e.parsers.unshift(new o.default()), e);
}
function b(e = !0) {
    let t = (0, g.includeCommonConfiguration)(
        {
            parsers: [new i.default(), new s.default(), new m.default(), new l.default(), new u.default()],
            refiners: [new p.default(), new c.default(), new a.default()],
        },
        e,
    );
    return ((t.refiners = t.refiners.filter((e) => !(e instanceof y.default))), t);
}
((t.casual = new d.Chrono(v())), (t.strict = new d.Chrono(b(!0))));
