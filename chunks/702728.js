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
    (t.createCasualConfiguration = C),
    (t.createConfiguration = P));
let i = r(550550),
    a = r(329454);
Object.defineProperty(t, "Chrono", {
    enumerable: !0,
    get: function () {
        return a.Chrono;
    },
});
let o = r(115835);
(Object.defineProperty(t, "ParsingResult", {
    enumerable: !0,
    get: function () {
        return o.ParsingResult;
    },
}),
    Object.defineProperty(t, "ParsingComponents", {
        enumerable: !0,
        get: function () {
            return o.ParsingComponents;
        },
    }),
    Object.defineProperty(t, "ReferenceWithTimezone", {
        enumerable: !0,
        get: function () {
            return o.ReferenceWithTimezone;
        },
    }));
let s = r(115004);
(Object.defineProperty(t, "Meridiem", {
    enumerable: !0,
    get: function () {
        return s.Meridiem;
    },
}),
    Object.defineProperty(t, "Weekday", {
        enumerable: !0,
        get: function () {
            return s.Weekday;
        },
    }));
let l = n(r(463791)),
    u = n(r(73939)),
    c = n(r(617139)),
    d = n(r(913866)),
    f = n(r(629929)),
    h = n(r(116729)),
    p = n(r(64236)),
    m = n(r(48393)),
    g = n(r(537371)),
    y = n(r(309084)),
    v = n(r(378105)),
    b = n(r(754634)),
    _ = n(r(619846)),
    w = n(r(763423)),
    E = n(r(232585)),
    x = n(r(224137)),
    T = n(r(318106));
function C(e = !0) {
    let t = P(!1, e);
    return (
        t.parsers.unshift(new c.default()),
        t.parsers.unshift(new d.default()),
        t.parsers.unshift(new _.default()),
        t.parsers.unshift(new g.default()),
        t.parsers.unshift(new E.default()),
        t.parsers.unshift(new w.default()),
        t
    );
}
function P(e = !0, t = !0) {
    return (0, i.includeCommonConfiguration)(
        {
            parsers: [
                new f.default(t),
                new h.default(),
                new m.default(),
                new g.default(),
                new p.default(),
                new b.default(),
                new y.default(),
                new v.default(e),
                new x.default(e),
                new T.default(e),
            ],
            refiners: [new u.default(), new l.default()],
        },
        e,
    );
}
((t.casual = new a.Chrono(C())), (t.strict = new a.Chrono(P(!0))));
